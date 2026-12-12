const modes=['WET','SPORT','RACE','CT OFF','ESC OFF'];
const position=s=>s.driveMode==='wet'?0:s.driveMode==='sport'?1:!s.esc?4:!s.tractionControl?3:2;
const vehicleFeatures={
 intro:'The red manettino cycles Wet, Sport, Race, CT Off and ESC Off. Tap the two TFTs independently. TDF or Z releases the museum limiter. AUTO switches the paddles between automatic and manual.',
 doorName:'Both doors',hinge:'476px 155px',doorTransform:'skewY(10deg) scaleX(.31)',
 paint:'Giallo triplo strato · carbon Aero Bridge · triple louvres',cabin:'F12tdf · manettino · F1 bridge · Alcantara',cover:'carbon spine',start:'F140 FC',
 shortcuts:[['mode','Manettino'],['damp','Bumpy road'],['vsm','Race aero'],['tdf','TDF limiter'],['auto','Auto / manual'],['launch','Launch']],
 controls:a=>{
  const s=a.state;
  return {mode:()=>{const i=(position(s)+1)%5;a.setMode(['wet','sport','race','race','race'][i]);s.esc=i<4;s.tractionControl=i<3;a.showToast('Manettino · '+modes[i])},
    damp:()=>{s.softRide=!s.softRide;a.showToast(s.softRide?'Bumpy road damping':'Manettino damping')},vsm:()=>a.toggleRaceAero(),
    tdf:()=>a.toggleLimiter(),left:()=>s.tdfPage=((s.tdfPage||0)+1)%3,right:()=>s.tdfRight=((s.tdfRight||0)+1)%3,
    auto:()=>{s.paddleOnly=!s.paddleOnly;a.showToast(s.paddleOnly?'Manual · use paddles or E and Q':'Automatic shifts')},
    launch:()=>a.armLaunch(),valve:()=>a.toggleExhaust(),shift:()=>a.setToggle('shifterLight'),heat:()=>a.setToggle('heat'),lamp:()=>a.setToggle('ambient'),
    passenger:()=>s.extraTFT=!s.extraTFT}
 },
 update:a=>{if(!document.body.classList.contains('view-exterior'))return;
  const art=a.el.exteriorArt,s=a.state;
  art.querySelector('[data-ex-body]').style.transform=s.rideHeight===1?'translateY(-8px) rotate(.35deg)':'none';
  art.querySelector('[data-ex-wing]').setAttribute('transform','rotate('+(-8*(s.aeroDeploy||0))+' 1092 150)');
  art.querySelector('[data-flap]').setAttribute('transform','rotate('+(s.raceAero?18:0)+' 115 270)')
 }
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'f12tdf',overview,124),{P,R,C,G,T,metal,dark,carbon,stitch,hit,wheel,finish,gear,speed,key,bolt}=q;
 const gold='#ffd224',red='#ee2b22',suede=G(0,-122,0,216,['#595959','#212329','#34363a','#15171c','#07090c']);
 const lever=position(s),left=s.tdfPage||0,right=s.tdfRight||0;
 P('M-1110-31Q-602-94-257-78L-181-115Q-123-145-44-146H95Q157-143 227-78L451-69Q702-115 1056-45L1238 677H-1110Z',suede);
 P('M-940-37L-287-51-198 28 151 34 238-54 562-49 727-82 1044-31 906 54 448 107 246 163 90 65-756 47Z',carbon,metal,2);
 stitch('M-788-60L-272-70-185-106Q-108-151 85-137Q173-127 233-71L460-61Q744-101 1033-32',gold,1.8);
 P('M-512 33L-179 45M222 158Q636 48 951 55',null,gold,3);
 function turbine(x,y,r){
  C(x,y,r+4,carbon,dark,3);C(x,y,r,metal);C(x,y,r-4,dark);C(x,y,r-8,null,'#66686a',1.2);
  for(let j=0;j<10;j++){ctx.save();ctx.translate(x,y);ctx.rotate(j*Math.PI/5);P('M-3-6L-11-'+(r-9)+'L0-'+(r-7)+'L4-5Z',metal);ctx.restore()}
  C(x,y,r*.25,metal);C(x,y,r*.16,dark);R(x-2,y-r*.22,4,r*.44,1,metal)
 }
 for(const x of[-284,248,367,830])turbine(x,-10,43);
 P('M-219-53L-179-111Q-89-150 97-137L181-108 213-62 172 8H-184Z',dark,'#606266',3);
 function monitor(x,label,value,foot,fill){
  R(x-54,-100,108,81,7,'#101920','#879092',1.5);
  P('M'+(x-45)+' -81h90',null,gold,1);T(label,x,-86,9,gold);
  T(value,x,-52,19,'white','center','bold');T(foot,x,-33,9);
  R(x-44,-26,88*Math.max(0,Math.min(1,fill)),3,1,gold)
 }
 const pageA=[['ENGINE',Math.round(s.oilTempC)+' °C','OIL',s.oilTempC/145],['BRAKES',Math.round(s.brakeTempC)+' °C','DISC',s.brakeTempC/780],['AERO',Math.round(s.downforceN)+' N',s.raceAero?'RACE':'ROAD',s.downforceN/5000]][left];
 const pageB=[['SPEED',speed+'','km/h',speed/340],['LATERAL',s.lateralG.toFixed(2)+' g',modes[lever],Math.abs(s.lateralG)/2],['TRIP',(s.distanceM/1000).toFixed(2),'km',s.throttle]][right];
 monitor(-123,...pageA);monitor(123,...pageB);
 hit('left',-176,-101,104,78,'Left TFT');hit('right',70,-101,104,78,'Right TFT');
 scaleDial(ctx,q,0,-81,68,s.rpm/1000,10,1,5,{face:gold,ink:'#201b12',limit:8.9,needle:'#c5291b',start:142,span:290,font:12});
 R(-14,-66,28,27,3,dark);T(gear,0,-44,24,'white','center','bold');
 T('rpm × 1000',0,-104,7,dark);T(s.paddleOnly?'MAN':'AUTO',0,-30,7,dark);
 R(458,-49,261,65,9,metal);R(462,-45,252,57,6,dark);
 T('F12',508,-6,26,'white','center','bold');T('tdf',550,-6,19,gold);
 T(s.extraTFT?Math.round(s.rpm)+' rpm':speed+' km/h',640,-9,18,ivory());
 function ivory(){return s.limiter?'#fca449':'#def0f4'}
 hit('passenger',460,-42,78,52,'Passenger readout');
 const pods=[[-201,-4,'lights','LED',s.lights],[-202,51,'lift','LIFT',s.rideHeight===1],[-196,106,'lamp','MAP',s.ambient],[183,25,'tdf','TDF',!s.limiter],[183,83,'vsm','AERO',s.raceAero]];
 for(const [x,y,id,n,on]of pods){lathe(ctx,q,x,y,21,n,on,gold);hit(id,x-23,y-23,46,46,n)}
 P('M230 53H417L405 126 251 154Z',suede,metal,2);
 for(const [x,y,id,t,on]of[[266,96,'heat','HEAT',s.heat],[324,88,'cool','A/C',s.cool],[382,81,'valve','EXH',s.exhaustValve]]){
   lathe(ctx,q,x,y,24,t,on,gold);hit(id,x-24,y-25,48,50,t)
 }
 // Aluminium bridge over the open carbon centre tunnel.
 P('M244 169L427 131 498 641H192Z',carbon,'#191e25',4);
 P('M258 277L276 190Q297 141 422 154L409 226Q325 204 292 278Z',metal,dark,3);
 P('M258 264Q276 157 417 157L409 204Q321 190 288 275Z',carbon,metal,2);
 for(const [x,y,id,n,on] of [[286,239,'reverse','R',gear==='R'],[324,195,'auto','AUTO',!s.paddleOnly],[384,181,'launch','PS',s.launchArmed]]){
  lathe(ctx,q,x,y,21,n,on,gold);hit(id,x-23,y-21,46,42,id==='launch'?'Launch control':n)
 }
 key('neutral',343,229,41,29,'N',gear==='N');key('drive',390,229,41,29,'D',+gear>0);
 for(const x of overview?[-276,922]:[-204,506]){
   P('M'+(x-36)+' 142l71-12-11 22-51 9Z',dark,metal,2);
   P('M'+(x-24)+' 146l46-8',null,'#bd392a',6);hit(x<0?'driverDoor':'passengerDoor',x-36,126,72,41,'Door loop')
 }
 if(overview){
   q.pedal(-49,167,2);
   for(const x of[-273,926]){
    P('M'+(x-76)+' 186l137-18 16 380-120 27Z',carbon,metal,2);
    R(x-45,235,90,27,9,suede);C(x,392,48,dark,metal,3);for(let j=0;j<8;j++)C(x,392,8+j*5,null,'#49515a',2)
   }
   for(const x of [0,680]){
    ctx.save();ctx.translate(x,259);
    P('M-137 268L-148 176-91 94-60 16Q0-19 60 16L91 94 148 176 137 268 99 338H-99Z',carbon,'#636462',4);
    P('M-103 310Q-149 231-116 166L-48 79-51 24H51L48 79 116 166Q149 231 103 310Z',suede,gold,2);
    for(let i=-3;i<4;i++)R(i*17-6,115,12,160,6,'#1e2024','#494d4e',1);
    for(const d of [-1,1]){R(35*d-24,80,48,19,8,dark,metal,2);stitch('M'+d*73+' 140l'+d*18+' 144',gold,2)}
    T('F12tdf',0,51,14,gold,'center','700');
    if(s.harness&&!x)P('M-98 92L78 289',null,'#c83a2c',23);ctx.restore()
   }
   R(256,307,167,254,28,suede,dark,4);stitch('M269 530V329H410V530Z',gold,2);
   P('M276 390H405',null,metal,2);T('F E R R A R I',339,373,15,metal);
   hit('belt',-85,350,176,184,'Belt')
 }
 // Column-mounted paddles remain stationary as the wheel turns.
 for(const d of[-1,1]){
   ctx.save();ctx.translate(0,124);ctx.scale(d,1);P('M89-28L103-114 124-103 118 48 91 89Z',carbon,metal,2);ctx.restore();
   T(d===1?'UP':'DOWN',d*105,58,9);hit(d===1?'up':'down',d*107-18,26,36,56,d===1?'Right paddle':'Left paddle')
 }
 wheel(()=>{
  const rim='M-83 106C-141 83-172-47-94-103Q-17-159 78-115C172-65 151 66 84 106Q0 127-83 106Z';
  q.grip(rim,gold);
  P('M-99-102Q-16-153 81-112',null,carbon,25);
  for(let i=0;i<9;i++)C(-52+i*13,-126+Math.pow(i-4,2)*.47,4,s.shifterLight&&s.rpm>5500+i*392?(i>5?'#47acff':'#fd2813'):'#3a3031','#110f10',1.3);
  hit('shift',-54,-135,108,21,'Shift LEDs',true);
  P('M-136-18L-52-22 0-43 52-22 132-18 118 21 54 42 28 113H-28L-54 42-118 21Z',carbon,metal,3);
  P('M-53-25Q0-65 53-25L43 26 0 65-43 26Z',suede,dark,2);
  C(0,0,29,gold,dark,2);
  P('M-15-17L-11-19-10-23-7-20Q0-20 4-13L7-7 10-5Q17-6 15-14L20-18Q24-8 17-4L12-1Q18 8 10 11L15 19 13 21 5 12 7 8 1 11-3 21H-8L-4 17-4 9 1 6-6-1-11-4-14 2-18 0-13-9-7-8-10-12-16-10-19-12Z',dark);
  hit('horn',-37,-31,74,75,'Horn',true);
  C(-87,12,24,red,metal,3);T('ENGINE',-87,10,8);T('START',-87,20,8);hit('power',-112,-11,50,50,'Engine start',true);
  C(87,13,25,metal);C(87,13,21,dark);
  ctx.save();ctx.translate(87,13);ctx.rotate((lever-2)*.63);P('M-6 12L-4-20H4L7 12Z',red,'#e37c5b',1);ctx.restore();
  T(modes[lever],86,-20,9,gold);hit('mode',60,-11,54,50,'Manettino',true);
  key('damp',-25,70,50,26,'DAMP',s.softRide,true,gold);
 });
 finish(-149)
}
