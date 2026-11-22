import {createRequire} from 'node:module';import fs from 'node:fs';import assert from 'node:assert/strict';import {silenceOutput} from '../thrustssc/mute.mjs';
const {chromium}=createRequire('/Users/daisy/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/package.json')('playwright');const b=await chromium.launch({headless:true,args:['--mute-audio']});
try{const c=await b.newContext();await c.addInitScript(silenceOutput);const p=await c.newPage();p.on('pageerror',e=>console.log('ERROR',e.message));await p.goto('http://127.0.0.1:8000/');await p.waitForFunction(()=>window.__mucs);await p.selectOption('#trackVersion','2');await p.evaluate(()=>__mucs.openPractice('porsche918'));await p.waitForFunction(()=>__mucs.getSimApp()?.reviewArtwork&&__mucs.getSimApp().trackMeshReady(),null,{timeout:120000});
const results=await p.evaluate(()=>{
 const a=__mucs.getSimApp(),s=a.state,results=[];
 for(const side of[-1,1])for(const real of[false,true]){
 a.resetCar();a.selectCircuit('Silverstone Circuit');a.resetContacts();s.realMode=real;s.ignition=true;s.harness=true;s.gearMode='G';s.curGear=1;s.raceGrid=false;s.keys={};s.padThrottle=0;s.padBrake=0;s.touchActive=false;s.trackpadSteering=false;s.assist=false;
 const w=a.fenceSegments().filter(w=>{const n=a.roadNearest({x:(w.a.x+w.b.x)/2,z:(w.a.z+w.b.z)/2,y:w.a.y});return n.d>80&&n.d<400&&Math.sign(n.n)===side;})[0];
 const mid={x:(w.a.x+w.b.x)/2,z:(w.a.z+w.b.z)/2,y:(w.a.y+w.b.y)/2},near=a.roadNearest(mid);s.distanceM=near.d;s.laneOffset=near.n-side*3.6;s.headingRel=side*Math.PI*.43;s.speedMps=3;s.time=50;
 // Drive into the real collision wall before enabling recovery.
 for(let i=0;i<90;i++){s.time+=1/120;a.updatePhysics(1/120);}s.assist=true;s.padThrottle=1;
 const history=[];let last='',hadReverse=false,done=false;
 for(let i=0;i<2400;i++){s.time+=1/120;a.updatePhysics(1/120);const r=a.assistRecovery,phase=r?.phase;
 if(phase!==last){history.push({t:i/120,phase,gear:s.gearMode,speed:s.speedMps,n:s.laneOffset,heading:s.headingRel,travel:r?.travel});last=phase;}
 if(s.gearMode==='R')hadReverse=true;if(hadReverse&&phase==='idle'&&s.gearMode==='G'){done=true;break;}}
 results.push({side,real,hadReverse,done,history,events:a.contactInfo().events.slice(-2),damage:s.damage||0});
 }
 return results;
});fs.writeFileSync('/tmp/assist-recovery-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));for(const r of results){assert(r.hadReverse,'must reverse');assert(r.done,'must recover forward');}console.log('PASS physical wall recovery both sides, both modes');
for(const route of ['Silverstone Circuit','Circuit de Monaco','Suzuka Circuit']){
 await p.evaluate(n=>__mucs.getSimApp().selectCircuit(n),route);await p.waitForFunction(()=>__mucs.getSimApp().trackMeshReady(),null,{timeout:120000});
 const pit=await p.evaluate(()=>{const a=__mucs.getSimApp(),s=a.state,pm=a.pitModel();a.resetContacts();Object.assign(s,{assist:true,testDriver:false,adaptiveCruise:false,ignition:true,harness:true,gearMode:'G',curGear:2,throttle:0,brake:0,keys:{},padThrottle:0,padBrake:0,laneOffset:0,headingRel:0,inPitLane:false,pitArmed:true,realMode:false,speedMps:0});
 for(let i=0;i<120;i++){s.time+=1/120;a.updatePhysics(1/120);}const idleThrottle=s.throttle;
 s.distanceM=pm.entry-120;let entered=false;
 for(let i=0;i<3600;i++){s.speedMps=10;s.time+=1/120;a.updatePhysics(1/120);if(s.inPitLane){entered=true;break;}}
 return {route:s.route.name,idleThrottle,entered,progress:s.distanceM-(pm.entry-120),offset:s.laneOffset};});
 console.log('PIT',pit);assert.equal(pit.idleThrottle,0,'Normal assist must not apply throttle');assert.equal(pit.entered,false,'Assist must stay on circuit even with stale pit request');assert(pit.progress>150);
}

}finally{await b.close()}
