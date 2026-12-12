const vehicleFeatures={
 doorName:'Four doors',hinge:'396px 152px',doorTransform:'scaleX(.36) skewY(9deg)',
 intro:'Tap the centre dial for miles or kilometres. The clock dims the Gallery. Use the fluted controls below the screen for climate and ride. Select D and hold W to drive.',
 paint:'Arctic White · Midnight · gold coachline',cabin:'Navy hide · open-pore walnut · The Gallery',cover:'V12 cover',start:'Phantom',tip:'Select D, then W or ↑.',
 shortcuts:[['spirit','Spirit of Ecstasy'],['ride','Magic Carpet Ride'],['umbrella','Door umbrella']],
 prepare:a=>{
  const style=document.createElement('style');style.textContent=`
  .panel-computer{width:min(650px,calc(100vw - 24px));max-height:min(70vh,710px)}
  .panel-computer .smart-screen{display:block;min-height:0}
  .panel-computer .map{height:clamp(196px,39vh,414px);min-height:0}
  .panel-computer .computer-controls{max-height:240px;overflow:auto}
  .panel-computer .destination-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  #rrMapBar{display:flex;gap:6px;margin:0 0 6px}#rrMapBar button{flex:1;padding:5px;min-height:26px}
  @media(min-width:760px){
   body.view-drive #gpsUnit[data-mode=dashboard]{height:clamp(182px,29vh,275px)!important;width:24vw!important;bottom:41vh!important}
   body.view-drive:has(#gpsUnit[data-mode=dashboard]) .drive-help{display:none}
   body.view-computer .drive-help{display:none}
  }
  .panel-engine{width:min(600px,calc(100vw - 24px))}
  #cabinArt{min-height:0!important;background:none}
  .view-engine .panel-engine{display:block}
  #exteriorArt [data-coach]{transition:transform .6s;transform-origin:901px 175px;cursor:pointer}
  #exteriorArt [data-umbrella],#exteriorArt [data-spirit]{transition:opacity .32s}
  .view-drive .seatpad{grid-column:1;grid-row:1;grid-template-columns:1fr auto!important}
  #rrForce{width:100%;height:51px;display:block}
  .view-drive .seat-actions{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
  .view-drive .seat-actions button{min-width:31px}
  .view-drive .seatpad>div:first-child{display:none}
  .view-drive .seatpad .small{font-size:9px}
  .view-drive .console #hornBtn{grid-column:auto}
  .view-drive .console #hazardBtn{grid-column:span 2}
  .view-drive .console button{white-space:nowrap;padding:3px}
  .view-drive #toast{pointer-events:none}
  @media(min-width:760px){.view-drive .gearbox .cluster{grid-template-columns:repeat(4,1fr)}
  .view-drive .gearbox .pedals{display:grid;gap:5px}
  .view-drive .gearbox .pedal{min-width:0}.view-drive .gearbox .pedal input{max-width:100%}}
  @media(max-width:759px){.view-drive .seatpad{display:none}}
  `;document.head.append(style);
  const el=a.el;
  el.engineBay=document.getElementById('engineBay');
  a.state.engineCoverOpen=false;a.state.inMiles=true;
  document.getElementById('coverBtn').onclick=()=>a.state.engineCoverOpen=!a.state.engineCoverOpen;
  const pad=document.createElement('canvas');pad.id='rrForce';pad.width=360;pad.height=112;pad.setAttribute('aria-label','Lateral and longitudinal acceleration');
  document.querySelector('.seat-actions').before(pad);
  a.forceCtx=pad.getContext('2d');
  const mapBar=document.createElement('div');mapBar.id='rrMapBar';
  let follow=true,reset=true,previousCentre=null;
  const followBtn=document.createElement('button'),overviewBtn=document.createElement('button');
  followBtn.textContent='Follow car';overviewBtn.textContent='Overview';
  mapBar.append(followBtn,overviewBtn);el.mapCanvas.parentElement.before(mapBar);
  const selectMap=next=>{follow=next;reset=true;a.drawMap()};
  followBtn.onclick=()=>selectMap(true);overviewBtn.onclick=()=>selectMap(false);
  a.syncPhantomMap=()=>{

    mapBar.style.display=sLondon()?'flex':'none';
    if(!a.renderCityMap||a.rrMapInstalled)return;
    a.rrMapInstalled=true;
    const render=a.renderCityMap;
    a.renderCityMap=(ctx,w,h,options={})=>{
      if(ctx.canvas===el.mapCanvas){
        if(reset){previousCentre=options.centre;reset=false}
        if(options.centre===previousCentre)options.centre=null;
        const centred=follow&&!options.centre;
        followBtn.classList.toggle('active',centred);overviewBtn.classList.toggle('active',!follow&&!options.centre);
        if(follow)options={...options,preset:2};
      }
      return render(ctx,w,h,options)
    };
    document.getElementById('cityDestination')?.addEventListener('change',()=>selectMap(true));
    let previous;
    a.rrSyncGPS=()=>{
      const mode=a.gps?.mode;
      if(mode!==previous&&mode==='dashboard'&&sLondon())a.gps.setPreset(2);
      previous=mode
    }
  };
  function sLondon(){return !!a.state.ldn}
 },
 controls:a=>{
  const s=a.state,press=id=>()=>document.getElementById(id).click();
  return {gearP:()=>a.setGear('P'),belt:()=>a.latchBelt(),lights:press('lightsBtn'),spirit:press('spiritBtn'),umbrella:press('umbrellaBtn'),
   rearL:()=>a.toggleDoor('rearLeft'),rearR:()=>a.toggleDoor('rearRight'),gallery:()=>a.toggleGallery(),
   ride:press('rideBtn'),hazard:press('hazardBtn'),cruise:press('cruiseBtn'),audio:press('audioBtn'),
   stars:press('starsBtn'),massage:press('massageBtn'),heat:press('heatBtn'),memory:press('memoryBtn'),
   page:()=>s.rrPage=((s.rrPage||0)+1)%3,unit:()=>s.inMiles=!s.inMiles,glass:()=>a.toggleWindows(),
   blind:press('privacyBtn'),fold:()=>s.rrHidden=!s.rrHidden}
 },
 update:a=>{
  const s=a.state,body=document.body.classList;
  a.syncPhantomMap();a.rrSyncGPS?.();
  if(body.contains('view-exterior')){
   const b=a.el.exteriorArt,coach=b.querySelector('[data-coach]');
   if(!coach.onclick)coach.onclick=()=>a.toggleDoor('rearLeft');
   coach.style.transform=s.doors.rearLeft?'scaleX(.31) skewY(-13deg)':'none';
   b.querySelector('[data-far-rear]').style.opacity=s.doors.rearRight?'1':'0';
   b.querySelector('[data-spirit]').style.opacity=s.spiritUp?'1':'0';
   b.querySelector('[data-umbrella]').style.opacity=s.umbrellaOut?'1':'0'
  }
  if(body.contains('view-engine'))document.getElementById('rrEngineRead').textContent=Math.round(s.rpm)+' rpm   ·   '+Math.round(s.torqueNm)+' Nm';
  if(!body.contains('view-drive'))return;
  const ctx=a.forceCtx,{P,T,C}=reviewPaint(ctx,a,'rrForce'),lat=s.lateralG||0,long=(s.chLastAccel||0)/9.81;
  ctx.clearRect(0,0,360,112);
  for(const r of [22,44])C(58,56,r,null,'#566270',2);
  P('M58 6V106M8 56H108',null,'#718596',1);
  const scale=44/Math.max(.85,Math.hypot(lat,long));C(58+lat*scale,56-long*scale,7,'#ecc385');
  T('G  F O R C E',134,30,18,'#e9d1a8','left');T('LAT   '+lat.toFixed(2)+' g',134,63,22,'white','left');T('LONG  '+long.toFixed(2)+' g',134,94,22,'white','left')
 }
};
function drawCockpit(ctx,w,h,s,app,overview){
 const q=station(ctx,w,h,s,app,'phantom',overview,124),{P,C,R,T,G,hit,stitch,wheel,finish,metal,dark,speed,gear,key}=q;
 const gold='#ebcc96',pearl='#f8f3e6',navy=G(0,-148,0,300,['#4c5c70','#1b2938','#070f1b','#243349','#0c121f']);
 const wood=G(0,-96,0,94,['#412719','#94542e','#4d2b20','#341c15','#6c3e27','#241611']);
 const chrome=G(0,-90,0,90,['#8e9396','#e5eaed','#687278','#fffdf3','#7a8896']);
 const reserve=Math.max(0,Math.round(100*(1-s.torqueNm/app.SPEC.peakTorqueNm)));
 const v=s.inMiles?Math.round(speed/1.609344):speed;
 if(s.stars){
  ctx.save();
  for(let j=0;j<144;j++){
   const x=(j*377.71)%1660-665;
   const y=overview?-213-((j*77.4)%42):(-h*.72+((j*43)%Math.max(1,h*.05)))/Math.min(w/1440,h/900)/.865;
   C(x,y,j%3===0?1.45:.72,j%5===0?gold:pearl)
  }
  ctx.restore()
 }
 P('M-1500-69L-238-104Q-159-152 3-152Q143-152 206-109L1550-87V850H-1500Z',navy);
 stitch('M-828-82L-221-94Q-140-143 2-143Q149-143 198-99L1182-85','#bd9f75',1.7);
 R(-1140,-89,2440,163,17,wood,chrome,4);
 for(let i=0;i<23;i++)P('M-840 '+(-85+i*7)+'q280 -12 633 0t607 0t734 0',null,i%3?'#e1a36335':'#1b070952',1.4);
 R(-330,-89,1280,110,10,G(0,-90,0,30,['#5b6570','#182331','#0c141e','#27343c']),metal,3);
 R(-187,-131,372,140,36,'#090f19',chrome,4);
 const dial={face:'#101825',needle:pearl,ink:'#f3e7cc',font:7};
 scaleDial(ctx,q,-105,-61,52,reserve,100,20,4,{...dial,start:404,span:-268,tag:'RESERVE'});
 scaleDial(ctx,q,0,-67,63,v,s.inMiles?180:300,s.inMiles?20:30,5,{...dial,font:9});
 scaleDial(ctx,q,106,-61,51,s.brake*100,100,25,5,{...dial,tag:'BRAKE'});
 T('POWER',-105,-74,6,gold);T(gear,106,-78,13,gold);
 R(-30,-47,60,23,5,dark);T(v+' '+(s.inMiles?'mph':'km/h'),0,-31,13,pearl);
 hit('unit',-51,-122,102,100,'Speed units');
 function vent(x,y,r){
  C(x,y,r+3,chrome);C(x,y,r,dark,metal,2);
  for(let j=-3;j<=3;j++){const len=Math.sqrt((r-3)**2-(r*j/4)**2);R(x+r*j/4-1.8,y-len,3.6,2*len,1,metal)}
  R(x-6,y-4,12,8,2,chrome);
 }
 for(let x of [-262,213,507,878])vent(x,-32,31);
 // Guilloche waves and an inset mechanical clock beneath one pane of glass.
 ctx.save();ctx.beginPath();ctx.rect(536,-83,302,95);ctx.clip();
 for(let j=0;j<37;j++){
  const h=-74+j*2.2;
  P('M530 '+h+'Q604 '+(1.7*h+80)+' 697 '+(-76-j*.35)+'T876 '+h,null,s.galleryLit?(j%4?gold:'#f9edda'):'#494135',.85);
 }
 ctx.restore();
 const now=new Date(),mins=now.getMinutes();
 C(699,-34,47,metal);C(699,-34,42,navy,gold,2);
 for(let i=0;i<60;i++){
  ctx.save();ctx.translate(699,-34);ctx.rotate(Math.PI*i/30);R(-.7,-37,i%5?1:2,i%5?3:6,0,pearl);ctx.restore()
 }
 T('RR',699,-47,8,gold);
 for(const [theta,len,sw] of [[(now.getHours()+mins/60)*Math.PI/6,22,3],[mins*Math.PI/30,31,2]]){
  ctx.save();ctx.translate(699,-34);ctx.rotate(theta);P('M0 5V-'+len,null,pearl,sw);ctx.restore()
 }
 C(699,-34,3,gold);hit('gallery',553,-81,265,94,'The Gallery');
 R(249,-91,219,117,6,wood,metal,4);
 if(!s.rrHidden){
  R(254,-86,209,106,4,G(0,-86,0,20,['#243341','#070c13']));
  const page=s.rrPage||0,ns=s.nextSig,J=!page&&app.junctionAhead?.();
  const title=s.atShop||s.ldn?.road?.name||s.shopNear?.name||s.route?.name||'London';
  T([String(title).slice(0,26),'POWER RESERVE','SERENITY'][page],359,-65,11,gold);
  P('M272-55H445',null,'#746854',1);
  if(!page){
   if(ns&&ns.gap>-8&&ns.gap<420){
    C(276,-36,5,ns.state==='red'?'#f55248':ns.state==='green'?'#86efab':'#ffbf36');
    T(ns.name.slice(0,18)+'  '+Math.max(0,Math.round(ns.gap))+' m  '+Math.ceil(ns.left)+'s',366,-32,10,pearl)
   }else T(s.shopNear?Math.round(s.shopNear.gap)+' m to stop':s.route?.active?'Navigation':'Free drive',359,-32,12,pearl);
   const ways=J?.choices?.slice().sort((a,b)=>a.turn-b.turn)||[];
   if(ways.length)ways.slice(0,3).forEach((way,i)=>{const x=358+(i-(Math.min(ways.length,3)-1)/2)*64;T((way.turn<-.42?'←':way.turn>.42?'→':'↑')+' '+way.link.road.name.slice(0,7),x,-5,9,gold)});
   else T((s.distanceM/1000).toFixed(2)+' km',359,-5,11,gold)
  }else{
   T(page===1?reserve+'%':s.magicRide?'Magic Carpet Ride':'Sport',359,-24,17,pearl);
   T(page===1?Math.round(s.rpm)+' rpm    '+Math.round(s.torqueNm)+' Nm':s.massage?'Massage active':'Quiet cabin',359,0,10,gold)
  }
 }
 hit('page',254,-85,210,101,'Information display');
 for(let x of [-262,213,507,878]){C(x,25,11,metal);C(x,25,7,'#303940',chrome,2)}
 R(222,37,275,179,26,navy,metal,3);R(235,48,250,37,8,dark,metal,1);
 for(const [i,id,t,lit] of [[0,'stars','STARS',s.stars],[1,'fold',s.rrHidden?'SHOW':'HIDE',s.rrHidden],[2,'hazard','△',s.hazards],[3,'ride','RIDE',s.magicRide]])key(id,240+60*i,51,57,30,t,lit,false,gold);
 for(const [i,id,t,lit] of [[0,'heat','HEAT',s.heat],[1,'cool','A/C',s.cool],[2,'massage','SEAT',s.massage],[3,'audio','AUDIO',s.audioStudio]]){
  const x=265+i*62;lathe(ctx,q,x,124,26,t,lit,gold);hit(id,x-26,98,52,52,t)
 }
 for(const [i,id,t]of [[0,'gearP','P'],[1,'reverse','R'],[2,'neutral','N'],[3,'drive','D']])key(id,243+i*59,163,54,34,t,gear===t,false,gold);
 for(const [x,y,id,t,on]of [[-211,53,'lights','LAMP',s.lights],[-209,108,'spirit','SPIRIT',s.spiritUp],[-205,163,'umbrella','RAIN',s.umbrellaOut],[170,49,'driverDoor','DOOR',s.doors.driver],[167,107,'glass','GLASS',s.windowsOpen],[165,160,'memory','MEM I',false]]){
  lathe(ctx,q,x,y,24,t,on,gold);hit(id,x-24,y-24,48,48,t)
 }
 wheel(()=>{
  C(0,0,122,null,'#05070b',29);C(0,0,122,null,navy,24);C(0,0,108,null,chrome,3);
  ctx.save();ctx.setLineDash([2,3]);C(0,0,115,null,'#978573',1);ctx.restore();
  P('M-114-26L-36-19H36L114-26 109 12 45 28 22 115H-22L-45 28-109 12Z',chrome);
  P('M-109-25L-34-16H34L109-25 101 8 30 21 12 103H-12L-30 21-101 8Z',navy);
  key('cruise',-102,-18,49,29,'CRUISE',s.adaptiveCruise,true,gold);key('page',53,-18,49,29,'INFO',false,true,gold);
  C(0,0,54,navy,metal,2);C(0,0,37,dark,chrome,2);C(0,0,31,null,gold,1);
  ctx.font='30px Georgia,serif';ctx.fillStyle=pearl;ctx.textAlign='center';ctx.fillText('R',-4,7);ctx.fillText('R',4,13);
  hit('horn',-44,-45,88,89,'Horn',true)
 });
 if(overview){
  for(let i of [-1,1]){
   const x=320+i*317;
   ctx.save();ctx.translate(x,281);
   P('M-147 304V107Q-140 41-66 53H66Q140 41 147 107V304Q80 356-147 304Z',navy,metal,3);
   R(-81,0,162,92,28,navy,gold,2);ctx.font='32px Georgia,serif';ctx.fillStyle=gold;ctx.fillText('R',-5,51);ctx.fillText('R',4,60);
   R(-105,110,210,172,34,G(-103,207,103,207,['#927b61','#e6d5b6','#ffefd2','#e6d5b6','#8d765e']),'#e9dabe',3);
   for(const k of [-1,1]){
    ctx.save();ctx.scale(k,1);stitch('M114 304Q142 105 126 97L84 77',gold,1.4);ctx.restore()
   }
   stitch('M-67 82V28Q-67 13-46 13H45Q66 13 66 28V82','#a99b88',1.6);
   for(let j=0;j<11;j++)P('M'+(-83+j*16)+' 121v148',null,'#977f61',2);
   if(i===-1&&s.beltLatched)P('M-132 68L106 301',null,'#191918',18);
   ctx.restore();
   const xx=i===-1?-364:838;
   key(i<0?'rearL':'rearR',xx,248,150,66,'COACH DOOR',i<0?s.doors.rearLeft:s.doors.rearRight);
   key(i<0?'belt':'passengerDoor',xx,344,150,68,i<0?'BELT':'FRONT DOOR',i<0?s.beltLatched:s.doors.passenger);
   for(let j=0;j<12;j++)C(xx+75,510,5+j*5,null,'#76818e',1)
  }
  R(222,270,213,315,28,wood,metal,4);
  for(let i=0;i<23;i++)P('M236 '+(289+i*12)+'q105 -10 184 0',null,i%2?'#73492166':'#f3ce972b',2);
  R(247,305,161,161,24,navy,metal,3);C(328,385,64,metal);C(328,385,57,dark,gold,2);T('SPIRIT',328,391,16,pearl);hit('page',265,323,126,125,'Control dial');key('blind',254,482,150,53,'PRIVACY',s.privacy)
 }
 finish(-152)
}
