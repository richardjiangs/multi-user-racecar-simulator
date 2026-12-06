import {createRequire} from 'node:module';import assert from 'node:assert/strict';import fs from 'node:fs';
import {silenceOutput} from '../thrustssc/mute.mjs';
const{chromium,webkit}=createRequire('/Users/daisy/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/package.json')('playwright');
const keys=['taycan','evija','nevera','z4','aston'];
for(const[engine,type]of Object.entries({chromium,webkit})){
 const b=await type.launch({headless:true,...(engine==='chromium'?{args:['--mute-audio']}:{})});try{
 const c=await b.newContext({viewport:{width:1440,height:900}});await c.addInitScript(silenceOutput);const p=await c.newPage(),errors=[];p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.SITE||'http://127.0.0.1:8000/');
 const order=await p.locator('[data-car-card]').evaluateAll(es=>es.map(e=>e.dataset.carCard));assert.equal(new Set(order).size,order.length);assert.deepEqual(order.slice(order.indexOf('roadster2'),order.indexOf('roadster2')+5),['roadster2','lfa','xj220','thrustssc','z4']);assert.equal(order.includes('luce'),false);
 for(const key of keys){await p.selectOption('#trackVersion','2');await p.evaluate(k=>__mucs.openPractice(k),key);await p.waitForFunction(k=>{const a=__mucs.getSimApp();return a?.updateUi&&(k==='z4'?a.personalCar:a.reviewArtwork)&&(!a.trackMeshReady||a.trackMeshReady())},key,{timeout:180000});const f=p.frameLocator('#simFrame');await f.locator('#startBtn').click();await p.waitForTimeout(200);const d=await p.evaluate(()=>{const a=__mucs.getSimApp();return{assist:a.state.assist,route:a.state.route.name,art:a.reviewArtwork||{key:a.personalCar?.key}}});assert.equal(d.assist,false);assert.equal(d.route,'Silverstone Circuit');console.log(engine,key,d.art);
 for(const v of['drive','exterior','cockpit','engine']){await f.locator('[data-view='+v+']').click();if(engine==='chromium')await p.screenshot({path:'/tmp/release-'+key+'-'+v+'.png'});}
 if(key==='aston'){await f.locator('[data-view=cockpit]').click();await f.locator('#cabinArt').getByRole('button',{name:'Road / AMR Pro · Y',exact:true}).click();await p.waitForFunction(()=>__mucs.getSimApp().valkCabinLayout?.variant==='amr');await f.locator('[data-view=drive]').click();await p.waitForFunction(()=>__mucs.getSimApp().valkDriveLayout?.variant==='amr');await f.locator('body').press('y');await p.waitForFunction(()=>__mucs.getSimApp().valkDriveLayout?.variant==='road');}
 else{await f.locator('[data-view=cockpit]').click();const before=await p.evaluate(()=>__mucs.getSimApp().state.driveMode);if(key!=='z4'){await f.getByRole('button',{name:'Drive mode',exact:true}).click();assert.notEqual(await p.evaluate(()=>__mucs.getSimApp().state.driveMode),before);}await f.locator('[data-view=engine]').click();await f.locator('#coverBtn').click();}
 await p.evaluate(()=>__mucs.backToGarage());}
 assert.deepEqual(errors,[]);console.log('PASS',engine,'new release, all views and distinct Valkyrie modes');
 }finally{await b.close()}
}
