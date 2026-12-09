// Nissan R35 NISMO: asymmetric analogue binnacle, three R selectors and MFD.
// Geometry follows the Nissan 2024 brochure; no Supra gauge or wheel geometry.
function drawGTRReview(ctx,w,h,s,app,overview=false){
 const {P,C,R,T,G,bolt,carbon}=reviewPaint(ctx,app,'gtr'),u=Math.min(w/1440,h/(overview?850:900))*.88,ox=w*(overview?.31:.42),oy=overview?210*u:h*.78,hot=[],angle=(s.steer||0)*.92,wy=83;
 const hit=(key,x,y,ww,hh,label,wheel=false)=>hot.push({key,x,y,w:ww,h:hh,label,wheel});
 ctx.save();ctx.translate(ox,oy);ctx.scale(u,u);
 const metal=G(0,-160,0,270,['#c2c9cd','#4c555d','#d7dedf','#717b82','#242e36']),leather=G(0,-180,0,490,['#353a3e','#12191e','#22282e','#080d12']),red=G(0,-115,0,110,['#bc2935','#6c0d21','#ef5260']),black=G(0,-90,0,200,['#20272c','#050a0e','#172129']);
 const stitch=d=>{ctx.save();ctx.setLineDash([2,3]);P(d,null,'#b8494d',.85);ctx.restore();};
 if(!app.gtrGrain){const a=document.createElement('canvas');a.width=a.height=64;const q=a.getContext('2d');for(let i=0;i<700;i++){q.fillStyle=i%3?'#ecedef09':'#00000025';q.fillRect(i*17%64,(i*31+Math.floor(i/64)*9)%64,.6,1);}app.gtrGrain=ctx.createPattern(a,'repeat');}const grain=d=>P(d,app.gtrGrain);
 const dash='M-940-88Q-425-135-200-120Q0-200 228-115Q412-145 575-91L1090-75V640H-940Z';P(dash,leather,'#49525a',1);grain(dash);
 P('M-800-77Q-399-111-231-94L-209 34Q-16 86 201 32L223-92Q381-119 510-74L948-42',null,'#626970',1.1);
 stitch('M-800-70Q-399-104-237-86L-217 40Q-16 95 209 40L232-84Q380-110 509-65L948-33');
 P('M-294 59Q-388 15-531 15L-656 212-548 370-318 273Z',black,'#424b52',1);P('M-478 71L-537 113-522 183-441 144Z',metal,'#6e7c81',1);P('M-475 82l-43 32 8 38 46-26Z','#071117');hit('driverDoor',-538,73,104,112,'Driver door');
 // Driver's instrument hood and inset silver-edged gauge carrier.
 P('M-241 28L-242-65Q-224-126-111-140Q42-167 169-119Q221-92 232-44L217 44Q0 78-241 28Z',leather,'#696e72',1.6);
 stitch('M-232 19L-232-62Q-213-117-110-131Q41-158 163-110Q210-84 222-42L208 36');
 P('M-218 13L-217-57Q-201-107-106-118Q40-142 158-101Q198-79 210-38L197 24Q0 54-218 13Z','#01070b','#303a43',3);
 function dial(x,y,r,max,step,value,label,face='#10171d',needle=true){
  C(x,y,r+3,'#0b1117','#68747c',1.5);C(x,y,r,metal);C(x,y,r-2.6,face,'#02080d',1.5);C(x,y,r-7,null,'#d1dde0',.55);if(label==='RPM')C(x,y,r*.60,'#101820','#5b303b',.8);
  for(let i=0;i<=max*2/step;i++){const a=(140+i/(max*2/step)*260)*Math.PI/180,major=i%2===0,l=major?8:4,rr=r-9;P(`M${x+Math.cos(a)*rr} ${y+Math.sin(a)*rr}L${x+Math.cos(a)*(rr-l)} ${y+Math.sin(a)*(rr-l)}`,null,i*step/2>=max*.8&&label==='RPM'?'#fc7b7b':'#dce4e8',major?1.25:.6);if(major)T(i*step/2,x+Math.cos(a)*(r-24),y+Math.sin(a)*(r-24)+3,r>70?9:7,'#e8edf1');}
  T(label==='RPM'?'nismo':label,x,y-15,label==='RPM'?11:6,'#e8e4e3','center',label==='RPM'?'700':'400');if(label==='RPM')T('x1000 r/min',x,y-4,5.7);
  if(needle){const a=(140+Math.min(max,Math.max(0,value))/max*260)*Math.PI/180;ctx.save();ctx.translate(x,y);ctx.rotate(a);P(`M-12-2L${r-16}-.9 ${r-12} 0 ${r-16} 1.2-12 2Z`,'#f74a4b','#ff8a77',.4);ctx.restore();C(x,y,4.5,'#17232d','#87959d',.8);C(x,y,2,'#2b3840');}
 }
 dial(-103,-46,64,340,40,Math.abs(s.speedMps||0)*3.6,'km/h');
 dial(29,-48,80,9,1,(s.rpm||0)/1000,'RPM',red);
 R(-4,-19,66,24,2,'#95aec4','#627f95',.8);T(Math.round(Math.abs(s.speedMps||0)*3.6),28,0,19,'#081322','center','700');T('km/h',53,0,5,'#1b3546');T('ODO '+Math.floor(Math.abs(s.distanceM||0)/1000),-103,-10,5.5,'#b7cddd');
 C(136,-79,22,'#6a87b1','#a7b6c9',2);C(136,-79,18,'#243f68','#dce8ee',.6);T(s.gearMode==='G'?s.curGear:s.gearMode,136,-71,20,'#e5edee');hit('drive',113,-102,47,47,'Select Drive from gear display');
 for(const[x,y,title,val]of[[164,-24,'H',Math.min(1,(s.waterTempC||22)/130)],[134,24,'F',Math.max(.1,1-(s.distanceM||0)/500000)]]){C(x,y,27,'#081117','#a9b6bf',1.4);for(let i=0;i<5;i++){const a=(155+i*50)*Math.PI/180;P(`M${x+Math.cos(a)*23} ${y+Math.sin(a)*23}L${x+Math.cos(a)*19} ${y+Math.sin(a)*19}`,null,'#dce7eb',1);}const a=(160+val*200)*Math.PI/180;P(`M${x} ${y}L${x+Math.cos(a)*20} ${y+Math.sin(a)*20}`,null,'#ec6967',1.6);C(x,y,2.7,'#84929a');T(title,x+11,y-7,5.5);T(title==='H'?'C':'E',x-12,y+12,5.5);}
 T(s.tractionControl?'VDC':'VDC OFF',-76,33,5,s.tractionControl?'#6eb49a':'#f0b359');T(s.lights?'◖ LIGHT':'',-19,36,5,'#80caa3');T(s.gtrIndicator==='left'?'◀':'',-38,-126,8,'#6ee7a8');T(s.gtrIndicator==='right'?'▶':'',78,-123,8,'#6ee7a8');
 // Round side vents with independently modelled vanes, turbine core and adjusting tab.
 function vent(x,y,r){C(x,y,r+6,'#050a0d','#48535b',2);C(x,y,r+2,metal,'#abb8bf',1);C(x,y,r,'#02090d','#1c2b34',2);for(let i=0;i<8;i++){ctx.save();ctx.translate(x,y);ctx.rotate(i*Math.PI/4);P(`M4-4L${r-6}-${r*.2}Q${r-8} 0 8 7Z`,G(0,-r,0,r,['#71808c','#151e27']),'#40505b',.5);ctx.restore();}C(x,y,9,'#7d8b93','#c2cbce',1);P(`M${x-4} ${y-5}v10h8v-10Z`,'#1c2a33','#85969e',.6);hit('fan',x-r,y-r,r*2,r*2,'Ventilation fan');}
 vent(-316,-19,37);vent(812,-29,42);
 P('M538-62Q658-99 764-62L758 48Q622 78 527 52Z',black,'#3e4a52',1);stitch('M541-52Q651-88 752-53');P('M551 83L767 76 741 178 557 184Z',leather,'#4e575d',1);R(630,90,60,8,3,metal);hit('passengerDoor',782,60,105,110,'Passenger door');
 // Faceted centre stack and live Polyphony-designed style multi-function telemetry screen.
 P('M267-111Q372-139 478-109L507-77 510 186 466 325 282 320 244 186 246-77Z',leather,'#70767b',1.3);stitch('M272-103Q372-130 473-102L497-73 500 183 458 314');
 P('M265-86L279-103H465L483-86V38H265Z',black,'#717b82',1.5);R(299,-83,151,98,3,'#040c12','#54616c',.9);
 T('PERFORMANCE',306,-72,5.5,'#b5c7d7','left');T(new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false}),444,-72,5.5,'#d8c9a1','right');P('M304-68H446',null,'#546773',.6);
 if((s.gtrPage||0)%3===0){dial(348,-25,32,2,1,Math.max(0,s.boostBar||0),'BOOST');T('BOOST',348,13,4.8);T(Math.round(s.oilTempC||22)+'°C',416,-47,8);T('OIL TEMP',416,-39,4.5);T(Math.round(s.waterTempC||22)+'°C',416,-21,8);T('COOLANT',416,-13,4.5);T((s.lateralG||0).toFixed(2)+' g',416,3,8);}
 else if(s.gtrPage%3===1){for(const[title,value,y]of[['BOOST',(s.boostBar||0).toFixed(2)+' bar',-47],['ENGINE',Math.round(s.rpm||0)+' rpm',-25],['OIL',Math.round(s.oilTempC||22)+'°C',-3]]){T(title,308,y,5,'#9cb4c7','left');T(value,443,y,8,'#e3eef1','right');P(`M308 ${y+5}H443`,null,'#263845',.6);}}
 else{C(373,-24,31,null,'#7f9caf',.7);C(373,-24,17,null,'#405c70',.7);P('M339-24h68M373-58V10',null,'#59798c',.6);C(373+Math.max(-1,Math.min(1,s.lateralG||0))*23,-24-(s.throttle-s.brake)*20,3,'#ea5b56');T('G FORCE',373,13,5.5);}
 hit('page',299,-83,151,98,'Multi-function display page');
 for(const side of[0,1]){const x=side?467:283;for(const[i,txt]of(side?['STATUS','APPS','BACK']:['MENU','MAP','AUDIO']).entries()){R(x-11,-78+i*23,22,16,2,'#1b252f','#4b5863',.5);T(txt,x,-67+i*23,4.8);hit(txt==='MAP'?'map':txt==='AUDIO'?'radio':'page',x-11,-78+i*23,22,16,txt);}C(x,10,12,metal,'#0a141e',1);C(x,10,9,'#17242d','#89979e',.6);T(side?'TUNE':'VOL',x,29,4.5);hit(side?'page':'radio',x-12,-1,24,25,side?'Display commander':'Audio power');}
 // Paired centre vents, dual-zone climate and the three distinct R-mode rockers.
 R(272,50,204,48,6,'#050b10',metal,2);P('M374 52V96',null,'#52616b',3);for(let i=1;i<5;i++)P(`M280 ${51+i*8}H468`,null,'#45565f',1.8);R(319,69,14,6,2,metal);R(411,69,14,6,2,metal);hit('fan',275,52,198,45,'Ventilation fan');
 R(273,112,201,58,4,'#0c1821','#3f505c',1);R(309,117,129,19,2,'#1b2c36','#475c67',.5);T((s.gtrTemp||22)+'°',325,131,10);T('AUTO  FAN '+(s.gtrFan??2),371,129,5.5);T((s.gtrTemp||22)+'°',422,131,10);
 for(const x of[291,455]){C(x,139,17,metal,'#101b25',2);C(x,139,13,'#1b2933','#80929b',.7);T(x===291?'AUTO':'DUAL',x,142,4.5);P(`M${x-8} 126h8`,null,'#5aa5de',1.5);P(`M${x} 126h8`,null,'#d16b68',1.5);hit(x===291?'tempDown':'tempUp',x-17,121,34,36,x===291?'Lower temperature':'Raise temperature');}
 for(const[i,k]of['cool','fan','heat'].entries()){R(317+i*37,144,33,17,2,'#263640','#425965',.5);T(['A/C','FAN','DEFOG'][i],333+i*37,155,4.7);hit(k,317+i*37,144,33,17,['Air conditioning','Ventilation fan','Heated screen'][i]);}
 R(290,182,169,63,4,'#202a31','#616e77',1);for(const[i,k]of['mode','suspension','tc'].entries()){const x=318+i*53;T(['TRANS','SUSP','VDC'][i],x,194,5.5);T('R',x,207,9,(i===0?s.driveMode==='race':i===1?s.driveMode==='race':!s.tractionControl)?'#ff604d':'#a6423d','center','700');R(x-15,211,30,13,2,metal,'#0e1e29',1);P(`M${x-11} 216h22`,null,'#f4f2e5',.8);T(['SAVE','COMF','OFF'][i],x,237,4.8);hit(k,x-20,186,40,57,['Transmission mode','DampTronic setting','Vehicle dynamic control'][i]);}
 // Textured console, gated selector and physical start button.
 P('M288 252L465 252 504 551 260 551Z',carbon,'#5c6971',1);P('M306 263L449 266 463 357 293 351Z',metal,'#293d4b',1);P('M349 278h48l12 60h-58Z','#040c12','#1f333f',2);
 for(const[i,label]of['P','R','N','D'].entries())T(label,321,283+i*17,6,(label==='D'&&s.gearMode==='G')||label===s.gearMode?'#f96a63':'#acbdc7');
 C(296,274,14,'#9c202c','#d6a19a',1.5);T('START',296,272,4.5);T('STOP',296,279,4.5);hit('power',281,259,30,30,'Engine start stop');
 P('M365 335L363 284Q341 265 347 246Q357 230 379 239L396 256 389 280 382 335Z',black,metal,2);P('M354 245Q362 237 370 245L381 269 376 284 366 281Z',red,'#8b3639',.8);hit('up',349,238,47,55,'Shift up');hit('down',353,295,36,40,'Shift down');
 C(382,398,26,metal,'#081521',2);C(382,398,21,'#10212c','#b4c6cf',.7);C(382,398,12,null,'#829aa9',.7);T('ENTER',382,400,5);hit('page',356,372,52,52,'Display commander');for(const[i,label]of['BACK','MAP','MENU'].entries()){R(333+i*36,433,31,17,3,'#253640','#6c7f88',.5);T(label,348+i*36,444,5);hit(i===1?'map':'page',333+i*36,433,31,17,label);}
 // Recessed paddle blades and a NISMO Alcantara wheel, with a true flat lower arc.
 ctx.save();ctx.translate(0,wy);ctx.rotate(angle);
 for(const side of[-1,1]){ctx.save();ctx.scale(side,1);P('M105-76Q122-84 126-70L125 32 111 43 108-48Z',metal,'#b4c2ca',1);T(side===1?'+':'−',117,-59,11,'#122531');ctx.restore();}hit('down',-131,-76,27,116,'Shift down',true);hit('up',105,-76,27,116,'Shift up',true);
 const rim='M-81-122Q0-159 81-122C152-78 160 42 96 112Q0 148-96 112C-160 42-152-78-81-122Z';P(rim,null,'#02070b',28);P(rim,null,G(0,-146,0,140,['#697075','#22282e','#111b22','#555b60']),24);P(rim,null,'#22282e',20);ctx.save();ctx.setLineDash([1,3]);P(rim,null,'#758086',.8);ctx.restore();
 P('M-7-139L-6-117H6L7-139Z','#b92032','#e36969',.8);for(const side of[-1,1]){ctx.save();ctx.scale(side,1);P('M111-70Q145-26 128 25',null,'#080f15',21);P('M114-69Q142-26 127 22',null,'#3e464c',1.2);ctx.restore();}
 P('M-132-24L-49-39H48L132-24 125 12 49 22 24 118H-24L-49 22-125 12Z',metal,'#222f3a',1.5);P('M-120-20L-45-29-48 10-115 4Z',black,'#8698a3',.6);P('M120-20L45-29 48 10 115 4Z',black,'#8698a3',.6);P('M-35 31L-13 37V100L-24 101Z','#050e15');P('M35 31L13 37V100L24 101Z','#050e15');
 for(const side of[-1,1])for(let i=0;i<3;i++){const x=side*(69+i*17);R(x-7,-18,14,11,2,'#283743','#60717a',.35);T(side===-1?['◀','+','▶'][i]:['SET','○','RES'][i],x,-10,4.5);hit(side===-1?'radio':'cruise',x-7,-18,14,11,side===-1?'Audio control':'Cruise control',true);}
 P('M-45-50Q0-75 45-50L56-14Q54 42 0 61Q-54 42-56-14Z',leather,'#84939b',.9);stitch('M-40-43Q0-65 40-43L49-11Q47 35 0 53Q-47 35-49-11Z');
 T('GT',0,-13,21,'#e3e9e8','center','700');T('R',0,12,31,'#d73340','center','900');P('M-15 14H16',null,'#dce2df',.7);T('SRS AIRBAG',0,37,4.8,'#63737d');hit('horn',-43,-43,86,87,'Horn',true);T('nismo',0,116,8,'#d5d9d7','center','700');
 ctx.restore();
 if(overview){for(const x of[-74,638]){P(`M${x-120} 315Q${x-144} 248 ${x-100} 236L${x+93} 236Q${x+148} 256 ${x+123} 328L${x+149} 517 101 592H-38L${x-151} 517Z`,carbon,'#627681',1);R(x-96,267,192,267,34,leather,'#75404c',1);P(`M${x-76} 287Q${x} 268 ${x+76} 287L${x+60} 493H${x-60}Z`,red,'#6a1f32',1);for(let i=0;i<8;i++)P(`M${x-66} ${313+i*22}Q${x} ${324+i*22} ${x+66} ${313+i*22}`,null,'#441b2e',1);T('RECARO',x,285,10,'#e6e5df','center','700');T('nismo',x,306,8,'#ead8d4');R(x-59,244,118,26,12,'#030b12','#647984',1);P(`M${x-92} 528Q${x} 500 ${x+92} 528L${x+96} 586H${x-96}Z`,red,'#453240',1);}}
 ctx.restore();app.gtrReviewLayout={ox,oy,scale:u,angle,wheelY:wy,hot,topY:oy-140*u,overview};
}
