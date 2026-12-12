const firm=s=>s.firm??(s.driveMode==='race');
const vehicleFeatures={
 intro:'Use the silver paddles to shift. The two wheel switches adjust the dampers and exhaust. Tap the right display to cycle gauges.',
 doorName:'Both doors',hinge:'415px 162px',doorTransform:'skewY(10deg) scaleX(.33)',
 paint:'Titanium grey · exposed carbon · swan-neck wing',cabin:'GTD · titanium paddles · SYNC 4 · RECARO',cover:'blower cover',start:'5.2 L V8',
 shortcuts:[['track','Track mode'],['susp','Dampers'],['sound','Exhaust'],['pages','Gauges'],['bypass','Bypass valve'],['aero','Wing']],
 controls:a=>({
  track:()=>a.toggleFuel(),mode:()=>a.cycleMode(),pages:()=>a.state.screen=((a.state.screen||0)+1)%3,
  sound:()=>a.toggleExhaust(),susp:()=>{a.state.firm=!firm(a.state);a.showToast(a.state.firm?'Dampers firm':'Dampers softened')},
  bypass:()=>a.setToggle('antiLag'),fan:()=>a.setToggle('coolingFans'),launch:()=>a.armLaunch(),
  dial:()=>{const g=a.state.gearMode;a.setGear(g==='G'?'R':g==='R'?'N':'G',1)}
 }),
 update:a=>{
  if(!document.body.classList.contains('view-exterior'))return;
  const art=a.el.exteriorArt,s=a.state;
  art.querySelector('[data-ex-wing]').setAttribute('transform','rotate('+(-16*s.aeroDeploy)+' 1040 99)');
  art.querySelector('[data-ex-body]').style.transform='translateY('+(s.e85?9:0)+'px) rotate('+(s.rideHeight===1?.7:0)+'deg)';
 }
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'mustanggtd',overview,124),{P,C,R,T,G,bolt,key,vent,grip,hit,stitch,wheel,metal,carbon,dark,gear,speed,finish}=q;
 const frost='#a6ecff',line=s.e85?'#ff6c43':'#49bbff', suede=G(0,-117,0,179,['#4d5155','#20242a','#14171d','#303741','#101115']);
 const read=(v,x,y,n=10,c=frost)=>T(v,x,y,n,c,'center','700');
 // Split brow, narrow passenger shelf, turned alloy vent blades.
 P('M-1170-49Q-510-126-211-114L498-97Q729-118 1180-68V660H-1170Z',suede);
 P('M-966-49L-221-89 533-69 1033-68 922 35 484 61 404 99 220 105 122 52-389 15Z',carbon,'#0e1117',4);
 stitch('M-939-77Q-599-111-217-101L510-86Q837-104 993-84','#bed2df',2);
 P('M-713 5L168 54 227 97H412L473 66 936 33',null,metal,6);
 P('M484 70L943 35M-708 14L-163 45',null,line,2);
 for(const x of [-295,792]){P('M'+x+' -67h87l-14 60h-65Z',dark,metal,3);vent(x+12,-61,59,46)}
 R(555,-38,154,44,2,metal,dark,3);R(558,-35,148,37,2,dark);T('M U S T A N G',607,-12,10);read('GTD',680,-10,17,'#eee');
 
 // Joined glass with separate driver cluster and inward-angled centre touchscreen.
 P('M-181-145H169L185-136 490-120Q504-119 501-104L489 3Q489 15 476 15L176 8H-181Q-193 8-193-4V-132Q-193-145-181-145Z',dark,'#737984',3);
 const glass=G(0,-140,0,8,['#142e43','#001325','#081019']);
 R(-185,-137,357,136,7,glass,'#263645');
 const rpm=s.ignition?s.rpm:0;
 read(s.e85?'TRACK':'GTD',-147,-117,12,line);T('RPM  × 1000',-74,-118,8);
 read(Math.round(rpm),138,-116,13);
 for(let i=0;i<16;i++)R(-32+i*6,-125,4,6,1,rpm>4300+i*210?(i<9?frost:'#ff471b'):'#35404a');
 for(let i=0;i<80;i++){
   const x=-164+4*i,y=-86-Math.min(i,23)*1.05;
   P('M'+x+' '+y+'h3l-3 13h-3Z',rpm>100*i?(i>71?'#ff4f22':i>=64?'#ffe356':line):i>71?'#612721':'#223748');
   if(i%10===0)read(i/10,x,y+26,11,i>=70?'#ff7654':'#eee');
 }
 read(8,156,-84,11,'#ff6945');
 read(speed,-58,-35,36,'white');T('km/h',-8,-39,10);
 P('M28-74H81L73-30H20Z','#102841',line,2);read(gear,50,-39,35);
 read(s.driveMode.toUpperCase(),117,-55,10);read(s.esc?'ESC':'ESC OFF',119,-36,9,s.esc?frost:'#ff924c');
 for(let i=0;i<2;i++){const x=i?-166:-139;R(x,-49,17,38,3,'#142836');R(x,-12-(i?s.throttle:s.brake)*35,17,(i?s.throttle:s.brake)*35,2,i?frost:'#fa6654');T(i?'GAS':'BRK',x+9,-4,7)}
 P('M187-129L493-114 482 8 189 2Z',glass,'#253443');
 const page=s.screen||0;
 const rows=[
  [['BOOST',s.boostBar.toFixed(2),'bar',2],['OIL',Math.round(s.oilTempC),'°C',150],['COOLANT',Math.round(s.waterTempC),'°C',130]],
  [['BRAKES',Math.round(s.brakeTempC),'°C',900],['LATERAL',s.lateralG.toFixed(2),'g',2],['AERO',Math.round(s.downforceN),'N',7500]],
  [['WING',Math.round(s.aeroDeploy*100),'%',100],['EXHAUST',Math.round(s.egtC),'°C',1000],['TORQUE',Math.round(s.torqueNm),'Nm',900]]
 ][page];
 T(['ENGINE','CHASSIS','OUTPUT'][page]+'    /    GTD',204,-104,11,'white','left','bold');
 for(let i=0;i<3;i++)C(434+i*13,-101,3,page===i?line:'#36516b');
 rows.forEach(([label,v,u,max],i)=>{
   const x=242+i*94;
   for(let j=0;j<26;j++){
    const a=2.48+j*.18;
    P('M'+(x+31*Math.cos(a))+' '+(-51+31*Math.sin(a))+'l'+(4*Math.cos(a))+' '+(4*Math.sin(a)),null,Math.abs(v)/max>j/26?line:'#415468',3);
   }
   read(v,x,-47,16,'white');T(u,x,-35,9);T(label,x,-15,9);
 });
 hit('pages',190,-118,290,117,'Gauge pages');
 for(let i=0;i<3;i++)vent(203+i*92,19,86,33);
 R(201,60,275,49,10,'#090f15',metal,2);
 C(224,84,17,'#9d2d20',metal,3);T('START',224,86,7);hit('power',205,65,38,38,'Ignition');
 for(const [i,id,label,on] of [[0,'track','TRACK',s.e85],[1,'esc','ESC',s.esc],[2,'aero','AUTO',s.aeroAuto],[3,'bypass','BYP',s.antiLag],[4,'cool','A/C',s.cool]]){
   const x=247+i*45;
   key(id,x,68,42,32,label,on,false,line);R(x+8,92,26,4,1,metal);
 }
 P('M242 116L438 115 493 630H193Z',carbon,metal,3);
 P('M254 128H426L435 269H237Z',suede,'#10151d',3);
 for(const [i,id,label] of [[0,'reverse','R'],[1,'neutral','N'],[2,'drive','D']])key(id,266+i*48,137,44,26,label,gear===label||i===2&&+gear>0);
 C(333,214,45,dark,metal,3);C(333,214,37,metal);
 for(let i=0;i<48;i++){const a=i*Math.PI/24;C(333+33*Math.cos(a),214+33*Math.sin(a),1.5,dark)}
 C(333,214,29,carbon,'#757d87',2);read(gear,333,221,20);hit('dial',298,179,70,70,'Rotary gear selector');
 key('launch',248,184,35,45,'LC',s.launchArmed);key('fan',385,184,35,45,'FAN',s.coolingFans);
 if(overview){
  for (const side of [-1,1]){
   ctx.save();ctx.translate(337,0);ctx.scale(side,1);
   P('M484 4L634-13 707 118V626H524L563 327 527 201Z',carbon,'#565966',4);
   P('M512 47L583 49 633 212 611 446 587 477 580 304Z',suede,metal,2);
   P('M562 215L678 162 678 214 574 268Z',dark,metal,3);
   for(let i=0;i<3;i++)C(625,355,43-i*10,i?null:dark,'#47515e',2);
   stitch('M503 18L551 152 567 200','#8bbddc',2);
   ctx.restore();
  }
  q.pedal(-45,172,2);
  for(const side of [-1,1]){
   const x=337+side*251;
   P('M'+x+' 431l'+side*300+' 130',null,'#696f78',17);
  }
  seat(ctx,q,-8,258,'#555b60','#9aaaaf','RECARO',s);seat(ctx,q,680,258,'#555b60','#9aaaaf','RECARO',s);
  for(const x of [-8,680]){
   P('M'+(x-115)+' 456q90 46 230 0l-27 110q-106 42-179 0Z',null,'#53606c',2);
   for(let i=0;i<12;i++)P('M'+(x-61+i*11)+' 466v77',null,'#7e939e55',2);
  }
  R(251,278,170,146,23,suede);stitch('M266 399V290H406V399',frost);
  R(155,449,362,136,18,'#04080b',metal,5);
  for(const side of [-1,1]){
   ctx.save();ctx.translate(336,505);ctx.scale(side,1);
   R(4,-14,155,28,7,metal);R(28,-21,91,42,5,'#333d4a');
   for(let i=0;i<8;i++)P('M'+(33+i*11)+' 26l-10-52',null,'#db632d',7);
   for(let x of [17,125])R(x,-32,10,64,4,metal);
   ctx.restore();
  }
  T('M U L T I M A T I C    /    A S V',336,564,11);
 }
 for(const x of (overview?[-274,915]:[-214,506])){
  P('M'+(x-51)+' 75l18 41 87-38-10-15Z',dark,'#39404a',2);
  P('M'+(x-36)+' 82l69-11-14 12-47 14Z',metal);
  hit(x<0?'driverDoor':'passengerDoor',x-35,65,70,39,x<0?'Driver door':'Passenger door');
 }
 wheel(()=>{
  for(const side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   P('M86-35L91-103 117-90 124-40 111 78 87 91Z',metal,'#0b0f12',3);
   for(let j=0;j<7;j++)P('M95 '+(-63+19*j)+'l15 8-15 6Z',dark);
   ctx.restore();
   read(side===1?'+':'−',side*103,-72,18,dark);
   hit(side===1?'up':'down',side*103-15,-100,30,66,side===1?'Shift up':'Shift down',true);
  }
  grip('M-83 116C-172 61-151-82-64-121Q0-151 64-121C151-82 172 61 83 116Q0 127-83 116Z','#b9c4cc');
  P('M-125-30L-57-26 0-43 57-26 125-30 126 14 55 30 27 115H-27L-55 30-126 14Z',metal,dark,3);
  P('M-45 38L-17 113H17L45 38Z',carbon);
  P('M-61-24Q0-66 61-24L50 23 22 56H-22L-50 23Z',suede,dark,2);
  P('M-38-2L-31-13-27-18-20-10-2-2 15-6 36-2 42-6 39 0 23 3 31 13 20 5 10 4 2 12 7 3-15 2-26 13-22 3-28-4Z',metal);
  hit('horn',-51,-32,102,77,'Horn',true);
  key('susp',-121,-19,55,31,'DAMP',firm(s),true,line);key('sound',66,-19,55,31,'EXH',s.exhaustValve,true,line);
  key('mode',-24,64,48,25,'MODE',false,true);
  R(-5,-147,10,26,1,line);read('GTD',0,109,11,'white');
 });finish(-145);
}
