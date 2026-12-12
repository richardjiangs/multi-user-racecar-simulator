const vehicleFeatures={
 intro:'Tap the centre tach for the shift lamp. The odometer changes trip pages. Choose a gear on the five-speed gate or use E and Q. Z toggles the domestic speed limiter.',
 nearSide:'passenger',doorName:'Both doors',hinge:'415px 165px',doorTransform:'skewY(13deg) scaleX(.34)',
 paint:'Vintage Red · Spirit R Type A · BBS',cabin:'FD3S · right-hand drive · Nardi · five-speed',cover:'intake shroud',start:'13B-REW',
 shortcuts:[['lights','Pop-up lamps'],['limit','JDM 180'],['trip','Trip meter'],['resetTrip','Zero trip'],['spool','Turbo spool'],['warn','Shift lamp']],
 controls:a=>{
  const s=a.state;
  return {limit:()=>a.toggleFuel(),warn:()=>a.setToggle('shifterLight'),spool:()=>a.setToggle('antiLag'),heat:()=>a.setToggle('heat'),lamp:()=>a.setToggle('ambient'),stereo:()=>a.setToggle('audioCabin'),trip:()=>s.tripPage=((s.tripPage||0)+1)%3,
   resetTrip:()=>{if(!s.tripPage)s.tripPage=1;s['tripBase'+s.tripPage]=s.distanceM},
   ...Object.fromEntries([1,2,3,4,5].map(n=>['g'+n,()=>{a.setGear('G',n);s.manualHold=1.4}]))};
 },
 update:a=>{if(!document.body.classList.contains('view-exterior'))return;
  const el=a.el.exteriorArt,s=a.state;
  el.querySelector('[data-pop]').style.transform=s.lights?'rotate(0deg)':'rotate(-21deg)';
  el.querySelector('[data-ex-body]').style.transform=s.rideHeight===1?'translateY(-9px)':'none';
 }
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'rx7',overview,120),{P,R,C,G,T,hit,wheel,finish,metal,stitch,grip,bolt,dark,speed,gear}=q;
 const leather=G(0,-143,0,155,['#666465','#302f32','#141519','#323438','#13151a']),wine='#c33639',amber='#ffae51';
 P('M-1290-37Q-803-101-395-74L-219-85Q-107-151-2-151Q136-149 215-74L1080-29V710H-1290Z',leather);
 P('M-971-16Q-610-49-462-39L-450 104Q-618 85-975 124Z',leather,dark,3);
 P('M-872 21Q-614 8-482 18L-491 95H-860Z',null,'#0c0b10',3);R(-676,22,89,15,5,dark);R(-666,26,68,3,1,metal);
 T('S P I R I T',-611,-6,13,'#ced4da');T('R',-548,-5,19,'#f04943','center','bold');
 P('M-458 105Q-480-86-363-81L-223-76Q-135-149 4-147Q219-146 230-24L197 61-74 51Q-146 35-180 174L-195 290-415 280Z',leather,'#606166',2);
 P('M-198-59Q-147-137-5-142Q132-142 197-64L180-6Q0-25-180-6Z',dark,'#626468',3);
 const face=s.lights?'#d3cdc1':'#aba8a1',spec={face,ink:'#1c1a19',needle:'#dc3125'};
 scaleDial(ctx,q,-96,-66,44,speed,180,20,4,{...spec,tag:'km/h'});
 scaleDial(ctx,q,0,-83,58,s.rpm/1000,9,1,5,{...spec,limit:8,tag:'×1000'});
 scaleDial(ctx,q,96,-65,40,s.boostBar,1.2,.3,3,{...spec,tag:'bar'});
 scaleDial(ctx,q,-159,-48,24,s.waterTempC,130,65,5,{...spec,numbers:['C','','H']});
 scaleDial(ctx,q,155,-48,23,s.oilTempC,160,80,4,{...spec,numbers:['0','','160']});
 T('OIL',155,-36,5,dark);
 R(-19,-69,38,9,2,dark);T(s.ignition?gear:'–',0,-62,8,amber);
 C(0,-123,4,s.shifterLight&&s.rpm>7100?'#ff1d0c':s.shifterLight?'#800700':'#282725');
 hit('warn',-45,-126,90,94,'Shift warning');
 const trip=s.tripPage||0;
 R(-130,-21,79,16,2,'#1e1b17');T(['KM','A','B'][trip]+'  '+(Math.max(0,s.distanceM-(s['tripBase'+trip]||0))/1000).toFixed(1).padStart(6,'0'),-91,-10,10,amber);
 hit('trip',-138,-80,86,76,'Trip display');
 R(69,-19,72,16,3,dark);T(speed+' km/h',105,-8,10,amber);
 function pod(x,y){
   C(x,y,30,metal);C(x,y,27,dark);C(x,y,22,null,'#48494c',2);
   for(let j=-2;j<3;j++){let a=Math.sqrt(440-j*j*56);P('M'+(x-a)+' '+(y+j*7)+'h'+(a*2),null,'#777779',2)}
   R(x-4,y-9,8,18,2,metal)
 }
 for(const x of [-852,-390,-311,272])pod(x,-31);
 R(-439,8,219,172,20,dark,'#494949',3);
 for(const [x,k,title,on]of[[-395,'heat','HEAT',s.heat],[-329,'cool','A/C',s.cool],[-263,'lamp','DOME',s.ambient]]){
   lathe(ctx,q,x,47,27,title,on,amber);hit(k,x-29,18,58,57,title);
   for(let i=0;i<13;i++){const a=2.4+i*.38;C(x+31*Math.cos(a),47+31*Math.sin(a),1.25,i<6?'#4284ad':'#d64636')}
 }
 R(-421,87,187,60,3,'#242426','#05070a',3);R(-364,95,107,21,3,'#100e0a');T(s.audioCabin?'AUDIO  ON':'AUDIO  OFF',-312,110,11,amber);
 lathe(ctx,q,-395,117,19,'PWR',s.audioCabin,amber);hit('stereo',-423,88,186,58,'Cabin audio');
 for(let i=0;i<10;i++)R(-364+i*11,126,8,5,1,s.audioCabin?'#ab7139':'#0a0a0d');
 q.key('limit',-247,-47,53,29,'180',s.corsa,false,amber);q.key('spool',-211,35,47,28,'BOOST',s.antiLag);q.key('resetTrip',-206,72,47,24,'ZERO');
 lathe(ctx,q,202,27,23,'LIGHT',s.lights,amber);hit('lights',176,1,52,52,'Retractable headlights');
 C(175,89,21,metal);C(175,89,17,dark);P('M164 92l22-6',null,metal,5);hit('power',152,66,46,46,'Ignition key');
 P('M-415 159L-215 150-150 632H-460Z',leather,'#15161a',3);
 P('M-394 169Q-329 134-251 162L-227 264Q-308 317-409 267Z',dark,'#727474',2);
 stitch('M-391 175L-401 262Q-316 307-235 259L-257 169',wine,2);
 const gate=[[1,-372,187],[2,-372,253],[3,-321,187],[4,-321,253],[5,-270,187],['R',-270,253]];
 for(const [n,x,y]of gate){
  P('M'+x+' '+y+'V220H-321',null,'#777577',3);C(x,y,12,'#242327','#696a6b',1.5);T(n,x,y+4,12);
  hit(n==='R'?'reverse':'g'+n,x-19,y-15,38,30,'Gear '+n)
 }
 hit('neutral',-367,206,94,28,'Neutral');
 const [,gx,gy]=gate.find(([n])=>n===gear)||[0,-321,220];
 P('M-319 221L'+gx+' '+gy,null,metal,11);C(gx,gy,18,leather,metal,2);T(gear,gx,gy+5,15,'#fff');
 if(overview){
   q.pedal(-66,155,3);
   P('M-902 568H243',null,'#06070a',40);P('M-902 568H243',null,wine,21);
   for(const x of [-681,1]){
    ctx.save();ctx.translate(x,245);
    P('M-110 319L-145 167-96 108-69 8Q0-16 69 8L96 108 145 167 110 319Q0 364-110 319Z',G(-143,0,143,0,['#4a1016','#cb3030','#740d16','#cc2e30','#430712']),'#170a0b',4);
    R(-60,114,120,194,22,'#8f1c20');T('RECARO',0,39,15,'white','center','bold');
    for(const i of [-1,1]){
      R(i*37-25,70,50,23,10,dark,'#631118',4);stitch('M'+i*68+' 104l'+i*14+' 196','#fa7771',2);
      if(s.harness&&x===1)P('M'+i*36+' 80L'+i*18+' 227',null,'#17181a',22)
    }
    for(let i=0;i<5;i++)P('M-54 '+(147+i*28)+'q54 12 108 0',null,'#551216',2);
    if(s.harness&&x===1){P('M-92 245H92',null,dark,25);C(0,245,16,metal);C(0,245,9,wine)}
    ctx.restore()
   }
   hit('belt',-95,333,190,195,'Belt');
   R(-413,322,150,226,26,leather,dark,4);stitch('M-403 526V340H-277V526Z',wine,2);
   P('M-216 480l-12-174',null,metal,17);P('M-223 391l-5-89',null,'#18181b',25);stitch('M-216 390l-5-88',wine,2);
   for(const x of [-901,215]){R(x-72,125,145,390,62,leather,dark,3);C(x,307,47,dark,metal,2);for(let j=0;j<5;j++)C(x,307,8+j*7,null,'#515158',2)}
 }
 for(const x of overview?[-894,215]:[-464,190]){R(x-33,128,66,26,8,dark);R(x-28,132,56,9,4,metal);hit(x<0?'passengerDoor':'driverDoor',x-34,124,68,33,'Door pull')}
 wheel(()=>{
   grip('M0-140A140 140 0 1 1-.01-140Z',wine);
   P('M-132-19L-39-34H39L132-19V16L46 27 24 138H-24L-46 27-132 16Z',leather,'#101114',3);
   for(const d of [-1,1]){P('M'+d*118+' -9l'+(-d*52)+'-8v20l'+(d*52)+' 4Z','#1a1b20');stitch('M'+d*101+' 18l'+(-d*55)+' 8',wine)}
   C(0,0,56,leather,'#0a0b0d',3);C(0,0,46,null,'#4c4c51',1.5);
   P('M-23-7C-22-28 22-28 23-7C24 18-24 18-23-7ZM-22-13Q-5-8 0 0Q5-8 22-13',null,metal,3);
   T('SRS AIRBAG',0,30,6);T('NARDI',0,106,8);hit('horn',-46,-46,92,92,'Horn',true)
 });finish(-151)
}
