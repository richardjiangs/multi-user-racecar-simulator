const vehicleFeatures={
 doorName:'Twin dihedral doors',hinge:'377px 194px',doorTransform:'rotate(-47deg) scale(.57,.87)',
 intro:'Press E for Drive. Tap the instrument display for power, temperatures or trip. Z or V MAX changes the aero and power configuration. The switch packs sit beside the central seat.',
 paint:'Indigo carbon · copper centre locks',cabin:'21C · tandem seating · centre drive',cover:'intake cover',start:'Hybrid system',
 shortcuts:[['vmax','V Max'],['aero','Active wing'],['launch','Launch'],['mode','Drive mode'],['spool','E-turbo'],['deck','Decklid']],
 controls:a=>{
  const s=a.state;
  function turn(i){s.ind=s.ind===i?0:i;s.hasTurned=false}
  return {mode:()=>a.cycleMode(),vmax:()=>a.toggleDrs(),deck:()=>a.setToggle('engineCoverOpen'),launch:()=>a.armLaunch(),spool:()=>a.setToggle('antiLag'),
   page:()=>s.czPage=((s.czPage||0)+1)%3,left:()=>turn(-1),right:()=>turn(1),wipe:()=>s.wipeStart=s.time,
   sound:()=>a.setToggle('audioCabin'),heat:()=>a.setToggle('heat'),pit:()=>a.togglePit(),exhaust:()=>a.toggleExhaust()};
 },
 update:a=>{
  const s=a.state,art=a.el.exteriorArt;
  if(s.ind){if(Math.abs(s.steer)>.26)s.hasTurned=true;if(s.hasTurned&&Math.abs(s.steer)<.045)s.ind=0}
  if(document.body.classList.contains('view-exterior')){
   art.querySelector('[data-ex-wing]').setAttribute('transform','rotate('+(-18*(s.aeroDeploy||0))+' 1060 131)');
   art.querySelector('[data-ex-body]').style.transform=s.rideHeight===1?'rotate(1deg) translateY(-15px)':'none';
   art.querySelector('[data-indicator]').style.opacity=s.ind&&Math.sin(s.time*10)>0?1:0
  }
  if(document.body.classList.contains('view-engine'))for(const n of a.el.engineBay.querySelectorAll('[data-impeller]'))n.setAttribute('transform','rotate('+s.time*(300+3000*s.boostBar)+')')
 }
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'czinger',overview,125),{P,R,G,C,T,hit,key,wheel,finish,metal,dark,bolt,stitch,grip,speed,gear,carbon}=q;
 const alu=G(-130,-30,230,155,['#1f2c34','#a1aab4','#404d58','#88999e','#263646']),ice='#92f6ff',amber='#ff9951',white='#f4f9fa';
 const hide=G(0,-136,0,320,['#495661','#262e38','#111820','#05070c']);
 const ratio=Math.max(0,Math.min(1,s.rpm/11000));
 if(s.wipeStart!=null&&!overview&&s.time-s.wipeStart<1.15){
  ctx.save();ctx.translate(16,-34);ctx.rotate(-1.12+2.26*Math.sin(Math.PI*(s.time-s.wipeStart)/1.15));
  P('M0 0L-15-450',null,dark,7);P('M-7-188L-25-544',null,'#060809',11);ctx.restore()
 }
 P('M-1700-54L-460-92Q-375-101-267-61L-144-58H144L267-61Q375-101 460-92L1700-54V820H-1700Z',hide);
 for(const sign of [-1,1]){
  ctx.save();ctx.scale(sign,1);
  P('M135 380L153 5 430-77Q489-87 924-40L960 101 534 58Q305 48 191 334Z',carbon,'#4c6876',3);
  P('M158 36L393-48 687-42 604-26 398-25 216 53 167 277Z',alu,'#111b23',3);
  P('M175 22L392-55 443-55 269 13 198 98Z',dark);
  P('M287 16Q468-46 682 4L929 107V440H277Z',hide);
  stitch('M296 38Q471-27 678 22L920 121',amber,2);
  P('M352 12L464-11 547-3 478 15Z',dark,alu,3);
  for(let i=0;i<11;i++)P('M'+(390+i*10)+' 7l19-12',null,'#59616a',2);
  P('M164 283L181 85 260 35 286 188 240 307Z',carbon,alu,3);
  P('M105-35L141-42 158 20 126 55Z',metal,dark,2);
  P('M29 259L106 209 154 248 174 535H87Z',alu);
  ctx.restore()
 }
 // Instrument binnacle set in the central titanium support
 P('M-185-59L-142-138Q0-162 142-138L185-59 150-3H-150Z',carbon,alu,3);
 R(-151,-130,302,116,13,'#080d13','#667b84',3);
 R(-145,-124,290,103,7,G(0,-131,0,-23,['#16242e','#03070f']));
 for(let i=0;i<22;i++)R(-130+i*12,-117,9,6,1,ratio*22>i?(i<13?ice:i<18?amber:'#fd343a'):'#23333b');
 T('C Z I N G E R',0,-97,8,white);T(s.drs?'V MAX':s.driveMode.toUpperCase(),-94,-95,10,amber);
 T(s.ignition?'READY':'OFF',98,-95,9,s.ignition?ice:'#d36a33');
 T(speed,0,-53,47,white,'center','700');T('km/h',0,-36,10);T(gear,-95,-53,38,ice);T('GEAR',-95,-36,8);
 const a=s.czPage||0;
 T([Math.round(s.rpm),Math.round(s.oilTempC)+'°',((s.distanceM||0)/1000).toFixed(2)][a],95,-62,20,white);
 T(['RPM','OIL °C','TRIP km'][a],95,-43,9,ice);
 if(s.ind&&Math.sin(s.time*10)>0)T(s.ind<0?'◀':'▶',s.ind*60,-65,15,'#66ee97');
 hit('page',-132,-118,264,92,'Driver display');
 for(const k of [-1,1]){
  const x=k*262;
  P('M'+(x-56)+' -38h112l-7 98h-96Z',dark,metal,2);
  for(let i=0;i<5;i++)R(x-40,-31+i*6,80,3,1,'#525862');
  for(let i of [-1,1])bolt(x+48*i,-31)
 }
 key('reverse',-310,6,42,39,'R',gear==='R');key('neutral',-264,6,49,39,'N',gear==='N');
 key('drive',217,6,39,39,'D',s.gearMode==='G');
 C(285,26,23,'#b83624',metal,3);T('START',285,25,9,white);T('STOP',285,34,7,white);hit('power',261,2,48,47,'Engine start / stop');
 for(const [x,buttons] of [[-260,[['driverDoor','LEFT',s.doors.driver],['mode','MODE',true],['vmax','V MAX',s.drs],['pit','PIT',s.pitLimiter]]],[193,[['passengerDoor','RIGHT',s.doors.passenger],['deck','DECK',s.engineCoverOpen],['exhaust','EXH',s.exhaustValve],['sound','AUDIO',s.audioCabin]]]]){
  buttons.forEach(([id,n,on],i)=>key(id,x,65+i*42,67,36,n,on,false,amber))
 }
 wheel(()=>{
  for(let side of [-1,1]){
   P('M'+(side*93)+'-61v145',null,alu,20);
   T(side===1?'+':'−',side*93,-43,21,white);hit(side===1?'up':'down',side*93-17,-71,34,47,side===1?'Upshift':'Downshift',true);
  }
  const shape='M-90-91Q-136-80-137-15L-135 32Q-128 87-64 105H64Q128 87 135 32L137-15Q136-80 90-91L-90-91Z';
  grip(shape,amber);P('M-90-91H90',null,carbon,21);R(-5,-103,10,23,2,amber);
  P('M-123-27L-46-30-26-43H26L46-30 123-27 112 37 46 43 21 100H-21L-46 43-112 37Z',carbon,alu,3);
  P('M-46-26Q0-58 46-26L37 31 0 51-37 31Z',hide,metal,2);
  P('M-23-10H26L-5 7H17L11 13H-28L3-4H-26Z',metal);T('C Z I N G E R',0,25,6);
  for(const [id,x,y,t,on] of [['left',-91,-8,'◀',s.ind===-1],['right',91,-8,'▶',s.ind===1],['wipe',-88,21,'WIPE',false],['lights',88,21,'HIGH',s.lights],['lift',0,73,'LIFT',s.rideHeight===1]])key(id,x-22,y-12,44,25,t,on,true,amber);
  hit('horn',-35,-30,70,66,'Horn',true)
 });
 if(overview){
  // A single centre seat in front of a narrower passenger shell.
  for(const [y,k] of [[276,1]]){
   ctx.save();ctx.translate(0,y);ctx.scale(k,k);
   P('M-71 60L-61 7Q0-16 61 7L71 60 136 112 110 249 85 300H-85L-110 249-136 112Z',carbon,metal,4);
   P('M-52 50Q0 20 52 50L64 113 92 148 70 278H-70L-92 148-64 113Z',hide,amber,3);
   for(const k of [-1,1]){if(s.harness)P('M'+k*57+' 85l'+(-k*28)+' 153',null,'#ec762a',14);R(k*49-25,75,50,20,5,dark,metal,2)}
   T('C Z I N G E R',0,34,10);C(0,225,20,metal);C(0,225,13,dark);ctx.restore()
  }
  for(const side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   P('M280 218Q428 100 630 96L662 409 437 591 232 503Z',carbon,alu,4);
   P('M313 242L516 153 603 160 450 230 356 385Z',hide,metal,3);
   P('M392 241L481 193 442 226 385 272Z',alu);stitch('M496 259L604 175 615 382 481 513',amber,2);
   for(let j=0;j<19;j++)P('M'+(498+j*5)+' '+(316-j*3)+'l-12 65',null,'#495055',2);
   ctx.restore()
  }
  R(-190,366,40,120,9,dark,alu,3);R(151,366,40,120,9,dark,alu,3);
  for(let i=0;i<7;i++){R(-184,377+i*15,28,6,2,metal);R(157,377+i*15,28,6,2,metal)}
  hit('belt',-98,384,196,162,'Harness');
  for(const k of [-1,1]){P('M'+k*280+' 270l'+k*143+' 291',null,alu,34);stitch('M'+k*280+' 270l'+k*143+' 291',amber,2)}
 }
 finish(-144)
}
