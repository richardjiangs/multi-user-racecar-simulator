
const vehicleFeatures={
 paint:'Liquid silver • scarlet',cabin:'Tuatara • red leather',cover:'rear clamshell',start:'Tuatara',
 intro:'Use the portrait display for fuel, lift, aero and climate. Tap the instrument panel to swap pressure and temperature readings. Z switches the fuel map.',
 doorName:'Butterfly doors',hinge:'418px 213px',doorTransform:'matrix(.305,-.542,.685,.285,0,0)',window:'240 -14 802 369',farPivot:'428px 209px',farOpen:'matrix(.073,-.54,.6,.34,-26,2)',recline:'599 279',
 shortcuts:[['fuel','Fuel map'],['cluster','Cluster page'],['mode','Drive mode'],['lift','Nose lift'],['aero','Rear wing']],
 controls:a=>({fuel:a.toggleFuel,mode:a.cycleMode,pipe:a.toggleExhaust,
  cluster:()=>a.state.sscTemp=!a.state.sscTemp,glow:()=>a.setToggle('ambient'),heat:()=>a.setToggle('heat'),lag:()=>a.setToggle('antiLag'),
  spine:()=>a.setToggle('shifterLight'),chairUp:()=>a.adjustSeat(-2),chairDown:()=>a.adjustSeat(2),launch:a.armLaunch})
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const q=station(ctx,w,h,s,app,'tuatara',overview,119);
 const {P,C,R,G,T,metal,carbon,bolt,key,hit,wheel,dark,speed,gear,grip,stitch}=q;
 const scarlet='#ed3139',ice='#8bd8ff',ruby=G(0,-48,4,143,['#671019','#db3038','#8b1524','#3b050d']),hide=G(-6,-100,6,145,['#47484c','#252528','#0a0d12','#181a21']);
 const frac=s.rpm/app.SPEC.redlineRpm;
 P('M-1900-6L-439-65-67-56 398-76 722-69 950-50 1900-12V1100H-1900Z',hide,dark,6);
 P('M-474-57L-228-61-162-18 161-28 347-52 807-56 969-11 835 137 363 194-246 169Z',carbon,'#555a5f',3);
 P('M365-35L795-40 898-5 778 91 445 128Z',ruby,dark,4);
 stitch('M388-23L793-29 876-3 772 80 448 113','#ff8585',1.7);
 for(let j=0;j<5;j++)for(let i=0;i<18;i++){
   const x=460+i*16+(j%2)*7,y=1+j*16-i*.55;
   C(x,y,5.3,'#f57e7a');C(x,y-1,5,'#210a0f');
 }
 P('M363 96L733 70 873 38 805 103 428 159Z',carbon,metal,2);
 T('T U A T A R A',594,113,14,'#dbe2ed','center','bold');
 P('M-430-16L-280-8-144 76M410 138L783 92 935 4',null,s.ambient?'#ff675b':'#8a1420',4);
 for(let x of [-248,221,816]){
   ctx.save();ctx.translate(x,-1);
   P('M-42-33L40-25 24 37-23 31Z',metal,dark,3);
   P('M-36-28L35-21 20 31-20 25Z',dark);
   for(let i=0;i<6;i++)P('M'+(-29+2*i)+' '+(-23+i*8)+'l'+(60-4*i)+' 5',null,'#59616b',3);
   R(-12,-3,25,6,2,metal);ctx.restore();
   if(overview||x<300)hit('cool',x-29,-29,58,58,'AC vent');
 }
 if(overview){
   for(let x of [-334,875]){
     ctx.save();ctx.translate(x,0);
     P('M-60 29L60 53 46 433-16 538-64 438Z',carbon,metal,2);
     P('M-61 43L60 72 53 173-60 130Z',ruby,dark,2);
     for(let j=0;j<7;j++)P('M-53 '+(243+j*5)+'l89 13',null,'#45474b',2);
     R(-31,176,39,19,4,dark,metal);R(-27,181,30,7,1,metal);
     stitch('M-54 55L52 81','#f96a73');
     P('M-42 76L43 104 25 131-41 94Z',metal,dark,3);
     P('M-38 186L44 203 35 231-40 208Z',hide,metal,3);
     C(-7,329,45,dark,metal,2);
     for(let i=0;i<10;i++)C(-7,329,3+i*4,'transparent','#404854',1.5);
     ctx.restore();hit(x<0?'driverDoor':'passengerDoor',x-48,69,94,70,'Door');
   }
   for(let x of [0,610]){
     ctx.save();ctx.translate(x,0);
     P('M-202 540L-195 182-108 145 106 145 185 202 210 572Z',G(0,185,0,489,['#030608','#090e13','#2c323a']),'#272c33',4);
     for(let j=0;j<23;j++)P('M'+(-145+12*j)+' 291l'+(-22+2*j)+' 168',null,'#191e23',4);
     P('M-172 539L-144 274H130L164 538',null,'#941524',3);
     if(x===0){for(let v of [-28,22])R(v-6,200,12,92,4,metal);q.pedal(-42,267,2)}
     else {P('M-128 167H143L94 220H-82Z',carbon,metal,2);R(-27,181,65,9,3,metal);}
     ctx.restore();
   }
   for(let x of [0,628]){
     ctx.save();ctx.translate(x,337+(x===0?s.frontRecline*1.7:0));
     for(let z of [-1,1]){
       ctx.save();ctx.scale(z,1);
       P('M0 310H144L159 47Q137-13 107 0L54 83H0Z',G(0,0,158,35,['#5f080e','#921928','#f03339','#5f0a11']),dark,5);
       stitch('M119 298L133 22 68 105','#f78b8b',2);
       P('M0 309H84L73 92H0Z',hide);
       for(let j=0;j<9;j++)P('M0 '+(111+21*j)+'l73 12',null,'#600b10',3);
       for(let i=0;i<10;i++)for(let j=0;j<13;j++)C(5+i*7,120+j*13,1.3,'#020407');
       ctx.restore();
     }
     if(x===0&&s.harness)P('M-130 12L102 206 103 248',null,'#11151a',32);
     R(84,189,41,65,8,metal,dark,3);R(90,201,29,23,4,'#ba1726');ctx.restore();
   }
   hit('belt',-120,378,242,200,'Seat belt');
   P('M184 625L205 307 248 194 406 193 436 353 447 625Z',carbon,metal,4);
   R(261,304,122,292,33,hide,'#3c424a',4);
   C(321,498,50,metal);C(321,498,43,dark);C(321,498,33,hide,'#090b0f',3);
   for(let a of [-1,1])stitch('M'+(321+a*83)+' 362v242',scarlet,2);
   for(let i of [-1,1]){
     const x=322+i*92;
     R(x-8,342,16,202,7,dark,metal,2);
     for(let j=0;j<7;j++)R(x-4,349+27*j,8,21,3,s.shifterLight?(s.gearMode==='G'&&j===s.curGear-1?scarlet:ice):'#323842');
     hit('spine',x-18,342,36,202,'Spine light');
   }
   R(275,561,93,35,5,carbon,metal,2);T('LAUNCH',321,583,11,s.launchArmed?scarlet:'white');
   hit('launch',275,561,93,35,'Launch');
   key('chairUp',276,320,90,34,'UPRIGHT');key('chairDown',276,365,90,34,'RECLINE');
   T('SEAT    '+s.frontRecline+'°',321,425,12,ice);
 }
 // Faceted stitched binnacle and single blue display.
 P('M-211 3L-194-93-137-130H129L184-110 202-9 160 50H-163Z',hide,'#606773',3);
 stitch('M-195-25L-181-89-130-119H124L176-101 187-32',scarlet,2);
 P('M-178-85L-138-106H133L167-85 147 12H-157Z',G(0,-106,0,12,['#132c4d','#050b18','#153b54']),dark,6);
 for(let i=0;i<=90;i++){
    const a=(196+148*i/90)*Math.PI/180,col=i>=82?'#ff4743':ice;
    ctx.save();ctx.translate(0,-15);ctx.rotate(a);
    R(77,-1,7,3,1,s.rpm>=100*i?col:'#304961');R(68,-.7,i%10===0?9:4,1.4,.3,col);
    if(!(i%10)){ctx.translate(59,0);ctx.rotate(-a);T(i/10,0,4,11,col,'center','bold')}
    ctx.restore();
 }
 T(gear,0,-40,23,'white','center','bold');T(speed+' km/h',0,-20,16,ice,'center','bold');
 for(const [x,tag,value,part]of [[-117,s.sscTemp?'WATER':'BOOST',s.sscTemp?Math.round(s.waterTempC)+' °C':s.boostBar.toFixed(2)+' bar',s.sscTemp?s.waterTempC/130:s.boostBar/1.6],[111,s.sscTemp?'OIL':'RPM',s.sscTemp?Math.round(s.oilTempC)+' °C':Math.round(s.rpm),s.sscTemp?s.oilTempC/150:frac]]){
   T(tag,x,-72,10,ice);T(value,x,-53,13,'white');R(x-26,-43,52,4,1,'#33445d');R(x-26,-43,52*Math.min(1,part),4,1,ice);
 }
 hit('cluster',-147,-98,292,78,'Boost / temperatures');
 // Portrait touch panel with independent indicators.
 P('M262-55L386-62 423-21 427 184 392 264H262L227 176 234-19Z',carbon,metal,4);
 R(246,-40,162,285,17,dark,'#5d6370',2);
 R(253,-32,148,267,10,G(251,-30,380,225,['#232d3c','#121a24','#050a14']));
 T('S S C',279,-11,11,'white','center','bold');T(s.driveMode.toUpperCase(),363,-11,10,ice);
 P('M258-1H396',null,scarlet,2);
 for(const [i,[id,title,on]]of [
   ['fuel',s.e85?'E85':'91 AKI',s.e85],['lag','ANTI-LAG',s.antiLag],['lift','NOSE LIFT',s.rideHeight],['aero',s.aeroAuto?'AUTO':'WING MAX',!s.aeroAuto],
   ['driverDoor','L DOOR',s.doors.driver],['passengerDoor','R DOOR',s.doors.passenger],['heat','HEAT',s.heat],['cool','COOL',s.cool],
   ['lights','LIGHTS',s.lights],['glow','CABIN',s.ambient]
 ].entries()){
   const x=260+i%2*69,y=6+Math.floor(i/2)*36,col=on?(id==='heat'?scarlet:ice):'#a6b4c5';
   R(x,y,64,32,3,on?'#213b53':'#18212c','#324454');
   ctx.save();ctx.translate(x+32,y+10);P(['M-6 6V-7H2V6M-7 6H4M-4-3H0M3-3Q10 10 7-5','M-8 3L-7-6H7V3L1 6ZM-4-2H4','M-7 6V-5M-11-1L-7-6-3-1M0 5L3-1H9V6Z','M-10-2H10L6 2H-7ZM0 1V7','M6 6H-6V-2L0-6H6ZM-4 0H1','M-6 6H6V-2L0-6H-6ZM4 0H-1','M-6 6Q-9 3-6-6M0 6Q-3 3 0-6M6 6Q3 3 6-6','M0-7V7M-7-4L7 4M-7 4L7-4','M0-6Q13 0 0 6ZM-7-4H-2M-7 0H-2M-7 4H-2','M-8-6H8L4 0H-4ZM0 2V6M-4 2L-8 6M4 2L8 6'][i],null,col,1.5);ctx.restore();
   T(title,x+32,y+27,9,col);hit(id,x,y,64,32,title);
 }
 ['reverse','neutral','drive'].forEach((id,i)=>key(id,260+i*46,192,42,32,['R','N','D'][i],['R','N','G'][i]===s.gearMode));
 wheel(()=>{
   const rim='M-105-92Q-83-119 0-119Q83-119 105-92C167-31 149 56 88 115H-88C-149 56-167-31-105-92Z';
   P(rim,null,'#040608',34);P(rim,null,hide,26);stitch(rim,scarlet,2);
   for(let sign of [-1,1]){
     ctx.save();ctx.scale(sign,1);
     P('M103-16L69-89 96-79 117-22 98 51 78 60Z',metal,dark,3);
     grip('M116-75Q157-18 119 59',scarlet);
     P('M23-31L121-43 131-9 84 34 65 106 25 107 34 32Z',carbon,metal,2);
     P('M47 29L117-11 100 14 59 49 45 106H30Z',metal);
     P('M52 55L68 45 56 96 46 100Z',dark);
     P('M111-44L120-40 123-17',null,scarlet,6);
     ctx.restore();
     T(sign===1?'+':'−',sign*91,-59,17,dark,'center','bold');hit(sign===1?'up':'down',sign*91-13,-81,26,39,'Shift '+(sign===1?'up':'down'),true);
   }
   R(-60,-130,120,21,6,dark,'#495567',2);
   for(let i=0;i<12;i++)R(-54+9*i,-126,7,12,3,frac>.54+i*.038?(i<6?'#63ff95':i<9?'#ffbb13':'#f83737'):'#273138');
   P('M-36 41L0 68 36 41 20 99H-20Z',carbon,metal,2);
   for(let i=0;i<4;i++)P('M-16 '+(75+5*i)+'h32',null,'#4e5358',2);
   P('M-50-19L-35-39H35L50-19 40 25 0 59-40 25Z',hide,dark,3);
   P('M-20-17H20L18 10 0 27-18 10Z',dark,metal,2);
   for(let i=0;i<4;i++)for(let j=0;j<3;j++)R(i*8-16,j*7-14,8,7,0,(i+j)%2?'white':'#11151a');
   T('SSC',0,16,8,'white');hit('horn',-40,-29,80,75,'Horn',true);
   for(const [id,x,y,name,on] of [['esc',-82,-13,'ESC',s.esc],['pipe',82,-13,'EXH',s.exhaustValve],['mode',-78,59,'MODE',true],['power',78,59,'START',s.ignition]]){
     C(x,y,18,dark,metal,2);C(x,y,14,id==='power'?ruby:carbon,on?scarlet:'#60717b',2);
     T(name,x,y+3,8,'white','center','bold');hit(id,x-18,y-18,36,36,name,true);
   }
 });
 q.finish(-130);
}
