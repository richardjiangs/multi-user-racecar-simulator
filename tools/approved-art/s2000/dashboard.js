const vehicleFeatures={
 intro:'Tap the digital speed for mph. Trip cycles the odometer and trip A or B. The red start button, roof rocker and six-speed gate are live.',doorName:'Roadster doors',hinge:'445px 156px',doorTransform:'skewY(12deg) scaleX(.29)',
 paint:'Spa yellow · five-spoke alloys · retractable soft top',cabin:'Amber arc tachometer · short throw six-speed · twin roll hoops',cover:'coil cover',start:'Honda VTEC',
 shortcuts:[['roof','Fabric roof'],['spec','AP1 / AP2'],['units','km/h / mph'],['trip','Trip display'],['reset','Zero trip'],['power','Start / stop']],
 controls:a=>{
  const s=a.state;
  a.ap1={status:a.el.engineStatus.textContent,brand:document.querySelector('.brand p').textContent};
  document.getElementById('wingBtn').hidden=true;
  function set(n){a.setGear('G',n);s.manualHold=1.4}
  return {spec:()=>a.toggleRaceAero(),roof:()=>a.setToggle('heat'),units:()=>s.mphDash=!s.mphDash,trip:()=>s.odo=((s.odo||0)+1)%3,
   reset:()=>{if(!s.odo)s.odo=1;s['trip'+s.odo]=s.distanceM},lamp:()=>a.setToggle('ambient'),
   ...Object.fromEntries([1,2,3,4,5,6].map(n=>['g'+n,()=>set(n)]))};
 },
 update:a=>{const s=a.state;
  if(document.body.classList.contains('view-exterior'))a.el.exteriorArt.querySelector('[data-ex-roof]').style.opacity=s.heat?'0':'1';
  if(a.ap2Displayed!==s.ap2){
    a.ap2Displayed=s.ap2;
    document.querySelector('.panel-engine h2').textContent=s.ap2?'F22C1 · 2.2 L':'F20C · 2.0 L';
    document.querySelector('.panel-exterior h2').textContent=s.ap2?'Exterior · AP2':'Exterior · AP1';
    document.querySelector('.brand p').textContent=s.ap2?'F22C1 · 2,157 cc · 8,200 rpm · close-ratio six-speed · rear-wheel drive':a.ap1.brand;
    a.el.engineStatus.textContent=s.ap2?'2.2 L DOHC VTEC · 237 PS at 7,800 rpm · 220 Nm · VTEC at 6,000 rpm':a.ap1.status;
  }}
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'s2000',overview,118),{P,C,R,T,G,bolt,key,vent,grip,hit,stitch,wheel,metal,dark,gear,speed,finish}=q;
 const black=G(0,-140,0,240,['#58575b','#27272c','#111216','#28252a']),red=G(-35,49,-11,253,['#50151a','#b63030','#601417']),gold=s.ignition?s.ap2?'#a3ddff':'#ffab43':'#694c32';
 
 P('M-1120-32Q-591-108-275-65L-200-69Q-153-144-62-148L107-146Q166-138 198-80Q673-115 1133-44V648H-1120Z',black);
 P('M-780 32Q-476-6-221 56L183 37Q603-40 1080 30V255H-780Z',red);
 P('M235-54Q592-90 1000-24L972 68 424 95 244 67Z',black,dark,3);
 stitch('M431 103L987 73','#ee665f',2);
 function jet(x,y){C(x,y,33,dark,metal,4);C(x,y,27,null,'#49474c',2);for(let i=-2;i<=2;i++){let a=Math.sqrt(600-i*i*96);P('M'+(x-a)+' '+(y+i*10)+'h'+(2*a),null,'#7b7a7b',3)}R(x-4,y-11,8,22,3,metal)}
 jet(-337,-21);jet(324,-19);jet(805,-20);
 P('M-222-41Q-180-134-87-139H86Q161-135 219-40L168 61-160 61Z',black,'#747278',2);
 R(-161,-124,322,102,30,'#08090a','#424047',4);R(-151,-117,302,86,23,'#271c14');
 for(let i=0;i<=90;i++){
   const x=-133+2.96*i,y=-82-16*Math.sin(i*Math.PI/90);
   R(x,y,2.25,16,0,i*100<s.rpm&&s.ignition?(i*100>=app.SPEC.redlineRpm-800?'#ff4927':gold):i>=(app.SPEC.redlineRpm-800)/100?'#60231b':'#493123');
   if(i%10===0)T(i/10,x,y-4,10,gold);
 }
 T(s.ignition?Math.round(speed*(s.mphDash?.621371:1)):'—',-10,-43,33,gold,'center','700');T(s.mphDash?'mph':'km/h',27,-43,8,gold);hit('units',-44,-78,92,45,'Switch speed units');
 const trip=s.odo||0,d=Math.max(0,s.distanceM-(trip?s['trip'+trip]||0:0))*(s.mphDash?.000621371:.001);
 T(['ODO','TRIP A','TRIP B'][trip],93,-64,8,gold);T(d.toFixed(trip?1:0).padStart(6,'0'),93,-46,13,gold);hit('trip',54,-75,84,44,'Trip display');
 T('C',-133,-46,8,gold);T('H',-60,-46,8,gold);for(let i=0;i<10;i++)R(-126+6*i,-59,4,14,0,i<s.waterTempC/13?gold:'#503628');
 if(s.shifterLight&&s.rpm>app.SPEC.redlineRpm*.9)T('SHIFT',91,-83,9,'#ff3430');
 T('VTEC',-97,-65,8,s.vtec>.5?'#ff5227':'#885232');
 key('reset',112,-28,49,19,'RESET');
 C(-197,-12,23,metal);C(-197,-12,19,G(-197,-32,-197,2,['#ff5c51','#a8000b']));T('ENGINE',-197,-14,7);T('START',-197,-4,8);hit('power',-222,-35,50,47,'Engine start / stop');
 key('lights',-225,20,52,25,'LIGHTS',s.lights);key('spec',-223,49,51,23,s.ap2?'AP2':'AP1',s.ap2);
 C(196,-11,23,metal);C(196,-11,19,black);T(Math.round(s.seatTempC)+'°',196,-7,11);hit('cool',171,-34,50,46,'Air conditioning');
 key('cool',170,19,52,25,'A/C',s.cool);key('lamp',170,48,53,23,'LAMP',s.ambient);
 R(257,25,224,63,8,dark,'#53545b',2);R(264,31,209,50,4,black,'#424447',1.6);T('S2000',367,64,20,'#c7cbcd');P('M332 72h66',null,metal,2);
 P('M545 111L887 91 865 199 573 214Z',red,'#421311',2);R(663,118,96,16,6,dark);R(670,122,81,6,3,metal);
 stitch('M-590 88L-260 100M559 121L874 101','#ff7877',1.5);
 key('roof',277,90,83,26,s.heat?'TOP UP':'TOP DOWN',s.heat);
 key('neutral',365,90,70,26,'NEUTRAL',gear==='N');
 P('M251 122H448L504 632H196Z',black,'#555659',3);
 P('M282 136H420L441 292H254Z','#0c0d12',metal,3);
 const gates=[[1,287,157],[2,287,244],[3,327,157],[4,327,244],[5,367,157],[6,367,244],['R',407,244]];
 for(const [n,x,y]of gates){
  P('M'+x+' '+y+'V201H327',null,'#484952',5);C(x,y,13,gear===n?'#902321':dark,metal,1.4);T(n,x,y+4,11);hit(n==='R'?'reverse':'g'+n,x-17,y-16,34,32,'Select '+n);
 }
 const [,gx,gy]=gates.find(([n])=>n===gear)||[0,327,201];
 P('M330 201L'+gx+' '+gy,null,metal,9);C(gx,gy,17,metal,dark,2);C(gx,gy,12,'#daddde');T(gear,gx,gy+4,12,'#8c1717');
 
 if(overview){
  for(const x of [0,660]){
   const hoop='M'+(x-115)+' 531V302C'+(x-115)+' 144 '+(x+115)+' 144 '+(x+115)+' 302V531';
   P(hoop,null,dark,42);P(hoop,null,black,32);P(hoop,null,'#6d6563',3);
   R(x-139,313,278,281,35,'#110e11','#543337',4);
  }
  for(const dir of [-1,1]){
   ctx.save();ctx.translate(330,0);ctx.scale(dir,1);
   P('M573 46L628 0 717 343 694 605 508 592 518 312 569 104Z',black,'#555057',4);
   P('M519 110L597 82 666 408 578 429Z',red,'#191115',3);
   P('M528 178L618 153 624 186 544 230Z',black,metal,3);
   C(602,342,42,dark,metal,3);
   for(let j=-4;j<=4;j++){const radius=Math.sqrt(34*34-64*j*j);P('M'+(602-radius)+' '+(342+j*8)+'h'+(2*radius),null,'#616062',2)}
   ctx.restore();
  }
  q.pedal(-69,162,3);seat(ctx,q,0,246,'#a22d30','#e0554f','road',s);seat(ctx,q,660,246,'#a22d30','#e0554f','road',s);
  for(const x of[0,660]){
   P('M'+(x-68)+' 309q68 26 136 0',null,'#5e1e22',3);
   stitch('M'+(x-60)+' 301q60 23 120 0','#ee7272',1.6);
   T('S2000',x,292,14,'#f09788','center','700');
  }
  R(282,340,150,222,21,red);stitch('M297 358H416V542H297Z','#de7871');
  R(329,354,53,13,5,dark,metal,2);C(357,360,4,metal);
  P('M241 463l22-148',null,metal,15);P('M251 382l11-74',null,'#323236',22);
 }
 for(const x of (overview?[-286,931]:[-209,520])){R(x-35,85,70,22,9,dark);R(x-28,89,59,9,4,metal);hit(x<0?'driverDoor':'passengerDoor',x-34,80,68,34,'Latch')}
 wheel(()=>{grip('M0-139A139 139 0 1 1-.1-139Z','#d14d46');
  for(let a of[-90,90,180]){ctx.save();ctx.rotate(a*Math.PI/180);P('M-28-41L-17-132H17L28-41Z',metal,dark,2);for(let j=0;j<3;j++)C(0,-75-j*18,6,dark);ctx.restore()}
  C(0,0,63,black,dark,3);C(0,0,54,null,'#47454c',1.6);
  R(-19,-21,38,32,8,dark,metal,3);P('M-12-17l3 24m21-24L9 7M-10-6H10',null,metal,4);T('SRS AIRBAG',0,36,6);hit('horn',-46,-42,92,86,'Horn',true)
 });finish(-148)
}
