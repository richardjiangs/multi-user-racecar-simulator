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
 if(overview&&id!=='solusgt'){
   R(-485,-40,1550,730,0,'#0b0e13');
   ctx.save();if(id==='rx7')ctx.translate(-648,0);
   P('M-488-22L-279-233H881L1110-22H950L805-198H-218L-365-18Z',carbon,'#535962',4);
   R(226,-205,170,39,10,dark,'#404952',2);R(232,-201,158,29,8,G(0,-201,0,-172,['#7d949e','#e4dad0','#585e5c']));
   ctx.restore();
 }
 return {...ink,key,vent,grip,pedal,metal,dark,speed,gear};
}

// Both race cars have fixed moulded seats. Use the existing pedal, hybrid
// and brake migration handlers so all input methods operate on the same state.
function racingInputs(a){
 const s=a.state,actions={};
 for(const id of ['radio','flash','tc','sail','boost','drink','wipe','pit','fcy','ok','display','bias','recup','box','strat','bias-up','bias-down','mi-up','mi-down'])
   actions[id]=()=>a.prototypeControl(id);
 return {...actions,energy:a.toggleHybridAttack,mode:a.cycleMode,page:actions['mi-up'],
   pedalForward:()=>a.adjustSeat(5),pedalBack:()=>a.adjustSeat(-5),
   cam:()=>{s.cameraOff=!s.cameraOff;a.showToast(s.cameraOff?'Rear camera off':'Rear camera on')},
   lamps:()=>a.setToggle('ambient'),fans:()=>a.setToggle('coolingFans'),shift:()=>a.setToggle('shifterLight'),
   heat:()=>a.setToggle('heat'),lag:()=>a.setToggle('antiLag'),launch:a.armLaunch,
   ack:()=>{s.boostHeld=false;s.sail=false;s.fcy=false;s.pitLimiter=false;a.showToast('Limiters, sail and boost cleared.')},
   marker:()=>{s.driverMarker=s.lap.curMs;s.markUntil=s.time+4;a.showToast('Lap marker  '+a.fmtLap(s.driverMarker))}};
}
function trackHardware(ctx,q){
 const {C,T,P,G,R,metal,dark,hit}=q;
 function button(id,x,y,r,col,caption,on,rot=true,above=false){
   C(x,y,r+2,'#090a0e','#454750',.8);
   C(x,y,r,col,'#f7f7ff85',.9);C(x,y,r-2.4,G(x,y-r,x,y+r,on?[col,'#131b1e']:['#49525b','#07090d']),'#020508',1);
   if(above)T(caption,x,y-r-4,8.1,col,'center','bold');
   else T(caption,x,y+2.9,Math.min(9,r*3.3/caption.length),on?'white':col,'center','bold');
   hit(id,x-r-2,y-r-2,2*r+4,2*r+4,caption,rot);
 }
 function dial(id,x,y,r,col,title,n,max,filled=false){
   C(x,y,r+3,dark,'#11141b',2);C(x,y,r,col,metal,.6);C(x,y,r-3,filled?col:dark,'#151822');
   for(let j=0;j<max;j++){let a=(j/max)*Math.PI*2;
    C(x+(r+1.8)*Math.sin(a),y-(r+1.8)*Math.cos(a),.88,'#c5c6c3')}
   ctx.save();ctx.translate(x,y);ctx.rotate(n/max*2*Math.PI);
   R(-r*.31,-r+1,r*.62,1.9*r,4,G(-r*.3,0,r*.3,0,filled?[col,'#ffffff77',col]:['#0b0c0d','#555652','#13151a']),'#08090a',1);
   R(-1.3,-r+1,2.6,6,1,filled?'#08090c':col);
   ctx.restore();
   T(title,x,y-r-5,8.1,filled?'#f1f4ec':col,'center','bold');hit(id,x-r-2,y-r-2,2*r+4,2*r+4,title,true);
 }
 function leds(x,y,n,step,r,s,limit){
   for(let j=0;j<n;j++){
    const col=j<n*.5?'#55fa6c':j<n*.78?'#ff3631':'#79baff';
    C(x+j*step,y,r+1,'#161822',metal,.6);
    C(x+j*step,y,r-.6,s.shifterLight&&s.rpm/limit>.56+j*.42/n?col:'#20262b');
    C(x+j*step-1,y-1,1,'#ffffff59')
   }
 }
 return {button,dial,leds};
}
