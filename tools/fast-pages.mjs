// Optimize only hosted delivery. Offline files and individual simulators stay intact.
import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {recipeSource} from './offline/recipes.mjs';
import {encodeTables,decodeTables} from './offline/numeric-tables.mjs';

function garageAssets(index) {
 const loads=new Map(),pool={data:{},proof:{}},gps={routes:{}};
 let workerWorld;
 function packet(file){
  if(!loads.has(file))loads.set(file,(async()=>{
   const response=await fetch('assets/quick/'+file+'.bin');
   if(!response.ok)throw Error('Track download failed. Please try again.');
   const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
   const part=decodeTables(new Uint8Array(raw));
   Object.assign(pool.data,part.data);Object.assign(pool.proof,part.proof);
   Object.assign(gps.routes,part.maps);
   return part;
  })().catch(e=>{loads.delete(file);throw e}));
  return loads.get(file);
 }
 return async function open(key,version,needsGPS){
  const spec=index.cars[key];
  if(!spec||version!=='2')return {gps};
  const parts=await Promise.all([packet(index.engine),...spec.files.map(packet),...(needsGPS?spec.gps.map(packet):[])]);
  if(!workerWorld){
   pool.recipe=parts[0].recipe;pool.museum=parts[0].museum;
   workerWorld=installOfflineRecipes(pool);
  }
  const data=Object.assign({},...parts.map(p=>p.data));
  async function stage(name){
   if(!index.stages[name])throw Error('Missing stage');
   const part=await packet(index.stages[name]);return structuredClone(part.data[name]);
  }
  return {gps,world:{...workerWorld,data,stage}};
 };
}

// Use the simulator's own circuit initialization when a long stage is requested.
function prepareStages(html,world){
 if(!world?.stage||!html.includes('data-circuit="Stage '))return html;
 // A second copy of the loop can occur inside a serialized WebGL worker.
 // Patch the live simulator statement only.
 return html.replace(/^[ \t]*for\(const \[name,t\] of Object\.entries\(data\)\)\{const c=app\.CIRCUITS[^\n]+/m,line=>
  'app.initRoutes=routes=>{'+line.replace('Object.entries(data)','Object.entries(routes)')+'};app.initRoutes(data);')
 .replace('function selectCircuit(name) {',match=>match+
  "const request=app.stageRequest=(app.stageRequest||0)+1;"+
  "if(/^Stage [0-9]/.test(name)&&app.CIRCUITS[name]&&!app.trackData[name]){"+
  "app.showToast('Loading '+name+'…');trackBundle.stage(name).then(t=>{"+
  "if(request!==app.stageRequest)return;app.initRoutes({[name]:t});app.trackData[name]=t;app.selectCircuit(name);"+
  "}).catch(()=>{if(request===app.stageRequest)app.showToast('Stage unavailable. Select again to retry.');});return;}");
}
function watchPhotos(){
 const imgs=document.querySelectorAll('img[data-card-src]');
 function reveal(img){img.src=img.dataset.cardSrc;delete img.dataset.cardSrc;}
 if(!window.IntersectionObserver)return imgs.forEach(reveal);
 const observer=new IntersectionObserver(entries=>{
  for(const item of entries)if(item.isIntersecting){observer.unobserve(item.target);reveal(item.target);}
 },{rootMargin:'240px'});
 imgs.forEach(img=>observer.observe(img));
}
async function ensurePeer(){
 if(!window.Peer)await (window.peerLoader ||= (async()=>{
  for(const url of ['vendor/peerjs.min.js','https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.5/peerjs.min.js']){
   await new Promise(done=>{const el=document.createElement('script');el.onload=el.onerror=done;el.src=url;document.head.append(el)});
   if(window.Peer)return;
  }
  window.peerLoader=null;
 })());
}
export function fastPages(out){
 const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f));
 const {data}=JSON.parse(read('assets/tracks-2/pack.js').match(/^window.TRACK2_CATALOG=(.*);$/m)[1]);
 const proofs=json('tools/offline/recipe-proof.json').routes,corr=json('tools/offline/recipe-corrections.json').routes;
 const routes=json('assets/gps/context.json').routes,cars=json('tools/offline/exteriors.json');
 const dir=path.join(out,'assets/quick');fs.mkdirSync(dir,{recursive:true});
 const cache=new Map();
 function put(obj){
  const bytes=gzipSync(encodeTables(obj),{level:9}),key=createHash('sha256').update(bytes).digest('hex').slice(0,20);
  fs.writeFileSync(path.join(dir,key+'.bin'),bytes);return key;
 }
 const index={cars:{},stages:{},engine:put({recipe:read('tools/offline/venue-recipe.js'),museum:json('tools/tracks2/museum-cars.json')})};
 function group(names,maps=false){
  const key=JSON.stringify([maps,names]);
  if(!cache.has(key)){
   const pick=fn=>Object.fromEntries(names.map(n=>[n,fn(n)]));
   cache.set(key,put(maps?{maps:pick(n=>routes[n])}:{data:pick(n=>data[n]),proof:pick(n=>({...proofs[n],...corr[n]}))}));
  }
  return cache.get(key);
 }
 const common=new Set(['Silverstone Circuit','Circuit de Monaco','Suzuka Circuit','Nürburgring 24h','Nürburgring GP','Nordschleife','Nardò Ring']);
 for(const n in data)if(/^Stage \d/.test(n))index.stages[n]=group([n]);
 for(const [key,file] of Object.entries(json('tools/tracks2/manifest.json'))){
  const html=read(file),names=new Set([...cars[key].routes,...Array.from(html.matchAll(/data-(?:circuit|nords)="([^"]+)"/g),m=>m[1])]);
  if(names.has('Nürburgring 24h'))for(const n of common)names.add(n);
  const selected=Array.from(names).filter(n=>!index.stages[n]).sort();
  function chunks(maps){
   const valid=selected.filter(n=>Object.hasOwn(maps?routes:data,n));
   return [valid.filter(n=>common.has(n)),valid.filter(n=>!common.has(n))].filter(a=>a.length).map(a=>group(a,maps));
  }
  index.cars[key]={files:chunks(false),gps:chunks(true)};
  if(html.includes('data-circuit="Stage ')){
   const prepared=prepareStages(html,{stage:true});
   if(!/^[ \t]*app\.initRoutes=routes=>/m.test(prepared))throw Error('Unsupported rally selector '+file);
   const recipe=html.match(/^[ \t]*const survey=.*$/m)?.[0];
   if(recipe&&!prepared.includes(recipe))throw Error('Stage loading changed the circuit archive in '+file);
  }
 }
 const home=path.join(out,'index.html');
 let i=0,html=read(home).replace(/<img [^>]*loading="lazy"[^>]*>/g,tag=>{
  const src=tag.match(/ src="([^"]+)"/)?.[1];if(!src)return tag;
  const card='assets/previews/'+path.basename(src)+'.webp';
  if(src.startsWith('assets/cars/')&&fs.existsSync(path.join(out,card))&&fs.statSync(path.join(out,card)).size<fs.statSync(path.join(out,src)).size)tag=tag.replace(src,card);
  tag=tag.replace('loading="lazy"','decoding="async"');
  return ++i<=3?tag:tag.replace(' src=',' data-card-src=');
 });
 const runtime=read('tools/offline/recipe-runtime.js').replace(/const inputs=Object\.fromEntries.*;/,'const inputs={};')
  .replace('JSON.parse(inputs[name])','JSON.parse(inputs[name]??=JSON.stringify(bundle.data[name]))');
 const helpers=[decodeTables,runtime,garageAssets,prepareStages,watchPhotos,ensurePeer,'watchPhotos();const quickGarage=garageAssets('+JSON.stringify(index)+');'].join('\n');
 html=html.replace(/<script src="vendor\/peerjs.min.js"><\/script>\s*<script>[\s\S]*?<\/script>/,()=>'<script>'+helpers+'</script>')
 .replace('function makePeerDriver(roomCodeStr, asHost) {','async function makePeerDriver(roomCodeStr, asHost) { await ensurePeer();')
 .replace('      startDirectory();','      setTimeout(startDirectory,350);')
 .replace(/        const navigation=window\.MUCSNavigation\.eligible\(car.key\)[\s\S]*?if\(id!==simLoadId\)return;/,()=>[
  '        try {',
  '          const [base,assets]=await Promise.all([source,quickGarage(car.key,version,window.MUCSNavigation.eligible(car.key))]);',
  '          if(id!==simLoadId)return;',
  '          window.MUCS_GPS_CONTEXT=assets.gps;',
  '          window.TRACK2_READY=assets.world?Promise.resolve(assets.world):null;',
  '          const html=prepareStages(base,assets.world);'].join('\n'));
 if(!html.includes('quickGarage(car.key')||!html.includes('const quickGarage=')||!html.includes('await ensurePeer()'))throw Error('Garage integration changed');
 fs.writeFileSync(home,html);
}

