const vehicleFeatures={
 paint:'Rosso • 51',cabin:'499P • carbon safety cell',cover:'499P rear deck',start:'Ferrari 499P',
 intro:'Tap the wheel display for lap, energy and temperature pages. STRATEGY cycles the ERS map. Use WIPER, FLA, PIT and FCY directly on the wheel.',
 doorName:'Both butterfly doors',hinge:'502px 355px',doorTransform:'matrix(.29,-.79,.93,.25,-4,-1)',window:'332 209 462 236',farPivot:'492px 353px',farOpen:'matrix(.03,-.79,.78,.26,-10,-6)',
 shortcuts:[['page','Data page'],['energy','ERS strategy'],['wipe','Wiper'],['bias','Brake migration'],['mark','Mark time']],
 controls:a=>{const f=racingInputs(a);return {...f,mark:f.marker,confirm:()=>{a.state.markUntil=0;a.showToast('Confirmed  ·  '+['Stint','Attack','Charge'][a.state.energyMode]+'  /  BBW '+a.state.brakeMigration+'%')},
 fuel:()=>{a.state.displayPage=1;a.showToast((a.state.fuelKg>0?'Fuel '+a.state.fuelKg.toFixed(1)+' kg  ·  ':'')+'ERS remaining  '+Math.round(a.state.hybridEnergy)+'%')},
 rotary:()=>{a.state.dialChoice=((a.state.dialChoice||0)+1)%12;a.state.displayPage=a.state.dialChoice%3},
 dash:()=>{a.state.dimWheel=!a.state.dimWheel},stop:()=>{a.state.boostHeld=false;a.state.sail=false;a.setGear('N')}}}
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'ferrari499p',overview,61);
 const {P,C,R,G,T,metal,carbon,bolt,key,hit,wheel,dark,speed,gear}=q;
 const {button,dial,leds}=trackHardware(ctx,q);
 const red='#f53238',yellow='#ffd632',lime='#b3f63a',blue='#4aa9fd',pink='#fa61e2',white='#faf9ef',violet='#bdacfe';
 const soft=G(0,-65,0,230,['#50545b','#16171a','#05090b','#25292e']);
 const twill=ferrariCell(ctx,q,s,overview);
 if(overview){
  // Exposed passenger-side equipment, harness and foot box.
  R(496,108,320,307,18,dark,metal,4);R(516,126,281,245,12,carbon,'#0b1018',4);
  for(let i=0;i<6;i++){
   const x=534+i*43;
   R(x,145,34,68,6,metal);R(x+5,149,23,57,4,dark);
   for(let j=0;j<4;j++)C(x+17,157+j*13,3,j===1?red:'#797c72');
   const wire='M'+(x+16)+' 212q0 54 '+(-i*27)+' 77T488 414';
   P(wire,null,dark,10);P(wire,null,[red,blue,'#df821a',yellow,'#494846','#999896'][i],4);
  }
  for(let j=0;j<4;j++){R(589,j*19+288,177,13,3,soft,metal);bolt(599,j*19+295)}
  P('M772 364L590 614M546 414L846 561',null,dark,38);P('M772 364L590 614M546 414L846 561',null,carbon,29);
  R(345,405,148,190,21,soft,'#727a86',3);
  for(let i=0;i<10;i++)R(359,418+i*17,120,7,2,dark);
  // Weave on the sill, harness guides, data unit, fire system and pressure gauge.
  P('M-439 34L-306 124-239 497-259 669H-528Z',twill,'#626164',2);
  P('M-405 41L-353 125-288 514-292 675',null,'#0b0b0d',27);
  P('M-402 41L-350 125-285 514-289 675',null,'#4f4c4d',3);
  P('M856 85L962 54 977 667H713Z',twill,dark,3);
  for(let i=0;i<8;i++){bolt(-364+i*11,140+i*53,4);bolt(503,139+i*37,3)}
  R(234,268,87,282,19,soft,metal,2);
  for(let i=0;i<3;i++){R(246,286+i*79,61,66,8,carbon,dark,2);C(277,317+i*79,23,metal,dark,4);C(277,317+i*79,18,twill);for(let j=0;j<13;j++)C(277+Math.cos(j*2.4)*4*Math.sqrt(j),317+i*79+Math.sin(j*2.4)*4*Math.sqrt(j),1.9,'#d6b671')}
  ctx.save();ctx.translate(661,533);ctx.rotate(.3);
  R(-135,-55,279,114,53,G(0,-55,0,55,['#360c10','#ae1718','#e8422b','#941419','#3f060d']),dark,6);
  R(-57,-40,113,79,4,'#d2cbbd');T('FIRE SYSTEM',0,-18,12,dark,'center','bold');
  for(let j=0;j<5;j++)R(-43,-9+j*9,78,4,0,'#403e41');
  for(let x of [-94,78])R(x,-57,18,114,4,metal,dark,3);
  R(-167,-18,44,36,5,metal,dark);C(-142,-17,22,'#ebe6d2',metal,4);P('M-142-16l-6-12',null,'#861911',3);
  ctx.restore();
  for(let x of [-321,882]){
   R(x-41,113,82,186,12,soft,metal,3);
   R(x-29,137,58,137,8,carbon,dark,3);
   R(x-15,150,30,104,5,red);R(x-9,168,18,64,4,dark);
   T('PULL',x,264,11,white);hit(x<0?'driverDoor':'passengerDoor',x-31,133,62,139,'Release door');
  }
  P('M-213 646L-181 290-118 204H118L183 290 226 646Z',G(-179,0,182,0,['#3f2a12','#cfb182','#171b1e','#0b0e10','#c8a978','#493519']),dark,6);
  R(-94,211,188,162,15,dark,metal,3);q.pedal(-41,248-s.frontRecline*.63,2);
  key('pedalBack',-169,288,60,33,'−5 mm');key('pedalForward',109,288,60,33,'+5 mm');
  T('PEDAL BOX   '+s.frontRecline+' mm',0,344,11,white);
  for(let d of [-1,1]){
   ctx.save();ctx.scale(d,1);
   P('M1 654H203L178 406 143 376 96 403 16 431Z',soft,dark,4);
   P('M1 436L96 417 143 634H1Z',carbon,'#44474b',2);
   P('M94 645L41 516 56 394M157 497L29 541',null,s.harness?'#dd1d0f':'#6a1611',34);
   for(let i=0;i<4;i++)R(32,432+i*8,43,6,1,metal);
   R(34,467,35,22,1,yellow);
   for(let j=0;j<4;j++){q.stitch('M'+(j*7+47)+' 393l-14 130 49 132','#661313');q.stitch('M153 '+(486+j*7)+'l-118 47','#591116')}
   R(46,394,22,33,5,metal,dark);R(49,398,16,20,2,'#2f1311');
   ctx.restore();
   T('Sabelt',d*51,481,10,dark,'center','bold');
  }
  C(0,537,41,metal,dark,5);C(0,537,31,red);T(s.harness?'OPEN':'LATCH',0,541,11,white);hit('belt',-116,450,232,154,'Six-point harness');
 }
 // Three colour-coded rows of systems and two guarded controls.
 P('M241-50L487-39 451 254 224 231Z',dark,'#494844',4);
 P('M257-42L472-31 439 241 230 222Z',twill,metal,2);
 P('M257-42L472-31 439 241 230 222Z',G(252,3,437,54,['#08090dcb','#bec9ff25','#14152780','#07080ba8']));
 for(let x of [284,344,408]){C(x,19,3,dark,metal,1);bolt(x+10,19,2)}
 C(402,-4,14,metal,dark,2);C(402,-4,11,'#a12a27');T('E',402,0,13,white);
 for(let y of [19,96,192])bolt(453-(y*.093),y,3.5);
 for(let x of [272,447])for(let y of [-17,212])bolt(x-(y>0?22:0),y,4);
 for(let i=0;i<2;i++){
   const x=297+i*60;
   C(x,0,17,dark,metal,1.5);R(x-6,-9,14,25,3,metal);R(x-4,(i?s.ambient:s.cool)?-12:6,10,8,1,yellow);
   T(i?'CABIN':'FAN',x,-22,8,white);hit(i?'lamps':'cool',x-19,-28,38,47,i?'Cabin lamp':'Cockpit fan');
 }
 const grid=[['drive','DRIVE',s.gearMode==='G'],['neutral','N',s.gearMode==='N'],['power','START',s.ignition],['reverse','REV',s.gearMode==='R'],['belt','BELT',s.harness],['cam','CAM',!s.cameraOff],['lights','LIGHT',s.lights],['lag','ALS',s.antiLag],['shift','SHIFT',s.shifterLight],['esc','ESC',s.esc],['sail','SAIL',s.sail],['fans','COOL',s.coolingFans],['display','DATA',s.dataHud],['dash','DIM',s.dimWheel],['launch','LC',s.launchArmed]];
 grid.forEach(([id,txt,on],i)=>{
   let j=Math.floor(i/3),x=289+i%3*48-j*4,y=51+36*j,col=[lime,pink,blue][i%3];
   R(x-17,y-22,34,9,3,col);T(txt,x,y-15,7.6,dark,'center','bold');
   C(x+2,y+3,13,'#000000c6');C(x,y,12,metal,dark,1);C(x,y,10.8,dark,col,1.4);
   C(x,y-2,8.7,on?G(x-3,y-11,x+3,y+6,[col,'#383636','#09080c']):G(x-3,y-12,x+6,y+5,['#615d61','#151418','#030406']));C(x-3,y-4,2,'#ffffff55');hit(id,x-16,y-23,32,35,txt);
 });
 for(let i=0;i<2;i++){
   let x=430-i*11,y=35+i*90;
   R(x-16,y,30,70,4,dark,metal);R(x-13,y+5,23,58,3,G(x-13,0,x+10,0,['#781619','#ff3722','#940c18']));
   for(let j=0;j<6;j++)R(x-11,y+9+5*j,18,2,1,'#670d0a');
   T(i?'CLEAR':'STOP',x,y+81,9,white);
   hit(i?'ack':'stop',x-17,y,32,76,i?'Clear limiters':'Neutral and release boost');
 }
 wheel(()=>{
  for(let sign of [-1,1]){
   ctx.save();ctx.scale(sign,1);
   P('M100-76L155-93 149-15 156 83 108 72Z',carbon,metal,2);
   for(let j=0;j<6;j++)C(128,-58+j*21,6,dark,'#797d83');ctx.restore();
   T(sign===1?'+':'−',sign*133,-36,17,white);hit(sign===1?'up':'down',sign*133-12,-56,24,38,sign===1?'Upshift':'Downshift',true);
  }
  const face='M-194-86Q-177-121-153-120L-117-115-90-134H90L117-115 153-120Q177-121 194-86L159-60Q114-80 115-48L115 58 134 90 115 113 82 87 30 105 0 115-30 105-82 87-115 113-134 90-115 58-115-48Q-114-80-159-60Z';
  P(face,twill,dark,6);P(face,G(-118,-133,34,85,['#73777e88','#303136ba','#111214e0','#252527ad']));
  P(face,null,'#6f7479',1.3);
  for(let d of [-1,1]){
    ctx.save();ctx.scale(d,1);
    const grip='M170-77C205-39 188 68 148 127';
    ctx.lineCap='round';
    P(grip,null,dark,42);P(grip,null,G(140,0,202,0,['#111114','#3b3e40','#616468','#41444a','#16161c']),37);
    P('M170-74Q207-18 152 128',null,'#ffffff26',4);
    P('M158-65Q175-22 156-11M160 26Q155 78 133 110',null,'#070609',3);
    for(let j=0;j<52;j++){let y=-59+j*3.6,x=185-((y+1)**2)*.0022;R(x-7,y,5,1,.5,'#11111638')}
    P('M119 41L151 47 142 90 121 82Z',twill,metal,1);
    for(let i=0;i<6;i++)R(119,43+i*5,13,2,1,metal);
    P('M107-6L177-6 173 37Q122 5 110 41Z',soft);
    P('M154-91L183-106 197-80 166-62Z',carbon);
    for(let i=0;i<4;i++)R(164+i*6,-86-i*4,3,9,1,metal);
    for(let i=0;i<5;i++)R(117,1+i*5,9,4,1,metal);
    for(let i=0;i<6;i++)bolt(95,-111+i*12,1.6);
    ctx.restore();
  }
  leds(-52,-123,11,10.4,3.7,s,app.SPEC.redlineRpm);
  /* WHEEL_TELEMETRY */
  for(const [id,x,y,col,txt,on] of [
    ['radio',-155,-98,white,'RA'],['fcy',-119,-85,yellow,'FCY',s.fcy],['bias',-99,-53,white,'BCR'],['flash',-99,-15,yellow,'FLA',s.flashUntil>s.time],['wipe',-93,29,violet,'WIPER',s.wiper],['neutral',-93,65,lime,'N',s.gearMode==='N'],
    ['boost',155,-98,'#ff9663','GT',s.boostHeld],['pit',119,-85,'#ff9663','PIT',s.pitLimiter],['confirm',99,-53,white,'OK'],['drink',99,-15,violet,'DRI',s.drinkUntil>s.time],['mark',93,29,white,'MARK',showMark],['fuel',93,65,lime,'FUEL',page===1]
  ])pod(id,x,y,col,txt,on);
  dial('tc',-52,69,18,lime,'PEDAL',s.tcLevel-1,10,true);
  dial('mode',0,94,17,white,'ENGINE',['wet','sport','race'].indexOf(s.driveMode),3,true);
  dial('energy',52,69,18,red,'STRATEGY',s.energyMode,3,true);
  C(0,35,23,dark,metal,2);C(0,35,20,yellow);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;T(i||12,28*Math.sin(a),38-28*Math.cos(a),8,i===(s.dialChoice||0)?red:white)}
  ctx.save();ctx.translate(0,35);ctx.rotate((s.dialChoice||0)*Math.PI/6);
  P('M-2-15L0-21 2-15Z',dark);ctx.restore();
  P('M-3 47L-6 41-2 35-5 29-11 30-6 23-4 25-2 20 0 27 5 34 10 32 10 27 13 31 11 36 7 37 4 40 8 48 3 48 0 42Z','#141316');
  P('M0 32L-10 33-12 39M1 35L-6 37-7 42',null,dark,2);hit('rotary',-24,11,48,48,'Data rotary',true);
 });
 q.finish(-130);
}
