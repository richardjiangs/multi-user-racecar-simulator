export function integrate(src,key){
 function replace(start,end,code){
   const a=src.indexOf(start),b=src.indexOf(end,a);
   if(a<0||b<0)throw Error(key+': '+start);
   src=src.slice(0,a)+code+src.slice(b)
 }
 if(key!=='tuatara')replace('    /* Driving keeps the horizon','</style>','');
 replace(key==='tuatara'?'  function drawCabinFrame(': '  // HAND-DRAWN TRACK SPECIAL','function drawHeadlights(',`  function drawCabinFrame(w,h,pal){
    ctx.save();
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(.027*w,0);ctx.lineTo(.081*w,.73*h);
    ctx.lineTo(.92*w,.73*h);ctx.lineTo(.973*w,0);ctx.lineTo(w,0);ctx.lineTo(w,h);ctx.lineTo(0,h);
    ctx.fillStyle='#15191d';ctx.fill();ctx.restore();
    app.draw${key}Review?.(ctx,w,h);
    app.drawEngineWaveform?.();
  }
  `);
 replace('  function injectExterior(','function weave()',`  function injectArt(){
    app.el.engineCover=document.getElementById("engineCover")||document.createElement("div");
    app.state.engineCoverOpen=false;
    app.cockpitArtReady=()=>!!app.reviewArtwork;
  }
`);
 if(key==='solusgt')src=src.replace('if (!any) return;', 'if (!state.rearCamera) return;').replace('drawRearView(w * p.fx', 'app.rearCrop=[(w*p.fx-mw/2)*app.canvas.width/w,(h*p.fy-mh/2)*app.canvas.height/h,mw*app.canvas.width/w,mh*app.canvas.height/h];drawRearView(w * p.fx').replace('const mw = unit * p.fw','const mw = unit * (state.rearCamera?.29:p.fw)');
 return src.replace(/"fy":0\.(128|175),"fw":/, '"fy":0.195,"fw":').replace(/document\.getElementById\("coverBtn"\)\.textContent=state\.engineCoverOpen\?[^;]+;/,'')
}
