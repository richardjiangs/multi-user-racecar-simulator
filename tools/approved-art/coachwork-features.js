function installBatchFour(app,key,draw,art,features) {
  const state=app.state;
  const controls={
    power:()=>app.setIgnition(!state.ignition),
    mode:()=>app.cycleMode(),
    up:()=>app.paddleUp(),
    down:()=>app.paddleDown(),
    drive:()=>app.setGear('G',1),
    reverse:()=>app.setGear('R'),
    neutral:()=>app.setGear('N'),
    belt:()=>app.latchHarness(),
    lights:()=>app.toggleLights(),
    driverDoor:()=>app.toggleDoor('driver'),
    passengerDoor:()=>app.toggleDoor('passenger'),
    heat:()=>app.setToggle('heat'),
    cool:()=>app.setToggle('cool'),
    radio:()=>app.setToggle('audioCabin'),
    esc:()=>app.toggleEsc(),
    aero:()=>app.toggleAero(),
    exhaust:()=>app.toggleExhaust(),
    lift:()=>app.toggleLift(),
    map:()=>{
      const modes=['line','dashboard','mirror','ar','off'];
      if(app.gps)app.gps.setMode(modes[(modes.indexOf(app.gps.mode)+1)%modes.length]);
    },
    horn:()=>{app.hornOn();setTimeout(()=>app.hornOff(),170);},
  };
  const extras=features.controls?.(app)||{};
  installReviewDrawing(app,key,art,draw,action=>{(extras[action]||controls[action])?.();});
  app.el.paintStatus.textContent=features.paint;
  app.el.cockpitStatus.textContent=features.cabin;
  const cover=app.el.engineBay.querySelector('#reviewEngineCover');
  const coverBtn=document.getElementById('coverBtn');
  coverBtn.addEventListener('click',()=>app.showToast(state.engineCoverOpen?'Raised '+features.cover+'.': 'Lowered '+features.cover+'.'));
  const start=document.getElementById('startBtn');
  start.addEventListener('click',()=>app.showToast(features.start+' ready. Press E for first gear, then W or ↑.',''));
  const style=document.createElement('style');
  style.textContent=`
    @media (min-width:1101px) { .topbar { padding-right:92px; } }
    #reviewCabin { background:#0b131b; }
    #reviewEngineCover { transition:opacity .22s ease; }
  `;
  document.head.append(style);
  const roof=app.el.exteriorArt.querySelector('[data-ex-body]');
  const doors=[...app.el.exteriorArt.querySelectorAll('[data-ex-door]')];
  const lamps=[...app.el.exteriorArt.querySelectorAll('[data-ex-lamp]')];
  const tails=[...app.el.exteriorArt.querySelectorAll('[data-ex-tail]')];
  const rims=[...app.el.exteriorArt.querySelectorAll('[data-review-wheel]')];
  const wing=app.el.exteriorArt.querySelector('[data-ex-wing]');
  const previous=app.updateUi;
  app.updateUi=function(...args){
    previous.apply(app,args);
    const coverLabel=state.engineCoverOpen?'Lower '+features.cover:'Raise '+features.cover;
    if(coverBtn.textContent!==coverLabel)coverBtn.textContent=coverLabel;
    if(cover)cover.style.opacity=state.engineCoverOpen?'0':'.68';
    if(!document.body.classList.contains('view-exterior'))return;
    for(const rim of rims)rim.setAttribute('transform','rotate('+(-state.wheelRotation||0)+')');
    if(roof)roof.setAttribute('transform',state.rideHeight===1?'rotate(.75 934 300)':'');
    for(const door of doors)door.setAttribute('opacity',state.doors[door.dataset.exDoor]?'.36':'1');
    for(const lamp of lamps)lamp.setAttribute('opacity',state.lights?'1':'.36');
    for(const lamp of tails)lamp.setAttribute('opacity',state.brake>.05?'1':'.55');
    if(wing)wing.style.filter=state.aeroAuto?'brightness(1.08)':'brightness(.87)';
  };
  app.reviewArtwork.version='source-drawn-engine-bay-v1';
}
