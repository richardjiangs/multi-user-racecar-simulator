const vehicleFeatures = {
  paint:'Frost White · 18-inch BBS wheels · Alcon front calipers',
  cabin:'UK right-hand drive · twin analogue instruments · Twin Clutch SST · Recaro',
  start:'MIVEC turbo',cover:'bonnet',
  controls:app=>({
    awc:()=>app.cycleMode(),
    awcPage:()=>{app.state.evoPanel=((app.state.evoPanel||0)+1)%3;},
  }),
};

function drawCockpit(ctx,w,h,s,app,overview=false){
  const {P,C,R,T,G,bolt,carbon}=reviewPaint(ctx,app,'fq440');
  const scale=Math.min(w/1440,h/(overview?900:900))*(overview?.94:.91);
  const ox=w*(overview?.69:.58),oy=overview?h*.29:h*.777,wheelY=95;
  const angle=(s.steer||0)*.94,hot=[];
  const hit=(key,x,y,width,height,label,wheel=false)=>hot.push({key,x,y,w:width,h:height,label,wheel});
  ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);
  const fascia=G(0,-187,0,465,['#566068','#2a333b','#101b25','#26313b','#101a24']);
  const metal=G(-155,-122,120,200,['#687a86','#d4dfe3','#859aa6','#4c6070','#bec8ce']);
  const leather=G(0,-150,0,150,['#636d76','#161e27','#121b25','#566471']);
  const stitch=d=>{ctx.save();ctx.setLineDash([2,3]);P(d,null,'#b0b5b3',.72);ctx.restore();};
  P('M-1120-68Q-576-139-229-83Q-172-144-74-148Q66-160 183-105L975-68V620H-1120Z',fascia,'#5d6873',1);
  P('M-1080-56Q-664-112-432-83L-213-51Q-121-164 0-146Q138-147 208-61Q399-82 965-52',null,'#77858c',1);
  P('M-1130-23Q-695-57-433-49L-235-21M204-20Q465-59 935-24',null,'#0b1721',9);
  P('M-1130-24Q-695-58-433-50L-235-22M204-21Q465-60 935-25',null,'#6e8694',1.1);
  P('M-734 30Q-597 51-513 31L-497 109Q-607 151-744 119Z','#202d38','#3e5360',1);
  P('M-647 63l65-4v8l-65 4Z',metal,'#172b39',1);
  P('M-219 48v-84Q-210-114-131-126Q-27-151 91-128Q183-114 211-41L211 47Q-8 79-219 48Z',leather,'#6f828e',1.4);
  P('M-207 40V-29Q-192-105-124-113Q3-136 104-110Q178-102 197-31L198 37Q5 64-207 40Z','#060d13','#263d4e',2);
  const dial=(x,y,r,n,step,value,unit)=>{
    C(x,y,r+5,'#151f2a','#536570',2);C(x,y,r+1,metal,'#b8c2c2',1);
    C(x,y,r-4,'#090f17','#425768',2);C(x,y,r-8,null,'#8b9393',.7);
    for(let i=0;i<=n/step*4;i++){
      const a=(137+i/(n/step*4)*266)*Math.PI/180, rr=r-12, long=i%4===0,len=long?8:4;
      ctx.save();ctx.translate(x,y);ctx.rotate(a);P(`M${rr} 0h-${len}`,null,unit==='r/min'&&i*step/4>=7?'#f15e4d':'#e2e8e5',long?1.3:.7);ctx.restore();
      if(long)T(i*step/4,x+Math.cos(a)*(r-28),y+Math.sin(a)*(r-28)+2.7,9,'#edf1ec');
    }
    T(unit,x,y+23,7,'#b5cbd5');
    ctx.save();ctx.translate(x,y);ctx.rotate((137+Math.max(0,Math.min(1,value/n))*266)*Math.PI/180);
    P(`M-14-2.4L${r-13}-1.35 ${r-9} 0 ${r-13} 1.35-14 2.4Z`,'#f15a49','#fd8b70',.55);ctx.restore();
    C(x,y,5,'#344651','#9eb2bb',.75);
  };
  dial(-111,-44,69,9,1,s.rpm/1000,'r/min');
  dial(104,-44,69,300,30,Math.abs(s.speedMps)*3.6,'km/h');
  const gear=s.gearMode==='G'?s.curGear:s.gearMode;
  R(-37,-61,68,84,4,'#351d22','#69747d',1.3);
  T(gear,-4,-28,25,'#facd97','center','700');T('TWIN CLUTCH',-4,-13,5.3,'#efb373');T('SST',-4,-4,7,'#f1b485');
  T(s.driveMode==='race'?'TARMAC':s.driveMode==='wet'?'SNOW':'GRAVEL',-4,12,6.6,'#f8ad72');
  hit('awc',-37,-61,68,85,'S-AWC mode');T('S-AWC',-3,37,7,'#b1bfc2');
  function vent(x,y,ww,hh){
    P(`M${x+5} ${y}h${ww-10}l5 6v${hh-12}l-5 6h-${ww-10}l-5-6v-${hh-12}Z`,'#0c1621',metal,1.8);
    for(let i=1;i<5;i++)P(`M${x+6} ${y+i*hh/5}h${ww-12}`,null,'#50616d',1.1);
    R(x+ww*.5-7,y+hh*.48,14,6,2,metal,'#263944',.7);
  }
  vent(-705,-39,118,46);vent(259,-33,99,50);
  P('M-515-84Q-431-104-276-78L-254 175-295 273-517 261-547 172Z',leather,'#69818f',1.4);
  P('M-505-69L-291-67-278 166-304 246-506 238-533 164Z',carbon,'#4d6275',1);
  vent(-504,-55,95,34);vent(-390,-54,94,34);
  R(-405,-25,24,17,3,'#3c222b','#9b777d',.75);T('△',-393,-12,11,'#e2786a');
  R(-507,0,221,111,5,'#060c12',metal,1.9);
  R(-481,9,168,86,3,G(-480,11,-314,95,['#324c62','#0a1a27','#1c2e40']),'#465c6a',.8);
  const screen=s.evoPanel||0,boost=(s.boostBar||0).toFixed(2);
  T(['S-AWC DATA','AUDIO','BOOST'][screen],-396,27,8,'#c5dfde','center','700');
  if(screen===0){P('M-423 48h53m-53 25h53m-27-33v40',null,'#9cb4bb',1.4);for(const x of[-426,-369])for(const y of[44,69])R(x-5,y,11,12,2,s.tractionControl?'#d89a53':'#77838a');T(gear,-397,65,12,'#a9c8d2');}
  else if(screen===1)T(s.audioCabin?'AUDIO ON':'STANDBY',-397,63,13,'#a9c8d2');
  else {T(boost,-397,59,23,'#e8e4cd');T('bar',-397,77,8,'#8ab2c4');}
  hit('awcPage',-481,9,168,86,'Display data page');
  for(let i=0;i<4;i++){T(['MENU','MAP','AUDIO','DISP'][i],-493,24+i*17,4.6);hit(['awcPage','map','radio','awcPage'][i],-505,14+i*17,23,15,['Menu','GPS','Audio','Display'][i]);}
  C(-299,81,9,metal,'#2e4a59',.8);C(-299,81,6,'#1b2b37');hit('radio',-309,71,20,20,'Volume');
  for(const [i,key,caption] of [[0,'cool','TEMP'],[1,'heat','MODE'],[2,'cool','FAN']]){
    const x=-474+i*76;C(x,152,28,metal,'#101a24',1.9);C(x,152,23,'#162631','#b3c0c5',.75);
    for(let j=0;j<24;j++){const a=j*Math.PI/12;C(x+Math.cos(a)*25,152+Math.sin(a)*25,.55,'#52626e');}
    P(`M${x-4} 137h8`,null,s[key]?'#f5b76c':'#91a3af',2);T(caption,x,157,7,'#e5e7df');hit(key,x-28,123,56,57,caption);
  }
  P('M-514 203L-286 199-254 570H-556Z',carbon,'#687d89',1.1);
  P('M-477 226L-329 219-307 363-498 365Z',metal,'#344c5e',1.2);
  P('M-438 249h51v28h-10v27h13v34h-60v-25h14v-28h-8Z','#07141f','#748e9d',1.4);
  for(const [i,label]of['R','N','D'].entries()){T(label,-463,270+i*25,8,gear===label||label==='D'&&s.gearMode==='G'?'#ffb974':'#304654');hit(['reverse','neutral','drive'][i],-477,252+i*25,31,24,'Select '+label);}
  P('M-415 300l-12-69Q-426 207-405 210L-388 226-398 298Z',leather,'#a3b1b9',1.5);
  P('M-427 224Q-437 209-421 197L-393 196Q-383 201-385 218L-394 231Z',carbon,metal,1.6);T('SST',-408,216,8,'#e3e4dd');
  R(-480,377,87,28,4,'#222e3b','#657989',.8);T('S-AWC',-437,395,9);hit('awc',-482,373,91,36,'S-AWC selector');
  R(-385,384,57,76,19,'#0d1721','#526b79',1.2);C(-357,412,19,'#09141e','#75858d',.7);C(-354,447,15,'#09141e','#657580',.7);
  P('M-574 323Q-550 310-544 327L-510 486-529 497-570 392Z',leather,'#70818b',1);stitch('M-563 331l40 151');
  ctx.save();ctx.translate(0,wheelY);ctx.rotate(angle);
  for(const side of[-1,1]){ctx.save();ctx.scale(side,1);P('M103-81q20-12 25 1l6 117-17 12-9-11Z',metal,'#a6b8bd',1.1);T(side>0?'+':'−',119,-63,11,'#1b3043');ctx.restore();}
  hit('up',104,-83,32,128,'Shift up',true);hit('down',-135,-83,32,128,'Shift down',true);
  const rim='M0-140C82-141 144-82 145-4C147 75 92 143 0 143C-91 141-147 75-145-4C-143-83-81-141 0-140Z';
  P(rim,null,'#050c12',28);P(rim,null,leather,23);stitch(rim);P('M0-152v23',null,'#e68242',7);
  P('M-130-34L-35-22H44L131-34 128 18 55 24 24 114H-25L-57 24-130 18Z',metal,'#233743',1.7);
  P('M-121-25l74 9-8 30-63-7ZM122-25l-74 9 8 30 63-7Z','#23333e','#5b7280',1);
  for(const[x,k,t]of[[-108,'radio','VOL'],[-77,'awcPage','INFO'],[78,'map','MAP'],[107,'lights','LIGHT']]){R(x-13,-12,26,14,3,'#111d28','#657d8d',.6);T(t,x,-3,5);hit(k,x-14,-13,28,17,t,true);}
  P('M-47-47Q-2-64 47-47L62-9Q51 56 0 67Q-51 56-62-9Z',leather,'#7c8b91',1.2);
  stitch('M-42-42Q0-55 42-42L55-7Q47 48 0 59Q-47 48-55-7Z');
  P('M0-10l6 10-6 10-6-10Zm0 20 11-1 5 8-11 1Zm0 0-11-1-5 8 11 1Z','#e7e7df','#6c7f8a',.4);
  T('SRS',0,42,6,'#7b8d98');hit('horn',-43,-42,86,89,'Horn',true);
  ctx.restore();
  R(181,59,37,29,6,'#232e38',metal,1.1);T('START',199,71,5.6);T('STOP',199,81,5.6);hit('power',178,56,43,35,'Ignition');
  if(overview){
    for(const x of[-770,27]){
      P(`M${x-79} 333Q${x-135} 285 ${x-95} 253Q${x} 222 ${x+95} 253Q${x+135} 285 ${x+79} 333L${x+124} 549Q${x} 593 ${x-124} 549Z`,leather,'#596f7c',1.7);
      P(`M${x-57} 283Q${x} 262 ${x+57} 283L${x+66} 492Q${x} 532 ${x-66} 492Z`,'#334751','#718691',1);
      for(let i=0;i<9;i++)P(`M${x-58} ${305+i*20}q58 16 116 0`,null,'#182731',1.5);
      stitch(`M${x-72} 277Q${x} 246 ${x+72} 277L${x+88} 532`);
      T('RECARO',x,281,12,'#eceae4','center','700');
      P(`M${x-99} 519Q${x} 493 ${x+99} 519l12 37q-111 29-222 0Z`,leather,'#667988',1);
    }
  }
  ctx.restore();
  app.evoReviewLayout={ox,oy,scale,angle,wheelY,hot,topY:oy-151*scale,overview};
}
