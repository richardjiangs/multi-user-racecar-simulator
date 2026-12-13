
const vehicleFeatures={
 paint:'Papaya • exposed carbon',cabin:'Centre seat • sliding canopy',cover:'V10 bodywork',start:'Solus GT',
 intro:'Slide the canopy in Exterior. Set pedal reach in Cockpit. Use the steering wheel for power maps, TC, brake bias and the rear camera.',
 doorName:'Slide canopy',hinge:'364px 224px',doorTransform:'translate(-282px,-65px)',window:'40 0 785 344',
 shortcuts:[['driverDoor','Canopy'],['page','Data page'],['mode','Power map'],['cam','Rear camera'],['belt','Harness']],
 controls:a=>({fans:()=>a.setToggle('coolingFans'),mode:a.toggleRaceAero,tc:a.cycleTc,cam:a.toggleRearCamera,pit:a.togglePit,
 abs:()=>document.getElementById('absBtn').click(),bias:()=>document.getElementById('biasBtn').click(),
 page:()=>a.state.performancePage=(a.state.performancePage+1)%3,
 pedalForward:()=>a.adjustSeat(5),pedalBack:()=>a.adjustSeat(-5)})
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'solusgt',overview,79);
 const {P,C,R,G,T,metal,carbon,bolt,key,hit,wheel,dark,speed,gear,grip,stitch}=q;
 const orange='#ff891d',ice='#bde8ff',map=['WET','INTER','TRACK','RACE'][s.powerMode];
 const shade=G(0,-91,0,126,['#4c5960','#12171e','#040709','#172029']);
 if(overview){
   P('M-800-245H800V720H-800ZM-478-92L-253-211H253L478-92 0 100Z',carbon);
   P('M-302-106L-221-199H221L302-106',null,'#070c12',20);
   for(let side of [-1,1]){
     ctx.save();ctx.scale(side,1);P('M294-195L473-117 684-175 688-52 481-26Z',carbon,'#52626c',3);
     for(let i=0;i<6;i++)bolt(396+48*i,-117+6*i,4);
     P('M365-127L535-49 619-81',null,'#7d8d95',6);
     ctx.restore();
   }
   R(-129,-214,258,47,10,shade,dark,5);
   if(s.rearCamera&&app.rearCrop){
     ctx.drawImage(app.canvas,...app.rearCrop,-122,-211,244,41);
   }else T('R E A R   /   C A M',0,-183,13,ice);
   hit('cam',-129,-214,258,47,'Rear camera');
 }
 P('M-2100 16Q-411 2-247-62L-147-103Q0-118 147-103L247-62Q411 2 2100 16V1100H-2100Z',shade,dark,6);
 for(let side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   P('M139-101L310-80 664-37 684 52 510 18 294 6 166-36Z',carbon,'#54636f',2);
   P('M163-90L295-68 485-22 240-35Z',shade);
   P('M176-84L341-47 213-54Z',dark,'#6b7882',1.4);
   for(let j=0;j<7;j++)P('M'+(202+j*12)+' '+(-75+j*2.7)+'l9 '+(16-j*2),null,'#495460',3);
   P('M188-33L411 18 560 395 407 524 222 268Z',carbon,'#56616a',3);
   P('M230-21L401 26 466 233 348 163Z',shade);
   P('M195-18L375 191 404 496',null,orange,3);
   for(let j=0;j<7;j++)bolt(402+18*j,20+44*j,4);
   ctx.restore();
 }
 R(-140,-105,280,90,18,carbon,'#717b84',2);
 R(-115,-94,230,65,9,dark,'#59616a',2);
 for(let i=0;i<8;i++)P('M'+(-100+i*12)+' -85l14 11-14 12 14 11',null,'#475059',4);
 T('McLaren',53,-60,18,'white','center','bold');
 P('M74-75Q118-88 97-67Q100-78 74-75Z',orange);
 for(let side of [-1,1])bolt(side*127,-74,4);
 if(overview){
   P('M-197 186L-307 528-249 710H249L307 528 197 186Z',carbon,'#71848d',4);
   for(let a of [-1,1]){
     ctx.save();ctx.scale(a,1);
     P('M328 282L551 7 693 69 697 608 294 637Z',carbon,'#51626c',5);
     P('M368 306L541 97 602 104 479 358 409 495 344 491Z',shade,'#2d3e48',5);
     P('M388 420L502 195 601 107',null,'#687279',9);
     for(let i=0;i<17;i++)P('M'+(374+i*6)+' '+(394-i*12)+'l42 21',null,'#192029',6);
     R(382,461,55,74,6,metal,dark,4);C(409,486,17,dark,orange,4);
     P('M413 490L369 568 301 576',null,'#0d1015',22);
     stitch('M413 490L369 568 301 576','#81909a',3);
     for(let i=0;i<6;i++)bolt(327+44*i,296-49*i,6);
     ctx.restore();
   }
   q.pedal(-41,246-s.frontRecline*.57,2);
   T('PEDAL BOX    '+s.frontRecline+' mm',0,325,12,ice);
   key('pedalBack',-141,269,60,29,'− 5 mm');key('pedalForward',81,269,60,29,'+ 5 mm');
   for(let side of [-1,1]){
     ctx.save();ctx.scale(side,1);
     P('M8 650H296L242 462 164 348Q94 326 106 416L25 443Z',G(80,344,235,620,['#131619','#3a4146','#171c21']),dark,6);
     stitch('M249 629L198 488 143 366',orange,2);
     P('M100 640L49 539 96 375',null,s.harness?orange:'#6d4631',46);
     P('M240 492L51 547',null,s.harness?'#ed6818':'#693722',38);
     R(51,422,62,47,7,metal,dark,3);R(58,430,48,31,3,dark);
     for(let i=0;i<3;i++)R(61,435+9*i,43,4,1,metal);
     ctx.restore();
   }
   C(0,548,52,dark,metal,7);C(0,548,40,'#ad250c');T(s.harness?'RELEASE':'LATCH',0,553,13,'white');
   hit('belt',-115,453,230,144,'Harness');
 }
 const bank=(x,ids)=>{
   R(x-50,-19,100,246,12,carbon,'#606b77',2);
   for(let i of [-1,1])for(let j of [-9,217])bolt(x+40*i,j,3);
   ids.forEach(([id,name,on],i)=>{
     const y=15+i*53;
     R(x-36,y-13,72,29,5,dark,'#606972',1);C(x-21,y,10,metal);C(x-21,y,7,on?orange:'#333e45');
     T(name,x+10,y+3,9,on?'white':'#b8c3c8','center','bold');hit(id,x-37,y-16,74,33,name);
   });
 };
 bank(-289,[['driverDoor','CANOPY',s.doors.driver],['power','IGN',s.ignition],['belt','BELT',s.harness],['fans','FAN',s.coolingFans]]);
 bank(289,[['drive','D',s.gearMode==='G'],['neutral','N',s.gearMode==='N'],['reverse','R',s.gearMode==='R'],['esc','ESC',s.esc]]);
 wheel(()=>{
   for(let sign of [-1,1]){
    ctx.save();ctx.scale(sign,1);
    P('M108-75L136-116 164-107 175-50 140 9Z',metal,dark,4);
    P('M114-72L144-108 158-103 159-60Z',carbon);
    ctx.restore();
    T(sign===1?'+':'−',sign*146,-79,19,'white');hit(sign===1?'up':'down',sign*146-15,-111,30,45,'Shift '+(sign===1?'up':'down'),true);
   }
   P('M-173-65L-111-81-85-106H85L111-81 173-65 176 63 105 82 63 114H-63L-105 82-176 63Z',carbon,dark,6);
   P('M-133-49L-92-79-74-97H74L92-79 133-49 112 48 59 99H-59L-112 48Z',shade,'#697984',1.5);
   for(let d of [-1,1]){
     ctx.save();ctx.scale(d,1);
     P('M143-55Q189-68 186-26L179 39Q180 66 144 50L154 27 154-29Z',dark);
     grip('M136-64Q197-92 193-25L185 39Q183 88 133 63',orange);
     R(176,-45,31,10,4,orange);
     for(let i=0;i<3;i++)P('M170 '+(6+i*13)+'l7 5',null,'#46505a',2);
     bolt(96,-63);bolt(89,58);
     ctx.restore();
   }
   R(-89,-79,178,123,11,dark,metal,2);R(-82,-71,164,108,6,'#06111a');
   for(let i=0;i<15;i++)C((i-7)*10,-89,3.9,s.shifterLight&&s.rpm/app.SPEC.redlineRpm>.55+i*.029?(i<6?'#41ff89':i<11?'#ff5033':'#529fff'):'#323d47',dark);
   T(map,-48,-54,11,orange);T(Math.round(s.rpm)+' RPM',41,-54,11,ice);
   R(-78,-47,156,3,1,'#233843');R(-78,-47,156*s.rpm/app.SPEC.redlineRpm,3,1,orange);
   T(gear,-49,4,48,'#f6fcff','center','bold');T(speed,31,-5,35,'#f1fbff','center','bold');T('KM/H',31,8,10,ice);
   T(['TC '+s.tcLevel+'     BB '+s.brakeBias+'%     ABS '+(s.abs?'ON':'OFF'),'OIL '+Math.round(s.oilTempC)+'°    H₂O '+Math.round(s.waterTempC)+'°','AERO  '+Math.round(s.downforceN/9.81)+' kg    '+s.lateralG.toFixed(1)+' g'][s.performancePage],0,28,10,ice);
   hit('page',-82,-71,164,108,'Cycle data',true);
   const row=(x,list)=>list.forEach(([id,name,col,on],i)=>{
     const y=-48+i*43;
     C(x,y,14,dark,metal,2);C(x,y,10,col);C(x-3,y-4,4,'#ffffff77');T(name,x,y+23,8,on?col:'white','center','bold');
     hit(id,x-15,y-15,30,38,name,true);
   });
   row(-119,[['pit','PIT','#ffce24',s.pitLimiter],['cam','CAM',ice,s.rearCamera],['lights','LIGHT','#99de56',s.lights]]);
   row(119,[['abs','ABS','#ff6746',s.abs],['horn','HORN','#ffe553'],['bias','BB+','#658cfe']]);
   for(const [x,id,n,val,count,col]of [[-56,'mode','PWR',s.powerMode,4,orange],[56,'tc','TC',s.tcLevel-1,12,'#65d5ff']]){
     C(x,75,28,carbon,dark,3);
     for(let j=0;j<count;j++){const a=-2.35+4.7*j/(count-1);C(x+22*Math.sin(a),75-22*Math.cos(a),2,j===val?col:'#b3b4ba')}
     ctx.save();ctx.translate(x,75);ctx.rotate(-2.35+4.7*val/(count-1));C(0,0,16,dark,metal,2);R(-5,-16,10,28,4,col);ctx.restore();
     T(n,x,103,9,'white');hit(id,x-24,49,48,57,n,true);
   }
   P('M-26 70Q40 41 16 81Q18 58-26 70Z',orange);
 });
 q.finish(-105)
}
