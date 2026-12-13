  // Wheel telemetry grid. Each readout comes from a live simulator channel.
  const page=s.displayPage||0,lap=s.lap,showMark=s.markUntil>s.time;
  const clock=app.fmtLap(showMark?s.driverMarker:lap.curMs||0);
  const mode=['STINT','ATTACK','CHARGE'][s.energyMode],pct=v=>Math.round(v*100);
  const bg='#101017',mint='#56eb7e',ice='#7cecff';
  R(-83,-114,166,103,2,metal,'#010104',2.7);
  R(-81,-112,162,99,1,bg,'#414046',1);
  const cell=(x,y,w,h,t,n,col=white)=>{R(x,y,w,h,.5,'#1b1923','#585760',.57);T(t,x+w/2,y+h*.51+n*.34,n,col,'center','bold')};
  cell(-79,-111,49,13,clock,9);
  cell(-30,-111,49,13,s.fcy?'FCY 80':s.pitLimiter?'PIT':s.drinkUntil>s.time?'DRINK':mode,9,s.pitLimiter?yellow:mint);
  cell(19,-111,30,13,'TC '+s.tcLevel,8.8);
  cell(49,-111,30,13,Math.round(s.hybridEnergy)+'%',9);
  let hi=page===0?[speed,Math.round(s.rpm)]:page===1?[Math.round(s.mguPowerKw),Math.round(s.regenPowerKw)]:[Math.round(s.oilTempC)+'°',Math.round(s.waterTempC)+'°'];
  let labels=[['KM/H','RPM'],['MGU kW','REGEN'],['OIL','WATER']][page];
  cell(-22,-98,44,63,gear,35);
  T(s.boostHeld||s.keys.KeyV?'BOOST':s.driveMode.toUpperCase(),0,-89,8,white,'center','bold');
  T('BB '+s.brakeMigration+'%',0,-39,8,ice);
  for(let j=0;j<2;j++){
   let x=j?22:-79;
   cell(x,-98,57,12,labels[j],8.4,'#d5d5d9');
   cell(x,-86,57,23,hi[j],16);
   let lower=[['OIL',Math.round(s.oilTempC)+'°','H₂O',Math.round(s.waterTempC)+'°'],['BRK',Math.round(s.brakeTempC)+'°','EGT',Math.round(s.egtC)+'°']];
   if(page===1)lower=[['ERS',Math.round(s.hybridEnergy)+'%','MAP',s.energyMode+1],['V4',Math.round(s.rpm),'BAR',s.boostBar.toFixed(2)]];
   if(page===2)lower[0]=['WEAR',pct(s.tyreWear||0)+'%','LAT',(s.lateralG||0).toFixed(2)];
   for(let z=0;z<2;z++){
     cell(x+z*28.5,-63,28.5,12,lower[j][z*2],7.8,j?ice:'#ff8a7c');
     cell(x+z*28.5,-51,28.5,16,lower[j][z*2+1],9.3)
   }
   for(let i=0;i<5;i++){
     let dx=(j?1:-1)*88,dy=-105+7.7*i;
     C(dx,dy,3.5,bg,'#56545a',.7);
     let value=j?s.throttle:s.brake;
     C(dx,dy,2.6,value>(4-i)/5?(j?mint:'#ff4d2b'):'#45242a');
   }
  }
  [pct(s.brake),pct(s.throttle),Math.round(s.mguPowerKw)+' kW',s.boostBar.toFixed(2)+' bar'].forEach((v,i)=>cell(-79+i*39.5,-35,39.5,13,v,8.8,[red,mint,white,white][i]));
  R(-79,-22,158,6,0,'#393b43');
  R(-79,-22,158*s.hybridEnergy/100,6,0,G(-79,0,79,0,[red,yellow,mint,mint]));
  for(let j=1;j<10;j++)R(-79+j*15.8,-22,1,6,0,bg);
  P('M-81-112H81V-101L-81-49Z','#ddf4ff08');
  if(s.dimWheel)R(-80,-112,160,99,2,'#06091270');
  hit('page',-80,-111,160,98,'Display page',true);
  function pod(id,x,y,col,txt,on){
    C(x+1,y+2,15,'#000000cc');C(x,y,13,metal,'#131218',1.3);C(x,y,12,col);
    C(x,y,10.5,'#070609','#141418',1);
    C(x+1,y-1,9.2,G(x-7,y-9,x+5,y+9,on?[col,col,'#271923']:['#59585a','#18171b','#0f1010','#303031']),'#19151a');
    P('M'+(x-6)+' '+(y-6)+'q5-5 11-2',null,'#ffffff72',1.2);
    T(txt,x+(x>0?-6:6),y-14,8.5,col,'center','bold');
    hit(id,x-14,y-14,28,28,txt,true)
  }
