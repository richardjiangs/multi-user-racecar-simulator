const vehicleFeatures={
  doorName:'Butterfly doors',hinge:'394px 172px',doorTransform:'translate(15px,0) rotate(-47deg) scale(.60,.80)',
  intro:'Tap the centre display for drive power, suspension and temperatures. Tap X on the wheel or press Z to change specification and REGEN to adjust lift-off braking.',
  paint:'Track orange · exposed carbon aero blades · high-mounted rear wing',
  cabin:'Twin shoulder displays · portrait control screen · e⁴ power and DiSus-X chassis readouts',cover:'service panel',start:'High-voltage drive',
  shortcuts:[['xtreme','Xtreme configuration'],['regen','One-pedal regeneration'],['lift','DiSus-X lift'],['energy','Energy display'],['drive','Drive'],['driverDoor','Butterfly door']],
  controls:app=>{
    document.querySelector('.key-card h1').textContent='U9 Xtreme';
    document.querySelector('.panel-exterior h2').textContent='Exterior · butterfly doors';
    document.querySelector('.panel-engine h2').textContent='e⁴ drive units';
    const description=document.querySelector('#engineStatus');
    description.textContent='Four motors, two per axle. Lift the service panel to see the Blade battery and its high-voltage connections.';
    return {xtreme:()=>app.toggleTrackPack(),regen:()=>app.setToggle('antiLag'),energy:()=>{app.state.u9Page=((app.state.u9Page||0)+1)%3;},
    lift:()=>{
      if(app.state.trackPack&&app.state.rideHeight===1){
        app.state.rideHeight=-1;
        app.showToast('DiSus-X returned to track height.');
      }else app.toggleLift();
    },
    voice:()=>app.toggleExhaust(),
    launch:()=>app.armLaunch(),
    lightStrip:()=>app.setToggle('ambient'),
    setting:()=>app.cycleMode(),
    chassis:()=>{app.state.u9Page=1;},thermals:()=>{app.state.u9Page=2;},driveData:()=>{app.state.u9Page=0;},
    passenger:()=>{app.state.u9Pass=!app.state.u9Pass;},fans:()=>app.setToggle('coolingFans')};
  },
  update:app=>{
    const s=app.state,body=document.body;
    if(body.classList.contains('view-exterior')){
      const wing=app.el.exteriorArt.querySelector('[data-ex-wing]');
      wing.setAttribute('transform','rotate('+(-10*s.aeroDeploy)+' 1025 102)');
    }
    if(body.classList.contains('view-engine')){
      const layout=app.el.engineBay.querySelector('[data-bus]');
      const recovering=s.ignition&&s.gearMode==='G'&&s.speedMps>.6&&s.throttle<.02;
      layout.setAttribute('stroke-dashoffset',(s.time*48*(recovering?-1:1))%28);
      layout.setAttribute('opacity',s.ignition&&(recovering||s.throttle>.02)?'.95':'.15');
      layout.setAttribute('stroke',recovering?'#85eddb':'#ffe0a4');
      app.el.engineBay.querySelector('[data-pack-value]').textContent=(s.trackPack?'1,200 V':'800 V')+'   ·   '+Math.round(s.waterTempC)+' °C';
    }
  },
};
function drawCockpit(ctx,w,h,s,app,overview=false){
  const {P,R,T,C,G,carbon,bolt,wheel,hit,stitch,finish}=cabinDrawing(ctx,w,h,s,app,'u9',overview,110);
  const suede=G(0,-130,0,250,['#646773','#302f3c','#41404d','#27242d','#18191f']);
  const lilac=G(-200,0,600,35,['#885c68','#685569','#413e51','#6f6279']);
  const titanium=G(-130,-60,166,153,['#b4b9c4','#5c6471','#bcbac5','#4f515c']);
  const mint='#6bded6',amber='#ffab69',white='#eaf3f3';
  P('M-1300-49Q-633-148-267-78L-154-93 78-90 203-52Q358-38 488-84Q685-133 1180-64V555H-1300Z',suede,'#727681',1.6);
  P('M-799-39Q-369-91-227-45L-161-29-224-9Q-439-56-771 12Z',lilac,'#79697a',1);
  P('M-236-39Q-74-59 148-44L277 25 309 152 242 149 154 14-185-2Z',carbon,'#575865',2);
  P('M420 152l53-101 64-66q161-77 548-48l-29 61Q800-30 591 48l-91 94Z',carbon,'#666a72',2);
  P('M453 187l59-105 81-61q196-62 470-37L990 88Q718 91 560 177Z',lilac,'#615b6b',1.7);
  stitch('M467 173l55-85 79-54q195-64 419-37','#bd9dad');
  P('M-719 8Q-341-48-236-7L-182 12 144 9 241 143M507 119l53-63q167-77 457-67',null,'#a58bbd',2.3);
  if(overview){
    R(-500,382,1600,255,1,'#11131b');
    P('M-615-287H1166V-41L932-49 751-174 507-197 202-201-213-183-363-64-573-41Z',suede,'#6b6971',4);
    P('M-436-85l138-104 102-13-172 130Z M778-178l113 17 134 96-62 8Z',carbon,'#798085',2);
    P('M185-241h245l-21 54-183 5Z','#0a1117','#626774',2);
    R(234,-202,155,12,5,'#535e64');
    P('M-480 30l236 36 84 111-77 204-143 185-160 8Z M505 203l382-138 169 40-79 432-289 18Z','#13171f','#3e3c49',3);
    P('M-348 183Q-230 200-173 347L-222 388-388 279Z M803 254L969 156 979 239 871 353Z',lilac,'#625664',2);
  }
  // Edge vents and the illuminated DiSus control strip follow the door rails.
  for(const [x,y] of [[-314,-36],[478,-27],[874,-29]]){
    ctx.save();ctx.translate(x,y);
    P('M-51 3l65-18 37 3-12 12-80 13Z','#0e1118',titanium,1.4);
    for(let j=0;j<4;j++)P('M-40 '+(3+j*2.1)+'l74-15',null,'#535762',.9);
    P('M-6-6l9-3 4 9-10 2Z',titanium);ctx.restore();
  }
  P('M-537 27l184 10 98 24 50 41 13 42-97-38-163-36Z',carbon,'#6e6572',1.8);
  P('M-256 77l53 14 15 20-56-15Z',titanium,'#131620',1.4);
  hit('driverDoor',-259,74,75,40,'Open driver butterfly door');
  P('M493 155l299-61 24-27',null,s.ambient?'#bda8f8':'#796c82',3.1);
  P('M466 151l76-19 9-15-66 14Z',titanium);
  hit('passengerDoor',459,115,96,37,'Open passenger butterfly door');
  // Independent driver's instrument display with a central speed and a bidirectional power strip.
  P('M-164-110l276-1 25 13-1 82-299 4-11-22Z','#0a1019',titanium,1.8);
  R(-160,-103,286,80,6,G(-167,-122,88,-10,['#242636','#101723','#172530']),'#3a4655',1);
  const speed=Math.round(Math.abs(s.speedMps)*3.6),gear=s.gearMode==='G'?'D':s.gearMode;
  const kw=Math.round(Math.max(0,s.torqueNm*s.rpm*Math.PI/30000)),coast=s.ignition&&s.gearMode==='G'&&s.throttle<.02&&speed>2;
  T(gear,-127,-47,28,mint);T(speed,-21,-46,39,white,'center','600');T('km/h',26,-49,8,'#a5b9c5');
  T(s.trackPack?'U9 X T R E M E':'Y A N G W A N G',-21,-88,7,'#cfcbd7');T(s.ignition?'READY':'OFF',91,-86,7,s.ignition?mint:'#a6999e');
  T(coast?'REGEN':kw+' kW',86,-56,10,coast?mint:amber);R(-141,-37,249,4,1,'#33424c');
  R(coast?-49:-27,-37,coast?22:Math.max(1,132*Math.min(1,kw/(app.SPEC.peakPowerW/1000))),4,1,coast?mint:amber);
  for(let j=0;j<11;j++)P('M'+(-141+j*24.8)+' -41v3',null,'#708391',.9);
  T(s.esc?'ESC':'ESC OFF',-136,-86,7,s.esc?'#b5c3ca':amber);
  T(s.launchArmed?'LAUNCH':s.driveMode==='race'?'TRACK':s.driveMode==='wet'?'CHILL':'SPORT',-78,-83,6.6,amber);
  T(Math.round(s.rpm).toLocaleString('en-US')+' rpm',79,-44,7,'#bcd6dc');
  hit('energy',-159,-105,284,81,'Cycle drive telemetry');
  // Slim passenger screen is set into its own shoulder; touch changes between load and temperatures.
  P('M565-72q89-21 225-11l-10 73q-111-6-222 18Z','#080f19',titanium,1.5);
  T(s.u9Pass?'THERMAL SYSTEM':'DRIVE POWER',666,-57,8,'#bbbacd');T(s.u9Pass?Math.round(s.waterTempC)+' °C':kw+' kW',659,-29,19,s.u9Pass?mint:white);
  T(s.u9Pass?'BATTERY':'TRACTION',746,-54,6.5,'#a3bbc6');
  T(s.u9Pass?(Math.round(s.egtC)+'° INV'):(s.trackPack?'1,200 V':'800 V'),747,-37,9,mint);
  for(let i=0;i<23;i++)R(583+i*7,-23-i*.25,4,3,1,i/23<Math.max(.02,s.u9Pass?s.waterTempC/90:s.throttle)?amber:'#465161');
  hit('passenger',560,-79,224,77,'Passenger display');
  // Portrait console, floating over twin structural rails.
  P('M223-46Q235-82 264-98l22 6-23 181 39 169-50-17-53-111Z',titanium,'#30333e',2);
  P('M389-104l36 13 31 112-19 181-53 60 31-172Z',titanium,'#3b3946',2);
  P('M256-121q76-11 141-4l20 185-17 49-152-4-11-45Z','#10151d','#899099',2.1);
  R(251,-115,149,205,8,G(255,-115,410,102,['#25313c','#171d2c','#293341']),'#44495b',1);
  const page=s.u9Page||0;
  T(['e⁴   ENERGY','DiSus-X','THERMAL'][page],267,-93,11,white,'left','700');
  T(s.trackPack?'X':'U9',386,-94,9,amber,'right');
  if(page===0){
    T(kw+' kW',325,-62,21,mint);T('TRACTION POWER',325,-48,6.5,'#a5bdc6');
    const level=Math.max(0,Math.min(1,kw/(app.SPEC.peakPowerW/1000)));
    for(let n=0;n<24;n++)R(268+n*4.8,-39,3.4,7+n*.5,1,n/24<level?amber:'#3c4654');
    T(coast?'RECOVERING ENERGY':s.throttle>.02?'SUPPLYING MOTORS':'STANDBY',325,-11,7,'#adcfcd');
  }else if(page===1){
    P('M314-81q12-6 23 0l6 50-5 13h-26l-5-13Z',carbon,'#b2bbc7',1.3);
    for(const [x,y]of [[299,-70],[346,-70],[299,-38],[346,-38]])R(x,y,7,15,2,mint);
    T(s.rideHeight===1?'RAISED':s.rideHeight<0?'TRACK HEIGHT':'ROAD HEIGHT',326,-4,7,white);
  }else{
    for(const[i,[n,v]]of [['PACK',s.waterTempC],['INVERTER',s.egtC],['BRAKES',s.brakeTempC]].entries()){
      T(n,265,-68+i*23,7,'#aac4cb','left');T(Math.round(v)+' °C',385,-68+i*23,12,white,'right');
      P('M265 '+(-64+i*23)+'h119',null,'#455562',.7);
    }
  }
  for(const[i,[name,value,k]] of [['XTREME',s.trackPack?'ON':'OFF','xtreme'],['REGEN',s.antiLag?'HIGH':'NORMAL','regen'],['CHASSIS',s.rideHeight===1?'LIFT':'HEIGHT','lift'],['COOLING',s.coolingFans?'AUTO':'OFF','fans']].entries()){
    const x=258+(i%2)*70,y=10+Math.floor(i/2)*26;
    R(x,y,66,24,3,'#233642','#536672',.7);T(name,x+5,y+9,6.1,'#9fb0bf','left');T(value,x+5,y+20,8.5,white,'left');hit(k,x,y,66,24,name);
  }
  for(const[i,[text,key]]of [['e⁴','driveData'],['DiSus','chassis'],['TEMP','thermals']].entries()){
    T(text,277+i*48,80,7,i===page?mint:'#a7abbc');hit(key,255+i*48,64,46,25,text);
  }
  P('M244 133q68 11 146-4l31 278-158 29-45-197Z',carbon,'#797980',1.8);
  P('M247 126q62 10 145-4l-3 10q-78 15-143 3Z',titanium,'#12151c',1.5);
  R(246,143,144,42,7,'#131c26','#8f9195',1);
  for(const[i,[k,n]]of [['reverse','R'],['neutral','N'],['drive','D']].entries()){R(254+i*39,150,31,27,5,'#21232e',titanium,.9);T(n,269+i*39,169,12,n===gear?mint:white);hit(k,251+i*39,147,38,35,'Select '+n);}
  R(271,211,90,37,13,titanium);R(275,215,82,29,10,'#222731');T('START / STOP',316,234,7.8,white);hit('power',267,207,98,46,'Power');
  for(const [i,[key,label,on]] of [['voice','VOICE',s.exhaustValve],['lightStrip','LIGHT',s.ambient],['launch','LAUNCH',s.launchArmed]].entries()){
    const x=264+i*38;R(x-16,186,33,19,4,on?'#455558':'#212830',titanium,.9);
    T(label,x,198,6.3,on?mint:white);hit(key,x-16,186,33,19,label);
  }
  if(overview){
    P('M242 265l148-2 60 338-232 5Z',suede,'#7b7580',2);
    P('M264 279l104-2 27 271-143 8Z',lilac,'#a68fa0',1.3);
    stitch('M275 291l82-1 27 240-121 10Z','#b89d9e',1.6);
    R(289,297,54,10,4,titanium);
    P('M285 302l22-5 45 2-9 5Z',carbon,'#5c5964',1.5);
    for(let j=0;j<8;j++)stitch('M278 '+(340+j*24)+'l51 13 43-18','#8a818f',1.25);
    for(const side of[-1,1]){
      const x=side<0?-305:910;
      for(let j=0;j<14;j++)P('M'+(x+j*5)+' 286l11 29',null,'#282733',2.7);
      P('M'+(x-8)+' 213l78 19 9 13-85-19Z',carbon,titanium,2);
      P('M'+(x-5)+' 222l76 18',null,s.ambient?'#c3b4f9':'#7d7580',2);
    }
    for(const x of[-3,703]){
      P(`M${x-162} 204l42-38 231-9 48 67 24 368h-361Z`,'#12141d','#363a43',2.2);
    }
  }
  if(overview)for(const x of[-3,703]){
    P(`M${x-109} 529l-8-124 35-92 15-63q65-63 134 0l13 63 37 92-10 124q-108 46-216 0Z`,carbon,'#787483',2.2);
    P(`M${x-88} 511l10-111 36-78-6-49q46-40 95 0l-8 49 39 78 12 111q-87 50-178 0Z`,suede,'#99838a',1.6);
    for(let i=0;i<9;i++)P(`M${x-40} ${346+i*16}l41 10 40-11`,null,'#80737f',1);
    for(const dir of [-1,1]){
      P(`M${x+dir*27} 291l${dir*27} 4 ${dir*5} 16 ${dir*-32}-2Z`,'#111821','#8d8897',1.1);
      P(`M${x+dir*80} 365l${dir*25} 39-2 91-19 34`,null,'#695566',12);
      if(s.harness&&x<0)P(`M${x+dir*34} 302L${x+dir*7} 459`,null,'#bd6339',16);
    }
    if(s.harness&&x<0)C(x,461,16,titanium,'#b86e44',3);
    hit('belt',x-77,334,154,199,'Seat harness');
    for(const t of[-1,1]){P(`M${x+t*84} 342l${-t*22} 37 ${-t*13} 92`,null,'#ab6b54',3);}
  }
  wheel(()=>{const rim='M-86-94Q-60-120-27-120L38-120Q72-118 92-91L122-61Q145-37 141-3L134 57Q127 95 89 113L61 125H-63L-98 111Q-132 95-137 54L-143-4Q-144-35-123-62Z';
    P(rim,null,'#131820',29);P(rim,null,suede,23);stitch(rim,'#b1a2aa');
    P('M-64-111Q-39-124 37-120L67-113',null,carbon,16);P('M-49 126H51',null,carbon,17);
    P('M-134-24L-63-15-35-37H39L65-14 137-25 130 21 62 39 32 106-31 106-60 37-133 21Z',titanium,'#292932',2);
    P('M-61-36Q-3-61 62-32l6 39-26 36-43 13-43-16-25-34Z',suede,'#777884',1.3);
    P('M-14-8l14-17 12 8-7 8 10 3-13 16-10-6 6-8Z','#d8c9b1','#716056',1);T('AIRBAG',0,35,6,'#ababb3');
    for(const [x,k,title] of [[-96,'energy','VIEW'],[96,'passenger','DATA']]){
      R(x-20,-13,40,24,7,'#252833','#9796a3',1);R(x-9,-10,18,10,3,titanium);for(let i=0;i<5;i++)P('M'+(x-6+i*3)+' -9v7',null,'#454854',.8);
      T(title,x,8,5.3);hit(k,x-23,-18,46,32,title,true);
    }
    for(const [x,k,title]of [[-72,'regen','REGEN'],[72,'xtreme','X']]){C(x,40,16,'#383138',amber,1.6);T(title,x,43,7,white);hit(k,x-17,23,34,34,title+' switch',true);}
    P('M-25 70h55l21-31-15 57-29 16-30-10Z',carbon,'#777b85',1);
    R(-28,77,56,19,6,'#172332',titanium,1);
    T('MODE',0,90,7.2,white);hit('setting',-30,73,60,28,'Drive mode',true);
    for(const side of [-1,1]){
      P('M'+(side*140)+' -43l'+(side*3)+' 58',null,'#b89783',2);
      for(let j=0;j<8;j++)bolt(side*127,-44+j*10,1.1);
    }
    hit('horn',-42,-35,84,76,'Horn',true);
  });finish(-126);
}
