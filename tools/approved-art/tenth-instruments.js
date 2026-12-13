// Drawing and input share the same design coordinates. The wheel has its own
// rotation so the physical switches remain clickable while cornering.
function cabinDrawing(ctx,w,h,s,app,key,overview,wheelY){
  const ink=reviewPaint(ctx,app,key);
  const scale=Math.min(w/1440,h/900)*(overview?.995:.865);
  const ox=w*(key==='solusgt'?.5:(overview?.30:.4)),oy=h*(overview?.257:.72);
  const angle=(s.steer||0)*.94,hot=[];
  ctx.save();
  ctx.translate(ox,oy);
  ctx.scale(scale,scale);
  function hit(key,x,y,width,height,label,wheel=false){
    hot.push({key,x,y,w:width,h:height,label,wheel});
  }
  function stitch(d,color,width=1){
    ctx.save();
    ctx.setLineDash([2.6,3]);
    ink.P(d,null,color,width);
    ctx.restore();
  }
  function wheel(fn){
    ctx.save();
    ctx.translate(0,wheelY);
    ctx.rotate(angle);
    fn();
    ctx.restore();
  }
  function finish(top){
    ctx.restore();
    app[key+'ReviewLayout']={ox,oy,scale,wheelY,angle,hot,overview,topY:oy+top*scale};
  }
  return {...ink,hit,stitch,wheel,finish};
}
function instrumentPoint(layout,hit){
  const {ox,oy,scale,wheelY,angle}=layout;
  let x=hit.x+hit.w/2,y=hit.y+hit.h/2;
  if(hit.wheel){
    const a=x;
    x=a*Math.cos(angle)-y*Math.sin(angle);
    y=a*Math.sin(angle)+y*Math.cos(angle)+wheelY;
  }
  return {x:ox+x*scale,y:oy+y*scale};
}
function fitControls(layer,layout,perform){
  const signature=layout.hot.map(t=>t.key+t.label).join('|');
  const position=[layout.ox,layout.oy,layout.scale,layout.angle].join('/');
  if(layer.dataset.targets===signature&&layer._position===position)return;
  layer._position=position;
  if(layer.dataset.targets!==signature){
    layer.dataset.targets=signature;
    layer.replaceChildren();
    for(const target of layout.hot){
      const button=document.createElement('button');
      button.type='button';
      button.dataset.action=target.key;
      button.setAttribute('aria-label',target.label);
      button.title=target.label;
      button.onclick=()=>perform(target.key);
      layer.append(button);
    }
  }
  layout.hot.forEach((target,i)=>{
    const button=layer.children[i];
    const {x,y}=instrumentPoint(layout,target);
    const width=target.w*layout.scale,height=target.h*layout.scale;
    button.style.width=width+'px';
    button.style.height=height+'px';
    button.style.transform='translate('+(x-width/2)+'px,'+(y-height/2)+'px) rotate('+(target.wheel?layout.angle:0)+'rad)';
  });
}
function installCockpit(app,key,draw,art,features){
  const s=app.state,el=app.el;
  const style=document.createElement('style');
  style.textContent=`
  .panel-exterior,.panel-cockpit{width:min(600px,calc(100vw - 24px))!important}
  #exteriorArt{height:262px!important}
  #engineBay{height:auto!important;aspect-ratio:1200/700;background:#0c131a}
  #engineBay:before,#engineBay:after{display:none}
  #exteriorArt svg,#engineBay>svg{width:100%;height:100%;display:block}
  #reviewEngineCover,[data-return],[data-opposite],[data-door-glass]{transition:opacity .35s}
  [data-far-door]{cursor:pointer;transition:transform .62s ease,opacity .24s}
  .mode-panel .magnifier,.car-art-wrap .doorZoom{font-size:11px;min-height:27px;padding:5px 9px;white-space:nowrap}
  .car-art-wrap .doorZoom{position:absolute;top:5px;right:5px;z-index:2;background:#111a24dc}
  .mode-panel.inspectArt{position:fixed;bottom:auto;width:min(1220px,calc(100vw - 24px))!important;max-height:calc(100vh - 36px);top:18px;z-index:40;left:50%;right:auto;transform:translateX(-50%);background:#0a111afb;overflow:auto}
  .mode-panel.inspectArt #exteriorArt{height:auto!important;aspect-ratio:1200/430}
  .mode-panel.inspectArt .panel-title{position:sticky;top:-15px;background:#0d1722;z-index:6;padding:6px}
  .mode-panel.inspectArt #cabinArt,.mode-panel.inspectArt #engineBay{max-width: min(100%,122vh);margin-inline:auto}
  .mode-panel.inspectArt .panel-title h2{flex:1}
  body:not(.view-drive):has(.mode-panel.inspectArt) .toast{bottom:4px;left:50%;padding:6px 10px;width:max-content;max-width:62vw;font-size:12px;pointer-events:none}
  .panel-exterior [data-door].openLeaf{border-color:#81d3eb;color:#b7eeff;background:#20384c}
  @media(max-width:630px){.mode-panel .panel-title{flex-wrap:wrap}.mode-panel .magnifier{padding:4px 7px}}

  #cabinArt{height:auto;position:relative}
  #reviewCabin{display:block;width:100%;aspect-ratio:1380/850}
  .cabinSurface{position:relative;overflow:hidden}
  #reviewButtons,#cabinButtons{pointer-events:none;inset:0;position:absolute}
  #reviewButtons{position:fixed;z-index:5;overflow:hidden}
  body:not(.view-drive) #reviewButtons{display:none}
  #reviewButtons button,#cabinButtons button{
    min-height:0;min-width:0;border:0;border-radius:4px;background:transparent;
    transition:none;position:absolute;left:0;top:0;pointer-events:auto;padding:0
  }
  #reviewButtons button:hover,#cabinButtons button:hover{background:#fff3;outline:1px solid #f5f8ff7a}
  #reviewButtons button:focus-visible,#cabinButtons button:focus-visible{outline:2px solid #f9bd70}
  .panel-engine h2{min-width:125px}
  .panel-engine .panel-title{align-items:start}
  #exteriorArt [data-ex-door],#exteriorArt [data-ex-body],#exteriorArt [data-ex-roof]{
    transition:transform .65s ease,opacity .32s
  }
  @media(min-width:760px){
    .topbar{padding-right:92px}
    .view-drive .bottombar{
      position:fixed;inset:auto 8px 8px;grid-template-columns:24% 1fr 26%!important;
      padding:0;pointer-events:none;gap:5px;align-items:end
    }
    .view-drive .bottombar>section{padding:6px;gap:5px;pointer-events:auto;background:#0a1019d9}
    .view-drive .console{grid-row:2;grid-column:1;grid-template-columns:repeat(3,minmax(0,1fr))}
    .view-drive .console #hornBtn{grid-column:span 2}
    .view-drive .telepad{grid-row:1;grid-column:1;grid-template-columns:1fr auto}
    .view-drive .telepad .small{font-size:9px}
    .view-drive .tele-actions{grid-template-columns:repeat(3,minmax(36px,1fr));gap:3px}
    .view-drive .tele-actions #assistBtn{grid-column:span 1}
    .view-drive .gforce{height:43px}
    .view-drive .bottombar button{min-height:29px;font-size:clamp(10px,.81vw,12px);padding:4px;letter-spacing:0}
    .view-drive .bottombar .toggle{text-align:center;padding:4px}
    .view-drive .bottombar .toggle::before{display:none}
    .view-drive .gearbox{grid-column:3;grid-row:1/3;grid-template-columns:1fr}
    .view-drive .gearbox .cluster{grid-template-columns:repeat(4,1fr);gap:5px}
    .view-drive .pedals{grid-template-columns:repeat(2,minmax(0,1fr))}
    .view-drive .pedal{min-height:45px;font-size:10px;padding:4px}
    .view-drive #gpsUnit[data-mode=dashboard]{left:auto!important;right:9px;top:auto!important;bottom:108px;width:24vw!important;height:clamp(106px,calc(28vh - 107px),180px)!important}
    .view-drive .toast{bottom:34vh;pointer-events:none}
    .view-drive .drive-help{font-size:11px}
  }
  @media(min-width:760px) and (max-height:759px){
    .view-drive #gpsUnit[data-mode=dashboard]{bottom:40vh;width:24vw!important;height:132px!important}
    .view-drive .telepad{padding:3px;grid-template-columns:minmax(52px,1fr) minmax(0,148px)}
    .view-drive .telepad .small{display:none}
    .view-drive .telepad .gforce{display:block;height:48px}
    .view-drive .telepad .tele-actions{grid-template-columns:repeat(3,minmax(35px,1fr))}
  }
  @media(min-width:760px) and (max-width:1100px){
    .topbar{grid-template-columns:210px 1fr!important;gap:5px;padding:6px 90px 6px 6px}
    .brand{padding:8px;min-height:0}.brand p{display:none}.brand .mark{height:30px;width:32px;font-size:11px;letter-spacing:0;margin-right:7px}
    .brand h1{font-size:14px}.tabs,.quick{padding:4px;gap:4px}
    .tabs button{flex-basis:62px;font-size:11px;padding:4px}
    .quick{grid-column:1/-1;justify-self:end}.quick button{font-size:11px;padding:4px 8px}
    .hud{top:5px!important;width:224px;padding:8px}.hud .speed{font-size:46px}
    .mode-panel{left:auto;right:8px;max-height:65vh}
    .bottombar{grid-template-columns:1fr 1fr 1fr!important;gap:4px;padding:0 6px 6px}
    .bottombar>section{padding:5px;gap:4px}.bottombar button{min-height:25px;font-size:10px;padding:4px}
    .gearbox .cluster{grid-template-columns:repeat(2,30px);gap:3px}
    .console{grid-template-columns:repeat(3,1fr)}.pedal i{display:none}
    .view-drive .telepad .small{display:none}.view-drive .gforce{height:56px}
    .view-drive .tele-actions{grid-template-columns:repeat(3,minmax(29px,1fr))}
    .readout-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  }
  `;
  document.head.append(style);
  const actions={
    power:()=>app.setIgnition(!s.ignition),up:()=>app.paddleUp(),down:()=>app.paddleDown(),
    drive:()=>app.setGear('G',1),reverse:()=>app.setGear('R'),neutral:()=>app.setGear('N'),
    driverDoor:()=>app.toggleDoor('driver'),passengerDoor:()=>app.toggleDoor('passenger'),
    lights:()=>app.toggleLights(),cool:()=>app.setToggle('cool'),esc:()=>app.toggleEsc(),
    lift:()=>app.toggleLift(),aero:()=>app.toggleAero(),belt:()=>app.latchHarness(),
    horn:()=>{app.hornOn();setTimeout(()=>app.hornOff(),170);},
    ...features.controls(app)
  };
  const perform=action=>actions[action]();
  app[key+'Action']=perform;
  el.exteriorArt.innerHTML=art.exterior;
  el.engineBay.innerHTML=art.engine;
  el.paintStatus.textContent=features.paint;
  el.cockpitStatus.textContent=features.cabin;
  const cover=el.engineBay.querySelector('#reviewEngineCover');
  const coverBtn=document.getElementById('coverBtn');
  el.engineBay.style.cursor='pointer';
  el.engineBay.title='Toggle '+features.cover;
  el.engineBay.onclick=()=>coverBtn.click();
  coverBtn.addEventListener('click',()=>{
    app.showToast(features.cover[0].toUpperCase()+features.cover.slice(1)+(s.engineCoverOpen?' raised.':' lowered.'));
  });
  document.querySelector('.key-card p').textContent=features.intro;
  document.getElementById('doorAllBtn').title=features.doorName;
  const start=document.getElementById('startBtn');
  start.addEventListener('click',()=>app.showToast(features.start+' ready. Press E for drive, then W or ↑.'));
  const surface=document.createElement('div'),canvas=document.createElement('canvas');
  canvas.id='reviewCabin';
  canvas.setAttribute('aria-label',features.cabin);
  surface.className='cabinSurface';
  const cockpit=document.createElement('div'),drive=document.createElement('div');
  cockpit.id='cabinButtons';drive.id='reviewButtons';
  surface.append(canvas,cockpit);
  document.body.append(drive);
  const bar=document.createElement('div');
  bar.className='control-grid';
  for(const [action,label] of features.shortcuts){
    const button=document.createElement('button');
    button.textContent=label;
    button.onclick=()=>perform(action);
    bar.append(button);
  }
  el.cabinArt.replaceChildren(surface,bar);
  const rims=[...el.exteriorArt.querySelectorAll('[data-review-wheel],[data-review-disc],[data-review-sidewall]')];
  const arm=el.exteriorArt.querySelector('[data-lift-arm]');
  const returns=el.exteriorArt.querySelector('[data-return]');
  const inner=el.exteriorArt.querySelector('[data-well]');
  const behind=el.exteriorArt.querySelector('[data-opposite]');
  const seatBack=el.exteriorArt.querySelector('[data-backrest]');
  const glass=el.exteriorArt.querySelector('[data-door-glass]');
  const belts=el.exteriorArt.querySelectorAll('[data-webbing]');
  const closer=document.createElement('button'),drawing=el.exteriorArt.querySelector('svg');
  const whole=drawing.getAttribute('viewBox');
  closer.type='button';closer.textContent='Cabin detail';closer.className='doorZoom';
  closer.onclick=()=>{
    const detail=drawing.getAttribute('viewBox')===whole;
    drawing.setAttribute('viewBox',detail?features.window:whole);
    closer.textContent=detail?'Full profile':'Cabin detail';
    closer.setAttribute('aria-pressed',String(detail));
  };
  el.exteriorArt.append(closer);
  for(const [node,what] of [[el.exteriorArt,'exterior'],[el.cabinArt,'cockpit'],[el.engineBay,'engine']]){
   const panel=node.closest('.mode-panel'),b=document.createElement('button');
   panel.querySelector('.panel-title').append(b);
   b.textContent='Enlarge';b.title='Enlarge '+what;b.className='magnifier';
   const size=large=>{panel.classList.toggle('inspectArt',large);b.textContent=large?'Restore':'Enlarge';b.setAttribute('aria-pressed',String(large));panel.scrollTop=0};
   b.onclick=()=>size(!panel.classList.contains('inspectArt'));
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('inspectArt'))size(false)});
  }
  const impellers=[...el.engineBay.querySelectorAll('[data-impeller]')];
  const lamps=[...el.exteriorArt.querySelectorAll('[data-ex-lamp]')];
  const tails=[...el.exteriorArt.querySelectorAll('[data-ex-tail]')];
  const body=el.exteriorArt.querySelector('[data-ex-body]');
  const door=el.exteriorArt.querySelector('[data-ex-door]');
  const far=el.exteriorArt.querySelector('[data-far-door]');
  const wing=el.exteriorArt.querySelector('[data-ex-wing]');
  const roof=el.exteriorArt.querySelector('[data-ex-roof]');
  const nearSide=features.nearSide||'driver';
  const farSide=nearSide==='driver'?'passenger':'driver';
  door.style.transformOrigin=features.hinge;
  door.style.cursor='pointer';
  door.onclick=()=>app.toggleDoor(nearSide);
  if(far){far.style.transformOrigin=features.farPivot;far.onclick=()=>app.toggleDoor(farSide)}
  if(inner){inner.style.cursor='pointer';inner.onclick=door.onclick}
  const doorKeys=[...document.querySelectorAll('.panel-exterior [data-door]')];
  let lastDoors='';
  function animateExterior(){
    const doorState=Number(s.doors.driver)+Number(s.doors.passenger)*2;
    if(doorState!==lastDoors){
      lastDoors=doorState;
      for(const b of doorKeys){
        const side=b.dataset.door,all=side==='all',open=all?!!doorState:s.doors[side];
        b.classList.toggle('openLeaf',open);b.setAttribute('aria-pressed',String(open));
        b.textContent=key==='solusgt'?(open?'Close canopy':'Slide canopy'):all?(open?'Close doors':'Open both'):(open?'Close ':'Open ')+(side==='driver'?'driver':'passenger');
      }
    }
    const direction=key==='slr300'?1:-1;
    for(const rim of rims)rim.setAttribute('transform','rotate('+direction*s.wheelRotation+')');
    for(const lamp of lamps)lamp.style.opacity=s.lights?'1':'.3';
    for(const tail of tails)tail.style.opacity=s.brake>.05?'1':'.55';
    door.style.transform=s.doors[nearSide]?features.doorTransform:'none';
    if(far){
      far.style.opacity=s.doors[farSide]?'1':'0';
      far.style.transform=s.doors[farSide]?features.farOpen:'none';
      far.style.pointerEvents=s.doors[farSide]?'auto':'none';
    }
    if(arm)arm.style.transform=s.doors.driver?'scaleY(1)':'scaleY(0)';
    if(returns)returns.style.opacity=s.doors[nearSide]?'1':'0';
    if(behind)behind.style.opacity=s.doors[farSide]?'0':'1';
    if(glass)glass.style.opacity=s.doors[nearSide]?'.28':'1';
    if(seatBack)seatBack.setAttribute('transform','rotate('+s.frontRecline*.43+' '+features.recline+')');
    for(const b of belts)b.style.opacity=s.harness?'1':'.55';
    if(roof)roof.style.opacity=s.rsRoofOff?'0':'1';
    if(wing&&key==='aurora')wing.setAttribute('transform','rotate('+(-10*s.aeroDeploy)+' 1031 158)');
    if(wing&&key==='tuatara')wing.setAttribute('transform','rotate('+(-13*(s.aeroDeploy||0))+' 1036 132)');
    if(key==='aurora'||key==='tuatara')body.style.transform='translateY('+(-9*s.rideHeight)+'px)';
    if(key==='agera')body.style.transform=s.rideHeight===1?'rotate(.8deg) translateY(-12px)':'none';
  }
  function drawOverview(){
    const w=canvas.clientWidth;
    if(!w)return;
    const h=w*850/1380,r=Math.min(3,Math.max(2,devicePixelRatio));
    if(canvas.width!==Math.round(w*r)){
      canvas.width=Math.round(w*r);
      canvas.height=Math.round(h*r);
    }
    const ctx=canvas.getContext('2d');
    ctx.setTransform(r,0,0,r,0,0);
    const sky=ctx.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#93a7ad');sky.addColorStop(.22,'#d2d0c0');
    sky.addColorStop(.4,key==='slr300'?'#240f14':'#0e1218');
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    draw(ctx,w,h,s,app,true);
    app[key+'CabinLayout']=app[key+'ReviewLayout'];
    fitControls(cockpit,app[key+'CabinLayout'],perform);
  }
  app['draw'+key+'Review']=(ctx,w,h)=>{
    draw(ctx,w,h,s,app);
    app[key+'DriveLayout']=app[key+'ReviewLayout'];
  };
  const update=app.updateUi;
  app.updateUi=function(...args){
    update.apply(app,args);
    const label=(s.engineCoverOpen?'Lower ':'Raise ')+features.cover;
    if(coverBtn.textContent!==label)coverBtn.textContent=label;
    cover.style.opacity=s.engineCoverOpen?'0':'1';
    const view=document.body.classList;
    if(view.contains('view-engine')&&s.engineCoverOpen)for(const rotor of impellers){
      const delta=s.ignition?(.3+s.boostBar)*s.rpm*.13:0;
      rotor.setAttribute('transform','rotate('+((s.time*delta)%360)+')');
    }
    if(view.contains('view-exterior'))animateExterior();
    if(view.contains('view-cockpit'))drawOverview();
    if(view.contains('view-drive')&&app[key+'DriveLayout'])fitControls(drive,app[key+'DriveLayout'],perform);
    features.update?.(app);
  };
  app.reviewArtwork={key,version:'coachbuilt-interactive-v1',ready:true};
}
