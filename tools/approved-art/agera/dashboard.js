const vehicleFeatures={
  intro:'Use the centre ring to raise the nose, adjust the rear wing or switch fuel maps. Tap the display for boost, chassis data and trip distance.',
  doorName:'Dihedral synchro-helix doors',hinge:'415px 229px',doorTransform:'translate(-33px,-9px) rotate(-63deg) scale(.55,.87)',
  paint:'Graphite carbon · vermilion coachline · Aircore five-spoke wheels',
  cabin:'Ghost-lit aluminium centre ring · digital instruments · hydraulic chassis lift',cover:'rear clamshell',start:'Twin-turbo V8',
  shortcuts:[['telemetry','Instrument page'],['trip','Reset trip'],['lift','Hydraulic lift'],['aero','Active wing'],['fuel','Fuel map'],['roof','Remove / fit hardtop']],
  controls:app=>({
    telemetry:()=>{app.state.rsPage=((app.state.rsPage||0)+1)%3;},
    trip:()=>{app.state.rsTrip=app.state.distanceM;app.showToast('Trip distance reset');},
    fuel:()=>app.toggleFuel(),hazard:()=>{app.state.hazards=!app.state.hazards;},
    roof:()=>{
      if(Math.abs(app.state.speedMps)>.25){app.showToast('Stop the car to move the roof panel.');return;}
      app.state.rsRoofOff=!app.state.rsRoofOff;
      app.showToast(app.state.rsRoofOff?'Hardtop stowed under the bonnet.':'Hardtop secured.');
    },
    temp:()=>app.setToggle('heat'),fan:()=>app.setToggle('coolingFans'),
  }),
  update:app=>{
    const s=app.state;
    if(s.rsTrip>s.distanceM)s.rsTrip=0;
    if(document.body.classList.contains('view-exterior')){
      app.el.exteriorArt.querySelector('[data-indicator]').style.opacity=s.hazards&&Math.floor(s.time*2.8)%2?'1':'0';
    }
  }
};
function drawCockpit(ctx,w,h,s,app,overview=false){
  const {P,R,T,C,G,bolt,carbon,hit,wheel,stitch,finish}=cabinDrawing(ctx,w,h,s,app,'agera',overview,119);
  const hide=G(0,-145,0,400,['#53545a','#292b30','#111418','#343336']);
  const metal=G(-17,-43,29,49,['#454c51','#cbd0cd','#737c82','#e0e4df','#43494e']);
  const scarlet='#b94438',blue='#80c5f7',page=s.rsPage||0;
  const speed=Math.round(Math.abs(s.speedMps)*3.6),gear=s.gearMode==='G'?s.curGear:s.gearMode;
  P('M-1200-60Q-680-108-258-78Q-162-94-119-123Q-34-153 68-125L165-86Q250-77 335-103Q610-136 1120-68V550H-1200Z',hide,'#62656a',1.5);
  if(overview){
    R(-535,394,1650,243,0,'#10151a');
    P('M-570-84L-468-243H973L1060-82 892-83 813-200-336-200-397-64Z',carbon,'#414a51',3);
    P('M-142-208Q-63-198 22-202L81-161 155-164 196-202H486',null,'#252c33',7);
    if(!s.rsRoofOff){
      P('M-266-238h1090l-40 75-352-16-317 2-327 24Z',carbon,'#4f5558',2);
      for(const x of[-126,670]){
        R(x,-193,62,23,6,metal,'#20272b',2);
        R(x+6,-188,50,13,4,'#151c22');
        P('M'+(x+9)+' -181h42',null,'#b5573f',4);
        hit('roof',x-8,-202,79,42,'Stow hardtop');
      }
    }else{
      P('M-266-238h1090l-40 38-442 9-554-5Z','#b9d7e1');
      hit('roof',-156,-200,185,39,'Refit hardtop');
      T('FIT  ROOF',-75,-177,11,'#2c3942');
    }
    R(235,-209,178,37,11,'#161d22','#646f75',1.5);
    R(242,-204,164,25,8,G(0,-204,0,-177,['#7b9da9','#cecec2','#535c59']));
  }
  if(s.rsRoofOff){
    P('M-205-438L100-516 174 20 40 89-109 58Z','#ffe9b218');
  }
  P('M-710-47Q-396-83-231-53L-185 7 111 28 197-56Q260-64 327-75Q481-99 583-87L1113-47 1101 83Q660 122 425 73L214 112-161 94Q-427 20-720 48Z',carbon,'#53585f',1.2);
  P('M-730 43Q-424 13-176 86L206 105 413 65Q717 112 1088 75',null,scarlet,3);
  stitch('M-727 51Q-425 22-177 93L208 113 414 73Q716 121 1088 82','#a47c78');
  P('M-163-42Q-166-105-102-125Q-25-158 60-135Q114-123 153-80L139-30 102 13-122 10Z','#0c1218',scarlet,2.5);
  P('M-143-43Q-144-98-83-119Q2-148 76-112L131-72 116-25 79 2-111 0Z','#19202a','#454f58',3);
  // Paired shift lamps sit outside the arc. The red sector follows engine speed.
  for(let i=0;i<5;i++)for(const side of [-1,1]){
    const lit=s.ignition&&s.rpm/app.SPEC.redlineRpm>.64+i*.075;
    C(side*(72+i*9),-91+i*3,2.5,lit?(i>2?'#ff543b':'#62e3ae'):'#34414c','#101b20',.6);
  }
  ctx.save();ctx.translate(0,-64);
  C(0,0,62,'#101b29',metal,2);C(0,0,56,'#08121b','#3472a1',2);
  for(let i=0;i<=64;i++){const a=(-222+i*265/64)*Math.PI/180,r=i%8?51:46;
    P('M'+Math.cos(a)*r+' '+Math.sin(a)*r+'L'+Math.cos(a)*55+' '+Math.sin(a)*55,null,i>=55?'#f77561':i<64*s.rpm/app.SPEC.redlineRpm?blue:'#526674',i%8?1.3:2.5);
    if(i%8===0)T(i/8,Math.cos(a)*39,Math.sin(a)*39+2,7,'#c9e4eb');
  }
  const needle=(-222+265*Math.min(1,s.rpm/app.SPEC.redlineRpm))*Math.PI/180;
  ctx.save();ctx.rotate(needle);P('M30-1.4L56 0 30 1.4Z','#f4895b');ctx.restore();
  T(gear,0,3,26,'#d3eeff','center','700');T(speed,0,24,18,'#f1f4eb');T('km/h',0,33,5.8,blue);ctx.restore();
  for(const[x,title,value]of[[-99,'BOOST',(s.boostBar||0).toFixed(1)],[96,'OIL',Math.round(s.oilTempC)+'°']]){
    T(title,x,-78,6.5,blue);T(value,x,-60,14);P('M'+(x-18)+' -54h36',null,'#437898',1);
  }
  function jet(x,y){C(x,y,28,metal,'#0b131a',2);C(x,y,22,'#12191e','#839198',1);
    ctx.save();ctx.beginPath();ctx.arc(x,y,20,0,2*Math.PI);ctx.clip();
    for(let j=-20;j<=20;j+=6)P('M'+(x-24)+' '+(y+j)+'q23 3 48-1',null,'#738088',2.4);
    ctx.restore();R(x-5,y-6,10,12,4,metal);}
  P('M-435 60L-269 62Q-208 80-134 96L-129 151Q-276 274-433 266Z','#11191f','#3c454a',1.4);
  P('M-421 78Q-305 75-191 113L-202 135Q-368 172-408 136Z',carbon,'#5a6365',1.4);
  P('M-244 109l57 7-13 11-51-5Z',metal,'#13212a',1.5);
  hit('driverDoor',-253,101,74,32,'Driver door latch');
  P('M467 128Q687 188 914 94L915 213 575 273Z','#11161b','#41474b',1.2);
  P('M468 143l95 11-15 11-58-1Z',metal,'#101418',1.5);
  hit('passengerDoor',461,134,103,38,'Passenger door latch');
  jet(281,-77);jet(348,-77);jet(719,-53);jet(-301,-36);
  for(const [x,y]of [[-301,-36],[281,-77],[348,-77],[719,-53]]){
    for(let i=0;i<24;i++){const a=i*Math.PI/12;
      P('M'+(x+23*Math.cos(a))+' '+(y+23*Math.sin(a))+'l'+2.4*Math.cos(a)+' '+2.4*Math.sin(a),null,'#29343a',.65);}
  }
  P('M229-44Q295-57 389-42L445 297Q390 354 298 357L244 216Z',metal,'#161c20',3);
  P('M239-37Q304-47 381-35L432 294Q384 338 307 346L253 214Z',carbon,'#475057',1);
  P('M248-26l125-2 12 81-131 12Z','#050e15',metal,3);
  T(['PERFORMANCE','CHASSIS','TRIP COMPUTER'][page],314,-10,8,blue,'center','700');
  const rows=page===0?[['BOOST',(s.boostBar||0).toFixed(2)+' bar'],['MAP',s.e85?'E85 · 1 MW':'PETROL'],['RPM',Math.round(s.rpm)]]:page===1?[['WING',s.aeroAuto?'AUTOMATIC':'FIXED'],['LIFT',s.rideHeight===1?'RAISED':'NORMAL'],['LATERAL',(s.lateralG||0).toFixed(2)+' g']]:[['DISTANCE',((s.distanceM-(s.rsTrip||0))/1000).toFixed(2)+' km'],['SPEED',speed+' km/h'],['LAP',s.lap.bestMs?(s.lap.bestMs/1000).toFixed(2)+' s':'—']];
  for(const[i,[name,value]] of rows.entries()){T(name,259,-1+i*16,6,'#849eb4','left');T(value,368,0+i*16,8,'#d7e9ec','right');P('M259 '+(4+i*16)+'h108',null,'#29465a',.7);}
  hit('telemetry',246,-27,140,82,'Cycle telemetry');
  for(const[i,k]of ['temp','fan','cool'].entries()){const x=277+i*46;C(x,85,17,metal,'#121a21',1.8);C(x,85,11,'#202c33','#b5c2c7',1);P('M'+x+' 75v5',null,blue,2);T(['HEAT','FAN','A/C'][i],x,110,7);
    C(x,87,3.2,[s.heat,s.coolingFans,s.cool][i]?blue:'#5c6971');
    for(let j=0;j<10;j++){const a=j*.52-3.9;C(x+14*Math.cos(a),85+14*Math.sin(a),.8,'#333e45');}hit(k,x-18,67,36,38,['Cabin heat','Cooling fans','Air conditioning'][i]);}
  ctx.save();ctx.translate(341,179);C(0,0,68,metal,'#17222b',2);C(0,0,61,'#12202a','#536e80',1.3);
  const ring=[['WING','aero'],['LIFT','lift'],['LIGHT','lights'],['TRIP','trip'],['DOOR','driverDoor'],['E85','fuel'],['KES','esc'],['VIEW','telemetry']];
  ring.forEach(([name,key],i)=>{const a=i*Math.PI/4-Math.PI/2;ctx.beginPath();ctx.arc(0,0,56,a-.33,a+.33);ctx.strokeStyle=blue;ctx.lineWidth=3;ctx.stroke();
    const engaged={aero:s.aeroAuto,lift:s.rideHeight===1,lights:s.lights,driverDoor:s.doors.driver,fuel:s.e85,esc:s.esc}[key];
    ctx.save();ctx.rotate(a);P('M25-11L51-21 54-2 51 19 25 10Z',engaged?'#235172':'#17252f','#556876',.9);ctx.restore();
    const x=Math.cos(a)*43,y=Math.sin(a)*43;T(name,x,y+2.5,6.1,'#d0e7fc');hit(key,341+x-14,179+y-11,28,22,name);});
  C(0,0,24,'#272d31','#cf5747',2.4);T('ENGINE',0,-1,6.1);T('START',0,8,7,'#e1c1b9');hit('power',319,157,44,44,'Engine start stop');ctx.restore();
  if(s.hazards&&Math.floor(s.time*2.8)%2){
    P('M-86-37l10-6v4h9v5h-9v4ZM87-37l-10-6v4h-9v5h9v4Z','#ffbb5f');
  }
  R(334,254,33,19,4,'#25262b',metal);T('△',350,269,14,s.hazards?'#ff917b':'#cf6b60');hit('hazard',331,250,39,27,'Hazard lights');
  if(overview){
    P('M-431 233L-256 188-190 244-222 524-385 576-443 510Z M839 214L1018 102 1024 569 887 511Z',carbon,'#464f55',2.4);
    P('M-372 292l104-44-26 48-84 44Zm1231-25 116-64-17 45-81 49Z',hide,'#95544c',3.3);
    P('M310 278l106 4 7 64-112 3Z','#0a0c0f','#343f49',3);
  }
  C(359,310,26,'#080e13',metal,4);T('Agera',637,42,20,'#a6afb0','center','italic');T('RS',680,40,13,scarlet);
  if(overview){
    P('M-416 250L-106 129 183 165 243 475 114 619-311 582Z','#0b1116','#363d44',2);
    P('M486 234Q635 254 987 168L1020 606H467Z','#0b1319','#474c51',2);
    P('M293 349l145-29 90 267-236 18Z',carbon,'#545e65',3);
    P('M341 345l81-13 45 217-118 9Z',hide,'#85504c',1.8);
    stitch('M346 352l68-11 44 199-104 9Z','#be7973');
    for(const x of[-7,704]){P(`M${x-119} 528q-15-114 14-191l34-96q16-22 71-23 56 0 73 24l32 101q24 65 15 176-110 48-239 9Z`,hide,'#864d47',2);
      P(`M${x-87} 325l36 35-9 120-31 28-14-99Z M${x+87} 325l-36 35 9 120 31 28 14-99Z`,carbon,'#6a5b57',1.2);
      for(let j=0;j<7;j++)stitch(`M${x-76} ${328+j*23}q74 28 152 0`,'#a4645a',1.3);
      P(`M${x-68} 250q68-25 136 0l-20 56q-48 21-96 0Z`,carbon,'#5d5759',2);
      for(const t of[-42,42])R(x+t-15,266,30,12,5,'#0b1218','#777e81',1.4);
      P(`M${x-84} 304l32 41 6 156 M${x+84} 304l-32 41-6 156`,null,'#9f4536',4);
      if(s.harness&&x<0){P(`M${x-47} 282l26 191 77-190M${x-86} 463l173 9`,null,'#48494b',18);C(x-9,468,15,metal);}
      hit('belt',x-77,326,154,170,'Latch or release harness');
    }
  }
  wheel(()=>{for(const d of[-1,1]){ctx.save();ctx.scale(d,1);P('M103-86q19-12 26-3l7 104-16 10-13-54Z',metal,'#141b20',1.8);ctx.restore();}
    hit('up',109,-91,28,94,'Right paddle',true);hit('down',-136,-91,28,94,'Left paddle',true);
    const rim='M-103-86Q-13-159 80-110C171-66 168 42 101 108Q40 153-46 139C-142 119-177 4-103-86Z';
    P(rim,null,'#0c1215',29);P(rim,null,hide,23);stitch(rim,'#b4685c',1.4);
    P('M-91-104Q-7-160 78-108',null,carbon,20);P('M-47 136Q2 150 52 131',null,carbon,19);
    P('M-139-20L-54-21Q0-57 53-23L140-23 134 15 53 32 23 123-23 124-51 35-134 15Z',carbon,metal,1.8);
    for(const[x,k,c]of[[-100,'telemetry','INFO'],[100,'aero','AERO']]){C(x,-1,16,'#18242d','#72a5cb',1.6);T(c,x,2,6.5,blue);hit(k,x-20,-21,40,40,c,true);}
    for(const side of [-1,1]){
      for(let k=0;k<4;k++){const a=k*Math.PI/2;
        C(side*100+20*Math.cos(a),-1+20*Math.sin(a),2.2,blue,'#16232d',.6);}
      P('M'+side*130+' -43l'+side*6+' 32',null,'#5d6161',4);
    }
    P('M-49-35Q0-63 51-34L59-6Q55 38 2 59Q-50 42-58 0Z',hide,'#656767',1.4);
    P('M-13-16Q0-20 13-16L11 3Q7 13 0 17Q-9 13-12 3Z','#cfa455',metal,1);
    for(let i=0;i<3;i++)P('M-10 '+(-12+i*6)+'l19 5',null,i%2?'#8c2932':'#314c67',3);
    hit('horn',-44,-33,88,78,'Horn',true);
  });finish(-149);
}
