/* Original vector geometry from production road-wheel and TECNIQ AMR Pro references. */
function drawValkyrieReview(ctx,w,h,s,app,overview=false){
 const u=Math.min(w/(overview?1400:1250),h/(overview?760:850)),ox=w*(overview?.37:.5),oy=overview?250*u:h*.82,amr=!!s.amrPro,hot=[];
 ctx.save();ctx.translate(ox,oy);ctx.scale(u,u);
 const P=(d,f,st,lw=1)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p);}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke(p);}},T=(t,x,y,n=8,c='#bbc9cc',align='center')=>{ctx.font=`${n}px Arial`;ctx.fillStyle=c;ctx.textAlign=align;ctx.fillText(String(t),x,y);},C=(x,y,r,f,st,lw=1)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(f){ctx.fillStyle=f;ctx.fill();}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke();}},G=(a,b,stops)=>{const g=ctx.createLinearGradient(0,a,0,b);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g;};
 if(!app.valkWeave){const a=document.createElement('canvas');a.width=a.height=12;const q=a.getContext('2d');q.fillStyle='#182126';q.fillRect(0,0,12,12);for(let i=-12;i<24;i+=6){q.strokeStyle='#344047';q.lineWidth=3;q.beginPath();q.moveTo(i,0);q.lineTo(i+12,12);q.stroke();q.strokeStyle='#465055';q.lineWidth=.6;q.stroke();}app.valkWeave=ctx.createPattern(a,'repeat');}
 const carbon=app.valkWeave,metal=G(-140,150,['#cad1d1','#536169','#e0e3df','#8f9da1','#26363e']),suede=G(-160,180,['#3c4447','#192225','#303a3e','#101c23']),screen=G(-110,20,['#142b37','#061720']);
 function screw(x,y,r=2){C(x,y,r,'#75838a','#101c24',.6);P(`M${x-r*.5} ${y-r*.5}l${r} ${r}m-${r} 0l${r}-${r}`,null,'#1b2b34',.6);}
 function carbonPanel(d){P(d,carbon,'#647076',1.1);}
 function wingLogo(x,y,scale=.55){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);P('M-43-7L-13-5 0-2 13-5 43-7 34 4 10 8H-10L-34 4Z','#bac6c8','#5a707c',.8);for(let i=0;i<7;i++){P(`M${-37+i*4}-5l${9-i} 9M${37-i*4}-5l-${9-i} 9`,null,'#3b5058',.7);}P('M-13-3H13V5H-13Z','#2d454c');T('ASTON MARTIN',0,1,3,'#e8f0eb');ctx.restore();}
 function vent(x,y,ww,hh){P(`M${x} ${y}q${ww/2}-${hh*.34} ${ww} 0l-5 ${hh}q-${ww/2} 9-${ww-10} 0Z`,'#060f15','#66747a',1.4);for(let i=1;i<9;i++){const xx=x+i*ww/9;P(`M${xx} ${y+2}l-2 ${hh-3}`,null,i%2?'#30454e':'#526069',1.6);}P(`M${x+ww*.5-7} ${y+hh*.55}h14v3h-14Z`,metal);}
 const hit=(key,x,y,ww,hh,label,wheel=false)=>hot.push({key,x,y,w:ww,h:hh,label,wheel});
 // Low, deeply concave exposed monocoque: no ordinary instrument binnacle.
 P('M-1000-71Q-500-127-264-109Q-160-95-137-62L-119 241-271 520H-1000Z','#071016');
 P('M1000-72Q588-127 328-106L163-53 164 248 293 520H1000Z','#08121a');
 carbonPanel('M-1000-92Q-557-152-299-134L-185-107-137-63-159-34Q-397-94-1000-34Z');
 carbonPanel('M171-66Q320-149 569-139L1000-95V-27Q530-102 230-29Z');
 P('M-1000-86Q-555-139-304-125L-190-99M225-61Q553-128 1000-84',null,'#96a19f',1.2);
 P('M-1000-53Q-513-112-190-56M235-38Q510-99 1000-55',null,'#030b10',4);
 ctx.setLineDash([2,3]);P('M-1000-82Q-554-134-305-120L-195-95M243-65Q558-123 1000-80',null,'#858f87',.6);ctx.setLineDash([]);
 // Driver-side loom recess, duct mouth, billet edge and folded passenger tub.
 carbonPanel('M-530-73L-337-83-267-25-249 138-479 225-560 112Z');vent(-410,-54,82,30);P('M-393-19L-384 68-413 79',null,'#101b21',9);P('M-393-19L-384 68-413 79',null,'#58686b',1.5);
 for(let i=0;i<6;i++)P(`M${-510+i*9} 11l51 95`,null,'#304049',.7);
 carbonPanel('M388-81L624-70 805 107 763 251 430 134Z');P('M434-56L600-50 745 100 706 185 472 99Z',suede,'#515c5d',1);ctx.setLineDash([2,3]);P('M444-47L596-41 731 104 697 174 480 95Z',null,'#93977e',.6);ctx.setLineDash([]);T(amr?'AMR PRO':'VALKYRIE',589,77,10,'#6c7d7e');
 carbonPanel('M157-13L223-43 303 149 368 520H186L148 184Z');P('M168 1L216-23 276 155 321 520H197L163 178Z','#132028','#53646b',1);P('M224 2L248 72',null,'#7e8c8b',2);
 // Road-car portrait centre screen; AMR dispenses with road infotainment.
 if(!amr){carbonPanel('M227-156L337-153 348-11 232-6Z');P('M235-145L329-143 339-20 239-16Z',screen,'#7d8c8e',1.3);P('M239-141L327-139 329-113 239-113Z','#1a3038');T('VALKYRIE',284,-124,8,'#c2d1ca');T(s.valkPage===1?'VEHICLE':s.valkPage===2?'CLIMATE':'NAVIGATION',286,-101,6,'#a4b4af');T(s.valkPage===2?(s.valkTemp||22)+'°C':s.valkPage===1?Math.round(s.oilTempC||22)+'°C OIL':(s.route?.name||'SILVERSTONE').slice(0,20),286,-57,7);P('M250-86H320M250-41H320',null,'#49656c',.6);T('◀       HOME       ▶',286,-28,5,'#b7c8c3');vent(249,6,84,28);hit('page',232,-150,109,133,'Central display page');hit('fan',249,6,84,28,'Cabin ventilation');}
 else{carbonPanel('M225-106L309-112 329-47 244-28Z');vent(245,-88,63,42);P('M276-42L303 70',null,'#8c9b99',2);T('COCKPIT AIR',278,-15,5,'#768e98');hit('fan',242,-90,70,60,'AMR cockpit ventilation');}
 const spineButtons=amr?[['amr',237,103,'ROAD / AMR'],['belt',252,157,'HARNESS'],['lights',266,207,'LIGHTS']]:[['hazard',224,72,'△'],['cool',234,112,'A/C'],['audio',246,152,'AUDIO'],['amr',257,193,'Y · AMR']];
 for(const[k,x,y,t]of spineButtons){P(`M${x-16} ${y-10}l24-5 8 19-25 7Z`,k==='hazard'?'#8e2e25':'#111c23','#7f8c8f',1);T(t,x,y+2,t.length>6?4:5,k==='hazard'?'#ffe5d5':'#c9d5d5');hit(k,x-18,y-15,41,32,t==='Y · AMR'?'AMR Pro mode':t);}
 for(const [x,y]of [[-307,-117],[-469,130],[381,-90],[671,125],[208,14],[281,175]])screw(x,y,2.3);
 // The road cockpit uses a closed suede rim. The AMR Pro is an open butterfly wheel.
 const angle=(s.steer||0)*.9;ctx.save();ctx.rotate(angle);
 if(!amr){
  P('M-159-69Q-174-47-175 43L-157 55-143-53Z',metal,'#263b45',1.4);P('M159-69Q174-47 175 43L157 55 143-53Z',metal,'#263b45',1.4);T('−',-163,-21,14);T('+',163,-21,14);hit('down',-177,-69,26,100,'Downshift',true);hit('up',150,-69,26,100,'Upshift',true);
  const outer='M-116-137Q0-157 116-137Q152-128 163-85Q184-13 171 65Q163 117 116 137Q0 162-116 137Q-163 117-171 65Q-184-13-163-85Q-152-128-116-137Z';
  P(outer,suede,'#101a20',4);P('M-109-113Q0-134 109-113Q130-102 136-68Q155-8 143 58Q135 95 102 112Q0 134-102 112Q-135 95-143 58Q-155-8-136-68Q-130-102-109-113Z','#030c12','#66716c',1.1);
  P('M-164-76Q-147-85-135-69L-124-34-128 61Q-141 79-163 68M164-76Q147-85 135-69L124-34 128 61Q141 79 163 68',suede,'#4d5c5b',1);
  ctx.setLineDash([1.1,2.6]);P('M-112-130Q0-149 112-130M-157-82Q-175-10-164 64Q-158 111-111 130M157-82Q175-10 164 64Q158 111 111 130',null,'#8b9390',.5);ctx.setLineDash([]);
  carbonPanel('M-84-116Q0-139 84-116L91 45 70 113Q0 150-70 113L-91 45Z');P('M-77-100H77L77 12H-77Z',screen,'#aab6b4',1.5);P('M-73-96H73V8H-73Z',screen,'#354950',.8);
  // OLED road instruments: arc tachometer, large speed, gear and hybrid status.
  for(let j=0;j<12;j++){const hh=j<8?4:6;P(`M${-65+j*11.8}-88h8v${hh}h-8Z`,s.rpm>(j+1)*950?(j>9?'#ed8f6d':'#c1cd7c'):'#3c4d52');}
  T(Math.round(Math.abs(s.speedMps||0)*3.6),-17,-41,32,'#edf4ec');T('km/h',-16,-28,6);T(s.gearMode==='G'?s.curGear:s.gearMode,53,-42,26,'#d3df93');T(Math.round(s.rpm||0)+' rpm',-23,-70,7,'#c1d2cc');T(s.hybrid?'HYBRID':'V12',-40,-8,6,'#97b8a8');T((s.driveMode||'race').toUpperCase(),43,-8,6,'#b4bd91');
  wingLogo(0,32,.7);P('M-26 45H26L25 64H-25Z','#18272d','#b9c4c0',1.3);T('START',0,53,5.5);T('STOP',0,60,5);hit('power',-27,44,54,22,'Engine start stop',true);
  const left=[[-109,-91,'◀','left'],[-113,-57,'♪','horn'],[-112,-18,'≋','lights'],[-108,29,'ESP','esc']];const right=[[109,-91,'▶','right'],[113,-53,'ERS','hybrid'],[110,29,'W','wiper']];
  for(const[x,y,label,k]of [...left,...right]){C(x,y,11,metal,'#101b22',1.3);C(x,y,8,'#101e28','#748f96',.8);T(label,x,y+2,label.length>2?4:7,'#dbe8e6');hit(k,x-12,y-12,24,24,label==='ESP'?'Stability control':label==='ERS'?'Hybrid energy':k,true);}
  for(const x of [-110,110]){P(`M${x-16} 66h32l-5 9h-26Z`,'#101b24','#7e8d8d',1);T('◊',x,73,8);hit(x<0?'down':'up',x-17,62,35,18,x<0?'Lower paddle':'Upper paddle',true);}
  C(-22,111,12,'#12222b','#bac6c4',1.5);T('N',-22,115,13);hit('neutral',-35,98,27,27,'Neutral',true);C(21,118,11,'#12232c','#bac6c4',1.5);T('R',21,122,10);hit('reverse',9,106,25,25,'Reverse',true);screw(-83,-104);screw(83,-104);
 }else{
  // Exposed quick-release and independent shift/clutch paddles behind the open rim.
  C(0,42,65,'#101b23','#66777a',3);C(0,42,45,'#b39c37','#263a43',3);for(let i=0;i<6;i++){const a=i*Math.PI/3;screw(Math.cos(a)*52,42+Math.sin(a)*52,3);}
  for(const sign of [-1,1]){ctx.save();ctx.scale(sign,1);P('M131-88L163-68 178 5 156 27 144-28Z',carbon,'#8d9b9c',1.2);P('M135 33L168 26 169 69 138 82Z',metal,'#2d424a',1.5);ctx.restore();}
  carbonPanel('M-142-124Q0-155 142-124L154-77 119 22 105 100Q0 154-105 100L-119 22-154-77Z');
  P('M-103-101Q0-124 103-101L92 5H-92Z',screen,'#c0c6c1',1.1);
  const rev=Math.max(0,Math.min(1,(s.rpm||0)/11000));for(let j=0;j<13;j++){const x=-82+j*13.7,y=-123+Math.abs(j-6)*.9;C(x,y,2.8,rev>(j+1)/13?(j>9?'#f77663':j>6?'#e5cd75':'#82d8ae'):'#738587','#101d24',.6);}
  for(const side of [-1,1])for(let j=0;j<3;j++)C(side*(108-j*2),-99+j*14,2.1,s.rpm>9500?'#d2a750':'#455c64');
  T(s.gearMode==='G'?s.curGear:s.gearMode,0,-44,43,'#f0f4e8');T(Math.round(Math.abs(s.speedMps||0)*3.6),-62,-60,18,'#f0f7ee');T('km/h',-62,-48,5);T(Math.round(s.rpm||0),59,-62,12,'#cfe3cf');T('RPM',59,-50,5);T('WATER',-62,-30,4.5);T(Math.round(s.waterTempC||22)+'°',-62,-15,11);T('OIL',59,-30,4.5);T(Math.round(s.oilTempC||22)+'°',59,-15,11);T(s.valkPage===1?'LAP '+((s.lap?.curMs||0)/1000).toFixed(1):s.valkPage===2?'TC '+(s.tractionControl?'ON':'OFF')+' · MAP '+(s.driveMode||'race').toUpperCase():'AMR PRO',0,-13,5,'#b5ce83');wingLogo(0,21,.7);
  // Four machined rotary selectors: map, traction, display and air conditioning.
  for(const[k,x,y,label]of [['mode',-48,55,'MAP'],['tc',48,55,'TC'],['page',-40,109,'DISP'],['cool',40,109,'AC']]){C(x,y,23,'#0b1821','#7a8c92',1.2);C(x,y,19,metal,'#d2dbda',1);for(let j=0;j<12;j++){const a=j*Math.PI/6;P(`M${x+Math.cos(a)*19} ${y+Math.sin(a)*19}l${Math.cos(a)*3} ${Math.sin(a)*3}`,null,'#233b45',.8);}P(`M${x-6} ${y-17}l12 2 6 15-12 16-12-3 3-15Z`,metal,'#ecf2ed',.7);P(`M${x-1} ${y-13}l3 22`,null,'#2f4148',1.7);T(label,x+27,y+3,5,'#d1d9d3');hit(k,x-24,y-24,49,49,label+' selector',true);}
  const rows=[[-137,-113,'FLASH','lights'],[-123,-83,'PAGE','page'],[-110,-47,'RAD','audio'],[-103,-11,'◀','left'],[-105,23,'RAIN','wiper'],[137,-113,'PIT','pit'],[123,-83,'N/R','neutral'],[110,-47,'OK','page'],[103,-11,'▶','right'],[105,23,'ENG','power']];
  for(const[x,y,t,k]of rows){C(x,y,13,'#07131b','#a7b5b7',1.2);C(x,y,10,metal,'#405a63');C(x,y,8.7,'#122630','#425d65',.8);T(t,x,y+2,t.length>2?4.7:8,'#e0eeed');hit(k,x-13,y-13,26,26,t,true);}
  for(const sign of [-1,1]){ctx.save();ctx.scale(sign,1);P('M154-106Q181-95 186-66L179 80Q177 118 156 134L131 116 134 80 144 37 147-32 134-57Z',suede,'#748385',1.5);P('M156-94Q169-91 173-70L166 79Q164 100 152 110',null,'#4f5f63',2);ctx.setLineDash([1.3,2.6]);P('M178-62L171 80Q167 103 155 120',null,'#8c9997',.6);ctx.setLineDash([]);C(148,124,11,metal,'#10242e',1.3);screw(148,124,3);P('M133 3h23v11h-23Z',metal,'#d2d8d1',1);ctx.restore();}
  hit('down',-184,-63,30,104,'AMR downshift',true);hit('up',154,-63,30,104,'AMR upshift',true);
 }
 if(s.valkIndicator||s.hazards){const lit=Math.floor((s.time||0)*2)%2===0;if(lit){if(s.valkIndicator==='left'||s.hazards)T('◀',-54,amr?-75:-73,9,'#76df9d');if(s.valkIndicator==='right'||s.hazards)T('▶',54,amr?-75:-73,9,'#76df9d');}}
 ctx.restore();
 if(overview){ // Seat pads and six-point harness remain below the dashboard inspection area.
  for(const x of [-42,526]){carbonPanel(`M${x-177} 175Q${x-224} 252 ${x-183} 411L${x-145} 469H${x+138}L${x+180} 410Q${x+223} 253 ${x+175} 175L${x+109} 146H${x-110}Z`);P(`M${x-137} 188Q${x-173} 258 ${x-137} 393L${x-105} 429H${x+100}L${x+136} 391Q${x+173} 258 ${x+136} 188Z`,suede,'#9a9f87',1);for(const sign of[-1,1]){const xx=x+sign*55;P(`M${xx-12} 187L${x-16} 360h32L${xx+12} 187Z`,'#19292d','#77867b',1);T('ASTON MARTIN',xx,227,4,'#acbda9');}C(x,362,19,'#5e6768','#b9c2bd',1.5);C(x,362,12,'#263c43','#8ca09c');} }
 ctx.restore();app.valkReviewLayout={ox,oy,scale:u,overview,variant:amr?'amr':'road',angle,topY:oy-157*u,hot};
}
