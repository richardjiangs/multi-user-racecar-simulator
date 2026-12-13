import {convertEvo} from './919-evo.mjs';
export function integrate(src,key){
 const ferrari=key==='ferrari499p';
 function section(a,b,patch){
   const i=src.indexOf(a),j=src.indexOf(b,i);
   if(i<0||j<i)throw Error('Cannot locate '+a);
   src=src.slice(0,i)+patch+src.slice(j);
 }
 section('  function drawCabinFrame(','function drawHeadlights(',`  function drawCabinFrame(w,h,pal){
    ctx.save();
    const left=${ferrari?'.085':'.058'},right=${ferrari?'.955':'.945'};
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(.152*w,0);ctx.quadraticCurveTo(.068*w,.12*h,left*w,.73*h);ctx.lineTo(w*right,h*.73);ctx.quadraticCurveTo(.94*w,h*.08,w*.83,0);ctx.lineTo(w,0);ctx.lineTo(w,h);ctx.lineTo(0,h);
    ctx.fillStyle='#111519';ctx.fill();ctx.strokeStyle='#333a40';ctx.lineWidth=5;ctx.stroke();
    ctx.lineWidth=2;ctx.strokeStyle='${ferrari?'#f2ce3b':'#8b929b'}';ctx.stroke();
    ${ferrari?`if(state.wiper){ctx.translate(.53*w,.03*h);ctx.rotate(.09+.91*Math.sin(state.time*4));ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-.02*h,.26*h);ctx.lineTo(0,.43*h);ctx.moveTo(0,.21*h);ctx.lineTo(0,.59*h);ctx.strokeStyle='#131415';ctx.lineWidth=h*.008;ctx.stroke();}`:''}
    ctx.restore();
    app.draw${key}Review?.(ctx,w,h);
  }
  `);
 section('  function '+(ferrari?'ferrari':'porsche')+'Wheel(','  function weave()',`  function injectArt(){
    app.el.engineCover=document.createElement("div");
    app.el.turboL=app.el.turboR=null;
    app.state.engineCoverOpen=false;
    app.cockpitArtReady=()=>!!app.reviewArtwork;
  }
`);
 src=src.replace('if (!any) return;', 'if (state.cameraOff) return;').replace('"fy":0.175','"fy":0.195').replace('Passenger Door','Service Door');
 if(!ferrari)src=convertEvo(src);
 return src;
}
