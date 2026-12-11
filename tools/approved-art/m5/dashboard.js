const vehicleFeatures={
  paint:'Isle of Man Green · carbon roof · staggered M forged wheels',
  cabin:'BMW Curved Display · flat-bottom M rim · red M1 and M2 switches · M multifunction seats',
  start:'M Hybrid V8',cover:'bonnet',
  controls:app=>{
    const s=app.state, levels=['wet','sport','race'];
    const mapStyle=document.createElement('style');
    mapStyle.textContent='@media(min-width:760px){#gpsUnit[data-mode=dashboard]{left:auto!important;right:8px;width:min(22vw,322px)!important}}';
    document.head.append(mapStyle);
    const storageKey='mucs.bmw-g90.m-drive.1';
    const defaultProfiles={
      m1:{engine:'sport',shift:'sport',chassis:'wet',dsc:true,sound:false},
      m2:{engine:'race',shift:'race',chassis:'race',dsc:true,sound:true},
    };
    let profiles={...defaultProfiles};
    try {
      const stored=JSON.parse(localStorage.getItem(storageKey));
      for(const slot of ['m1','m2']){
        const p=stored?.[slot];
        if(p&&[p.engine,p.shift,p.chassis].every(v=>levels.includes(v))&&
          typeof p.dsc==='boolean'&&typeof p.sound==='boolean')profiles[slot]=p;
      }
    }catch{}
    const current=()=>({engine:s.driveMode,shift:s.m5Shift||s.driveMode,
      chassis:s.m5Chassis||s.driveMode,dsc:s.esc,sound:s.exhaustValve});
    function recall(slot){
      const p=profiles[slot];
      app.setMode(p.engine);
      s.m5Shift=p.shift;s.m5Chassis=p.chassis;
      if(s.esc!==p.dsc)app.toggleEsc();
      if(s.exhaustValve!==p.sound)app.toggleExhaust();
      app.showToast(slot.toUpperCase()+' recalled · '+p.engine.toUpperCase()+' powertrain');
    }
    function save(slot){
      profiles[slot]=current();
      let saved=true;
      try{localStorage.setItem(storageKey,JSON.stringify(profiles));}catch{saved=false;}
      app.showToast(slot.toUpperCase()+' setup saved'+(saved?'':' for this drive'));
    }
    app.m5Matching=slot=>Object.entries(current()).every(([k,v])=>profiles[slot][k]===v);
    const advance=value=>levels[(levels.indexOf(value)+1)%3];
    return {
      m1:()=>recall('m1'),m2:()=>recall('m2'),save1:()=>save('m1'),save2:()=>save('m2'),
      engine:()=>{const p=current();app.setMode(advance(p.engine));s.m5Shift=p.shift;s.m5Chassis=p.chassis;
        if(s.esc!==p.dsc)app.toggleEsc();if(s.exhaustValve!==p.sound)app.toggleExhaust();},
      shiftProgram:()=>{s.m5Shift=advance(current().shift);},
      chassis:()=>{s.m5Chassis=advance(current().chassis);},
      hazards:()=>{s.hazards=!s.hazards;}, cruise:()=>app.toggleCruise(),
      cruiseSet:()=>{app.setCruiseSpeed(Math.max(30,Math.abs(s.speedMps)*3.6),true);if(!s.adaptiveCruise)app.toggleCruise();},
      memory:()=>{s.m5Display=3;}, setup:()=>{s.m5Display=0;}, media:()=>{s.m5Display=2;},
      iDrive:()=>{s.m5Display=((s.m5Display||0)+1)%3;},
    };
  },
};
function drawCockpit(ctx,w,h,s,app,overview=false){
  const {P,C,R,T,G,bolt,carbon}=reviewPaint(ctx,app,'g90');
  const scale=Math.min(w/1440,h/900)*(overview?.97:.92),ox=w*(overview?.31:.403),oy=overview?h*.28:h*.776;
  const wheelY=overview?91:114,angle=(s.steer||0)*.90,hot=[];
  const hit=(key,x,y,width,height,label,wheel=false)=>hot.push({key,x,y,w:width,h:height,label,wheel});
  ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);
  const tan=G(0,-100,0,500,['#9a5a4d','#6a322f','#482526','#7e433a','#382534']);
  const dash=G(0,-170,0,530,['#5c6971','#293540','#141d27','#202d39','#0d1922']);
  const silver=G(-211,-129,416,388,['#ccd6d9','#596e7b','#cbd2d5','#6d7a83','#314352']);
  const ice=G(-500,0,800,0,['#6e96d7','#729ddf','#bfa5df','#e49cbb','#b67c95']);
  const seam=d=>{ctx.save();ctx.setLineDash([2,3.4]);P(d,null,'#bd8779',.9);ctx.restore();};
  P('M-1120-76Q-510-132-197-90L180-100Q477-112 1170-71V640H-1120Z',dash,'#687785',1.25);
  P('M-825-17Q-484-51-270-24L886-32 1040 15 1012 67Q544 106 242 84L-689 91-831 62Z',carbon,'#526b78',1.3);
  P('M-842 47Q-486 15-265 52L940 44 1012 67V297H-855Z',tan,'#6e4f4e',1.5);
  P('M-844 49Q-584 18-263 56Q531 68 1008 49',null,'#171e2a',11);
  P('M-842 48Q-584 18-263 56Q531 68 1008 49',null,s.ambient?ice:'#4d6676',s.ambient?4:1.4);
  seam('M-840 65Q-548 40-267 72Q537 81 1004 63');
  // Curved dual-screen glass is on one formed alloy carrier. The screen sections retain distinct functions.
  const frame='M-230 12L-238-102Q-239-131-209-137Q145-155 525-116L551-107 545 15Q178 52-230 12Z';
  P(frame,'#060d14',silver,2.4);P('M-221 5L-230-104Q-230-121-205-126Q148-142 526-105L539-96 532 6Q175 38-221 5Z',G(-190,-126,480,94,['#203349','#091628','#122036']),'#354d62',1.3);
  P('M-210-113Q169-125 528-90L522-79Q140-110-217-99Z','#c6d7d9',null);
  ctx.save();ctx.globalAlpha=.93;P('M-213-111Q180-129 529-91L525-79Q130-106-215-94Z','#1d3042');ctx.restore();
  P('M174-121L176 23',null,'#536c84',1.4);
  const speed=Math.round(Math.abs(s.speedMps)*3.6),rpm=s.rpm||0,gear=s.gearMode==='G'?s.curGear:s.gearMode;
  const mode=s.driveMode==='race'?'TRACK':s.driveMode==='wet'?'ROAD':'SPORT';
  const barrel=(points,fraction,col)=>{
    P(points,null,'#31465e',12);
    ctx.save();const path=new Path2D(points);
    ctx.strokeStyle=col;ctx.lineWidth=9;ctx.setLineDash([Math.max(1,125*fraction),200]);ctx.stroke(path);ctx.restore();
  };
  barrel('M-167-9L-182-28-178-65-147-94-99-94',Math.min(1,speed/300),'#54bbef');
  barrel('M135-9L149-30 145-66 116-94 68-94',Math.min(1,rpm/7200),'#e46c7c');
  for(let i=0;i<6;i++){
    T(i*60,-159+(i>2?(i-2)*12:0),-8-i*15,6.4,'#94b5cd','left');
    T(i*1.4|0,128-(i>2?(i-2)*12:0),-8-i*15,6.4,'#d0a9bc');
  }
  T(speed,-71,-39,36,'#edf8f6','center','700');T('km/h',-71,-23,7,'#94b8c8');
  T(gear,49,-35,30,'#e6f1f4','center','700');T(mode,49,-21,7,'#afd2e3');
  T('M HYBRID',-5,-89,8,'#adcfe8','center','700');T('◖',-195,-102,9,s.lights?'#8fddb7':'#5b6d7c');
  T('rpm '+Math.round(rpm),101,-8,7,'#b7c8cf');
  P('M-17-12h33',null,'#748d9b',.8);T((s.distanceM/1000||0).toFixed(1)+' km',0,4,6,'#a4c3d1');
  const page=s.m5Display||0;
  const tile=(x,y,width,height,title,value,action)=>{
    R(x,y,width,height,7,'#172a40','#536d83',.65);
    T(title,x+11,y+17,7,'#9ebbcf','left','700');T(value,x+11,y+36,13,'#e0edf1','left');
    hit(action,x,y,width,height,title);
  };
  T(['M SETUP','VEHICLE STATUS','MEDIA','STORE CURRENT M SETUP'][page],196,-88,8,'#d4e0ed','left','700');
  T(new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:false}),512,-87,7,'#c4d0e4','right');
  if(page===0){
    const names={wet:'Comfort',sport:'Sport',race:'Sport Plus'};
    const small=(x,y,title,value,k)=>{
      R(x,y,99,25,3,'#1b3049','#577188',.65);
      T(title,x+5,y+9,6.9,'#a2c0d7','left','700');T(value,x+5,y+21,10,'#e8f3fd','left');
      hit(k,x,y,99,25,title);
    };
    small(194,-77,'ENGINE',names[s.driveMode],'engine');
    small(305,-77,'DRIVELOGIC','D'+(['wet','sport','race'].indexOf(s.m5Shift||s.driveMode)+1),'shiftProgram');
    small(416,-77,'CHASSIS',names[s.m5Chassis||s.driveMode],'chassis');
    small(194,-49,'DSC',s.esc?'On':'Off','esc');
    small(305,-49,'M SOUND',s.exhaustValve?'Sport':'Quiet','exhaust');
    small(416,-49,'M MEMORY','Save setup ›','memory');
  }else if(page===1){
    tile(194,-74,101,52,'OIL',Math.round(s.oilTempC||22)+'°C','iDrive');
    tile(306,-74,101,52,'LOAD',Math.round(s.throttle*100)+'%','iDrive');
    tile(418,-74,101,52,'GPS','Display','map');
  }else if(page===3){
    tile(194,-74,101,52,'SAVE TO M1','M1','save1');
    tile(306,-74,101,52,'SAVE TO M2','M2','save2');
    tile(418,-74,101,52,'M SETUP','Return','setup');
  }else{
    tile(194,-74,101,52,'AUDIO',s.audioCabin?'PLAYING':'PAUSED','radio');
    tile(306,-74,101,52,'CLIMATE',s.cool?'A/C ON':'A/C OFF','cool');
    tile(418,-74,101,52,'GPS','Display','map');
  }
  P('M197-10l306 1',null,'#405a73',.9);
  for(const [i,text,key]of [[0,'SETUP','setup'],[1,'STATUS','iDrive'],[2,'MEDIA','media'],[3,'MAP','map']]){
    T(text,227+i*81,5,6.7,'#b8cde1');hit(key,195+i*81,-14,73,27,text);
  }
  // Recessed interaction bar and slim vent slots run through the dash, below the glass.
  function vent(x,y,width){
    P(`M${x} ${y}l${width} 0-6 29h-${width-12}Z`,'#05121e','#697e8b',1.3);
    for(let i=1;i<=4;i++)P(`M${x+7} ${y+5*i}h${width-14}`,null,'#445762',1.2);
    for(let i=1;i<width/25;i++)P(`M${x+i*25} ${y+4}v18`,null,'#263b48',1.2);
    R(x+width*.5-9,y+11,18,6,2,silver);
  }
  vent(-424,8,135);vent(219,36,149);vent(384,36,148);
  R(361,63,29,19,3,'#331b28','#827487',.6);T('△',375,77,12,s.hazards&&s.blinkOn?'#fff':'#ef818a');hit('hazards',359,60,34,24,'Hazard lights');
  P('M552 119Q734 139 892 95L883 200Q727 244 566 206Z',tan,'#603e40',1);
  P('M626 151q61 6 104-4',null,silver,4);
  // The short toggle selector and iDrive controller sit in the carbon tunnel.
  P('M277 110Q369 81 479 102L521 585H228Z',carbon,'#5e7990',1.7);
  P('M304 132Q388 105 457 120L469 330Q372 361 279 324Z',G(280,120,452,350,['#253944','#0a1923','#1e303a']),'#627884',1.1);
  R(333,173,84,53,14,'#172632',silver,1.6);
  P('M360 208l3-28 32-6 13 13-8 26Z',silver,'#2e4555',1);
  T('M',383,202,9,'#142e3a','center','800');
  for(const [i,g,k]of [[0,'R','reverse'],[1,'N','neutral'],[2,'D','drive']]){
    T(g,314,175+i*18,s.gearMode==='G'&&g==='D'?12:8,s.gearMode===g||s.gearMode==='G'&&g==='D'?'#f6d4a9':'#93b3c2');
    hit(k,302,162+i*18,25,17,'Select '+g);
  }
  R(425,153,23,51,5,'#0f202c','#779097',.8);T('N',437,174,9);hit('neutral',425,153,23,51,'Neutral');
  C(317,254,17,'#9f393c','#d9827d',1.6);T('START',317,253,5);T('STOP',317,260,5);
  hit('power',297,233,40,41,'Start stop');
  C(403,286,38,silver,'#0b1d2b',2);
  for(let i=0;i<52;i++){const a=i*Math.PI/26;P(`M${403+Math.cos(a)*33} ${286+Math.sin(a)*33}l${Math.cos(a)*4} ${Math.sin(a)*4}`,null,'#354957',.8);}
  C(403,286,30,'#1b2939','#8aa4b2',1.2);T('iDrive',403,290,8,'#cbd8dc');hit('iDrive',365,246,76,79,'Change display view');
  R(310,350,170,171,23,tan,'#736069',1.3);seam('M325 361h131l12 143H320Z');
  ctx.save();ctx.translate(0,wheelY);ctx.rotate(angle);
  for(const side of[-1,1]){
    ctx.save();ctx.scale(side,1);P('M109-69q18-10 23 1l4 104-18 12-6-18Z',carbon,silver,1.4);
    T(side===1?'+':'−',122,-53,12,'#e46c6e');ctx.restore();
  }
  hit('up',108,-76,29,124,'Shift up',true);hit('down',-138,-76,30,124,'Shift down',true);
  const rim='M-77-121Q0-161 77-121C158-74 163 42 94 122Q0 139-94 122C-163 42-158-74-77-121Z';
  P(rim,null,'#091522',29);P(rim,null,G(0,-140,0,137,['#6d7479','#26333d','#111e2c','#465563']),24);
  ctx.save();ctx.setLineDash([1,2.6]);P(rim,null,'#ba8c82',.85);ctx.restore();
  P('M0-149v22',null,'#e76761',7);
  P('M-136-37L-49-22H46L136-37 136 22 54 34 20 118H-21L-54 34-136 22Z',silver,'#1c303c',2);
  P('M-122-23L-54-14-56 18-123 8ZM122-23L54-14 56 18 123 8Z','#273b49','#79878e',.9);
  for(const[x,label,k]of[[-108,'SET','cruiseSet'],[-80,'I/O','cruise'],[80,'▶','iDrive'],[109,'+','radio']]){
    R(x-13,-9,26,15,4,'#152330','#66808f',.7);T(label,x,1,6.2);hit(k,x-15,-11,30,19,label,true);
  }
  for(const[x,label,k]of[[-85,'M1','m1'],[85,'M2','m2']]){
    P(`M${x-15}-46h28l8 11-12 9h-26Z`,app.m5Matching(k)?'#ed635b':'#982e38','#e28b82',.95);
    T(label,x,-33,8,'#fff2e5','center','700');hit(k,x-17,-47,36,22,label,true);
  }
  P('M-48-51Q0-68 48-51L61-17Q59 50 0 64Q-59 50-61-17Z',dash,'#768e96',1.3);seam('M-43-46Q0-60 43-46L54-15Q53 44 0 57Q-53 44-54-15Z');
  C(0,3,23,'#121f29',silver,1.3);C(0,3,16,'#e2f2f0');P('M0 3V-13a16 16 0 0 1 16 16ZM0 3V19a16 16 0 0 1-16-16Z','#5a9cd0');
  T('BMW',0,-15,5.8,'#e0e8e4');T('AIRBAG',0,43,5.5,'#a7b4b9');
  hit('horn',-46,-46,92,95,'Horn',true);T('M',0,110,13,'#d8e4e7','center','700');ctx.restore();
  if(overview){
    for(const x of[-16,762]){
      P(`M${x-76} 328Q${x-132} 291 ${x-101} 239Q${x} 189 ${x+101} 239Q${x+132} 291 ${x+76} 328L${x+121} 552Q${x} 598 ${x-121} 552Z`,dash,'#6e8793',1.5);
      P(`M${x-75} 252Q${x} 215 ${x+75} 252L${x+57} 429 ${x+83} 511Q${x} 552 ${x-83} 511L${x-57} 429Z`,tan,'#b08175',1.3);
      P(`M${x-52} 291l28-27h48l28 27-12 190-80 2Z`,'#763f3b','#91514a',.8);
      for(let y=317;y<481;y+=19)P(`M${x-43} ${y}q43 12 86 0`,null,'#512b32',.9);
      R(x-31,244,62,22,7,'#19242d','#a58a86',1);T('M5',x,259,10,'#e6d6cc','center','700');
      seam(`M${x-77} 246Q${x} 211 ${x+77} 246l-13 176 21 83`);
      P(`M${x-100} 513Q${x} 491 ${x+100} 513l15 37q-115 34-230 0Z`,tan,'#aa6961',1);
    }
  }
  ctx.restore();
  app.m5ReviewLayout={ox,oy,scale,angle,wheelY,hot,topY:oy-149*scale,overview};
}
