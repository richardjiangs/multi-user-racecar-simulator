/* Persistent London coordinates shared by roads, navigation, traffic and camera.
   The existing authored road graph is retained; no street moves when a turn is chosen. */
(function(root){
 function installCityNetwork(app,drawVehicle,drawLondonMap){
  if(!app.LDN||app.cityNetwork)return;
  const s=app.state,G=app.LDN,C=(v,a,b)=>Math.max(a,Math.min(b,v)),A=v=>Math.atan2(Math.sin(v),Math.cos(v));
  const pos=n=>({x:n.e*1000,z:n.n*1000}),bearing=(r,dir)=>r.brg+(dir<0?Math.PI:0),end=(r,dir)=>dir>0?r.B:r.A;
  const width=r=>r.w*(app.WIDTH_SCALE||1.55),right=(p,n)=>({...p,x:p.x+Math.cos(p.psi)*n,z:p.z-Math.sin(p.psi)*n});
  const roads=G.roads,buildings=[],traffic=[],primitives=[],landmarks=[],grounds=[],trees=[];roads.forEach((r,i)=>r.networkId=i);
  let rng=8821;const random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)+.5)/4294967296;
  const kinds=['cab','saloon','hatch','bus','ddbus','van','ghost','cullinan','bentley','maybach','cycle'];
  function roadPoint(r,dir,d){const q=pos(dir>0?r.A:r.B),psi=bearing(r,dir);return{x:q.x+Math.sin(psi)*d,z:q.z+Math.cos(psi)*d,psi,y:0};}
  function linkChoices(r,dir){return end(r,dir).roads.filter(l=>l.road!==r&&(l.out>0?l.road.fwd:l.road.back)>0);}
  function straightChoice(r,dir){const list=linkChoices(r,dir);return list.sort((a,b)=>Math.abs(A(bearing(a.road,a.out)-bearing(r,dir)))-Math.abs(A(bearing(b.road,b.out)-bearing(r,dir))))[0]||end(r,dir).roads.find(l=>l.road===r);}
  function bend(r,dir,next){const node=end(r,dir),p=pos(node),a=bearing(r,dir),b=bearing(next.road,next.out),R=Math.min(24,r.len*.22,next.road.len*.22),turn=A(b-a);
   return {p,a,b,R,turn,rIn:r,rOut:next.road,P:{x:p.x-Math.sin(a)*R,z:p.z-Math.cos(a)*R},Q:{x:p.x+Math.sin(b)*R,z:p.z+Math.cos(b)*R}};
  }
  function curve(c,u){if(Math.abs(c.turn)>Math.PI-.02){const f=Math.sin(Math.PI*u),dx=.3*c.R*f*f*Math.sin(2*Math.PI*u),dz=c.R*f,ddx=.3*c.R*(2*f*Math.PI*Math.cos(Math.PI*u)*Math.sin(2*Math.PI*u)+f*f*2*Math.PI*Math.cos(2*Math.PI*u)),ddz=c.R*Math.PI*Math.cos(Math.PI*u);return{x:c.P.x+dx*Math.cos(c.a)+dz*Math.sin(c.a),z:c.P.z-dx*Math.sin(c.a)+dz*Math.cos(c.a),psi:c.a+Math.atan2(ddx,ddz),y:0};}const v=1-u,x=v*v*c.P.x+2*v*u*c.p.x+u*u*c.Q.x,z=v*v*c.P.z+2*v*u*c.p.z+u*u*c.Q.z,dx=2*v*(c.p.x-c.P.x)+2*u*(c.Q.x-c.p.x),dz=2*v*(c.p.z-c.P.z)+2*u*(c.Q.z-c.p.z);return{x,z,psi:Math.atan2(dx,dz),y:0};}
  function path(r,dir,d,entry,exit){if(entry&&d<entry.R)return curve(entry,.5+.5*C(d/entry.R,0,1));if(exit&&d>r.len-exit.R)return curve(exit,.5*C((d-r.len+exit.R)/exit.R,0,1));return roadPoint(r,dir,d);}
  let nav=null,lastPlan='',routeLinks=[],routePoints=[],routeTurns=[],routeEnd=0,revision=0,recalculations=0,travelled=0,lastDistance=null;
  const signal=(node)=>{const cycle=52+node.roads.length*8,u=((s.routeTime+node.e*31+node.n*17)%cycle+cycle)%cycle;return u<cycle*.52?'green':u<cycle*.52+3.4?'amber':'red';};
  const turnCost=(r,dir,l)=>{const angle=Math.abs(A(bearing(l.road,l.out)-bearing(r,dir)));return angle>2.6?1200:angle>.55?35+angle*12:angle*8;};
  function shortest(start,target,incoming,dir){
   // A node alone loses the direction of arrival. Search directed road states
   // so a short reversal is not preferred over an ordinary forward detour.
   const first={node:start,road:incoming,dir,cost:0,distance:0,prev:null,link:null},todo=[first],best=new Map([[incoming.networkId+':'+dir,0]]);
   while(todo.length){todo.sort((a,b)=>b.cost-a.cost);const q=todo.pop(),id=q.road.networkId+':'+q.dir;if(q.cost!==best.get(id))continue;
    if(q.node===target){const links=[];for(let n=q;n.link;n=n.prev)links.unshift(n.link);return{links,distance:q.distance,cost:q.cost,last:q};}
    for(const l of q.node.roads){if((l.out>0?l.road.fwd:l.road.back)<=0)continue;const id=l.road.networkId+':'+l.out,cost=q.cost+l.road.len+turnCost(q.road,q.dir,l);if(cost>=(best.get(id)??Infinity))continue;best.set(id,cost);todo.push({node:end(l.road,l.out),road:l.road,dir:l.out,cost,distance:q.distance+l.road.len,prev:q,link:l});}
   }return null;
  }
  const locations=G.nodes.map(n=>({id:n.id,name:n.name,node:n,...pos(n)}));
  const baker=roads.find(r=>r.name==='Baker Street (A41)');
  if(baker){const p=roadPoint(baker,1,baker.len*.66);locations.push({id:'221b-baker',name:'221B Baker Street · Sherlock Holmes Museum',node:baker.B,road:baker,d:baker.len*.66,...p});}
  function plan(){
   const L=s.ldn;if(!L||!nav)return;
   const addressD=nav.road===L.road?(L.dir>0?nav.d:L.road.len-nav.d):null;
   const id=L.road.networkId+':'+L.dir+':'+nav.id+':'+(addressD!==null&&s.distanceM>addressD+12);
   if(id===lastPlan)return;lastPlan=id;revision++;
   if(addressD!==null&&addressD>=s.distanceM-12){routeLinks=[];}
   else {
    const candidates=[];
    if(nav.road){for(const node of [nav.road.A,nav.road.B]){const out=node===nav.road.A?1:-1;if((out>0?nav.road.fwd:nav.road.back)<=0)continue;const q=shortest(L.next,node,L.road,L.dir);if(q)candidates.push({...q,cost:q.cost+turnCost(q.last.road,q.last.dir,{road:nav.road,out}),node,tail:out>0?nav.d:nav.road.len-nav.d});}}
    else {const q=shortest(L.next,nav.node,L.road,L.dir);if(q)candidates.push({...q,node:nav.node,tail:0});}
    const best=candidates.sort((a,b)=>(a.cost+a.tail)-(b.cost+b.tail))[0];routeLinks=best?.links.slice()||[];
    if(nav.road&&best&&best.tail>1)routeLinks.push({road:nav.road,out:best.node===nav.road.A?1:-1});
   }
   const legs=[{road:L.road,out:L.dir},...routeLinks];routePoints=[];routeTurns=[];let q0=0,entry=null;
   for(let i=0;i<legs.length;i++){
    const leg=legs[i],r=leg.road,next=legs[i+1],exit=next?bend(r,leg.out,next):null;
    const finish=i===legs.length-1&&nav.road===r?(leg.out>0?nav.d:r.len-nav.d):r.len;
    for(let j=0,N=Math.max(1,Math.ceil(finish/8));j<=N;j++){const d=finish*j/N,p=path(r,leg.out,d,entry,exit);routePoints.push({...p,q:q0+d,lane:laneOffset(r),road:r.networkId});}
    if(next){const turn=A(bearing(next.road,next.out)-bearing(r,leg.out)),abs=Math.abs(turn);routeTurns.push({q:q0+r.len,angle:turn,road:next.road.name,node:end(r,leg.out).id,action:abs>2.6?'Make a U-turn':abs>.55?(turn>0?'Turn right':'Turn left'):abs>.20?(turn>0?'Keep right':'Keep left'):'Continue',kind:abs>2.6?'uturn':abs>.20?(turn>0?'right':'left'):'straight'});}
    q0+=finish;entry=exit;
   }
   routeEnd=q0;
  }
  function guideAt(q){
   plan();if(!routePoints.length)return null;let lo=0,hi=routePoints.length-1;
   if(q<=routePoints[0].q)return routePoints[0];if(q>=routePoints[hi].q)return routePoints[hi];
   while(hi-lo>1){const m=(lo+hi)>>1;if(routePoints[m].q<=q)lo=m;else hi=m;}
   const a=routePoints[lo],b=routePoints[hi],u=(q-a.q)/Math.max(.001,b.q-a.q);return {...a,x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,psi:a.psi+A(b.psi-a.psi)*u,q,lane:a.lane+(b.lane-a.lane)*u};
  }
  function navigation(){
   if(!s.ldn||!nav)return null;plan();const remaining=Math.max(0,routeEnd-s.distanceM),turns=routeTurns.filter(t=>t.q>=Math.min(s.distanceM,s.ldn.road.len)-2).map(t=>({...t,distance:Math.max(0,t.q-s.distanceM)}));
   turns.push({action:'Arrive',kind:'arrive',road:nav.name,distance:remaining});
   return {destination:nav.name,arrived:nav.arrived,remaining,etaSeconds:Math.round(remaining/8.5),progress:nav.arrived?1:travelled/Math.max(1,travelled+remaining),turns:turns.slice(0,3),revision,recalculations};
  }
  function plannedPoints(max=Infinity){if(!nav||!s.ldn)return[];plan();const p=guideAt(s.distanceM);return[p,...routePoints.filter(p=>p.q>s.distanceM&&p.q<=s.distanceM+max)].filter(Boolean);}
  function destination(id){
   if(!id){nav=null;routeLinks=[];routePoints=[];routeTurns=[];lastPlan='';travelled=0;for(const id of ['gpsDestination','cityDestination']){const el=app.canvas.ownerDocument.getElementById(id);if(el)el.value='';}app.showToast?.('Destination cleared — explore London freely.','Navigation');return true;}
   const p=typeof id==='object'?id:locations.find(p=>p.id===id);if(!p)return false;if(!s.ldn)app.enterLondon();nav={...p,arrived:false};travelled=0;lastDistance=s.distanceM;
   for(const id of ['gpsDestination','cityDestination']){const el=app.canvas.ownerDocument.getElementById(id);if(el)el.value=p.id;}
   lastPlan='';plan();app.showToast?.('Destination: '+p.name,'Navigation');return true;
  }
  function arrivalSpeedLimit(){if(!s.ldn||!nav||!(s.chauffeur||s.testDriver))return Infinity;if(nav.arrived)return 0;const L=s.ldn;let remaining=Infinity;if(nav.road===L.road)remaining=(L.dir>0?nav.d:L.road.len-nav.d)-s.distanceM;else if(!nav.road&&nav.node===L.next)remaining=L.road.len-s.distanceM;return remaining>=-20?Math.sqrt(2.8*Math.max(0,remaining-4)):Infinity;}
  function driverIntent(){const k=s.keys||{},key=(k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0);if(key)return key;return (s.touchActive||s.trackpadSteering&&s.time-s.trackpadLastInput<.5)?(s.touchSteer||0):0;}
  function choose(L){
   plan();const choices=linkChoices(L.road,L.dir),manual=driverIntent(),base=bearing(L.road,L.dir),facing=A(playerPoint().psi-base);
   if(Math.abs(manual)>.12){const want=manual*1.7+facing*.6,all=Math.abs(facing)>2?[...choices,L.next.roads.find(l=>l.road===L.road)].filter(Boolean):choices;
    const selected=all.slice().sort((a,b)=>Math.abs(A(bearing(a.road,a.out)-base-want))-Math.abs(A(bearing(b.road,b.out)-base-want)))[0];
    if(selected&&L.road.len-s.distanceM<100)L.manualChoice=selected;return selected||straightChoice(L.road,L.dir);
   }
   if(L.manualChoice)return L.manualChoice;
   const planned=routeLinks[0],auto=s.chauffeur||s.testDriver||s.assist||s.laneAssist;
   if(nav&&auto&&planned){const match=L.next.roads.find(l=>l.road===planned.road&&l.out===planned.out);if(match)return match;}
   return straightChoice(L.road,L.dir);
  }
  function prepare(){
   const L=s.ldn;if(!L)return;const link=choose(L);
   if(link&&(L.netExit?.link.road!==link.road||L.netExit?.link.out!==link.out))L.netExit={link,curve:bend(L.road,L.dir,link)};
   s.ldnTurn=L.netExit?{link:L.netExit.link,turn:L.netExit.curve.turn}:null;
  }
  function coordinates(p,r,dir){const start=pos(dir>0?r.A:r.B),psi=bearing(r,dir),dx=p.x-start.x,dz=p.z-start.z;return{d:dx*Math.sin(psi)+dz*Math.cos(psi),n:dx*Math.cos(psi)-dz*Math.sin(psi),psi};}
  function integrate(dt,yawRate){
   const L=s.ldn,p=playerPoint(),speed=s.speedMps,yaw=yawRate*dt,mid=p.psi+yaw/2;
   // Exact constant-curvature displacement, including straight and reverse
   // motion. The car never inherits a bend merely because GPS selected it.
   const travel=speed*dt*(Math.abs(yaw)<1e-8?1:Math.sin(yaw/2)/(yaw/2));
   const next={x:p.x+Math.sin(mid)*travel,z:p.z+Math.cos(mid)*travel,psi:A(p.psi+yaw)};
   let chosen={road:L.road,dir:L.dir},best=Infinity;
   const nearEnds=[L.road.A,L.road.B].filter(n=>Math.hypot(next.x-n.e*1000,next.z-n.n*1000)<Math.max(65,width(L.road)*2));
   const candidates=new Set([L.road,...nearEnds.flatMap(n=>n.roads.map(l=>l.road))]);
   for(const r of candidates){const dir=r===L.road&&Math.cos(next.psi-bearing(r,L.dir))>-.35?L.dir:Math.cos(next.psi-r.brg)>=0?1:-1,c=coordinates(next,r,dir),angle=Math.abs(A(next.psi-c.psi));
    // Stay on the incoming street until the car is physically inside the
    // outgoing street. Lane changes and S-shaped approaches do not pick exits.
    if(r!==L.road&&(c.d<Math.min(5,width(r)*.22)||c.d>r.len+2||Math.abs(c.n)>width(r)/2+1.2||angle>1.12))continue;
    const score=Math.abs(c.n)/Math.max(1,width(r)/2)+Math.max(0,-c.d,c.d-r.len)*2+angle*20+(r===L.road?0:.3)-(angle<.05&&routeLinks[0]?.road===r&&routeLinks[0]?.out===dir ? .4 : 0);
    if(score<best){best=score;chosen={road:r,dir};}
   }
   if(chosen.road!==L.road||chosen.dir!==L.dir){
    if(nav&&(!routeLinks[0]||routeLinks[0].road!==chosen.road||routeLinks[0].out!==chosen.dir))recalculations++;
    const node=chosen.dir>0?chosen.road.A:chosen.road.B;
    s.ldn={road:chosen.road,dir:chosen.dir,node,next:end(chosen.road,chosen.dir),origin:0};lastPlan='';
   }
   const q=coordinates(next,chosen.road,chosen.dir);
   s.distanceM=q.d;s.laneOffset=q.n;s.headingRel=A(next.psi-q.psi);s.offTrack=0;
   travelled+=Math.abs(speed*dt);lastDistance=s.distanceM;prepare();
   return speed*Math.cos(s.headingRel);
  }
  function at(d){let L=s.ldn;for(let i=0;i<20;i++){if(d<0&&L.previous){L=L.previous;d+=L.road.len;continue;}if(d>L.road.len){const exit=L.netExit||(()=>{const link=straightChoice(L.road,L.dir);return link?{link,curve:bend(L.road,L.dir,link)}:null;})();if(exit){d-=L.road.len;L={road:exit.link.road,dir:exit.link.out,netEntry:exit.curve};continue;}}return path(L.road,L.dir,d,L.netEntry,L.netExit?.curve);}return roadPoint(L.road,L.dir,d);}
  function actorPose(r){const p=right(at(r.distM),r.lane||0);return{...p,psi:p.psi+(r.contactHeading||0)};}
  function curvature(d){return s.ldn?A(at(d+.05).psi-at(d-.05).psi)/.1:null;}
  function playerPoint(){if(!s.ldn)return null;const p=right(roadPoint(s.ldn.road,s.ldn.dir,s.distanceM),s.laneOffset||0);return{...p,psi:p.psi+(s.headingRel||0)};}
  function onRoad(){const p=playerPoint();return !!p&&roads.some(r=>distanceRoad(p,r)<=width(r)/2+.7);}
  function step(){const L=s.ldn;if(!L)return;prepare();
   s.edgeD=s.distanceM;s.route.totalM=L.road.len;s.route.remainingM=Math.max(0,L.road.len-s.distanceM);s.route.label=L.road.name;s.route.arrived=false;
   if(nav){const p=playerPoint(),near=Math.hypot(p.x-nav.x,p.z-nav.z);if(near>35&&nav.arrived){nav.arrived=false;lastPlan='';}if(near<22&&Math.abs(s.speedMps)<1.5&&!nav.arrived){nav={...nav,arrived:true};app.showToast?.('Arrived at '+nav.name,'Navigation');}}
  }
  function addRoad(r){const half=width(r)/2,N=Math.ceil(r.len/20);
// White stop bars sit on the approaching lane, on the left in each direction.
   if(r.len>46){
     const stripe=(d,e,a,b,color)=>{
       const u=roadPoint(r,1,d),v=roadPoint(r,1,e);
       primitives.push({road:r.networkId,color,points:[right(u,a),right(u,b),right(v,b),right(v,a)].map(p=>({...p,y:.015}))})
     };
     const busy=/Regent|Oxford|Piccadilly|Park Lane|Strand|Trafalgar|Baker|Whitehall/.test(r.name);
     const boulevard=/Mall|Constitution Hill|Birdcage/.test(r.name);
     const bridge=/Bridge/.test(r.name);
     for(const side of [-1,1]){
       for(let d=12;d<r.len-12;d+=65){
         const end=Math.min(r.len-12,d+65);
         stripe(d,end,side*(half-.09),side*(half+.12),'#b4b2a5');
         if(!boulevard&&!bridge)for(const y of [.28,.46])stripe(d,end,side*(half-y),side*(half-y-.085),busy?'#cb5146':'#dac579')
       }
       if(!bridge&&r.len>64){
         const fromStart=(d)=>side>0?d:r.len-d;
         const bars=busy||boulevard;
         const end=bars?16:12;
         stripe(fromStart(end),fromStart(end+.29),side*.12,side*(half-.53),'#efede1');
         if(bars)for(let x=.3;x<half-.6;x+=1.24)stripe(fromStart(11.4),fromStart(14.6),side*x,side*Math.min(half-.35,x+.59),'#efede1');
         if(r.len>99)for(let j=0;j<3;j++)stripe(fromStart(end+2+j*4.1),fromStart(end+4.3+j*4.1),side*.07,side*.16,'#efede1')
       }
     }
   }

for(let i=0;i<N;i++){const d0=i*r.len/N,d1=(i+1)*r.len/N;for(const[H,y,col]of[[half+3,-.03,'#a9a59b'],[half,0,'#3a3f43']]){const a=roadPoint(r,1,d0),b=roadPoint(r,1,d1);primitives.push({points:[right(a,-H),right(a,H),right(b,H),right(b,-H)].map(p=>({...p,y})),color:col,road:r.networkId});}if(i%2===0){const a=roadPoint(r,1,d0+2),b=roadPoint(r,1,Math.min(d1,d0+6));primitives.push({points:[right(a,-.065),right(a,.065),right(b,.065),right(b,-.065)].map(p=>({...p,y:.012})),color:'#d9d8cd',road:r.networkId});}}
   for(let d=40;d<r.len-38;d+=24+random()*15)for(const side of [-1,1]){const open=app.londonOpen?.find(o=>o.re.test(r.name)&&(o.both||o.side===side));if(open){if(open.kind==='park')trees.push(right(roadPoint(r,1,d),side*(half+8)));continue;}const p=right(roadPoint(r,1,d),side*(half+8+random()*3));if(roads.some(o=>o!==r&&distanceRoad(p,o)<width(o)/2+7))continue;const look=app.londonLook?.[(d<r.len/2?r.A:r.B).district]||{kind:'victorian',storeys:5};buildings.push({...p,psi:r.brg,w:11+random()*10,depth:9+random()*10,height:Math.max(2,look.storeys-1+Math.floor(random()*3))*3.4,side,seed:random(),kind:look.kind,brick:random()<.48,color:['#a69581','#918578','#b5aea0','#8d7469'][Math.floor(random()*4)],road:r.networkId});}
   for(const dir of [-1,1])if((dir>0?r.fwd:r.back)>0)for(let d=30+random()*60;d<r.len-15;d+=85+random()*100){traffic.push({id:traffic.length,road:r,dir,d,kind:kinds[Math.floor(random()*kinds.length)],speed:0,target:7+random()*6,lane:0,entry:null,exit:null});}
  }
  function distanceRoad(p,r){const a=pos(r.A),b=pos(r.B),u=C(((p.x-a.x)*(b.x-a.x)+(p.z-a.z)*(b.z-a.z))/(r.len*r.len),0,1);return Math.hypot(p.x-a.x-(b.x-a.x)*u,p.z-a.z-(b.z-a.z)*u);}
  for(const r of roads){addRoad(r);for(const side of [-1,1]){const o=app.londonOpen?.find(o=>o.re.test(r.name)&&(o.both||o.side===side));if(!o)continue;const a=roadPoint(r,1,0),b=roadPoint(r,1,r.len),near=side*(width(r)/2+3),far=near+side*(o.kind==='park'?100:180),y=o.kind==='park'?-.05:-9;grounds.push({points:[right(a,near),right(a,far),right(b,far),right(b,near)].map(p=>({...p,y})),color:o.kind==='park'?'#6e8658':'#476e7f'});}}
  for(const [id,marks]of Object.entries(app.londonMarks||{})){const n=G.byId[id];if(!n)continue;const rd=n.roads[0],r=rd.road,dir=-rd.out,base=roadPoint(r,dir,r.len-24);for(const m of marks){if(m.kind==='towerbridge')continue;landmarks.push({...right(base,(m.side||1)*(width(r)/2+18)),kind:m.kind});}}
  const towerBridge=roads.find(r=>/^Tower Bridge/.test(r.name));
  if(towerBridge)for(const d of [towerBridge.len/2-30.5,towerBridge.len/2+30.5])for(const side of [-1,1]){buildings.push({...right(roadPoint(towerBridge,1,d),side*(width(towerBridge)/2+4)),psi:towerBridge.brg,w:7,depth:11,height:42,color:'#c1b39b',tower:true});}
  // Geometry is stored once. Bounds reject invisible pieces before projection,
  // without regenerating a street or moving its buildings at a junction.
  const layers=['#a9a59b','#3a3f43','#d9d8cd','#b4b2a5','#cb5146','#dac579','#efede1'].map(color=>primitives.filter(p=>p.color===color));
  for(const mesh of [...primitives,...grounds]){mesh.x=mesh.points.reduce((n,p)=>n+p.x,0)/mesh.points.length;mesh.z=mesh.points.reduce((n,p)=>n+p.z,0)/mesh.points.length;mesh.radius=Math.max(...mesh.points.map(p=>Math.hypot(p.x-mesh.x,p.z-mesh.z)));}
  for(const b of buildings){b.cs=Math.cos(b.psi);b.sn=Math.sin(b.psi);b.radius=Math.hypot(b.w,b.depth)/2;}
  // Distant cars retain the same authored geometry. Small cached raster views
  // avoid hundreds of sub-pixel panel and spoke strokes for each distant car.
  const carViews=new Map();
  function drawCar(ctx,x,y,scale,car,yaw,night){if(scale>=4||car.kind==='police'){drawVehicle(ctx,x,y,scale,{...car,speedMps:car.speed,viewYaw:yaw},Math.cos(yaw)<0,night,s.time,0);return;}
   const angle=Math.round(yaw*64/Math.PI)*Math.PI/64,key=[car.kind,car.name,car.body,car.hue,car.tone,!!car.brake,angle,night].join(':');let canvas=carViews.get(key);
   if(!canvas){canvas=app.canvas.ownerDocument.createElement('canvas');canvas.width=320;canvas.height=192;drawVehicle(canvas.getContext('2d'),160,170,20,{...car,speed:0,speedMps:0,viewYaw:angle},Math.cos(angle)<0,night,0,0);carViews.set(key,canvas);if(carViews.size>256)carViews.delete(carViews.keys().next().value);}
   const k=scale/20;ctx.drawImage(canvas,x-160*k,y-170*k,320*k,192*k);
  }
  function trafficExit(c){const options=linkChoices(c.road,c.dir),link=options[c.id%Math.max(1,options.length)]||straightChoice(c.road,c.dir);return link?{link,curve:bend(c.road,c.dir,link)}:null;}
  for(const c of traffic)c.exit=trafficExit(c);
  const laneOffset=r=>-width(r)/2+width(r)/Math.max(1,r.fwd+r.back)*.5;
  function trafficPose(c){let bend0,u;const d=c.d;
   if(c.entry&&d<c.entry.R){bend0=c.entry;u=.5+.5*C(d/c.entry.R,0,1);}
   else if(c.exit&&d>c.road.len-c.exit.curve.R){bend0=c.exit.curve;u=.5*C((d-c.road.len+bend0.R)/bend0.R,0,1);}
   if(!bend0)return right(roadPoint(c.road,c.dir,d),laneOffset(c.road));
   // Interpolate lane centres themselves. Rotating an offset around a tight
   // centreline can fold the lane backwards or create a cusp in a U-turn.
   return trafficCurve(bend0,u);
  }
  function trafficCurve(b,u){const P=right({...b.P,psi:b.a},laneOffset(b.rIn)),Q=right({...b.Q,psi:b.b},laneOffset(b.rOut)),R=Math.min(b.R*2/3,Math.hypot(Q.x-P.x,Q.z-P.z)*.42),
    U={x:P.x+Math.sin(b.a)*R,z:P.z+Math.cos(b.a)*R},V={x:Q.x-Math.sin(b.b)*R,z:Q.z-Math.cos(b.b)*R},v=1-u,
    x=v*v*v*P.x+3*v*v*u*U.x+3*v*u*u*V.x+u*u*u*Q.x,z=v*v*v*P.z+3*v*v*u*U.z+3*v*u*u*V.z+u*u*u*Q.z,
    dx=3*v*v*(U.x-P.x)+6*v*u*(V.x-U.x)+3*u*u*(Q.x-V.x),dz=3*v*v*(U.z-P.z)+6*v*u*(V.z-U.z)+3*u*u*(Q.z-V.z);
   return{x,z,y:0,psi:Math.atan2(dx,dz)};
  }
  function cornerLimit(b){if(b.speedLimit)return b.speedLimit;let maxK=0,old=trafficCurve(b,0);for(let i=1;i<=64;i++){const p=trafficCurve(b,i/64),ds=Math.hypot(p.x-old.x,p.z-old.z);maxK=Math.max(maxK,Math.abs(A(p.psi-old.psi))/Math.max(.001,ds));old=p;}return b.speedLimit=Math.min(14,Math.sqrt(2.0/Math.max(.0001,maxK)));}
  function trafficStep(dt){if(!s.ldn)return;const lanes=new Map();for(const c of traffic){const id=c.road.networkId+':'+c.dir;if(!lanes.has(id))lanes.set(id,[]);lanes.get(id).push(c);}
   for(const list of lanes.values()){list.sort((a,b)=>b.d-a.d);for(let i=0;i<list.length;i++){const c=list[i],gap=c.road.len-c.d,node=end(c.road,c.dir);let target=c.target;
     if(c.exit){const limit=cornerLimit(c.exit.curve);target=Math.min(target,Math.sqrt(limit*limit+4.6*Math.max(0,gap-c.exit.curve.R)));}if(c.entry&&c.d<c.entry.R)target=Math.min(target,cornerLimit(c.entry));
     if(c.road===s.ldn.road&&c.dir===s.ldn.dir){const gap=s.distanceM-c.d;if(gap>0)target=Math.min(target,Math.max(0,s.speedMps+(gap-9)*.5));}
     if(node.roads.length>=3){const green=signal(node)==='green';if(!green)target=Math.min(target,Math.sqrt(4.8*Math.max(0,gap-5)));}
     if(i){const lead=list[i-1],free=lead.d-c.d-(lead.kind.includes('bus')?10:5)-3;target=Math.min(target,Math.max(0,lead.speed+(free-4)*.55));}
     c.speed+=C(target-c.speed,-3.2*dt,1.8*dt);c.d+=c.speed*dt;
     if(!c.exit)c.exit=trafficExit(c);
     if(c.d>=c.road.len&&c.exit){c.d-=c.road.len;c.entry=c.exit.curve;c.dir=c.exit.link.out;c.road=c.exit.link.road;c.exit=trafficExit(c);}

   }}
   // Legacy driver sensors receive relative positions only; world actors never respawn.
   const L=s.ldn;s.traffic=traffic.filter(c=>c.road===L.road).map(c=>{const same=c.dir===L.dir,d=same?c.d:L.road.len-c.d,p=trafficPose(c);return{...c,world:p,z:d-s.distanceM,routeD:d,oncoming:!same,lat:(same?-1:1)*(width(L.road)/2-width(L.road)/(L.road.fwd+L.road.back)*.5),speed:c.speed,hold:1,hidden:false,lane:same?0:1};});
  }
  // All textures belong to this document. No map tile or image requests.
  const textures=new Map(),driverHeight=1.43,lens=(w,h)=>Math.min(w*.75,h*1.07);
  function series(seed){let b=seed>>>0;return ()=>((b=(Math.imul(1664525,b)+1013904223)>>>0)/4294967296)}
  function canvasTile(id,W,H,draw){
   if(textures.has(id))return textures.get(id);
   const canvas=app.canvas.ownerDocument.createElement('canvas');canvas.width=W;canvas.height=H;
   const g=canvas.getContext('2d'),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},L=(x,y,x2,y2,...cs)=>{const t=g.createLinearGradient(x,y,x2,y2);cs.forEach((c,i)=>t.addColorStop(i/(cs.length-1),c));return t};
   const shape=(c,...pts)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fill()};
   const oval=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()};
   const word=(s,x,y,sz,c,limit=500,font='serif')=>{g.fillStyle=c;g.textAlign='center';g.font='600 '+sz+'px '+font;g.fillText(s,x,y,limit)};
   draw(g,R,L,shape,oval,word);
   textures.set(id,canvas);return canvas
  }
  function elevation(style,idx){
   const glass=style==='glass',brick=style==='brick',shop=['P A R K E R   &   S O N','THE   C R O W N','WEST  END  BOOKS','G R O S V E N O R','C A F É   •   N° 9','D U K E   S T .','P A R K   H O U S E','REGENCY   ARCADE','221 B    BAKER   STREET','THE  ALBERT','W A T S O N','ALBION   HOTEL'][idx];
   return canvasTile(style+idx,480,704,(g,R,L,P,O,T)=>{
    const rnd=series(8757+idx*423),bays=idx%3===1?5:6,dx=480/bays;
    const stone=['#ddcfb9','#eadfcb','#c9bca9','#d8c9b6'][idx%4],base=brick?['#964938','#9b6050','#79534a','#974f40'][idx%4]:stone;
    const cornice=(y,h)=>{R(0,y,480,h,L(0,y,0,y+h,'#f6efdb','#c5bca8','#867963','#e7dfd0','#635e58'));R(0,y+h,480,h*1.32,L(0,y+h,0,y+h*2.32,'#322619a0','#3e373000'))};
    if(glass){
     R(0,21,480,683,L(0,21,0,704,'#657886','#cbd3da','#86a1ad','#495660','#1f262d'));
     for(let x=0;x<480;x+=24){R(x,21,22,684,rnd()<.54?'#21334420':'#ebffff22');R(x,370+rnd()*135,23,220,'#1d2e3955')}
     for(let y=20;y<698;y+=56){R(0,y,480,12,'#2d393e');R(0,y+2,480,5,'#849096');for(let x=0;x<480;x+=24){if(rnd()>.82)R(x,y+12,21,37,'#30343855');if(rnd()>.78)R(x+5,y+17,14,1,'#ffffffbc')}}
     for(let x=0;x<480;x+=24){R(x,20,3,684,'#21272a');R(x,20,1,683,'#fff')}
     R(0,620,480,84,'#131c22');for(let x=0;x<480;x+=48){R(x,620,6,84,'#95979a');R(x+8,626,30,68,L(x,627,x+21,676,'#192124','#495c64','#222a2e'))}
     T('•  '+(idx+21)+'  •',240,648,20,'#e9e7e1');return
    }
    // Slate mansards, recessed dormers, lead flashings and clay chimney pots.
    for(let x=23;x<480;x+=303){R(x,19,44,70,base);R(x+23,20,21,65,'#251e2170');R(x-3,15,50,6,'#65574b');for(let j=0;j<3;j++){R(x+j*14+1,4,8,11,'#834b30');R(x+j*14,3,10,3,'#3a2c24')}}
    R(0,47,480,84,L(0,47,0,126,'#716f6b','#454649','#484b4e','#282d33'));
    for(let y=50;y<127;y+=6)R(0,y,480,1,'#ffffff15');
    for(let x=0;x<480;x+=27)R(x,46,1,80,'#080a0d38');
    for(let i=0;i<bays;i++){
     const x=(i+.5)*dx;
     P('#303438',x-23,59,x,39,x+23,57,x+22,111,x-22,111);
     R(x-18,57,36,51,'#beb5a4');R(x-14,62,28,42,'#262e33');R(x-1,62,2,42,'#b0ac9f');R(x-14,82,28,2,'#a6a8a0');
     P('#aca99f',x-24,58,x,39,x+24,58);P('#686353',x-15,56,x,44,x+15,56)
    }
    R(0,111,480,593,base);
    for(let y=120,i=0;y<587;y+=brick?6:16,i++){
     R(0,y,480,1,'#25150944');R(0,y+1,480,.8,'#fffdea47');
     const step=brick?17:57;
     for(let x=(i%2)*step/2;x<480;x+=step){R(x,y,1,brick?6:16,'#332a242b');R(x,y,step,brick?6:16,rnd()>.54?'#351d1320':'#fffffe09')}
    }
    for(let i=0;i<bays;i++){
     const x=(i+.5)*dx;
     for(let j=0;j<4;j++){
      const y=148+j*105,bw=dx*(brick?.54:.57),hh=j===0?59:j===3?81:72,l=x-bw/2;
      R(l-5,y-6,bw+10,hh+15,brick?'#cab598':stone);
      R(l-2,y-2,bw+6,hh+4,'#73685b');R(l,y,bw,hh,L(l,y,l+8,y+hh,'#12191d',rnd()<.43?'#354651':'#283138','#546069','#1e252d'));
      if(j===0||rnd()<.33)R(l+3,y+4,bw-6,hh*(.1+rnd()*.55),'#e0d6c59b');
      R(l,y,5,hh,'#060a0caf');R(l,y,bw,9,'#05070b66');
      for(let n=0;n<=3;n++){R(l+2+n*(bw-5)/3,y+3,1.3,hh-5,'#d8cebb');R(l+2,y+3+n*(hh-6)/3,bw-3,1.2,'#d6cebd')}
      R(l,y+hh*.48,bw,2.6,'#d2c9b4');R(l-8,y+hh,bw+17,4,'#f5ead7');R(l-8,y+hh+4,bw+17,4,'#5244399b');
      if(!brick&&j>0){
       R(l-9,y-9,bw+18,4,'#fdf5dc');R(l-8,y-4,bw+16,4,'#746958');R(l-6,y,2,hh,'#faf4da');
       if(j===2||j===3){P('#e7dfce',l-9,y-9,x,y-20,l+bw+9,y-9);P('#968a72',l-2,y-10,x,y-16,l+bw+2,y-10)}
      }
      if(j===3||j===2&&brick){R(l-8,y+hh-29,bw+16,3,'#1c2327');R(l-7,y+hh-26,bw+15,23,'#14191c4d');for(let z=0;z<bw+15;z+=4)R(l-7+z,y+hh-27,1.6,27,'#181e21')}
     }
     if(!brick){
      const px=i*dx-7;R(px,146,15,397,L(px,0,px+15,0,'#61594e','#eee3cc','#d2c3a9','#776f61'));R(px-4,141,24,12,'#c6b799');R(px-5,536,26,15,'#d9cfba')
     }
    }
    cornice(109,17);cornice(223,8);cornice(546,13);
    for(let i=4;i<476;i+=11)R(i,122,6,8,'#776a594f');
    const trim=['#102726','#502527','#252d34','#171b22','#263831','#202b39'][idx%6];
    R(0,565,480,139,trim);R(0,590,480,5,'#11151b');
    for(let x=0;x<480;x+=60){
     R(x+5,600,51,96,L(0,601,4,696,'#1d2429','#5a6467','#252c32','#161f25'));
     for(let j=0;j<7;j++)R(x+10+rnd()*32,620+rnd()*22,3+rnd()*9,24+rnd()*24,j%2?'#e8cd953e':'#0b131942');
     R(x+8,607,44,2,'#ffdfa8');R(x+29,601,2,96,'#11191b');R(x+4,625,52,3,trim);R(x,595,6,109,'#090e1499');R(x+1,595,1.6,102,'#f4d4b658');
     if(!(x%240))R(x,565,10,139,L(x,0,x+10,0,stone,'#8a7e6b'))
    }
    for(let x of [124,364]){
     T(shop,x,585,14,'#f5e8c9',216);
     if(idx%4!==0){P('#10111661',x-108,602,x+122,605,x+121,643,x-91,640);P(idx%3?'#282c30':'#722729',x-99,595,x+99,595,x+115,615,x-115,615);R(x-115,615,230,7,trim);R(x-114,620,229,1.7,'#e9dbbc')}
    }
    R(0,698,480,6,'#2b2c2b');
    R(0,112,480,592,L(0,112,0,697,'#4c352011','#1c1c2103','#24293424','#0c101627','#02091866'));
    R(0,109,10,594,L(0,0,10,0,'#120d1177','#ffffff28','#160d1700'))
   })
  }
  function planeTree(n){
   return canvasTile('plane'+n,376,494,(g,R,L,P,O)=>{
    const rand=series(n*3801+256);
    P(L(174,0,203,0,'#262621','#5a554e','#88785e','#292723'),172,493,183,340,170,242,200,242,198,371,210,493);
    const branch=(x,y,len,theta,thick,depth)=>{
     const u=x+Math.sin(theta)*len,v=y-Math.cos(theta)*len;
     g.strokeStyle='#443c36';g.lineWidth=thick;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
     if(depth){for(let j of [-1,1])branch(u,v,len*(.57+rand()*.26),theta+j*(.16+rand()*.53),thick*.58,depth-1);return}
     for(let i=0;i<160;i++){
      const xx=u+rand()*69-35,yy=v+rand()*58-29,high=yy<144||xx<123;
      O(xx,yy,2+rand()*4,2+rand()*4,(high?['#617239','#748646','#8a984e','#a7aa54','#425b2d']:['#263b25','#314827','#40562d','#537031','#667b3b'])[rand()*5|0])
     }
    };
    for(let j=-2;j<=2;j++)branch(189,327,70+rand()*32,j*.41,12,4);
   })
  }
  // Parcel boundaries sit on existing graph edges. Keep the full turning apron clear.
  const parcels=[],squares=[],streetSigns=[],detail=new Map();
  for(const r of roads){
   const n=Math.max(1,Math.ceil((r.len-32)/21)),l=(r.len-32)/n,hf=width(r)/2;
   const p=(d,x)=>right(roadPoint(r,1,d),x);
   const neighbours=roads.filter(t=>t!==r&&distanceRoad(roadPoint(r,1,r.len*.5),t)<r.len*.5+100);
   const clear=(d,x,extra)=>neighbours.every(t=>distanceRoad(p(d,x),t)>width(t)*.5+extra);
   const sign=(d,side,node)=>streetSigns.push({...p(d,side*(hf+.53)),node,r,side,radius:1.6});
   sign(Math.min(15,.25*r.len),1,r.A);sign(r.len-Math.min(15,.25*r.len),-1,r.B);
   if(l<=2)continue;
   for(const side of [-1,1]){
    const open=app.londonOpen?.find(o=>o.re.test(r.name)&&(o.both||o.side===side));
    const frontage=hf+3.9,rand=series(90771*(r.networkId+1)+side*1033);
    for(let j=0;j<n;j++){
     const d=16+(j+.5)*l,kind=(d<r.len/2?r.A:r.B).district,idx=rand()*12|0;
     const grand=/Regent|Whitehall|Piccadilly|Charing Cross$|Strand|Trafalgar/.test(r.name),bank=kind==='city'||kind==='southbank';
     const style=bank&&rand()<.58?'glass':grand&&rand()<.87||kind==='west-end'&&rand()<.57?'stone':'brick';
     const high=style==='glass'?33+rand()*38:kind==='outer'?13+rand()*6:grand?28+rand()*5:20+rand()*7;
     let enabled=!open&&r.a!=='trafalgar'&&!(r.b==='trafalgar'&&d>r.len-58&&r.a!=='charingx');
     if(r.a==='trafalgar')enabled=!open&&d>62;
     if(r.name==='Charing Cross'&&side===-1)enabled=false;
     if(r.name.includes('Whitehall,')&&d>r.len-136&&side<0)enabled=false;
     if(enabled)for(let q of [-.45,0,.45])if(!clear(d+q*l,side*frontage,2.75)||!clear(d+q*l,side*(frontage+10),1)){enabled=false;break}
     const b=p(d,side*(frontage+5));
     parcels.push({...b,r,side,d,hf,frontage,enabled,style,idx:r===baker&&Math.abs(d-r.len*.66)<l*.5?8:idx===8?11:idx,high,l,open:open?.kind,radius:22,
       tree:(!open||open.kind==='park')&&!/Regent/.test(r.name)&&(open||!enabled||rand()>.64)&&clear(d,side*(hf+2),2),
       lamp:(j+(side===1?0:1))%2===0&&clear(d-3,side*(hf+1),.6),seed:rand(),j})
    }
   }
  }
  const charing=roads.find(r=>r.name==='Charing Cross');
  if(charing){
   const p=(d,x)=>right(roadPoint(charing,1,d),x);
   squares.push({...p(115,2),type:'nelson',height:51.6,width:17},{...p(159,5),type:'gallery',height:40,width:121});
   for(const side of [-1,1])squares.push({...p(127,side*26),type:'fountain',width:18,height:6});
  }
  const ws=roads.find(r=>r.name==='Westminster Bridge (A302)');
  if(ws)squares.push({...right(roadPoint(ws,1,51),width(ws)/2+17),type:'clock',height:96,width:17});
  function monument(name){
   if(name==='gallery')return canvasTile(name,1410,470,(g,R,L,P,O,T)=>{
    const post=(x,y,h,w)=>{R(x,y,w,h,L(x,y,x+w,y,'#8b8377','#e2dac6','#ffffeb','#b3ada0','#605d57'));R(x-3,y-5,w+6,9,'#e6dcca');R(x-1,y+4,w+2,3,'#756b5c');R(x-3,y+h-5,w+6,7,'#bfbaa9')};
    const dome=(x,y,u)=>{
     g.save();g.translate(x,y);g.scale(u,u);O(0,0,93,88,L(-95,0,90,0,'#38424b','#7e8d96','#5a636a','#272e33'));
     for(let s of [-1,1])for(let j=1;j<=5;j++){g.strokeStyle='#31393da8';g.lineWidth=2;g.beginPath();g.moveTo(0,-86);g.quadraticCurveTo(j*17*s,-60,j*17*s,0);g.stroke()}
     R(-99,-6,198,8,'#4f5451');R(-97,2,194,86,'#d2c8b4');R(-88,8,176,75,'#373838');
     for(let j=-5;j<=5;j++)post(j*17-4,7,76,8);
     R(-14,-106,28,20,'#3f494c');O(0,-106,16,8,'#645e53');R(-2,-127,4,16,'#8b7d58');g.restore()
    };
    dome(705,133,1);
    for(const x of [154,1256])dome(x,189,.61);
    R(0,219,1410,220,'#c2b8a5');R(0,214,1410,10,'#eadebd');R(0,227,1410,9,'#776d61');
    for(let x=10;x<1396;x+=52){post(x,246,136,12);R(x+14,250,34,126,'#948876');R(x+16,254,30,95,'#282f32');R(x+30,254,2,94,'#9c8f78');R(x+16,298,30,3,'#aba494');R(x+16,350,30,7,'#eee4cd')}
    R(490,208,430,224,'#514f49');for(let i=0;i<8;i++)post(501+i*55,207,204,22);
    R(472,167,465,38,'#e3dac8');R(472,198,465,6,'#908677');T('T H E    N A T I O N A L    G A L L E R Y',705,190,15,'#625a50');
    P('#ece1cc',455,168,705,85,955,168);P('#aa9e8c',494,161,705,97,915,161);P('#c1b8a9',521,160,705,106,891,160);
    R(0,414,1410,56,'#b9b3a7');for(let y=412;y<470;y+=6){R(432, y,544,2,'#746e64');R(432,y+2,544,2,'#eee3cf')}
   });
   if(name==='nelson')return canvasTile(name,272,826,(g,R,L,P,O)=>{
    const block=(x,y,w,h)=>{R(x,y,w,h,L(x,y,x+w,y+h,'#b7b5ad','#aaa8a0','#767872'));R(x+w*.71,y,w*.29,h,'#35383b66');R(x,y,w,3,'#cdcbc3');R(x,y+h-3,w,3,'#6c6963')};
    for(let i=0;i<5;i++)block(6+7*i,815-i*10,260-i*14,11);
    block(56,748,160,27);block(75,632,122,120);R(83,650,75,74,'#313d3a');for(let j=0;j<42;j++)O(90+j*13%63,667+j*17%49,4,6,j%3?'#47544c':'#292d2c');
    block(67,614,138,19);block(79,601,114,14);block(85,585,102,16);
    P(L(108,0,164,0,'#96958a','#d5d1c4','#aaa99d','#7a7971','#676760'),114,130,158,130,163,584,109,584);
    for(let y=136;y<583;y+=29)R(114-(y-136)/100,y,44+(y-136)/50,1,'#23262b57');
    for(let i=0;i<13;i++)P('#35403c',99+i*5,101,120+i*3,146,125+i*3,146,108+i*5,101);
    block(95,91,82,13);block(102,80,68,11);
    P('#363b34',117,80,123,46,114,40,121,19,132,15,145,20,156,66,146,56,146,80,136,80,130,51,127,80);
    O(131,12,7,9,'#333931');P('#282f2a',117,6,143,4,133,13);R(111,35,3,44,'#373c35');
    for(let b of [-1,1]){g.save();g.translate(136,768);g.scale(b,1);O(91,-17,31,13,'#2d312e');O(112,-27,14,16,'#343935');O(112,-36,13,9,'#393e37');R(87,-11,42,11,'#222925');g.restore()}
   });
   if(name==='clock')return canvasTile(name,230,1280,(g,R,L,P,O,T)=>{
    R(25,400,180,880,'#b49769');for(let x=32;x<208;x+=14)R(x,680,8,600,'#615039');
    for(let y=695;y<1280;y+=106){R(20,y,190,6,'#ccae78');R(20,y+6,190,5,'#786347')}
    P('#393b3b',18,388,115,5,212,388);R(51,225,128,143,'#927449');
    for(let x=54;x<174;x+=13)R(x,238,6,122,'#292f2e');
    P('#49423b',7,472,49,349,181,349,223,472);R(13,469,204,203,'#ceb073');
    for(let b of [18,198]){R(b,373,16,907,'#d4b780');P('#8b713d',b-2,380,b+8,304,b+19,380)}
    O(115,565,86,86,'#695533');O(115,565,81,81,'#f5ead4');O(115,565,59,59,'#393a39');O(115,565,56,56,'#f2efe3');
    for(let i=0;i<12;i++){const a=i*Math.PI/6;T(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i],115+68*Math.sin(a),571-68*Math.cos(a),16,'#303333')}
    P('#292825',111,566,83,522,119,561,169,534,117,570);O(115,565,6,6,'#292825')
   });
   return canvasTile('fountain',340,116,(g,R,L,P,O)=>{R(0,101,340,15,'#989283');O(170,99,170,7,'#6596a1');R(162,21,16,84,'#504c43');O(170,75,70,9,'#657c78');O(170,34,33,6,'#595a50');for(let j=0;j<80;j++){const x=90+j*7%155;R(x,77,2,18,'#d6ffff55');R(145+j*17%51,35,2,35,'#cbf2ff3d');O(160+j*7%23,16+j*17%18,2,5,'#f4ffff3d')}})
  }
  // Fixed tower faces, pierced bascule portals and separately projected suspension chains.
  function towerTexture(key){
   if(key==='walk')return canvasTile(key,768,60,(g,R,L,P)=>{
    R(0,0,768,60,'#2f586f');
    for(let x=0;x<768;x+=32){P('#d7dedb',x,8,x+14,26,x+29,8);P('#c6d1cf',x,50,x+15,30,x+29,50);R(x,0,2,60,'#6e94a8')}
    R(0,2,768,5,'#95b0b6');R(0,53,768,4,'#aec2c5')
   });
   return canvasTile(key,480,970,(g,R,L,P,O,T)=>{
    const rnd=series(117);
    function ashlar(x,y,w,h){
     R(x,y,w,h,'#b9ac99');
     for(let j=y;j<y+h-5;j+=8)for(let i=x;i<x+w-9;i+=17)R(i,j,15.5,7,['#bcb4a8','#cabda9','#a79e94','#d3c7b5'][rnd()*4|0]);
     R(x,y,w,h,L(x,y,x+w,y,'#29262057','#ffffef11','#2b211c5a'))
    }
    function gothic(x,y,w,h){
     P('#635d56',x,y-h*.4,x+w*.5,y-h*.65,x+w,y-h*.4,x+w,y+h*.42,x,y+h*.42);
     P('#202a2f',x+3,y-h*.37,x+w*.5,y-h*.57,x+w-3,y-h*.37,x+w-3,y+h*.38,x+3,y+h*.38);
     R(x+w*.5-1,y-h*.55,2,h*.95,'#c9c1ac');R(x+2,y,w-4,3,'#cebfa9');R(x-2,y+h*.39,w+4,4,'#e8daca')
    }
    P('#383e44',104,274,168,101,312,101,376,274);P('#575d62',104,274,168,101,185,101,165,274);
    R(169,99,145,5,'#9a885c');R(239,15,3,87,'#706e6a');P('#ece8df',242,15,284,21,242,32);R(242,21,24,3,'#b22f33');R(254,18,3,11,'#b22f33');
    for(let x=181;x<=300;x+=40){R(x,186,22,71,'#a89d92');P('#252b31',x-3,187,x+11,153,x+25,187);gothic(x+3,226,17,37)}
    ashlar(54,246,372,390);ashlar(47,613,93,355);ashlar(340,613,93,355);
    for(let y of [250,365,468,555,632]){R(45,y,390,14,L(0,y,0,y+14,'#eee4d6','#897967','#453f38','#cdbea4'))}
    for(let y of [319,428,515,599])for(let i=0;i<6;i++)gothic(118+i*42,y,29,62);
    for(let b of [-1,1]){
     g.save();g.translate(240,0);g.scale(b,1);
     ashlar(110,202,92,765);R(109,202,9,762,'#e4d9c6');R(188,204,14,764,'#6e675a');
     P('#3f4549',104,209,156,56,210,209);P('#6a6e6a',106,207,156,56,149,207);R(154,34,4,48,'#9d8e66');
     for(let y=227;y<970;y+=100){R(105,y,105,10,'#887c69');R(104,y,106,5,'#e8d8bc');gothic(132,y+57,34,70)}
     P('#b4a894',0,643,120,638,120,804,92,762,64,716,25,684,0,665);
     P('#4d473e',0,667,26,683,65,714,97,760,110,830,84,768,60,727,21,687,0,674);
     P('#ebe0c7',0,650,39,674,70,703,105,752,108,771,69,710,34,677,0,657);
     R(98,757,20,211,L(74,0,114,0,'#534f48','#ada08e','#edebd9','#696259'));
     for(let y=759;y<=960;y+=18)R(96,y,21,1.8,'#615e55');
     R(96,947,109,22,'#635d59');g.restore()
    }
    R(92,622,296,21,'#427490');R(87,621,306,5,'#b9c5c5');O(240,628,21,24,'#fff0cf');R(225,625,30,5,'#b43027');R(237,609,6,37,'#b43027')
   })
  }
  function suspension(put){
   if(!towerBridge)return;
   const r=towerBridge,mid=r.len/2,dx=width(r)/2+2.6;
   const point=(d,n,y=0)=>({...right(roadPoint(r,1,d+mid),n),y});
   for(let s of [-1,1]){
    const d=s*30.5;
    put({...point(d,0),radius:19,L:point(d,-18.2),R:point(d,18.2)},'portal',680);
    for(let b of [-1,1]){
     const n=dx*b;
     put({...point(0,n),radius:34,L:point(-30.5,n),R:point(30.5,n)},'walk',340);
     for(let j=0;j<22;j++){
      const a=30.5+j*4.6,z=a+4.6,H=x=>2.1+34*(1-(x-30.5)/102)**2;
      put({...point(a*s,n),radius:5,left:point(a*s,n,H(a)),right:point(z*s,n,H(z))},'chain',260)
     }
    }
   }
  }
  function historic(name){
   return canvasTile('heritage'+name,967,618,(g,R,L,P,O,T)=>{
    const line=(x,y,w,h,c='#cfbda0')=>{
     R(x,y,w,h,c);R(x,y,w,3,'#f2e4ce');R(x,y+h-4,w,4,'#34251977')
    };
    const grey=L(0,20,0,607,'#d5cabc','#b4ae9f','#a39988','#958872');
    function arch(x,y,w,h){
     P('#544d43',x,y+h,x,y+w*.52,x+w*.5,y,x+w,y+w*.52,x+w,y+h);
     P('#181f21',x+5,y+h,x+5,y+w*.51,x+w*.5,y+9,x+w-5,y+w*.51,x+w-5,y+h);
     for(let a=x+12;a<x+w-7;a+=10)R(a,y+w*.55,2,h-w*.55,'#887f72');
     for(let j=y+w*.56;j<y+h;j+=24)R(x+3,j,w-6,2,'#857b70')
    }
    function tower(x,y){
     R(x,y,173,618-y,grey);R(x+120,y,53,618-y,'#23263145');
     for(let i=0;i<4;i++){const X=x+i*50;R(X,y-20,22,650-y,L(X,0,X+22,0,'#605953','#e4dcc5','#817a6b'));P('#8d8879',X-3,y-20,X+11,y-93,X+25,y-20);R(X-3,y-24,29,7,'#c6b59c')}
     for(let j=0;j<3;j++)for(let k=0;k<3;k++)arch(x+18+50*j,y+19+145*k,35,111);
     for(let Y=y;Y<600;Y+=145)line(x-7,Y,187,13);
     line(x-8,y+10,190,5);line(x-10,600,193,16)
    }
    if(name==='abbey'){
     P('#514f52',0,417,380,207,575,207,967,420);R(0,401,967,218,grey);
     for(let x=8;x<960;x+=54)arch(x,410,42,163);
     P('#bbb19f',292,335,483,117,686,335);R(292,334,390,280,'#bbb19f');
     arch(378,199,215,221);arch(411,433,149,182);
     for(let j=0;j<3;j++)line(289,406+j*9,390,9);
     for(let i=-2;i<3;i++){R(482+i*35,315,4,84,'#aba692');O(484+i*35,303,17,15,'#716e63');O(484+i*35,303,13,11,'#222c30')}
     O(484,268,30,30,'#a39b8b');O(484,268,24,24,'#34383a');R(479,90,7,92,'#4a4843');R(464,104,37,7,'#4a4843');
     tower(175,93);tower(620,93);return
    }
    const palace=name==='palace',mall=name==='admiralty';
    if(name==='stpauls'){
     const dome=L(337,0,629,0,'#444745','#94999a','#898c8d','#393738');
     O(483,253,147,167,dome);R(337,241,292,216,'#b9b1a0');
     for(let j=-5;j<=5;j++){const x=483+j*27;R(x-8,263,16,110,'#383838');g.strokeStyle='#49494b';g.lineWidth=3;g.beginPath();g.moveTo(483,95);g.quadraticCurveTo(483+j*24,153,x,241);g.stroke()}
     line(319,232,328,19);line(318,355,330,22);R(451,50,64,61,'#a5a094');O(483,49,40,22,dome);R(480,1,7,48,'#806331');R(465,9,34,5,'#806331');
     tower(140,280);tower(651,280)
    }
    const y=palace?308:mall?239:398;
    R(0,y,967,619-y,grey);
    for(let k=0;k<31;k++)R(0,y+k*11,967,1,'#3d352d4d');
    for(let i=0;i<22;i++){
     const x=9+i*44;
     for(let j=0;j<(mall?2:3);j++){
      const yy=y+30+(palace?83:58)*j;
      line(x,yy,29,51,'#ddceb3');R(x+4,yy+3,21,42,L(x,yy,x+14,yy+38,'#171b1b','#45474b'));R(x+14,yy+3,2,41,'#bdbba8');R(x+4,yy+22,21,2,'#bdbba8')
     }
    }
    for(let j=0;j<2;j++)line(0,y-8+j*17,967,13);
    for(let x=0;x<955;x+=15)R(x,y-20,9,12,'#a39886');
    line(0,y-26,967,8);
    if(palace||mall){
     const l=palace?315:160,r=967-l;
     if(mall){for(let x of [230,403,577]){g.globalCompositeOperation='destination-out';R(x,514,155,110,'#fff');O(x+77,514,77.5,80,'#fff');g.globalCompositeOperation='source-over'}}
     for(let x=l;x<=r;x+=palace?54:175){
      R(x,y-18,24,618-y,L(x,0,x+24,0,'#a69d88','#efe5d0','#8f8371','#635849'));line(x-6,y-13,36,16);line(x-6,595,36,19)
     }
     line(l-12,y-46,r-l+46,28);
     T(mall?'ANNO DECIMO EDWARDI SEPTIMI REGIS': '♛',480,y-25,15,'#544d40');
     if(palace){line(361,473,267,22);R(375,455,235,19,'#464136');for(let i=0;i<22;i++)R(376+i*11,456,6,18,'#d8c6b2');R(485,135,4,137,'#564e47');R(488,136,86,42,'#1d3c5d');P('#ede6d5',488,136,504,136,574,178,558,178);P('#fff',488,178,504,178,574,136,558,136);R(488,153,86,9,'#be2529');R(527,136,9,42,'#be2529')}
    }
   })
  }
  // City buses and delivery vans use the vehicle's moving local frame. Unrelated traffic keeps its existing renderer.
  function fleetSkin(kind,face){
   const side=face==='side',front=face==='front',decker=kind==='ddbus',van=kind==='van',W=side?720:284,H=decker?466:300;
   return canvasTile(kind+face,W,H,(g,R,L,P,O,T)=>{
    const rad=van?19:29;
    const paint=van?L(0,0,0,H,'#bac7ce','#e2e6ea','#b4bcc3','#a0a9ae','#d4dbe0','#72777a','#51575a'):L(0,0,0,H,'#a42727','#e02d26','#a90914','#d12922','#b9151a','#92111a','#b02019','#6e1012');
    const glass=L(0,22,0,H-91,'#0b1117','#31404d','#141a22','#07080c','#364854','#1a252b');
    function box(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
    g.save();g.beginPath();g.roundRect(0,0,W,H-27,[rad,rad,7,7]);g.clip();
    R(0,0,W,H,paint);
    R(0,1,W,7,'#ffffff2e');R(0,13,W,2,'#16181b55');
    if(!van){
     const sign=decker?'Victoria Station':'Waterloo',n=decker?'38':'11';
     const z=H-251;
     if(side){
      function windows(y,h){
       box(12,y,W-21,h,10,glass);
       for(let j=0;j<11;j++){
        const x=17+j*63;
        R(x,y+3,55,24,'#72859334');R(x,y+30,56,3,'#090d11');
        O(x+27,y+h*.64,8,10,'#0a1217');O(x+27,y+h*.90,18,15,'#11181c');
        R(x+9,y+3,1.5,h-6,'#d8a06091');R(x+53,y,6,h,'#060c0d');
        P('#ecfaff10',x+12,y+6,x+31,y+6,x+4,y+h*.55,x+4,y+13)
       }
      }
      if(decker){windows(23,111);R(68,144,580,63,'#dfdbca');R(71,147,574,57,'#1a3c53');T('T H E    R O Y A L    G A L L E R Y',359,186,25,'#eeeeeb',542)}
      windows(z+6,103);
      for(let x of [14,302]){box(x,z+1,84,208,8,'#081117');for(let X of [x+6,x+45]){R(X,z+10,33,180,glass);R(X+9,z+25,3,132,'#ffcc7b88');R(X+1,z+92,30,3,'#071016')}}
      R(121,z+14,119,27,'#060708');T(n+'  '+sign,180,z+33,13,'#ffecc4',114,'Arial');
      O(459,z+162,23,23,'#f2efeb');O(459,z+162,17,17,'#aa151e');R(433,z+158,52,9,'#ebeeeb');
      for(let i=0;i<9;i++)R(645,z+113+i*9,58,4,'#521315')
     }else{
      if(decker){box(9,22,266,141,22,glass);R(140,23,4,138,'#07080b');R(21,114,241,4,'#bda479');for(let x of [47,96,182,232]){O(x,96,13,14,'#121a1e');O(x,125,24,22,'#151d22')}}
      box(9,z-20,266,front?172:143,12,'#080c0e');T(n,230,z+15,36,'#ffe8ab',67,'Arial');T(front?sign:'London',98,z+11,19,'#f9e9be',155,'Arial');
      box(13,z+29,258,front?115:87,7,glass);
      if(front){
       O(212,z+71,16,19,'#12171d');O(214,z+107,35,24,'#16202a');
       R(142,z+30,4,110,'#070809');P('#121419',45,z+133,119,z+56,63,z+127,234,z+118,165,z+135)
      }else for(let j=0;j<6;j++)R(57,z+142+j*7,166,4,'#410c0e')
     }
    }else if(side){
     box(162,34,531,157,13,'#687882');box(164,36,529,153,12,paint);
     box(172,44,512,134,9,'#f7faff39');R(445,29,2,227,'#525964');R(138,34,3,229,'#565f64');
     P(glass,11,141,50,42,126,42,126,153,22,153);
     R(14,212,693,14,'#282d33');R(92,172,32,5,'#272a2c');R(391,172,32,5,'#272a2c');R(439,137,263,5,'#676d70');
     R(683,119,23,102,'#ae2820');R(683,157,23,26,'#ddd6c2')
    }else if(front){
     P(glass,15,138,30,42,254,42,269,138);O(206,88,13,16,'#18212a');O(206,120,33,21,'#121619');
     P('#1e2022',21,136,95,117,97,119,49,136);P('#1e2022',125,136,222,112,220,115,160,136);
     P('#879399',16,149,268,149,227,184,56,184);P('#dee2e4',18,149,266,149,224,179,58,179);
     box(65,187,154,60,12,'#181d21');for(let j=0;j<4;j++)R(75,194+11*j,134,3,'#747b7d');
     O(142,208,15,15,'#aeb8bd');O(142,208,11,11,'#2b343a')
    }else{
     box(29,27,226,199,14,'#808990');box(31,29,222,195,12,paint);R(140,28,3,211,'#333d47');
     for(let i of [38,148]){box(i,44,97,103,8,'#a5aeb3');box(i+2,46,93,99,8,paint)}
     R(117,164,18,31,'#1d2227');R(103,19,75,6,'#a52021')
    }
    R(0,H-46,W,19,'#282b2f');R(0,H-47,W,2,'#747778');
    if(!side){
     for(let i of [0,1]){
      const x=i?230:13;
      box(x,H-99,41,29,6,front?'#c6d0ce':'#b21e18');box(x+3,H-95,34,12,4,front?'#eef4ef':'#fd5542');R(x+6,H-79,29,4,front?'#fff4d7':'#f09327');
      box(x+9,H-57,25,10,2,'#0c1013')
     }
     R(110,H-60,64,16,front?'#eeeee4':'#f4be4b');T(van?'LV17 VRN':'LT16 GXR',142,H-48,9,'#1d2124',58,'Arial');
     R(0,0,W,H,L(0,0,W,0,'#111d3170','#ffffff05','#00000002','#10121154'))
    }else R(0,0,W,H,'#10192836');
    g.restore();
    if(side)for(const x of [140,558]){O(x,H-38,46,42,'#0d1014');O(x,H-38,37,36,'#181b1e');O(x,H-38,24,24,'#969b9e');O(x,H-38,15,15,'#34383e');O(x,H-38,6,6,'#909295')}
    else for(let x of [22,224])box(x,H-32,39,32,6,'#111519')
   })
  }
  // Keep all street geometry in memory. Reuse the nearby lists for both mirrors and the main view.
  let localSet;
  function neighbourhood(eye){
   if(!localSet||Math.hypot(localSet.x-eye.x,localSet.z-eye.z)>75){
    const within=(p,d)=>Math.hypot(p.x-eye.x,p.z-eye.z)<d+(p.radius||0);
    localSet={x:eye.x,z:eye.z,parcels:parcels.filter(p=>within(p,630)),signs:streetSigns.filter(p=>within(p,380)),layers:layers.map(l=>l.filter(p=>within(p,835))),roads:roads.filter(r=>distanceRoad(eye,r)<370)};
   }
   return localSet
  }
  function draw(w,h,pal,options={}){
   const ctx=app.ctx,eye=options.eye||playerPoint(),focal=options.focal||lens(w,h),eyeHeight=driverHeight,horizon=h*.46;
   if(!eye||!w||!h)return;
   const around=neighbourhood(eye);
      const cs=Math.cos(eye.psi),sn=Math.sin(eye.psi),slope=w/(2*focal);
   const camera=p=>{const dx=p.x-eye.x,dz=p.z-eye.z;return{x:dx*cs-dz*sn,z:dx*sn+dz*cs,y:p.y||0};};
   const visible=(p,range=1400)=>{const dx=p.x-eye.x,dz=p.z-eye.z,z=dx*sn+dz*cs,r=p.radius||0;return z+r>.5&&z-r<range&&Math.abs(dx*cs-dz*sn)<Math.max(0,z)*slope+r*(1+slope);};
   const project=p=>({x:w/2+p.x*focal/p.z,y:horizon+(eyeHeight-p.y)*focal/p.z,scale:focal/p.z});
   function polygon(points,color){let a=points.map(camera),out=[];for(let i=0;i<a.length;i++){const p=a[i],q=a[(i+1)%a.length],ip=p.z>=.5,iq=q.z>=.5;if(ip)out.push(p);if(ip!==iq){const u=(.5-p.z)/(q.z-p.z);out.push({x:p.x+(q.x-p.x)*u,y:p.y+(q.y-p.y)*u,z:.5});}}if(out.length<3)return;const pts=out.map(project);if(pts.every(p=>p.x<0)||pts.every(p=>p.x>w)||pts.every(p=>p.y>h)||pts.every(p=>p.y<0))return;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=color;ctx.fill();}

   const mirror=!!options.eye;
   const sky=ctx.createLinearGradient(0,0,0,horizon);sky.addColorStop(0,'#6d96bc');sky.addColorStop(.76,'#bacee0');sky.addColorStop(1,'#ecedeb');ctx.fillStyle=sky;ctx.fillRect(0,0,w,horizon+1);
   const clouds=canvasTile('clouds',1400,344,(g,R,L,P,O)=>{
    const rnd=series(257);
    for(let j=0;j<58;j++){
     const X=rnd()*1400,Y=rnd()*364,t=rnd()*1.2+.22;
     for(let i=0;i<32;i++){
      const x=X+(rnd()-.5)*210*t,y=Y-rnd()*36*t,r=64*t*rnd()+2;
      const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#fffefb32');q.addColorStop(1,'#fcfbff00');
      O(x,y,r,r*.77,q)
     }
    }
   });
   const cw=focal*2*Math.PI/3,start=((eye.psi*focal%cw)+cw)%cw;
   for(let x=-start;x<w;x+=cw)ctx.drawImage(clouds,x,0,cw,horizon);
   ctx.fillStyle='#a09c93';ctx.fillRect(0,horizon,w,h-horizon);
   for(const ground of grounds)if(visible(ground,980)&& (ground.color!=='#476e7f'||/Bridge|Thames|Embankment|Millbank/.test(s.ldn.road.name)))polygon(ground.points,ground.color);
   for(let i=0;i<layers.length;i++)if(i!==2)for(const mesh of around.layers[i])if(visible(mesh,690))polygon(mesh.points,i===1?'#56565a':mesh.color);
      // The road grain is sampled in metres on the ground, so its position survives yaw.
   if(!mirror){
    const tar=canvasTile('macadam',512,512,g=>{
     const pixels=g.createImageData(512,512),r=series(684);
     for(let j=0;j<512;j++)for(let i=0;i<512;i++){
      const m=4*(j*512+i),s=r()+r()+r()-1.5;
      pixels.data[m]=pixels.data[m+1]=pixels.data[m+2]=s>0?255:0;pixels.data[m+3]=Math.floor(Math.abs(s)*31)
     }
     g.putImageData(pixels,0,0)
    });
    const pat=ctx.createPattern(tar,'repeat');
    for(let y=9;y<Math.min(h-horizon,Math.max(195,h*.32));){
     const dh=y<50?1:y<120?2:3,sc=(y+dh*.5)/eyeHeight/96,z=focal*eyeHeight/(y+.5*dh);
     const u=((eye.x+sn*z)*96)%512,v=((eye.z+cs*z)*96)%512;
     pat.setTransform({a:sc*cs,b:sc*sn,c:-sc*sn,d:sc*cs,e:w*.5-sc*(cs*u-sn*v),f:horizon+y-sc*(sn*u+cs*v)});
     ctx.fillStyle=pat;ctx.fillRect(0,horizon+y,w,dh+.2);y+=dh
    }
   }
   const laneWhite='#dbd9cdd6',dimTar='#171b2216';
   // Paint each link in its own local coordinates. The existing graph still defines the lane count and usable width.
   for(const r of around.roads){
    const reach=mirror?105:250;
    if(distanceRoad(eye,r)>reach)continue;
    const local=camera(pos(r.A)),rel=r.brg-eye.psi,along=-local.x*Math.sin(rel)-local.z*Math.cos(rel),count=Math.max(1,r.fwd+r.back),lane=width(r)/count,hf=width(r)/2;
    const p=(x,d,y=.012)=>({...right(roadPoint(r,1,d),x),y});
    const stripe=(x,d,dx,l,c)=>polygon([p(x,d),p(x+dx,d),p(x+dx,d+l),p(x,d+l)],c);
    const near=Math.max(16,along-reach),far=Math.min(r.len-16,along+reach);
    if(far<=near)continue;
    for(let j=0;j<count;j++){
     const x=-hf+(j+.5)*lane;
     if(!mirror){
      for(let b of [-1,1]){
       stripe(x+b*.9-.48,near,.96,far-near,'#1c1d2410');
       stripe(x+b*.9-.23,near,.46,far-near,dimTar)
      }
      stripe(x-lane/2,near,.054,far-near,'#191a1e8d');
      if((j+r.networkId)%2===1)stripe(x-lane/2,near,lane,far-near,'#e8d8b20b')
     }
     if(j>0){
      const centre=j===r.fwd,step=centre?6:9;
      for(let d=16+Math.floor((near-16)/step)*step;d<far;d+=step){
       const pt=p(x-.5*lane,d);pt.radius=6;if(!visible(pt,reach))continue;
       stripe(x-.5*lane-.07,d,centre?.155:.13,Math.min(far-d,centre?3.7:2.8),laneWhite)
      }
     }
     const dir=j<r.fwd?1:-1;
     if(r.len>100&&!mirror){
      const d=dir>0?r.len-34:34;
      if(Math.abs(d-along)<86){
       const a=(xx,zz)=>p(x+xx*dir,d+zz*dir);
       polygon([a(-.10,-2.3),a(.10,-2.3),a(.10,.9),a(.55,.5),a(0,2.4),a(-.55,.5),a(-.10,.9)],laneWhite)
      }
     }
    }
    if(mirror)continue;
    for(let b of [-1,1]){
     for(let k=0;k<4;k++)stripe(b*(hf-.43+k*.11),near,b*.12,far-near,'#171a1c28');
     for(let d=24;d<r.len-16;d+=29.4)if(Math.abs(d-along)<76){
      stripe(b*(hf-.35),d,b*.34,.56,'#15181c');
      for(let j=0;j<5;j++)stripe(b*(hf-.32),d+j*.1,b*.25,.03,'#686463')
     }
     for(let d=34;d<r.len-21;d+=63)if(Math.abs(d-along)<62){
      const x=(hf-1.78)*b;
      stripe(x-.4,d,.8,.8,'#343338');stripe(x-.36,d+.03,.72,.74,'#635f59');
      for(let n=0;n<11;n++)stripe(x-.33,d+.05+n*.063,.66,.035,'#383737')
     }
    }
   }

      if(towerBridge){const r=towerBridge,mid=r.len/2,half=width(r)/2,lift=app.bridgeLift?.(s.routeTime)?.open||0,ang=lift*43*Math.PI/180,P=(d,n,y=0)=>({...right(roadPoint(r,1,d),n),y});if(lift>.001){polygon([P(mid-30.5,-half),P(mid+30.5,-half),P(mid+30.5,half),P(mid-30.5,half)],'#42697a');for(const side of [-1,1]){const d=mid+side*30.5,tip=d-side*30.5*Math.cos(ang),H=30.5*Math.sin(ang);polygon([P(d,-half),P(d,half),P(tip,half,H),P(tip,-half,H)],'#555d64');}}for(const side of [-1,1]){const n=side*(half+3);polygon([P(mid-30.5,n-1,34),P(mid+30.5,n-1,34),P(mid+30.5,n+1,36),P(mid-30.5,n+1,36)],'#81a9ad');}}

   const objects=[];
   function facade(from,to,H,tile,light){
    let l=camera(from),r=camera(to),u=0,v=1;
    if(Math.max(l.z,r.z)<.64)return;
    const slopeScreen=(w*.5+2)/focal;
    for(const k of [0,-1,1]){
     const m=k?l.z*slopeScreen+k*l.x:l.z-.64,n=k?r.z*slopeScreen+k*r.x:r.z-.64;
     if(m<0&&n<0)return;
     if(m<0)u=Math.max(u,m/(m-n));if(n<0)v=Math.min(v,m/(m-n))
    }
    if(u>=v)return;
    const q=t=>({x:l.x+(r.x-l.x)*t,z:l.z+(r.z-l.z)*t,y:0});
    let L=q(u),R=q(v);
    if(L.x*R.z>R.x*L.z){[R,L]=[L,R];[u,v]=[v,u]}
    if(u>v){u=1-u;v=1-v}const a=project(L),b=project(R),span=b.x-a.x;
    if(span<.55)return;
    const W=tile.width,T=tile.height,steps=Math.max(1,Math.ceil(Math.max(span/(mirror?27:7),Math.abs(Math.log(R.z/L.z))*(mirror?4:13))));
    let x=a.x,X=u*W,scale=a.scale;
    ctx.save();
    for(let i=1;i<=steps;i++){
     const t=i/steps,y=a.x+t*span,Y=W*(u+(v-u)*t*L.z/((1-t)*R.z+t*L.z)),next=a.scale+t*(b.scale-a.scale),sh=(scale+next)*H*.5;
     // Anchor at the ground floor. Affine strips converge to exact perspective at the kerb.
     ctx.save();const m=(next-scale)/(y-x);
     ctx.transform(1,m*(eyeHeight-H*.105),0,1,x,horizon+eyeHeight*scale+(next-scale)*H*.0525);
     ctx.drawImage(tile,Math.min(X,Y),0,Math.min(W,Math.max(.01,Math.abs(Y-X))),T,0,-sh,y-x+.74,sh+.55);
     ctx.restore();
     x=y;X=Y;scale=next
    }
    const shade=(colour,weight)=>{if(weight<.012)return;ctx.fillStyle=colour;ctx.globalAlpha=weight;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x,a.y-a.scale*H*.84);ctx.lineTo(b.x,b.y-b.scale*H*.84);ctx.lineTo(b.x,b.y);ctx.fill()};
    if(light)shade('#071426',light);if(light)shade('#cfdbdf',C((L.z+R.z-130)/1500,0,.75));ctx.restore()
   }
   const drawSprite=(tile,p,W,H)=>ctx.drawImage(tile,p.x-p.scale*W*.5,p.y-p.scale*H,p.scale*W,p.scale*H);
   function put(p,type,range=350){if(!visible(p,range))return;const q=camera(p);if(q.z>.6)objects.push({type,p,q,depth:q.z})}
   if(towerBridge&&distanceRoad(eye,towerBridge)<510)suspension(put);
   for(const p of squares)put({...p,radius:p.width/2},'square',730);
   for(const p of around.signs)put(p,'sign',270);
   for(const p of landmarks)if(!['nelson','bigben'].includes(p.kind)){
     const sizes={abbey:[90,57],stpauls:[158,110],palace:[96,118],admiralty:[84,57]}[p.kind];
     if(sizes)put({...p,radius:sizes[0]/2,width:sizes[0],height:sizes[1]},'heritage',800);
     else put(p,'landmark',560)
    }
   for(const b of around.parcels){
    if(!visible(b,mirror?240:520))continue;
    const {r,d,hf,side,enabled,l,frontage,high,open,idx}=b,point=(off,n,y=0)=>({...right(roadPoint(r,1,d+off),side*n),y}),left=-l*.5,rightEnd=l*.5;
    const q=camera(b);
    if(open==='park'&&q.z<320)for(const [i,dx] of [35,17,9].entries()){
     const p=point((i-1)*5,hf+dx);put({...p,radius:14,idx:idx+i,seed:b.seed+.52},'tree',310)
    }
    if(enabled)objects.push({type:'block',b,depth:q.z});
    if(b.tree)put({...point(1,hf+2.1),radius:9,idx,seed:b.seed},'tree',350);
    if(b.lamp)put({...point(-3,hf+1.2),radius:2,idx,side,r,seed:b.seed},'lamp',270);
        if(q.z<175&&q.z>-22){
     const surface=(from,to,y,z)=>[point(left,from,y),point(rightEnd,to,y),point(rightEnd,to+z,y),point(left,from+z,y)];
     polygon(surface(hf,hf,.145,3.9),'#a6a197');
     polygon([point(left,hf),point(rightEnd,hf),point(rightEnd,hf,.15),point(left,hf,.15)],'#626361');
     polygon(surface(hf,hf,.145,.28),'#cbc8bc');
     polygon(surface(hf+.27,hf+.27,.146,.048),'#67615d');
     for(let i=0;i<3;i++)polygon(surface(hf+.98+i*.88,hf+.98+i*.88,.147,.023),'#79746b');
     if(q.z<55&&!mirror)for(let j=0;j<17;j++){
      const t=left+l*j/17;polygon([point(t,hf,.15),point(t+.022,hf,.15),point(t+.022,hf+3.8,.15),point(t,hf+3.8,.15)],'#676660')
     }
     if(enabled){
      const sh=(Math.cos(r.brg+.6)*side>.01)?Math.min(hf*1.04,high*.43):1;
      polygon([point(left,frontage,.15),point(rightEnd,frontage,.15),point(rightEnd,frontage-sh),point(left,frontage-sh)],'#10203660');
      for(let j=0;j<3;j++)polygon(surface(frontage-.67+j*.16,frontage-.67+j*.16,.151,.17),'#0a0a1254')
     }
     if(b.tree){
      const x=hf+2;for(let j=0;j<4;j++)polygon([point(-2+j*.45,x+2),point(.6+j*.45,x-3),point(3+j*.45,x-5),point(6+j*.45,x+1),point(1+j*.45,x+3)],'#0a14191c')
     }
     if(b.lamp)polygon([point(-3.1,hf+1.1),point(-2.9,hf+1.2),point(2.1,hf-2),point(2,hf-2.15)],'#10152056');
     if(open==='park'){
      for(let y of [.25,1.05])polygon([point(left,hf+3,y),point(rightEnd,hf+3,y),point(rightEnd,hf+3,y+.08),point(left,hf+3,y+.08)],'#172321');
      if(q.z<83)for(let i=0;i<56;i++){const d=left+i*l/56;polygon([point(d,hf+3,.1),point(d+.05,hf+3,.1),point(d+.05,hf+3,1.39),point(d,hf+3,1.27)],'#131c1c')}
     }
     if(open==='water'||open==='river'){
      for(let y of [.12,.52,1.18])polygon([point(left,hf+2.7,y),point(rightEnd,hf+2.7,y),point(rightEnd,hf+2.7,y+.14),point(left,hf+2.7,y+.14)],r===towerBridge?'#537791':'#234d46');
      for(let i=0;i<34;i++){
       const d=left+i*l/34;polygon([point(d,hf+2.7,.15),point(d+.07,hf+2.7,.15),point(d+.07,hf+2.7,1.3),point(d,hf+2.7,1.3)],'#1c4144')
      }
     }
    }
    if(b.lamp&&b.j%4===0&&enabled)put({...point(1.8,hf+.82),seed:b.seed},'pillar',115);
    if(enabled&&b.seed>.27&&!mirror){
     const n=1+(b.seed*3|0);
     for(let j=0;j<n;j++)put({...point(5-j*(1.5+b.seed),hf+1.21+j*.45),idx:((j*5+idx)%9)},'walker',140)
    }

   }
      const actors=traffic.map(c=>({c,p:trafficPose(c)}));if(s.raceGrid)for(const c of s.rivals||[]){if(!c.gone&&!c.out)actors.push({c,p:actorPose(c)});}
   for(const p of policePoses())actors.push({c:{kind:'police',name:p.name,speed:s.speedMps},p});
   for(const {c,p} of actors){const q=camera(p);if(q.z>1&&q.z<1100&&Math.abs(q.x)<q.z*slope+10)objects.push({depth:q.z,type:'car',c,p,q});}

   objects.sort((a,b)=>b.depth-a.depth);
   for(const o of objects){
    const q=o.q,p=q&&project(q);
    if(o.type==='block'){
     const b=o.b,cs=Math.cos(b.psi),sn=Math.sin(b.psi),ex=(eye.x-b.x)*cs-(eye.z-b.z)*sn,ez=(eye.x-b.x)*sn+(eye.z-b.z)*cs;
     const W=5,D=b.l/2+.04,H=b.high,P=(x,z)=>({x:b.x+cs*x+sn*z,z:b.z-sn*x+cs*z});
     const sheet=elevation(b.style,b.idx);
     if(Math.abs(ex)>W){const x=Math.sign(ex)*W;facade(P(x,-D),P(x,D),H,sheet,sn*Math.sign(ex)>.12?.085:.38)}
     if(Math.abs(ez)>D){const z=Math.sign(ez)*D;facade(P(-W,z),P(W,z),H,sheet,cs*Math.sign(ez)>.2?.33:.15)}
    }else if(o.type==='square')drawSprite(monument(o.p.type),p,o.p.width,o.p.height);
    else if(o.type==='heritage')drawSprite(historic(o.p.kind),p,o.p.width,o.p.height);
    else if(o.type==='tree')drawSprite(planeTree(o.p.idx%4),p,8+o.p.seed*4,11+o.p.seed*4);
    else if(o.type==='landmark'){app.drawCityLandmark?.({...o.p,side:0,worldProjection:{...p,fwd:o.q.z}},o.q.z,0,{},!!pal.night)}
    else if(o.type==='car'){
     ctx.fillStyle='#0d0d13a6';ctx.beginPath();ctx.ellipse(p.x,p.y,p.scale*1.32,p.scale*.14,0,0,Math.PI*2);ctx.fill();
          const kind=o.c.kind;
     if(['van','bus','ddbus'].includes(kind)&&q.z<170){
      const van=kind==='van',W=van?1.01:1.275,L=van?2.91:kind==='bus'?6:5.61,H=van?2.65:kind==='bus'?3.15:4.4,cs=Math.cos(o.p.psi),sn=Math.sin(o.p.psi);
      const at=(x,z)=>({x:o.p.x+x*cs+z*sn,z:o.p.z-x*sn+z*cs}),dx=eye.x-o.p.x,dz=eye.z-o.p.z,xx=dx*cs-dz*sn,zz=dx*sn+dz*cs;
      const b=Math.sign(xx)||1,end=Math.sign(zz)||1;
      polygon([at(-W,-L),at(W,-L),at(W,L),at(-W,L)].map(u=>({...u,y:.05})),'#13151aaf');
      if(Math.abs(xx)>W)facade(at(W*b,-L),at(W*b,L),H,fleetSkin(kind,'side'),0);
      if(Math.abs(zz)>L)facade(at(-W,L*end),at(W,L*end),H,fleetSkin(kind,end>0?'front':'rear'),0);
      if(Math.abs(xx)<=W&&Math.abs(zz)<=L)drawCar(ctx,p.x,p.y,p.scale,o.c,A(o.p.psi-eye.psi),zz>0);
      continue
     }

     const yaw=A(o.p.psi-eye.psi-Math.atan2(q.x,q.z));drawCar(ctx,p.x,p.y,p.scale,o.c,yaw,!!pal.night)
    }
        else if(o.type==='sign'||o.type==='lamp'||o.type==='pillar'||o.type==='walker'){
     const lamp=o.type==='lamp',node=o.p.node,light=node&&node.roads.length>=3?signal(node):'',t=o.type;
     const name=o.p.r?.name?.split(' (')[0]||'',idx=o.p.idx||0;
     const pic=canvasTile(t+(lamp?'':node?name+light:t==='walker'?idx:''),lamp?160:216,460,(g,R,L,P,O,T)=>{
      const pole=L(99,0,116,0,'#121619','#484a4b','#272a28','#0b0d10');
      if(t==='walker'){
       const rnd=series(381+idx*997),suit=['#322c2a','#373f52','#202023','#574233','#475057','#78533d','#9a4438','#606773','#3b3d3a'][idx];
       const x=100+15*rnd(),skin=idx%2?'#c39879':'#98715a',gap=idx%3===2?37:14;
       for(let b of [-1,1]){
        P('#202328',x+b*6,236,x+b*38,229,x+b*(gap+23),437,x+b*gap,439,x+b*7,340);
        O(x+b*(gap+5),438,22,9,'#161619');
        P(suit,x+25*b,107,x+56*b,122,x+66*b,239,x+b*44,250);O(x+b*55,252,9,14,skin)
       }
       O(x,68,31,37,skin);R(x-13,85,26,39,skin);O(x+2,53,33,27,idx%3?'#2f2523':'#8e735a');
       P(suit,x-50,117,x-14,100,x+13,100,x+49,121,x+43,260,x-44,260);R(x-39,138,9,114,'#ffffff11');
       if(idx%3===0){R(x-38,146,72,79,'#202024');R(x-32,151,60,63,'#383539');R(x-19,196,25,4,'#57504a')}
      }else if(t==='pillar'){
       R(40,71,136,374,L(40,0,176,0,'#671b1c','#be362d','#c63a30','#8d1514','#4b1517'));R(38,406,140,45,'#1c2023');
       O(108,74,79,23,'#9f211d');R(25,72,166,21,'#8a241e');R(57,130,99,16,'#120c0b');R(72,181,72,81,'#ccc6b2');T('POST',108,216,18,'#333');
       T('E II R',108,332,27,'#d89861')
      }else if(lamp){
       R(73,152,15,310,L(73,0,88,0,'#0c0f13','#49494b','#101315'));R(68,362,25,100,'#1e2123');
       for(let y of [139,149,160,342,359,420,449])R(65,y,30,6,'#161b20');
       for(let b of [-1,1]){
        P('#191d21',80,163,30*b+80,132,40*b+80,112,47*b+80,117,34*b+80,141,80,181);
        O(80+b*41,98,16,22,L(64+b*41,0,96+b*41,0,'#959793','#faf7df','#c9c4ae'));
        R(80+b*41-17,78,34,5,'#181c1c');O(80+b*41,77,15,6,'#252a28');R(79+b*41,65,3,12,'#191b1b')
       }
       R(78,56,5,90,'#1e2428');O(80,46,6,17,'#252625')
      }else{
       R(102,102,11,358,pole);R(97,399,20,61,'#202120');
       if(light){
        R(78,98,60,158,'#e6e4da');R(81,101,54,152,'#11161a');
        for(let j=0;j<3;j++){
         O(108,127+j*49,22,23,'#090b0e');
         O(108,130+j*49,17,17,light===['red','amber','green'][j]?['#ff352b','#ffbd29','#12ec9b'][j]:'#242629')
        }
       }
       R(1,47,214,48,'#191b20');R(4,50,208,42,'#edeae3');T(name.toUpperCase(),107,78,19,'#1a2025',195,'sans-serif')
      }
     });
     if(lamp)drawSprite(pic,p,2.67,7.68);
     else if(node)drawSprite(pic,p,2.05,4.4);
     else if(t==='pillar')drawSprite(pic,p,.72,1.55);
     else drawSprite(pic,p,.82,1.84)
    }
    else if(o.type==='portal')facade(o.p.L,o.p.R,56,towerTexture('portal'),0);
    else if(o.type==='walk'){
     const a={...o.p.L,y:35},b={...o.p.R,y:35};
     if(camera(a).z>1&&camera(b).z>1)polygon([a,b,{...b,y:38},{...a,y:38}],'#345d70');
    }else if(o.type==='chain'){
     const u=o.p.left,v=o.p.right;
     const bar=(a,b,h,c)=>polygon([{...u,y:u.y+a},{...v,y:v.y+b},{...v,y:v.y+b+h},{...u,y:u.y+a+h}],c);
     bar(0,0,.8,'#33648a');bar(.7,.7,.12,'#dbe3dc');bar(1.1,1.1,.36,'#5089a6');
     const dx=.115*Math.cos(towerBridge.brg),dz=-.115*Math.sin(towerBridge.brg);
     polygon([u,{...u,x:u.x+dx,z:u.z+dz},{x:u.x+dx,z:u.z+dz,y:.1},{...u,y:.1}],'#306384')
    }

   }
   ctx.globalAlpha=1;

   if(nav){const q=camera(nav);if(q.z>1&&q.z<600){const p=project(q);ctx.fillStyle='#f0c661';ctx.beginPath();ctx.arc(p.x,p.y-25,7,0,Math.PI*2);ctx.fill();ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.strokeStyle='#17222c';ctx.lineWidth=3;ctx.strokeText(nav.name,p.x,p.y-40);ctx.fillText(nav.name,p.x,p.y-40);}}
  }
  function policePoses(){
   const result=[];if(!s.ldn)return result;
   for(const c of s.pursuit||[]){const d=Number.isFinite(c.gap)?s.distanceM-c.gap:c.distM;if(Number.isFinite(d))result.push({...right(at(d),c.lane??s.laneOffset),name:c.name||'Police',kind:'police'});}
   if(s.police&&Number.isFinite(s.police.z))result.push({...right(at(s.distanceM+s.police.z),s.laneOffset),name:'Police',kind:'police'});return result;
  }
  function projectWorld(p,w=app.canvas.ownerDocument.defaultView.innerWidth,h=app.canvas.ownerDocument.defaultView.innerHeight){const eye=playerPoint(),dx=p.x-eye.x,dz=p.z-eye.z,cs=Math.cos(eye.psi),sn=Math.sin(eye.psi),z=dx*sn+dz*cs,x=dx*cs-dz*sn,focal=lens(w,h),scale=focal/(z||.00001);return{x:w/2+x*scale,y:h*.46+(driverHeight-(p.y||0))*scale,scale,fwd:z};}
  function projectRelative(d,n=0){return projectWorld(right(at(s.distanceM+d),n));}
  function driverSteer(gain=1){
   const p=playerPoint(),look=C(Math.abs(s.speedMps)*.65,8,24),L=s.ldn;
   const guide=nav?guideAt(s.distanceM+look):null,target=guide?right(guide,guide.lane):right(at(s.distanceM+look),laneOffset(L.road));
   const dx=target.x-p.x,dz=target.z-p.z,angle=A(Math.atan2(dx,dz)-p.psi),st=app.STEERING;
   const yaw=2*Math.sin(angle)/Math.max(4,Math.hypot(dx,dz));
   return C(Math.atan(yaw*st.wheelbase*gain)/(st.maxAngle*C(1.15-Math.abs(s.speedMps)*.013,.44,1)),-1,1);
  }
  function driverTarget(){let target=13.41;const L=s.ldn,k=Math.max(Math.abs(curvature(s.distanceM+12)),Math.abs(curvature(s.distanceM+30)));if(k>.001)target=Math.min(target,Math.sqrt(2/k));if(L.next.roads.length>=3&&signal(L.next)!=='green')target=Math.min(target,Math.sqrt(4*Math.max(0,L.road.len-s.distanceM-6)));for(const c of traffic){if(c.road!==L.road||c.dir!==L.dir)continue;const gap=c.d-s.distanceM;if(gap>0&&gap<Math.max(25,s.speedMps*2))target=Math.min(target,Math.max(0,c.speed+(gap-12)*.4));}return Math.min(target,arrivalSpeedLimit());}
  function drawRear(x,y,w,h,pal,mirror={}){if(w<1||h<1)return;const ctx=app.ctx,eye=right(playerPoint(),mirror.eye||0);ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x+w,y);ctx.scale(-1,1);ctx.fillStyle='#adc7d3';ctx.fillRect(0,0,w,h);draw(w,h,pal,{eye:{...eye,psi:eye.psi+Math.PI+(mirror.yaw||0)},focal:w*.85});ctx.restore();}
  const mapCanvas=app.el.mapCanvas,originalMap=app.drawMap;let mapHits=[],mapZoom=1,mapCentre=null,mapTransform=null,mapDrag=null;
  if(mapCanvas){const doc=mapCanvas.ownerDocument,choice=doc.createElement('select');choice.id='cityDestination';choice.setAttribute('aria-label','Map destination');choice.style.cssText='width:100%;padding:8px;background:#16232d;color:white;border:1px solid #576b74;border-radius:6px';choice.add(new Option('No destination · explore London',''));for(const p of locations.slice().sort((a,b)=>a.name.localeCompare(b.name)))choice.add(new Option(p.name,p.id));(mapCanvas.closest('.smart-screen')||mapCanvas.parentElement).before(choice);choice.style.marginBottom='8px';choice.onchange=()=>destination(choice.value);
   mapCanvas.addEventListener('click',e=>{if(!s.ldn||mapDrag?.moved)return;const rect=mapCanvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top,hit=mapHits.map(p=>({...p,gap:Math.hypot(p.sx-x,p.sy-y)})).sort((a,b)=>a.gap-b.gap)[0];if(hit?.gap<12){destination(hit.id);choice.value=hit.id;}});
   mapCanvas.style.touchAction='none';mapCanvas.addEventListener('wheel',e=>{if(!s.ldn||!mapTransform)return;e.preventDefault();e.stopPropagation();const t=mapTransform,r=mapCanvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,world=t.unproject(x,y),dx=x-t.ox,dz=t.oy-y,cs=Math.cos(t.bearing),sn=Math.sin(t.bearing);mapZoom=C(mapZoom*Math.exp(C(-e.deltaY*.003,-.5,.5)),1,60);const scale=t.fit*mapZoom;mapCentre={x:world.x-(dx*cs+dz*sn)/scale,z:world.z-(-dx*sn+dz*cs)/scale};app.drawMap();},{passive:false});
   mapCanvas.addEventListener('pointerdown',e=>{if(!s.ldn||!mapTransform)return;mapDrag={x:e.clientX,y:e.clientY,cx:mapTransform.cx,cz:mapTransform.cz,moved:false};mapCanvas.setPointerCapture(e.pointerId);});
   mapCanvas.addEventListener('pointermove',e=>{if(!mapDrag||!mapCanvas.hasPointerCapture(e.pointerId))return;const dx=e.clientX-mapDrag.x,dy=e.clientY-mapDrag.y;if(Math.hypot(dx,dy)>4)mapDrag.moved=true;if(mapDrag.moved){const cs=Math.cos(mapTransform.bearing),sn=Math.sin(mapTransform.bearing);mapCentre={x:mapDrag.cx-(dx*cs-dy*sn)/mapTransform.scale,z:mapDrag.cz+(dx*sn+dy*cs)/mapTransform.scale};app.drawMap();}});
   app.drawMap=function(){if(!s.ldn)return originalMap?.();const w=mapCanvas.clientWidth||300,h=mapCanvas.clientHeight||380,dpr=Math.min(2,devicePixelRatio);if(mapCanvas.width!==w*dpr||mapCanvas.height!==h*dpr){mapCanvas.width=w*dpr;mapCanvas.height=h*dpr;}const g=mapCanvas.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);mapTransform=app.renderCityMap(g,w,h,{preset:1,zoom:mapZoom,centre:mapCentre});mapHits=mapTransform.pins.map(p=>({...p,sx:p.x,sy:p.y}));};
  }
  app.cityNetwork={prepare,step,integrate,onRoad,at,curvature,playerPoint,guideAt,navigation,plannedPoints,width,grounds,trees,landmarks,policePoses,projectWorld,projectRelative,driverSteer,driverTarget,signalState:signal,drawRear,trafficStep,draw,locations,destination,trafficPose,actorPose,arrivalSpeedLimit,traffic,roads,buildings,primitives,inspect:()=>({mapView:mapTransform?Object.fromEntries(['w','h','fit','scale','cx','cz','bearing','ox','oy'].map(k=>[k,mapTransform[k]]).concat([['zoom',mapZoom]])):null,destination:nav?.name,arrived:!!nav?.arrived,routePoints,routeLinks:routeLinks.map(l=>l.road.name),roads:roads.length,buildings:buildings.length,traffic:traffic.length}),mapProject:p=>mapTransform?.project(p),get destinationPoint(){return nav;},get routePoints(){return plannedPoints();}};
  app.renderCityMap=(g,width,height,options={})=>drawLondonMap(g,{network:app.cityNetwork,state:s,width,height,...options});
  const physics=app.updatePhysics;app.updatePhysics=function(dt){if(s.ldn)prepare();return physics.call(app,dt);};
 }
root.MUCSCityNetwork={install:installCityNetwork};
})(typeof window==='undefined'?globalThis:window);
