function drawT50sReview(ctx,w,h,s,app,overview=false){
 const q=reviewPaint(ctx,app,'fifty'),{P,C,R,T,G,bolt,carbon}=q,u=.78*Math.min(w/1440,h/900),ox=w*.5,oy=h*.8,hot=[],angle=(s.steer||0)*.95;
 const hit=(key,x,y,ww,hh,label,wheel=false)=>hot.push({key,x,y,w:ww,h:hh,label,wheel});
 ctx.save();ctx.translate(ox,oy);ctx.scale(u,u);
 const metal=G(0,-100,0,230,['#d6dcdc','#637077','#bcc8ca','#3f505a']),orange=G(-190,-45,190,150,['#8c4a13','#f5ae36','#d98118','#74440e']),black=G(0,-130,0,450,['#273139','#080f15','#172128']);

 // Single-piece exposed carbon monocoque with transverse tubular vent beam.
 P('M-1100-93Q-526-167-304-151L-176-133Q0-155 176-133L304-151Q526-167 1100-93V650H-1100Z',carbon,'#526067',1);
 P('M-1100-93Q-526-167-304-151L-176-133Q0-155 176-133L304-151Q526-167 1100-93V650H-1100Z',G(0,-155,0,330,['#c8d1d229','#1c2b3033','#00090cdd']));
 P('M-1100-82Q-538-143-316-128L-206-103Q0-132 206-103L316-128Q538-143 1100-82',null,'#8f9b9f',1.2);
 for(const side of[-1,1]){ctx.save();ctx.scale(side,1);P('M285-127L343-135 430-68 590 30 524 31 378-65Z',black,'#3c4a52',.7);P('M452-131L483-137 573-43 693 16 634 12 521-48Z',black,'#4a575d',.8);P('M-99-77Q148-153 275-119L285-61Q145-88-91-47Z',G(0,-137,0,-48,['#79848a','#d6dddd','#2d3941','#101b21']),'#424f56',1.4);ctx.restore();}
 for(const side of[-1,1]){ctx.save();ctx.scale(side,1);P('M318-126Q336-131 347-121L423-57 560 20',null,'#050c11',5);P('M320-128Q338-133 349-123L425-59 562 18',null,'#9aa7aa',.65);P('M469-130L527-57 666 12',null,'#738287',.6);for(let i=0;i<15;i++)P(`M${369+i*9} ${-88+i*7}l12-5`,null,'#71808630',.5);ctx.restore();}
 // Large circular adjustable air outlets, with inner vanes and knurled bezel.
 for(const x of[-266,266]){C(x,-80,48,'#10181e','#536169',2);C(x,-80,42,metal,'#d1d8d8',1);C(x,-80,36,'#030a0e','#263840',2);P(`M${x-33}-88q33 16 66 0v18q-33 11-66 0Z`,'#151d23','#34444d',1);P(`M${x-26}-77q26 8 52 0`,null,'#626c72',.7);C(x,-80,39,null,'#929ea2',.6);for(let i=0;i<96;i++){const a=i*Math.PI/48;P(`M${x+Math.cos(a)*43} ${-80+Math.sin(a)*43}l${Math.cos(a)*2} ${Math.sin(a)*2}`,null,'#6b7980',.55);}P(`M${x-18}-101q18-9 37 0`,null,'#5a676f',.8);hit('fan',x-43,-123,86,86,'Cockpit ventilation');}
 // Thin MoTeC display: stationary behind the wheel, no road-car analogue gauge.
 ctx.save();ctx.translate(0,-24);
 P('M-96-116Q-91-133-67-137L-31-149H31L67-137Q91-133 96-116V-42Q92-27 73-23H-73Q-92-27-96-42Z','#080d11','#71828a',1.7);
 P('M-84-112Q0-139 84-112V-41H-84Z',G(0,-118,0,-31,['#23333c','#071218']),'#3b4b55',1);
 for(let i=0;i<10;i++){const rpm=(s.rpm||0)/12100;C(-40+i*9,-135+Math.abs(i-4.5)*1.1,2.2,rpm>(i+1)/10?(i>7?'#ed7059':i>4?'#eecb55':'#70dca9'):'#332d27');}
 for(const side of[-1,1])for(let i=0;i<5;i++)C(side*90,-108+i*10,2.2,i<2&&s.tractionControl?'#adc4c9':'#3b4b52');
 T(s.gearMode==='G'?s.curGear:s.gearMode,0,-63,37,'#f6f2dc','center','700');T(Math.round(Math.abs(s.speedMps||0)*3.6),-54,-83,17);T('km/h',-54,-72,5);T(Math.round(s.rpm||0),53,-85,12);T('RPM',53,-75,5);T(Math.round(s.oilTempC||22)+'°',-52,-49,10,'#b9c9c7');T(Math.round(s.waterTempC||22)+'°',53,-49,10,'#b9c9c7');T('GMA · NIKI LAUDA',0,-32,5.5,'#93b0b9');
 ctx.restore();
 // Central column, adjustable quick release and two independent shift paddles.
 P('M-37-16H37L57 300H-57Z',black,'#485861',1);C(0,32,49,'#222e34','#8d999c',1.2);C(0,32,36,'#c49a45','#7f622b',2);for(let i=0;i<6;i++){const a=i*Math.PI/3;bolt(Math.cos(a)*42,32+Math.sin(a)*42,3);}
 ctx.save();ctx.translate(0,-25);ctx.rotate(angle);
 for(const sign of[-1,1]){ctx.save();ctx.scale(sign,1);P('M106-61Q122-72 130-58L133 72Q124 84 112 73Z',metal,'#dae0dc',.8);for(let i=0;i<4;i++)P(`M115 ${-43+i*27}l12-5-1 12-10 5Z`,'#152129');T('+',120,-52,12,'#1b2830');ctx.restore();}T('−',-120,-32,12,'#202d32');hit('down',-136,-56,28,130,'Shift down',true);hit('up',108,-56,28,130,'Shift up',true);
 // Open-topped, open-bottomed carbon butterfly with distinct orange perforated grips.
 P('M-157-87Q-138-102-119-84L-72-44Q0-65 72-44L119-84Q138-102 157-87L174-61 177 88 161 110 140 108 143 48 87 25Q58 35 40 62Q0 105-40 62L-87 25-143 48-140 108-161 110-177 88-174-61Z',carbon,'#78868a',1.5);
 for(const sign of[-1,1]){ctx.save();ctx.scale(sign,1);P('M155-79Q176-69 179-42L181 79Q180 104 164 111L145 107 151 73 150 13 128 2 137-19 151-16 150-51 140-66Z',orange,'#30251a',1.1);ctx.save();ctx.clip(new Path2D('M155-79Q176-69 179-42L181 79Q180 104 164 111L145 107 151 73 150 13 128 2 137-19 151-16 150-51 140-66Z'));for(let y=-75;y<110;y+=5)for(let x=138;x<183;x+=5)C(x+(y%2)*1.5,y,.6,'#5c380c');ctx.restore();P('M174-42L175 77Q175 96 163 102',null,'#ffcc69',.7);ctx.restore();}
 P('M-141-77Q-127-86-113-72L-69-35Q0-58 69-35L113-72Q127-86 141-77',null,'#ccd4d36b',1.2);P('M-139 38L-87 15Q-53 28-34 57Q0 89 34 57Q53 28 87 15L139 38',null,'#01080c',3);
 C(0,33,31,'#102028','#aebcbe',1);C(0,33,27,carbon,'#65737b',.7);T('GMA',0,25,10,'#eef1eb','center','700');T('V12',0,47,23,'#edf0e9','center','700');bolt(0,-6,3);bolt(-33,42,3);bolt(33,42,3);
 for(const[k,x,y,label]of[['lights',-124,-69,'◖'],['horn',-101,-54,'H'],['launch',101,-54,'L'],['tc',124,-69,'T'],['radio',-105,22,'R'],['neutral',105,22,'N']]){C(x,y,8.5,metal,'#121e26',1);C(x,y,6.6,'#d2d9d7','#5b6870',.6);T(label,x,y+2.5,8,'#19232a');hit(k,x-12,y-12,24,24,{tc:'Traction control',launch:'Launch control',radio:'Radio',neutral:'Neutral',lights:'Headlamps',horn:'Horn'}[k],true);}
 ctx.restore();
 // Right-hand vertical switch board copied in layout from the production cabin.
 P('M342-77L500-46 459 526 295 499Z',carbon,'#69777b',1.3);P('M350-62L487-35 447 511 308 486Z',G(335,-55,455,510,['#10171e','#30373b','#111a21']),'#525f64',1);
 P('M343-90L494-61 510-41 350-66Z',metal,'#8b979b',1);P('M350-62L487-35 447 511 308 486Z',G(350,-60,460,490,['#7b6d6030','#3d322724','#0a11196b']));
 P('M355-83l36 7-30 5Zm51 9l58 11-26 7Z','#101920');
 const toggle=(key,x,y,label,on)=>{T(label,x,y-14,5.8,'#e4e7dd');C(x,y,8,'#222e36','#a2afb0',1);C(x,y,6,metal,'#56666c');C(x,y,3.6,'#070e13','#929b9d',.5);for(let a=0;a<6;a++){const th=a*Math.PI/3;P(`M${x+Math.cos(th)*7} ${y+Math.sin(th)*7}l${Math.cos(th)*1.1} ${Math.sin(th)*1.1}`,null,'#d4d9d3',.7);}P(`M${x-1.5} ${y}l${on?5:-3} ${on?-11:10}`,null,'#ccd5d3',3);C(x+(on?5:-3),y+(on?-11:10),2.3,'#e3e8e1','#5b686c',.6);hit(key,x-17,y-23,35,39,label);};
 toggle('master',387,-5,'MASTER',s.ignition);C(446,9,10,s.fiftyFire?'#ff7159':'#c32630','#251b1d',1);T('FIRE',447,-9,6);hit('fire',431,-5,29,30,'Extinguisher arm');
 const rows=[['fuel','FUEL PUMP','mirrors','MIRRORS'],['power','START STOP','heat','SCREEN HEAT'],['reverse','FWD / REV','wiper','WIPERS'],['indicators','INDICATORS','lights','LIGHTS'],['tc','TRACTION','rain','RAIN LIGHT'],['mode','ENGINE MODE','hazard','HAZARD']];
 rows.forEach((r,i)=>{const y=69+i*62,x=380-i*5;toggle(r[0],x,y,r[1],({fuel:s.fiftyFuel,power:s.ignition,reverse:s.gearMode==='R',indicators:!!s.fiftyIndicator,tc:s.tractionControl,mode:s.driveMode==='race'})[r[0]]);toggle(r[2],x+65,y+12,r[3],({mirrors:s.fiftyMirrors,heat:s.heat,wiper:s.fiftyWiper,lights:s.lights,rain:s.fiftyRain,hazard:s.hazards})[r[2]]);});
 for(const x of[340,406]){P(`M${x} 430l25 4-5 52-24-4Z`,'#03090d','#70838d',.8);P(`M${x-2} 467l24 4 1 11-24-4Z`,metal);hit(x===340?'driverDoor':'passengerDoor',x-3,430,32,57,x===340?'Driver door':'Passenger door');}for(const[x,y]of[[355,-54],[479,-30],[314,475],[442,500]])bolt(x,y,2.7);
 if(overview){
  // One central driver and one offset passenger; the right-hand position houses a fire bottle.
  for(const[x,y,driver]of[[0,302,true],[-390,365,false]]){P(`M${x-105} ${y}Q${x-156} ${y+32} ${x-137} ${y+129}L${x-104} ${y+289}H${x+104}L${x+137} ${y+129}Q${x+156} ${y+32} ${x+105} ${y}Z`,carbon,'#6e7b82',1);R(x-84,y+7,168,242,30,driver?orange:'#2b3a48','#7b8785',1);P(`M${x-106} ${y+45}l38 4 16 210-43 13Z`,'#22354a','#5a7182',.7);P(`M${x+106} ${y+45}l-38 4-16 210 43 13Z`,'#22354a','#5a7182',.7);for(const sign of[-1,1])P(`M${x+sign*50-9} ${y+29}L${x-11} ${y+212}h22L${x+sign*50+9} ${y+29}Z`,'#111b25','#81949d',.6);C(x,y+213,17,'#77848b','#c2c9c6',1.5);C(x,y+213,11,'#1c2b34');T(driver?'GMA · SIX POINT':'PASSENGER',x,y+272,6);}
  ctx.save();ctx.translate(540,349);ctx.rotate(.16);R(-37,0,74,215,29,'#b7c4c3','#536974',2);R(-40,43,80,13,2,'#273743');R(-40,157,80,13,2,'#273743');R(-18,-27,36,33,6,'#b72229','#e08768',1);P('M-11-19h39v-9h-39Z','#9e282b');T('FIRE',0,104,12,'#8b2225','center','700');T('SYSTEM',0,119,7,'#293d45');ctx.restore();
 }
 ctx.restore();app.t50sReviewLayout={ox,oy,scale:u,angle,wheelY:-25,hot,topY:oy-151*u,overview};
}
