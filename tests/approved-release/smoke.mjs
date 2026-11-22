import {createRequire} from 'node:module';import assert from 'node:assert/strict';import {silenceOutput} from '../thrustssc/mute.mjs';
const {chromium,webkit}=createRequire('/Users/daisy/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/package.json')('playwright');
for(const [engine,type]of Object.entries({chromium,webkit})){
 const b=await type.launch({headless:true,...(engine==='chromium'?{args:['--mute-audio']}:{})});try{
 const c=await b.newContext({viewport:{width:1440,height:900}});await c.addInitScript(silenceOutput);const p=await c.newPage(),errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()));
 p.setDefaultTimeout(10000);const started=Date.now();await p.goto('http://127.0.0.1:8000/');await p.waitForFunction(()=>window.__mucs);await p.waitForTimeout(6500);
 assert(!requests.some(u=>u.includes('simulator')||u.includes('Simulator')),'Idle garage must not prefetch cars');
 const order=await p.locator('[data-car-card]').evaluateAll(es=>es.map(e=>e.dataset.carCard));assert.deepEqual(order.slice(order.indexOf('roadster2'),order.indexOf('roadster2')+4),['roadster2','lfa','xj220','thrustssc']);
 await p.locator('#trackVersion').selectOption('2');await p.evaluate(()=>__mucs.openPractice('porsche918'));
 await p.waitForFunction(()=>__mucs.getSimApp()?.reviewArtwork&&__mucs.getSimApp().trackMeshReady(),null,{timeout:120000,polling:100});console.log(engine,'918 ready',Date.now()-started);
 const f=p.frameLocator('#simFrame');await f.locator('#startBtn').click();await f.locator('[data-view=engine]').click();await f.locator('#coverBtn').waitFor({state:'visible'});
 await f.locator('#coverBtn').click();await p.waitForFunction(()=>__mucs.getSimApp().state.engineCoverOpen,null,{polling:50,timeout:10000});
 assert.equal(await f.locator('#p9eEngineDeck').getAttribute('opacity'),'0');await f.locator('#coverBtn').click();await p.waitForFunction(()=>!__mucs.getSimApp().state.engineCoverOpen,null,{polling:50});
 console.log(engine,'918 engine cover physical clicks pass');
 if(engine==='chromium'){
  await p.evaluate(()=>__mucs.backToGarage());await p.locator('[data-online=xj220]').click();await p.waitForFunction(()=>__mucs.getSimApp()?.updatePhysics,null,{timeout:60000});assert.match(await p.locator('#raceCarLabel').textContent(),/Jaguar XJ220/);console.log('XJ220 Online lobby opens');
 }
 assert.deepEqual(errors,[]);console.log(engine,'PASS',requests.filter(u=>/pack-online/.test(u)));
 }finally{await b.close()}
}
