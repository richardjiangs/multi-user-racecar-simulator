// T.33 road coupe: central white analogue tachometer, two recessed LCDs,
// machined rotary banks and a manual transmission tunnel. Individually authored.
function drawT33Review(ctx,w,h,s,app,overview=false){
 const {P,C,R,T,G,bolt,carbon}=reviewPaint(ctx,app,'t33'),u=Math.min(w/1440,h/(overview?850:900))*.91,ox=w*(overview?.33:.43),oy=overview?198*u:h*.80,wy=94,angle=(s.steer||0)*.94,hot=[];
 const hit=(key,x,y,ww,hh,label,wheel=false)=>hot.push({key,x,y,w:ww,h:hh,label,wheel});ctx.save();ctx.translate(ox,oy);ctx.scale(u,u);
 const leather=G(0,-165,0,510,['#424a4d','#19232a','#101b23','#3a454a','#0d171f']),metal=G(0,-150,0,410,['#e1e5df','#8e9c9f','#dfe6e3','#6e7e85','#cbd2ce']),rimMetal=G(-70,-140,85,70,['#6f818b','#f1eee3','#a4b2b5','#e6e9e1','#647880']),blue=G(0,200,0,600,['#314860','#123e70','#346a9b','#142f47']);
 const stitch=d=>{ctx.save();ctx.setLineDash([2,3.5]);P(d,null,'#738b97',.75);ctx.restore();};
 // Soft continuous fascia; the instrument binnacle is a small separate hood.
 const dash='M-1050-84Q-498-151-252-119Q-60-163 122-121L322-103Q592-126 1090-70V640H-1050Z';P(dash,leather,'#73818b',.8);P('M-950-61Q-511-112-263-80L-228 34Q0 57 251 24L288-62Q600-91 1050-41',null,'#050d13',3);stitch('M-950-56Q-511-107-269-74L-235 42Q0 65 258 32L295-55Q600-84 1050-34');
 if(!app.t33Grain){const a=document.createElement('canvas');a.width=a.height=64;const q=a.getContext('2d');for(let i=0;i<750;i++){q.fillStyle=i%2?'#d5dee612':'#00000025';q.fillRect(i*17%64,(i*31+Math.floor(i/64)*9)%64,.6,1);}app.t33Grain=ctx.createPattern(a,'repeat');}P(dash,app.t33Grain);
 P('M-247 40L-256-68Q-232-120-115-135Q3-156 138-122L235-82 244 37Q0 76-247 40Z',leather,'#626f76',1.2);stitch('M-240 31L-247-65Q-227-113-111-127Q3-148 134-114L226-75 235 29');P('M-221 28L-230-58Q-210-94-115-110L116-107 218-65 224 27Q0 54-221 28Z','#050e15','#293b48',2);
 // Flanking LCDs have separate thick machined, rounded rectangular bezels.
 function screen(x,y,ww,hh){R(x,y,ww,hh,14,rimMetal,'#07151e',2);R(x+4,y+4,ww-8,hh-8,11,'#080f15','#b1bfc4',.7);R(x+7,y+7,ww-14,hh-14,9,G(x,y,x+ww,y+hh,['#1a2d38','#030b11','#172633']),'#132d3c',1);P(`M${x+14} ${y+9}h${ww-28}`,null,'#5c7686',.5);}
 screen(-218,-94,131,115);screen(88,-94,131,115);
 const speed=Math.round(Math.abs(s.speedMps||0)*3.6);T(speed,-154,-40,33,'#eef2e9');T('km/h',-154,-25,6.5,'#9ab5c3');T((s.distanceM/1000||0).toFixed(1)+' km',-154,4,7,'#b9c7cc');T(s.lights?'◖':'',-197,-74,8,'#9dc9a6');
 T(s.gearMode==='G'?s.curGear:s.gearMode,122,-53,25,'#dce4dc');T((s.driveMode||'sport').toUpperCase(),176,-58,6.2,'#b1c0c9');T(s.t33Page?((s.distanceM||0)/1000).toFixed(1)+' km':Math.round(s.oilTempC||22)+'°C',158,-27,12,'#dfdccc');T(s.t33Page?'TRIP DISTANCE':'OIL TEMPERATURE',158,-17,4.9,'#90a8b4');P('M104-5H202',null,'#344958',.8);T(Math.round(s.waterTempC||22)+'°C  COOLANT',153,6,6);
 // 120 mm white-faced tachometer; engraved aluminium radial markings, live needle.
 C(0,-53,83,'#13222a','#5b717e',1.8);C(0,-53,79,rimMetal,'#b1bcbf',1.5);C(0,-53,71,'#dfe4dd','#80979e',.8);C(0,-53,67,G(0,-124,0,15,['#f4f1e7','#d8e2df','#c0d1d4']),'#f5f2e7',.7);
 for(let i=0;i<96;i++){const a=i*Math.PI/48;P(`M${Math.cos(a)*76} ${-53+Math.sin(a)*76}L${Math.cos(a)*79} ${-53+Math.sin(a)*79}`,null,'#7e929a',.65);}
 for(let i=0;i<=55;i++){const a=(135+i/55*270)*Math.PI/180,r=i%5?61:64,len=i%5?3.5:8;P(`M${Math.cos(a)*r} ${-53+Math.sin(a)*r}L${Math.cos(a)*(r-len)} ${-53+Math.sin(a)*(r-len)}`,null,i>=53?'#9f3c34':'#485f6d',i%5?.7:1.3);if(i%5===0)T(i/5,Math.cos(a)*48,-50+Math.sin(a)*48,8.5,'#3e5563');}
 T('GMA',0,-84,7,'#365060','center','700');T('V12',0,-71,13,'#365060','center','700');T('T.33',0,-31,7,'#4e6673');T('× 1000',0,-22,5,'#586e7a');const a=(135+Math.max(0,Math.min(1,(s.rpm||0)/11000))*270)*Math.PI/180;ctx.save();ctx.translate(0,-53);ctx.rotate(a);P('M-16-2L56-.7 61 0 56 1-16 2Z','#2b4d63','#95b2bd',.5);ctx.restore();C(0,-53,5.5,'#dce4df','#3b596c',1);C(0,-53,2,'#718f9d');
 if((s.t33Indicator==='left'||s.t33Hazard)&&Math.sin(s.time*7)>0)T('◀',-40,-134,9,'#84dcad');if((s.t33Indicator==='right'||s.t33Hazard)&&Math.sin(s.time*7)>0)T('▶',40,-134,9,'#84dcad');
 // Three scalloped rotary knobs on each solid aluminium strip.
 const icon=(key,x,y)=>{const d={mode:'M-6-3L-4-7H4L6-3V2H-6ZM-3 4q-4 2 0 4M3 4q4 2 0 4',lights:'M-1-5Q6-4 6 0T-1 5ZM-9-4h5M-10 0h6M-9 4h5',wiper:'M-8 2Q0-9 8 2L5 7H-5ZM0 4L-3-3',fan:'M0 0Q-12-8-5-10Q2-10 0 0Q11-7 11 0Q9 6 0 0Q1 12-6 8Q-11 3 0 0',temp:'M-2-6a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0ZM0-3v8',heat:'M-6 5q4-3 0-6t0-5M0 5q4-3 0-6t0-5M6 5q4-3 0-6t0-5'}[key];ctx.save();ctx.translate(x,y);P(d,null,'#d7e5e6',.9);ctx.restore();};
 function knob(key,x,y,label){C(x,y,24,'#2b3e4b','#aab9bd',1);C(x,y,21,G(x-20,y-20,x+20,y+20,['#d6dcd8','#647c89','#c7d3d2']),'#1c3343',.8);for(let i=0;i<28;i++){const a=i*Math.PI/14;P(`M${x+Math.cos(a)*18} ${y+Math.sin(a)*18}l${Math.cos(a)*4} ${Math.sin(a)*4}`,null,'#334d5e',1.1);}C(x,y,16,'#111f2a','#b4c7cd',.8);C(x,y-11,1.3,'#e2f0e9');icon(key,x,y+1);T(label,x,y-30,5.5,'#b6c9d0');hit(key,x-25,y-25,50,50,label);}
 P('M-282-112Q-305-115-311-91L-300 55Q-292 74-268 69L-245 61-256-95Z',metal,'#c5d0d0',1);P('M268-111Q291-115 301-90L291 54Q283 74 259 68L240 62 250-95Z',metal,'#c5d0d0',1);
 knob('mode',-280,-77,'GT   S');knob('lights',-278,-17,'AUTO');knob('wiper',-274,43,'AUTO   HI');knob('fan',271,-77,'AUTO');knob('temp',269,-17,(s.t33Temp||22)+'°C');knob('heat',265,43,'SCREEN');
 // Slit vents, with slim horizontal vane and polished thumb tabs.
 for(const[x,y,ww]of[[-441,-57,96],[381,-52,245]]){P(`M${x} ${y}q${ww*.5} -13 ${ww} 0l-3 26q-${ww*.5} 9-${ww-6} 0Z`,'#030b11','#384d59',1.2);P(`M${x+7} ${y+12}h${ww-14}`,null,'#72838b',2);R(x+ww/2-7,y+8,14,7,2,metal,'#182f3c',.6);hit('fan',x,y,ww,26,'Ventilation fan');}
 P('M357 27Q539 67 742 21',null,'#070f16',2);stitch('M355 34Q538 74 743 28');T('GORDON MURRAY',560,18,7,'#7b939f');T('AUTOMOTIVE',560,30,5,'#6f8796');
 // Narrow, exposed manual shifter tunnel. A polished stalk rises from a metal plate.
 P('M314 122Q360 83 426 120L488 608H271Z',leather,'#627783',1.1);stitch('M322 126Q360 93 419 126L478 601');
 P('M329 155Q367 138 415 158L425 266Q377 285 320 263Z',metal,'#9aabb2',1.2);for(const[x,y]of[[335,163],[410,169],[327,253],[419,255]])bolt(x,y,3);
 P('M359 184h34l2 57h-38Z','#081c29','#728896',.6);for(const[i,n]of['R','2','4','6','1','3','5'].entries())T(n,i<4?349:407,188+(i<4?i:i-4)*16,5.5,'#354e60');
 P('M371 227L368 146Q366 138 374 136H382L386 227Z',G(366,140,387,140,['#2f4756','#e3e4d9','#7e96a1','#213a4b']),'#516b7b',.6);
 C(377,129,29,'#09131c','#526c7e',1);C(373,123,24,G(351,107,391,151,['#697982','#172b3a','#000810']));P('M360 117q6-9 13-9',null,'#dbe6e8',3);T('1 3 5',378,122,5.5);T('├┼┤',378,130,5);T('2 4 6',378,137,5.5);hit('up',346,98,62,41,'Shift up');hit('down',347,139,60,35,'Shift down');
 C(343,236,12,'#c73334','#862835',1);P('M335 237l3-12 15-2 1 9',null,'#ff5b53',4);hit('reverse',328,220,31,30,'Reverse / forward');
 P('M322 294L428 295 454 514Q381 535 296 511Z',metal,'#9eacb1',1);C(376,316,16,'#b52b30','#e0786b',1);P('M367 321v-8h19v8',null,'#f24b40',4);hit('power',357,298,38,36,'Engine start stop');
 C(378,374,30,'#2d414d','#80949e',1);for(let i=0;i<40;i++){const a=i*Math.PI/20;P(`M${378+Math.cos(a)*26} ${374+Math.sin(a)*26}l${Math.cos(a)*4} ${Math.sin(a)*4}`,null,'#b8c7cc',.7);}C(378,374,25,'#142735','#647f91',.8);T('MENU',378,377,6,'#9db7c6');hit('page',347,343,62,62,'Instrument information');
 for(const[k,x,y,label]of[['map',337,348,'MAP'],['radio',419,348,'♪'],['hazard',418,421,'△'],['cool',335,421,'A/C'],['driverDoor',332,472,'L'],['passengerDoor',421,472,'R']]){C(x,y,12,'#102837','#6a8494',.7);T(label,x,y+3,6);hit(k,x-13,y-13,26,26,{map:'GPS mode',radio:'Audio power',hazard:'Hazard lights',cool:'Air conditioning',driverDoor:'Driver door',passengerDoor:'Passenger door'}[k]);}
 for(const[x,y]of[[328,304],[425,306],[305,501],[444,503]])bolt(x,y,2.8);
 // Slim four-spoke carbon wheel: rounded leather rim and separate horn/flash tabs.
 ctx.save();ctx.translate(0,wy);ctx.rotate(angle);C(0,0,149,null,'#02090f',24);C(0,0,149,null,G(0,-160,0,160,['#7f8a8e','#2e3942','#151f27','#5d6c75']),21);C(0,0,148,null,'#29353e',17);ctx.save();ctx.setLineDash([2,3]);C(0,0,138,null,'#93a4ab',.7);ctx.restore();
 for(const side of[-1,1]){ctx.save();ctx.scale(side,1);P('M25-17L137-18 140 12 28 18Z',carbon,'#687e8d',.8);P('M29 31L90 119 80 126 15 40Z',carbon,'#718697',1);P('M65-31h16v-18h-16Z',metal,'#7f909b',.7);T(side===1?'H':'◖',73,-37,7,'#2b4556');P('M68-14H126Q136-11 133 3L68 9Z',G(70,-16,70,11,['#aebdc4','#243a4b']),'#8ba1ae',.7);R(82,-7,7,12,1,'#101e2a','#c1cbd0',.5);T(side===1?'⇨':'⇦',117,3,11,'#c4d6de');ctx.restore();}
 hit('left',-135,-17,61,29,'Left indicator',true);hit('right',74,-17,61,29,'Right indicator',true);hit('lights',-87,-54,30,25,'Headlamps',true);hit('horn',57,-54,30,25,'Horn',true);
 C(0,0,68,G(-42,-50,50,67,['#626e76','#1a2935','#0e1b27','#526574']),'#172c3c',1);C(0,0,57,null,'#293f4d',2);C(0,0,31,'#102331','#8299a6',.8);T('GMA',0,-6,9,'#cbdde5','center','700');T('V12',0,15,21,'#dce9ed','center','700');T('AIRBAG',0,50,4.5,'#7d94a3');hit('horn',-51,-51,102,102,'Horn',true);
 ctx.restore();
 if(overview){for(const x of[-52,701]){P(`M${x-113} 302Q${x-145} 277 ${x-109} 246Q${x} 223 ${x+109} 246Q${x+145} 277 ${x+113} 302L${x+140} 577Q${x} 622 ${x-140} 577Z`,carbon,'#7b919e',1.2);P(`M${x-92} 267Q${x} 246 ${x+92} 267L${x+99} 525Q${x} 553 ${x-99} 525Z`,leather,'#5d788b',1);P(`M${x-64} 279Q${x} 267 ${x+64} 279L${x+68} 499Q${x} 519 ${x-68} 499Z`,blue,'#4b7897',.8);for(let i=0;i<8;i++)P(`M${x-61} ${320+i*22}Q${x} ${331+i*22} ${x+61} ${320+i*22}`,null,'#0d304b',1);R(x-47,266,94,34,12,leather,'#7a95a8',1);P(`M${x-113} 535Q${x} 506 ${x+113} 535L${x+111} 585Q${x} 607 ${x-111} 585Z`,blue,'#7198b4',1);T('GMA',x,289,9,'#b5cad7');}}
 ctx.restore();app.t33ReviewLayout={ox,oy,scale:u,angle,wheelY:wy,hot,topY:oy-140*u,overview};
}
