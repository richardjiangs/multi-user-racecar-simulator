// Shared drawing primitives only. Each car has its own authored geometry.
function reviewPaint(ctx,app,key){
 const P=(d,f,s,lw=1)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p);}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw;ctx.stroke(p);}};
 const C=(x,y,r,f,s,lw=1)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(f){ctx.fillStyle=f;ctx.fill();}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw;ctx.stroke();}};
 const R=(x,y,w,h,r,f,s,lw=1)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(f){ctx.fillStyle=f;ctx.fill();}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw;ctx.stroke();}};
 const T=(v,x,y,n=9,c='#d8e3e4',align='center',weight='400')=>{ctx.font=`${weight} ${n}px Arial`;ctx.textAlign=align;ctx.fillStyle=c;ctx.fillText(String(v),x,y);};
 const G=(x1,y1,x2,y2,cs)=>{const g=ctx.createLinearGradient(x1,y1,x2,y2);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g;};
 const bolt=(x,y,r=2.4)=>{C(x,y,r,'#95a0a1','#18242b',.5);P(`M${x-r*.5} ${y}h${r}`,null,'#29363e',.75);};
 const weave=()=>{const k=key+'Carbon';if(!app[k]){const a=document.createElement('canvas');a.width=a.height=8;const q=a.getContext('2d');q.fillStyle='#141b20';q.fillRect(0,0,8,8);for(let i=-8;i<16;i+=4){q.strokeStyle='#2a343b';q.lineWidth=2;q.beginPath();q.moveTo(i,0);q.lineTo(i+8,8);q.stroke();q.strokeStyle='#344047';q.lineWidth=.35;q.stroke();}app[k]=ctx.createPattern(a,'repeat');}return app[k];};
 return{P,C,R,T,G,bolt,carbon:weave()};
}
