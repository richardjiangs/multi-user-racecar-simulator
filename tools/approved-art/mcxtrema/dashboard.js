const vehicleFeatures={
 paint:'Blu Xtrema • forged centre locks',cabin:'Monoposto • wheel display',cover:'rear bodywork',start:'Nettuno',
 intro:'Use the wheel rotaries for traction, qualifying trim and engine response. CAM enlarges the high rear view. Tap the wheel display to swap temperatures for lap data.',
 doorName:'Butterfly doors',hinge:'437px 210px',doorTransform:'matrix(.38,-.54,.64,.27,0,0)',window:'202 -6 834 343',farPivot:'427px 207px',farOpen:'matrix(.17,-.56,.62,.32,-7,0)',
 shortcuts:[['qual','Qualifying'],['tc','Traction'],['cam','Rear camera'],['page','Telemetry'],['driverDoor','Door'],['belt','Harness']],
 controls:a=>({pedalForward:()=>a.adjustSeat(5),pedalBack:()=>a.adjustSeat(-5),qual:a.toggleRaceAero,tc:a.cycleTc,cam:a.toggleRearCamera,mode:a.cycleMode,pit:a.togglePit,fan:()=>a.setToggle('coolingFans'),page:()=>{a.state.splitPage=!a.state.splitPage},launch:a.armLaunch})
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'mcxtrema',overview,100);
 const {P,C,R,G,T,metal,carbon,bolt,key,hit,wheel,dark,speed,gear}=q;
 const cyan='#68e5ff',gold='#fadd51',ivory='#f4f6f4',blue=G(-70,-52,96,57,['#205986','#5c95ce','#254b7a','#1e426e']);
 const bar=(d,size)=>{P(d,null,'#06090c',size+5);P(d,null,'#303b47',size);ctx.save();ctx.translate(-3,-4);P(d,null,'#788696',size*.19);ctx.restore()};
 P('M-1990-18H-482L-211-82Q-21-121 204-60L451-84 951-8H2200V441H-1990Z',carbon,'#080c12',8);
 P('M-492-9L-169-69 67-64 204-41 472-72 970 6 637 39 144 12-371 49Z',G(43,-91,52,50,['#333d47','#0c121c','#202e3a']),'#52606f',2);
 P('M-459 27L-206-32 34-36 211-21 468-49 942 17',null,blue,9);
 for(let i=0;i<17;i++)P('M'+(446+i*13)+' -54l19 10',null,dark,5);
 bar('M-434 279L-155 42 357 69 911 537',24);bar('M1115-453L755 113 514 304 488 624',20);
 P('M508 32L755 63 578 437 477 385Z',carbon,'#47515d',3);
 T('Maserati',630,11,26,ivory,'center','600');P('M574 20h117',null,metal,2);
 function trident(x,y,a){
  ctx.save();ctx.translate(x,y);ctx.scale(a,a);
  P('M0-28L-6-13H-2V6Q-12-2-11-13L-7-12-16-23-19-10-15-12Q-16-3-8 8H8Q16-3 15-12L19-10 16-23 7-12 11-13Q12-2 2 6V-13H6Z',ivory);
  R(-14,9,28,3,1,ivory);P('M-4 14H4L9 24H-9Z',ivory);ctx.restore()
 }
 trident(550,-1,.6);
 P('M267 220L398 237 445 155 434 262 373 510 251 514Z',carbon,'#354552',3);
 P('M-112 470L-94 95H94L120 470',G(-100,115,100,115,['#11171e','#3b454e','#0c1116']));
 for(let x of[-1,1]){
   ctx.save();ctx.scale(x,1);
   P('M130 95L235 83 242 119 144 163Z',carbon,'#242f3c',3);
   for(let j=0;j<5;j++)P('M157 '+(107+j*6)+'l64-17',null,'#070a10',3);
   bolt(231,100);ctx.restore()
 }
 for(let j=0;j<8;j++){
  const x=-145+j*41;
  R(x,-72,31,12,3,'#080d12','#384551');P('M'+(x+4)+' -66h22',null,'#212d3b',2)
 }
 // Instrument binnacle on the wheel. The shallow fixed pod stays legible at lock.
 P('M-147-11L-122-94-90-115H87L127-96 151-9Z',carbon,'#192634',5);
 R(-107,-96,214,74,8,'#080c0f','#43566b',2);
 T('NETTUNO',-94,-76,10,cyan,'left','700');T(s.raceAero?'QUALIFY':'ENDURANCE',95,-76,10,gold,'right','700');
 T(speed+' km/h',-91,-46,21,ivory,'left','700');T(Math.round(s.rpm)+' rpm',94,-47,16,ivory,'right');
 for(let i=0;i<32;i++)R(-94+i*6,-38,4,7,1,s.rpm>250*i?(i>27?'#ff4658':cyan):'#1f3747');
 for(const a of[-1,1]){
  const x=201*a;
  C(x,-9,37,carbon,metal,2);C(x,-9,28,dark,'#47515f',2);
  for(let i=0;i<12;i++){ctx.save();ctx.translate(x,-9);ctx.rotate(i*Math.PI/6);P('M0-3L-3-26 4-25Z','#455263');ctx.restore()}
  C(x,-9,7,metal)
 }
 if(overview){
  // The race seat is fixed. Pedal box travel is measured in millimetres.
  R(-99,204,196,90,6,carbon,metal,2);
  for(const x of [-90,85]){
   R(x,209,6,80,2,metal);
   for(let i=0;i<9;i++)R(x,211+i*9,5,2,1,dark)
  }
  const pedalY=244-s.frontRecline*.45;
  R(-90,pedalY-3,180,7,2,blue);
  for(const [x,push] of [[-65,s.brake],[23,s.throttle]]){
   const py=pedalY-21-push*7;
   R(x,py,39,48,5,metal,dark,3);
   for(let j=0;j<4;j++)for(let i=0;i<3;i++)C(x+9+10*i,py+9+j*10,3,dark)
  }
  R(-23,274,46,15,3,dark);T(s.frontRecline+' mm',0,285,10,cyan);
  hit('pedalBack',-94,210,80,80,'Pedals −');hit('pedalForward',14,210,80,80,'Pedals +');
  bar('M492-21L1045 763M1118-314L518 714',20);
  P('M302 201L473 92 466 628H211Z','#17212b','#54697b',3);
  R(487,358,289,156,23,carbon,metal,4);
  for(let i=0;i<10;i++)R(518+i*24,383,14,85,2,dark);
  T('M C X T R E M A   /   6 2',627,496,11);
  bar('M-402-300L-265 329-368 638',27);
  seat(ctx,q,0,299,'#1f3855','#4096cf','MC',s);T('MCXtrema',0,331,16,ivory,'center','bold');
  for(let a of[-1,1]){P('M'+(a*83)+' 355l'+(a*31)+' 146',null,blue,14);if(s.harness)R(a*25-11,450,22,32,2,metal)}
  P('M304 455C192 341 211 426 310 429S388 331 320 328',null,'#05080d',18);
  P('M328 329L387 274 468 223',null,dark,12);
  R(293,300,59,45,9,metal);C(322,322,17,dark);C(322,322,13,blue);bolt(322,322,6);
  for(let i=0;i<8;i++)R(334+i*7,309-i*5,5,10,1,'#555962');
  for(const side of [-1,1]){
    ctx.save();ctx.scale(side,1);
    P('M137 249L170 278 209 628H134L151 554Z',carbon,'#313e52',4);
    for(let i=0;i<5;i++){R(157+i*4,321+i*57,21,38,8,dark,metal);bolt(171+i*4,331+i*57)}
    ctx.restore()
  }
  for(let i=0;i<12;i++)bolt(292+11*i,515);
  R(304,398,91,214,12,carbon,blue,3);key('lift',314,411,70,45,'LIFT',s.rideHeight===1);key('passengerDoor',314,479,70,45,'RIGHT',s.doors.passenger)
 // Shoulder supports and the six attachment points of the single racing seat.
 for(const j of[-1,1]){
  ctx.save();ctx.scale(j,1);
  const pad=G(23,354,118,378,['#0b1422','#2a6095','#4776a9','#142d4d','#0a1528']);
  P('M43 305L91 307Q119 319 101 365L70 393 53 357Z',carbon,metal,3);
  P('M46 313Q121 298 96 362L71 378 53 352Z',pad,'#101c26',3);
  P('M76 397Q128 359 139 454L129 576 85 612 65 560 86 491 58 460Z',pad,dark,5);
  q.stitch('M83 398Q135 384 118 545L88 586','#89d6ff',2);
  R(23,357,28,19,8,dark,metal,3);
  R(79,525,32,36,10,dark,metal,2);
  for(let i=0;i<5;i++)R(10,408+i*22,52,20,6,pad,'#1f3149');
  const strap=s.harness?'M35 368L14 546 97 546M15 542L29 625':'M35 368L76 475 95 534M95 549L69 587';
  P(strap,null,'#0b0d0e',22);P(strap,null,'#f3cd32',16);q.stitch(strap,'#9c5923',1.8);
  ctx.restore();
  const x=j*(s.harness?25:62);R(x-10,415,20,58,3,dark,metal);ctx.save();ctx.translate(x,444);ctx.rotate(-Math.PI/2);T('Sabelt',0,5,13,gold,'center','700');ctx.restore();
 }
 if(s.harness){C(0,544,21,metal,dark,3);C(0,544,14,'#292d32');R(-14,541,28,7,2,'#e04d33')}
 P('M-401 33L-268 53-174 209-192 603-420 650Z',s.doors.driver?'#99afbd':carbon,metal,3);
 if(!s.doors.driver){
  P('M-383 105L-302 117-233 274-252 533-356 568Z',G(-404,0,-201,20,['#0b1218','#243349','#10181f']),dark,4);
  P('M-365 156L-278 258-263 391-334 448',null,blue,21);
  R(-353,177,65,30,11,metal);R(-346,182,51,21,8,dark);
  P('M-323 184Q-370 282-305 340Q-266 265-323 184Z',null,'#d84536',12);T('PULL',-317,282,14,ivory,'center','700');
  R(-354,465,83,37,5,carbon,metal,2);T('CORSE',-312,489,12);
 }
 bar('M-481 615L-141 247M-473 221L-176 614',15);
 hit('driverDoor',-370,149,112,182,'Door release');
 // Pressurised extinguisher, cable run and recessed service panel.
 P('M500 171Q574 299 760 257L845 296',null,dark,22);
 for(let j=0;j<13;j++)R(564+j*16,251-19*Math.cos(j*.4),7,19,2,'#525e66');
 R(483,540,289,66,31,G(0,539,0,608,['#41100c','#e66352','#a42413','#390e0a']),dark,4);
 for(const x of [520,707])R(x,538,17,70,3,metal,dark,2);
 R(564,550,106,40,2,ivory);T('FIRE SYSTEM',617,568,11,dark,'center','800');T('CORSE',616,582,10,dark);
 R(758,558,37,21,5,metal);C(799,560,16,ivory,dark,3);P('M799 560l-6-9',null,'#b22c16',2);
 P('M782 574Q863 596 859 523L887 288',null,'#973320',6);
 R(822,255,91,65,8,carbon,metal,3);
 for(let j=0;j<2;j++){C(849+36*j,283,15,metal,dark,3);C(849+36*j,283,9,j?'#d45b41':'#2b6195')}
 T('C O R S E',867,312,9,ivory);bolt(831,263);bolt(904,263);
 for(const x of [502,760])for(const y of[373,496])bolt(x,y,5);
 for(let i=0;i<10;i++)R(519+i*24,390,12,72,2,metal);

 }
 P('M272-46L470-68 455 181 411 285 253 254Z',blue,metal,3);
 P('M281-36L461-58 441 177 402 270 264 241Z',carbon,'#10121a',3);
 for(const [x,y] of [[290,-25],[444,-39],[281,229],[409,209]])bolt(x,y,4);
 for(let i=0;i<3;i++){
  const x=300+i*49;R(x,115,31,6,1,dark);for(let j=0;j<5;j++)R(x+2+j*6,116,3,4,0,gear===[1,'N','R'][i]?gold:'#5b6471')
 }
 P('M303 222H395L391 240H300Z',dark,metal);T('M A S E R A T I',349,234,9,ivory);
 T('M C X t r e m a',366,-13,15,ivory,'center','700');
 function cap(id,x,y,r,label,on,color){
  C(x,y,r+5,metal,dark,2);C(x,y,r,on?color:'#212836',color,2);C(x,y,r-5,null,'#ffffff4f');
  T(label,x,y+3,9,on?dark:ivory,'center','700');hit(id,x-r-3,y-r-3,2*r+6,2*r+6,label)
 }
 cap('power',324,34,24,'START',s.ignition,'#ff5d56');cap('cam',405,34,24,'CAM',s.rearCamera,cyan);
 for(const [i,id,text,on]of [[0,'drive','1',gear===1],[1,'neutral','N',gear==='N'],[2,'reverse','R',gear==='R']])key(id,293+49*i,78,43,33,text,on,false,gold);
 key('cool',291,128,60,31,'A/C',s.cool);key('fan',365,128,60,31,'FAN',s.coolingFans);
 key('driverDoor',286,179,62,32,'DOOR',s.doors.driver);key('belt',357,179,58,32,'BELT',s.harness);
 wheel(()=>{
  const shell='M-132-63L-85-87H85L132-63 147 25 92 85H-92L-147 25Z';
  for(const a of[-1,1]){
   ctx.save();ctx.scale(a,1);
   P('M68-28L125-94 151-89 157-23 86 8Z',metal,dark,3);
   P('M98-61Q146-148 153-9Q151 108 108 66L82 39 106 19 107-11Z',dark,blue,14);ctx.restore()
  }
  P(shell,carbon,metal,3);
  for(const side of[-1,1]){
   ctx.save();ctx.scale(side,1);
   P('M76-75L108-64 106-31 86-62 72-65Z',metal);
   P('M99 29L125 24 105 53 85 79H73Z',dark,metal,1.5);
   for(const [x,y]of[[77,-62],[111,-27],[101,38],[23,61],[74,19],[40,-76]])bolt(x,y,2.6);
   ctx.restore()
  }
  for(const a of[-1,1]){
   ctx.save();ctx.scale(a,1);P('M117-56Q156-57 148-26Q141-3 150 22Q159 60 123 59L106 35Q124 9 108-21Z',blue,'#081921',4);
   for(let j=0;j<5;j++)P('M124 '+(-28+j*14)+'l16-5',null,'#9ecbef',1);
   ctx.restore()
  }
  R(-72,-70,144,98,7,'#080d13','#657486',2);
  for(let i=0;i<15;i++)C(-63+9*i,-78,3.4,s.rpm>3100+i*318?(i>10?'#fc5153':i>6?gold:'#49f9a4'):'#39505e');
  R(-64,-63,128,84,3,'#102233');P('M-62-18h40M22-18h40M-62-4H62',null,'#7096b4',1);
  for(let i=0;i<10;i++){R(-62+i*4,-14,3,6,0,i<10*s.throttle?'#2dff94':'#315567');R(23+i*4,-14,3,6,0,i<10*s.brake?'#ff5741':'#315567')}R(-21,-60,42,52,2,'#e8f6ff');T(gear,0,-18,46,dark,'center','800');
  T(speed,-43,-37,19,ivory,'center','bold');T('km/h',-43,-24,8,cyan);T(Math.round(s.rpm),43,-38,14,ivory);T('RPM',43,-24,8,cyan);
  T(s.splitPage?app.fmtLap(s.lap.curMs):'OIL '+Math.round(s.oilTempC)+'°   '+s.boostBar.toFixed(2)+' bar',0,11,11,cyan);
  hit('page',-67,-68,134,95,'Telemetry page',true);
  for(const [a,id,label,on,color] of [[-1,'pit','PIT',s.pitLimiter,gold],[1,'launch','LC',s.launchArmed,'#ff584a']]){
   key(a<0?'down':'up',a*93-16,-61,32,23,a<0?'−':'+',false,true);
   C(a*93,-17,14,on?color:dark,color,3);T(label,a*93,-14,9,on?dark:ivory);hit(id,a*93-14,-31,28,28,label,true);
   key(a<0?'lights':'esc',a*93-16,5,33,24,a<0?'LAMP':'ESC',a<0?s.lights:s.esc,true)
  }
  for(const [x,id,txt,val,num,col]of [[-65,'tc','TC',s.tcLevel,s.tcLevel,gold],[0,'qual','AERO',s.raceAero?'Q':'E',s.raceAero?9:3,cyan],[65,'mode','MODE',s.driveMode.slice(0,3).toUpperCase(),s.driveMode==='race'?9:3,'#ff6662']]){
   for(let i=1;i<=12;i++){const a=i*.45-3;C(x+22*Math.sin(a),54-22*Math.cos(a),1.6,i===num?ivory:col)}
   lathe(ctx,q,x,54,18,String(val),true,col);T(txt,x,81,8,ivory);hit(id,x-23,31,46,52,txt,true)
  }
 });
 q.finish(-115)
}
