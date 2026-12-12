const vehicleFeatures={
 intro:'Click the exposed gate to shift. For a manual restart, switch on the pumps and magneto, then press the starter. Tap the speedometer to zero the trip counter.',
 doorName:'Roof-hinged gullwing doors',nearSide:'passenger',hinge:'530px 78px',
 doorTransform:'translate(-8px,-4px) scale(1,-.27)',
 paint:'Silver Elektron body · wire wheels · twin right-side exhausts',
 cabin:'Red tartan upholstery · four-spoke timber rim · Veglia tachometer · offset five-speed gate',
 start:'M 196 S straight-eight',cover:'bonnet',
 shortcuts:[['pump','Fuel pumps'],['mag','Magneto'],['starter','Starter'],['neutral','Neutral'],['driverDoor','Left gullwing'],['passengerDoor','Right gullwing']],
 controls:app=>{
   const s=app.state;s.slrPump=s.ignition;s.slrMag=s.ignition;
   const ignition=app.setIgnition;
   app.setIgnition=on=>{
     if(on)s.slrPump=s.slrMag=true;
     ignition(on);
   };
   const byId=id=>document.getElementById(id);
   byId('wingBtn').textContent='Aero trim';
   byId('aeroBtn').title='Simulator aero trim';
   byId('shifterLightBtn').textContent='Gate lamp';
   byId('startSwitchBtn').textContent='Quick ignition';
   byId('startBtn').addEventListener('click',()=>{s.slrPump=s.slrMag=true;});
   for(const id of ['wingBtn','aeroBtn'])byId(id).addEventListener('click',()=>app.showToast(s.aeroAuto?'Automatic aero trim.':'Trim held fixed.'));
   byId('blipBtn').addEventListener('click',()=>app.showToast(s.ignition?'Throttle blip · Bosch direct injection':'Ignition off.'));
   byId('coldStartBtn').addEventListener('click',()=>app.showToast('Straight-eight cold-start flare.'));
   function toggle(key){s[key]=!s[key];if(!s[key]&&s.ignition)app.setIgnition(false);}
   function starter(){if(!s.slrPump||!s.slrMag){app.showToast('Switch on the fuel pumps and magneto before cranking.');return;}
     if(!s.ignition)app.setIgnition(true);else app.showToast('Straight-eight already running.');}
   const choose=n=>{app.setGear('G',n);s.manualHold=1.4;};
   return {pump:()=>toggle('slrPump'),mag:()=>toggle('slrMag'),starter,
    g1:()=>choose(1),g2:()=>choose(2),g3:()=>choose(3),g4:()=>choose(4),g5:()=>choose(5),
    trip:()=>{s.slrTrip=s.distanceM;app.showToast('Trip counter returned to zero.');},
    rheostat:()=>{s.slrDialLight=!s.slrDialLight;},
    window:()=>app.setToggle('heat'),mapLight:()=>app.setToggle('ambient'),
    gateLight:()=>app.setToggle('shifterLight'),axle:()=>app.toggleFuel(),
    power:()=>{if(s.ignition){app.setIgnition(false);s.slrMag=false;}else starter();},
   };
 },
 update:app=>{
   const s=app.state;
   if(s.ignition)s.slrPump=s.slrMag=true;
   if(s.slrTrip>s.distanceM)s.slrTrip=0;
   if(document.body.classList.contains('view-exterior')){
     app.el.exteriorArt.querySelector('[data-sidelight]').setAttribute('transform',s.heat?'translate(-49 5)':'');
   }
 }
};
function drawCockpit(ctx,w,h,s,app,overview=false){
 const {P,C,R,T,G,bolt,wheel,hit,stitch,finish}=cabinDrawing(ctx,w,h,s,app,'slr300',overview,107);
 const leather=G(-35,-170,43,295,['#4e141c','#ad393c','#69171e','#361018','#7c2529']);
 const edge=G(-70,54,-47,284,['#4c1017','#a13a3e','#701f24','#3e1016']);
 const steel=G(336,-51,358,50,['#717778','#eeefe8','#989d9e','#c7c7c3','#606267']);
 const aluminium=G(10,-108,50,97,['#585853','#bec0b8','#898d89','#d2d1c7','#777a75','#b9b8af']);
 const chrome=G(-31,-34,27,38,['#595953','#eee9d7','#969b96','#444945','#d3d1c4']);
 const wood=G(-135,-130,155,124,['#4d311f','#bb874f','#785332','#ca985c','#795232','#ac7545']);
 const cream=s.slrDialLight?'#ffe8af':'#e4ddbf',black='#202321',speed=Math.abs(s.speedMps)*3.6;
 if(overview){
   P('M-498-239H1100V51L888-25 793-166Q739-201 531-199L-193-197Q-252-196-278-164L-385-10-490 14Z','#381b1d','#0d1012',5);
   P('M-400-12L-291-170Q-265-209-187-208H635Q775-213 804-168L900-25',null,chrome,16);
   P('M-399-12L-290-168Q-264-204-187-204H658Q769-207 799-165L890-21',null,'#39393a',6);
   P('M-311-90Q133-127 809-92L852-58H-367Z',aluminium,'#7e8585',2);
   P('M-292-83l174-29m245 17 194-12m-577 18 98 2m334-12 111 8',null,'#3f4344',4);
   R(237,-198,12,37,4,aluminium);R(161,-174,161,31,12,chrome,'#232826',2);
   R(166,-169,151,21,7,G(0,-169,0,-148,['#9cafb7','#d4d1c4','#504c44']));
 }
 P('M-1190-58Q-630-97-245-70L-175-68Q-156-65-147-111Q-139-151-80-154L56-152Q112-152 135-104Q144-79 172-76L405-87Q713-114 1150-57V566H-1190Z',leather,'#5d433a',2);
 stitch('M-930-62Q-600-83-239-62L-173-60Q-149-62-138-106Q-130-143-78-146L55-144Q109-143 127-101Q136-72 167-68L454-81Q767-103 1069-58','#ca9a82',1.3);
 const fascia='M-637-26Q-432-42-182-50Q-142-53-132-100Q-122-140-78-143L58-142Q102-143 123-99Q137-50 173-51L511-65Q627-71 696-39L718-1 706 59Q504 67 332 62L164 75Q-12 105-185 75L-613 85Z';
 P(fascia,aluminium,'#351d1b',4.1);P('M-620 81l427-9q187 27 351-1l169-16q230 8 369-1',null,chrome,3);
 P('M-182-49Q-141-54-128-103Q-116-138-78-139L58-138Q103-138 121-96Q138-49 174-49L522-63Q649-70 691-34',null,chrome,4);
 P('M-127-102Q-110-140-78-138H64Q104-136 119-100Q66-127 13-124L-50-127Q-104-126-127-102Z','#322a2ad0');
 P('M432-63Q490-73 509-78L649-74 711-58',null,'#c56967',3.6);
 P('M-158 50Q-137-39-63-5Q3-61 61-6Q144-35 150 41Q139-13 79 13L28 38-45 20Q-121-23-158 50Z','#fff6d645');
 function dial(x,y,rad,max,num,unit,value,{start=138,span=264,blackFace=false,tacho=false,counter=false}={}){
   ctx.save();ctx.translate(x,y);
   const bezel=G(-rad,rad,rad*.85,-rad,['#303235','#c5cac8','#626663','#fffae8','#a6a8a0','#56575b','#fcf7df']);
   C(1,2,rad+5,'#353132','#62655f',1);C(0,0,rad+4,bezel,'#ddd9c7',1);C(0,0,rad+.5,'#31312c','#525650',1);
   C(0,0,rad-2,blackFace?'#17191a':black,'#858474',1.2);
   C(0,0,rad-6,null,'#6d6c5e',.65);
   const nt=num*4;
   for(let i=0;i<=nt;i++){const a=(start+span*i/nt)*Math.PI/180,maj=i%4===0,rr=rad*(maj?.73:.82);
     P('M'+Math.cos(a)*rr+' '+Math.sin(a)*rr+'L'+Math.cos(a)*(rad-7)+' '+Math.sin(a)*(rad-7),null,cream,maj?1.35:.7);
     if(maj){const n=tacho?i/4:Math.round(max*i/nt),rr=rad*.66;T(n,Math.cos(a)*rr,Math.sin(a)*rr+rad*.067,rad*(rad<30?.206:counter?.164:.193),cream);}
   }
   if(tacho){T('VEGLIA',0,rad*.43,rad*.12,cream);T('GIRI × 1000',0,-rad*.47,rad*.095,cream);}
   else if(!counter)T(unit,0,rad*.46,rad*.158,cream);
   if(counter){const a=Math.max(0,Math.floor((s.distanceM||0)/1000)).toString().padStart(6,'0').slice(-6);
     R(-rad*.45,-rad*.29,rad*.9,rad*.21,1,'#141510','#7c7a69',.7);[...a].forEach((n,i)=>T(n,rad*(-.365+i*.148),-rad*.122,rad*.148,cream));
     const trip=Math.floor(Math.max(0,s.distanceM-(s.slrTrip||0))/100).toString().padStart(4,'0').slice(-4);
     C(0,0,rad*.51,null,'#b6a887',.65);R(-16,6,32,10,1,'#171716','#8d886f',.65);
     for(let i=0;i<4;i++)T(trip[i],-11+i*7.3,14,7.2,i===3?'#f4b398':cream);
     T(unit,5,rad*.82,rad*.117,cream);}
   const a=(start+span*Math.min(1,Math.max(0,value/max)))*Math.PI/180;
   ctx.save();ctx.rotate(a);P('M'+(-rad*.17)+' -1.8L'+(rad*.82)+' 0 '+(-rad*.17)+' 1.8Z',cream,'#a49a80',.5);ctx.restore();
   C(0,0,rad*.097,bezel,'#6a675c',1);
   ctx.beginPath();ctx.arc(0,0,rad-3,0,Math.PI*2);ctx.clip();
   P('M-63-17Q-19-62 43-56L57-14Q20-32-22 34Z',G(-20,-47,26,21,['#adcfdf4b','#b4c6d51a','#ffffff05']));
   if(s.slrDialLight)C(0,0,rad-6,null,'#ffca625a',2);
   ctx.restore();
 }
 dial(-60,-77,53,11000,11,'',s.rpm,{start:-83,span:333,tacho:true,blackFace:true});
 dial(63,-77,53,300,10,'km/h',speed,{start:109,span:284,counter:true});
 dial(-104,9,26,120,3,'ÖL °C',s.oilTempC);dial(1,-9,26,120,3,'WASSER',s.waterTempC);dial(106,9,26,6,3,'ÖL at',s.ignition?Math.min(6,1.2+s.rpm/2100):0);
 hit('trip',24,-113,78,72,'Reset trip odometer');
 function switchKnob(x,y,label,on,key){
   C(x,y,11,chrome,'#66685e',1.4);C(x,y,8,'#343936','#40433e',1);
   P('M'+(x-3)+' '+(y+4)+'l'+(on?3:-5)+' '+(on?-13:11),null,chrome,5);
   C(x+(on?0:-8),y+(on?-9:15),5,'#272a27','#a9aa9d',1.3);
   T(label,x,y+28,7,'#323631','center','600');hit(key,x-20,y-19,40,46,label);
 }
 P('M166-31q97-22 229-15 34 3 38 43-6 34-38 37l-225 4Z',steel,'#5e615b',1.5);
 switchKnob(191,-7,'PUMPS',s.slrPump,'pump');switchKnob(247,-11,'MAGNETO',s.slrMag,'mag');
 C(301,-13,13,chrome,'#5d6059',1);C(301,-13,9,'#3f3d34','#a49e85',1);T('STARTER',301,12,7,black);hit('starter',281,-33,40,46,'Starter motor');
 switchKnob(350,-15,'LAMPS',s.lights,'lights');switchKnob(402,-17,'DIALS',s.slrDialLight,'rheostat');
 for(const [x,y]of [[-173,-14],[-156,59],[144,47],[450,-48],[600,-45],[698,38]])bolt(x,y,3.5);
 // The passenger has a separate map light. The two pulls operate the
 // side glass and the cowl vent, using the simulator's cabin states.
 for(const [x,y,k,label,on] of [[-215,-1,'window','FENSTER',s.heat],[-158,0,'cool','LUFT',s.cool],[477,-9,'mapLight','KARTE',s.ambient]]){
   C(x,y,13,chrome,'#4c4a40',2);
   C(x,y,9,'#282520');
   if(on)P('M'+x+' '+y+'l-6 9',null,chrome,7);
   C(x-(on?6:0),y+(on?9:0),8,chrome,'#404342',1.4);
   T(label,x,y+29,7,black,'center','600');hit(k,x-20,y-20,40,52,label);
 }
 P('M521-38l97-4q21 3 15 19l-17 12-90 3Z',steel,'#444645',1.4);
 R(531,-30,83,12,5,s.ambient?'#ffe893':'#626461',chrome,1.2);
 hit('mapLight',519,-45,120,39,'Map lamp');
 if(s.ambient)P('M529-17L614-22 767 218 377 207Z',G(531,-22,554,191,['#ffec8e88','#ffd68a04']));
 // Deep twin wells separated by the curved transmission casing.
 P('M-466 82Q-182 64 0 92L153 72 240 333 296 621H-512Z',G(0,72,19,480,['#1c1013','#341c1d','#201819','#190f10']));
 P('M255 70L717 52 860 91 882 606 328 634 360 320Z',G(0,51,14,461,['#1e1011','#442324','#2e1718','#180c10']));
 P('M-180 84Q-2 110 175 78M272 72Q477 53 698 58',null,'#180c0c',8);
 P('M-70 66L-16 120 49 118 91 68',chrome,'#443d3c',3);
 C(0,107,38,steel,'#35353a',2.4);
 for(let i=0;i<3;i++){
   const x=-76+i*59,y=188+(i===1?20:0)-(i===1?s.throttle:i===2?s.brake:0)*18;
   P('M'+(x-12)+' 98Q'+(x-15)+' 150 '+x+' '+y,null,chrome,9);
   R(x-13,y-19,26,42,5,steel,'#302a29',2);
   for(let j=0;j<6;j++)P('M'+(x-10)+' '+(y-14+j*6)+'h20',null,'#353939',2.1);
 }
 P('M-840 50Q-550 6-261 59Q-205 71-188 130L-158 319-122 628H-916Z',edge,'#43151a',3);
 P('M-450 65Q-316 54-260 71L-209 128-175 301-160 567',null,'#a64948',4);
 stitch('M-448 70Q-320 61-261 76L-214 131-182 302-167 571','#bb7871');
 P('M704-40Q801-67 1090-41L1136 619H760L790 233Q763 99 692 59Z',edge,'#38191a',3);
 P('M704-39Q791 67 824 182L824 613',null,'#bc5b59',4);
 P('M692 65L565 92 493 95Q459 88 453 108Q472 124 536 116L695 86Z',edge,'#381419',2.4);
 for(const [x,y,k,label,on]of[[-216,80,'driverDoor','Left gullwing',s.doors.driver],[495,75,'passengerDoor','Right gullwing',s.doors.passenger]]){
   ctx.save();ctx.translate(x,y);ctx.rotate(on?-.55:-.12);
   R(-43,-8,85,18,8,'#31151a',chrome,2.8);R(-34,-7,67,10,4,steel);
   bolt(-35,0,3.8);bolt(35,0,3.8);ctx.restore();
   hit(k,x-45,y-16,90,35,label);
 }
 P('M140 102Q188 64 265 97L314 155 391 437 453 605H144Q84 280 140 102Z',edge,'#2d1215',3);
 P('M152 116Q185 90 250 110L289 153 359 500 211 536 150 286Z','#35181a','#b75b56',3);
 P('M162 130L253 108 285 141 306 240 203 255 180 205Z',steel,'#441c1b',3);
 P('M174 151L263 129M181 166L267 143',null,'#5b5d5a',2);
 stitch('M145 115Q186 72 260 101L300 157 378 466','#e09184',1.6);
 // Exposed five-speed scissor gate, sliding rails, bell-crank and lever.
 P('M155 175L279 143Q293 145 296 164L321 274 302 294 187 325Q172 325 168 303L146 203Z',steel,'#3b3638',2.3);
 P('M164 191L270 161 293 264 187 292Z','#252523',chrome,5);
 for(const [x,y] of [[159,191],[281,159],[180,308],[308,280]])bolt(x,y,5);
 for(const d of ['M174 194l94-24','M188 286l98-27','M164 200l18 77','M277 177l18 71']){
   P(d,null,'#20211f',9);P(d,null,chrome,6);P(d,null,'#f3ecd5',1.2);
 }
 P('M166 176Q179 131 162 118l-12 10 1 26Z',steel,'#4d4745',1.5);C(157,127,6,s.shifterLight?'#fff3c3':'#555a58');
 hit('gateLight',138,105,40,57,'Gate light');
 if(s.shifterLight)P('M156 132L149 224 267 189Z','#fdf0a621');
 const gear=s.gearMode==='G'?s.curGear:s.gearMode;
 const gates=[['1','g1',184,201],['3','g3',219,192],['5','g5',253,183],['R','reverse',200,269],['2','g2',234,260],['4','g4',268,251]];
 for(let i=0;i<3;i++)P('M'+(184+i*34)+' '+(201-i*9)+'l17 69',null,chrome,6);
 P('M192 236l67-17',null,'#9da29a',6);
 for(const [px,py,change]of[[178,223,1],[277,197,-1],[192,248,1],[283,225,-1]]){
   P('M'+px+' '+py+'l'+25*change+' -4',null,'#292821',10);
   P('M'+px+' '+py+'l'+25*change+' -4',null,steel,7);
   bolt(px,py,4.4);
 }
 for(const[n,k,x,y]of gates){C(x,y,10,String(gear)===n?'#872329':'#272a29',chrome,1.5);T(n,x,y+4,10,cream,'center','600');hit(k,x-14,y-13,28,26,'Gear '+n);}
 T('N',224,230,9,'#f4e8c9');hit('neutral',210,213,27,28,'Gate neutral');
 const selected=gates.find(([n])=>String(gear)===n),[x,y]=selected?selected.slice(2):[225,226];
 ctx.save();ctx.translate(x,y);
 // High bright ball with the shift pattern etched on its crown.
 P('M-2-8L-6-28-1-51 4-83 10-86 8-53 7-33 5-9Z',steel,'#333330',1.5);
 C(1,-17,4.9,chrome,'#615d55',1);bolt(1,-17,2.4);
 const ball=ctx.createRadialGradient(3,-91,1,7,-87,16);
 ['#f7f2dc','#d5d2c4','#787871','#2b2c2a','#b3ab94'].forEach((v,i)=>ball.addColorStop(i/4,v));
 C(7,-87,16,ball,'#332e2a',1);P('M0-92v10m7-10v10m7-10v10M0-87h14',null,'#59523e',.85);
 ctx.restore();
 if(overview){
   // Buckets with a recessed check insert and curved, piped bolsters.
   for(const x of[-28,588]){
     const shell=G(x-187,380,x+181,380,['#330b10','#9e363b','#571217','#a44341','#580d12','#aa3939','#330c0d']);
     P(`M${x-169} 602Q${x-203} 416 ${x-136} 309q20-61 53-65 92-17 165 0 37 1 56 69 55 99 33 289Z`,shell,'#2f1014',4);
     const d=`M${x-113} 568l18-204 29-91q56-20 129 0l32 91 21 204q-122 29-229 0Z`;P(d,'#a34542','#391619',3);
     ctx.save();ctx.clip(new Path2D(d));
     for(let i=-6;i<=6;i++){
       const v=x+i*24;
       P(`M${x+i*13} 253L${v} 587`,null,'#351c22c5',5);
       for(let j of[-6,5,8])P(`M${x+i*13+j} 253L${v+j} 587`,null,j===8?'#ca7366':'#411619',1.7);
     }
     for(let j=261;j<=589;j+=22){
       P(`M${x-127} ${j}q124 24 256 0`,null,'#2b171cbc',6);
       for(let k of[-7,-4,6])P(`M${x-127} ${j+k}q124 24 256 0`,null,k===6?'#d18474':'#381619',1.3);
     }
     ctx.restore();
     for(let t of[-1,1]){
       P(`M${x+t*127} 573Q${x+t*119} 337 ${x+t*73} 266`,null,'#6d1c20',7);
       stitch(`M${x+t*129} 572Q${x+t*121} 339 ${x+t*78} 265`,'#d5867c',1.5);
     }
     P(`M${x-148} 464q130 24 295-5`,null,'#312b29',22);
     R(x-14,458,34,27,4,steel,'#44342e',2);
     R(x-9,463,24,17,2,s.harness?'#615a4b':'#793334');
     hit('belt',x-110,438,220,62,'Seat belt');
   }
   P('M218 401L329 373 353 460 238 491Z',steel,'#443a33',2);
   for(const [x,y] of [[226,410],[323,383],[343,452],[244,480]])bolt(x,y,3);
   ctx.save();ctx.translate(285,429);ctx.rotate(-.24);
   T('ACHSANTRIEB',0,-14,10,black,'center','600');T(s.corsa?'2.76 : 1':'3.11 : 1',0,9,16,black);
   T(s.corsa?'LE MANS':'STANDARD',0,27,9,black);ctx.restore();
   hit('axle',219,385,125,90,'Toggle Le Mans axle');
 }
 wheel(()=>{C(0,0,136,null,'#453121',13);C(0,0,136,null,wood,10);C(0,0,139,null,'#ca9c69',1.25);C(0,0,133,null,'#73502d',1.6);
   for(let j=0;j<4;j++){
     ctx.beginPath();ctx.arc(0,0,132.5+j*2,.1+j*.7,4.1+j*.7);ctx.strokeStyle=j%2?'#fbc27b63':'#56281083';ctx.lineWidth=.85;ctx.stroke();
   }
   for(const a of[-139,-44,46,135]){ctx.save();ctx.rotate(a*Math.PI/180);
     P('M-12-8L-6-127Q0-137 7-127L12-8Z',chrome,'#4b514a',1.1);
     P('M-6-32l1-80q4-10 10 0l1 80q-5 7-12 0Z','#9e262b','#6d3830',1.2);P('M-4-34l1-77',null,'#dd7472',1.2);
     bolt(0,-121,2.4);ctx.restore();}
   C(0,0,24,chrome,'#575b52',1.7);C(0,0,13,'#363a35','#8b8b7e',1);C(0,0,5,'#1c211e','#d2cdbb',1);
   P('M0-12L2-1 11 6 0 2-11 6-2-1Z','#d6d4c9','#716c62',.5);
   hit('horn',-25,-25,50,50,'Horn push',true);
 });finish(-154);
}
