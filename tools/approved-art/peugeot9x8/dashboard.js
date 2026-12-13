const vehicleFeatures={
 paint:'No. 94 • Peugeot TotalEnergies',cabin:'9X8 • i-Cockpit',cover:'engine lid',start:'HYBRID4',
 intro:'Turn the HYB dial to cycle Stint, Attack and Charge. BB changes brake migration in two-point increments. Tap the instrument screen to inspect lap and temperature data.',
 doorName:'Open both canopy doors',hinge:'440px 200px',doorTransform:'matrix(.46,-.57,.7,.43,0,-2)',window:'216 -2 823 339',farPivot:'418px 202px',farOpen:'matrix(.15,-.62,.71,.31,0,0)',
 shortcuts:[['energy','Hybrid strategy'],['mig','Brake migration'],['pit','Pit limit'],['page','Display'],['driverDoor','Canopy'],['belt','Harness']],
 controls:a=>({pedalForward:()=>a.adjustSeat(5),pedalBack:()=>a.adjustSeat(-5),energy:a.toggleHybridAttack,mig:a.cycleBrakeMigration,mode:a.cycleMode,pit:a.togglePit,fan:()=>a.setToggle('coolingFans'),page:()=>{a.state.endurancePage=!a.state.endurancePage},launch:a.armLaunch,flash:()=>{if(a.state.lights)return;a.toggleLights();setTimeout(()=>{if(a.state.lights)a.toggleLights()},500)}})
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'peugeot9x8',overview,138);
 const {P,C,R,G,T,metal,carbon,bolt,key,hit,wheel,dark,speed,gear}=q;
 const lime='#d6f441',ice='#98e6ff',white='#f3f5ed',red='#ff5744',stint=['STINT','ATTACK','CHARGE'][s.energyMode];
 const charging=s.brake>.12,deploy=!charging&&Math.abs(s.speedMps)>52.8&&s.hybridEnergy>2&&s.energyMode!==2&&s.throttle>.01;
 const beam=G(-90,-34,0,162,['#454b4e','#20252b','#0d1116','#21292c']);
 P('M-2000-68L-313-61-144-40H122L362-71 864-65 2200-44V458H-2000Z',carbon,'#080a0e',6);
 P('M-640-69L-284-75-100-53 92-54 489-94 1112-49 1010 33 595 0 239 37 101 86H-140L-274 19-587 41Z',beam,'#15191d',4);
 P('M-668-41L-372-48-197-29-112 23H103L245-30 616-59 985-18',null,'#6f7880',5);
 P('M-487-36L-214-23-104 36H96L245-21 586-49',null,lime,2);
 for(let j=0;j<3;j++){
  P('M'+(566+24*j)+' -32l18 0-66 149 28-109Z',lime);
  P('M'+(-400+24*j)+' -19l18 1-53 123 23-95Z',lime)
 }
 P('M542 149L821-57 1040-37 698 254Z',carbon,'#464e56',3);
 T('P E U G E O T',660,9,14,white,'center','700');T('S P O R T',683,29,10,lime);
 // Cold-air ducts behind the instrument binnacle, clear of the windscreen.
 for(const a of[-1,1]){
  ctx.save();ctx.scale(a,1);
  P('M172-29Q218-69 256-58L273-55',null,'#0c0e12',18);
  for(let j=0;j<9;j++)P('M'+(200+j*8)+' '+(-59+Math.pow(j-5,2)*.36)+'l2 13',null,'#48515b',2);
  P('M111 247L146 181 202 191 241 300',null,'#070c11',19);
  P('M111 247L146 181 202 191 241 300',null,'#464c50',4);
  P('M24 265L-8 86 26 26H61L80 224Z',carbon,'#363e44',3);
  ctx.restore()
 }
 for(let j=0;j<22;j++)R(256+j*9,-64-j*.085,6,16,2,dark);
 for(let j=0;j<5;j++)bolt(-352+j*21,-14+j*1.1,3);
 for(const x of[-174,179]){
  C(x,-18,32,dark,'#808286',3);C(x,-18,26,carbon,'#07090b',3);
  for(let j=-2;j<3;j++)P('M'+(x-14)+' '+(-18+7*j)+'l28-4',null,metal,2);
 }
 // Fixed instrument panel, ahead of and above the compact wheel.
 P('M-153-98L-126-147H126L153-98 129 12 83 41H-83L-129 12Z',carbon,dark,5);
 R(-126,-126,252,137,8,'#080c0f','#707680',2);R(-112,-106,224,100,2,'#152228');
 for(let j=0;j<17;j++)C(-96+12*j,-116,4,s.rpm>4250+330*j?(j>13?red:j>9?lime:ice):'#313d43');
 for(const x of[-118,118])for(const y of[-117,2])bolt(x,y,3);
 R(-31,-104,62,66,2,s.pitLimiter?red:lime);T(gear,0,-48,64,dark,'center','900');
 T(s.endurancePage?'OIL °C':'km/h',-72,-89,10,ice);T(s.endurancePage?Math.round(s.oilTempC):speed,-72,-58,31,white,'center','bold');
 T(s.endurancePage?'WATER °C':'RPM',72,-89,10,ice);T(s.endurancePage?Math.round(s.waterTempC):Math.round(s.rpm),72,-58,23,white,'center','bold');
 R(-110,-37,220,16,1,'#25303a');
 T(s.endurancePage?app.fmtLap(s.lap.curMs):stint+'   /   BB '+s.brakeMigration+'%   /   SOC '+Math.round(s.hybridEnergy)+'%',0,-25,12,white,'center','bold');
 for(let j=0;j<31;j++)R(-107+j*7,-17,5.5,7,.5,j*100/31<s.hybridEnergy?(charging?ice:lime):'#515b61');
 T('P E U G E O T    S P O R T',0,26,10,white,'center','bold');hit('page',-125,-126,250,135,'Change instrument page');
 if(overview){
  P('M179 198L420 72 779 641H212Z',carbon,'#596461',4);
  P('M-385-235L-209 680H-430M898-242L764 99 986 710',null,'#111419',42);
  P('M-385-235L-209 680M898-242L764 99 986 710',null,'#6c7578',5);
  const offset=247-s.frontRecline*.34;
  R(-76,211,152,70,7,dark,metal,2);
  for(let i=0;i<9;i++)R(-6,217+i*6,12,2,1,i===Math.round((40-s.frontRecline)/10)?lime:'#515d63');
  for(const [side,load] of [[-1,s.brake],[1,s.throttle]]){
   const x=side*41,py=offset-load*8;
   R(x-9,218,18,57,3,carbon);R(x-17,py-19,34,39,4,metal,dark,2);
   for(let j=0;j<4;j++)R(x-13,py-15+j*8,26,5,1,dark);
   hit(side===1?'pedalForward':'pedalBack',x-32,214,64,64,side===1?'Pedals +':'Pedals −');
  }
    // Driver's removable head surround, webbing and upholstered energy-absorbing pads.
  const foam=G(-135,330,117,361,['#202520','#667245','#252a24','#0e1213','#393e34','#191e1d']);
  const yellow=G(0,322,37,481,['#f5ff63','#a9b429','#757c26']);
  P('M-139 461L-133 305-96 283-72 305H72L96 283 133 305 139 461 120 585 100 644H-100L-120 585Z',carbon,'#606862',4);
  R(-69,298,138,86,24,foam,dark,4);
  T('P E U G E O T',0,324,12,white,'center','bold');T('9X8',0,350,24,lime,'center','900');
  P('M-95 394L-51 379H51L95 394 76 547H-76Z',foam,dark,4);
  for(let j=0;j<6;j++){R(-59,399+j*21,118,17,5,'#262d25');P('M-48 '+(403+j*21)+'h96',null,'#505743',1)}
  for(const a of[-1,1]){
   ctx.save();ctx.scale(a,1);
   P('M72 296L121 304 133 343 110 387 76 371Z',yellow,dark,5);
   P('M85 315H113L118 335 102 362H83Z',foam,dark,2);
   P('M119 384Q173 404 135 505L122 611 89 631 68 564 83 486 76 427Z',foam,dark,3);
   P('M123 390L140 429 107 506 110 452 88 416Z',yellow);
   for(let j=0;j<3;j++)P('M'+(94+10*j)+' 405l9 5-6 30Z',dark);
   R(13,366,47,17,6,dark,metal,2);
   const strap=s.harness?'M36 375L15 544 119 526M15 544L27 640':'M36 375L85 537 106 564';
   P(strap,null,dark,24);P(strap,null,'#424a4c',18);q.stitch(strap,lime,2);
   for(let j=0;j<3;j++)R((s.harness?21:47)+j,421+j*9,17,5,1,lime);
   R(s.harness?14:51,457,24,29,4,metal,dark,2);R(s.harness?18:55,461,16,20,1,dark);ctx.restore();
  }
  R(-84,565,168,69,22,foam,dark,4);for(let i=0;i<4;i++)q.stitch('M-71 '+(579+11*i)+'q70 7 141 0','#808872',2);
  if(s.harness){C(0,544,26,dark,metal,4);C(0,544,17,red);R(-11,541,22,6,2,white)}
  hit('belt',-107,332,215,262,'Latch race harness');
  // Door release and side impact structure.
  P('M-437 63L-252 108-154 476-170 649H-462Z',s.doors.driver?'#8eabb3':carbon,dark,5);
  if(!s.doors.driver){
   P('M-405 98L-285 128-213 457-261 597H-402Z',beam,'#666c68',5);
   for(let i=0;i<3;i++)P('M'+(-405+28*i)+' 169l18 5 45 185-21-17Z',lime);
   R(-342,184,65,91,8,carbon,metal,3);R(-331,199,41,39,10,dark);P('M-331 205L-295 219-325 226Z',red);T('OPEN',-310,258,12);
   for(let j=0;j<8;j++){R(-375+j*15,410,9,94,4,dark);bolt(-370+j*15,513,3)}
  }
  hit('driverDoor',-376,133,134,189,'Door release');
  P('M-443 532L-178 402-121 255',null,dark,23);P('M-443 532L-178 402-121 255',null,'#475057',12);
  R(555,307,313,228,13,'#171c22',metal,3);
  for(let i=0;i<16;i++)R(579+17*i,332,9,128,2,carbon,'#677578',1);
  for(const [i,y] of [354,410].entries()){
   const cable='M555 '+y+'Q'+(450+i*36)+' '+y+' '+(436+i*36)+' 461T368 '+(505+i*48);
   P(cable,null,dark,23);P(cable,null,'#ec6f29',14);P(cable,null,'#ffa563',3);
   R(536,y-15,26,30,5,metal,dark,2);for(let j=0;j<3;j++)R(539+j*8,y-13,3,26,1,dark)
  }
  T('900 V    /    HYBRID4',727,505,18,lime);
  for(const x of [566,853])for(const y of[319,523])bolt(x,y,5);
  P('M157 354L368 294 459 592H196Z',beam,'#444d4c',4);
  key('energy',206,350,77,39,stint,s.energyMode!==0,false,lime);
  key('mig',290,350,79,39,'BB '+s.brakeMigration,true,false,ice);
  key('pit',221,398,78,40,'PIT',s.pitLimiter,false,red);
  key('mode',309,398,77,40,s.driveMode.toUpperCase(),s.driveMode==='race',false,lime);
  for(const [x,y] of [[181,366],[360,316],[215,567],[429,571]])bolt(x,y,5);
  key('passengerDoor',245,460,127,46,'RIGHT DOOR',s.doors.passenger);key('launch',251,528,127,46,'LAUNCH',s.launchArmed)
 }
 // Angled console and hybrid monitoring unit.
 P('M212-13L446-33 521 230 271 253Z',carbon,metal,3);
 for(const [x,y]of[[225,-4],[437,-23],[281,240],[510,221]])bolt(x,y,4);
 R(242,-10,188,71,5,dark,'#59676b',2);
 T('HYBRID4',253,7,11,lime,'left','900');T('94',420,8,15,white,'right','bold');
 P('M266 23H405M278 32H392',null,'#41515a',3);
 for(let j=0;j<16;j++){const x=267+j*9;R(x,19,6,17,1,charging?ice:deploy?lime:'#22333d')}
 T(charging?'RECOVERY':deploy?'FRONT DEPLOY':s.energyMode===2?'CHARGE ONLY':'STANDBY',336,52,11,ice);
 hit('energy',242,-10,188,71,'Energy program');
 for(const [x,y,id,t,on,col] of [[282,96,'power','MAIN',s.ignition,red],[349,96,'fan','FANS',s.coolingFans,ice],[416,96,'cool','AIR',s.cool,lime]]){
  R(x-25,y-26,50,54,5,dark,'#687482');C(x,y-6,13,on?col:'#333c40',metal,2);R(x-4,y-(on?22:9),8,17,3,metal);T(t,x,y+21,9);hit(id,x-24,y-24,48,51,t)
 }
 key('drive',280,134,53,35,'D',s.gearMode==='G');key('neutral',344,134,53,35,'N',gear==='N');key('reverse',408,134,53,35,'R',gear==='R');
 key('driverDoor',301,186,75,33,'CANOPY',s.doors.driver);key('belt',386,186,75,33,'BELT',s.harness);
 for(const side of[-1,1]){
  ctx.save();ctx.scale(side,1);P('M108 8L117 52 143 51 148 34 129 12Z',metal,dark,2);
  bolt(128,39,4);
  for(let j=0;j<6;j++)R(134,-82+j*10,7,6,1, s.pitLimiter?(j%2?lime:ice):'#384048');
  P('M110 119L138 118 158 205 103 252',null,dark,8);
  for(let j=0;j<7;j++)R(136+2*j,131+j*10,9,3,1,'#535854');
  ctx.restore()
 }
 P('M239 65L257 126M271 178L294 222M452 63L481 173',null,'#798385',2);
 for(const [x,y]of[[228,11],[448,37],[264,118],[468,123],[422,218],[389,227]])bolt(x,y,3);
 R(462,185,27,34,5,dark);T('HV',475,198,9,ice);C(475,209,5,s.ignition?lime:'#565b61',metal,1);
 wheel(()=>{
  for(const a of[-1,1]){
   ctx.save();ctx.scale(a,1);
   P('M57 43L88-81 118-96 136-37 111 44Z',metal,dark,3);
   P('M81-43Q135-73 140-31L132 44Q116 81 74 39',null,dark,30);
   P('M92-42Q138-68 135-21L128 35Q125 69 86 42',null,'#474e50',20);
   for(let j=0;j<5;j++)P('M122 '+(-24+14*j)+'l18 3',null,'#151819',3);
   P('M128-37l16 4M121 25l17 4',null,lime,5);
   ctx.restore()
  }
  P('M-108-44L-69-64H69L108-44 86 43 51 71H-51L-86 43Z',carbon,metal,3);
  for(let i=0;i<11;i++)C(-40+i*8,-57,2.2,i<11*s.throttle?lime:i<11*s.brake?red:'#4a5051');
  for(const side of[-1,1]){
   ctx.save();ctx.scale(side,1);
   P('M93-46L111-36 96 15 84 39 76 42 95-12Z',metal,dark,1.4);
   R(107,-22,9,44,4,carbon,metal);bolt(104,-30);bolt(75,27);bolt(25,-48);
   P('M109-61L114-79 130-49 122-47Z',lime);
   ctx.restore()
  }
  P('M-27-48L27-48 23-5 0 12-23-5Z','#0f1517','#c0c4c7',2);
  P('M-19-28L-7-39 10-37 19-23 11-2 4 1 7-21-6-25 2-20-12-12-18-16-9-18-13-24Z',white);
  for(let j=0;j<3;j++)P('M'+(6+5*j)+' -29l-4 23',null,dark,2);
  for(const [x,y,id,t,on,col]of [[-78,-32,'pit','PIT',s.pitLimiter,red],[78,-32,'flash','FL',s.lights,ice],[-43,-31,'lights','LMP',s.lights,lime],[43,-31,'page','DISP',s.endurancePage,white],[-77,5,'down','−',false,white],[77,5,'up','+',false,white],[-42,4,'esc','ESC',s.esc,ice],[42,4,'mode','MAP',s.driveMode==='race',red]]){
   C(x,y,14,dark,col,2);C(x,y,11,on?col:'#323738');T(t,x,y+3,t.length===1?16:8,on?dark:white,'center','700');hit(id,x-15,y-15,30,30,t,true)
  }
  for(const [x,id,v,lab,color,n] of [[-42,'mig',s.brakeMigration,'BB',ice,(s.brakeMigration-48)/2],[42,'energy',stint.slice(0,3),'HYB',lime,s.energyMode*2]]){
   lathe(ctx,q,x,41,19,String(v),true,color);
   for(let j=0;j<6;j++)C(x-20+8*j,66,2,j===n?color:'#70787e');T(lab,x,29,7,color);hit(id,x-23,21,46,47,lab,true)
  }
  R(-20,18,40,41,4,dark,'#7c8284');T(gear,0,42,23,white,'center','900');T(Math.round(s.hybridEnergy)+'%',0,54,9,lime);
  for(const [x,n,col] of [[-42,(s.brakeMigration-48)/2,ice],[42,s.energyMode*2,lime]]){
   for(let i=0;i<6;i++){const a=-2.3+i*.92;C(x+22*Math.sin(a),41-22*Math.cos(a),1.2,i===n?col:'#758188')}
  }
  hit('horn',-21,-44,42,59,'Horn',true)
 });
 q.finish(-147)
}
