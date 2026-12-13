export function integrate(src,key){
 function replace(start,end,code){
   const a=src.indexOf(start),b=src.indexOf(end,a);
   if(a<0||b<0)throw Error(key+': '+start);
   src=src.slice(0,a)+code+src.slice(b)
 }
 replace('    /* Driving keeps the horizon','  </style>','');
 replace('  // HAND-DRAWN TRACK SPECIAL','function drawHeadlights(',`  function drawCabinFrame(w,h,pal){
    ctx.save();
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(.027*w,0);ctx.lineTo(.081*w,.73*h);
    ctx.lineTo(.92*w,.73*h);ctx.lineTo(.973*w,0);ctx.lineTo(w,0);ctx.lineTo(w,h);ctx.lineTo(0,h);
    ctx.fillStyle='#15191d';ctx.fill();ctx.restore();
    app.draw${key}Review?.(ctx,w,h);
    app.drawEngineWaveform?.();
  }
  `);
 replace('  function injectExterior(){','    function weave()',`  function injectArt(){
    app.el.engineCover=document.getElementById("engineCover")||document.createElement("div");
    app.state.engineCoverOpen=false;
    app.cockpitArtReady=()=>!!app.reviewArtwork;
  }
`);
 if(key==='mcxtrema')src=src.replace('if (!any) return;', 'if (!any && !state.rearCamera) return;').replace('const mw = unit * p.fw','const mw = unit * (state.rearCamera?.29:p.fw)');
 return src.replace(/"fy":0\.(128|175),"fw":/, '"fy":0.195,"fw":').replace(/document\.getElementById\("coverBtn"\)\.textContent=state\.engineCoverOpen\?[^;]+;/,'')
}
