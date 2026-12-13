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
function seat(ctx,ink,x,y,shade,trim,style,s){
 const {P,R,T,G,C,hit,stitch,metal,carbon}=ink;
 ctx.save();ctx.translate(x,y);
 const bucket=style!=='road',flare=style==='RECARO'?156:130;
 const outer='M-120 330Q-'+flare+' 204 -114 145L-78 69Q-84 5-54 0H54Q84 5 78 69L114 145Q'+flare+' 204 120 330Q0 368-120 330Z';
 P(outer,G(-137,0,137,0,['#11151c',shade,'#202329',shade,'#10141a']),trim,2);
 P('M-76 295L-65 165-40 99Q0 83 40 99L65 165 76 295Q0 316-76 295Z',bucket?carbon:shade,'#17171b',2);
 for(const a of[-1,1]){
   stitch('M'+(a*89)+' 313l'+(-a*12)+'-159 '+(-a*27)+'-66',trim,2);
   if(bucket)R(a*34-20,51,40,17,6,'#04080d',metal,2);
   if(s.harness&&x<100&&bucket)P('M'+(a*33)+' 63l'+(-a*19)+' 192',null,trim,19);
 }
 if(style==='road')for(let j=0;j<7;j++)P('M-62 '+(163+j*18)+'q62 12 124 0',null,'#512620',2);
 if(style==='RECARO')T('RECARO',0,36,13,'white','center','700');
 if(s.harness&&x<100){P(bucket?'M-99 256h198':'M-93 70L87 281',null,bucket?trim:'#25262a',20);C(bucket?0:87,bucket?256:281,15,metal);}
 ctx.restore();if(x<100)hit('belt',x-90,y+94,180,210,'Harness');
}
// The same dial projection is used for gauge faces and moving needles.
function scaleDial(ctx,q,x,y,r,value,max,step,marks,opts={}){
 const {P,T,G,R,C,metal}=q,ink=opts.ink||'#eee',face=opts.face||'#111720',start=opts.start??132,span=opts.span??276;
 const pos=n=>(start+n/max*span)*Math.PI/180;
 C(x,y,r,'#050709');C(x,y,r*.966,metal);C(x,y,r*.915,face,'#121519',1.5);
 for(let j=0;j<=Math.round(max/step)*marks;j++){
  const n=j*step/marks,a=pos(n),col=n>=(opts.limit??Infinity)?'#ee372d':ink;
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  R(r*(j%marks?.805:.725),-r*.014,r*(j%marks?.065:.15),r*(j%marks?.019:.038),.3,col);ctx.restore();
  if(j%marks===0)T(opts.numbers?.[j/marks]??(+n.toFixed(1)),x+r*.58*Math.cos(a),y+r*.58*Math.sin(a)+r*.06,opts.font||r*.175,col,'center','600');
 }
 const a=pos(Math.min(max,Math.max(0,value)));
 ctx.save();ctx.translate(x,y);ctx.rotate(a);P('M'+(-r*.16)+' -2L'+r*.86+' 0 '+(-r*.16)+' 2Z',opts.needle||'#ff4825');ctx.restore();
 C(x,y,r*.095,metal,'#282931',1);
 if(opts.tag)T(opts.tag,x,y+r*.46,Math.max(6,r*.122),ink);
}
function lathe(ctx,q,x,y,r,label,on,accent){
 const {P,C,T,metal,dark}=q;
 C(x,y,r+1,dark);C(x,y,r,metal);C(x,y,r-3,dark);
 for(let j=0;j<24;j++){const a=j*Math.PI/12;C(x+(r-1)*Math.sin(a),y+(r-1)*Math.cos(a),.78,'#4c4c4c')}
 T(label,x,y+3,Math.min(10,r*1.9/label.length),on?accent:'#e2e1df','center','bold');
 C(x,y-r*.56,1.7,on?accent:'#747477')
}
