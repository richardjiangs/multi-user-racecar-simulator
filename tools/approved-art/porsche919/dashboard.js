const vehicleFeatures={
 paint:'919 tribute • 2018',cabin:'Evo • carbon monocoque',cover:'919 engine cover',start:'919 Hybrid Evo',
 intro:'Arm DRS with the blue thumb button. The red one requests boost. Switch pages with MI or the display. RECUP sets brake migration. Z changes the energy strategy.',
 doorName:'Both cockpit doors',hinge:'495px 339px',doorTransform:'matrix(.28,-.77,.91,.34,1,-2)',window:'325 155 521 266',farPivot:'486px 339px',farOpen:'matrix(.02,-.81,.87,.32,-19,-3)',
 shortcuts:[['drs','Auto DRS'],['energy','ERS strategy'],['boost','Boost'],['page','MI display'],['recup','Recuperation'],['sail','Sail']],
 controls:a=>{
   const s=a.state,base=racingInputs(a);
   const tc=n=>()=>{s.tcLevel=((s.tcLevel-1+n+10)%10)+1;a.showToast('TC setting '+s.tcLevel)};
   return {...base,drs:a.toggleAero,tfm:tc(-1),tfp:tc(1),tcr:()=>{s.tcRear=(s.tcRear??5)%10+1;a.showToast('Rear slip control '+s.tcRear)},multi:()=>{s.multi=((s.multi||0)+1)%3;s.displayPage=s.multi;a.showToast(['Race data','Energy report','Cooling report'][s.multi])},
     dim:()=>{s.evoDim=!s.evoDim},reset:()=>{s.tcRear=5;s.tcLevel=5;s.brakeMigration=52;s.multi=s.displayPage=0;base.ack()}}
 }
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'porsche919',overview,54);
 const {P,R,G,T,C,wheel,hit,bolt,metal,carbon,dark,key,speed,gear,stitch}=q;
 const {dial,leds,button}=trackHardware(ctx,q);
 const red='#f3453d',green='#6ed67e',pink='#ff7fc3',yellow='#ffe84a',blue='#449eff',ice='#88e5ff',gray='#dce1e0';
 const basalt=G(22,-132,-50,125,['#343437','#161418','#0c0c10','#25272a','#07090b']);
 const satin=G(0,-108,8,-41,['#0b0c10','#303035','#202027','#09090d','#414043']);
 const gold=G(-50,300,165,372,['#583410','#efd686','#9e6b22','#503715','#c29442']);
 const mat=d=>{P(d,carbon,'#5a5956',2);P(d,G(11,-110,20,193,['#96949536','#0000009b','#82828218','#0504078c']))};
 function cable(path,col,w=6){P(path,null,'#000104',w+3);P(path,null,col,w);ctx.save();ctx.translate(0,-2);P(path,null,'#ffffff46',1.5);ctx.restore()}
 for(let d of [-1,1]){
   ctx.save();ctx.scale(d,1);
   if(d<0)ctx.translate(-147,0);
   P('M164-64Q328-105 382-128Q488-205 643-112L836-61Z',G(0,-152,0,-68,['#afa8a6','#f1eddf','#a59c9a','#484449']),dark,3);
   P('M367-118Q461-190 615-118Q482-138 448-95Z','#2b2326');
   P('M393-127L418-142 486-127 459-105Z',red);
   ctx.restore();
 }
 P('M-2000-89L-673-80Q-502-55-319-102L-103-119Q387-115 556-77L2020-123V950H-2000Z','#06070a');
 P('M-690-75L-337-97Q-192-122 115-119L728-77 754-18 337 4 126-32-208-24-565 28Z',basalt,'#040508',4);
 P('M-414-78L-75-96Q322-94 491-62L749-64',null,'#818187',2);
 mat('M-814-974L-739-1033Q-350-467-346-154L-285-82-216-46-241 197-530 271Z');
 mat('M799-98L1014-946H1193L984 111 527 281 466 14Z');
 P('M-404-362L-335-133-244-65M797-73L1016-922',null,'#ece4da',6);
 P('M-413-363L-343-133-255-65M806-72L1025-922',null,'#b12a2f',4);
 mat('M-321-83L-65-101 178-90 486-68 827-58 795 78 485 133 222 92 165-6-150 15-270 76Z');
 P('M-242-63Q-179-134 99-109L222-88 238-14-216 8Z',satin,dark,5);
 R(-132,-111,271,32,12,basalt,dark,2);
 for(let i=0;i<27;i++)R(-124+i*9.6,-105,5.4,18,2,'#07070a','#555557',.7);
 R(-67,-94,134,16,3,dark);T('P  O  R  S  C  H  E',0,-82,12,gray,'center','bold');
 for(let j=0;j<3;j++){
  let x=-252-j*11,y=j*34-33;
  cable('M'+x+' '+y+'C-388 17 -322 122 -396 134',j===1?'#742223':'#222126',10);
  C(x,y,14,metal,dark,2);C(x,y,10,basalt);
  for(let i=0;i<9;i++)C(x+7*Math.sin(i*.698),y+7*Math.cos(i*.698),1.3,'#e6c69a')
 }
 // CAN data panel and shrouded ventilation slot.
 R(512,-44,215,98,12,basalt,'#62646a',2);
 for(let i=0;i<13;i++)R(522+i*15,-39,6,84,3,dark,'#434043');
 R(561,-21,124,48,4,carbon,metal);T('919',592,9,27,gray,'center','bold');T('EVO',650,9,20,red,'center','bold');
 for(let i=0;i<3;i++)cable('M'+(561+i*33)+' 47q-4 98 78 83L808 '+(57+i*22),i===2?'#6d4026':'#292628',9);
 R(790,32,45,99,8,basalt,dark,4);
 for(let j=0;j<3;j++){C(802,57+j*22,10,metal,dark,2);C(802,57+j*22,6,carbon);bolt(822,57+j*22)}
 R(-407,105,34,59,5,basalt,metal);C(-395,135,11,metal,dark,3);C(-395,135,7,dark);
 if(overview){
   // Suspension of the pedal cradle relative to the fixed seat.
   mat('M-321 164L-183 92 133 97 265 257 197 690H-243Z');
   R(-97,196,194,176,26,basalt,'#575961',4);
   for(let side of [-1,1]){
    let x=side*55;
    R(x-9,199,18,151,7,metal,dark,4);
    let y=248-s.frontRecline*.7;
    R(x-26,y,52,81,8,metal,dark,2);
    for(let i=0;i<12;i++)C(x+i%3*13-13,y+12+Math.floor(i/3)*18,5,basalt);
    key(side===1?'pedalForward':'pedalBack',side*147-31,282,62,33,side===1?'+ 5 mm':'− 5 mm');
    ctx.save();ctx.scale(side,1);
    P('M0 650L8 426 83 370 153 354Q215 387 208 662Z',gold,'#634b31',4);
    P('M0 675L0 443 100 397 131 379Q159 360 173 399L182 678Z',basalt,dark,4);
    stitch('M167 667L160 415 135 390 48 446','#c3a667',2.5);
    P('M146 463L32 548 79 373',null,'#070a11',40);
    P('M146 463L32 548 79 373',null,s.harness?'#163e64':'#212a39',34);
    stitch('M142 457L48 523 90 375','#858794',2);
    R(40,439,42,18,2,metal);R(41,463,36,22,4,yellow);ctx.restore();
    T('TRW',side*59,479,12,dark,'center','bold')
   }
   T('PEDALS  '+s.frontRecline+' mm',0,359,11,gray);
   C(0,550,41,metal,dark,3);C(0,550,34,basalt);C(0,550,23,red);
   T(s.harness?'OPEN':'LATCH',0,554,11,'white','center','bold');hit('belt',-118,430,236,177,'Harness');
   mat('M280 259L481 145 804 153 935 498 897 629 375 650Z');
   for(let j=0;j<7;j++)cable('M'+(521+j*41)+' 247Q'+(507+j*60)+' 367 688 376L852 '+(423+j*20),['#292939','#82411d','#725f30'][j%3],10);
   R(827,397,62,170,9,basalt,metal,2);
   for(let j=0;j<7;j++){let y=423+j*20;C(849,y,9,metal,dark,1);C(849,y,5,dark);bolt(877,y)}
   R(490,135,319,122,17,basalt,metal,4);T('HYBRID  /  CONTROL UNIT',647,165,14,gray,'center','bold');
   for(let j=0;j<7;j++){let x=521+41*j;R(x-15,181,30,57,7,metal);for(let i=0;i<6;i++)C(x+(i%2)*10-5,195+Math.floor(i/2)*14,3,dark)}
   R(287,297,239,253,14,dark,metal,5);
   for(let j=0;j<12;j++)R(297,309+j*19,219,11,4,basalt,gray,.5);
   for(let j=0;j<3;j++)cable('M'+(341+j*41)+' 504C502 633 663 306 741 634',j===1?'#c16923':'#16161c',16);
   for(let x of [-320,853]){
    R(x-37,164,74,158,13,basalt,metal,2);
    R(x-24,179,48,119,15,carbon,dark,4);
    P('M'+(x-14)+' 188q-2 94 14 94t14-94',null,red,10);
    T('PULL',x,311,11,gray);hit(x<0?'driverDoor':'passengerDoor',x-36,165,72,146,'Door release')
   }
 }
 mat('M261-49L478-23 472 192 431 231 248 208Z');
 for(let [x,y] of [[274,-35],[464,-13],[262,195],[424,218]])bolt(x,y,4);
 R(292,-30,139,26,3,'#0c0d0e',metal);
 T(s.aeroDeploy>.8?'DRS  OPEN':s.aeroAuto?'DRS  AUTO':'HIGH LOAD',361,-12,13,s.aeroDeploy>.8?green:gray,'center','bold');
 for(let i=0;i<2;i++){
   let x=432-i*28;
   C(x,21,11,metal,dark,3);C(x,21,8,i?(s.ignition?green:dark):(s.boostHeld?red:dark))
 }
 T('HV  /  READY',328,24,11,gray,'center','bold');
 const systems=[['drive','D',s.gearMode==='G'],['neutral','N',s.gearMode==='N'],['reverse','R',s.gearMode==='R'],['belt','BELT',s.harness],['power','MAIN',s.ignition],['launch','LC',s.launchArmed],['shift','LED',s.shifterLight],['cam','CAM',!s.cameraOff],['fans','FAN',s.coolingFans],['dim','DIM',s.evoDim],['esc','ESC',s.esc],['reset','RST',false]];
 systems.forEach(([id,cap,on],i)=>{
  let x=288+i%4*48-Math.floor(i/4)*4,y=60+Math.floor(i/4)*59;
  R(x-15,y-18,30,35,4,dark,metal,1);C(x,y,11,basalt,metal,1);
  R(x-5,y+(on?-15:-2),10,17,3,metal,dark,1);
  R(x-4,y+(on?-15:9),8,6,3,on?green:red);
  T(cap,x,y+29,9,gray,'center','bold');hit(id,x-20,y-20,40,50,cap);
 });
 wheel(()=>{
  const face='M-199-78L-188-108Q-179-122-157-119L-100-113Q-72-121 0-119Q72-121 100-113L157-119Q179-122 188-108L199-78L143-80Q114-80 114-48L110 61Q104 98 48 107L0 114-48 107Q-104 98-110 61L-114-48Q-114-80-143-80Z';
  for(let side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   P('M86-56L157-67 141-19 150 58 91 71Z',metal,dark,3);
   R(121,-61,21,119,9,carbon,metal);
   for(let j=0;j<6;j++)C(131,-53+j*18,3.6,dark);
   ctx.restore();
   T(side===1?'+':'−',side*138,-37,20,gray);hit(side===1?'up':'down',side*138-12,-58,24,26,'Paddle shift',true)
  }
  P(face,carbon,dark,6);P(face,G(-127,-130,71,89,['#68666a9e','#0b0a0bc2','#242122b5','#0a0a0a77']),'#695f60',1.6);
  for(let side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   const rubber=G(153,0,208,0,['#0d0c0c','#303033','#4c4c4f','#29282b','#08090b']);
   P('M202-78Q220-12 200 85Q197 95 178 94L160 92Q155 90 158 66L162 23Q142 7 126 16L109 30 110-21 135-23Q168-17 155-70L162-83Z',rubber,'#080809',4);
   P('M200-72Q213-12 197 70L163 71',null,'#797578',1.3);
   stitch('M191-71Q204-25 191 68','#8a8485');
   for(let y of [69,76,83])P('M161 '+y+'h37',null,'#101016',2);
   R(116,-23,17,37,3,side>0?blue:red,dark,3);
   R(162,-111,17,30,3,side>0?green:red,dark,3);
   for(let i=0;i<6;i++){R(116,i*5-19,17,2,1,'#1614169a');R(162,i*4-109,17,2,1,'#1614169a')}
   for(let [x,y] of [[86,-108],[109,57],[122,27],[140,-59],[104,73],[191,-89]])bolt(x,y);
   ctx.restore();
   hit(side>0?'bias-up':'bias-down',side*125-10,-22,20,37,'Brake migration',true);
   hit(side>0?'tfp':'tfm',side*170-10,-111,20,30,'Traction roller',true);
   button(side>0?'drs':'boost',side*185,-61,12,side>0?blue:red,side>0?'DRS':'BST',side>0?s.aeroAuto:s.boostHeld);
   button(side>0?'tfp':'tfm',side*143,-101,10,yellow,side>0?'TF+':'TF−');
   button(side>0?'mi-up':'mi-down',side*113,-88,10,blue,side>0?'MI+':'MI−');
   button(side>0?'bias-up':'bias-down',side*98,-61,11,pink,side>0?'BR+':'BR−');
  }
  for(let [id,x,y,col,t,on] of [['radio',-98,-29,green,'RAD'],['ok',98,-29,green,'OK'],['drink',-98,4,red,'DRNK',s.drinkUntil>s.time],['sail',98,4,red,'SAIL',s.sail],['pit',-98,37,'#ffad25','PIT',s.pitLimiter],['fcy',98,37,yellow,'FCY',s.fcy]])button(id,x,y,11,col,t,on);
  leds(-51,-109,13,8.5,3.1,s,app.SPEC.redlineRpm);
  const page=s.displayPage||0,m=Math.round,ers=['AUTO','BOOST','RECUP'][s.energyMode];
  for(let side of [-1,1]){
    for(let j=0;j<7;j++){
      let x=side*75,y=3+8*j;
      C(x,y,2.9,dark,'#67686a',.5);
      C(x,y,1.9,(side>0?s.throttle:s.brake)>(6-j)/7?(side>0?green:red):'#30262b')
    }
  }
  R(-80,-103,160,99,6,'#03070a','#44424a',2);R(-74,-99,148,91,3,'#081217');
  T(app.fmtLap(s.lap.curMs),-48,-88,10,gray);
  T(s.fcy?'FCY':s.pitLimiter?'PIT':s.sail?'SAIL':ers,0,-88,10,yellow,'center','bold');
  T(m(s.hybridEnergy)+'%',54,-88,11,green,'center','bold');
  R(-72,-84,144,4,1,'#334049');R(-72,-84,144*s.rpm/app.SPEC.redlineRpm,4,1,red);
  R(-22,-76,44,47,3,s.aeroDeploy>.85?'#8ee5b0':'#ddddda');T(gear,0,-39,40,dark,'center','bold');
  const data=[[['KM/H',speed],['RPM',m(s.rpm)]],[['MGU kW',m(s.mguPowerKw)],['KERS',m(s.regenPowerKw)]],[['OIL °C',m(s.oilTempC)],['WATER',m(s.waterTempC)]]][page];
  data.forEach(([t,v],i)=>{const x=i?48:-48;T(t,x,-63,9.5,ice);T(v,x,-41,17,'white','center','bold')});
  T('TC '+s.tcLevel+'/'+(s.tcRear??5)+'     BR '+s.brakeMigration+'     '+(s.aeroDeploy>.8?'DRS':m(s.brakeTempC)+'°'),0,-14,10,gray,'center','bold');
  if(s.evoDim)R(-76,-100,153,94,4,'#02030966');
  hit('page',-77,-100,154,94,'MI display',true);
  dial('energy',-50,25,19,red,'MAP',s.energyMode,3);
  dial('recup',50,25,19,green,'RECUP',(s.brakeMigration-48)/2,6);
  dial('multi',0,41,19,yellow,'MULTI',s.multi||0,3);
  dial('tc',-44,77,19,yellow,'TC F',s.tcLevel-1,10);
  dial('tcr',44,77,19,blue,'TC R',(s.tcRear??5)-1,10);
  button('power',0,90,13,gray,'RUN',s.ignition);
 });
 q.finish(-119)
}
