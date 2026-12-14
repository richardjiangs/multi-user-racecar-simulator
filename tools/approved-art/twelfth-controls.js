const insetStyle=document.createElement('style');
insetStyle.textContent=`
 @media(min-width:760px){
   .view-drive #toast,.view-drive .toast{bottom:auto;top:26vh;min-width:0;width:max-content;max-width:39vw;padding:7px 12px;font-size:12px}
   body:not(.view-drive) .toast{left:21%;bottom:24vh;min-width:0;width:32vw}
 }
`;
document.head.append(insetStyle);
function station(ctx,w,h,s,app,id,overview,wy){
 const ink=cabinDrawing(ctx,w,h,s,app,id,overview,wy);
 const {P,C,R,G,T,hit,bolt,stitch,carbon}=ink;
 const metal=G(0,-26,8,29,['#757d85','#e2e6e9','#88929b','#444951','#a4b1bc']),dark='#0c1015',speed=Math.round(Math.abs(s.speedMps)*3.6),gear=s.gearMode==='G'?s.curGear:s.gearMode;
 const key=(id,x,y,w,h,title,on=false,rot=false,accent='#bde7ff')=>{
   R(x,y,w,h,Math.min(5,h*.23),G(x,y,x,y+h,on?['#52616a','#1f3441']:['#393e43','#14191e']),on?accent:'#666e76',1);
   T(title,x+w/2,y+h*.64,Math.min(h*.4,w*1.43/title.length,10),on?accent:'#e2e8ec','center','600');
   hit(id,x,y,w,h,title,rot);
 };
 function vent(x,y,w,h){
   R(x,y,w,h,5,dark,metal,2);
   for(let j=5;j<h-2;j+=5)P('M'+(x+4)+' '+(y+j)+'h'+(w-8),null,'#59636d',1.7);
   R(x+w*.39,y+h*.42,w*.22,4,1,metal);
 }
 function grip(d,color){P(d,null,'#07090c',31);P(d,null,G(-64,-139,43,132,['#44494e','#14181e','#313439','#16191c']),25);stitch(d,color,1.7)}
 function pedal(x,y,n){for(let i=0;i<n;i++){R(x+51*i,y,29,45,4,metal);for(let j=0;j<5;j++)R(x+51*i+3,y+5+j*8,23,4,2,dark)}}
 if(overview){
   R(-485,-40,1550,730,0,'#0b0e13');
   ctx.save();
   P('M-488-22L-279-233H881L1110-22H950L805-198H-218L-365-18Z',carbon,'#535962',4);
   R(226,-205,170,39,10,dark,'#404952',2);R(232,-201,158,29,8,G(0,-201,0,-172,['#7d949e','#e4dad0','#585e5c']));
   ctx.restore();
 }
 return {...ink,key,vent,grip,pedal,metal,dark,speed,gear};
}

function stageCar(name,paint,cabin,cover,pivot,seat,accent){
 const origin=pivot+'px 180px';
 return {paint,cabin,cover,start:name,intro:'Engage 1st with E. Tap the roadbook to change pages. Mark a trip from the switch panel and use the bias and map switches for changing ground.',doorName:'Open both crew doors',hinge:origin,doorTransform:'matrix(.22,-.1,.04,1,-12,0)',farPivot:origin,farOpen:'matrix(-.46,-.12,.06,.98,14,-12)',recline:seat+' 263',window:(pivot-124)+' 34 525 322',
 shortcuts:[['page','Roadbook'],['mark','Zero trip'],['bias','Brake bias'],['strat','Engine map'],['pit','Speed cap'],['fans','Cooling'],['driverDoor','Driver'],['passengerDoor','Navigator']],
 controls:a=>{
 const s=a.state;s.navPage=0;s.tripZero=0;
 return {shiftLED:()=>a.setToggle('shifterLight'),ambient:()=>a.setToggle('ambient'),strat:()=>a.cycleStrat(),bias:()=>a.cycleBias(),mode:()=>a.cycleMode(),pit:()=>a.togglePit(),fans:()=>a.setToggle('coolingFans'),seatPlus:()=>a.adjustSeat(5),seatMinus:()=>a.adjustSeat(-5),mark:()=>{s.tripZero=s.distanceM;a.showToast('Trip zeroed')},page:()=>{s.navPage=(s.navPage+1)%3},lag:()=>a.setToggle('antiLag'),blip:()=>a.blipThrottle(),radio:()=>a.teamRadio()}
 }};
}
function raid(ctx,w,h,s,a,id,overview,accent){
 if(!overview){
  ctx.save();ctx.scale(w/1440,h/900);
  ctx.fillStyle='#0e1115';ctx.fillRect(0,0,1440,40);
  for(let i=0;i<2;i++){
   ctx.save();if(i){ctx.translate(1440,0);ctx.scale(-1,1)}
   for(const [color,t] of [['#090b0e',49],['#454950',31],['#181c23',28],['#ffffff29',5]]){
    ctx.strokeStyle=color;ctx.lineWidth=t;ctx.stroke(new Path2D('M100 0L-12 544L-16 702'))
   }ctx.restore()
  }ctx.restore()
 }
 const q=station(ctx,w,h,s,a,id,overview,68),{P,C,R,G,T,bolt,metal,carbon,key,dark,hit,speed,gear}=q;
 const shade=G(0,-65,0,290,['#353a40','#12151b','#06080b','#1e2024']),ice='#cbeef9',gold='#ffbf47',rpm=Math.round(s.rpm||0),rev=rpm/(a.SPEC.redlineRpm||7000);
 const plate=(x,y,b,h,c=carbon)=>{R(x,y,b,h,7,c,'#67717a',1.6);for(let X of [x+6,x+b-6])for(let Y of [y+6,y+h-6])bolt(X,Y)};
 function tube(d,b){P(d,null,'#050708',b+4);P(d,null,'#565961',b);P(d,null,'#252932',b-5);P(d,null,'#ffffff26',2)}
 function hose(d){P(d,null,'#050608',18);ctx.save();ctx.setLineDash([2,3]);P(d,null,'#48515a',15);ctx.restore()}
 if(overview){
  tube('M-445 257L-250-186H805L1036 277',29);
  tube('M-412 361L-290-36M957 353L890-101',21);
  for(let i=0;i<2;i++){
   ctx.save();ctx.translate(i?645:0,0);
   plate(-167,227,328,194);for(let j=0;j<13;j++)for(let k=0;k<4;k++)C(-137+j*22,252+k*20,4,dark,'#636971');
   if(!i)q.pedal(-66,264,3);
   P('M-216 630L-203 413Q-191 374-147 391L-107 433H108L143 393Q189 372 198 416L211 630Z',shade,'#677079',5);
   for(let n of [-1,1]){
    ctx.save();ctx.scale(n,1);P('M196 641L188 423Q163 374 134 435L98 610Z',carbon,accent,2);
    ctx.restore()
   }
   ctx.restore()
  }
  if(id==='dacia'){
  P('M214 173L394 173L486 644H149Z',carbon,'#4a535c',4);
  hose('M246 204C121 364 452 317 330 517');hose('M349 171Q500 388 210 460');
  plate(243,309,125,92);T('INTERCOM',306,332,11);for(let x of [272,339]){C(x,365,21,'#0c1119','#79818b',3);P('M'+x+' 365l9-13',null,'white',3)}
  R(223,472,174,73,26,G(0,472,0,545,['#991f0a','#ff6447','#8a1306','#440400']));
  for(let x of [251,356])R(x,471,14,76,3,metal);T('FIRE',310,513,16);
  for(let j=0;j<2;j++){R(222+95*j,560,85,65,11,'#728882');P('M'+(234+95*j)+' 571l60 48m0-48-60 48',null,dark,11)}
  }else if(id==='fordraptor'){
   P('M170 182H427L461 609H166Z',carbon,'#686e74',3);
   for(let n=0;n<7;n++)hose('M'+(184+n*36)+' 225q54 130 -2 213t24 139');
   plate(186,259,245,69,dark);T('B O S C H',308,286,16);T('MOTORSPORT    •    POWER DISTRIBUTION',309,307,9);
   for(let j=0;j<4;j++){C(218+59*j,339,15,metal);C(218+59*j,339,10,dark)}
   tube('M171 421L416 457',8);plate(207,464,204,94);T('M – S P O R T',309,495,17,ice);leds(241,527,12,12)
  }else if(id==='grhilux'){
   P('M187 170H425L484 644H153Z',metal,dark,3);
   P('M198 179H415L468 644H168Z',carbon);
   plate(244,294,137,193,dark);
   for(let j=0;j<4;j++){R(259,313+43*j,109,33,3,shade,'#727980');for(let i=0;i<6;i++)R(268+i*16,317+43*j,10,24,3,['#cc3926','#f5ba3a','#637aaa'][i%3])}
   T('GR    /    AUX',312,519,18);
   tube('M196 264L198 543H434L419 265',17);hose('M404 240L385 588H205')
  }else{
   P('M168 219H460L451 637H183Z',carbon,'#686b71',3);
   plate(235,253,179,225);R(344,289,50,92,5,'#15427a','#b5c6d7',3);
   T('BRX',369,319,16);hose('M362 383Q289 509 416 570');
   tube('M254 536L207 301',12);R(190,252,34,87,14,dark,'#4f565c',2);C(206,257,9,'#e32726');
   T('prodrive',315,579,24,ice,'center','bold italic')
  }
  key('shiftLED',246,237,62,29,'SHIFT',s.shifterLight);
  key('ambient',314,237,65,29,'DASH',s.ambient);

 }
 R(-1550,-47,3400,overview?211:1050,0,shade);
 if(overview){
   // Door cards and the side impact bars are behind the navigator.
   for(let i=0;i<2;i++){
    ctx.save();ctx.translate(i?941:-420,0);ctx.scale(i?-1:1,1);
    P('M0 6L127 68L222 313L176 433L0 527Z',carbon,'#333c45',3);
    P('M0 10L100 88L125 175L0 124Z',shade,'#4f555e',2);
    tube('M-4 379L194 218M-34 179L163 389',15);
    P('M16 114L48 161L76 139',null,accent,9);bolt(16,114,5);bolt(76,139,5);
    for(let n=0;n<7;n++){P('M-17 '+(184+n*18)+'l148 80',null,'#090b11',4);P('M'+(n*22)+' 173l-30 156',null,'#14151b',6)}
    ctx.restore()
   }
   for(let x of [0,644]){
    ctx.save();ctx.translate(x,0);
    for(let i=0;i<5;i++){const y=416+i*26;
     R(-91,y,182,23,9,G(0,y,0,y+23,['#383d3f','#22272a','#0b1015']));
     q.stitch('M-75 '+(y+18)+'h150','#626872',1);
    }
    T(({dacia:'D A C I A',fordraptor:'M – S P O R T',hunter:'sparco',grhilux:'RECARO'})[id],0,435,13,'#eee','center','bold');
    for(let side of [-1,1]){
     ctx.save();ctx.scale(side,1);
     P('M6 581L116 453L88 427L-4 554Z',s.harness?accent:'#5b4745',dark,3);
     q.stitch('M108 451L2 572','#d9dbda');R(46,484,45,26,4,metal);R(51,490,35,14,2,dark);
     ctx.restore()
    }
    C(0,573,24,metal);C(0,573,19,'#b0291e');T('PULL',0,577,10);
    ctx.restore()
   }
   for(let x of [-256,805]){C(x,34,40,dark,metal,3);for(let j=0;j<7;j++){const b=Math.sqrt(32*32-(j-3)**2*81);R(x-b,32+(j-3)*9,b*2,4,2,metal)}}
 }
 if(s.ambient)R(-640,35,1570,4,1,accent);

 P('M-1540-50H1510',null,'#626467',4);
 if(s.tripRoute!==s.route.name||s.distanceM<s.tripZero){s.tripZero=0;s.tripRoute=s.route.name}
 const dist=Math.max(0,s.distanceM||0),trip=((dist-s.tripZero)/1000).toFixed(2);
 function book(x,y,b,h,light=false,second=false){
  const page=(s.navPage+(second?1:0))%3,bg=light?'#eaebdf':'#101a21',fg=light?'#102330':'#f4f6ef';
  plate(x,y,b,h,dark);R(x+8,y+10,b-16,h-20,1,bg);T(['ROADBOOK','STAGE TRACE','POWERTRAIN'][page],x+b/2,y+25,10,fg,'center','bold');
  const mid=x+b/2;
  if(page===0){
   R(x+10,y+31,b-20,30,1,'#192f3e');T(trip,mid,y+54,23,'#75e7ef','center','bold');
   let m=20;
   for(let i=0;i<3;i++){
    const yy=y+65+i*34;
    let k=0;for(let j=0;j<28;j++,m+=12){k=a.curvatureAt(dist+m);if(Math.abs(k)>.0013)break}
    const dir=Math.abs(k)>.0013?Math.sign(k):0;
    R(x+10,yy,b-20,32,1,i?bg:gold,i?'#79848e':gold,.7);
    const pen=i?fg:dark;
    T(m+' m',x+15,yy+20,11,pen,'left','bold');
    const xx=x+b-30;
    ctx.save();ctx.translate(xx,yy+17);C(0,10,3,pen);P('M0 10V-2',null,pen,2);
    ctx.translate(0,-2);ctx.rotate(dir*1.32);P('M0 0V-10M-4-6L0-11L4-6',null,pen,2.4);ctx.restore();
    m+=80;
   }
  }else if(page===1){
   ctx.save();ctx.beginPath();ctx.rect(x+9,y+30,b-18,130);ctx.clip();
   for(let j=0;j<15;j++)P('M'+x+' '+(y+45+10*j)+'q36-36 73-12t81-33',null,'#73899277',1);
   let px=mid,py=y+150,theta=0;ctx.beginPath();ctx.moveTo(px,py);
   for(let i=1;i<=60;i++){theta+=a.curvatureAt(dist+i*7)*7;px+=2*Math.sin(theta);py-=2*Math.cos(theta);ctx.lineTo(px,py)}
   ctx.strokeStyle=light?'#057196':'#ff9e47';ctx.lineWidth=3;ctx.stroke();P('M'+mid+' '+(y+139)+'l8 18-8-3-8 3Z','#28cfe3',dark);ctx.restore()
  }else{
   ['Oil °C','H₂O °C','RPM','Fuel kg','EGT °C','G lat'].forEach((v,i)=>{T(v,x+14,y+46+i*22,10,fg,'left');T([Math.round(s.oilTempC),Math.round(s.waterTempC),rpm,Math.round(s.fuelKg),Math.round(s.egtC),s.lateralG.toFixed(1)][i],x+b-13,y+46+i*22,12,fg,'right','700')})
  }
  T((dist/1000).toFixed(2)+' km',mid,y+h-17,11,fg);hit('page',x,y,b,h,'Cycle navigation pages')
 }
 function leds(x,y,count,step){for(let j=0;j<count;j++)C(x+j*step,y,3.8,s.shifterLight&&rev>.42+.56*j/count?j<count*.54?'#72fa81':j<count*.79?gold:'#fd4331':'#343b40','#06080b')}
 function rim(color='#25292c',radius=133){
  for(let [b,col] of [[33,'#070809'],[28,color],[22,G(0,-143,0,148,['#454749','#0b0d10','#282c30','#111318'])],[2,'#ffffff14']])C(0,0,radius,null,col,b);
  R(-6,-radius-14,12,28,2,accent);
  for(let i of [-1,1]){ctx.save();ctx.scale(i,1);q.stitch('M82-86Q125-48 114 26L101 60',accent);ctx.restore()}
 }
 function sw(id,x,y,lab,on=false,col=accent,rot=false){
  C(x,y,18,metal,'#090b0f',3);C(x,y,15,'#06090d');C(x,y,12,on?col:'#252932',col,1.5);T(lab,x,y+3,9,on?dark:'#f5f4ed','center','bold');hit(id,x-18,y-18,36,36,lab,rot)
 }
 function stick(x,y){
  tube('M'+x+' '+y+'l-8 142',14);
  for(let j=0;j<6;j++)R(x-12-j*2,y+104+j*7,15+j*5,8,4,shade,'#434d54');
  R(x-16,y-15,32,83,14,G(x-16,0,x+16,0,['#141416','#494c50','#131518','#05070a']),'#83888c');
  T('−',x,y+6,19);T('+',x,y+53,19);
  hit('down',x-16,y-14,32,38,'Downshift');hit('up',x-16,y+26,32,39,'Upshift')
 }
 function switches(x,y,cols,round=false){
  const set=[['drive','D',s.gearMode==='G'],['neutral','N',gear==='N'],['reverse','R',gear==='R'],['belt','BELT',s.harness],['lights','LAMP',s.lights],['fans','FAN',s.coolingFans],['strat','MAP',s.strat==='push'],['bias','BAL',s.bbias!=='std'],['pit','LIM',s.pitLimiter],['esc','TC',s.esc],['power','IGN',s.ignition],['mark','TRIP'],['seatPlus','S +'],['seatMinus','S −'],['driverDoor','LH',s.doors.driver],['passengerDoor','RH',s.doors.passenger]];
  set.forEach(([id,t,on],i)=>{let X=x+(i%cols)*42,Y=y+Math.floor(i/cols)*40;if(round)sw(id,X+18,Y+17,t,on,i===10?'#ff6051':accent);else key(id,X,Y,37,33,t,on,false,i===10?'#ff6051':accent)})
 }
 return {...q,plate,sw,rim,book,stick,switches,leds,hose,tube,rpm,trip,ice,gold,shade}
}

