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
 if(overview){
   R(-485,-40,1550,730,0,'#0b0e13');
   P('M-488-22L-279-233H881L1110-22H950L805-198H-218L-365-18Z',carbon,'#535962',4);
   R(226,-205,170,39,10,dark,'#404952',2);R(232,-201,158,29,8,G(0,-201,0,-172,['#7d949e','#e4dad0','#585e5c']));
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
