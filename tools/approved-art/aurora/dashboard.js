
const vehicleFeatures={
 paint:'Porcelain • lacquered carbon',cabin:'Agil • floating instruments',cover:'Mjølner deck',start:'Aurora Agil',
 intro:'Tap either outer instrument or its matching wheel switch to turn it over. Z controls hybrid deployment. Use the bridge switches for aero and lift.',
 doorName:'Dihedral doors',hinge:'428px 217px',doorTransform:'matrix(.33,-.57,.64,.26,-5,0)',window:'225 -3 811 362',farPivot:'422px 211px',farOpen:'matrix(.092,-.56,.64,.35,-12,1)',
 shortcuts:[['leftDial','Left dial'],['rightDial','Right dial'],['hybrid','P2 motor'],['aero','Aero'],['spool','Pre-spool']],
 controls:a=>{
  const flip=k=>()=>a.state[k]=!a.state[k];
  return {leftDial:flip('agLeft'),rightDial:flip('agRight'),hybrid:a.toggleFuel,mode:a.cycleMode,pipe:a.toggleExhaust,
   spool:()=>a.setToggle('antiLag'),glow:()=>a.setToggle('ambient'),pedalForward:()=>a.adjustSeat(5),pedalBack:()=>a.adjustSeat(-5)}
 }
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'aurora',overview,129);
 const {P,C,R,G,T,metal,carbon,bolt,key,hit,wheel,dark,speed,gear,grip,stitch}=q;
 const ice='#62ccfe',gold='#e6bd8e',ivory='#e6f0f4',navy='#122432',bronze=G(-78,-55,88,67,['#885a42','#ffe0b6','#be895a','#f5d3ad','#755343']);
 const hide=G(0,-70,3,159,['#43607a','#19324a','#0f1a26','#060a0f']);
 P('M-2100 4L-325-57-100-40 195-66 416-55Q769-96 2100-20V1120H-2100Z',hide,dark,4);
 P('M-459-29L-227 88 137 61 292-34 515-51 868-68 936 157 470 185 308 142 178 240-340 196Z',carbon,'#4d6473',3);
 P('M192 14L361-32 762-54 850-8 678 67 457 121 297 101Z',dark,metal,3);
 P('M323-12L747-40 816-14 578 7 406 61 312 55Z',hide);
 P('M354 52L578 2 817-17',null,s.ambient?ice:bronze,3);
 stitch('M356 40L580-8 813-27',ice,1.6);
 for(let j=0;j<19;j++)P('M'+(426+j*9)+' 41l10-32',null,'#091520',2);
 P('M427 36L613-7 721-22 698-1 544 24Z',carbon,metal,1.3);
 for(let j=0;j<5;j++)P('M'+(614+j*15)+' -5l9-9',null,bronze,3);
 T('A U R O R A',558,57,15,ivory,'center','600');T('A G I L',559,75,10,gold);
 for(let x of [-252,233,766]){
   C(x,-17,40,carbon,metal,3);C(x,-17,33,dark,bronze,2);
   for(let i=0;i<12;i++){ctx.save();ctx.translate(x,-17);ctx.rotate(i*Math.PI/6);P('M2 3Q17-16 29-10L20-2Z',metal);ctx.restore()}
   C(x,-17,10,bronze,dark,2);C(x,-17,6,s.cool?ice:dark);
   if(x<300||overview)hit('cool',x-30,-47,60,60,'Climate');
   for(let j=0;j<32;j++){const a=j*Math.PI/16;C(x+36*Math.sin(a),-17+36*Math.cos(a),1,'#788897')}
 }
 if(overview){
   for(const x of [0,634]){
     ctx.save();ctx.translate(x,0);
     P('M-171 620L-154 340Q-136 294-99 324L0 416 99 324Q136 294 154 340L171 620Z',carbon,metal,3);
     P('M-121 637L-130 351-66 413H66L130 351 121 637Z',hide,ice,2);
     for(let j=-2;j<=2;j++){
       P('M'+(j*38-14)+' 609l1-115 13-56 13 56 1 115Z','#203749','#56778b',1.5);
       for(let i=0;i<13;i++)C(j*38,487+9*i,1.4,dark);
     }
     for(let sign of [-1,1]){
       ctx.save();ctx.scale(sign,1);stitch('M148 589L131 341 86 405',ice,2);
       P('M95 638L84 566 33 497 40 406',null,s.harness&&x===0?'#226899':'#111822',28);
       R(24,439,32,31,3,metal);R(28,444,24,19,2,dark);ctx.restore();
     }
     C(0,509,24,bronze);C(0,509,16,dark);T('Z',0,516,18,ice);
     ctx.restore();
   }
   hit('belt',-95,413,190,159,'Harness');
   for(let x of [-330,900]){
     P('M'+x+' 59l-26 353 62-83 25-218Z',hide,bronze,3);
     key(x<0?'driverDoor':'passengerDoor',x-7,139,49,55,'DOOR',s.doors[x<0?'driver':'passenger']);
   }
   q.pedal(-40,285-s.frontRecline*.36,2);
   key('pedalBack',-148,286,64,35,'− 5 mm');key('pedalForward',84,286,67,35,'+ 5 mm');
   T('PEDALS    '+s.frontRecline+' mm',0,360,12,ivory);
   for(let x of [-306,866]){
     ctx.save();ctx.translate(x,0);
     P('M-79 314L-19 246 65 290 82 524-66 534Z',carbon,metal,2);
     C(0,390,51,hide,bronze,4);
     for(let i=0;i<10;i++)for(let j=0;j<10;j++)if(Math.hypot(i-4.5,j-4.5)<5)C(i*9-40,349+j*9,3,dark);
     for(let j=0;j<7;j++)P('M-50 '+(475+j*8)+'l104-13',null,'#344656',4);
     ctx.restore();
   }
   P('M205 628L227 130 407 121 422 628Z',carbon,metal,4);
   for(let x of [229,399]){
     R(x,352,6,201,3,s.shifterLight?ice:'#424a58');
     for(let j=0;j<6;j++)bolt(x+3,361+35*j,3);
   }
   R(249,344,129,241,25,hide,bronze,3);
   stitch('M261 559V367H366V559',ice,2);
   for(let i=0;i<3;i++)key(['glow','cool','pipe'][i],270,386+48*i,86,35,['AMBIENT','COOL','EXHAUST'][i],[s.ambient,s.cool,s.exhaustValve][i]);
 }
 // Exposed yokes support the outboard rotating drums.
 for(const side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   P('M42-75L192-40 168-15 67 11Z',carbon,metal,3);
   P('M53-46H195',null,bronze,11);bolt(186,-46,5);ctx.restore();
 }
 for(const left of [true,false]){
   const x=left?-119:119,y=-51,k=left?'agLeft':'agRight',id=left?'leftDial':'rightDial';
   const now=performance.now(),track=app[k+'Flip']??={angle:0,time:now};
   const target=s[k]?Math.PI:0,step=(now-track.time)*.009;
   track.angle+=Math.sign(target-track.angle)*Math.min(step,Math.abs(target-track.angle));track.time=now;
   const t=Math.cos(track.angle);
   ctx.save();ctx.translate(x,y);ctx.scale(Math.max(.18,Math.abs(t)),1);
   C(0,0,52,dark,bronze,3);
   if(t>0){
     if(left)scaleDial(ctx,q,0,0,48,speed,400,50,5,{face:navy,needle:ice,tag:'km/h'});
     else scaleDial(ctx,q,0,0,48,s.boostBar,1.6,.4,5,{needle:gold,tag:'BAR',face:navy});
   }else{
     C(0,0,47,'#091722',metal,2);
     T(left?'OIL   /   WATER':'DEPLOY',0,-21,8,gold);
     T(left?Math.round(s.oilTempC)+'°  '+Math.round(s.waterTempC)+'°':s.hybrid?'V12 + P2':'V12',0,4,14,ice,'center','bold');
     T(left?'BRAKES '+Math.round(s.brakeTempC)+'°':Math.round(app.SPEC.peakPowerHp)+' bhp',0,23,9,ivory);
   }
   ctx.restore();
   hit(id,x-39,y-39,78,70,left?'Speed / temperatures':'Boost / hybrid');
 }
 C(0,-63,70,carbon,bronze,3);
 scaleDial(ctx,q,0,-63,66,s.rpm/1000,10,1,5,{face:'#0c1c2c',ink:ivory,limit:9,needle:'#ff6b38'});
 T('× 1000',0,-80,7,gold);T(gear,0,-42,14,ice,'center','bold');
 R(-28,-38,56,16,5,dark,bronze);T(speed+' km/h',0,-26,11,ivory);
 for(const a of [-1,1]){
   ctx.save();ctx.scale(a,1);
   P('M158 12L220 63 189 127 152 118 168 73Z',carbon,'#697c88',2);
   for(let j=0;j<4;j++)P('M171 '+(36+j*11)+'l24 15',null,metal,2);
   bolt(191,108,4);ctx.restore();
 }
 // Narrow floating centre bridge.
 P('M277-29L367-36 412 234 378 310 244 310 259 204Z',carbon,bronze,3);
 P('M308-16L341-18 383 225H266Z',hide,'#607583',2);
 const bridge=[['hybrid',s.hybrid?'P2 ON':'V12',s.hybrid],['spool','VGT',s.antiLag],['lift','LIFT',s.rideHeight],['aero',['AUTO','ATK','VMAX'][s.aeroMode],s.aeroMode],['esc','ESC',s.esc],['lights','LAMP',s.lights]];
 bridge.forEach(([id,text,on],i)=>{
    const x=295+62*(i%2),y=21+Math.floor(i/2)*49;
    C(x,y,20,dark,metal,2);C(x,y,14,bronze);R(x-5,y-15+(on?0:9),10,22,3,dark);
    C(x,y+(on?-10:10),3,on?ice:'#b8b6aa');T(text,x,y+29,9,on?ice:ivory);
    hit(id,x-23,y-19,46,45,text);
 });
 for(const [i,id] of ['reverse','neutral','drive'].entries())key(id,259+i*45,165,39,31,['R','N','D'][i],s.gearMode===['R','N','G'][i]);
 key('driverDoor',246,212,65,26,'L DOOR',s.doors.driver);key('passengerDoor',324,212,65,26,'R DOOR',s.doors.passenger);
 wheel(()=>{
   const rim='M-107-91Q-74-104 0-104Q74-104 107-91C141-72 158-12 137 46L96 109Q0 130-96 109L-137 46Q-158-12-107-91Z';
   P(rim,null,dark,33);P(rim,null,carbon,25);stitch(rim,ice,1.6);
   R(-7,-117,14,27,3,ice);
   for(let a of [-1,1]){
     ctx.save();ctx.scale(a,1);
     P('M81-30L91-78 111-69 104 42 81 56Z',metal,dark,3);
     grip('M117-78Q161-17 126 55',ice);
     P('M20-32L122-36 130-14 87 22 49 77 14 98 26 25Z',carbon,metal,2);
     P('M47 35L116-11 87 21 34 81Z',bronze);
     P('M55 30L97 14 62 39Z',dark);
     ctx.restore();
     T(a<0?'−':'+',a*99,-53,17,dark);hit(a<0?'down':'up',a*99-13,-72,26,33,a<0?'Down':'Up',true);
     lathe(ctx,q,86*a,-9,20,'FLIP',s[a<0?'agLeft':'agRight'],ice);
     hit(a<0?'leftDial':'rightDial',86*a-21,-31,42,42,'Flip '+(a<0?'left':'right'),true);
   }
   P('M-49-24L0-43 49-24 38 25 0 53-38 25Z',hide,bronze,2);
   P('M-23-15H23L19 13 0 29-19 13Z',dark,metal,2);
   P('M-14-9H14L-7 10H12L0 17-14 12 7-6H-14Z',metal);
   hit('horn',-36,-24,72,57,'Horn',true);
   lathe(ctx,q,-54,61,20,'START',s.ignition,'#fc6620');hit('power',-76,39,44,44,'Start / stop',true);
   lathe(ctx,q,54,61,20,s.driveMode.toUpperCase(),true,ice);hit('mode',32,39,44,44,'Drive mode',true);
 });
 q.finish(-133);
}
