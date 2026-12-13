const vehicleFeatures={
 paint:'Billet Silver • Extreme Aero',cabin:'Alcantara • SRT Performance Pages',cover:'clamshell',start:'Viper V10',
 intro:'Tap the performance display for lateral G, lap timing and brake temperature. Set the Bilstein dampers independently or choose Record setup. Use the six-speed gate in Cockpit.',
 doorName:'Open both doors',hinge:'492px 211px',doorTransform:'matrix(.235,.089,-.025,1.02,0,0)',window:'310 92 615 253',farPivot:'514px 209px',farOpen:'matrix(.48,-.065,0,.95,0,-3)',recline:'673 269',
 shortcuts:[['driverDoor','Left door'],['passengerDoor','Right door'],['page','Performance'],['damper','Bilstein'],['setup','Record setup'],['belt','Harness']],
 controls:a=>({setup:a.toggleAcrSetup,damper:a.cycleDamper,page:a.cyclePerformancePage,mode:a.cycleMode,pit:a.togglePit,ex:a.toggleExhaust,heat:()=>a.setToggle('heat'),...Object.fromEntries(Array.from({length:6},(_,i)=>['slot'+(i+1),()=>{a.setGear('G',i+1);a.state.manualHold=1.4}]))})
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'viperacr',overview,124);
 const {P,C,R,G,T,metal,carbon,bolt,key,hit,grip,stitch,wheel,dark,speed,gear}=q;
 const red='#f44a38',light='#e9eded',skin=G(0,-94,0,168,['#575859','#212428','#151619','#32343a','#101115']);
 P('M-2200-40H-336Q-191-47-142-101Q-91-145 29-139Q135-138 189-79L280-87Q409-102 539-60L918-43H2200V530H-2200Z',skin,'#111319',5);
 stitch('M-440-32Q-196-30-130-100Q-71-139 31-131Q126-128 185-68M492-58Q655-24 938-40',red,1.5);
 P('M-460 96L-185 52 145 45 181 204 230 286H-449ZM485 53L966 34V274H511Z',carbon,'#41434a',4);
 P('M500 100L906 72 779 205H541Z',dark,'#40434b',3);

 function outlet(x,y){
  C(x,y,36,dark);C(x,y,33,metal);C(x,y,28,'#06090d');
  ctx.save();ctx.translate(x,y);ctx.rotate(-.22);
  for(let j=-2;j<=2;j++){const a=Math.sqrt(661-j*j*100);R(-a,j*10-1,a*2,3,1,'#46494e')}
  R(-8,-4,16,7,2,metal);ctx.restore()
 }
 outlet(-212,-24);
 P('M-164 1Q-165-117-66-121L53-123Q150-114 162-18L139 39H-141Z','#080b10','#55565b',4);
 scaleDial(ctx,q,0,-51,68,s.rpm/1000,8,1,5,{limit:6.2,ink:'#faf8ed',face:'#210d12',font:12});
 scaleDial(ctx,q,-106,-36,40,speed,360,60,3,{font:7,tag:'km/h'});
 scaleDial(ctx,q,105,-36,40,s.oilTempC,160,40,4,{font:8,limit:140,tag:'OIL °C'});
 R(-34,-35,68,29,4,'#090e13','#573238');T(speed,-11,-14,21,light,'center','bold');T(gear,20,-15,17,red);T('RPM × 1000',0,-73,7);
 for(let i=0;i<9;i++)C(10*i-40,-105+Math.abs(i-4)*3,2,s.rpm>3900+i*260?'#ff5131':'#693034');
 // Split stack with tapered air ducts and a recessed Uconnect display.
 P('M166-44Q226-97 356-82L480-46 443 154 459 315H174L201 151Z',metal,'#11161b',4);
 P('M173-40Q234-89 354-76L474-44 436 153 451 315H183L209 151Z',skin);
 for(const a of [-1,1]){
  ctx.save();ctx.translate(322+a*123,0);ctx.rotate(a*.12);q.vent(-15,-33,30,109);ctx.restore()
 }
 R(222,-58,200,145,13,carbon,'#080a0d',5);R(231,-50,182,127,4,'#070b10','#49565a',1.4);
 const n=s.performancePage;
 T('SRT',239,-33,12,red,'left','900');T('PERFORMANCE PAGES',405,-34,9,light,'right','700');
 P('M236-25H408M235 47H408',null,'#942c25',1.5);
 if(n===0){
  for(const radius of[12,24,32])C(276,11,radius,null,'#743932',1);
  P('M243 11h66M276-21v64',null,'#bcbfc0',.8);C(276+Math.max(-30,Math.min(30,s.lateralG*18)),11,4,red);
  T('LATERAL G',360,1,10);T(s.lateralG.toFixed(2),360,28,24,light,'center','700');
 }else{
  T(n===1?'CURRENT LAP':'CERAMIC BRAKES',322,-2,10);T(n===1?app.fmtLap(s.lap.curMs):Math.round(s.brakeTempC)+' °C',322,31,25,light,'center','bold')
 }
 ;['G-FORCE','LAP','BRAKES'].forEach((v,i)=>{if(i===n)R(234+i*59,51,58,22,2,'#99281f');T(v,263+i*59,66,9)});
 hit('page',231,-50,182,127,'Next performance page');
 for(const [x,id,txt,on]of [[244,'heat','HEAT',s.heat],[322,'cool','A/C',s.cool],[400,'ex','V10',s.exhaustValve]]){
  lathe(ctx,q,x,121,24,txt,on,red);hit(id,x-24,97,48,48,txt);
 }
 key('setup',219,158,99,30,'RECORD',s.acrSetup,false,red);
 key('damper',326,158,99,30,'BILSTEIN  '+s.damperClick,true,false,red);
 key('drive',217,201,58,32,'1',gear===1);key('neutral',285,201,58,32,'N',gear==='N');key('reverse',353,201,58,32,'R',gear==='R');
 C(160,93,25,metal);C(160,93,21,s.ignition?'#ac1818':'#581c1e','#ff7866');T('ENGINE',160,90,8);T('START',160,101,8);hit('power',136,69,48,48,'Start or stop engine');
 key('lights',-184,33,49,30,'LAMPS',s.lights);key('driverDoor',-191,74,55,29,'DOOR',s.doors.driver);key('passengerDoor',467,82,55,30,'DOOR R',s.doors.passenger);
 // Curved passenger bolster, glovebox latch and perforated speaker above the footwell.
 P('M477-1Q674-14 932-9L918 37 852 30Q710 56 511 54Z',G(0,-9,0,59,['#1d2024','#404143','#191a1e']));
 P('M521 69Q686 65 835 48L788 175Q742 212 558 183Z',G(0,60,0,189,['#3f4347','#161a1f','#25292c','#171a1f']),dark,3);
 stitch('M519 61Q689 57 840 42','#df6255',1.4);
 R(642,76,83,17,6,dark);R(651,80,65,5,2,metal);C(686,87,2,metal);
 outlet(822,7);
 T('V I P E R',631,29,21,metal,'center','900');T('A C R',714,29,13,red,'left','800');
 T('SRS   AIRBAG',744,-25,8,'#999998');
 P('M-123 40L-85 104H86L113 48',null,'#090c10',38);
 for(const a of[-1,1]){
  ctx.save();ctx.scale(a,1);
  P('M44 37Q60 21 126 20L132 35 61 54Z',skin,'#080a0d',2);
  R(108,20,23,17,4,carbon);for(let j=0;j<4;j++)R(111+j*4,22,1,13,0,metal);ctx.restore()
 }
 for(let j=0;j<7;j++){const x=539+30*j;P('M'+x+'-30l20-1',null,'#0c0d0f',3)}
 for(const x of [244,322,400])for(let i=0;i<26;i++){
  const a=i*.19-2.38;C(x+29*Math.sin(a),121-29*Math.cos(a),1.2,x===322?(i<13?'#5dc4f4':red):'#abaeae')
 }
 P('M223 148H421M224 194H421',null,'#06080a',3);R(273,113,18,15,4,dark);T(s.seatTempC+'°',282,124,8);
 P('M165-40Q194-87 213-51M439-61L469-39',null,'#16171a',4);
 if(overview){
  const nappa=G(0,219,0,631,['#181a1d','#433e40','#232228','#111115','#27262c']);
  R(-550,240,1660,522,3,'#0e1116');
  for(const [x,side,open]of [[-396,1,s.doors.driver],[949,-1,s.doors.passenger]]){
   ctx.save();ctx.translate(x,0);ctx.scale(side,1);
   P('M-30 109L165 43 229 197 196 645H-50Z',open?'#94b1bd':skin,'#07080a',4);
   if(open){P('M-30 322H190V640H-30Z','#5f6569');P('M0 362H191',null,'white',8)}
   ctx.save();if(open)ctx.transform(.39,0,-.09,1,27,0);
   P('M-27 92L162 75 194 244 157 556 33 651H-10Z',nappa,'#020507',5);
   P('M-5 209L135 120 161 221 89 405 41 398Z',carbon,metal,3);
   P('M36 233L124 157 131 211 86 316Z',dark,'#61636a',2);
   P('M59 219L114 176 105 205 65 237Z',metal);P('M82 236L110 207 86 249Z',red);
   P('M10 409L124 277 155 274 74 431Z',skin,'#080b0e',5);stitch('M11 418L78 440 155 301',red,2);
   for(let j=0;j<2;j++)R(91+j*14,320-j*16,18,24,4,dark,metal,1);
   C(69,516,53,carbon,'#08090a',6);C(69,516,46,null,'#74797d',2);C(69,516,27,dark);
   for(let i=0;i<24;i++){ctx.save();ctx.translate(69,516);ctx.rotate(i*Math.PI/12);R(26,-1,15,2,1,'#575b5f');ctx.restore()}
   ctx.restore();ctx.restore()
  }
  hit('driverDoor',-389,147,134,245,'Driver door handle');hit('passengerDoor',817,147,128,245,'Passenger door handle');
  q.pedal(-79,238,3);
  for(const [x,y]of[[0,289],[645,278]]){
   ctx.save();ctx.translate(x,y);
   const pad=G(-139,6,132,14,['#090b0e','#39373b','#16181d','#353239','#15161b','#424147','#111114']);
   P('M-134 323Q-154 271-130 135L-78 75-69 15Q0-11 69 15L78 75 130 135Q154 270 134 323L73 368H-73Z',pad,dark,6);
   P('M-74 90L-53 36H53L74 90 63 245 92 308H-92L-63 236Z',carbon,'#565559',2);
   for(let i=0;i<6;i++){R(-61,112+i*20,122,19,7,G(0,112+i*20,0,134+i*20,['#44434a','#232326','#131416']));R(-5,112+i*20,10,20,0,'#9f2827')}
   for(const side of[-1,1]){
    ctx.save();ctx.scale(side,1);
    P('M102 104Q148 104 135 191L109 251 128 318 102 347 75 277Q50 169 102 104Z',pad,'#15151a',3);
    stitch('M108 111Q67 188 90 267L114 332',red,2);
    P('M23 54H55Q71 64 59 80L20 74Z',dark,metal,3);
    const belt='M39 66L'+(!x&&s.harness?'14 269':'85 242');
    P(belt,null,'#060508',21);P(belt,null,'#ab252a',16);stitch(belt,'#e98078',1.8);
    ctx.restore()
   }
   R(-58,13,116,36,15,pad);T('S R T',0,38,17,light,'center','800');
   P('M-85 239Q0 218 85 239L95 319Q0 344-95 319Z',pad,'#1a1419',3);
   for(let j=0;j<3;j++)stitch('M-76 '+(260+j*23)+'q76 18 152 0','#b4473e',1.6);
   if(!x&&s.harness){P('M-101 252L0 274 101 252M0 266V340',null,'#bf272d',18);C(0,270,25,metal,dark,4);C(0,270,15,red);R(-11,266,22,6,3,metal)}
   ctx.restore()
  }
  hit('belt',-108,391,216,198,'Harness');
  P('M185 248H443L482 632H124Z',nappa,'#44454a',6);
  stitch('M194 254L149 630M430 253L461 630',red,2);
  R(213,260,194,192,37,metal);R(218,265,184,182,34,carbon);
  P('M231 404L249 292 313 270 379 301 394 427 284 440Z',padBoot(),dark,4);
  function padBoot(){return G(218,280,381,414,['#141217','#58545b','#1e1d20','#363336','#0a0c0e','#353336'])}
  const gx=310+(s.gearMode==='G'?(Math.floor((s.curGear-1)/2)-1)*42:gear==='R'?64:0),gy=358+(s.gearMode==='G'?(s.curGear%2?-34:34):0);
  for(const [tx,ty]of[[234,310],[261,422],[355,432],[389,337]])stitch('M'+tx+' '+ty+'L'+gx+' '+gy,red,2);
  C(gx,gy,25,dark,metal,4);C(gx,gy,21,skin);T(gear,gx,gy+6,18,light,'center','bold');
  R(191,470,242,145,24,nappa,dark,3);stitch('M200 603V482H421V603',red,2);
  for(let i=0;i<6;i++){const x=230+80*Math.floor(i/2),y=514+i%2*61;C(x,y,20,gear===i+1?'#aa242b':dark,metal,2);T(i+1,x,y+5,15);hit('slot'+(i+1),x-22,y-22,44,44,'Gear '+(i+1))}
  P('M230 536V551M310 536V551M390 536V551M230 544H390',null,'#909396',3);
 }
 wheel(()=>{
  const rim='M-71 94Q-120 61-116-16C-102-155 102-155 116-16Q120 61 71 94Q0 112-71 94Z';
  grip(rim,'#c73229');R(-7,-133,14,26,2,red);
  for(const a of[-1,1]){
   ctx.save();ctx.scale(a,1);P('M109-59Q86-52 94-25L94 11 108 32 122 17 127-18Z',G(90,-50,128,-30,['#494848','#141517','#343536']),'#121317',2);
   stitch('M103-50Q96-37 102-21L107 26',red,1.5);ctx.restore()
  }
  P('M-111-29L-41-18 42-18 110-29 108 6 48 21 25 102H-25L-48 21-108 6Z',metal,'#18191c',3);
  P('M-22 42H22L12 90H-12Z',carbon);T('SRT',0,70,10,light,'center','900');
  for(const i of[-1,1]){
   R(i*72-25,-25,50,49,9,'#10131a',metal);
   key(i<0?'page':'mode',i*72-21,-21,42,18,i<0?'PAGE':'MODE',false,true);
   key(i<0?'esc':'pit',i*72-21,1,42,18,i<0?'ESC':'PIT',i<0?s.esc:s.pitLimiter,true,red);
  }
  P('M-49-29Q0-52 49-29L43 17 25 44Q0 53-25 44L-43 17Z',skin,'#07070b',2);
  P('M-24-18Q0-25 24-18Q22 11 0 26Q-22 11-24-18Z','#111217',metal,2);
  P('M-18-10L-6-6 0-10 6-6 18-10 12 3 5 6 0 18-5 6-12 3ZM-13-6L-7 0-4-2ZM13-6L7 0 4-2Z',metal);T('AIRBAG',0,38,6);
  hit('horn',-37,-28,74,68,'Horn',true)
 });
 q.finish(-139)
}
