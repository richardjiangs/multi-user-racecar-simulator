function reconstructTrack(name,track,museum,onProgress=()=>{}){
 const app={state:{route:{}},CIRCUITS:{[name]:{}},clamp:(v,a,b)=>Math.max(a,Math.min(b,v))};app.halfWidthAt=d=>app.trackWidthAt(d);
 const window={__Track2App:app},TRACK_DATA={[name]:track},MUSEUM_CARS=museum;
 /* Track 2 circuit model. One arc-length centerline serves physics, map and road.
   XY: TUM racetrack database / OpenStreetMap contributors. Altitude profiles are
   interpolated landmark approximations, not a laser scan. Width profiles are in metres, without the legacy arcade multiplier. */
(function(){
 const app=window.__Track2App,{state,clamp}=app;
 const TAU=Math.PI*2,wrap=(d,L)=>(d%L+L)%L,angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const data=TRACK_DATA;
 const phase=(t,d)=>t.closed===false?clamp(d,0,t.L):wrap(d,t.L);
 function profile(keys,s,closed=true){
  const L=keys[keys.length-1][0];s=closed?wrap(s,L):clamp(s,0,L);let i=0,hi=keys.length-1;while(hi-i>1){const m=(i+hi)>>1;if(keys[m][0]<s)i=m;else hi=m;}
  const a=keys[i],b=keys[i+1],h=b[0]-a[0],u=(s-a[0])/h;
  // Monotone Hermite: continuous grade without overshoot below a valley/above a crest.
  const slope=j=>{if(!closed&&j===0)return (keys[1][1]-keys[0][1])/(keys[1][0]-keys[0][0]);if(!closed&&j===keys.length-1)return (keys[j][1]-keys[j-1][1])/(keys[j][0]-keys[j-1][0]);let A,B,C;if(j===0){A=[keys[keys.length-2][0]-L,keys[keys.length-2][1]];B=keys[0];C=keys[1];}else if(j===keys.length-1){A=keys[j-1];B=keys[j];C=[keys[1][0]+L,keys[1][1]];}else{A=keys[j-1];B=keys[j];C=keys[j+1];}const m=(B[1]-A[1])/(B[0]-A[0]),n=(C[1]-B[1])/(C[0]-B[0]);return m*n<=0?0:2*m*n/(m+n);};
  return (2*u**3-3*u*u+1)*a[1]+(u**3-2*u*u+u)*h*slope(i)+(-2*u**3+3*u*u)*b[1]+(u**3-u*u)*h*slope(i+1);
 }
 function rawAt(t,d){const n=t.points.length,end=t.closed===false,f=phase(t,d)/t.L*(end?n-1:n),i=Math.min(n-2,Math.floor(f)),ii=end?i:Math.floor(f),u=f-ii,a=t.points[ii],b=t.points[(ii+1)%n];return{x:a[0]+(b[0]-a[0])*u,z:a[1]+(b[1]-a[1])*u,y:profile(t.elev,d,!end)};}
 function precise(t,d){const p=rawAt(t,d),lo=t.closed===false?Math.max(0,d-3):d-3,hi=t.closed===false?Math.min(t.L,d+3):d+3,a=rawAt(t,lo),b=rawAt(t,hi),heading=x=>{const a=rawAt(t,x-3),b=rawAt(t,x+3);return Math.atan2(b.x-a.x,b.z-a.z);},left=t.closed===false?Math.max(0,d-4):d-4,right=t.closed===false?Math.min(t.L,d+4):d+4;
  p.psi=Math.atan2(b.x-a.x,b.z-a.z);if(t.closed===false)p.k=angle(heading(right)-heading(left))/Math.max(.01,right-left);else{const aa=rawAt(t,d-8),bb=rawAt(t,d+8);p.k=angle(Math.atan2(bb.x-p.x,bb.z-p.z)-Math.atan2(p.x-aa.x,p.z-aa.z))/8;}p.grade=(b.y-a.y)/Math.max(.01,hi-lo);return p;}
 // Cache geometry once. Open route endpoints clamp instead of joining a false return leg.
 function sample(t,d){const n=t.points.length,end=t.closed===false,den=end?n-1:n;if(!t.samples)t.samples=t.points.map((_,i)=>precise(t,i/den*t.L));const f=phase(t,d)/t.L*den,i=end?Math.min(n-2,Math.floor(f)):Math.floor(f),u=f-i,a=t.samples[i],b=t.samples[(i+1)%n],p={d};for(const k of ['x','z','y','k','grade'])p[k]=a[k]+(b[k]-a[k])*u;p.psi=a.psi+angle(b.psi-a.psi)*u;return p;}
 const current=()=>state.route.active?data[state.route.name]:null;
 function widthAt(d){const t=current();if(!t?.widths)return null;const w=t.widths,ph=phase(t,d);let lo=0,hi=w.length-1;while(hi-lo>1){const m=(hi+lo)>>1;if(w[m][0]<=ph)lo=m;else hi=m;}const u=(ph-w[lo][0])/Math.max(.001,w[hi][0]-w[lo][0]);return (t.widthScale||1.2)*(w[lo][1]+(w[hi][1]-w[lo][1])*u);}
 function at(d){const t=current();return t?sample(t,d):null;}
 function lateral(p,n){return {...p,x:p.x+Math.cos(p.psi)*n,z:p.z-Math.sin(p.psi)*n};}
  function surfacePoint(d,n=0,lift=0){const p=app.trackAt(d);let bank=0;const t=app.trackModel();
    if(state.route.name==='Nardò Ring'){
      // Parabolic crossfall, 25% maximum outer slope. Use the requested road width.
      const H=app.halfWidthAt(d),u=app.clamp((n+H)/(2*H),0,1);p.y+=.125*(2*H)*(1-u)*(1-u);bank=-.25*(1-u);
    }else if(t.banking){
      const shape=(d,n)=>{const p=sample(t,d),k=(sample(t,d-35).k+2*p.k+sample(t,d+35).k)/4,H=app.halfWidthAt(d),sign=Math.sign(k),u=clamp((H-sign*n)/(2*H),0,1),r=t.banking.range,ph=phase(t,d),fade=r?clamp(Math.min(ph-r[0],r[1]-ph)/55,0,1):1,slope=t.banking.maxSlope*clamp(Math.abs(k)/t.banking.curvatureScale,0,1)*fade*fade*(3-2*fade);return {h:H*slope*u*u,bank:-sign*slope*u};};
      const v=shape(d,n);p.y+=v.h;bank=v.bank;p.grade+=(shape(d+1,n).h-shape(d-1,n).h)/2;
    }else if(/Nord|24h/.test(state.route.name)){
      const ph=app.trackWrap(d,t.L),kar=t.labels.find(([s,nm])=>/Karussell/.test(nm)&&Math.abs(ph-s)<95);
      if(kar){const f=Math.cos((ph-kar[0])/95*Math.PI/2),slope=.42*f*f;bank=n>=-5&&n<=4?slope:0;p.y+=app.clamp(n,-5,4)*slope;}
    }
    const v=app.trackLateral(p,n);v.y+=lift+(t.terrain==='rally'?(app.rallyRelief?.(d,n)||0):0);v.bank=bank;return v;
  }

 function surface(d,n=0){const t=current();if(!t)return .1;if(t.terrain==='rally')return app.rallySector(d).rough;const s=phase(t,d),name=state.route.name;let r=name==='Nardò Ring'?.022:name==='Circuit de Monaco'?.12:/Nord|24h/.test(name)?.11:.045;
  if(name==='Circuit de Monaco'&&s>1500&&s<2040)r=.035;
  if(/Nord|24h/.test(name)){for(const [pos,label] of t.labels){if(/Karussell/.test(label)&&Math.abs(s-pos)<100)r=.31;else if(/Pflanzgarten|Sprunghügel|Flugplatz/.test(label)&&Math.abs(s-pos)<130)r=Math.max(r,.16);}}
  if(Math.abs(n)>app.halfWidthAt(d)-.7)r=Math.max(r,.35);return r;
 }
 // Pit roads have tangent-matched entry/exit connectors and a dense service straight.
 // This same path supplies the pavement, support height, markers, garages and fences.
 function prepPit(t){if(!t||t.pit===null)return null;if(t.pitGeometry)return t.pitGeometry;
  if(t.mappedPit){const m=t.mappedPit,points=[];for(let i=0;i<m.points.length;i++){const [mx,mz,my]=m.points[i],end=i===0?sample(t,m.entry):i===m.points.length-1?sample(t,m.exit):null,x=end?.x??mx,z=end?.z??mz,y=end?.y??my,prev=points.at(-1);points.push({x,z,y,q:prev?prev.q+Math.hypot(x-prev.x,z-prev.z):0});}return t.pitGeometry={...m,points,length:points.at(-1).q};}
  const [entry,exit,side,limit]=t.pit,L=t.L,span=L-entry+exit,name=state.route.name;
  const ranges={'Circuit de Monaco':[-90,165],'Nürburgring GP':[-280,230],'Nordschleife':[-100,160],'Nürburgring 24h':[-260,200],'Suzuka Circuit':[-70,330],'Silverstone Circuit':[-65,220],'Circuit de Spa-Francorchamps':[-70,220],'Nardò Ring':[-260,70]};
  const [start,end]=t.serviceRange||ranges[name]||[-80,180],half=4.2*1.2,offset=d=>side*(app.halfWidthAt(d)+half+2.6);
  const pitRoad=(d,n)=>{const p=lateral(sample(t,d),n);if(name==='Nardò Ring'){const H=app.halfWidthAt(d),u=clamp((n+H)/(2*H),0,1);p.y+=.25*H*(1-u)**2;}return p;},service=d=>{if(name!=='Nordschleife')return pitRoad(d,offset(d));const a=pitRoad(L+start,offset(L+start)),b=pitRoad(L+end,offset(L+end)),u=(d-L-start)/(end-start),len=Math.hypot(b.x-a.x,b.z-a.z);return{x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,y:a.y+(b.y-a.y)*u,psi:Math.atan2(b.x-a.x,b.z-a.z),grade:(b.y-a.y)/len};};
  const points=[],append=p=>{const prev=points.at(-1);if(prev&&Math.hypot(p.x-prev.x,p.z-prev.z)<.01)return;p.q=prev?prev.q+Math.hypot(p.x-prev.x,p.z-prev.z):0;points.push(p);};
  function connector(a,b){const len=Math.hypot(b.x-a.x,b.z-a.z),handle=Math.min(len*.34,100),aa={x:a.x+Math.sin(a.psi)*handle,z:a.z+Math.cos(a.psi)*handle,y:a.y+a.grade*handle},bb={x:b.x-Math.sin(b.psi)*handle,z:b.z-Math.cos(b.psi)*handle,y:b.y-b.grade*handle};
   for(let i=0,N=Math.ceil(len/1.4)+8;i<=N;i++){const u=i/N,v=1-u,p={};for(const k of ['x','z','y'])p[k]=v**3*a[k]+3*v*v*u*aa[k]+3*v*u*u*bb[k]+u**3*b[k];append(p);}}
  if(name==='Circuit de Monaco'||name==='Nordschleife'||name==='Circuit de Spa-Francorchamps')connector(sample(t,entry),service(L+start));
  else {append(pitRoad(entry,0));for(let d=entry+1.5;d<L+start;d+=1.5){const u=(d-entry)/(L+start-entry);append(pitRoad(d,offset(d)*u*u*(3-2*u)));}append(service(L+start));}
  const serviceStart=points.at(-1).q;
  for(let d=L+start+1.5;d<L+end;d+=1.5)append(service(d));append(service(L+end));const serviceEnd=points.at(-1).q;
  if(name==='Circuit de Monaco'||name==='Nordschleife')connector(service(L+end),pitRoad(L+exit,0));else for(let d=L+end+1.5;d<L+exit;d+=1.5){const u=(d-L-end)/(exit-end),n=offset(d)*(1-u*u*(3-2*u))**2;append(pitRoad(d,n));}append(pitRoad(L+exit,0));const len=points.at(-1).q;
  return t.pitGeometry={points,length:len,entry,exit,span,side,limit,boxStart:serviceStart+22,boxEnd:serviceEnd-22,limitIn:Math.min(serviceStart,55),limitOut:len-45,half,name:name==='Nardò Ring'?'Test service area':name==='Nordschleife'?'T13 paddock':'Grand Prix pits'};
 }
 function pitNearest(p,min=0,max=Infinity){const pit=prepPit(current());if(!pit)return {distance:Infinity,q:0};let best={distance:Infinity,q:0};
  // Spatial bins avoid scanning the whole pit on each physics step or mesh vertex.
  if(!pit.grid){pit.grid=new Map();for(let i=0;i<pit.points.length-1;i++){const a=pit.points[i],b=pit.points[i+1];const key=Math.floor((a.x+b.x)/40)+','+Math.floor((a.z+b.z)/40);if(!pit.grid.has(key))pit.grid.set(key,[]);pit.grid.get(key).push(i);}}
  const gx=Math.floor(p.x/20),gz=Math.floor(p.z/20);
  for(let x=gx-1;x<=gx+1;x++)for(let z=gz-1;z<=gz+1;z++)for(const i of pit.grid.get(x+','+z)||[]){const a=pit.points[i],b=pit.points[i+1];if(b.q<min||a.q>max)continue;const dx=b.x-a.x,dz=b.z-a.z,u=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz),0,1),v={x:a.x+u*dx,z:a.z+u*dz,y:a.y+(b.y-a.y)*u},dist=Math.hypot(p.x-v.x,p.z-v.z);if(dist<best.distance)best={distance:dist,q:a.q+u*(b.q-a.q),...v};}return best;
 }
 function pitCovers(p,margin=0){if(!prepPit(current()))return false;const near=pitNearest(p),pit=prepPit(current()),apron=near.q>pit.boxStart-15&&near.q<pit.boxEnd+15;
  if(near.distance>Math.max(pit.half,apron?14:0)+margin||Math.abs(near.y-p.y)>3)return false;
  const at=pitAt(near.q),n=(p.x-at.x)*Math.cos(at.psi)-(p.z-at.z)*Math.sin(at.psi);const towardGarage=n*(pit.garageSide||1);return towardGarage>=-pit.half-margin&&towardGarage<=(apron?14:pit.half)+margin;
 }
 function fenceSegments(){const t=current();if(!t)return[];if(t.fences)return t.fences;if(t.fence===false)return [];const name=state.route.name,L=t.L,street=name==='Circuit de Monaco'||t.scene==='street',nords=/Nord|24h/.test(name),ring=name==='Nardò Ring',count=Math.ceil(L/2.5),ds=L/count,out=[];
  for(let i=0;i<count;i++)for(const side of [-1,1]){const d=i*ds,e=(i+1)*ds;if(t.barrierRanges&&!t.barrierRanges.some(v=>d>=v[0]&&d<=v[1]&&(!v[2]||v[2]===side)))continue;const wall=street?.9:nords?2.7:ring?1.8:name==='Suzuka Circuit'&&d>4870&&d<4985?.35:12;
   const a=surfacePoint(d,side*(app.halfWidthAt(d)+wall)),b=surfacePoint(e,side*(app.halfWidthAt(e)+wall)),mid={x:(a.x+b.x)/2,z:(a.z+b.z)/2,y:(a.y+b.y)/2};
   if(pitCovers(mid,1.6)||pitCovers(a,1.6)||pitCovers(b,1.6))continue;
   out.push({a,b,top:street?.95:.7,mesh:street,d,side,index:i});
  }
  return t.fences=out;
 }
 function pitAt(q,t=current()) {if(!t)return null;const p=prepPit(t);if(!p)return null;const a=p.points;q=clamp(q,0,p.length);let lo=0,hi=a.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(a[m].q<q)lo=m;else hi=m;}const u=(q-a[lo].q)/Math.max(.001,a[hi].q-a[lo].q),r={};for(const k of ['x','z','y'])r[k]=a[lo][k]+(a[hi][k]-a[lo][k])*u;const aa=a[Math.max(0,lo-2)],bb=a[Math.min(a.length-1,hi+2)];r.psi=Math.atan2(bb.x-aa.x,bb.z-aa.z);r.grade=(bb.y-aa.y)/Math.max(.1,bb.q-aa.q);r.q=q;return r;}
 // The road and pit share a supported floor at merge areas. Crossfall is sampled
 // across the whole lane, so a tyre cannot sink through Nardò's banked entrance.
 function roadNearest(p,heightTolerance=3){const t=current();if(!t.roadGrid){t.roadGrid=new Map();const count=Math.ceil(t.L/3),ds=t.L/count;for(let i=0;i<count;i++){const a=sample(t,i*ds),b=sample(t,(i+1)*ds),key=Math.floor((a.x+b.x)/40)+','+Math.floor((a.z+b.z)/40);if(!t.roadGrid.has(key))t.roadGrid.set(key,[]);t.roadGrid.get(key).push({a,b,d:i*ds,ds});}}
  let best={distance:Infinity};const gx=Math.floor(p.x/20),gz=Math.floor(p.z/20);for(let x=gx-1;x<=gx+1;x++)for(let z=gz-1;z<=gz+1;z++)for(const seg of t.roadGrid.get(x+','+z)||[]){const {a,b,d,ds}=seg;if(Math.abs((a.y+b.y)/2-p.y)>heightTolerance)continue;const dx=b.x-a.x,dz=b.z-a.z,u=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz),0,1),dist=Math.hypot(p.x-a.x-u*dx,p.z-a.z-u*dz);if(dist<best.distance){const at=d+u*ds,v=sample(t,at),n=(p.x-v.x)*Math.cos(v.psi)-(p.z-v.z)*Math.sin(v.psi);best={distance:dist,d:at,n,p:v};}}return best;
 }
 function pitSurface(q,n=0,lift=0){const p=pitAt(q),v=lateral(p,n),near=roadNearest(v,state.route.name==='Nordschleife'?30:3);v.bank=0;
  if(Number.isFinite(near.distance)){const H=app.halfWidthAt(near.d),blend=clamp((H+1.4-Math.abs(near.n))/1.4,0,1),road=surfacePoint(near.d,near.n);v.y+=(road.y-v.y)*blend;v.bank=blend*((road.bank||0)*Math.cos(p.psi-road.psi)+road.grade*Math.sin(road.psi-p.psi));}
  v.y+=lift;return v;
 }
 function pitCurvature(q){const a=pitAt(q-5),b=pitAt(q+5);return a&&b?angle(b.psi-a.psi)/10:0;}
 function pitBox(slot=1){const p=prepPit(current());if(!p)return null;return p.boxStart+(p.boxEnd-p.boxStart)*((slot%(p.slots||11))+.5)/(p.slots||11);}
 function pitEntry(d,n){const t=current();if(!t)return false;const p=prepPit(t);if(!p)return false;const phase=wrap(d-p.entry,t.L);
  if(phase>p.span*.85||Math.abs(n)<app.halfWidthAt(d)*.60)return false;
  const near=pitNearest(lateral(at(d),n),2,p.boxStart);return near.distance<p.half-.2&&near.q>3;
 }
 function worldPose(){if(state.inPitLane)return pitSurface(state.pitQ||0,state.laneOffset);const p=at(state.distanceM);return p?lateral(p,state.laneOffset):null;}
 function pitMotion(dt,dsdt){if(!state.inPitLane)return dsdt;if(pitHeld())return 0;const t=current(),p=prepPit(t),old=state.pitQ||0;state.pitQ=clamp(old+dsdt*dt,0,p.length);const delta=(state.pitQ-old)/p.length*p.span;return delta/dt;}
 function pitHeld(){return state.inPitLane&&(state.pitStage==='box'||state.pitStage==='service');}
 function serviceZone(q,n){const box=pitBox(app.TEAM.slot),p=prepPit(current());n*=p.garageSide||1;return (Math.abs(q-box)<=3&&n>=1.3&&n<=4.5)||(Math.abs(q-box)<=5.5&&n>=p.half-.1&&n<=p.half+8.2);}
 function openService(){state.pitAutoStart=3;state.pitStage='box';state.pitArmed=true;state.pitMenuOpen=true;state.speedMps=0;state.pitFuelAdd=0;state.pitTireSel=state.tyreComp==='soft'?'medium':'soft';app.holdContactPlayer?.();app.showToast('Pit crew ready. Choose tyres; service starts automatically in 3 seconds.','Pit crew');}
 function requestPit(){const p=app.pitModel();if(!p)return false;
  if(state.inPitLane){
   if(state.pitStage==='box'){state.pitMenuOpen=true;return true;}
   if(state.pitStage==='service'){app.showToast(`Repairs in progress · ${Math.ceil(state.pitService)} s remaining.`,'Pit crew');return true;}
   state.pitArmed=true;state.pitStage='enter';app.showToast('Service requested. Stop in the teal your service bay; if you passed it, reverse carefully back to it.','Pit crew');return true;
  }
  return false;
 }
 function leavePit(message){const before=app.contactPose?.()||pitSurface(state.pitQ,state.laneOffset),oldHeading=app.contactPose?.()?.psi??(before.psi+state.headingRel),near=roadNearest(before);
  if(!Number.isFinite(near.distance))return false;
  const t=current(),lap=Math.round((state.distanceM-near.d)/t.L);state.distanceM=lap*t.L+near.d;state.laneOffset=near.n;state.headingRel=angle(oldHeading-near.p.psi);state.inPitLane=false;state.pitStage='';state.pitArmed=false;state.pitMenuOpen=false;
  if(message)app.showToast(message,'Pit Wall');return true;
 }
 function pitStep(dt,TEAM){const t=current();if(!t)return;const p=prepPit(t);if(!p)return;state.pitLimitKmh=p.limit;
  if(!state.inPitLane&&pitEntry(state.distanceM,state.laneOffset)){
   const before=lateral(at(state.distanceM),state.laneOffset),nearest=pitNearest(before,0,p.boxStart),near=nearest.q;
   if(nearest.distance>p.half+.2)return;
   const v=pitAt(near),oldHeading=at(state.distanceM).psi+state.headingRel;
   state.pitQ=near;state.pitBase=Math.floor((state.distanceM-p.entry)/t.L)*t.L+p.entry;
   state.distanceM=state.pitBase+near/p.length*p.span;
   state.laneOffset=(before.x-v.x)*Math.cos(v.psi)-(before.z-v.z)*Math.sin(v.psi);state.headingRel=angle(oldHeading-v.psi);
   state.inPitLane=true;if(Object.values(state.sys).some(v=>v>.005)||state.tyreWear>.75)state.pitArmed=true;state.pitStage=state.pitArmed?'enter':'transit';
   app.showToast(`${p.name} · ${p.limit} km/h at the white limiter line. ${state.pitArmed?'Stop at the teal your service bay.':'Stop in the teal your service bay for service, or follow the fast lane to the exit.'}`, 'Pit Wall');
  }
  if(!state.inPitLane)return;
  const q=state.pitQ,box=pitBox(TEAM.slot),err=box-q,pl=p.limit/3.6;
  // Driving out across a grass verge leaves the pit route; it is not an invisible
  // lane constraint or a speed limiter following the car around the circuit.
  if(!pitHeld()&&(state.laneOffset*(p.garageSide||1) < -p.half-2||state.laneOffset*(p.garageSide||1) > (q>p.boxStart-15&&q<p.boxEnd+15?16:p.half+2))){if(leavePit('Left the pit lane.'))return;}
  const limit=v=>{state.speedMps=Math.min(state.speedMps,v);app.limitContactSpeed?.(v);};
  // Existing assisted pit service is retained; no teleport to a fixed side of the circuit.
  const boxOffset=state.pitStage==='enter'?3.1*clamp((50-err)/35,0,1):state.pitStage==='box'||state.pitStage==='service'?3.1:3.1*clamp((box+35-q)/35,0,1);
  // The tyres steer through the actual entry and exit. No lateral/heading teleport.
  state.pitTargetOffset=state.pitStage==='transit'?0:boxOffset*(p.garageSide||1);
  if(q>=p.limitIn&&q<=p.limitOut)limit(pl);
  if((state.pitStage==='enter'||state.pitStage==='transit')&&serviceZone(q,state.laneOffset)&&Math.abs(state.speedMps)<1.5)openService();
  if(state.pitStage==='enter'){
   if(err>=-2&&err<70&&state.gearMode!=='R')limit(Math.sqrt(Math.max(0,2*12*Math.max(0,err-.4))));
   if(serviceZone(q,state.laneOffset)&&Math.abs(state.speedMps)<1.5)openService();
  }else if(state.pitStage==='box'){state.speedMps=0;state.pitAutoStart-=dt;if(state.pitAutoStart<=0||state.testDriver)app.pitConfirm();}
  else if(state.pitStage==='service'){state.speedMps=0;state.pitService-=dt;if(state.pitService<=0){const s=state.sys;if(state.realMode){state.tyreWear=0;for(const k of Object.keys(s))s[k]=0;state.retired=false;state.failRisk=0;state.damage=0;state.fuelKg=clamp(state.fuelKg+state.pitFuelAdd,0,110);}state._boxCalled=false;app.holdContactPlayer?.();state.tyreComp=state.pitTireSel;state.pitStops++;state.gearMode='G';state.curGear=1;state.pitStage='exit';app.showToast('Released in first. Hold the limiter to the exit line.','Pit crew');}}
  if(q>=p.length-.25&&state.pitStage!=='box'&&state.pitStage!=='service'){
   const pit=pitAt(p.length),road=at(state.distanceM),before=lateral(pit,state.laneOffset),old=pit.psi+state.headingRel;state.laneOffset=(before.x-road.x)*Math.cos(road.psi)-(before.z-road.z)*Math.sin(road.psi);state.headingRel=angle(old-road.psi);state.inPitLane=false;state.pitStage='';state.pitArmed=false;state.pitMenuOpen=false;app.showToast('Pit exit — follow the blend line and check the mirrors.','Pit Wall');
  }
 }
 function rivalPit(r,dt){const t=current();if(!t)return false;const p=prepPit(t);if(!p)return false;const phase=wrap(r.distM,t.L);
  if(!r.pitState&&(r.wantPit||r.limp)&&wrap(phase-p.entry,t.L)<95){r.pitState='in';r.pitQ=0;r.pitBase=Math.floor((r.distM-p.entry)/t.L)*t.L+p.entry;}
  if(!r.pitState)return false;const box=pitBox(r.slot||0),remain=box-(r.pitQ||0),lim=p.limit/3.6;
  if(r.pitState==='in'){r.speedMps=Math.min(lim,Math.sqrt(Math.max(0,24*Math.max(0,remain-.25))));if(remain<1&&remain>=-3){r.speedMps=0;if(r.limp){r.gone=true;r.out=true;return true;}r.pitState='box';r.pitT=(r.pitS||2.6)+(r.needsFix?5.5*(r.fixS||1):0);}}
  else if(r.pitState==='box'){r.speedMps=0;r.pitT-=dt;if(r.pitT<=0){r.wear=0;r.needsFix=false;r.wantPit=false;r.pitState='exit';}}
  else r.speedMps=Math.min(lim,r.speedMps+9*dt);
  r.pitQ=clamp((r.pitQ||0)+r.speedMps*dt,0,p.length);r.distM=r.pitBase+r.pitQ/p.length*p.span;r.lane=r.pitState==='in'?3.1*clamp((50-remain)/35,0,1):r.pitState==='box'?3.1:3.1*clamp((box+35-r.pitQ)/35,0,1);r.lane*=p.garageSide||1;r.brake=r.pitState==='box'?1:0;
  if(r.pitQ>=p.length){r.pitState='';r.pitQ=null;}return true;
 }
 Object.assign(app,{serviceZone,pitHeld,requestPit,pitSurface,roadNearest,pitNearest,pitCovers,fenceSegments,surfacePoint,trackData:data,trackPhase:phase,trackModel:current,trackWidthAt:widthAt,trackAt:at,trackSample:sample,trackSurface:surface,trackLateral:lateral,trackProfile:profile,trackWrap:wrap,trackAngle:angle,pitModel:()=>current()?prepPit(current()):null,pitAt,pitBox,pitEntry,pitMotion,pitStep,pitCurvature,rivalPit,worldPose});
 for(const [name,t] of Object.entries(data)){const c=app.CIRCUITS[name];if(!c)continue;c.dist=t.L;c.loop=t.closed!==false;c.corners=t.count||c.corners;c.blurb=`${(t.L/1000).toFixed(3)} km ${name} · ${t.terrain==='rally'?'2026 stage reconstruction':t.scene==='cinematic'?'Film-inspired mission':'Track 2.0'}`;c.track=t.labels.map(([at,name])=>({at,dir:Math.sign(sample(t,at).k)||1,deg:60,len:60,name}));}
})();

/* Shared surface samples for the prebuilt rally mesh and vehicle. No terrain
   is generated during driving; every height comes from the loaded route. */
(function(){
 const a=window.__Track2App,s=a.state,C=a.clamp;
 const types={
  piste:{surf:'Hard sandy piste',grip:.82,rough:.20,color:'#b29a74',dune:0},
  gravel:{surf:'Gravel piste',grip:.78,rough:.32,color:'#978c77',dune:0},
  wadi:{surf:'Dry wadi · stones',grip:.74,rough:.49,color:'#96856e',dune:0},
  rock:{surf:'Rocky ground',grip:.72,rough:.59,color:'#8e8070',dune:0},
  canyon:{surf:'Rock canyon',grip:.75,rough:.43,color:'#ab8462',dune:0},
  sand:{surf:'Sandy piste',grip:.67,rough:.23,color:'#c4a675',dune:.35},
  dunes:{surf:'Dune field',grip:.61,rough:.16,color:'#d5b47c',dune:1},
  fesh:{surf:'Fesh-fesh · buried rocks',grip:.63,rough:.54,color:'#baa38a',dune:0},
  salt:{surf:'Chott · salt flat',grip:.76,rough:.10,color:'#cecab6',dune:0},
  grove:{surf:'Acacia grove · winding piste',grip:.76,rough:.30,color:'#a49576',dune:0},
  coast:{surf:'Coastal gravel',grip:.78,rough:.22,color:'#b8ab8c',dune:0},
  transfer:{surf:'Neutralised paved transfer',grip:1,rough:.035,color:'#54595a',dune:0}
 };
 function sector(d,t=a.trackModel()) {if(t?.terrain!=='rally')return null;const v=t.sectors;let lo=0,hi=v.length;while(lo+1<hi){const m=(lo+hi)>>1;if(v[m][0]<=d)lo=m;else hi=m;}return {kind:v[lo][1],...types[v[lo][1]]};}
 // Fixed, band-limited road relief. The renderer exports the same 3 m stations.
 function relief(d,n=0,t=a.trackModel()){
  if(t?.terrain!=='rally')return 0;
  const step=t.L/Math.ceil(t.L/3),q=C(d,0,t.L)/step,i=Math.min(Math.floor(q),Math.ceil(t.L/3)-1),u=q-i;
  const knot=D=>{const A=sector(Math.max(0,D-12),t).rough,B=sector(Math.min(t.L,D+12),t).rough,r=(A+B)*.5;
   const broad=.17*Math.sin(D*.097+.7*Math.sin(D*.013))+.095*Math.sin(D*.251+.4)+.038*Math.sin(D*.51+1.8),cross=.013*Math.sin(D*.17+.9)+.007*Math.sin(D*.39);
   return r*(broad+n*cross);};
  return knot(i*step)*(1-u)+knot((i+1)*step)*u;
 }
 function step(dt){const t=a.trackModel();if(t?.terrain!=='rally')return false;const d=s.distanceM,v=Math.abs(s.speedMps),terr=sector(d),p=a.trackAt(d),slope=p.grade;
  a.rallyWeatherStep?.(dt);
  const wb=a.track2Vehicle?.wheelbase||3,tw=(a.track2Vehicle?.halfWidth||1)*1.8,n=s.laneOffset||0;
  const wheel=[relief(d+wb/2,n-tw/2),relief(d+wb/2,n+tw/2),relief(d-wb/2,n-tw/2),relief(d-wb/2,n+tw/2)],mean=wheel.reduce((x,y)=>x+y,0)/4;
  let body=s.rallyBody;
  if(!body||Math.abs(d-body.d)>30){body=s.rallyBody={heave:mean,pitch:(wheel[0]+wheel[1]-wheel[2]-wheel[3])/(2*wb),roll:(wheel[1]+wheel[3]-wheel[0]-wheel[2])/(2*tw),vh:0,vp:0,vr:0,d};}
  const spring=(pos,vel,target,omega)=>{const acceleration=omega*omega*(target-body[pos])-1.3*omega*body[vel];body[vel]+=acceleration*dt;body[pos]+=body[vel]*dt;return acceleration;};
  const verticalAccel=spring('heave','vh',mean,10.5);spring('pitch','vp',(wheel[0]+wheel[1]-wheel[2]-wheel[3])/(2*wb),9);spring('roll','vr',(wheel[1]+wheel[3]-wheel[0]-wheel[2])/(2*tw),8.5);body.d=d;
  s.susComp=C((mean-body.heave)/.175,-1,1);s.rallyHeave=C(body.heave-relief(d,n),-.22,.22);s.rallyPitch=C(body.pitch,-.10,.10);s.rallyRoll=C(body.roll,-.09,.09);
  s.duneGrade=slope;s._gradeAccel=-9.81*slope/Math.sqrt(1+slope*slope);
  const normalAccel=v*v*(a.trackAt(d+4).grade-a.trackAt(Math.max(0,d-4)).grade)/8;
  if(!s.airborne&&normalAccel< -9.81&&v>8){s.airborne=true;s._rallyY=p.y;s._rallyVy=v*slope;}
  if(s.airborne){s._rallyVy-=9.81*dt;s._rallyY+=s._rallyVy*dt;if(s._rallyY<=p.y){s.airborne=false;body.vh-=C(Math.abs(s._rallyVy-v*slope)*.18,0,1.6);s._rallyY=p.y;}}
  s.rallyAirHeight=s.airborne?Math.max(0,s._rallyY-p.y):0;
  const load=C(1+verticalAccel/9.81,.35,1.35);let grip=terr.grip*Math.sqrt(load)*(s.rallyWeather?.wetGrip||1);
  s.bogging=terr.grip<.7&&v<7&&s.throttle>.65&&!s.xMode;if(s.bogging)grip*=.8;if(s.airborne)grip*=.05;s.gripMul=C(grip,.03,1.2);return true;
 }
 function begin(dt){if(a.trackModel()?.terrain==='rally')step(dt);else{Object.assign(s,{rallyHeave:0,rallyPitch:0,rallyRoll:0,rallyAirHeight:0,rallyBody:null,rallyWeather:null});}}
 const oldRequest=a.requestPit,oldHeld=a.pitHeld,oldStep=a.pitStep;
 function serviceNear(){const t=a.trackModel();if(t?.terrain!=='rally')return false;return (t.serviceZones||[]).some(([lo,hi])=>Math.abs(s.distanceM-(lo+hi)/2)<38&&Math.abs(s.laneOffset-(a.halfWidthAt(s.distanceM)+11))<9);}
 a.requestPit=()=>{if(a.trackModel()?.terrain!=='rally')return oldRequest();if(!serviceNear()){a.showToast('Assistance is available only at the marked service truck. Stop beside it and request service.','Rally assistance');return true;}if(Math.abs(s.speedMps)>1.5){a.showToast('Stop beside the service truck first.','Rally assistance');return true;}if(!s.rallyService){s.rallyService=s.realMode?12:5;s.rallyServiceRequested=true;a.holdContactPlayer?.();a.showToast(s.realMode?'Crew servicing tyres and repairing damage…':'Practice service in progress…','Rally assistance');}return true;};
 a.pitHeld=()=>oldHeld()||s.rallyService>0;
 a.pitStep=(dt,team)=>{if(a.trackModel()?.terrain!=='rally')return oldStep(dt,team);if(!s.rallyService)return;s.speedMps=0;s.rallyService=Math.max(0,s.rallyService-dt);if(!s.rallyService&&s.rallyServiceRequested){s.rallyServiceRequested=false;if(s.realMode){s.damage=0;s.tyreWear=0;s.retired=false;s.failRisk=0;for(const k of Object.keys(s.sys))s.sys[k]=0;}s.pitStops++;a.showToast('Service complete — check the route before rejoining.','Rally assistance');}};
 Object.assign(a,{rallyTypes:types,rallySector:sector,rallyStep:step,rallyRelief:relief,rallyBegin:begin});
})();

/* Hand-authored world-space coachwork. The F1 rival renderer does not call this.
   Stations run rear to nose; each family has its own silhouette and glazing. */
function drawDetailedRoadCar(mesh,info={}){
 const {point:P,quad:Q,triangle:T,box:B}=mesh,name=info.name||'',paint=info.paint||[170,25,24],accent=info.accent||[213,215,207],dark=[19,25,28],glass=[39,61,72],metal=[133,147,151];
 const family=/Dacia|Sandrider/.test(name)?'dacia':/· Ford|Raptor/.test(name)?'ford':/· Toyota|Hilux/.test(name)?'hilux':/Prodrive|Hunter/.test(name)?'hunter':/X-raid|Century/.test(name)?'raid':/Bugatti|Veyron/.test(name)?'bugatti':/Porsche|911/.test(name)?'porsche':/McLaren/.test(name)?'mclaren':/Lamborghini/.test(name)?'lambo':/Koenigsegg/.test(name)?'koenigsegg':/Valkyrie|AMG ONE/.test(name)?'prototype':/Aston/.test(name)?'aston':/Rimac/.test(name)?'rimac':/Maserati/.test(name)?'maserati':/BMW|Audi|Mercedes|Tesla|Nissan|Supra|Lancer|Jaguar/.test(name)?'saloon':'ferrari';
 const raid=['dacia','ford','hilux','hunter','raid'].includes(family),open=info.open||info.kind==='barchetta';
 const specs={ // length, width, height, rear axle, front axle, wheel radius
  bugatti:[4.46,2.0,1.20,-1.31,1.40,.36],porsche:[4.53,1.88,1.30,-1.22,1.27,.35],mclaren:[4.60,1.95,1.18,-1.37,1.33,.35],lambo:[4.56,1.96,1.16,-1.33,1.36,.35],koenigsegg:[4.73,2.03,1.21,-1.39,1.40,.36],prototype:[4.65,2.00,1.07,-1.43,1.35,.35],aston:[4.72,1.96,1.21,-1.37,1.37,.35],rimac:[4.75,1.99,1.20,-1.42,1.33,.36],maserati:[4.67,1.97,1.22,-1.38,1.30,.35],saloon:[4.9,1.93,1.42,-1.43,1.45,.36],ferrari:[4.58,1.94,1.18,-1.37,1.32,.35],dacia:[4.14,2.20,1.81,-1.5,1.5,.47],ford:[4.68,2.30,1.98,-1.5,1.5,.47],hilux:[4.81,2.30,1.89,-1.57,1.57,.47],hunter:[4.60,2.30,1.85,-1.5,1.5,.47],raid:[4.5,2.2,1.9,-1.50,1.50,.47]};
 let [L,W,H,rear,front,R]=specs[family];if(info.L){L=info.L;H=info.H;W=info.kind==='openwheel'?1.8:1.78;rear=-info.wb/2;front=info.wb/2;R=(info.wheel||.65)/2;}
 const stations={
  bugatti:[[0,.83,.69],[.12,1,.80],[.3,1,.81],[.5,.91,.72],[.68,.96,.67],[.85,1,.58],[1,.77,.43]],
  porsche:[[0,.81,.65],[.15,1,.76],[.36,.95,.80],[.55,.85,.70],[.73,.98,.58],[.88,.92,.52],[1,.73,.38]],
  mclaren:[[0,.9,.65],[.16,1,.78],[.34,.97,.66],[.52,.83,.55],[.72,.96,.53],[.87,1,.56],[1,.79,.30]],
  lambo:[[0,.92,.73],[.18,1,.73],[.34,.98,.62],[.55,.84,.55],[.77,.99,.52],[.9,.91,.42],[1,.68,.28]],
  koenigsegg:[[0,.87,.73],[.15,1,.83],[.32,.95,.69],[.51,.84,.59],[.72,1,.56],[.9,.98,.45],[1,.72,.33]],
  prototype:[[0,.9,.55],[.17,1,.65],[.35,.72,.40],[.55,.68,.38],[.72,.89,.48],[.88,.96,.54],[1,.54,.21]],
  aston:[[0,.82,.66],[.15,1,.77],[.34,.92,.69],[.54,.86,.60],[.74,.95,.61],[.9,.93,.48],[1,.71,.35]],
  rimac:[[0,.82,.69],[.15,1,.76],[.34,.91,.67],[.54,.86,.58],[.76,.97,.59],[.9,.96,.49],[1,.77,.36]],
  maserati:[[0,.82,.65],[.15,1,.74],[.35,.91,.63],[.53,.88,.60],[.75,.97,.55],[.9,.9,.43],[1,.69,.33]],
  saloon:[[0,.85,.75],[.15,.96,.78],[.35,1,.81],[.53,.98,.78],[.73,.96,.73],[.90,.94,.67],[1,.85,.51]],
  ferrari:[[0,.85,.69],[.15,1,.76],[.35,.94,.61],[.53,.85,.59],[.73,.96,.60],[.91,.94,.46],[1,.75,.29]],
  dacia:[[0,.69,.90],[.12,.88,1.05],[.3,1,1.06],[.5,.81,1.08],[.68,.9,.95],[.88,1,.88],[1,.72,.62]],
  ford:[[0,.82,1.07],[.12,1,1.13],[.30,.98,1.20],[.5,.93,1.26],[.70,.93,1.31],[.89,1,1.26],[1,.87,1.02]],
  hilux:[[0,.86,1.12],[.13,1,1.12],[.32,.96,1.16],[.52,.88,1.24],[.70,.94,1.19],[.88,1,1.14],[1,.86,.99]],
  hunter:[[0,.75,.89],[.15,1,1.04],[.33,.96,1.09],[.53,.79,1.13],[.73,.94,1.12],[.90,1,1.04],[1,.69,.77]],
  raid:[[0,.72,.96],[.15,1,1.12],[.33,.95,1.14],[.53,.83,1.14],[.73,.99,1.04],[.90,.98,.90],[1,.71,.71]]
 };
 const shade=(c,f)=>c.map(v=>Math.min(255,v*f)),quad=(a,b,c,d,color)=>Q(P(...a),P(...b),P(...c),P(...d),color);
 let profile=stations[family];
 if(info.p){const clean=info.p.filter((p,i,arr)=>!i||p[0]!==arr[i-1][0]);profile=clean.map(([u,y])=>[1-u,.72+.26*Math.sin(Math.PI*u),Math.min(y,H*.65)]).reverse();}
 const cross=[[-1,.48],[-1,.82],[-.91,.99],[-.66,1.035],[0,1.045],[.66,1.035],[.91,.99],[1,.82],[1,.48]];
 for(let i=0;i<profile.length-1;i++){const a=profile[i],b=profile[i+1];for(let j=0;j<cross.length-1;j++){const c=cross[j],d=cross[j+1],V=(v,c)=>[c[0]*W*.5*v[1],Math.max(raid?.48:.18,v[2]*c[1]),(v[0]-.5)*L];quad(V(a,c),V(a,d),V(b,d),V(b,c),shade(paint,.7+.3*Math.max(0,1-Math.abs(c[0]))+.09*c[0]));}}
 for(const k of [0,profile.length-1]){const v=profile[k],z=(v[0]-.5)*L;for(let j=0;j<cross.length-1;j++)T(P(0,raid?.49:.19,z),P(cross[j][0]*W*.5*v[1],Math.max(raid?.48:.18,v[2]*cross[j][1]),z),P(cross[j+1][0]*W*.5*v[1],Math.max(raid?.48:.18,v[2]*cross[j+1][1]),z),shade(paint,k?.86:.65));}
 let cabin=family==='porsche'?[-.92,-.37,.63,1.16]:family==='saloon'?[-1.25,-.60,.61,1.25]:family==='dacia'?[-.85,-.56,.30,.98]:family==='ford'?[-.95,-.68,.44,1.13]:family==='hilux'?[-1.16,-.73,.38,.98]:family==='hunter'?[-.98,-.55,.43,1.05]:[-.9,-.44,.38,1.12],belt=raid?1.12:family==='saloon'?.78:.66;
 if(info.glass)cabin=[info.glass.at(-1)[0],info.glass[2][0],info.glass[1][0],info.glass[0][0]].map(u=>(.5-u)*L);
 if(!open&&!raid&&!info.L){
  // Compound roof curvature and separate framed quarter lights. A curved
  // greenhouse reads very differently from a single rectangular glass box.
  const [back,rback,rfront,fwd]=cabin,wb=W*.38,rb=family==='prototype'?.43:.60;
  const rings=[[back,wb,belt],[rback-.10,rb*.98,H*.94],[rback+.12,rb,H],[rfront-.10,rb,H*.99],[rfront+.08,rb*.96,H*.94],[fwd,wb,belt]];
  const section=[[-1,0],[-.90,.055],[-.65,.098],[0,.12],[.65,.098],[.90,.055],[1,0]];
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<section.length-1;j++){
   const V=(r,c)=>[r[1]*c[0],r[2]+c[1]*(i===0||i===4?.6:1),r[0]],a=rings[i],b=rings[i+1];
   quad(V(a,section[j]),V(a,section[j+1]),V(b,section[j+1]),V(b,section[j]),i===0?shade(glass,.76):i===4?shade(glass,1.2):shade(paint,1.04+.10*(1-Math.abs(section[j][0]))));
  }
  for(const side of[-1,1]){
   const vertices=[[side*wb,belt,back],[side*rb,H*.94,rback-.1],[side*rb,H*.99,rfront],[side*wb,belt,fwd]];
   quad(...vertices,shade(glass,side>0?.96:.70));
   // A/B/C pillars, lower brightwork, quarter-window divider and door seams.
   for(const [z,r]of[[back,rback-.1],[fwd,rfront]])quad([side*wb,belt,z],[side*rb,H*.98,r],[side*(rb+.045),H*.98,r+.045],[side*(wb+.025),belt,z+.045],shade(paint,.9));
   quad([side*(wb+.012),belt+.025,-.28],[side*(rb+.012),H*.99,-.28],[side*(rb+.013),H*.99,-.24],[side*(wb+.014),belt+.025,-.24],dark);
   B(side*(wb+.015),belt-.016,(back+fwd)/2,.024,.022,fwd-back,metal);
   B(side*(wb+.025),belt-.060,-.17,.030,.028,.19,metal);
   B(side*(wb+.12),belt+.13,fwd-.19,.20,.075,.25,paint);B(side*(wb+.13),belt+.145,fwd-.30,.16,.036,.021,metal);
  }
 }else if(!open){const [back,rback,rfront,fwd]=cabin,roof=H,rb=raid?.65:family==='prototype'?.44:.61,wb=raid?.86:W*.38;
  quad([-wb,belt,back],[wb,belt,back],[rb,roof,rback],[-rb,roof,rback],raid?dark:glass);quad([-rb,roof,rback],[rb,roof,rback],[rb,roof,rfront],[-rb,roof,rfront],shade(paint,1.08));quad([-rb,roof,rfront],[rb,roof,rfront],[wb,belt,fwd],[-wb,belt,fwd],shade(glass,1.35));
  for(const side of [-1,1]){quad([side*wb,belt,back],[side*rb,roof,rback],[side*rb,roof,rfront],[side*wb,belt,fwd],shade(glass,side>0?1:.6));for(const z of [back,fwd]){const r=z===back?rback:rfront;quad([side*wb,belt,z],[side*rb,roof,r],[side*(rb+.055),roof,r+.03],[side*(wb+.035),belt,z+.055],paint);}B(side*.90,belt+.17,fwd-.27,.20,.095,.27,paint);B(side*.96,belt+.13,fwd-.3,.18,.07,.04,metal);B(side*(wb+.015),belt+.015,-.05,.025,.025,.21,metal);if(raid)for(let z=back+.1;z<fwd;z+=.15)quad([side*(wb+.007),belt+.07,z],[side*rb,roof-.09,rfront],[side*(rb+.018),roof-.09,rfront],[side*(wb+.024),belt+.07,z+.025],dark);}
 }else{B(0,belt-.10,-.12,W*.6,.04,.92,dark);for(const side of [-1,1]){B(side*.31,belt-.07,-.18,.34,.23,.40,[91,45,31]);B(side*.31,belt+.11,-.36,.34,.30,.09,[110,51,34]);}quad([-W*.32,belt,.35],[W*.32,belt,.35],[W*.31,belt+.26,.2],[-W*.31,belt+.26,.2],glass);}
 // Wheels have toroidal shoulders, recessed rims, brake rotors and moving spokes.
 const wheel=(side,z,spare=false)=>{const x=side*(W*.5-.06),width=raid?.32:.27,spin=(info.distance||0)/R,N=info.far?16:32;
  const wheelP=(xx,r,t)=>P(x+xx,R+r*Math.cos(t),z+r*Math.sin(t));
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2,b=(i+1)/N*Math.PI*2;for(const [u,v,r0,r1]of[[-width/2,width/2,R,R],[side*width/2,side*(width/2+.015),R,R*.85],[side*(width/2+.016),side*(width/2+.018),R*.85,R*.62]])Q(wheelP(u,r0,a),wheelP(v,r1,a),wheelP(v,r1,b),wheelP(u,r0,b),[25,29,31]);T(wheelP(side*(width/2+.02),0,a),wheelP(side*(width/2+.02),R*.61,a),wheelP(side*(width/2+.02),R*.61,b),[65,70,71]);if(raid&&i%2===0)Q(wheelP(-width*.44,R*1.018,a),wheelP(width*.44,R*1.018,a+.025),wheelP(width*.44,R*1.018,b),wheelP(-width*.44,R*1.018,b-.025),[39,42,39]);}
  for(let j=0;j<(raid?6:10);j++){const angle=spin+j/(raid?6:10)*Math.PI*2,xx=side*(width/2+.03);Q(wheelP(xx,R*.13,angle),wheelP(xx,R*.59,angle),wheelP(xx,R*.59,angle+.095),wheelP(xx,R*.13,angle+.23),metal);}
  B(x+side*(width/2+.035),R,z,.024,.10,.10,metal);
 };
 for(const side of[-1,1])for(const z of[rear,front]){wheel(side,z);const archR=R*1.10;for(let j=0;j<18;j++){const u=-Math.PI/2+j/18*Math.PI,v=-Math.PI/2+(j+1)/18*Math.PI;quad([side*W*.501,R+Math.cos(u)*archR,z+Math.sin(u)*archR],[side*W*.501,R+Math.cos(u)*(archR+.065),z+Math.sin(u)*(archR+.065)],[side*W*.501,R+Math.cos(v)*(archR+.065),z+Math.sin(v)*(archR+.065)],[side*W*.501,R+Math.cos(v)*archR,z+Math.sin(v)*archR],raid?dark:paint);}}
 // Splitters, sill blades, diffuser vanes, separate lamp clusters and exhausts.
 B(0,raid?.39:.12,L*.49,W*.90,.045,.28,dark);B(0,raid?.38:.14,-L*.49,W*.88,.10,.26,dark);
 for(let x=-W*.36;x<=W*.36;x+=W*.18)B(x,raid?.39:.13,-L*.48,.025,.12,.40,dark);
 for(const side of[-1,1]){B(side*W*.47,raid?.46:.17,0,.075,.07,L*.56,dark);B(side*W*.33,raid?1.04:.45,L*.495,raid?.38:.30,raid?.10:.038,.05,[231,237,217]);B(side*W*.32,raid?.9:.57,-L*.502,raid?.18:.33,.07,.025,[198,22,21]);B(side*.34,raid?.52:.29,-L*.509,.13,.10,.05,metal);B(side*.34,raid?.52:.30,-L*.515,.09,.07,.02,[9,13,15]);}
 if(family==='bugatti'){B(0,.36,L*.505,.28,.26,.035,metal);B(0,.38,L*.515,.22,.18,.035,dark);for(const side of[-1,1])for(let i=0;i<4;i++)B(side*(.55+i*.07),.52,L*.502,.04,.04,.03,[219,229,231]);}
 if(!raid&&!info.L){
  // Rear engine vent, individual lamp lenses and a recessed registration panel.
  B(0,.34,-L*.506,W*.64,.19,.025,dark);for(let x=-W*.30;x<W*.31;x+=.055)B(x,.35,-L*.514,.014,.14,.012,[54,62,65]);
  B(0,.43,-L*.518,.29,.065,.012,[189,192,181]);
  if(family==='bugatti'||family==='ferrari'||family==='mclaren')for(const side of[-1,1]){
   const centers=family==='bugatti'?[.58,.77]:family==='ferrari'?[.68]:[.64,.83];
   for(const x of centers)for(let j=0;j<24;j++){const a=j/24*Math.PI*2,b=(j+1)/24*Math.PI*2,r=family==='mclaren'?.047:.065;
    const V=(q,t)=>[side*x+Math.cos(t)*q,.62+Math.sin(t)*q,-L*.517];quad(V(r,a),V(r,b),V(r*.65,b),V(r*.65,a),[233,38,30]);}
  }
  if(family==='bugatti'){for(const side of[-1,1]){B(side*.47,.795,-1.20,.38,.065,.74,dark);for(let j=0;j<7;j++)B(side*.47,.855,-1.5+j*.095,.35,.012,.024,metal);}B(0,.84,-1.87,1.52,.055,.24,paint);}
 }
 if(family==='lambo'){for(const side of[-1,1]){quad([side*.6,.5,L*.48],[side*.9,.45,L*.47],[side*.92,.46,L*.47],[side*.6,.53,L*.48],[238,240,223]);quad([side*.6,.51,L*.48],[side*.64,.42,L*.48],[side*.66,.42,L*.48],[side*.62,.51,L*.48],[238,240,223]);}}
 if(family==='porsche'){for(const side of[-1,1])for(let j=0;j<16;j++){const a=j/16*Math.PI*2,b=(j+1)/16*Math.PI*2;T(P(side*.68,.60,L*.435),P(side*.68+Math.cos(a)*.11,.60+Math.sin(a)*.10,L*.435),P(side*.68+Math.cos(b)*.11,.60+Math.sin(b)*.10,L*.435),[226,234,230]);}B(0,.64,-L*.506,W*.78,.03,.025,[187,29,26]);}
 if(raid){B(0,.63,L*.505,W*.56,.28,.045,dark);for(let x=-.55;x<=.55;x+=.12)B(x,.66,L*.532,.055,.20,.025,metal);B(0,H+.02,-.15,.75,.11,.57,dark);for(let x=-.32;x<.33;x+=.10)B(x,H+.08,.145,.06,.04,.03,[238,239,222]);for(const side of[-1,1]){B(side*.94,.58,0,.10,.08,2.0,metal);B(side*.98,.82,-.15,.028,.26,.42,accent);B(side*.98,1.10,-.3,.03,.17,.26,[240,240,232]);}
  if(family==='dacia'){for(const side of[-1,1])for(const dy of[-.06,.06])quad([side*.53,1.02,L*.503],[side*.83,1.02+dy,L*.5],[side*.84,1.045+dy,L*.5],[side*.53,1.045,L*.503],[232,238,204]);}
  if(family==='hilux'||family==='ford'){B(0,1.13,-1.5,1.57,.10,1.05,dark);for(const x of[-.36,.36])B(x,1.24,-1.5,.48,.28,.72,[32,35,34]);}
  // Exposed rear cradle, diagonal cage tubes, radiators and two full-size
  // spare tyres, rather than a sedan's rear windscreen on a rally prototype.
  const tube=(a,b,r,color)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz),n=Math.hypot(dx,dz)||1,u=[dz/n,0,-dx/n],v=[-dy*dx/(l*n),n/l,-dy*dz/(l*n)];for(let j=0;j<8;j++){const a0=j*Math.PI/4,a1=(j+1)*Math.PI/4,V=(p,t)=>p.map((x,k)=>x+r*(u[k]*Math.cos(t)+v[k]*Math.sin(t)));quad(V(a,a0),V(a,a1),V(b,a1),V(b,a0),shade(color,.78+.20*Math.cos(a0)));}};
  if(family==='dacia'||family==='hunter'||family==='raid'){
   B(0,.88,-L*.38,1.18,.12,.64,dark);for(const side of[-1,1]){
    tube([side*.65,.69,-L*.49],[side*.53,1.60,-.72],.036,metal);tube([side*.69,.70,-L*.48],[-side*.58,1.19,-L*.39],.027,[84,95,96]);
    const cx=side*.39,cy=1.03,cz=-L*.35,r=.37;for(let j=0;j<24;j++){const a=j/12*Math.PI,b=(j+1)/12*Math.PI,V=(rr,t,z)=>[cx+rr*Math.cos(t),cy+rr*Math.sin(t),z];quad(V(r,a,cz-.10),V(r,b,cz-.10),V(r,b,cz+.11),V(r,a,cz+.11),[31,34,33]);quad(V(r,a,cz-.11),V(r*.50,a,cz-.11),V(r*.50,b,cz-.11),V(r,b,cz-.11),[22,25,25]);quad(V(r*.49,a,cz-.10),[cx,cy,cz-.10],[cx,cy,cz-.10],V(r*.49,b,cz-.10),metal);}
    B(side*.73,.81,-L*.50,.12,.20,.045,[186,25,22]);B(side*.78,.24,-1.91,.23,.28,.045,dark);
   }
  }
  // Roof intake slats and spare-wheel straps also identify pickups from behind.
  for(let x=-.27;x<=.28;x+=.09)B(x,H+.04,-.44,.024,.065,.018,metal);
  for(const side of[-1,1]){B(side*.56,1.21,-1.4,.027,.022,.70,accent);tube([side*.80,.68,-1.40],[side*.58,1.07,-1.12],.048,[198,173,43]);}
  B(.4,H+.04,-.42,.018,.56,.018,dark);
 }else{
  for(const side of[-1,1]){quad([side*W*.49,.33,-.5],[side*W*.48,.57,-.65],[side*W*.46,.60,-1.0],[side*W*.49,.30,-.85],dark);for(let j=0;j<5;j++)B(side*.56,.76,-L*.26-j*.10,.38,.018,.035,dark);}
  if(/STO|Jesko|AMG ONE|765LT|P1|F40|F50|FXX|Valkyrie/.test(name)||info.wing){const y=raid?H:H*.80;for(const side of[-1,1])B(side*.49,.57,-L*.38,.045,y-.57,.14,dark);B(0,y,-L*.40,W*.91,.065,.30,paint);for(const side of[-1,1])B(side*W*.45,y-.08,-L*.40,.035,.20,.40,dark);}
 }
 return family;
}

// Small signs are real world quads: they obey the same depth buffer as the room.
function worldLettering(P,quad,text,x,y,z,height,color){
 const font={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'101111111111101',O:'010101101101010',P:'110101110100100',Q:'010101101111011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',0:'111101101101111',1:'010110010010111',2:'110001010100111',3:'110001010001110',4:'101101111001001',5:'111100110001110',6:'011100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001110','-':'000000111000000','.':'000000000000010'};
 const unit=height/5;let i=0;for(const ch of text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()){const bits=font[ch];if(bits)for(let row=0;row<5;row++)for(let col=0;col<3;col++)if(bits[row*3+col]==='1'){const xx=x+i*unit*4+col*unit,yy=y+(4-row)*unit;quad(P(xx,yy,z),P(xx+unit*.82,yy,z),P(xx+unit*.82,yy+unit*.82,z),P(xx,yy+unit*.82,z),color);}i++;}
}

/* The existing fictional exhibition walk, now composed entirely of depth-tested
   world meshes. Exhibit names, chronology and the 380 m drive are retained. */
function buildMuseumWorld({P,local,box,quad,tri,cylinder,C,app}){
 const road=MUSEUM_CARS.filter(c=>c.kind!=='openwheel'),f1=MUSEUM_CARS.filter(c=>c.kind==='openwheel'),placed=[];
 const place=(list,lo,hi)=>list.forEach((car,i)=>placed.push({car,d:lo+(hi-lo)*(i+.5)/list.length,side:i%2?1:-1}));place(road.slice(0,8),52,168);place(road.slice(8),176,230);place(f1,240,328);
 for(const{car,d,side}of placed){const p=P(d,side*6.85,.24);p.psi=app.trackAt(d).psi+side*Math.PI/2;
  box({...p,y:p.y-.24},0,0,0,2.6,.24,5.8,'#cccac3');box({...p,y:p.y-.025},0,0,0,2.5,.025,5.7,'#efeee7');
  const mesh={point:(x,y,z)=>local(p,x,y,z),quad,triangle:tri,box:(...args)=>box(p,...args)};
  if(car.kind==='openwheel')museumSingleSeater(mesh,car);else drawDetailedRoadCar(mesh,{...car,paint:C(car.col)});
  for(const z of[-3.1,3.1])for(const x of[-1.45,1.45]){cylinder(p,x,-.24,z,.025,.78,'#8a9391',8);box(p,x,.47,z,.05,.045,.05,'#c8cfcc');}
  for(const side of[-1,1])box(p,side*1.45,.48,0,.018,.018,6.2,'#676d6b');
  const panel=P(d+3,side*4.5);panel.psi=app.trackAt(d).psi;box(panel,0,0,0,.035,.82,.035,'#8a9391');box(panel,0,.8,0,1.35,.48,.08,'#efeee5');worldLettering((x,y,z)=>local(panel,x,y,z),quad,car.name,-.6,.94,-.045,Math.min(.12,.95/car.name.length),[41,46,44]);worldLettering((x,y,z)=>local(panel,x,y,z),quad,String(car.year),-.2,.83,-.045,.065,[139,47,35]);
 }
 // Ceiling trusses, spotlights, hanging panels and trophy cases all have depth.
 for(let d=6;d<378;d+=12){const p=P(d);p.psi=app.trackAt(d).psi;box(p,0,6.7,0,19.5,.12,.14,'#9d9e98');for(const x of[-7,-4,4,7]){box(p,x,6.55,0,.26,.16,.36,'#2b3235');box(p,x,6.52,0,.20,.03,.30,'#fff4d8');}}
 for(const d of[43,171,233,331]){const p=P(d);p.psi=app.trackAt(d).psi;box(p,0,4.7,0,5.4,.8,.12,'#a10b16');box(p,0,4.72,-.065,5.2,.03,.014,'#ddc38c');const label=({43:'CLASSICI',171:'SUPERCARS',233:'SCUDERIA FERRARI',331:'FIORANO'})[d];worldLettering((x,y,z)=>local(p,x,y,z),quad,label,-label.length*.112,4.99,-.068,.28,[238,228,205]);for(const x of[-2,2])box(p,x,5.5,0,.02,1.2,.02,'#93958e');}
 for(let d=244;d<329;d+=18){const p=P(d,9.35);p.psi=app.trackAt(d).psi;box(p,0,.45,0,.55,1.5,3.6,'#31393c');for(const z of[-1.1,0,1.1]){cylinder(p,-.20,1,z,.10,.38,'#b68d32');cylinder(p,-.20,1.3,z,.19,.2,'#dfc169');cylinder(p,-.20,.9,z,.17,.10,'#625944');}}
}
function museumSingleSeater({point:P,box:B,quad:Q,triangle:T},car){
 const red=[189,26,22],black=[22,26,28],cream=[224,220,207],silver=[130,142,145],L=car.L,W=1.65,R=car.wheel/2;
 const profile=car.cigar?[[0,.21,.46],[.2,.37,.68],[.5,.36,.69],[.75,.25,.52],[1,.11,.34]]:[[0,.22,.48],[.2,.32,.78],[.46,.39,.56],[.66,.21,.42],[1,.13,car.highNose?.46:.29]];
 for(let j=0;j<profile.length-1;j++){const a=profile[j],b=profile[j+1];for(let i=0;i<16;i++){const u=i/16*Math.PI*2,v=(i+1)/16*Math.PI*2,F=(r,t)=>P(Math.cos(t)*r[1],.3+Math.sin(t)*r[2]*.5,(r[0]-.5)*L);Q(F(a,u),F(a,v),F(b,v),F(b,u),red.map(x=>x*(.7+.25*Math.sin(u))));}}
 B(0,.55,-.13,.43,.04,.72,black);if(!car.cigar){for(const side of[-1,1]){B(side*.62,.2,-.28,.42,.28,car.groundEffect?2.2:1.7,red);B(side*.62,.47,-.2,.42,.035,1.4,cream);B(side*.58,.40,-.86,.24,.06,.5,black);}B(0,.14,L*.45,1.5,.045,.29,red);B(0,.78,-L*.43,1.42,.10,.31,cream);for(const side of[-1,1])B(side*.70,.45,-L*.43,.025,.5,.42,red);}
 for(const side of[-1,1])for(const z of[-car.wb/2,car.wb/2]){const x=side*W/2,width=car.cigar?.18:.34;for(let i=0;i<28;i++){const a=i/28*Math.PI*2,b=(i+1)/28*Math.PI*2,F=(u,t)=>P(x+u,R+Math.cos(t)*R,z+Math.sin(t)*R);Q(F(-width/2,a),F(width/2,a),F(width/2,b),F(-width/2,b),black);T(P(x+side*width/2,R,z),F(side*width/2,a),F(side*width/2,b),car.covers?black:silver);}B(side*.45,.25,z,.65,.025,.03,silver);}
 if(car.halo){B(0,.64,.4,.03,.34,.05,black);B(0,.96,.10,.62,.025,.65,black);}
}

/* Authored landscape/architecture, exported once into permanent world meshes. */
function buildDetailedScenery(api){
 const {app,t,name,L,P,H,local,box,quad,tri,litQuad,litTri,cylinder,leafTree,facade,arch,groundY,clear,sceneryClear,hash,C}=api;
 function rock(p,r,h,seed,mesa=false,alpine=false){const rings=alpine?[[0,1],[.3,.8],[.64,.53],[1,.015]]:mesa?[[-.15,1],[.18,1.06],[.45,.82],[.72,.79],[1,.55]]:[[0,.87],[.26,1],[.7,.76],[1,.30]],N=alpine?13:mesa?11:8;
  if(alpine){
   // Broken longitudinal ridgelines, scree gullies and lingering snowfields.
   // Hundreds of fixed facets follow a mountain mass, rather than a cone apex.
   const grid=[],nx=36,nz=26;
   for(let i=0;i<=nx;i++){grid[i]=[];for(let j=0;j<=nz;j++){const x=i/nx*2-1,z=j/nz*2-1,crest=.19*Math.sin(z*5+seed)+.08*Math.sin(z*13),ridge=.63+.23*Math.sin(z*6+seed)+.12*Math.sin(z*15+.7),slope=Math.max(0,1-Math.abs(x-crest)/(x<crest?1.15:.82)),end=Math.max(0,1-z*z),gully=.90+.10*Math.sin(x*25+z*11+Math.sin(z*12)),y=h*Math.pow(slope,.72)*Math.pow(end,.48)*ridge*gully;grid[i][j]=local(p,x*r,y,z*r*.77);}}
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1],e=(a.y+b.y+c.y+d.y)/4-p.y,stone=e<h*.20?'#737c66':e>h*.49&&Math.sin(i*.51+j*.8+seed)>.35?'#d4d9d5':['#8c9088','#999b91','#7d847b'][(i+j)%3];litQuad(a,b,c,d,stone);}return;
  }
  const vertex=(j,k)=>{const a=j/N*Math.PI*2,q=rings[k],rad=r*q[1]*(.84+.2*hash(seed+j*7)+.05*Math.sin(k+j));return local(p,Math.cos(a)*rad,q[0]*h+(k===0?0:hash(seed+j)*h*.07),Math.sin(a)*rad*.77);};
  for(let k=0;k<rings.length-1;k++)for(let j=0;j<N;j++){const tint=alpine?['#727b67','#85867d',j%3?'#a2a49a':'#d7ddd7'][k]:mesa?['#9a7358','#bd916b','#a97f5f','#c39b73'][k]:['#807869','#989081','#aca18a'][k];litQuad(vertex(j,k),vertex((j+1)%N,k),vertex((j+1)%N,k+1),vertex(j,k+1),tint);if(mesa&&k>0){const a=vertex(j,k),b=vertex((j+1)%N,k);quad(a,b,{...b,y:b.y+.18},{...a,y:a.y+.18},'#795f4f');}}
  for(let j=1;j<N-1;j++)litTri(vertex(0,rings.length-1),vertex(j,rings.length-1),vertex(j+1,rings.length-1),'#b69a78');
 }
 function acacia(p,r,seed){const h=3.4+seed*2.4;cylinder(p,0,0,0,.16,h*.65,'#74634c',7);for(const side of[-1,1]){const a=local(p,0,h*.4,0),b=local(p,side*r*.5,h*.77,.1);quad(a,{...a,x:a.x+.10},{...b,x:b.x+.10},b,'#74634c');}for(let cl=0;cl<3;cl++){const c={...p,x:p.x+(cl-1)*r*.48,y:p.y+h*.71,z:p.z+(cl%2)*r*.3};for(let j=0;j<10;j++){const a=j/10*Math.PI*2,b=(j+1)/10*Math.PI*2;litTri(local(c,Math.cos(a)*r*.73,Math.sin(a*3)*.11,Math.sin(a)*r*.65),local(c,Math.cos(b)*r*.73,Math.sin(b*3)*.11,Math.sin(b)*r*.65),local(c,0,.48,0),cl%2?'#787950':'#606848');}}}
 function dune(p,r,h,seed){const grid=[];for(let i=0;i<=10;i++){grid[i]=[];for(let j=0;j<=6;j++){const x=(i/10-.5)*2,z=(j/6-.5)*2,crest=.19+.20*Math.sin(z*2.6+seed),dist=x-crest,width=x<crest?1.3:.62,height=Math.max(0,1-Math.abs(dist)/width)**1.4*Math.max(0,1-z*z);grid[i][j]=local(p,x*r,height*h,z*r*.8);}}for(let i=0;i<10;i++)for(let j=0;j<6;j++)litQuad(grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1],j%3?'#cdb27e':'#c5a875');}
 if(t.terrain==='rally'){
  for(let d=0;d<L;d+=180)for(const side of[-1,1]){const kind=app.rallySector(d).kind,seed=hash(d+side),n=side*(H(d)+24+seed*120),p=P(d,n);p.y=groundY(p.x,p.z)-.12;p.psi=app.trackAt(d).psi;
   if(['canyon','rock','wadi','gravel'].includes(kind)){const r=kind==='canyon'?11+seed*20:kind==='rock'?3+seed*10:.4+seed*1.6;if(clear(p,r+3))rock(p,r,r*(kind==='canyon'?1.9:.8),d+side,kind==='canyon');}
   if(['sand','dunes'].includes(kind)){const r=kind==='dunes'?30+seed*35:18+seed*15;p.psi=.8;if(clear(p,r+3))dune(p,r,r*(kind==='dunes'?.35:.09),seed);}
   if(kind==='grove'||kind==='wadi'&&seed>.5)acacia(p,2+seed*2.2,seed);
   if(['piste','gravel','fesh','coast'].includes(kind)&&seed>.45){for(let i=0;i<3;i++){const q=local(p,i*.8,0,hash(d+i)*1.4);q.psi=0;for(let j=0;j<5;j++){const angle=j*Math.PI/2.5,a=local(q,0,0,0),b=local(q,Math.cos(angle)*.35,.27+seed*.3,Math.sin(angle)*.35);quad(a,{...a,x:a.x+.035},{...b,x:b.x+.03},b,'#898464');}}}
   if(kind==='coast'&&side===-1){const a=P(d,-110,-3),b=P(Math.min(L,d+180),-110,-3);quad(a,b,{...b,x:b.x-2200},{...a,x:a.x-2200},'#43888f');}
  }
  for(let d=15;d<L;d+=67){const kind=app.rallySector(d).kind;if(['transfer','dunes','salt','sand'].includes(kind))continue;for(const side of[-1,1]){const p=P(d,side*(H(d)+.8+hash(d)*3));p.psi=d;rock(p,.12+hash(d+side)*.35,.10+hash(d+2)*.30,d);}}
 }
 const furka=name==='Furka Pass'||/Furka/.test(name),matera=/Matera/.test(name),cinematic=t.scene==='cinematic';
 if(furka){
  // Tall serrated ridges, exposed scree and treeline separation, rather than cones.
  for(let d=80;d<L;d+=420)for(const side of[-1,1]){const seed=hash(d+side),r=90+seed*140;let p;for(let n=320+seed*340;n<1800;n+=110){const q=P(d,side*n);if(sceneryClear(q,r*1.3)){p=q;break;}}if(!p)continue;p.y=groundY(p.x,p.z)-12;p.psi=app.trackAt(d).psi;rock(p,r,160+seed*230,d,false,true);}
  // Belvédère's stepped hotel mass and tiled roof, placed beside the authored road.
  const p=P(L*.31,H(L*.31)+21);p.psi=app.trackAt(L*.31).psi+Math.PI/2;facade(p,30,14,13,'#d1c9b6');box(p,0,14,0,31,.30,14,'#928572');for(const x of[-10,0,10])box(p,x,14,0,7,2.5,8,'#afa28e');
 }
 if(matera){
  // The Sassi read as a stepped limestone amphitheatre, with terraces and parapets.
  for(let d=45;d<L;d+=57)for(const side of[-1,1])for(let tier=0;tier<3;tier++){const seed=hash(d+side+tier*9),p=P(d,side*(H(d)+19+tier*22));p.y+=tier*5-1;p.psi=app.trackAt(d).psi+side*Math.PI/2;if(!clear(p,6))continue;facade(p,11+seed*9,6+seed*5,10,['#c6bba1','#d1c5ab','#b4a78e'][tier]);box(p,0,-1,0,14,1,12,'#afa087');for(const x of[-5,5])box(p,x,0,-5.5,.18,1,.2,'#bfb298');}
  for(let d=0;d<L;d+=5){const p=P(d,H(d)+.8);p.psi=app.trackAt(d).psi;box(p,0,0,0,.55,.83,4.8,'#c0b296');box(p,0,.83,0,.68,.11,4.9,'#d4c8ac');}
 }
 if(cinematic){for(const st of t.stages||[]){const mid=(st.from+st.to)/2,p=P(mid,H(mid)+19);p.psi=app.trackAt(mid).psi+Math.PI/2;const label=st.name||'',isLondon=/London/.test(name)||/Big Ben|London|Buckingham/.test(label),isParis=/Paris/.test(name)||/Paris|market/.test(label),isTokyo=/Tokyo/.test(name)||/Tokyo/.test(label),isPorto=/Porto/.test(name)||/casino|Riviera/.test(label);
  if(isLondon&&['city','boulevard','stone','piazza'].includes(st.surf)){for(let d=st.from+15;d<st.to;d+=36){const q=P(d,H(d)+16);q.psi=app.trackAt(d).psi+Math.PI/2;facade(q,22,15,11,'#866451');for(const x of[-8,-4,0,4,8]){box(q,x,0,-5.65,3.2,1.1,.25,'#a79d8a');for(let y=3;y<15;y+=3)box(q,x,y,-5.65,2.3,.13,.15,'#d4c8ac');}for(const x of[-8,8])box(q,x,15,0,.9,2.3,1.2,'#826654');}}
  if(isParis&&['city','boulevard','market','stalls'].includes(st.surf)){for(let d=st.from+20;d<st.to;d+=44){const q=P(d,-H(d)-18);q.psi=app.trackAt(d).psi-Math.PI/2;facade(q,28,19,12,'#c9c1ae');box(q,0,18,0,28,2.4,11,'#525f66');for(let x=-11;x<=11;x+=4){box(q,x,18.5,-5.6,1.7,2,1.2,'#b1b5af');for(let y=4;y<18;y+=3)for(let j=-1;j<=1;j++)box(q,x+j*.54,y,-6.45,.025,.7,.025,'#394445');}const tr=P(d,H(d)+3);tr.psi=0;leafTree(tr,6.5,2.8);}}
  if(isTokyo&&['city','neon','boulevard','alley'].includes(st.surf)){for(let d=st.from+20;d<st.to;d+=42){const q=P(d,H(d)+19);q.psi=app.trackAt(d).psi+Math.PI/2;facade(q,20,24+hash(d)*24,13,'#9ca9b1','neon');for(const x of[-6,1,7]){box(q,x,3,-7.2,2,9,.40,'#eceadf');for(let y=4;y<11;y+=1.3){box(q,x,y,-7.43,1.2,.15,.025,'#c44343');box(q,x-.45,y,-7.45,.15,.85,.025,'#283e50');}}}}
  if(isPorto&&['casino','riviera','marina','piazza'].includes(st.surf)){facade(p,35,15,18,'#d1bda1');for(let x=-15;x<=15;x+=3){cylinder(p,x,0,-10,.30,6.0,'#d9cbb1');arch(p,x,1,-9.9,2.2,4,'#675f53');}box(p,0,6,-10,35,.4,1.2,'#c5b899');}
  if(['steel','pad','grate','under'].includes(st.surf)){for(let d=st.from+20;d<st.to;d+=110){const q=P(d,H(d)+13);q.psi=app.trackAt(d).psi;for(const side of[-1,1])for(let y=1;y<16;y+=3){box(q,side*5,y,0,.18,.18,24,'#6b7976');for(let z=-10;z<10;z+=5)quad(local(q,side*5,y,z),local(q,side*5,y+3,z+5),local(q,side*5,y+3,z+5.13),local(q,side*5,y,z+.13),'#afb1a1');}for(let z=-8;z<9;z+=3)cylinder(q,0,0,z,1.2,8,'#a5a99b');}}
 }}
}

/* Build-time geometry only. This source is NOT executed while driving.
   The resulting immutable vertex buffers are embedded in the standalone HTML. */
function buildCircuitWorld(app){
 const t=app.trackModel(),name=app.state.route.name,L=t.L,street=name==='Circuit de Monaco'||t.scene==='street',ring=name==='Nardò Ring',nords=/Nord|24h/.test(name),suzuka=name==='Suzuka Circuit',rally=t.terrain==='rally',museum=t.scene==='museum',cinematic=t.scene==='cinematic',estate=t.scene==='estate',arid=rally||['arid','quarry','runway'].includes(t.scene);
 const tiles=new Map(),C=h=>Array.isArray(h)?h:[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],hash=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 let vertexCount=0;
 const tri=(a,b,c,col,mat=0)=>{if(rally){if(mat===0)mat=6;else if(mat===1)mat=5;}const cc=typeof col==='string'?C(col):col,key=Math.floor((a.x+b.x+c.x)/1536)+','+Math.floor((a.z+b.z+c.z)/1536);let tile=tiles.get(key);if(!tile){tile={chunks:[],count:0,min:[Infinity,Infinity,Infinity],max:[-Infinity,-Infinity,-Infinity]};tiles.set(key,tile);}
  for(const p of [a,b,c]){const i=tile.count%4096;if(i===0)tile.chunks.push(new DataView(new ArrayBuffer(4096*16)));const view=tile.chunks.at(-1),v=[p.x,p.y,p.z];for(let k=0;k<3;k++){view.setFloat32(i*16+k*4,v[k],true);tile.min[k]=Math.min(tile.min[k],v[k]);tile.max[k]=Math.max(tile.max[k],v[k]);}for(let k=0;k<4;k++)view.setUint8(i*16+12+k,Math.max(0,Math.min(255,k===3?mat:cc[k])));tile.count++;vertexCount++;if(vertexCount%500000===0)onProgress(vertexCount);}
 },quad=(a,b,c,d,col,mat=0)=>{tri(a,b,c,col,mat);tri(a,c,d,col,mat);};
 const litTri=(a,b,c,col)=>{const ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,vx=c.x-a.x,vy=c.y-a.y,vz=c.z-a.z;let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(ny<0){nx=-nx;ny=-ny;nz=-nz;}const length=Math.hypot(nx,ny,nz)||1,light=.56+.48*Math.max(0,(nx*.44+ny*.79+nz*.43)/length);tri(a,b,c,(typeof col==='string'?C(col):col).map(v=>v*light));};
 const litQuad=(a,b,c,d,col)=>{litTri(a,b,c,col);litTri(a,c,d,col);};
 const local=(p,x,y,z)=>({x:p.x+Math.cos(p.psi)*x+Math.sin(p.psi)*z,y:p.y+y,z:p.z-Math.sin(p.psi)*x+Math.cos(p.psi)*z});
 const box=(p,x,y,z,w,h,l,col)=>{const c=C(col),p0=local(p,x-w/2,y,z-l/2),p1=local(p,x+w/2,y,z-l/2),p2=local(p,x+w/2,y,z+l/2),p3=local(p,x-w/2,y,z+l/2),up=p=>({...p,y:p.y+h}),shade=f=>c.map(v=>Math.round(v*f));quad(p0,p1,up(p1),up(p0),shade(.68));quad(p1,p2,up(p2),up(p1),shade(.8));quad(p2,p3,up(p3),up(p2),c);quad(p3,p0,up(p0),up(p3),shade(.85));quad(up(p0),up(p1),up(p2),up(p3),shade(1.05));};
 const P=(d,n=0,h=0)=>app.surfacePoint(d,n,h),H=d=>app.halfWidthAt(d),band=(a,b,n0,n1,col,h=0,mat=0)=>quad(P(a,n0,h),P(a,n1,h),P(b,n1,h),P(b,n0,h),col,mat);
 // Lookup cells used only during export to keep roads and roadside objects separated.
 const grid=new Map(),nodes=[];for(let d=0;d<L;d+=6){const p=app.trackAt(d);p.d=d;p.H=H(d);nodes.push(p);const key=Math.floor(p.x/60)+','+Math.floor(p.z/60);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(p);}
 const near=(x,z,r=2)=>{const gx=Math.floor(x/60),gz=Math.floor(z/60);let best=null,dist=Infinity;for(let ix=gx-r;ix<=gx+r;ix++)for(let iz=gz-r;iz<=gz+r;iz++)for(const p of grid.get(ix+','+iz)||[]){const dd=(p.x-x)**2+(p.z-z)**2;if(dd<dist){dist=dd;best=p;}}return {p:best,dist:Math.sqrt(dist)};};
 const clear=(p,margin)=>{const q=near(p.x,p.z);return !q.p||q.dist>q.p.H+margin||Math.abs(q.p.y-p.y)>12;};
 // Tall scenery must clear every nearby road level, including distant bends.
 // The small-object lookup above is not sufficient for a 200 m mountain base.
 const sceneryClear=(p,radius)=>{const gx=Math.floor(p.x/60),gz=Math.floor(p.z/60),r=Math.ceil((radius+25)/60);for(let x=gx-r;x<=gx+r;x++)for(let z=gz-r;z<=gz+r;z++)for(const q of grid.get(x+','+z)||[])if(Math.hypot(q.x-p.x,q.z-p.z)<radius+q.H+6)return false;return true;};
 // Continuous ground beneath the complete circuit. At crossings use the lower deck's
 // terrain; bridge decks are independent structural geometry, never a painted mask.
 const bounds=nodes.reduce((b,p)=>({xmin:Math.min(b.xmin,p.x),xmax:Math.max(b.xmax,p.x),zmin:Math.min(b.zmin,p.z),zmax:Math.max(b.zmax,p.z),low:Math.min(b.low,p.y)}),{xmin:Infinity,xmax:-Infinity,zmin:Infinity,zmax:-Infinity,low:Infinity}),low=bounds.low,xmin=bounds.xmin-420,xmax=bounds.xmax+420,zmin=bounds.zmin-420,zmax=bounds.zmax+420,step=t.terrain==='rally'?80:street?18:45;
 // Lower all vertices of a terrain cell crossed by a road below that road.
 // A coarse cell cannot interpolate above the vehicle even on a steep crest.
 const caps=new Map();for(const p of nodes){const r=p.H+3;for(let ix=Math.floor((p.x-r-xmin)/step);ix<=Math.floor((p.x+r-xmin)/step);ix++)for(let iz=Math.floor((p.z-r-zmin)/step);iz<=Math.floor((p.z+r-zmin)/step);iz++)for(const [dx,dz]of [[0,0],[1,0],[1,1],[0,1]]){const key=(ix+dx)+','+(iz+dz);caps.set(key,Math.min(caps.get(key)??Infinity,p.y-.45));}}
 const groundCache=new Map();function ground(x,z){const key=x+','+z;if(groundCache.has(key))return groundCache.get(key);let q=near(x,z,3);if(!q.p)q=near(x,z,9);let y=q.p?q.p.y-Math.min(14,1.8+q.dist*.06):low-18;if(rally&&q.p){const k=app.rallySector(q.p.d).kind,relief=k==='dunes'?15:k==='canyon'?45:k==='rock'?16:k==='salt'?.05:3,fade=Math.min(1,Math.max(0,q.dist-q.p.H-1)/65);y=q.p.y-.08+fade*relief*(.3+.35*Math.sin(x/117+z/231)+.35*Math.sin(z/73-x/191));}if(cinematic&&q.p&&['wood','steel','leg','under','grate','bridge','pad','water','sub'].includes(stageAt(q.p.d)?.surf))y=Math.min(y,q.p.y-25);if((suzuka||t.bridges?.length)&&q.p&&q.dist<100){const gx=Math.floor(x/60),gz=Math.floor(z/60);for(let i=gx-1;i<=gx+1;i++)for(let j=gz-1;j<=gz+1;j++)for(const p of grid.get(i+','+j)||[])if(Math.hypot(p.x-x,p.z-z)<50)y=Math.min(y,p.y-2);}const pit=app.pitModel();for(const p of pit?.points||[])if(Math.abs(p.x-x)<65&&Math.abs(p.z-z)<65)y=Math.min(y,p.y-3);const cap=caps.get(Math.round((x-xmin)/step)+','+Math.round((z-zmin)/step));if(cap!==undefined)y=Math.min(y,cap);const result={x,y,z};groundCache.set(key,result);return result;}
 function groundY(x,z){const gx=xmin+Math.floor((x-xmin)/step)*step,gz=zmin+Math.floor((z-zmin)/step)*step,u=(x-gx)/step,v=(z-gz)/step,a=ground(gx,gz).y,b=ground(gx+step,gz).y,c=ground(gx+step,gz+step).y,d=ground(gx,gz+step).y;return v<=u?a*(1-u)+b*(u-v)+c*v:a*(1-v)+c*u+d*(v-u);}
 const groundTiles=new Set();if(t.closed===false||L>50000){for(const p of nodes.filter((_,i)=>i%10===0))for(let dx=-6;dx<=6;dx++)for(let dz=-6;dz<=6;dz++)groundTiles.add((Math.floor((p.x-xmin)/step)+dx)+','+(Math.floor((p.z-zmin)/step)+dz));}else for(let x=0;x<(xmax-xmin)/step;x++)for(let z=0;z<(zmax-zmin)/step;z++)groundTiles.add(x+','+z);
 for(const key of groundTiles){const [ix,iz]=key.split(',').map(Number),x=xmin+ix*step,z=zmin+iz*step,q=rally||cinematic?near(x,z,3):null,c=cinematic?(['alpine','forest','mirrorwall'].includes(stageAt(q.p?.d||0)?.surf)?'#687757':'#989482'):rally?(q.p?app.rallySector(q.p.d).color:'#b6a17c'):arid?'#a4997a':street?'#7d8076':ring?'#78805a':nords?'#49683c':'#688455';litQuad(ground(x,z),ground(x+step,z),ground(x+step,z+step),ground(x,z+step),c);}
 // Fixed 2.5 m stations, including one shared seam. No stations follow the camera.
 const count=Math.ceil(L/(rally?3:2.5)),ds=L/count;
 for(let i=0;i<count;i++){
  const a=i*ds,b=(i+1)*ds,k=app.trackAt((a+b)/2).k,ha=H(a),hb=H(b),kerb=!ring&&!street&&!estate&&!cinematic&&Math.abs(k)>.0015;
  if(rally){const terrain=app.rallySector((a+b)/2),c=C(terrain.color);for(let j=0;j<2;j++)quad(P(a,ha*(-1+j),.018),P(a,ha*j,.018),P(b,hb*j,.018),P(b,hb*(-1+j),.018),c,1);
   // Two worn tyre tracks, broad natural shoulders and visible gravel without
   // painted GP lines or kerbs. Every strip exists for the whole stage at load.
   for(const side of [-1,1]){if(terrain.kind!=='transfer')band(a,b,side*1.1-.18,side*1.1+.18,c.map(v=>v*.94),.024,1);const aa=P(a,side*ha),bb=P(b,side*hb),cc=P(b,side*(hb+8)),dd=P(a,side*(ha+8));cc.y=groundY(cc.x,cc.z)+.012;dd.y=groundY(dd.x,dd.z)+.012;quad(aa,bb,cc,dd,c);}
   continue;
  }
  if(cinematic){missionRoad(a,b,i);continue;}
  if(museum){const section=a<44?0:a<172?1:a<234?2:a<332?3:4,wall=['#b7ad9d','#ddd9d0','#282b31','#581116','#aaaeb2'][section],floor=['#4a4c50','#44474c','#191c21','#231416','#484b50'][section];band(a,b,-9.8,9.8,floor,.018);for(const side of [-1,1]){quad(P(a,side*9.8),P(b,side*9.8),P(b,side*9.8,7.2),P(a,side*9.8,7.2),wall);quad(P(a,side*9.79,2.30),P(b,side*9.79,2.30),P(b,side*9.79,2.62),P(a,side*9.79,2.62),'#b5151e');}band(a,b,-9.8,9.8,'#22252a',7.2);if(i%4===0)for(const side of [-1,1])band(a,b,side*5-.14,side*5+.14,'#fff0d4',7.15,4);continue;}
  // Multiple crossfall strips match the driver's exact banked height.
  for(let j=0;j<4;j++)quad(P(a,ha*(-1+j/2),.018),P(a,ha*(-1+(j+1)/2),.018),P(b,hb*(-1+(j+1)/2),.018),P(b,hb*(-1+j/2),.018),'#4b5053',1);
  for(const side of [-1,1]){
   const edge=(d,n,h)=>P(d,side*(H(d)+n),h);
   if(!estate&&!cinematic)quad(edge(a,-.24,.031),edge(a,-.09,.031),edge(b,-.09,.031),edge(b,-.24,.031),'#e1e3db',2);
   // Shoulder surface is strictly outside the road; no broad grass quads span it.
   const hairpin=street&&a>1260&&a<1360&&side===-1,kerbW=hairpin?.85:kerb?1.15:street?.45:.7;
   quad(edge(a,0,.012),edge(a,kerbW,.012),edge(b,kerbW,.012),edge(b,0,.012),(kerb||hairpin)?(i%2?'#e3dfce':'#ad4036'):street?'#aca99c':'#969587',2);
   {const aa=edge(a,0,0),bb=edge(b,0,0),cc={...bb,y:Math.min(bb.y-.25,groundY(bb.x,bb.z)-.3)},dd={...aa,y:Math.min(aa.y-.25,groundY(aa.x,aa.z)-.3)};quad(aa,bb,cc,dd,'#747b72');}
   for(const [u,v] of [[kerbW,4],[4,12],[12,32]]){
    if(street&&u>=4)continue;if(suzuka&&a>4870&&a<4985||t.bridges?.some(([lo,hi])=>a>lo&&a<hi))continue;
    const pts=[edge(a,u,-.045),edge(a,v,-.10),edge(b,v,-.10),edge(b,u,-.045)];
    // A grass triangle must never cover a different part of a hairpin.
    const q=near((pts[0].x+pts[1].x+pts[2].x+pts[3].x)/4,(pts[0].z+pts[1].z+pts[2].z+pts[3].z)/4,1);
    const phase=q.p?Math.abs(app.trackWrap(q.p.d-a+L/2,L)-L/2):0;
    const pitOverlap=pts.some(p=>app.pitCovers(p,2))||app.pitCovers({x:pts.reduce((v,p)=>v+p.x,0)/4,z:pts.reduce((v,p)=>v+p.z,0)/4,y:pts[0].y},2);
    if(pitOverlap){const fill=pts.map(p=>{const near=app.pitNearest(p);return{...p,y:Math.min(p.y-(name==='Nordschleife'?1.2:.4),Number.isFinite(near.distance)?near.y-(name==='Nordschleife'?1.5:.5):p.y-.4)};});quad(...fill,'#747b77');}
    if(!pitOverlap&&(!q.p||phase<35||q.dist>q.p.H+1.5||q.p.y>pts[0].y+.2))quad(...pts,street?'#8a8983':kerb&&!nords&&!estate&&u<4?'#438776':'#567744');
   }

  }
  if(ring)for(const n of [-.5,0,.5])if(i%6<3)band(a,b,ha*n-.07,ha*n+.07,'#dfded3',.033,2);
  if(nords&&t.labels.some(([d,n])=>/Karussell/.test(n)&&Math.abs(a-d)<85)){
   band(a,b,-Math.min(4.3,ha),Math.min(2,ha),'#afb1a4',.04,2);if(i%2===0)band(a,a+.05,-Math.min(4.3,ha),Math.min(2,ha),'#686d67',.047,2);
  }
 }
 // Draw exactly the same finite barrier segments used by contact physics.
 for(const f of app.fenceSegments()){const {a,b,top,mesh}=f,up=(p,y)=>({...p,y:p.y+y});quad(up(a,.1),up(b,.1),up(b,top),up(a,top),'#a5b0aa');for(const y of [.23,.45,.66])quad(up(a,y),up(b,y),up(b,y+.045),up(a,y+.045),'#5e6c70');
  if(f.index%4===0){const p={...a,psi:Math.atan2(b.x-a.x,b.z-a.z)};box(p,0,0,0,.11,mesh?2.9:1,.11,'#727d7e');}if(mesh)for(const y of [1.4,1.9,2.4,2.85])quad(up(a,y),up(b,y),up(b,y+.014),up(a,y+.014),'#616e70');}
 // Start line and starting boxes anchored to world metres.
 for(let i=0;i<24;i++)for(let j=0;j<2;j++)band(j*.32,(j+1)*.32,-H(0)+i*H(0)/12,-H(0)+(i+1)*H(0)/12,(i+j)%2?'#1c2429':'#f0eee2',.045,2);
 if(!ring&&t.closed!==false)for(let i=0;i<20;i++){const d=app.trackWrap(-12-i*8,L),n=(i%2?1:-1)*H(d)*.46;band(d,d+.14,n-1,n+1,'#d6d6c9',.04,2);for(const side of [-1,1])band(d-2,d,n+side*1-.055,n+side*1+.055,'#d6d6c9',.04,2);}
 const font={0:['111','101','101','101','111'],1:['010','110','010','010','111'],2:['111','001','111','100','111'],3:['111','001','111','001','111'],4:['101','101','111','001','001'],5:['111','100','111','001','111'],6:['111','100','111','101','111'],7:['111','001','010','010','010'],8:['111','101','111','101','111'],9:['111','101','111','001','111'],P:['110','101','110','100','100'],I:['111','010','010','010','111'],T:['111','010','010','010','010'],E:['111','100','110','100','111'],N:['101','111','111','111','101'],D:['110','101','101','101','110'],M:['101','111','111','101','101']};
 function board(p,word,width=1.6,col='#e7e5d8'){
  box(p,0,0,0,.10,2.25,.12,'#858c86');box(p,0,1.20,0,width,1.04,.08,col);const unit=Math.min(width/(word.length*4+1),.14),x0=-(word.length*4-1)*unit/2;
  for(let c=0;c<word.length;c++)for(let y=0;y<5;y++)for(let x=0;x<3;x++)if(font[word[c]]?.[y][x]==='1'){const xx=x0+(c*4+x)*unit,yy=2.04-y*unit;quad(local(p,xx,yy,-.052),local(p,xx+unit*.87,yy,-.052),local(p,xx+unit*.87,yy+unit*.87,-.052),local(p,xx,yy+unit*.87,-.052),'#17282b',2);}
 }
 for(const [d,label] of t.labels){if(ring||rally||cinematic||estate||/Tunnel|Quarter|Half|Three|200R|Dunlop/.test(label))continue;const turn=Math.sign(app.trackAt(d).k)||1;for(const m of [150,100,50]){const at=d-m,p=P(at,-turn*(H(at)+1.8));p.psi=app.trackAt(at).psi;board(p,String(m));}}
 // Complete pit lane, apron, garage buildings and limiter markers.
 const pit=app.pitModel();if(pit){const gs=pit.garageSide||1,pp=(q,n=0,h=0)=>app.pitSurface(q,n*gs,h);
 const pitStep=name==='Nordschleife'?.4:2.5;for(let q=0;q<pit.length;q+=pitStep){const b=Math.min(pit.length,q+pitStep);
  const apron=q>pit.boxStart-12&&q<pit.boxEnd+12?13:pit.half;
  for(let j=0,N=Math.ceil((apron+pit.half)/(name==='Nordschleife'?.25:1.1));j<N;j++){const n0=-pit.half+j*(apron+pit.half)/N,n1=-pit.half+(j+1)*(apron+pit.half)/N;quad(pp(q,n0,-.06),pp(q,n1,-.06),pp(b,n1,-.06),pp(b,n0,-.06),'#747b77');}
  for(const n of [-pit.half,apron]){const a=pp(q,n),c=pp(b,n),aa={...a,y:Math.min(a.y-.3,groundY(a.x,a.z)-.5)},cc={...c,y:Math.min(c.y-.3,groundY(c.x,c.z)-.5)};quad(a,c,cc,aa,'#747c77');}
for(let j=0;j<8;j++){const n0=-pit.half+j*pit.half/4,n1=n0+pit.half/4;quad(pp(q,n0,.02),pp(q,n1,.02),pp(b,n1,.02),pp(b,n0,.02),'#555a5a',1);}for(const n of [-pit.half,pit.half])quad(pp(q,n-.06,.035),pp(q,n+.06,.035),pp(b,n+.06,.035),pp(b,n-.06,.035),'#d9dccf',2);}
 for(const [q,word] of [[30,'PIT'],[pit.limitIn,String(pit.limit)],[pit.limitOut,'END']]){const p=pp(q,-5.1);p.psi=app.pitAt(q).psi;board(p,word,2.1);}
 for(const q of [pit.limitIn,pit.limitOut])quad(pp(q,-4,.045),pp(q,4,.045),pp(q+.3,4,.045),pp(q+.3,-4,.045),'#e2e4d9',2);
 const slots=ring||name==='Nordschleife'?[1]:Array.from({length:pit.slots||11},(_,i)=>i);
 const garageBox=(p,x,...args)=>box(p,x*gs,...args);
 for(const slot of slots){const q=app.pitBox(slot),p=app.pitAt(q),c=slot===1?'#00a995':'#536676';const footing=local(p,(pit.half+4.2)*gs,0,0),depth=Math.max(.3,p.y-groundY(footing.x,footing.z)+1);garageBox(p,pit.half+4.2,-depth,0,8,depth,11.3,'#89938e');garageBox(p,pit.half+4.2,0,0,7.8,3.6,11,'#c4c7c1');garageBox(p,pit.half+4.1,3.6,0,8.3,.28,11.7,'#647676');garageBox(p,pit.half+.26,.1,0,.05,2.65,8.6,'#162a31');garageBox(p,pit.half+.17,2.84,0,.1,.44,9.3,c);if(slot===1){quad(pp(q-3,1.5,.05),pp(q-3,4.1,.05),pp(q+3,4.1,.05),pp(q+3,1.5,.05),'#087c70',2);quad(pp(q,1.5,.058),pp(q,4.1,.058),pp(q+.2,4.1,.058),pp(q+.2,1.5,.058),'#99edcf',2);}}
 }
 // Permanently present scenery. It does not depend on distance, speed or camera heading.
 for(let d=0;d<L;d+=street?32:nords?21:70){if(ring||rally||museum||cinematic||t.scene==='runway'||t.buildings?.length&&street)continue;for(const side of [-1,1]){
  const seed=hash(d+side),n=side*(H(d)+(street?12:nords?11:36)+seed*(street?12:35)),p=P(d,n,-.12);p.psi=app.trackAt(d).psi;
  p.y=Math.min(p.y,groundY(p.x,p.z))-.45;if(!clear(p,street?7:5))continue;if(pit&&side===pit.side&&app.trackWrap(d-pit.entry,L)<pit.span)continue;
  if(street){if(d>1530&&d<2070&&side===1)continue;const width=10+seed*9,height=9+hash(d+6)*19,deep=9+seed*7;box(p,0,0,0,width,height,deep,['#cbbda6','#e1cfb3','#b9bdba','#d0b69b'][Math.floor(seed*4)]);box(p,0,height,0,width+.4,.4,deep+.4,'#9a9d93');for(let y=2;y<height-1;y+=3)for(let x=-width/2+1;x<width/2-1;x+=2.2){const wall=local(p,x,y,-deep/2-.015);quad(wall,local(p,x+1,y,-deep/2-.015),local(p,x+1,y+1.5,-deep/2-.015),local(p,x,y+1.5,-deep/2-.015),'#4d6368',3);}}
  else if(arid){const h=.25+seed*1.3;box(p,0,0,0,1.5+seed*3,h,1.8+seed*2,'#8d8874');}
  else if(estate){leafTree(p,8+seed*8,4+seed*2);}
  else{const height=7+seed*9,rad=2+seed*2;box(p,0,-.5,0,.42,height*.55,.42,'#6c6251');for(let tier=0;tier<2;tier++){const yy=height*(.28+tier*.25),top={...p,y:p.y+height*(.78+tier*.22)},rr=rad*(1-tier*.2);for(let j=0;j<7;j++){const a=j/7*Math.PI*2,b=(j+1)/7*Math.PI*2;tri({x:p.x+Math.cos(a)*rr,y:p.y+yy,z:p.z+Math.sin(a)*rr},{x:p.x+Math.cos(b)*rr,y:p.y+yy,z:p.z+Math.sin(b)*rr},top,j%2?'#35573b':'#416644');}}}
 }}
 // Monaco's tunnel remains in the scene both outside and inside; roof and wall have
 // thickness, and the harbour-facing side is carried on regularly spaced columns.
 if(name==='Circuit de Monaco')for(let d=1555;d<2050;d+=4){const b=Math.min(2050,d+4),aH=H(d)+.7,bH=H(b)+.7;quad(P(d,-aH,4.8),P(d,aH,4.8),P(b,bH,4.8),P(b,-bH,4.8),'#4c5255');quad(P(d,-aH,4.8),P(d,aH,4.8),P(d,aH,5.2),P(d,-aH,5.2),'#898f8b');quad(P(d,-aH,.0),P(b,-bH,.0),P(b,-bH,4.8),P(d,-aH,4.8),'#949891');if(Math.round(d)%16<4){const p=P(d,aH,0);p.psi=app.trackAt(d).psi;box(p,0,0,0,.5,4.8,.55,'#a6aaa0');}for(const side of [-1,1])quad(P(d,side*3,4.76),P(d,side*3+.12,4.76),P(d+1.5,side*3+.12,4.76),P(d+1.5,side*3,4.76),'#f3efcf',4);}
 if(suzuka){for(const d of [4885,4975]){const p=P(d,0,-7);p.psi=app.trackAt(d).psi;box(p,0,0,0,H(d)*2+.9,6.15,2.2,'#8c9892');}for(let d=4885;d<4975;d+=3){const b=d+3,H0=H(d);quad(P(d,-H0,-.85),P(d,H0,-.85),P(b,H(b),-.85),P(b,-H(b),-.85),'#747d7b');for(const side of [-1,1])quad(P(d,side*H0,-.85),P(b,side*H(b),-.85),P(b,side*H(b),0),P(d,side*H0,0),'#a3aca6');}for(const d of [4898,4962])for(const side of [-1,1]){const p=P(d,side*(H(d)-.5),-7);p.psi=app.trackAt(d).psi;box(p,0,0,0,1.2,6.5,1.4,'#8f9993');}}

 // Geographic buildings retain their own footprints. Heights without OSM tags
 // are approximate; openings and cladding are authored material details.
 for(const building of t.buildings||[]){const p=building.points.map(([x,z])=>({x,z,y:groundY(x,z)}));if(p.length<3||p.some(v=>!clear(v,1.2)||app.pitCovers(v,5)))continue;const y=Math.min(...p.map(v=>v.y)),height=building.height;for(const v of p)v.y=y;
  const paint=street?'#c5bba9':'#b2b7b3';for(let j=0;j<p.length;j++){const a=p[j],b=p[(j+1)%p.length],up=q=>({...q,y:y+height});quad(a,b,up(b),up(a),j%2?paint:'#979f9e');const len=Math.hypot(b.x-a.x,b.z-a.z),dx=(b.x-a.x)/len,dz=(b.z-a.z)/len;
   for(let h=2;h<height-1;h+=3.2)for(let m=1;m<len-1.7;m+=3.2){const Q=(d,v)=>({x:a.x+dx*d+dz*.02,z:a.z+dz*d-dx*.02,y:y+v});quad(Q(m,h),Q(m+1.25,h),Q(m+1.25,h+1.45),Q(m,h+1.45),'#495b65',3);}}
  for(let j=1;j<p.length-1;j++)tri({...p[0],y:y+height},{...p[j],y:y+height},{...p[j+1],y:y+height},'#899492');
 }
 for(const [start,end,height]of t.bridges||[]){for(let d=start;d<end;d+=3){const b=Math.min(end,d+3),h=H(d);quad(P(d,-h,-.65),P(d,h,-.65),P(b,H(b),-.65),P(b,-H(b),-.65),'#788482');for(const side of [-1,1])quad(P(d,side*h,-.65),P(b,side*H(b),-.65),P(b,side*H(b),0),P(d,side*h,0),'#a1aaa5');}for(const d of [start+5,end-5])for(const side of [-1,1]){const p=P(d,side*(H(d)-.8),-height);p.psi=app.trackAt(d).psi;box(p,0,0,0,1.2,height-.6,1.4,'#8b9691');}}
 if(rally){for(const d of [0,L]){const p=P(d);p.psi=app.trackAt(d).psi;for(const side of [-1,1])box(p,side*(H(d)+1),0,0,.45,4,.45,'#e9c229');box(p,0,3.5,0,H(d)*2+2.5,.65,.5,'#e7bf2c');}for(const zone of t.serviceZones||[]){const d=(zone[0]+zone[1])/2,p=P(d,H(d)+11);p.psi=app.trackAt(d).psi;box(p,0,0,0,4,2.7,9,'#d5d9d5');box(p,-4,2.5,0,6,.16,10,'#ece7d8');}}
 // Architectural primitives for the film sets and the estate hill. Dimensions
 // are authored interpretations; the source note never calls these surveys.
 function cylinder(p,x,y,z,r,h,col,sides=12){for(let j=0;j<sides;j++){const a=j/sides*Math.PI*2,b=(j+1)/sides*Math.PI*2;quad(local(p,x+Math.cos(a)*r,y,z+Math.sin(a)*r),local(p,x+Math.cos(b)*r,y,z+Math.sin(b)*r),local(p,x+Math.cos(b)*r,y+h,z+Math.sin(b)*r),local(p,x+Math.cos(a)*r,y+h,z+Math.sin(a)*r),C(col).map(v=>v*(.72+.22*Math.cos(a-.6))));tri(local(p,x,y+h,z),local(p,x+Math.cos(a)*r,y+h,z+Math.sin(a)*r),local(p,x+Math.cos(b)*r,y+h,z+Math.sin(b)*r),col);}}
 function leafTree(p,height,r){box(p,0,0,0,.55,height*.65,.6,'#70614a');for(let cluster=0;cluster<3;cluster++){const cx=cluster===0?-r*.38:cluster===1?r*.4:0,cz=cluster===0?r*.2:cluster===1?-r*.25:0,cy=height*(cluster===2?.81:.64),rx=r*(cluster===2?.72:.82),ry=height*.24;const Q=(j,k)=>{const a=j/8*Math.PI*2,b=-Math.PI/2+k/4*Math.PI;return local(p,cx+rx*Math.cos(b)*Math.cos(a),cy+ry*Math.sin(b),cz+rx*Math.cos(b)*Math.sin(a));};for(let j=0;j<8;j++)for(let k=0;k<4;k++)litQuad(Q(j,k),Q(j+1,k),Q(j+1,k+1),Q(j,k+1),cluster===2?'#527448':'#43673d');}}

 function arch(p,x,y,z,w,h,col){quad(local(p,x-w/2,y,z),local(p,x+w/2,y,z),local(p,x+w/2,y+h-w/2,z),local(p,x-w/2,y+h-w/2,z),col);for(let j=0;j<12;j++){const a=j/12*Math.PI,b=(j+1)/12*Math.PI;tri(local(p,x,y+h-w/2,z),local(p,x+Math.cos(a)*w/2,y+h-w/2+Math.sin(a)*w/2,z),local(p,x+Math.cos(b)*w/2,y+h-w/2+Math.sin(b)*w/2,z),col);}}
 function facade(p,width,height,depth,stone,style='stone'){
  box(p,0,0,0,width,height,depth,stone);box(p,0,height-.35,0,width+.5,.32,depth+.45,style==='neon'?'#425060':'#c9bea7');
  const front=-depth/2-.025;
  for(let y=2;y<height-1;y+=3.15)for(let x=-width/2+1.2;x<width/2-1;x+=2.7){box(p,x,y-.15,front,1.35,.13,.25,'#c9c0aa');arch(p,x,y,front-.02,1.05,1.65,style==='neon'?'#b1c9c7':'#3d4747');if(style==='stone')for(const side of[-1,1])box(p,x+side*.63,y,front-.04,.18,1.65,.09,'#676c61');}
  arch(p,0,0,front-.05,2.4,3.3,'#363b37');
  if(style!=='neon'){const r1=local(p,-width/2-.3,height,-depth/2-.3),r2=local(p,width/2+.3,height,-depth/2-.3),r3=local(p,width/2+.3,height,depth/2+.3),r4=local(p,-width/2-.3,height,depth/2+.3),a=local(p,-width/2,height+2.2,0),b=local(p,width/2,height+2.2,0);quad(r1,r2,b,a,'#897260');quad(a,b,r3,r4,'#705b4d');tri(r1,a,r4,stone);tri(r2,r3,b,stone);}
  else{for(let x=-width/2+.8;x<width/2;x+=2.8)box(p,x,2,front-.2,.55,height-3,.2,x%2?'#9b3e75':'#429999');}
 }
 function stageAt(d){return(t.stages||[]).find(s=>d>=s.from&&d<s.to)||t.stages?.at(-1);}
 function missionRoad(a,b,i){const surf=stageAt(a)?.surf||'stone',h0=H(a),h1=H(b),water=['water','sub'].includes(surf),metal=['steel','leg','under','grate','bridge','pad','hold'].includes(surf),indoor=['carpet','corridor','casino','backroom','gears','hold'].includes(surf),c=water?'#365f70':metal?'#677777':surf==='wood'?'#73634b':['carpet','casino'].includes(surf)?'#692830':['stone','piazza','steps','market','stalls'].includes(surf)?'#9c927c':'#585d5f';
  quad(P(a,-h0,.025),P(a,h0,.025),P(b,h1,.025),P(b,-h1,.025),c,water?3:1);
  if(water){for(const side of[-1,1])quad(P(a,side*h0,-.04),P(b,side*h1,-.04),P(b,side*300,-.08),P(a,side*300,-.08),'#396b7c',3);return;}
  for(const side of[-1,1]){const n0=side*h0,n1=side*h1;quad(P(a,n0),P(b,n1),P(b,n1+side*3,.14),P(a,n0+side*3,.14),metal?'#435d66':'#a9a18c');if(metal||['viaduct','quay','marina','suspension'].includes(surf)){for(const y of[.4,1.1])quad(P(a,n0,y),P(b,n1,y),P(b,n1,y+.07),P(a,n0,y+.07),metal?'#c2c9c7':'#b4aa92');if(i%4===0){const p=P(a,n0);p.psi=app.trackAt(a).psi;box(p,0,0,0,.16,1.2,.18,'#929b92');}}
   if(indoor){quad(P(a,n0+side*3,.15),P(b,n1+side*3,.15),P(b,n1+side*3,7),P(a,n0+side*3,7),surf==='hold'?'#8c9496':'#a79c86');}}
  if(indoor){quad(P(a,-h0-3,7),P(a,h0+3,7),P(b,h1+3,7),P(b,-h1-3,7),'#51595b');if(i%6===0)for(const side of[-1,1])band(a,b,side*3-.2,side*3+.2,'#eadfbe',6.97,4);}
  if(['wood','stone','piazza','steps','grate'].includes(surf)&&i%2===0)band(a,a+.06,-h0,h0,metal?'#303f45':'#746d5e',.034,2);
  if(surf==='wood')for(let n=-h0;n<h0;n+=.6)band(a,b,n,n+.025,'#514638',.035,2);
 }
 function missionSets(){for(const stage of t.stages||[]){const {from,to,surf}=stage,sea=['wood','steel','leg','under','grate','bridge','pad','water','sub'].includes(surf),alpine=['alpine','forest','mirrorwall'].includes(surf),urban=['stone','steps','piazza','city','mall','boulevard','neon','alley','riviera','marina','market','stalls'].includes(surf);
   if(urban)for(let d=from+8;d<to;d+=surf==='piazza'?38:23)for(const side of[-1,1]){const seed=hash(d+side),p=P(d,side*(H(d)+(surf==='piazza'?20:10)));p.psi=app.trackAt(d).psi+side*Math.PI/2;if(!clear(p,5))continue;const modern=['neon','alley'].includes(surf);facade(p,13+seed*6,modern?14+seed*19:7+seed*7,10,modern?'#546169':surf==='stone'||surf==='piazza'?'#bbac91':['#c1b195','#c3baa3','#b9b8ad'][Math.floor(seed*3)],modern?'neon':'stone');}
   if(['market','stalls','marina'].includes(surf))for(let d=from+10;d<to;d+=16)for(const side of[-1,1]){const p=P(d,side*(H(d)+3));p.psi=app.trackAt(d).psi;box(p,0,0,0,2.4,.8,4,'#8a7050');box(p,0,2.4,0,3,.15,5,'#8d4340');for(const x of[-1,1])for(const z of[-1.8,1.8])box(p,x,0,z,.07,2.5,.07,'#9f9786');for(const z of[-1,0,1])cylinder(p,0,.85,z,.35,.35,'#6a7977');}
   if(alpine)for(let d=from;d<to;d+=26)for(const side of[-1,1]){const p=P(d,side*(H(d)+14+hash(d)*18));p.psi=app.trackAt(d).psi;if(!clear(p,4))continue;if(surf!=='alpine'||side===1)leafTree(p,7+hash(d+3)*7,3);else{const r=14+hash(d)*18;if(!sceneryClear(p,r+3))continue;for(let j=0;j<8;j++){const a=j/8*Math.PI*2,b=(j+1)/8*Math.PI*2;litTri(local(p,Math.cos(a)*r,-4,Math.sin(a)*r),local(p,Math.cos(b)*r,-4,Math.sin(b)*r),local(p,0,15+hash(d)*25,0),'#9e9b8b');}}}
   if(['refinery','grate','steel','pad','under'].includes(surf))for(let d=from+20;d<to;d+=65){const p=P(d,H(d)+12);p.psi=app.trackAt(d).psi;cylinder(p,0,0,0,5,12,'#a5aaa3');for(const y of[1,6,10])cylinder(p,0,y,0,5.1,.25,'#677978');for(const side of[-1,1]){box(p,side*6,0,0,.3,17,.3,'#9ea699');box(p,side*6,16,0,.35,.3,24,'#b0ae96');}box(p,0,16,0,12,.3,.3,'#c0b8a5');}
   if(['bridge','suspension','viaduct'].includes(surf))for(let d=from+10;d<to;d+=34){const p=P(d);p.psi=app.trackAt(d).psi;for(const side of[-1,1]){box(p,side*(H(d)+1),-18,0,1.4,29,1.6,'#899690');quad(local(p,side*(H(d)+1),11,0),local(p,side*(H(d)+1),1,28),local(p,side*(H(d)+1),1.3,28),local(p,side*(H(d)+1),11.3,0),'#aab3aa');}box(p,0,10.5,0,H(d)*2+3,.5,.8,'#a1aaa4');}
   if(sea)for(let d=from;d<to;d+=30)for(const side of[-1,1])quad(P(d,side*(H(d)+4),-12),P(Math.min(d+30,to),side*(H(d)+4),-12),P(Math.min(d+30,to),side*450,-12),P(d,side*450,-12),'#284c60',3);
   if(['carpet','casino','backroom','corridor'].includes(surf))for(let d=from+8;d<to;d+=16)for(const side of[-1,1]){const p=P(d,side*(H(d)+1.5));p.psi=app.trackAt(d).psi;cylinder(p,0,0,0,.38,6.8,'#ded0aa');cylinder(p,0,0,0,.62,.3,'#b8a47a');if(surf==='casino'){cylinder(p,0,1.0,5,1.2,.18,'#295a49');cylinder(p,0,0,5,.16,1,'#806745');}if(surf==='carpet'||surf==='casino'){cylinder(p,0,5,0,.65,.15,'#d8b16b');for(let j=0;j<6;j++){const a=j/6*Math.PI*2;box(p,Math.cos(a)*.65,5,Math.sin(a)*.65,.1,.5,.1,'#fff0c4');}}}
   if(surf==='piazza'){const d=from+(to-from)*.55,p=P(d,H(d)+30);p.psi=app.trackAt(d).psi+Math.PI/2;facade(p,24,16,13,'#c5b798');box(p,9,0,0,5,25,6,'#c2b28f');for(const x of[-9,9])arch(p,x,2,-6.56,2,4,'#44473d');cylinder({...p,psi:p.psi+Math.PI/2},0,18,0,.9,.1,'#978266');}
  }}
 if(cinematic)missionSets();
 if(rally||cinematic||name==='Furka Pass')buildDetailedScenery({app,t,name,L,P,H,local,box,quad,tri,litQuad,litTri,cylinder,leafTree,facade,arch,groundY,clear,sceneryClear,hash,C});
 if(museum)buildMuseumWorld({P,local,box,quad,tri,cylinder,C,app});
 if(estate){for(let d=15;d<L;d+=2.8)for(const side of[-1,1]){const p=P(d,side*(H(d)+.7));p.psi=app.trackAt(d).psi;box(p,0,0,0,.8,.85,2.6,'#bca575');box(p,0,.37,0,.81,.04,2.6,'#8b7b59');}
  // Flint Wall: patterned stone outside the climbing estate road.
  for(let d=1160;d<1380;d+=2){const p=P(d,H(d)+1.5);p.psi=app.trackAt(d).psi;box(p,0,0,0,.48,2.15,2,'#888b80');box(p,0,2.15,0,.6,.12,2,'#b6b6a4');for(let y=.25;y<2;y+=.38)for(let z=-.8;z<1;z+=.45)box(p,-.251,y,z,.035,.23,.28,hash(d+y+z)>.5?'#626e6d':'#a0a493');}
  for(let d=0;d<.92;d+=.23)band(d,d+.21,-H(d),H(d),'#956d52',.047,2);
 }


 const pack=()=>{
 const out=new ArrayBuffer(vertexCount*16),bytes=new Uint8Array(out),batches=[];let first=0;for(const tile of tiles.values()){let offset=0;for(const part of tile.chunks){const size=Math.min(4096,tile.count-offset)*16;bytes.set(new Uint8Array(part.buffer,0,size),(first+offset)*16);offset+=size/16;}batches.push({first,count:tile.count,min:tile.min,max:tile.max});first+=tile.count;}
 return{buffer:out,vertices:vertexCount,batches,bounds:{xmin,xmax,zmin,zmax},length:L};
 };
 const base=pack();
 if(rally||museum||cinematic)base.furnish=()=>{
   tiles.clear();vertexCount=0;
   // The original tagged exhibits, mission sets and stage relief have already been
// verified. Use the same local geometry functions, altitude and material system.
 const station=(d,n=0,h=0)=>{const p=P(d,n,h);p.psi=app.trackAt(d).psi;return p};
 const rail=(a,b,r,c)=>{
   const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)||1;
   const v=(p,s,h)=>({x:p.x+dz/len*r*s,y:p.y+h*r,z:p.z-dx/len*r*s});
   for(const sign of [-1,1]){
     quad(v(a,-1,sign),v(a,1,sign),v(b,1,sign),v(b,-1,sign),c);
     quad(v(a,sign,-1),v(a,sign,1),v(b,sign,1),v(b,sign,-1),c)
   }
 };
 const ink=(p,text,x,y,z,h,c)=>worldLettering((x,y,z)=>local(p,x,y,z),quad,text,x,y,z,h,c);
 const ivory='#f1e9d3',red='#bd422b',grey='#585c5e',steel='#9a9fa0';
 if(rally){
   const seed=L/753,coast=name.includes('Yanbu'),cliff=name.includes('AlUla');
   // Control zones are visible from both directions. Keep the service lane clear.
   const control=(d,text)=>{
     const p=station(d),n=H(d)+5;
     for(const s of [-1,1]){
       for(const k of [-1,1])box(p,n*s+k*.39,-1,0,.16,6.8,.16,steel);
       for(let i=0;i<6;i++)rail(local(p,n*s-.39,i*.97,0),local(p,n*s+.39,(i+1)*.97,0),.046,steel);
       box(p,n*s,1,-.14,1.12,3.45,.06,red);
       for(let j=0;j<3;j++)box(p,n*s,1.25+j*.24,-.18,1.12,.1,.04,ivory)
     }
     box(p,0,5,0,n*2+1,1.68,.32,'#792e20');
     ink(p,text,-text.length*.38,5.33,-.18,.95,ivory);
     for(let k=0;k<5;k++){
       const s=k%2?1:-1,v=station(Math.max(.5,Math.min(L-.5,d-35-k*11)),s*(n+1));
       box(v,0,-.8,0,.065,4.4,.065,grey);
       quad(local(v,0,3.6,0),local(v,s*.71,3.36,.4),local(v,s*.68,1.18,.32),local(v,0,.44,0),k%2?red:ivory)
     }
   };
   control(34,'DSS');control(L-24,'ASS');
   for(const [a,b]of t.serviceZones||[])control(a,'SERVICE');
   for(const m of [87,L-116,...(t.serviceZones||[]).map(([a,b])=>(a+b)/2)]){
     for(let j=0;j<4;j++){
       const p=station(m+j*14,-(H(m)+16+hash(j+seed)*3));
       box(p,0,-1.2,0,8,3.9,9,j%2?'#b1aa91':'#d8c8a5');
       for(const s of [-1,1])quad(local(p,s*4.45,2.7,-5),local(p,s*4.45,2.7,5),local(p,0,4.3,5),local(p,0,4.3,-5),ivory);
       box(p,4.02,.1,0,.12,2.35,6,'#3a3430');box(p,4.13,2.22,0,.1,.55,8,red);
       for(const x of [6.4,8.1]){box(p,x,-.4,1.9,1.35,1.2,1.7,steel);box(p,x,.76,1.9,1.38,.07,1.71,grey)}
     }
   }
   // Layered wind-cut sandstone, fluted dunes and broken gravel shelves.
   for(let d=225;d<L-100;d+=320+hash(seed+d)*560){
     const kind=app.rallySector(d).kind;
     if(['transfer','grove','salt'].includes(kind))continue;
     const s=hash(d+71)>.5?1:-1,dune=kind==='dunes'||kind==='sand',wall=kind==='canyon'||kind==='rock';
     const a=hash(d),w=(wall?38:dune?46:20)*(1+a),h=wall?(cliff?72:48)*(.5+a):dune?13+a*26:6+a*12;
     const p=station(d,s*(w+39+hash(d-17)*120));
     if(!sceneryClear(p,w+2))continue;
     p.y=Math.min(p.y,groundY(p.x,p.z));
     const rings=wall?[[0,1],[.36,.78],[.5,.6],[.54,.63],[.92,.56],[1,.37]]:[[0,1],[.78,.4],[1,.035]];
     const M=9,vertex=(i,j)=>{
       const theta=i%M/M*Math.PI*2,[e,r]=rings[j],f=.84+.16*hash(d+i%M),x=w*Math.cos(theta)*r*f;
       return local(p,x+s*w*(dune?.49:.14)*e,e*h*(.92+.1*f)-(j?0:12),w*Math.sin(theta)*r)
     };
     for(let i=0;i<M;i++){
       for(let j=1;j<rings.length;j++)litQuad(vertex(i,j-1),vertex(i+1,j-1),vertex(i+1,j),vertex(i,j),wall?['','#a86649','#884c36','#ce8c5f','#aa6746','#ca8558'][j]:dune?'#dea857':'#b39873');
       litTri(vertex(i,rings.length-1),vertex(i+1,rings.length-1),local(p,s*w*(dune?.49:.14),h,0),dune?'#edbb6b':'#c49367')
     }
   }
   // Salt crust, sand ripples and fan-shaped deposits stay on the ground.
   for(let d=62;d<L-24;d+=67+hash(seed+d)*120){
    const surf=app.rallySector(d).kind;
    if(surf==='transfer')continue;
    const s=hash(d+1)>.5?1:-1,r=hash(d),lip=H(d)*s;
    const paint=surf==='wadi'?'#9b805e':surf==='salt'?'#ddd1ac':surf==='rock'?'#897563':surf==='dunes'?'#d69f55':'#b19568';
    for(let k=0;k<4;k++){
     const u=d+k*(.48+r),x=lip*(.67+.24*hash(d+k)),z=x*(.25+.35*r);
     tri(P(u,x,.026),P(u+.14+k*.025,x,.026),P(u+1.2*r,z,.026),paint,1)
    }
   }
   if(coast)for(let j=0;j<6;j++){
     const d=name.includes('Finish')?L-560+j*70:160+j*68,p=station(d,-130-12*j);
     if(!sceneryClear(p,27))continue;
     box(p,0,-14,0,2,48,2,grey);box(p,0,30,0,32,1,1.1,red);
     rail(local(p,-16,31,0),local(p,0,37,0),.22,steel);rail(local(p,0,37,0),local(p,16,31,0),.22,steel);
     for(let k=0;k<6;k++)box(p,12,-6,k*3,8,10,2.75,k%2?'#995337':'#4b6265')
   }
 }
 if(cinematic){
   for(const {surf,from,to}of t.stages){
    const high=['alpine','forest','mirrorwall'].includes(surf),wet=['water','sub'].includes(surf);
    const steelwork=['steel','grate','under','pad','bridge','suspension','viaduct','leg','wood','hold'].includes(surf);
    const town=['stone','steps','piazza','riviera','market','stalls','alley','quay','city','marina','boulevard','mall','neon'].includes(surf);
    if(high||steelwork||wet){
     for(let d=from+3;d<to-6;d+=wet?69:5){
      for(const side of [-1,1]){
       const x=side*(H(d)+.6),p=station(d,x);
       if(wet){
        cylinder(p,0,-.3,0,.44,.81,side>0?red:'#197655');
        box(p,0,.5,0,.08,1.6,.08,steel);box(p,0,2,0,.24,.18,.24,ivory);continue
       }
       box(p,0,-1.8,0,.11,2.95,.13,high?grey:steel);
       for(const y of high?[.63,.83]:[.45,1.12])rail(local(p,0,y,0),P(d+5,x,y),.054,high?steel:'#dfa62e');
       if(high&&Math.floor((d-from)/5)%3===0){
        box(p,0,.95,0,.17,.32,.15,ivory);box(p,0,1.04,-.081,.16,.08,.02,red)
       }
       if(steelwork){
        rail(local(p,0,-1.65,0),P(d+5,x,-.12),.086,grey);
        rail(local(p,0,0,0),P(d+5,x,-1.65),.086,grey);
        if((d-from-3)%20===0){box(p,0,-2,0,.4,4,.45,grey);box(p,0,2,0,.32,.21,.32,red)}
       }
      }
     }
    }else if(town){
      for(let u=from+14,j=0;u<to-4;u+=surf==='steps'?12:26,j++){
       const side=j%2?1:-1,p=station(u,side*(H(u)+1.05));
       if(!clear(p,.21))continue;
       const classic=['boulevard','city','mall','quay','riviera','stone','piazza','marina','steps'].includes(surf);
       const mast=classic?'#2b3935':'#545969',height=classic?4.2:5.5;
       cylinder(p,0,-.95,0,.09,height+.95,mast,6);
       cylinder(p,0,-.5,0,.2,1,mast,7);
       for(const k of [-1,1]){
        const offset=classic?.34*k:-side*.85;
        box(p,offset/2,height-.5,0,Math.abs(offset)+.12,.11,.1,mast);
        box(p,offset,height-.42,0,.31,classic?.48:.17,.29,classic?'#ffeec6':'#bfd4dc');
        box(p,offset,height+.05,0,.4,.09,.36,mast);
        if(!classic)break;
       }
       if(['market','stalls','piazza','quay'].includes(surf))for(let b=0;b<6;b++){
         const z=1+b*.65;
         quad(local(p,side*-.18,2.36,z),local(p,side*2.2,2.96,z),local(p,side*2.2,2.96,z+.65),local(p,side*-.18,2.36,z+.65),b%2?ivory:(j%2?'#437b62':red));
         box(p,side*.33,.1,z,.73,.68,.55,'#9f724d');box(p,side*.33,.78,z,.62,.13,.46,b%2?'#7e953e':'#ca6d34')
       }
       if(['neon','alley'].includes(surf)){
        box(p,0,1.8,0,.69,2.74,.2,'#292d45');
        for(let b=0;b<4;b++){box(p,0,2+b*.57,-.12,.47,.38,.07,b%2?'#40e6cf':'#f15e97');box(p,0,2.12+b*.57,-.16,.28,.11,.02,'#222642')}
       }
      }
    }else{
     for(let d=from+4;d<to-7;d+=11)for(const side of [-1,1]){
       const p=station(d,side*(H(d)+.22)),trim=surf==='refinery'||surf==='pitlane'?steel:'#c79c4d';
       box(p,0,-.65,0,.22,4.64,.31,trim);
       box(p,0,2.61,0,.32,.58,.36,'#fff0c5');
       for(let k=0;k<3;k++)box(p,0,2.61+.24*k,0,.37,.04,.4,trim);
       rail(local(p,0,.12,0),P(d+11,side*(H(d)+.22),.12),.045,trim)
     }
    }
   }
 }
 if(museum){
   for(const [start,end,tone,label]of [[4,43,'#9c181b','MARANELLO'],[43,170,'#d3a331','GRAN TURISMO'],[170,232,'#a6331f','SPORT'],[232,330,'#be191c','SCUDERIA'],[330,378,'#646e77','FERRARI']]){
    for(let d=start;d<end;d+=2){
      const b=Math.min(d+2,end);
      for(const sign of [-1,1]){
       band(d,b,sign*2.56,sign*2.62,tone,.052,2);
       band(d,b,sign*2.65,sign*2.69,'#b0a995',.053,2);
       rail(P(d,sign*3.7,6.12),P(b,sign*3.7,6.12),.065,'#ffffee')
      }
    }
    for(let d=start+7;d<end-4;d+=13){
      const p=station(d);
      for(const side of [-1,1]){
       box(p,side*3.7,6.15,0,.065,.62,.07,grey);
       box(p,side*9.6,.48,0,.12,4.34,6.8,tone);
       for(let i=0;i<5;i++)box(p,side*9.51,.74+i*.22,0,.05,.085,6-i*.61,ivory)
      }
    }
    const p=station(start+8);
    box(p,0,4.55,0,7.25,1,.08,'#23262a');box(p,0,4.51,0,7.25,.065,.09,tone);
    ink(p,label,-.21*label.length,4.8,-.045,.53,'#faf6ef')
   }
 }

   const add=pack();tiles.clear();
   if(!add.vertices||add.batches.some(x=>![...x.min,...x.max].every(Number.isFinite)))throw Error('Missing site details '+name);
   const data=new Uint8Array(base.buffer.byteLength+add.buffer.byteLength);
   data.set(new Uint8Array(base.buffer));data.set(new Uint8Array(add.buffer),base.buffer.byteLength);
   base.batches=base.batches.concat(add.batches.map(x=>({...x,first:x.first+base.vertices})));
   base.vertices+=add.vertices;base.buffer=data.buffer;delete base.furnish;
 };
 return base;
}

 app.state.route={active:true,name,totalM:track.L};
 const original=app.pitSurface,cache=new Map();app.pitSurface=(q,n=0,h=0)=>{const key=q+','+n;if(!cache.has(key))cache.set(key,original(q,n,0));return{...cache.get(key),y:cache.get(key).y+h}};
 return buildCircuitWorld(app);
 }