function output(s){
 const max=s.infinity?485:430,kw=Math.max(0,Math.min(max,s.torqueNm*s.rpm*Math.PI/30000));
 return {kw:Math.round(kw),reserve:Math.round(100*(1-kw/max))}
}
const vehicleFeatures={
 intro:'Tap ∞ for Infinity. Touch the centre display to change views. The clock changes dial colour. Illuminate the fascia and doors with the jewel switches.',
 doorName:'Coach doors',hinge:'757px 148px',doorTransform:'skewY(-10deg) scaleX(.31)',
 paint:'Vapour Violet · blackened brightwork · 23-inch wheels',cabin:'SPIRIT · Illuminated Fascia · Power Reserve',cover:'battery shield',start:'Electric drive',
 shortcuts:[['infinity','Infinity'],['screen','SPIRIT'],['stars','Starlight'],['gallery','Fascia'],['spirit','Mascot'],['charge','Charge flap']],
 controls:a=>({infinity:()=>a.toggleInfinity(),screen:()=>a.state.rrScreen=((a.state.rrScreen||0)+1)%3,
  palette:()=>a.state.rrColor=((a.state.rrColor||0)+1)%4,charge:()=>a.toggleExhaust(),
  heat:()=>a.setToggle('heat'),lamp:()=>a.setToggle('ambient'),sound:()=>a.setToggle('audioCabin'),
  ...Object.fromEntries(['stars','gallery','spirit','umbrella','massage','table','screen','privacy','cooler','recline'].map(t=>[t==='screen'?'theatre':t,()=>a.toggleRear(t)]))}),
 update:a=>{
  const s=a.state,body=document.body.classList;
  if(body.contains('view-exterior')){
   const art=a.el.exteriorArt;
   art.querySelector('[data-mascot]').style.opacity=s.rear.spirit?'1':'0';
   art.querySelector('[data-umbrella]').style.opacity=s.rear.umbrella?'1':'0';
   art.querySelector('[data-socket]').style.opacity=s.exhaustValve?'1':'0';
   art.querySelector('[data-ex-body]').style.transform=s.rideHeight===1?'translateY(-8px)':'none';
  }
  if(body.contains('view-engine')){
   const {kw,reserve}=output(s),el=a.el;
   el.oilTempRead.textContent=reserve+'%';el.egtRead.textContent=kw+' kW';el.boostRead.textContent=(100-reserve)+'%';
   el.engineBay.querySelector('[data-bus]').style.strokeDashoffset=String(-s.time*kw*.32%32);
   el.engineBay.querySelector('[data-delivery]').textContent=kw+' kW';
  }
 }
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'spectre',overview,118),{P,C,R,T,G,metal,dark,stitch,hit,wheel,speed,finish}=q;
 const {kw,reserve}=output(s),face=['#bf91ec','#efb76d','#8de7ec','#cad3ad'][s.rrColor||0],ivory='#f1e5d6';
 const leather=G(0,-125,0,242,['#4f4555','#1f1828','#100f18','#24172d','#0d0910']),silk=G(0,45,0,192,['#695969','#d2bfb2','#f2e5d8','#8d7a73']);
 function stars(x,y,w,h,n){
  for(let j=1;j<=n;j++){const u=(j*0.754877666)%1,v=(j*0.56984029)%1;
   const radius=(j%11===0?1.38:.64)+.19*Math.sin(s.starT+j*123);
   C(x+u*w,y+v*h,radius,j%4===0?face:'#faf2de')}
 }
 function flute(x,y){
  C(x,y,32,metal,'#17151b',2);C(x,y,26,dark,ivory,1.1);C(x,y,22,null,'#89959e',1);
  for(let j=-2;j<3;j++){let d=Math.sqrt(440-j*j*60);P('M'+(x+j*8)+' '+(y-d)+'v'+2*d,null,metal,4)}
  C(x,y,6,metal);R(x-3,y+32,6,11,2,metal);C(x,y+44,7,metal,dark,1);
 }
 P('M-1250-62Q-688-113-225-105L-166-129H147L206-104Q674-107 1248-62V678H-1250Z',leather);
 P('M-1095 4L-184 32 215 37 966 0 1162 54V184L-1061 212Z',silk);
 P('M-919-65Q-467-96-190-88L175-91Q598-97 1003-66L980 7 181 28-323 25-975 0Z','#0e0c15',metal,3);
 stitch('M-902-77Q-479-108-209-98L-151-120H135L191-98Q672-102 964-72',ivory);
 P('M-892 18L-217 46 213 45 1040 12',null,s.ambient?face:metal,5);
 // Passenger-side infinity motif set in a black glass star field.
 for(const x of [-590,538]){
   R(x,51,320,42,7,leather,metal,2);
   for(let i=0;i<17;i++)P('M'+(x+5+18*i)+' 72l11-18 11 18-11 18Z',null,'#85798c',.9)
 }
 R(487,-80,362,83,8,'#08080f','#635968',1.5);
 if(s.rear.gallery){
   stars(493,-78,350,77,260);
   for(let i=-3;i<=3;i++)P('M524 '+(-42+i*3)+'C618 '+(-1+i*2)+' 615 '+(-90+i*2)+' 660-37S725 '+(-84+i*2)+' 812 '+(-42+i*3),null,'#b4a3d030',1.2);
   T('∞',668,-21,54,face);
 }
 flute(-281,-37);flute(895,-30);
 R(-199,-123,386,143,31,metal);R(-195,-119,379,135,28,G(0,-115,0,4,['#372847','#0a0a11','#070810']));
 const marks={face:'#110e19',needle:face,ink:s.shifterLight?ivory:'#a497a0',font:8};
 scaleDial(ctx,q,-99,-58,58,100-reserve,100,20,5,{...marks,numbers:[100,80,60,40,20,0],tag:'RESERVE %'});
 scaleDial(ctx,q,99,-58,58,speed,260,20,4,{...marks,tag:'km/h'});
 T(s.gearMode==='G'?'D':s.gearMode,0,-88,21,ivory);
 T(speed,0,-59,26,face,'center','700');
 T(s.infinity?'∞':'SPECTRE',0,-38,s.infinity?24:7,face);
 const lamp=app.nextLamp;
 if(lamp){C(-22,-22,4,{red:'#ff4748',green:'#2dd88a',amber:'#ffce5e'}[lamp.state]);T(lamp.meters+'m  '+Math.ceil(lamp.left)+'s',8,-19,8)}
 hit('palette',-148,-106,100,79,'Dial colour');
 R(195,-89,278,118,10,metal);R(198,-86,272,111,8,G(211,-80,451,13,['#251435','#100d1b','#352747']));
 const page=s.rrScreen||0;
 T(['J O U R N E Y','E N E R G Y','R E A R    S U I T E'][page],333,-66,10,face);
 if(page===0){
   T((app.currentRoad()?.name||s.route.name||'Spectre').slice(0,29),333,-40,14,ivory);
   T(lamp?lamp.name.slice(0,25)+'   ·   '+lamp.meters+' m':(s.distanceM/1000).toFixed(2)+' km',333,-18,11);
   if(lamp)C(217,-44,6,{green:'#44c677',red:'#f4485a',amber:'#ffb854'}[lamp.state])
 }else if(page===1){
   T(kw+' kW    ·    '+reserve+'% reserve',333,-35,16,ivory);R(234,-22,198,4,2,'#453e50');R(234,-22,198*reserve/100,4,2,face)
 }else{
   T(s.rearOccupied?'Passenger aboard':'Unoccupied',333,-38,14,ivory);
   T([s.rear.stars?'Stars':'',s.rear.privacy?'Privacy':'',s.rear.massage?'Massage':''].filter(Boolean).join('   ·   '),333,-16,11)
 }
 for(let i=0;i<3;i++)C(315+i*18,8,2.4,i===page?face:'#6d6171');
 hit('screen',197,-84,270,106,'Spirit display');
 // Physical clock and organ stops.
 P('M203 34H458L435 266H232Z',leather,metal,3);
 flute(254,70);flute(406,70);
 const date=new Date();C(331,71,32,metal);C(331,71,28,'#201929',ivory,1);
 for(let j=0;j<12;j++){const a=j*Math.PI/6;C(331+24*Math.cos(a),71+24*Math.sin(a),1.3,ivory)}
 for(const [angle,length] of [[date.getHours()*30+date.getMinutes()/2,15],[date.getMinutes()*6,21]]){
  ctx.save();ctx.translate(331,71);ctx.rotate(angle*Math.PI/180);P('M0 4V-'+length,null,ivory,2);ctx.restore()
 }
 C(331,71,3,face);hit('palette',299,39,64,64,'Clock and dial theme');
 for(const [i,id,name,on] of [[0,'stars','STARS',s.rear.stars],[1,'gallery','FASCIA',s.rear.gallery],[2,'spirit','SPIRIT',s.rear.spirit],[3,'charge','PORT',s.exhaustValve]]){
   const x=231+i*51;R(x,128,49,21,4,metal);R(x+2,130,45,16,3,on?'#573f74':dark);T(name,x+25,142,8,on?ivory:'#b3bcc4');hit(id,x,121,49,34,name)
 }
 for(const [x,id,name,on] of [[262,'heat','HEAT',s.heat],[331,'sound','AUDIO',s.audioCabin],[400,'cool','A/C',s.cool]]){
  lathe(ctx,q,x,182,24,name,on,face);hit(id,x-27,155,54,54,name);
 }
 for(const [i,k,n]of[[0,'reverse','R'],[1,'neutral','N'],[2,'drive','D']])q.key(k,251+i*54,219,50,29,n,(s.gearMode==='G'?'D':s.gearMode)===n,false,face);
 for(const [x,id,name,on]of[[-207,'lights','LED',s.lights],[176,'power','START',s.ignition],[-204,'lamp','LIGHT',s.ambient],[177,'umbrella','☂',s.rear.umbrella]]){
   const y=id==='lamp'||id==='umbrella'?112:63;lathe(ctx,q,x,y,20,name,on,face);hit(id,x-22,y-21,44,42,name)
 }
 if(overview){
   if(s.rear.stars)stars(-122,-195,923,59,215);
   for(const x of [-283,934]){
     R(x-72,149,144,426,36,leather,metal,2);if(s.rear.stars)stars(x-69,166,138,202,132);
     R(x-62,239,124,40,11,silk);R(x-31,250,61,10,3,metal);C(x,440,49,metal);for(let j=1;j<12;j++)C(x,440,j*3.8,null,dark,.8);
   }
   for(const x of[0,663]){
    ctx.save();ctx.translate(x,256);R(-136,55,272,274,48,silk,metal,3);R(-82,-9,164,95,29,silk,dark,3);
    P('M-126 103L-73 150-50 258H50L73 150 126 103V300H-126Z',leather);
    for(let j=-4;j<=4;j++)P('M'+(j*13)+' 114v124',null,'#af9b88',1.4);
    T('R',-4,37,34,'#4b3557');T('R',6,49,34,'#4b3557');
    if(s.harness&&!x)P('M-109 77L95 298',null,'#403744',23);
    ctx.restore()
   }
   hit('belt',-109,332,210,225,'Belt');
   R(209,262,244,324,34,leather,metal,3);stitch('M223 553V280H439V553Z',ivory);
   for(const [i,k,n]of[[0,'privacy','PRIVACY'],[1,'theatre','THEATRE'],[2,'massage','MASSAGE'],[3,'table','TABLES'],[4,'cooler','COOLER'],[5,'recline','RECLINE']]){
    q.key(k,239+i%2*98,302+Math.floor(i/2)*45,87,34,n,s.rear[k==='theatre'?'screen':k],false,face)
   }
   lathe(ctx,q,333,488,47,'SPIRIT',true,face);hit('screen',285,440,96,96,'Rotary controller')
 }
 for(const x of overview?[-284,933]:[-215,500]){
   R(x-39,7,78,25,12,dark);P('M'+(x-30)+' 16h56l-10 7h-40Z',metal);hit(x<0?'driverDoor':'passengerDoor',x-35,3,70,32,'Coach door')
 }
 wheel(()=>{
   for(const d of[-1,1]){
    P('M'+d*30+' -28l'+d*105+'-5v46l'+(-d*108)+' 16Z',metal);
    R(d*94-29,-23,58,32,6,dark);T(d<0?'∞':'MENU',d*94,0,d<0?22:10,d<0&&s.infinity?face:ivory);
    hit(d<0?'infinity':'screen',d*94-29,-23,58,32,d<0?'Infinity':'Menu',true)
   }
   P('M-27 39L-17 139H17L27 39Z',metal);
   C(0,0,143,null,'#0e0b13',22);C(0,0,143,null,silk,17);C(0,0,133,null,metal,2);
   C(0,0,65,metal);C(0,0,61,leather);C(0,0,33,null,metal,1.5);T('R',-4,6,33,ivory);T('R',5,16,33,ivory);
   hit('horn',-50,-44,100,88,'Horn',true)
 });finish(-129)
}
