function drawLFADashboard(ctx,w,h,s,app,overview=false){
 const u=Math.min(w/1400,h/(overview?730:850)),ox=w*(overview?.375:.5),oy=overview?113*u:h*.765;
 ctx.save();ctx.translate(ox,oy);ctx.scale(u,u);
 const P=(d,f,st,lw=1)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p);}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke(p);}},T=(t,x,y,n=9,c='#cbd7db',align='center')=>{ctx.font=`${n}px Arial`;ctx.textAlign=align;ctx.fillStyle=c;ctx.fillText(String(t),x,y);},C=(x,y,r,f,st,lw=1)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(f){ctx.fillStyle=f;ctx.fill();}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke();}},G=(a,b,colors)=>{const g=ctx.createLinearGradient(0,a,0,b);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;};
 if(!app.lfaCarbon){const c=document.createElement('canvas');c.width=c.height=8;const p=c.getContext('2d');p.fillStyle='#15202a';p.fillRect(0,0,8,8);for(let j=-8;j<12;j+=4){p.strokeStyle='#3b4952';p.lineWidth=2;p.beginPath();p.moveTo(j,0);p.lineTo(j+8,8);p.stroke();}app.lfaCarbon=ctx.createPattern(c,'repeat');}
 const carbon=app.lfaCarbon,leather=G(-70,250,['#465057','#202a32','#0c1822']),metal=G(20,420,['#d7e0df','#6d828d','#bcc9cb','#4e6572']),red=G(50,430,['#c44750','#851d2d','#c84c53']);
 P('M-980 15Q-492-19-237-30Q-184-80-107-79L107-79Q175-76 214-31L338-20Q584-10 990 26V680H-980Z',leather,'#12212b',3);
 P('M-223 7Q-218-60-157-65L134-65Q184-61 200-19L214 93Q209 132 169 142L-183 146Q-224 137-226 91Z','#0a1720','#71838e',1.5);
 P('M-215 6Q-204-51-154-55L130-56Q174-52 187-13L195 97Q175 128 156 126L-170 130Q-203 123-210 94Z','#030e16','#293f4c',2);
 ctx.setLineDash([2,3]);P('M-970 24Q-480-9-242-19M-223-1Q-214-68-157-72L132-72Q185-69 208-22M223-20Q570-3 970 35',null,'#8a959a',.7);P('M-966 29Q-478-4-242-14M225-15Q576 3 970 40',null,'#5d6d76',.6);ctx.setLineDash([]);
 // The wide cylindrical vent crossbar is a defining LFA cabin feature.
 function vent(x,y,width){P(`M${x} ${y}h${width}v28h-${width}Z`,'#08151e','#a8b9c0',2);for(let j=0;j<3;j++)P(`M${x+4} ${y+6+j*8}h${width-8}`,null,'#83969f',1.3);for(let j=0;j<width;j+=23)P(`M${x+j+8} ${y+3}v22`,null,'#293e4d',1.5);P(`M${x+width*.43} ${y+11}h20v6h-20Z`,metal,'#5f7583',.8);}
 vent(-565,18,273);vent(298,18,442);
 for(const x of [-270,277,764]){C(x,31,25,'#13232e','#bccacf',2);C(x,31,20,metal,'#4d6573');C(x,31,15,'#243b48','#b9c7ca',1.2);for(let j=0;j<18;j++){const a=j*Math.PI/9;P(`M${x+Math.cos(a)*20} ${31+Math.sin(a)*20}L${x+Math.cos(a)*23} ${31+Math.sin(a)*23}`,null,'#354e60',.8);}}
 P('M-581 64H-260V215H-581Z',carbon,'#415663');P('M-557 89H-325V108H-557Z','#1a2831','#516774',1.5);P('M-548 91H-336V96H-548Z',metal);P('M-565 160Q-480 176-310 176',null,'#993344',1.3);
 P('M466 66Q694 62 880 78L870 236 462 214Z',carbon,'#4a5c65',1.2);P('M491 131L839 146 838 181 491 166Z','#2a3842','#485d6a');P('M496 169L833 184',null,'#b23f4c',.8);T('SRS AIRBAG',782,118,5,'#657780');
 const rpm=Math.max(0,Math.min(10000,s.rpm||0)),speed=Math.round(Math.abs(s.speedMps||0)*3.6),ringX=(s.lfaRingShift||0)*55;
 // Motorised aluminium ring moves right to expose the information panel.
 if(s.lfaRingShift>.05){const alpha=ctx.globalAlpha;ctx.globalAlpha=s.lfaRingShift;P('M-163-23h88v121h-88Z','#0b1e2e','#34576a',.6);T('INFORMATION',-119,-8,6,'#81b9d8');T(s.route?.name||'Silverstone',-119,9,7);T('LAP',-119,29,6,'#83a8bc');T(app.fmtLap?.(s.lap?.curMs||0)||'0:00.0',-119,47,11);T('BEST',-119,64,6,'#83a8bc');T(s.lap?.bestMs?app.fmtLap(s.lap.bestMs):'—',-119,80,10);ctx.globalAlpha=alpha;}
 const cx=-10+ringX,cy=overview?36:-4,R=overview?66:60;C(cx,cy,R+6,'#6c8595','#d3e2e6',1.3);C(cx,cy,R+3,'#b6cbd2','#152c3b',1);C(cx,cy,R,'#061a2a','#52778e',1.5);
 const bg=ctx.createRadialGradient(cx,cy,5,cx,cy,R);bg.addColorStop(0,speed>0?'#123347':'#14354b');bg.addColorStop(1,rpm>=9000?'#853235':'#16364e');C(cx,cy,R-3,bg);
 for(let i=0;i<=50;i++){const a=.72*Math.PI+i/50*1.56*Math.PI,major=i%5===0,r1=major?R-10:R-5;P(`M${cx+Math.cos(a)*r1} ${cy+Math.sin(a)*r1}L${cx+Math.cos(a)*(R-2)} ${cy+Math.sin(a)*(R-2)}`,null,i>=45?'#e04a4c':'#9ec6df',major?1.8:.7);if(major)T(i/5,cx+Math.cos(a)*(R-17),cy+Math.sin(a)*(R-17)+3,8,i>=45?'#fc7876':'#dcebf3');}
 // LCD tachometer needle remains live while the physical ring slides.
 const a=.72*Math.PI+rpm/10000*1.56*Math.PI;ctx.save();ctx.translate(cx,cy);ctx.rotate(a);P(`M-5-1.8L${R-13}-1.3 ${R-4} 0 ${R-13} 1.3-5 1.8Z`,'#f88148');ctx.restore();
 T(speed,cx,cy-6,23,'#f2fafb');T('km/h',cx,cy+4,6.5,'#b6d1df');T(s.gearMode==='G'?s.curGear:s.gearMode,cx,cy+23,18,'#eef7f8');T(s.lfaMode||'SPORT',cx,cy+33,5.5,'#b9def0');T('rpm ×1000',cx,cy+49,5,'#87aec3');
 for(let i=0;i<7;i++){C(-74+i*23,overview?-44:-58,2.1,rpm>5500+i*480?(i>4?'#ff7164':'#c8e9db'):'#254151');}
 if(!s.lfaRingShift){
  ctx.save();if(!overview)ctx.translate(0,-35);
  const meter=(x,y,value,max,label,color='#91b5ce')=>{P(`M${x-23} ${y}h46v4h-46Z`,'#1d3c52');P(`M${x-23} ${y}h${46*Math.max(0,Math.min(1,value/max))}v4h-${46*Math.max(0,Math.min(1,value/max))}Z`,color);T(label,x,y-6,5.5);T(Math.round(value),x,y+14,7,'#c1e0ec');};
  meter(-127,1,s.waterTempC||22,130,'COOLANT °C');meter(-127,72,s.real?.fuelPct??100,100,'FUEL %');meter(109,1,s.oilTempC||22,160,'OIL °C');meter(109,72,s.ignition?Math.min(6,1+rpm/1800):0,6,'OIL bar');ctx.restore();
 }
 T(s.harness?'BELT ✓':'BELT',-145,118,6,s.harness?'#4c6e83':'#ec956c');T(s.lights?'BEAM':'',140,118,6,'#9cd9f1');
 // Column-mounted mode selector with four real ASG programs.
 ctx.save();if(!overview)ctx.translate(0,-51);C(229,94,24,'#d3dfe1','#3f5969',1.7);C(229,94,19,'#203a4b','#9fb3be',1.5);for(let i=0;i<4;i++){const a=-Math.PI*.75+i*Math.PI*.5;T(['AUTO','SPORT','NORMAL','WET'][i],229+Math.cos(a)*31,96+Math.sin(a)*31,4.7,i===s.lfaModeIndex?'#eff7f7':'#718c9c');}ctx.save();ctx.translate(229,94);ctx.rotate(-Math.PI*.75+(s.lfaModeIndex||0)*Math.PI*.5);P('M0-2h18v4H0Z','#e7edeb');ctx.restore();ctx.restore();
 // Angled aluminium spine, recessed screen, rocker switches and Remote Touch.
 P('M290 64L462 64 506 214 576 439 269 440 273 244Z',leather,'#637c8b',2);
 P('M298 65H454L472 171H282Z','#040f18','#78929f',2);P('M308 77H445L456 156H296Z','#112a3a','#365769',1);
 T('LEXUS',377,103,15,'#d3e2e6');T(s.lfaScreenPage===1?'VEHICLE STATUS':s.lfaScreenPage===2?'CLIMATE':'LFA · NAVIGATION',377,119,7,'#98b8ca');
 const screenLine=s.lfaScreenPage===1?Math.round(s.oilTempC||22)+'°C OIL   '+speed+' km/h':s.lfaScreenPage===2?(s.lfaTemp||22)+'°C   FAN '+(s.lfaFan||0):(s.route?.name||'Silverstone');T(screenLine,377,136,7,'#b6d5e4');
 P('M276 179L291 169 331 440H269Z',metal,'#9caeb5',1.2);P('M455 169L472 177 576 440H518Z',metal,'#b0bfc4',1.2);P('M299 172H450L460 203H302Z',metal,'#667d8c');
 for(let i=0;i<5;i++){P(`M${307+i*28} 179h25v11h-25Z`,'#2b4454','#b3c5cc',.7);T(['TEMP−','TEMP+','FAN−','FAN+','AUTO'][i],319+i*28,187,4.1,'#d0e4ec');}
 P('M311 215H461L475 265H320Z',metal,'#526c7c');P('M320 220H452V226H320Z','#0b2030','#8ba6b5');T('MARK LEVINSON',390,238,5.5,'#38515f');C(390,250,16,'#344d5a','#e1e9e8',2);C(390,250,11,metal,'#56727f',1);for(let i=0;i<2;i++){P(`M${328+i*88} 240h24v16h-24Z`,'#253d4c','#aac1ca',.7);T(i?'SOURCE':'VOL',340+i*88,250,5);}
 for(const [x,y,label,on]of [[286,210,'△',s.hazards],[290,244,'AC',s.cool],[297,280,'☼',s.lights],[305,316,'VENT',s.lfaFan>0],[480,210,'MENU',s.lfaScreenPage>0],[490,246,'MAP',s.lfaScreenPage===0],[503,280,'FRONT',s.wipers],[515,316,'REAR',s.rearDefrost]]){C(x,y,9.5,'#122a3b','#c2d2d8',1.4);T(label,x,y+2,4.6,on?'#e5c58d':'#8fb0c2');}
 P('M334 291L456 291 479 350 345 350Z','#566d7c','#9db2be',1.2);P('M360 301h68l9 26h-77Z','#112a3c','#9aadb8',1.5);P('M363 302h62l7 20h-69Z','#506c80','#a2b9c6');T('ENTER',395,317,6,'#c3d4dd');T('REMOTE TOUCH',400,339,5,'#b5cad4');
 if(overview){
  // Full cabin panel shows the high tunnel, bucket cushions, belt mounts and pedals.
  P('M-545 226L-243 201-184 635-586 635Z',G(230,650,['#461c28','#a13242','#421a29']),'#687b87');P('M530 228L833 249 884 638 559 638Z',G(230,650,['#451d2a','#a53945','#431b2b']),'#667e8d');
  for(const x of [-145,709]){P(`M${x-116} 347Q${x-128} 293 ${x-83} 279L${x+71} 280Q${x+113} 300 ${x+113} 344L${x+138} 506Q${x+151} 553 ${x+108} 587L${x-116} 589Q${x-153} 553 ${x-144} 516Z`,red,'#e38486',2);P(`M${x-66} 320Q${x} 303 ${x+59} 320L${x+73} 491Q${x} 514 ${x-77} 493Z`,'#971f34','#d66c75',1.5);P(`M${x-84} 518Q${x} 492 ${x+87} 519L${x+98} 569Q${x} 602 ${x-103} 567Z`,red,'#e07c83',1.5);for(let i=0;i<4;i++)P(`M${x-76} ${353+i*35}Q${x} ${365+i*35} ${x+66} ${353+i*35}`,null,'#b94f5f',.7);P(`M${x-87} 296Q${x-4} 265 ${x+75} 297L${x+69} 326Q${x} 347 ${x-75} 323Z`,'#a52c3f','#e3888b',1.5);P(`M${x-129} 329L${x-99} 537`,null,'#152536',18);P(`M${x-124} 330L${x-95} 538`,null,'#506777',2);}
  P('M316 350L484 350 542 650H269Z',leather,'#7e97a5',2);ctx.setLineDash([2,3]);P('M323 356L288 646M478 355L526 646',null,'#b04a58',1);ctx.setLineDash([]);P('M328 410L482 411 496 464H319Z','#172d3e','#7191a3');T('LEXUS  LFA',409,439,14,'#c1d1d8');T('HAND-BUILT IN MOTOMACHI',409,455,5,'#96adbd');
  for(let i=0;i<2;i++){P(`M${-60+i*65} 308h44l-5 84h-43Z`,metal,'#638094',2);for(let j=0;j<7;j++)P(`M${-55+i*65} ${317+j*9}h28`,null,'#223d50',3);}
 }
 // Carbon upper/lower rim, red grip pads, fixed shift paddles and starter.
 const wy=overview?193:(h*.97-oy)/u;P(`M-124 ${wy-56}q-17 35-13 73l19-3 13-67Z`,metal,'#8ca3b0',1.5);P(`M124 ${wy-56}q17 35 13 73l-19-3-13-67Z`,metal,'#8ca3b0',1.5);T('−',-125,wy-38,15);T('+',125,wy-38,15);
 ctx.save();ctx.translate(0,wy);ctx.rotate((s.steer||0)*.64);
 const rim='M-117-66Q-84-128 0-130Q84-128 117-66L125 42Q117 83 78 110H-78Q-118 84-125 42Z';
 P(rim,'#07111b','#a0b3bd',3);P('M-108-60Q-77-117 0-120Q77-117 108-60L115 39Q105 76 74 99H-74Q-105 76-115 39Z',carbon,'#4f6c7d',2);P('M-91-53Q-66-100 0-103Q66-100 91-53L98 32Q92 61 67 81H-67Q-92 61-98 32Z','#132b3d','#7794a4',2);
 P('M-98-44L-42-23H42L98-44 99 6 48 40 28 98H-28L-48 40-99 6Z',metal,'#d2dfe1',1.5);P('M-85 47L-47 48-33 91-64 87Z M85 47L47 48 33 91 64 87Z','#071c2e','#597b91');
 P('M-117-66L-101-75Q-94-54-89-22L-88 34Q-104 54-118 47L-128 37-128-16Z',red,'#da7e87',1.3);P('M117-66L101-75Q94-54 89-22L88 34Q104 54 118 47L128 37 128-16Z',red,'#da7e87',1.3);
 P('M-51-26Q0-39 51-26L59 25Q50 61 0 65Q-50 61-59 25Z',leather,'#879ea9',1.5);C(0,12,24,'#293f4d','#132b3d',1.5);ctx.beginPath();ctx.ellipse(0,11,17,12,0,0,Math.PI*2);ctx.strokeStyle='#cfdddf';ctx.lineWidth=2;ctx.stroke();P('M3 1L-8 18H13',null,'#d4e2e3',3);T('SRS AIRBAG',0,47,5,'#647c8b');
 C(-73,-15,12,'#132c3f','#d5e1e4',1.5);T('◀  ▶',-73,-13,5);C(73,-15,12,'#112b3e','#d7e4e7',1.5);T('ENGINE',73,-17,3.5);T('START',73,-12,4);T('F',0,88,16,'#c9d9de');
 ctx.setLineDash([1.7,2.7]);P('M-99-73Q-65-113 0-114Q65-113 99-73M-102 56Q-90 82-72 93H72Q90 82 102 56',null,'#b4c4c9',.7);ctx.setLineDash([]);ctx.restore();
 ctx.restore();app.lfaDashboard={topY:oy-79*u,fasciaY:oy,scale:u,ox,oy,overview,style:'LFA-LHD-sliding-ring',rpm,speed,ringX};
}
