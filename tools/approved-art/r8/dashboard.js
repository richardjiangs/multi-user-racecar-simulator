const vehicleFeatures={
  paint:'Ascari Blue · carbon sideblades · fixed rear wing · 20-inch milled wheels',
  cabin:'Monoposto dashboard · single 12.3-inch Virtual Cockpit · satellite controls · blue-stitched buckets',
  start:'5.2 FSI V10',cover:'rear hatch',
  controls:app=>({
    view:()=>{app.state.r8View=((app.state.r8View||0)+1)%3;},
    performance:()=>app.toggleRaceAero(),
  }),
};
function drawCockpit(ctx,w,h,s,app,overview=false){
  const {P,C,R,T,G,bolt,carbon}=reviewPaint(ctx,app,'r8b');
  const scale=Math.min(w/1440,h/900)*(overview?.94:.93),ox=w*(overview?.31:.421),oy=overview?h*.295:h*.781,wheelY=overview?70:113;
  const angle=(s.steer||0)*.95,hot=[];
  const hit=(key,x,y,width,height,label,wheel=false)=>hot.push({key,x,y,w:width,h:height,label,wheel});
  ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);
  const leather=G(0,-180,0,540,['#4c5860','#252f3b','#111c27','#27333d','#101a23']);
  const metal=G(-330,-150,509,431,['#d8e2e5','#687d8e','#aebdc5','#273f55','#a1b1bb']);
  const slate=G(0,-135,0,210,['#525f68','#2a3742','#121c27','#343f48']);
  const stitch=d=>{ctx.save();ctx.setLineDash([2,3]);P(d,null,'#5e89b7',1);ctx.restore();};
  P('M-1010-64Q-580-127-276-95Q-108-140 115-110Q465-140 1080-57V620H-1010Z',leather,'#647682',1.2);
  // The driver-side cockpit brow continues around the binnacle into the tunnel.
  P('M-659-38Q-434-57-303-32Q-238-107-184-121Q-14-169 149-122Q210-104 255-27L350 281-344 318-506 208Z',slate,'#7b8992',1.5);
  P('M-670-29Q-425-46-301-18Q-250-117-146-136Q-2-163 142-119Q205-99 241-29L335 274',null,'#111e27',9);
  stitch('M-668-23Q-420-40-303-10Q-249-109-144-128Q-2-155 141-111Q197-89 234-24L329 271');
  P('M-612 42Q-499 9-407 33L-329 193-351 275-681 227Z',leather,'#4e6375',1.1);
  P('M-508 76q77-29 126 27l-8 30-111 21-27-41Z',carbon,'#6a8090',1.1);
  P('M-499 105q43-26 85-14l-19 17-66 17Z',metal,'#c0c7c8',.8);
  hit('driverDoor',-519,73,120,58,'Driver door');
  // Free-standing trapezoid housing, matching the instrument shape visible through the rim.
  const pod='M-225 23Q-211-108-151-126Q-3-154 152-126Q211-102 224 23L177 46H-179Z';
  P(pod,'#080e16','#7e8c97',2);P('M-213 17Q-199-101-147-116Q-1-141 148-116Q200-95 210 16L172 35H-174Z',G(-180,-128,195,44,['#21323e','#071320','#132735']),'#536b7e',1.15);
  P('M-162-108Q-1-130 162-108L172-100Q6-117-170-101Z','#364954');
  const view=s.r8View||0,rpm=s.rpm||0,speed=Math.round(Math.abs(s.speedMps)*3.6),gear=s.gearMode==='G'?s.curGear:s.gearMode;
  const arc=(x,y,r,low,high,stroke,width=1)=>{
    ctx.beginPath();ctx.arc(x,y,r,low,high);ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();
  };
  function infoDial(x,y,name,value,r=26){
    C(x,y,r,'#0b1725','#6b8297',.9);C(x,y,r-4,null,'#324e65',.65);
    T(value,x,y+4,10,'#f2f1ea','center','700');T(name,x,y-r-7,6.8,'#a4c6d6');
  }
  if(view===0){
    C(0,-37,75,'#0e1c2a','#7b9eb9',1.5);C(0,-37,69,null,'#2a4965',1.4);C(0,-37,44,'#050e1b','#597384',1);
    arc(0,-37,65,2.55,6.98,'#526b82',4);
    arc(0,-37,65,6.25,6.98,'#a83946',4);
    arc(0,-37,65,2.55,2.55+4.43*Math.min(1,rpm/10000),'#dde9e8',4.5);
    for(let i=1;i<=10;i++){
      const a=2.13+i*.447;
      T(i,Math.cos(a)*58,-33+Math.sin(a)*58,11,i>=9?'#f77774':'#dce7e9','center','700');
    }
    T(speed,0,-42,24,'#f0f4ee','center','700');T(gear,0,-20,15,'#d3e2e8');
    T('R8',0,-64,10,'#e78383','center','700');
    infoDial(-127,-35,'G METER',(s.lateralG||0).toFixed(1));
    infoDial(124,-43,'LOAD',Math.round(s.throttle*100)+'%');
    T('OIL '+Math.round(s.oilTempC||22)+'°C',153,3,7,'#9ab6cb');
  }else if(view===1){
    T(speed,-84,-28,39,'#eff5ee','center','700');T('km/h',-84,-11,8,'#94b9cd');
    T(gear,94,-30,35,'#e7eef0');T('S TRONIC',95,-11,8,'#afcbd8');
    R(-154,3,307,12,3,'#132a44','#596f80',.7);
    R(-153,4,Math.max(1,305*Math.min(1,rpm/8700)),10,2,'#bf555c');
    T('ENGINE '+Math.round(rpm)+' rpm',0,-78,9,'#a8bdcc');
  }else{
    infoDial(-125,-37,'COOLANT',Math.round(s.waterTempC||22)+'°',33);
    infoDial(126,-37,'OIL',Math.round(s.oilTempC||22)+'°',33);
    T(speed,0,-34,35,'#f3f2e7','center','700');T('km/h  ·  '+gear,0,-12,8,'#9cc0d7');
  }
  T('quattro',0,-104,8,'#d3e2e8','center','700');T('◖',-171,-74,10,s.lights?'#89d6ae':'#455a65');
  T((s.distanceM/1000||0).toFixed(1)+' km',-152,20,7,'#9abcca');
  T(s.driveMode==='race'?'PERFORMANCE':s.driveMode==='wet'?'COMFORT':'DYNAMIC',145,20,7,'#becfe2');
  hit('view',-72,-105,144,78,'Virtual Cockpit view');
  // No centre infotainment display. Vertical fins and three climate turbines are visible.
  const vent=(x,y,width)=>{
    P(`M${x} ${y}l${width} 6 15 48-9 8h-${width+7}l-11-47Z`,'#071521',metal,2);
    for(let i=1;i<width/11;i++)P(`M${x+8+i*11} ${y+9}l13 44`,null,'#4d6372',1.6);
    R(x+width*.48,y+19,9,19,2,metal,'#182d3c',.7);
  };
  vent(-468,-26,116);vent(271,-33,242);
  P('M263 35Q397 48 547 28L564 104 536 160H257Z',carbon,'#718596',1.2);
  for(const[x,key,label,icon]of[[305,'cool','A/C','❄'],[403,'cool','AUTO','21°'],[503,'heat','DEFROST','▱']]){
    P(`M${x-31} 65Q${x} 26 ${x+31} 65l-10 67h-42Z`,'#0b1924','#5d7284',1.2);
    C(x,75,26,'#132732',metal,2.2);C(x,75,21,'#182933','#96adbc',.85);
    for(let i=0;i<24;i++){const a=i*Math.PI/12;C(x+Math.cos(a)*23,75+Math.sin(a)*23,.68,'#a5b4bb');}
    T(icon,x,78,11,'#d9e5e8','center','700');T(label,x,107,5.6,s[key]?'#edc580':'#9eb0bd');
    hit(key,x-31,43,62,87,label);
  }
  P('M558 92Q740 94 888 35L886 130Q733 188 567 165Z',leather,'#435a69',1.1);
  P('M676 88l89-17-13 13-86 19Z',metal,'#587689',1);
  T('R8',711,92,8,'#20364b','center','700');
  P('M243 184Q395 145 528 176L559 541 222 594Z',carbon,'#5f7484',1.2);
  P('M267 200L499 194 518 352 246 375Z',G(262,194,477,350,['#7b8e99','#213545','#405367','#0c1d2a']),'#a4b4bf',1.3);
  P('M317 243l74-10 13 90-96 8Z','#091725','#576e81',1.1);
  P('M345 307l-12-66q-18-16-1-40l47-7q38 9 35 36l-22 29-3 42Z',metal,'#526877',1.5);
  P('M328 232q-18-23 3-40l46-10q39 3 42 32l-13 16-60 14Z',leather,'#7b8e99',1.1);
  stitch('M330 214q42-16 76-13');
  for(const[i,k,g]of[[0,'reverse','R'],[1,'neutral','N'],[2,'drive','D/S']]){
    T(g,281,250+i*25,8,s.gearMode===g||s.gearMode==='G'&&i===2?'#f28487':'#b1c8d5');
    hit(k,265,233+i*25,34,23,'Select '+g);
  }
  C(410,430,41,metal,'#122939',2);C(410,430,34,'#172937','#859dab',1.1);
  for(let i=0;i<36;i++){const a=i*Math.PI/18;P(`M${410+Math.cos(a)*34} ${430+Math.sin(a)*34}l${Math.cos(a)*5} ${Math.sin(a)*5}`,null,'#798e9a',.8);}
  T('MMI',410,435,10,'#dce8e9');hit('view',365,384,91,94,'MMI menu');
  for(const[x,y,label,key]of[[340,405,'NAV','map'],[477,401,'RADIO','radio'],[338,462,'MENU','view'],[483,465,'BACK','view']]){
    R(x-22,y-11,44,22,4,'#233846','#62788b',.8);T(label,x,y+3,6.7);hit(key,x-22,y-11,44,22,label);
  }
  // Alcantara flat-bottom wheel, dedicated drive-select/performance and start satellites.
  ctx.save();ctx.translate(0,wheelY);ctx.rotate(angle);
  for(const side of[-1,1]){ctx.save();ctx.scale(side,1);P('M103-74q18-13 25 3l4 115-13 5-12-25Z',metal,'#acbfc7',1);T(side>0?'+':'−',117,-58,12,'#244253');ctx.restore();}
  hit('up',103,-79,32,129,'Shift up',true);hit('down',-135,-79,32,129,'Shift down',true);
  const rim='M-81-123Q0-159 81-123C159-73 155 61 91 115L76 128H-77L-94 115C-155 61-159-73-81-123Z';
  P(rim,null,'#050e15',29);P(rim,null,slate,24);stitch(rim);
  P('M-137-38L-55-24H55L137-38 132 27 57 37 30 122H-28L-57 37-132 27Z',metal,'#1a2d41',1.9);
  P('M-124-26l68 11-3 36-65-7ZM124-26l-68 11 3 36 65-7Z','#223644','#8497a3',.8);
  P('M-38 50l14 58h48l15-58Z',carbon,'#284658',.7);
  for(const[x,key,caption]of[[-108,'view','VIEW'],[-76,'map','MAP'],[76,'radio','MEDIA'],[108,'lights','LIGHT']]){
    R(x-12,-8,24,16,3,'#142637','#5a768c',.65);T(caption,x,2,5.3);hit(key,x-14,-10,28,21,caption,true);
  }
  C(0,1,62,'#11202e','#8ea4ae',1.3);C(0,1,54,leather,metal,1.2);stitch('M-44-18Q0-59 44-18Q63 31 0 51Q-63 31-44-18Z');
  for(let i=0;i<4;i++)C(-19.5+i*13,0,8.4,null,'#cad7d9',1.7);
  T('AIRBAG',0,28,5.5,'#7897aa');hit('horn',-46,-44,92,88,'Horn',true);
  for(const[x,y,k,txt]of[[-75,57,'mode','DRIVE'],[75,57,'power','START'],[-69,91,'performance','PERF']]){
    C(x,y,17,k==='power'?'#b83741':'#233647',metal,1.4);T(txt,x,y+2.4,6,'#eee8df','center','700');hit(k,x-18,y-18,36,36,txt,true);
  }
  T('R8',0,118,10,'#e9dbd4','center','700');ctx.restore();
  if(overview){
    for(const x of[-44,797]){
      P(`M${x-73} 305Q${x-142} 248 ${x-94} 216Q${x} 176 ${x+94} 216Q${x+142} 248 ${x+73} 305L${x+124} 550Q${x} 573 ${x-124} 550Z`,carbon,'#637d8b',1.4);
      P(`M${x-78} 225Q${x} 197 ${x+78} 225L${x+60} 436 ${x+109} 516Q${x} 566 ${x-109} 516L${x-60} 436Z`,leather,'#526f82',1.2);
      for(let row=0;row<8;row++)for(let col=0;col<3;col++){const a=x-45+col*36,b=274+row*26;P(`M${a} ${b}l18-12 18 12-18 12Z`,null,'#455f79',.85);}
      R(x-31,219,62,24,8,'#0c1d2a','#567689',1);T('R8',x,235,10,'#dcdfe0','center','700');
      stitch(`M${x-75} 228Q${x} 204 ${x+75} 228L${x+61} 430 ${x+100} 515`);
    }
  }
  ctx.restore();
  app.r8ReviewLayout={ox,oy,scale,angle,wheelY,hot,topY:oy-150*scale,overview};
}
