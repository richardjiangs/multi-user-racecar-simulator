/* Current garage controls, also applied to new standalone Track 2.0 files.
   Track 1.0 source downloads remain archived byte-for-byte. */
(function(root){
  function bindTrackpadSteering() {
    const capture=document.getElementById('trackpadCapture'),countdown=document.getElementById('trackpadCountdown');
    let ownFullscreen=false;
    const typing=e=>e.target?.closest?.('input,textarea,select,[contenteditable="true"],#gpsUnit,#mapCanvas');
    const cancel=()=>{if(countdown)countdown.hidden=true;};
    const disable=()=>{cancel();state.trackpadSteering=false;state.touchSteer=0;state.trackpadLastInput=-99;document.documentElement.classList.remove('trackpad-steer');document.documentElement.style.setProperty('--tw-rot','0deg');if(capture)capture.hidden=true;if(ownFullscreen&&document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});ownFullscreen=false;};
    window.addEventListener('keydown',e=>{
      if(e.code==='Escape'){disable();return;}
      if(e.repeat||typing(e)||state.trackpadSteering)return;
      if(!((e.code==='KeyT'&&state.keys.Space)||(e.code==='Space'&&state.keys.KeyT)))return;
      e.preventDefault();cancel();
        state.trackpadSteering=true;state.touchActive=false;state.touchSteer=0;state.trackpadLastInput=state.time;
        document.documentElement.classList.add('trackpad-steer');if(capture)capture.hidden=false;
        if(!document.fullscreenElement&&document.documentElement.requestFullscreen){ownFullscreen=true;document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{ownFullscreen=false;showToast('Trackpad steering is on; the browser blocked fullscreen.','Controls');});}
        showToast('Trackpad steering on — horizontal two-finger swipe steers. Escape exits.','Controls');
    });
    window.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='KeyT')cancel();});
    window.addEventListener('blur',()=>{cancel();state.keys.KeyT=false;state.keys.Space=false;});
    window.addEventListener('wheel',e=>{
      if(!state.trackpadSteering||e.ctrlKey||typing(e))return;
      const unit=e.deltaMode===1?16:e.deltaMode===2?innerWidth:1;
      let delta=e.deltaX*unit;if(Math.abs(delta)<.6&&e.shiftKey)delta=e.deltaY*unit;
      e.preventDefault();if(Math.abs(delta)<.35)return;state.trackpadLastInput=state.time;state.touchSteer=clamp(state.touchSteer+delta*.002,-1,1);document.documentElement.style.setProperty('--tw-rot',(state.touchSteer*120)+'deg');
    },{capture:true,passive:false});
    document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&ownFullscreen)disable();});
  }
  function prepare(html,key){
    html=root.MUCSVehicleRefinements.prepare(html,key);
    html=root.MUCSAssistRecovery.prepare(html);
    if(html.includes('function installFacility(app,key,allow)'))return html; if(html.includes('/* MUCS controls 2026-10 */'))return prepareFacility(html,key,root.MUCS_ALLOW_UNLIMITED!==false);
    const start=html.indexOf('function bindTrackpadSteering()');
    if(start<0)throw Error('Trackpad binding missing: '+key);
    // The original function is followed by bindStart (template) or bindMobilePad (Phantom).
    const end=html.indexOf(key==='phantom'?'function bindMobilePad()':'function bindStart()',start);
    if(end<0)throw Error('Trackpad boundary missing: '+key);
    html=html.slice(0,start)+bindTrackpadSteering.toString()+'\n  '+html.slice(end);
    html=html.replace(/\(state\.assist\s*\|\|\s*state\.testDriver\s*\|\|\s*cruiseActive\)/g,'(state.testDriver || cruiseActive)');
    html=html.replace(/if\s*\(state\.assist\s*&&\s*!driving\)\s*app\.toggleTestDriver\(true\);/g,'/* Assist never engages the separate Test Driver. */');
    if(key!=='phantom'){
      html=html.replace('const follow = pathSteer(1.0, 0);','const follow = pathSteer(1.0, steeringAssistOffset());');
      html=html.replace('function pathSteer(gain, targetOffset) {',`let assistPass=null;
  function steeringAssistOffset(){
    const speed=Math.abs(state.speedMps),look=clamp(speed*.65,10,35),edge=Math.max(0,halfWidthAt(state.distanceM)-1.6),line=clamp(raceLineOffAt(state.distanceM+look),-edge,edge),L=state.route.totalM||1e9;
    const actors=(state.raceGrid?state.rivals:[]).filter(r=>!r.gone&&!r.dns).map(r=>({id:r,gap:state.route.loop?((r.distM-state.distanceM+L/2)%L+L)%L-L/2:r.distM-state.distanceM,n:r.lane||0,v:r.speedMps||0}));
    for(const r of state.traffic||[])actors.push({id:r,gap:r.z,n:r.lat??r.lane*3,v:r.oncoming?-r.speed:r.speed});
    const held=assistPass&&actors.find(r=>r.id===assistPass.id&&r.gap> -14&&r.gap<170),lead=held||actors.filter(r=>r.gap>0&&r.gap<Math.max(45,(speed-r.v)*3.3+20)&&Math.abs(r.n-state.laneOffset)<3.2).sort((a,b)=>a.gap-b.gap)[0];
    if(!lead){assistPass=null;return line;}
    const candidates=[lead.n-3.25,lead.n+3.25].filter(n=>Math.abs(n)<=edge&&actors.every(r=>r===lead||Math.abs(r.n-n)>3.1||Math.abs(r.gap+(r.v-speed)*2)>16));
    if(!candidates.length)return line;const target=held?assistPass.n:state.laneOffset,n=candidates.reduce((a,b)=>Math.abs(a-target)<Math.abs(b-target)?a:b);assistPass={id:lead.id,n};return n;
  }
  function pathSteer(gain, targetOffset) {`);
    }
    html=html.replace('const keyBrake = (state.keys.Space || state.keys.KeyS || state.keys.ArrowDown)', 'const keyBrake = ((state.keys.Space && !state.keys.KeyT) || state.keys.KeyS || state.keys.ArrowDown)');
    html=html.replace(/hold (?:Space \+ T|T \+ Space) for [13] seconds?/gi,'Press T + Space');
    return prepareFacility(html,key,root.MUCS_ALLOW_UNLIMITED!==false).replace('</body>','<!-- /* MUCS controls 2026-10 */ --></body>');
  }
  function prepareFacility(html,key,allow){
    const appName=html.match(/window\.(\w+App)\s*=/)?.[1];
    if(!appName)return html;
    const rr=key==='phantom',where=html.indexOf(rr?'function drawCity()':'function drawWorld()');
    const at=html.indexOf('ctx.save();',where),end=html.indexOf('drawCabinFrame(w, h, pal);',at);
    if(where<0||at<0||end<0)throw Error('Cannot locate driving view for '+key);
    const main=html.slice(at,end);
    html=html.slice(0,at)+'if(app.facility?.active()){ctx.save();'+(main.includes('trackCamera=null')?'trackCamera=null;':'')+
          'app.facility.paint(ctx,w,h,horizonY);}else{'+main+'}\n    '+html.slice(end);
    function hook(p,insert){html=html.replace(p,()=>p+insert);}
    hook('function halfWidthAt(d) {','if(app.facility?.active())return 45.72;');
    hook('function curvatureAt(d) {','if(app.facility?.active())return 0;');
    hook('function drawRearView(mx, my, mw, mh, p, pal) {','if(app.facility?.active())return app.facility.rear(ctx,mx,my,mw,mh,p);');
    hook('function drawMap() {','if(app.facility?.active())return app.facility.map();');
    hook(rr?'function selectDestination(name) {':'function selectCircuit(name) {','if(app.facility?.select(name))return;');
    if(rr)html=html.replace('if (state.route.active && !state.ldn) {\n      state.route.remainingM','if(app.facility?.active())app.facility.advance(dsdt,dt);else if (state.route.active && !state.ldn) {\n      state.route.remainingM');
    else hook('function updateLap(dsdt, dt) {','if(app.facility?.active())return app.facility.advance(dsdt,dt);');
    html=html.replace('el.distRead.textContent = ', 'el.distRead.textContent = app.facility?.endless() ? "∞" : ');
    const run='<script type="module">if(window.TRACK2_READY)await window.TRACK2_READY;\n('+installFacility.toString()+')(window.'+appName+','+JSON.stringify(key)+','+!!allow+');<\/script>';
    return html.replace('</body>',()=>run+'</body>');
  }
  function installFacility(app,key,allow){
    if(!app||app.facility)return;
    const d=document,s=app.state,rr=key==='phantom',name='Space Florida Launch and Landing Facility',L=4572,sel=rr?'selectDestination':'selectCircuit';
    const grid=d.querySelector(rr?'#destGrid':'#circuitGrid')||d.querySelector('[data-circuit]')?.parentElement;
    if(!grid)return;
    const old=grid.querySelector('[data-circuit="Launch and Landing Facility"]'),btn=d.createElement('button'),mode=d.createElement('button');
    btn.type=mode.type='button';btn.id='launchFacility';btn.dataset[rr?'destination':'circuit']=name;
    btn.textContent='Launch and Landing Facility';btn.title='Kennedy Space Center · Runway 15 / 33 · 4,572 m';
    // The Tuatara also has a separate, original rival event. Preserve its course and listeners.
    if(old){
      old.textContent='SSC rival run · Original';
      old.title='Launch and Landing Facility with the original Tuatara grid';
      old.before(btn);
    }else grid.prepend(btn);
    const rival=d.getElementById('gridBtn'),display=rival?.style.display;
    function solo(on){if(rival)rival.style.display=on?'none':display}
    mode.id='facilityMode';mode.style.cssText='grid-column:1/-1;display:none;border:1px solid #6fc8c4;color:#bcf5ee;font-variant-numeric:tabular-nums';
    if(allow)btn.after(mode);
    let unlimited=false,peak=0,last=0,shown=false;
    const active=()=>s.route?.name===name&&s.route.active,endless=()=>allow&&active()&&unlimited;
    function sync(){
      const on=active();solo(on);btn.classList.toggle('active',on);
      mode.style.display=allow&&on?'block':'none';mode.setAttribute('aria-pressed',String(!!endless()));
      mode.textContent=endless()?'∞  Unlimited on   ·   Switch to 4.572 km':'4.572 km   ·   Enable unlimited runway';
    }
    function start(free){
      app.track2Reset?.();unlimited=allow&&!!free;peak=last=0;shown=false;
      Object.assign(s,{route:{active:true,name,env:'track',totalM:L,remainingM:L,arrived:false,baseWidth:91.44,loop:false,trackCorners:[],bumps:[],widthZones:null,unlimited},
        lap:{running:true,startDist:0,lastMs:0,bestMs:0,curMs:0},ldn:null,city:null,bridge:null,police:null,pursuit:[],resume:null,atShop:null,
        distanceM:0,headingRel:0,laneOffset:0,corners:[],speedMps:0,_lc:null,throttle:0,brake:0,padThrottle:0,padBrake:0,dayPhase:.3,
        traffic:[],rivals:[],pitLimiter:false,inPitLane:false,offTrack:0,routeTime:0,adaptiveCruise:false,testDriver:false,chauffeur:false});
      for(const id of ['throttleSlider','brakeSlider','sscBrake','sscThrottle']){const el=d.getElementById(id);if(el)el.value=0;}
      d.querySelectorAll('[data-circuit],[data-destination],[data-nords],#testDriverBtn,#pitLimitBtn').forEach(b=>b.classList.remove('active'));
      const nr=d.querySelector('#nordsRoute');if(nr)nr.style.display='none';
      sync();app.showToast?.(unlimited?'Runway 15 · Unlimited distance':'Runway 15 · 4,572 m to the far threshold');
    }
    let want=false;
    function select(n){
      if(n===name||(!old&&n==='Launch and Landing Facility')){start(want);want=false;return true}
      solo(false);unlimited=false;mode.style.display='none';btn.classList.remove('active');return false;
    }
    function choose(free=false){want=!!free&&allow;try{app[sel](name)}finally{want=false}sync()}
    btn.onclick=()=>choose(false);mode.onclick=()=>{if(active()&&allow)choose(!endless())};
    grid.addEventListener('click',()=>queueMicrotask(sync));
    d.addEventListener('click',e=>{if(e.target.closest?.('#resetBtn'))queueMicrotask(sync)});
    function advance(ds,dt){
      const r=s.route;if(!active())return;
      if(!Number.isFinite(s.distanceM))s.distanceM=last;
      s.distanceM=Math.max(0,s.distanceM);last=s.distanceM;peak=Math.max(peak,Math.abs(s.speedMps)*3.6);
      s.traffic.length=s.rivals.length=0;
      r.remainingM=unlimited?L:Math.max(0,L-last);
      if(!shown&&last>.02)s.lap.curMs+=1000*dt;
      if(!unlimited&&last>=L){
        if(!shown){shown=true;r.arrived=true;s.lap.lastMs=s.lap.curMs;s.lap.running=false;app.showToast?.('Finish · '+(s.lap.curMs/1000).toFixed(2)+' s · Peak '+peak.toFixed(1)+' km/h')}
        s.distanceM=L;s.speedMps=Math.min(0,s.speedMps);s.throttle=0;
      }
    }
    function map(){
      const m=d.getElementById('mapCanvas');if(!m)return;
      const w=m.clientWidth||400,h=m.clientHeight||260,ratio=Math.min(2,devicePixelRatio||1);
      if(m.width!==Math.round(w*ratio)||m.height!==Math.round(h*ratio)){m.width=Math.round(w*ratio);m.height=Math.round(h*ratio)}
      const g=m.getContext('2d');g.setTransform(ratio,0,0,ratio,0,0);g.fillStyle='#0c2027';g.fillRect(0,0,w,h);
      const t=s.distanceM;g.textAlign='center';g.font='600 13px system-ui';g.fillStyle='#d3f3ec';g.fillText('KENNEDY   /   RWY 15',w/2,h*.17);
      g.fillStyle='#52656d';g.fillRect(23,h*.45,w-46,24);
      for(let j=0;j<w-65;j+=16){g.fillStyle='#d3e0e5';g.fillRect(j+28,h*.45+11,8,2)}
      const x=23+(w-46)*(unlimited?.45:t/L);g.fillStyle='#63eed7';g.beginPath();g.arc(x,h*.45+12+Math.min(10,Math.max(-10,s.laneOffset*.22)),5,0,7);g.fill();
      g.font='bold 15px system-ui';g.fillText((t/1000).toFixed(3)+(unlimited?' km   /   ∞':'   /   4.572 km'),w/2,h*.78);
      g.font='11px system-ui';g.fillStyle='#a2c1c9';g.fillText('Peak   '+peak.toFixed(1)+' km/h',w/2,h*.91);
    }
    const clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),hash=i=>{i=Math.imul(i^i>>>16,0x7feb352d);i=Math.imul(i^i>>>15,0x846ca68b);return((i^i>>>16)>>>0)/4294967296};
    function canvas(w,h){const c=d.createElement('canvas');c.width=w;c.height=h;return c}
    function grad(g,y,Y,colors){const p=g.createLinearGradient(0,y,0,Y);colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));return p}
    const sprite=new Map();
    function get(id,draw){if(!sprite.has(id)){if(sprite.size>64)sprite.delete(sprite.keys().next().value);sprite.set(id,draw())}return sprite.get(id)}
    function sky(seed){
      const c=canvas(1700,480),g=c.getContext('2d');let i=331+seed*303;const rand=()=>hash(++i);
      g.fillStyle=grad(g,0,480,['#387ab4','#78b3d7','#b7d9e8','#eceddc']);g.fillRect(0,0,1700,480);
      for(let j=0;j<54;j++){
        const x=rand()*1830-65,y=rand()*438+18,w=35+rand()*295,h=(490-y)*(.025+rand()*.14);
        for(let a=0;a<64;a++){
          const u=rand()*2-1,r=(.08+.53*rand())*h*(1-u*u)+1,xx=x+w*u*.55,yy=y-r*.42+rand()*9;
          g.save();g.translate(xx,yy);g.scale(1.8,1);const p=g.createRadialGradient(0,0,0,0,0,r);
          p.addColorStop(0,a<36?'rgba(114,148,166,.12)':'rgba(255,255,247,.31)');p.addColorStop(.57,'rgba(255,255,245,.19)');p.addColorStop(1,'rgba(255,255,255,0)');
          g.fillStyle=p;g.fillRect(-r,-r,2*r,2*r);g.restore()
        }
      }return c
    }
    function trees(seed){
      const c=canvas(650,110),g=c.getContext('2d');let i=seed*1800+242;const r=()=>hash(i++);
      for(let j=0;j<136;j++){
        const x=r()*650,y=62+r()*38,q=r()*17+5;g.fillStyle='#574f37';g.fillRect(x-1,y,2,110-y);
        for(let l=0;l<12;l++){g.fillStyle=['#294940','#3b563c','#54673c','#617a4a','#92a259'][l%5];g.beginPath();g.arc(x+q*(r()-.5)*1.6,y+q*(r()-.5)-l*.5,q*(.4+r()*.4),0,7);g.fill()}
      }
      for(let j=0;j<13;j++){
        let x=r()*640,y=10+r()*45;g.strokeStyle='#615e43';g.lineWidth=2;g.beginPath();g.moveTo(x,110);g.quadraticCurveTo(x-4,68,x+3,y);g.stroke();x+=3;
        for(let l=-8;l<=8;l++){g.lineWidth=.9+r()*1.9;g.strokeStyle=l%2?'#324f3a':'#64743d';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*2,y-14+r()*12,x+l*2.5,y-3+r()*19);g.stroke()}
      }return c
    }
    function pavement(){
      const c=canvas(1024,512),g=c.getContext('2d'),m=g.createImageData(1024,512);
      for(let i=0;i<524288;i++){
        const x=i%1024,y=i>>10;
        const q=144+(hash(i)-.5)*56+(hash(x)-.5)*10+Math.sin(x*.036)*2+Math.sin(y*.29)*2;
        m.data.set([q+2,q+1,q-3,255],i*4)
      }g.putImageData(m,0,0);
      for(let i=0;i<2700;i++){const x=hash(i)*1024;g.fillStyle=i%3?'#221e2014':'#fff7dc18';g.fillRect(x,hash(i+212)*512,hash(i+62)*2+1,hash(i+311)*83)}
      return c
    }
    function paint(g,w,h,hh,back=false){
      const dir=back?-1:1,dist=s.distanceM,eye=back?1.1:key.startsWith('f1')?.79:app.track2Vehicle?.rally?1.68:1.16;
      const a=Number.isFinite(s.headingRel)?s.headingRel:0,cs=Math.cos(a),sn=Math.sin(a),lat=s.laneOffset||0;
      const F=back?w*.76:Math.min(w*.81,h*1.08),cx=w*.5,H=back?hh:clamp(hh,.34*h,.47*h),far=back?1200:3200;
      const rect=(x,y,b,t,color)=>{g.fillStyle=color;g.fillRect(x,y,b,t)};
      g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
      const period=dist/12700,blend=period%1;
      for(let k=0;k<=(back?0:1);k++){
        const id=(Math.floor(period)+k+(back?3:0))%8;
        g.globalAlpha=k?blend:1;
        const left=-w*(.55+.5*sn+Math.sin(period*.8)*.035);
        g.drawImage(get('sky'+id,()=>sky(id)),left,0,2.12*w,H+1)
      }g.globalAlpha=1;
      rect(0,H,w,h-H,grad(g,H,h,['#84966b','#83884b','#60662f']));
      const conv=(x,z,y=0)=>{x=(x-lat)*dir;z=(z-dist)*dir;return [cs*x-sn*z,cs*z+sn*x,eye-y]};
      function poly(v,c){
        let prev=v[v.length-1],begun=false;g.beginPath();
        for(const p of v){
          if((prev[1]>.25)!==(p[1]>.25)){
            const t=(.25-prev[1])/(p[1]-prev[1]),x=cx+F*4*(prev[0]+t*(p[0]-prev[0])),y=H+F*4*(prev[2]+t*(p[2]-prev[2]));if(begun)g.lineTo(x,y);else g.moveTo(x,y);begun=true
          }
          if(p[1]>.25){const x=cx+F*p[0]/p[1],y=H+F*p[2]/p[1];if(begun)g.lineTo(x,y);else g.moveTo(x,y);begun=true}prev=p;
        }if(begun){g.closePath();g.fillStyle=c;g.fill()}
      }
      function strip(x,z,b,l,c,y=0){poly([conv(x,z,y),conv(x+b,z,y),conv(x+b,z+l,y),conv(x,z+l,y)],c)}
      const lo=Math.max(-500,dist-far),hi=unlimited?dist+far:Math.min(L+500,dist+far);
      strip(-55,lo,110,hi-lo,'#7c7d76');strip(-45.72,lo,91.44,hi-lo,grad(g,H,h,['#b4b3ab','#959590','#797975']));
      if(!back){
        const mat=get('pavement',pavement);
        g.save();g.globalAlpha=.44;
        const vh=eye*F;
        for(let y=Math.floor(H)+3;y<h;y+=2){
          const fwd=vh/(y-H+1),z=dist+dir*fwd*cs,x=lat+dir*fwd*sn,scale=F/fwd;
          if(Math.abs(cs)<.23)continue;
          const mid=cx-dir*x*scale/cs,wide=45.72*scale/Math.abs(cs),l=Math.max(0,mid-wide),r=Math.min(w,mid+wide);if(r<=l)continue;
          const span=48*scale/Math.abs(cs),base=mid-span*.5;
          const sy=((Math.floor(z*25.6)%512)+512)%512,sh=Math.min(512-sy,Math.max(2,Math.ceil(fwd*41/(y-H))));
          if(span<76)continue;
          for(let b=base+Math.floor((l-base)/span)*span;b<r;b+=span){
            const x0=Math.max(l,b),x1=Math.min(r,b+span);
            g.drawImage(mat,(x0-b)*1024/span,sy,(x1-x0)*1024/span,sh,x0,y,x1-x0,2)
          }
        }g.restore()
      }
      const min=Math.max(-300,dist-1150),max=unlimited?dist+1150:Math.min(L+300,dist+1150);
      for(let j=-9;j<=9;j++){
        const x=j*4.57;strip(x,min,.026,max-min,'#2526227a');strip(x+.03,min,.03,max-min,'#ebe6d748');
        if(!back)for(let n=-2;n<=2;n++)strip(x+.07+n*.065,min,.026,max-min,'#2021260b')
      }
      for(let i=Math.floor((dist-165)/10);i<=(dist+165)/10;i++){
        strip(-45.7,i*10,91.4,.034,'#413f3a85');strip(-45.7,i*10+.04,91.4,.025,'#f2ede355')
      }
      const white='#f3f0e3',black='#2e3236';
      for(let side of [-1,1]){
        strip(side*45.3-.22,lo,.44,hi-lo,white);strip(side*48,lo,.12,hi-lo,'#ecc359');
        for(let j=Math.floor(dist/300)-3;j<=Math.floor(dist/300)+2;j++)for(let i=0;i<12;i++){
          const q=53*j+i,x=side*(1.2+hash(q+701)*8.8),z=j*300+hash(q)*270;
          strip(x,z,.035+hash(q+75)*.22,140+hash(q*121)*450,'#23201e18')
        }
        for(const z of [0,...(unlimited?[]:[L-34])])for(let j=0;j<8;j++)strip(side*(2.5+j*3.4)-1,z+3,2,30,white);
        for(const z of [300,450,600,750,900,...(unlimited?[]:[L-350,L-484,L-634])]){
          const n=z===300?1:z===450?3:2;for(let i=0;i<n;i++)strip(side*(11+i*3)-1.1,z,z===300?5:1.9,z===300?46:22,white)
        }
      }
      for(let i=Math.max(1,Math.floor(min/61));i<max/61;i++)if(unlimited||i*61<L-60)strip(-.45,61*i+8,.90,36.5,white);
      function digit(x,z,segments){for(let j of segments)strip(x+[0,0,4,0,0,4,0][j],z+[0,0,0,8,8,8,16][j],j%3?1.2:5.2,j%3?9:1.25,white)}
      digit(-5,40,[2,5]);digit(1,40,[0,2,3,4,6]);if(!unlimited){digit(-6,L-58,[0,1,3,4,6]);digit(1,L-58,[0,1,3,4,6]);strip(-45,L-2,90,1.2,white)}
      function box(x,z,b,t,l,front,side,roof,y=0){
        let a=x-b/2,u=x+b/2,v=z-l/2,e=z+l/2;
        const face=(A,B,C,D,color)=>poly([conv(A,B,y),conv(C,D,y),conv(C,D,y+t),conv(A,B,y+t)],color);
        if(x>lat)face(a,v,a,e,side);else face(u,v,u,e,side);
        if(z>dist)face(a,v,u,v,front);else face(a,e,u,e,front);
        const yy=eye<y?y:y+t;
        poly([conv(a,v,yy),conv(a,e,yy),conv(u,e,yy),conv(u,v,yy)],roof)
      }
      function structure(x,z,seed,type){
        const r=hash(seed),s=Math.sign(x),al='#e8e6d9',sl='#878f92',navy='#344e60';
        if(type===0){
          const t=22+10*r;box(x,z,7,t,8,al,sl,sl);
          box(x,z,13,1,13,navy,navy,sl,t);box(x,z,11,4.1,11,'#416978','#253e50',sl,t+1);
          for(let j=-5;j<=5;j+=2)box(x+j,z-5.55,.24,4,.2,al,sl,al,t+1);
          box(x,z,13.7,1,13.7,al,sl,navy,t+5);box(x,z,.27,13,.27,sl,al,al,t+6);
          box(x,z,.6,.62,.6,'#f7523b','#f7523b',sl,t+19)
        }else if(type===1){
          const t=34+r*51;
          for(let j=0;j<11;j++){const c=j%2?'#e8e9e3':'#c84b37';box(x,z,1.6,t/11,1.6,c,c,c,t*j/11)}
          for(let j=-1;j<=1;j+=2)poly([conv(x,z,t*.84),conv(x+j*20,z),conv(x+j*20+.15,z)],'#484943');
          box(x,z,6,2,2,sl,sl,al,t*.78)
        }else if(type===2){
          box(x,z,42,45,51,al,sl,navy);box(x,z,19,56,40,'#e1e4df','#afb7bb',sl);
          for(let j=0;j<8;j++)box(x,z-26,16,4.8,2,'#9ca9b1',sl,sl,j*5.2);
          for(let j=0;j<9;j++)box(x+s*14,z-26,9,.56,.4,j%2?al:'#bd4137',sl,sl,26+j*.55);
          box(x+s*11.5,z-26.4,4,2.6,.4,navy,navy,sl,28)
        }else if(type===3){
          for(let j=-1;j<2;j++){
            const p=conv(x+j*21,z,10);if(p[1]<1)continue;
            const f=F/p[1];box(x+j*21,z,3,10,3,al,sl,sl);g.beginPath();g.arc(cx+p[0]*f,H+p[2]*f,7*f,0,7);g.fillStyle=grad(g,H-16*f,H-3*f,['#fffdf0','#e0e3df','#858f93']);g.fill()
          }
        }else{
          let t=9+11*r,b=52+32*r;
          box(x,z,b,t,48,al,sl,navy);
          box(x,z,b+2,.65,50,navy,navy,sl,t);
          box(x,z-24.5,b*.81,t*.76,1,hash(seed*9)>.36?'#4c5861':'#222c33',navy,sl);
          for(let j=-3;j<=3;j++)box(x+j*b*.116,z-25.2,.38,t*.76,.22,sl,sl,al);
          for(let j=-4;j<=4;j++)box(x-s*(b*.5+.15),z+j*5,.35,t*.27,4,navy,navy,sl,t*.54);
          box(x,z-25,b,.43,.75,'#d47741',sl,al,t*.87)
        }
      }
      // Every strip of terrain owns its geometry. Reverse travel uses the same seed.
      const blocks=[],z0=Math.floor(dist/135);
      for(let j=z0-19;j<=z0+19;j++)for(let side of [-1,1]){
        const seed=2*j+(side>0?1:0),z=j*135,zone=hash(Math.floor(j/7)*537+side);
        const t=hash(seed+232),x=side*(99+t*75),q=conv(x,z);
        if(q[1]<-150||Math.abs(q[0])>Math.max(0,q[1])*cx/F+190)continue;
        const base=Math.max(0,1-q[1]/far);
        if(zone<.31)strip(side>0?62:-99,z-68,37,136,'#7d9d9d');
        if(zone>.7&&t>.6||j===2&&side===1)strip(side>0?46:-170,z-40,124,80,'#999892');
        blocks.push({z,x,seed,t,zone,side,depth:q[1],base})
      }
      blocks.sort((a,b)=>b.depth-a.depth);
      for(const b of blocks){
        const {x,z,seed,t,zone,side,depth,base}=b;
        const p=conv(side*(239+zone*44),z),m=F/p[1];
        if(p[1]>20){g.globalAlpha=base;g.drawImage(get('tree'+(Math.abs(seed)%11),()=>trees(Math.abs(seed)%11)),cx+p[0]*m-114*m,H+(eye-21)*m,228*m,21*m)}
        g.globalAlpha=base*base;
        if(z===270&&side>0)structure(95,z,seed,0);
        else if(z===675&&side<0)structure(-257,z,seed,2);
        else if(t>.52||zone>.67||z===135)structure(x,z,seed,z===135?4:zone>.67?4:[0,1,3,4,4,4][Math.floor(hash(seed*867+17)*6)]);
        g.globalAlpha=1;
      }
      for(let j=Math.floor((dist-700)/60);j<(dist+700)/60;j++)for(let side of [-1,1]){
        const z=j*60,x=side*46.2,p=conv(x,z,.45);if(p[1]<1||Math.abs(p[0])*F>p[1]*(cx+60))continue;
        box(x,z,.22,.44,.22,'#edb445','#d5a738',white);
        const f=F/p[1];rect(cx+p[0]*f,H+p[2]*f,Math.max(1,f*.28),Math.max(1,f*.24),'#fff9cf');
        if(j%5===0){
          const q=conv(x+side*3,z,1.1),u=F/q[1],v=cx+q[0]*u,b=H+q[2]*u;
          if(u>1){rect(v-1.5*u,b-.85*u,3*u,1.7*u,black);g.fillStyle=white;g.font='bold '+u*1.35+'px sans-serif';g.textAlign='center';g.fillText(unlimited?String(Math.round(z/100)/10):String(Math.max(0,Math.round((L-z)/305))),v,b+.45*u)}
        }
      }
      rect(0,H-h*.027,w,h*.043,grad(g,H-h*.027,H+h*.016,['#fff7dc00','#fff8df36','#fff7dc00']));
      g.restore()
    }
    function rear(g,x,y,w,h,p){g.save();g.translate(x,y);g.beginPath();g.roundRect(0,0,w,h,Math.min(9,h*.13));g.clip();paint(g,w,h,h*.46,true);g.restore()}
    app.facility={active,endless,select,choose,advance,paint,map,rear};
  }

  root.MUCSDriving={prepare};
})(typeof window==='undefined'?globalThis:window);
