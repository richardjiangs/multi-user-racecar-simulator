function drawXJ220Dashboard(ctx,w,h,s,app,overview=false){
 const u=Math.min(w/1400,h/(overview?680:850)),ox=w*(overview?.58:.50),oy=overview?115*u:h*.795;
 ctx.save();ctx.translate(ox,oy);ctx.scale(u,u);
 const P=(d,f,st,lw=1)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p);}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke(p);}},T=(t,x,y,n=9,c='#d3d9d8')=>{ctx.font=`${n}px Arial`;ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(t,x,y);},C=(x,y,r,f,st,lw=1)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=f;ctx.fill();if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke();}},G=(a,b,colors)=>{const g=ctx.createLinearGradient(0,a,0,b);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;};
 const leather=G(-80,320,['#51595e','#303b44','#17242e']),dark=G(-48,210,['#252f37','#101b25']);
 P('M-920 0Q-580-35-420-34Q-383-69-320-76L174-77Q217-78 254-42L279-16Q400-12 479-2L920 24V700H-920Z',leather,'#111d26',3);
 P('M-432 12Q-435-60-363-65L171-66Q223-64 237-30L245 109Q241 148 190 159L-357 173Q-417 176-424 138Z','#19262f','#8a9598',2);
 P('M-415 13Q-414-48-358-51L167-53Q209-49 222-20L228 109Q225 131 187 139L-352 154Q-395 157-407 132Z',dark,'#3a4953',2);
 // Fine double saddle stitches follow the actual curved crash-pad seam.
 ctx.setLineDash([2,3]);P('M-914 8Q-592-22-443-19M-423 6Q-426-55-362-59L170-61Q218-58 229-27M277-6Q489 3 899 24',null,'#899398',.7);P('M-419 153Q-351 181 193 148M269 9Q495 15 900 36',null,'#5d6b72',.6);ctx.setLineDash([]);
 for(const x of [-707,390]){P(`M${x} 7h166l16 5h-191Z`,'#111d26');for(let i=0;i<24;i++)P(`M${x+i*6.8} 8v3`,null,'#66737a',.6);}
 function vent(x,y){P(`M${x-25} ${y-21}h50v42h-50Z`,'#0a161f','#72818a',1.2);for(let j=0;j<5;j++)P(`M${x-22} ${y-17+j*8}h43`,null,'#566a76',2);for(const dx of [-10,11])P(`M${x+dx} ${y-18}v37`,null,'#263e4c',1.5);P(`M${x-6} ${y-2}h13v4h-13Z`,'#7e9199');}
 vent(-230,15);vent(-230,66);vent(260,26);vent(260,77);vent(-658,78);
 const needle=(x,y,r,value,max,start=.75*Math.PI,span=1.5*Math.PI)=>{const a=start+span*Math.max(0,Math.min(1,Number(value)/max||0));ctx.save();ctx.translate(x,y);ctx.rotate(a);P(`M -11 -2.7 L ${r*.48} -1.9 L ${r*.89} -.7 L ${r*.89} .9 L ${r*.48} 2.1 L -11 3 Z`,'#e0e5d9','#9fadb0',.3);P(`M -10 -2.3 L ${r*.45} -1.7 L ${r*.45} 1.9 L -10 2.5 Z`,'#27333d');ctx.restore();C(x,y,r*.105,'#1b2730','#55636d');return a;};
 function dial(x,y,r,max,value,label,step,red=Infinity,dual=false){C(x,y,r+3,'#0d1821','#63727a');C(x,y,r,'#17212c','#2b3944');const a0=.75*Math.PI,span=1.5*Math.PI;
  for(let i=0;i<=max/step*4;i++){const a=a0+span*i/(max/step*4),major=i%4===0;ctx.strokeStyle=i/(max/step*4)*max>=red?'#bb554d':'#c7d3d5';ctx.lineWidth=major?2:1;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*(major?.79:.87),y+Math.sin(a)*r*(major?.79:.87));ctx.lineTo(x+Math.cos(a)*r*.96,y+Math.sin(a)*r*.96);ctx.stroke();if(major)T(String(i/4*step),x+Math.cos(a)*r*.69,y+Math.sin(a)*r*.69+3,r*.15);}
  if(dual)for(let i=0;i<=18;i++){const a=a0+span*(i*20/1.609344)/max;P(`M${x+Math.cos(a)*r*.53} ${y+Math.sin(a)*r*.53}L${x+Math.cos(a)*r*.57} ${y+Math.sin(a)*r*.57}`,null,'#c1ced0',.7);if(i%2===0)T(String(i*20),x+Math.cos(a)*r*.43,y+Math.sin(a)*r*.43+2,4.7);}
  T(label,x,y+r*.43,r*.135);T('JAGUAR',x,y+r*.68,r*.092,'#86989c');needle(x,y,r,value,max);
  ctx.strokeStyle='#d4e9ec19';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,r-1,Math.PI,Math.PI*1.75);ctx.stroke();
 }
 const kph=Math.abs(s.speedMps||0)*3.6,rpm=s.rpm||0,oilT=s.oilTempC??s.real?.oilTemp??85;
 dial(-71,45,66,220,kph/1.609344,'MPH',20,Infinity,true);dial(75,45,66,8,rpm/1000,'RPM × 1000',1,7.2);
 // Oil pressure and oil temperature are the small instruments to the cluster's left.
 dial(-171,16,25,4,s.ignition?Math.min(4,1.1+rpm/2200):0,'bar',1);dial(-171,91,25,150,oilT,'OIL °C',50);
 P('M-95 27h49v10h-49Z','#050d14','#3d4b54',.5);T(String(Math.floor((s.distanceM||0)/1609.344)).padStart(6,'0'),-70,35,8);P('M-84 66h29v8h-29Z','#060e15');T(((s.distanceM||0)/1609.344%100).toFixed(1),-70,73,6.5);
 P('M-179-38h328v13h-328Z','#101b23','#47545c',.6);for(const [i,t,on]of [[0,'◁',s.steer<-.3],[1,'▰',s.lights],[2,'△',s.hazards],[3,'OIL',s.ignition&&rpm<600],[4,'(P)',s.brake>.2],[5,'BAT',!s.ignition],[6,'▷',s.steer>.3]])T(t,-162+i*48,-29,7,on?(i===1?'#98c7e5':'#eeb68b'):'#3d4e59');
 // Three rotary HVAC dials and the period Alpine cassette/CD-control faceplate.
 for(let i=0;i<3;i++){const x=-383+i*55,y=29;C(x,y,22,'#18252e','#829098');ctx.strokeStyle=i===0?'#7b8ea1':'#9ca9af';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,18,Math.PI*.92,Math.PI*2.08);ctx.stroke();if(i===0){ctx.strokeStyle='#9b5852';ctx.beginPath();ctx.arc(x,y,18,Math.PI*1.5,Math.PI*2.08);ctx.stroke();}T(['TEMP','0  1  2  3','AIR'][i],x,y-26,6);ctx.save();ctx.translate(x,y);ctx.rotate(i===0?(s.xjTemp-22)*.13:i===1?s.xjFan*.5:.3);P('M-13-4h26v8h-26Z','#3c4b56','#7d8e97');P('M-10-3h12v1h-12Z','#b9c7cc');ctx.restore();}
 P('M-404 66h174v69h-174Z','#091722','#627681',1.2);P('M-398 71h162v59h-162Z','#233543','#74818a',.5);T('ALPINE',-335,81,7);P('M-378 85h78v8h-78Z','#020a11','#647b88');T('TAPE',-339,91,4.5);P('M-365 100h72v18h-72Z','#142d35','#4b6c79');T(s.audioCabin?'FM  89.5':'12:00',-329,112,8,'#99b8ac');C(-386,108,10,'#172b3a','#8295a0');for(let i=0;i<6;i++){P(`M${-284+i%3*16} ${90+Math.floor(i/3)*17}h14v14h-14Z`,'#405765','#788c96',.5);T(String(i+1),-277+i%3*16,100+Math.floor(i/3)*17,5);}
 for(const [x,t,on]of [[-248,'△',s.hazards],[-217,'☼',s.lights]]){P(`M${x-12} 119h24v23h-24Z`,'#273d4c','#5f7480');T(t,x,134,10,on?'#f2c67f':'#a9bac3');}
 // Driver-door binnacle: volts, clock, boost, coolant. Its seam moves with the door.
 const door=s.doors?.driver?26:0;ctx.save();ctx.translate(door,0);
 P('M304 17Q327-4 383 4L482 24Q516 44 528 96L541 263 319 239Z',leather,'#70838e',2);P('M319 38Q384 21 476 43L494 213 327 204Z','#172a38','#3d5564',1.5);ctx.setLineDash([2,3]);P('M310 25Q374 6 486 34L518 224',null,'#9aa4a6',.8);ctx.setLineDash([]);
 dial(360,78,28,18,s.ignition?13.7:12.4,'V',6);dial(365,159,28,1.5,s.boostBar||0,'BOOST bar',.5);dial(446,163,28,150,s.waterTempC??90,'WATER °C',50);
 C(441,81,31,'#101e29','#8a9ca4',1.3);C(441,81,28,'#1c2c38');for(let i=0;i<12;i++){const a=i*Math.PI/6;P(`M${441+Math.sin(a)*22} ${81-Math.cos(a)*22}L${441+Math.sin(a)*26} ${81-Math.cos(a)*26}`,null,'#d8e0df',1.3);}const now=new Date();needle(441,81,22,(now.getHours()%12)+now.getMinutes()/60,12,-Math.PI/2,Math.PI*2);needle(441,81,28,now.getMinutes(),60,-Math.PI/2,Math.PI*2);
 P('M335 238L487 263 499 301 337 271Z','#273d4b','#788e97');P('M358 247L450 261v11l-92-13Z','#07141e','#748f9d',1.5);ctx.restore();
 if(overview){
  // Full cabin view: low sills, quilt-free leather bolsters, tall manual gear lever.
  P('M-461 195L-242 179-165 650-480 650Z',leather,'#7b8d95',2);
  for(const x of [-670,68]){P(`M${x-110} 296Q${x-114} 240 ${x-64} 232L${x+66} 234Q${x+113} 244 ${x+114} 300L${x+141} 520Q${x+152} 555 ${x+111} 594H${x-113}Q${x-148} 556 ${x-141} 518Z`,G(230,590,['#59676e','#344c5b','#152b3a']),'#7d8b91',2);P(`M${x-66} 280Q${x} 260 ${x+67} 280L${x+67} 489Q${x} 508 ${x-67} 489Z`,'#3c515e','#6c7e86');for(let i=0;i<5;i++)P(`M${x-67} ${312+i*34}Q${x} ${322+i*34} ${x+67} ${312+i*34}`,null,'#71818a',.8);P(`M${x-82} 508Q${x} 481 ${x+83} 508L${x+104} 569Q${x} 598 ${x-106} 569Z`,G(495,585,['#536571','#203a4c']),'#607c8c');P(`M${x-69} 249Q${x} 232 ${x+66} 250L${x+62} 275Q${x} 287 ${x-64} 273Z`,'#485e6a','#7d8e97');}
  P('M-417 331L-274 312-243 428-432 449Z','#122737','#657e8c',2);for(let i=0;i<8;i++)P(`M-346 347L${-425+i*24} ${426+(i%2)*9}`,null,'#536b7b',1.5);P('M-349 349v-52h10v52Z','#a9bac3','#6c8391');P('M-372 285Q-372 261-346 261Q-318 261-320 285L-328 310Q-348 321-365 308Z',G(261,318,['#6c7d84','#253c4b']),'#91a0a6');T('1  3  5',-346,280,7);T('2  4  R',-346,292,7);P('M-283 483l-18-75q-4-16 8-20 15-3 18 14l20 76Z','#263f4f','#708998');for(let i=0;i<2;i++){P(`M${-399+i*58} 474h43v31h-43Z`,'#162d3e','#6c8592');T('↕',-377+i*58,495,13);}T('XJ220',-351,551,19,'#a9b8bf');
 }
 // Nardi three-spoke wheel with narrow rim and the period circular Jaguar centre.
 const wy=overview?190:150,R=118;ctx.save();ctx.translate(3,wy);ctx.rotate((s.steer||0)*.62);ctx.shadowBlur=8;ctx.shadowColor='#000b';ctx.shadowOffsetY=4;ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.strokeStyle='#0b1720';ctx.lineWidth=20;ctx.stroke();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle=G(-R,R,['#63747f','#263e4e','#3d5360']);ctx.lineWidth=13;ctx.stroke();ctx.setLineDash([2,3]);ctx.strokeStyle='#97a6ac';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(0,0,R-4,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 P('M-110-23L-36-20-29 20-112 2Z M110-23L36-20 29 20 112 2Z M-24 25H24L18 114H-18Z',G(-25,118,['#293d4b','#59717e','#263c4c']),'#6d8593',1.5);P('M-101-12L-42-9v9l-57-6Z M101-12L42-9v9l57-6Z','#102432');C(0,0,37,'#172c3d','#8498a1',1.5);C(0,0,24,'#213d4e','#b0bfc5');T('JAGUAR',0,7,6,'#cfdddc');P('M-16-4q4-12 15-9l14 2 6 6-8-2-4-3-9 1-4 3 7 2-4 4-3-5-6 2Z','#a6b9c1');for(let i=0;i<6;i++)C(Math.cos(i*Math.PI/3)*30,Math.sin(i*Math.PI/3)*30,1.5,'#7e949f');ctx.restore();
 P('M-116 135l-57-6v12l56 8Z','#102635','#647d8b');T('LIGHTS',-150,138,5);P('M120 135l58-7v12l-57 8Z','#142b3b','#6a808f');T('WIPER',150,138,5);C(198,166,11,'#142a39','#9dabb0');P('M197 160l4 11',null,'#c6d3d6',3);
 ctx.restore();app.xjDashboard={topY:oy-77*u,fasciaY:oy,scale:u,ox,oy,overview,style:'XJ220-RHD-Nardi',speedNeedle:kph/1.609344,rpmNeedle:rpm};
}
