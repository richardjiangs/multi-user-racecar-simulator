/* A short, contact-triggered exception to steering-only assist. No teleporting,
   damage reset or ordinary throttle automation. Brake/steering input cancels. */
(function(root){
 function assistRecoveryControls(app,dt,manualBrake,manualSteer){
  const s=app.state,C=app.clamp,route=app.trackModel?.();
  let r=app.assistRecovery;
  if(!r||r.route!==route)r=app.assistRecovery={route,phase:'idle',seen:0,wait:0,time:0};
  const stop=()=>({throttle:0,brake:1,steerTarget:0});
  const permitted=(s.assist||s.testDriver)&&route&&!s.inPitLane&&!s.retired&&s.ignition&&!app.anyDoorOpen?.()&&!s.airborne;
  if(!permitted||manualBrake>.05||Math.abs(manualSteer)>.25){r.phase='idle';r.wait=0;r.seen=app.contactInfo?.().events.at(-1)?.id||r.seen;return null;}
  if(r.phase==='idle'){
   const hits=app.contactInfo?.().events||[],hit=hits.findLast(e=>e.type==='fence'&&e.a==='Player');
   if(!hit||hit.id<=r.seen||s.time-hit.time>4||Math.abs(s.speedMps)>3){r.wait=0;return null;}
   // A glancing scrape at speed is not a request to reverse.
   if(Math.abs(s.headingRel)<.18&&Math.abs(s.laneOffset)<app.halfWidthAt(s.distanceM)-1){r.seen=hit.id;return null;}
   r.wait+=dt;if(r.wait<.35)return null;
   r.phase='stop';r.time=0;r.seen=hit.id;r.wait=0;
   app.showToast?.('Assist recovery: checking behind, then reversing clear. Brake or steer to take over.','Assist');
  }
  r.time+=dt;s.launchArmed=false;s.launchActive=false;
  if(r.time>14){r.phase='idle';r.seen=app.contactInfo?.().events.at(-1)?.id||r.seen;return stop();}
  if(r.phase==='stop'){
   if(Math.abs(s.speedMps)>.18)return stop();
   const candidates=[0,.5,-.5,1,-1].map(steer=>{
    const p=app.recoveryPath?.(-1,steer,6);if(!p)return null;
    return {...p,steer,score:p.distance-4*Math.abs(p.headingRel)-Math.abs(p.laneOffset)*.08};
   }).filter(p=>p&&p.distance>1.4).sort((a,b)=>b.score-a.score);
   if(!candidates.length)return stop();
   const best=candidates[0];r.steer=best.steer;r.remaining=Math.min(5.5,best.distance-.4);r.travel=0;
   app.setGear('R');if(s.gearMode!=='R')return stop();r.phase='reverse';
  }
  if(r.phase==='reverse'){
   const path=app.recoveryPath?.(-1,r.steer,Math.max(1,Math.abs(s.speedMps)*.7+1));
   r.travel+=Math.max(0,-s.speedMps)*dt;
   if(!path||path.distance<.65||r.travel>=r.remaining||(r.travel>2&&Math.abs(s.headingRel)<.22)){r.phase='brake';return stop();}
   return {throttle:C((2.4+s.speedMps)*.18,0,.38),brake:C((-s.speedMps-2.8)*.7,0,1),steerTarget:r.steer};
  }
  if(r.phase==='brake'){
   if(Math.abs(s.speedMps)>.18)return stop();
   app.setGear('G',1);r.phase='forward';r.travel=0;
  }
  if(r.phase==='forward'){
   const steer=app.driverSteer(),path=app.recoveryPath?.(1,steer,Math.max(1,s.speedMps*.7+1));
   if(!path||path.distance<.65){r.phase='stop';return stop();}
   r.travel+=Math.max(0,s.speedMps)*dt;
   if(r.travel>5&&Math.abs(s.headingRel)<.3){r.phase='idle';r.seen=app.contactInfo?.().events.at(-1)?.id||r.seen;return null;}
   return {throttle:C((4-s.speedMps)*.15,0,.42),brake:C((s.speedMps-4.5)*.5,0,1),steerTarget:steer};
  }
  return stop();
 }
 function prepare(html){
  if(html.includes('/* Assist wall recovery 2026-11 */'))return html;
  if(!html.includes('function updateInputs(dt) {')||!html.includes('const tRate = mode().throttleRate;'))return html;
  html=html.replace('function updateInputs(dt) {',assistRecoveryControls.toString()+'\n  function updateInputs(dt) {');
  const at=html.lastIndexOf('    if (state.launchActive) {',html.indexOf('const tRate = mode().throttleRate;'));
  if(at<0)throw Error('Recovery input boundary missing');
  return html.slice(0,at)+'    /* Assist wall recovery 2026-11 */\n    const recovery=assistRecoveryControls(app,dt,ownerBrake,steerInput);if(recovery){throttleTarget=recovery.throttle;brakeTarget=recovery.brake;steerTarget=recovery.steerTarget;}\n'+html.slice(at);
 }
 root.MUCSAssistRecovery={prepare,step:assistRecoveryControls};
})(typeof window==='undefined'?globalThis:window);
