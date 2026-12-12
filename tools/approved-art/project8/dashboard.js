const vehicleFeatures={
 intro:'Tap the centre screen for engine, chassis or lap data. TRACK PACK installs the harness hoop and increases wing incidence.',doorName:'Front doors',hinge:'420px 158px',doorTransform:'skewY(11deg) scaleX(.35)',
 paint:'SVO orange · forged split spokes · carbon aero',cabin:'Pistolshift · twin binnacles · configurable dynamics',cover:'V8 cover',start:'Supercharged V8',
 shortcuts:[['pack','Track Pack'],['mode','Drive mode'],['page','Touch Pro'],['valve','Active exhaust'],['lift','Nose lift'],['lap','Lap clock']],
 controls:a=>({pack:()=>a.toggleRaceAero(),mode:()=>a.cycleMode(),page:()=>a.state.p8=((a.state.p8||0)+1)%3,valve:()=>a.toggleExhaust(),heat:()=>a.setToggle('heat'),lamp:()=>a.setToggle('ambient'),lap:()=>a.state.p8=2,resetTrip:()=>a.state.tripBase=a.state.distanceM}),
 update:a=>{if(!document.body.classList.contains('view-exterior'))return;const el=a.el.exteriorArt,t=a.state.raceAero;
 el.querySelector('[data-cage]').style.opacity=t?1:0;el.querySelector('[data-ex-wing]').setAttribute('transform','rotate('+(t?-12:0)+' 1035 111)');el.querySelector('[data-ex-body]').style.transform=a.state.rideHeight===1?'rotate(.7deg) translateY(-13px)':'none'}
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'project8',overview,117),{P,C,R,T,G,bolt,key,vent,grip,hit,stitch,wheel,metal,carbon,dark,gear,speed,finish}=q;
 const amber='#ff904a',leather=G(0,-134,0,148,['#616365','#282a2d','#15191e','#38393b','#181a1e']),pack=s.raceAero;
 P('M-1200-32Q-531-118-203-85Q-42-202 161-102L214-86Q683-126 1160-40V650H-1200Z',leather);
 P('M-850-34Q-448-98-211-64L-166-21 164-26 211-67Q593-109 1122-31L1094 34 467 69 166 90-246 45-959 23Z',carbon,metal,2);
 stitch('M-766-60Q-511-110-204-74Q-46-185 161-91L214-73Q682-114 1055-48',amber,1.5);
 P('M-559 11L-175 41 176 64 545 29 998 6',null,s.ambient?amber:metal,4);
 P('M-192-84Q-25-193 182-91L169-3Q-14 27-179-7Z',dark,'#77797b',3);
 for(let i=0;i<2;i++){
  ctx.save();ctx.translate(i?91:-91,-68);
  C(0,0,59,metal);C(0,0,55,dark,'#16191c',3);C(0,0,50,null,'#515d63',1.3);
  for(let j=0;j<=40;j++){let a=(143+6.35*j)*Math.PI/180;
   ctx.save();ctx.rotate(a);R(42,-.7,j%5?5:10,1.7,.2,i&&j>=35?'#fc523d':'#ccdbe2');ctx.restore();
   if(!(j%5))T(i?j/5:j*8,34*Math.cos(a),34*Math.sin(a)+3,8,'white')}
  ctx.save();ctx.rotate((143+254*Math.min(1,i?s.rpm/8000:speed/320))*Math.PI/180);P('M-9-3L49 0-9 3Z','#ff4922');ctx.restore();C(0,0,6,metal);
  T(i?'x1000':'km/h',0,31,7);ctx.restore();
 }
 T(gear,0,-82,20,'white');T(speed,0,-55,18);T(pack?'TRACK':'SV',0,-35,8,amber);
 hit('resetTrip',-130,-111,81,85,'Zero trip');
 for(const x of[-317,222,343,742])vent(x,-70,107,35);
 P('M198-28H465L428 218 259 215Z',metal,dark,2);
 P('M206-24H456L417 209 266 209Z',dark);
 R(221,-19,221,104,5,G(230,-19,440,85,['#333e48','#14202c','#061017']));
 const page=s.p8||0;
 T(['DYNAMIC   •   V8','CHASSIS','LAP TIMER'][page],331,-1,10,amber);
 const rows=[['BOOST','OIL','RPM'],['LATERAL','DOWNFORCE','HEIGHT'],['LAST','BEST','TRIP']][page],vals=[[(s.boostBar||0).toFixed(2)+' bar',Math.round(s.oilTempC)+'°',Math.round(s.rpm)],[s.lateralG.toFixed(2)+' g',Math.round(s.downforceN)+' N',s.rideHeight>0?'LIFT':'STD'],[s.lap.lastMs?(s.lap.lastMs/1000).toFixed(2):'–',s.lap.bestMs?(s.lap.bestMs/1000).toFixed(2):'–',(Math.max(0,s.distanceM-(s.tripBase||0))/1000).toFixed(2)+' km']][page];
 rows.forEach((n,i)=>{let x=258+i*73;T(n,x,22,7);T(vals[i],x,45,12,'white');R(x-29,55,58,3,1,i===page?amber:'#62707d')});
 hit('page',223,-18,217,96,'Touch Pro pages');
 key('pack',239,88,99,27,'TRACK PACK',pack,false,amber);key('mode',340,88,79,27,s.driveMode.toUpperCase(),true,false,amber);
 for(const [i,id,label,on]of [[0,'heat','HEAT',s.heat],[1,'cool','A/C',s.cool],[2,'lamp','CABIN',s.ambient]]){
  const x=277+i*59;C(x,147,24,metal);C(x,147,19,dark);T(label,x,150,8,on?amber:'white');C(x,132,2,amber);hit(id,x-23,125,46,46,label)}
 C(181,19,21,metal);C(181,19,17,'#8a221c');T('START',181,21,7);hit('power',161,-1,40,40,'Start / stop');
 P('M243 183H430L489 636H197Z',carbon,metal,2);
 for(const[i,k,n] of [[0,'reverse','R'],[1,'neutral','N'],[2,'drive','D']])key(k,263,187+i*30,40,28,n,(gear===n||i===2&&+gear>0));
 P('M321 279L303 233 314 188Q339 176 369 190L355 257 372 280Z',leather,metal,3);
 R(315,193,42,16,7,metal);T('S V',335,205,8,dark);hit('drive',310,185,55,82,'Pistolshift drive');
 key('valve',374,197,46,31,'EXH',s.exhaustValve);key('lift',374,231,46,31,'LIFT',s.rideHeight>0);
 
 P('M554 78L864 45 813 157 585 171Z',leather,'#13171d',2);
 R(647,81,78,13,4,dark);R(651,82,70,5,2,metal);
 stitch('M563 86L839 57',amber);
 R(593,-24,146,39,5,metal,dark,2);R(596,-21,140,33,4,dark);
 T('PROJECT',651,1,13,'#c4d0d6');T('8',703,5,25,amber,'center','700');
 for(let i=0;i<4;i++)P('M'+(605+i*5)+' -12l-4 14',null,i<2?'#b4c4ce':amber,2);
 
 if(overview){
  for(const side of[-1,1]){
   ctx.save();ctx.translate(339,0);ctx.scale(side,1);
   P('M494 42L678-22 742 165V623H516L568 369Z',leather,'#4f5257',4);
   P('M525 94L654 47 695 232 590 256Z',carbon,metal,3);
   P('M552 178L679 141 681 180 563 218Z',dark,'#5e6162',3);
   stitch('M565 226L693 184',amber,2);
   R(602,291,80,151,22,carbon,'#454549',3);
   for(let i=0;i<6;i++)P('M609 '+(328+i*13)+'h64',null,'#5d6567',2);
   ctx.restore();
  }
  q.pedal(-51,159,2);
  if(pack)P('M-211 576L-182 335L856 554M-207 543L861 329V586',null,'#b26d36',21);
  else for(let x of [-125,562])R(x,333,305,271,48,leather);
  seat(ctx,q,0,252,'#464549',amber,pack?'SV':'road',s);seat(ctx,q,697,252,'#464549',amber,pack?'SV':'road',s);
  for(const x of[0,697]){
   T('S V',x,284,14,amber,'center','700');
   for(const d of[-1,1]){
    P('M'+(x+78*d)+' 360l'+(d*29)+' 53 '+(-d*17)+' 129',null,'#181c20',14);
    stitch('M'+(x+78*d)+' 360l'+(d*29)+' 53 '+(-d*17)+' 129',amber,1.6);
   }
  }
  R(251,358,167,238,27,leather,metal,2);stitch('M263 574V384H406V574',amber);
  key('esc',265,302,67,36,'DSC',s.esc);key('lap',338,302,66,36,'LAP');
 }
 for(const x of (overview?[-279,934]:[-212,506])){P('M'+(x-35)+' 68l72-6-12 13-48 7Z',metal);hit(x<0?'driverDoor':'passengerDoor',x-38,53,76,39,'Door latch')}
 wheel(()=>{
  for(const x of[-116,116]){R(x-13,-104,26,88,7,metal);T(x<0?'−':'+',x,-78,16,dark);hit(x<0?'down':'up',x-16,-108,32,88,'Paddle',true)}
  grip('M-99 99A141 141 0 1 1 99 99Q0 189-99 99Z',amber);R(-6,-148,12,26,3,amber);
  P('M-136-14L-54-27 54-27 136-14 117 17 54 22 22 128-21 128-50 22-116 18Z',metal);
  P('M-58-27Q0-71 58-27L51 21 0 66-51 21Z',leather,dark,2);
  P('M-40 38L-16 117H16L40 38 0 76Z',carbon,'#646c73',2);
  C(0,0,30,'#7b1912',metal,3);C(0,0,25,'#941b14','#d9a29a',1);
  P('M-13-3L-17-13-8-10Q0-14 8-10L17-13 13-3 12 7 6 16H-6L-12 7Z',metal);
  P('M-11-5L-4-3-6 1ZM11-5L4-3 6 1ZM-5 5H5L0 10Z',dark);
  T('AIRBAG',0,40,6);hit('horn',-41,-35,82,70,'Horn',true);
  key('page',-122,-15,58,30,'INFO',false,true);key('mode',64,-15,58,30,'MODE',false,true);T('SV',0,111,10,'white');
 });finish(-143)
}
