import {pathToFileURL} from "node:url";
// User-approved drawings. Rebuild without stacking runtime installers.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const root=path.resolve(import.meta.dirname,'../..');
const cars={aston:{name:'Aston Martin Valkyrie simulator',app:'AstonApp',install:'installValkyrieReview'},revuelto:{name:'Lamborghini Revuelto simulator',app:'RevueltoApp',install:'installRevueltoReview',prefix:'rv'},porsche918:{name:'Porsche 918 Spyder simulator',app:'Porsche918App',install:'install918Review',prefix:'p9'},taycan:{name:'Porsche Taycan Turbo GT simulator',app:'TaycanApp',install:'installTaycanReview',prefix:'tc'},evija:{name:'Lotus Evija simulator',app:'EvijaApp',install:'installEvijaReview',prefix:'ev'},nevera:{name:'Rimac Nevera simulator',app:'NeveraApp',install:'installNeveraReview',prefix:'nv'}};
const snapshots=JSON.parse(fs.readFileSync(root+'/tools/offline/exteriors.json'));
for(const[key,c]of Object.entries(cars)){
 const dir=import.meta.dirname+'/'+key,read=f=>fs.readFileSync(dir+'/'+f,'utf8');
 let art=null;
 if(fs.existsSync(dir+'/art.mjs')){const m=await import('./'+key+'/art.mjs');art={exterior:m.exterior(),engine:m.engine().replaceAll(c.prefix,c.prefix+'e')};snapshots[key].svg=art.exterior;}
 const parts=['cockpit.js','dashboard.js','runtime.js'].filter(f=>fs.existsSync(dir+'/'+f)).map(read);
 const code=parts.join('\n')+`\nif(window.TRACK2_READY)await window.TRACK2_READY;while(!window.${c.app}?.updateUi)await new Promise(r=>setTimeout(r,20));${c.install}(window.${c.app}${art?','+JSON.stringify(art):''});`;
 for(const v of[1,2]){
  const file=root+'/'+c.name+(v===2?' 2.0':'')+'.html';let s=fs.readFileSync(file,'utf8');
  s=s.replace(new RegExp('<script type="module" id="approved-art-'+key+'">[\\s\\S]*?</script>\\s*'), '');
  const a=s.indexOf('  function drawCabinFrame('),b=s.indexOf('function drawHeadlights(',a);if(a<0||b<0)throw Error(key+' drawing boundary');
  s=s.slice(0,a)+read('cabin.js')+s.slice(b);
  s=s.replace('</body>','<script type="module" id="approved-art-'+key+'">'+code.replace(/<\/script/gi,'<\\/script')+'</script>\n</body>');
  fs.writeFileSync(file,s);if(v===1)snapshots[key].sourceHash=createHash('sha256').update(s).digest('hex');
 }
}
// The third accepted batch uses a common control layer and car-specific artwork.
const coachwork = {
 t50s: {name:'Gordon Murray T50s Niki Lauda simulator', app:'T50sApp', install:'installT50sReview'},
 t33: {name:'Gordon Murray T.33 simulator', app:'T33App', install:'installT33Review'},
 gtr: {name:'Nissan GT-R Nismo simulator', app:'GtrApp', install:'installGTRReview'},
};
const common = name => fs.readFileSync(import.meta.dirname+'/coachwork-'+name+'.js','utf8');
for (const [key,car] of Object.entries(coachwork)) {
 const dir=import.meta.dirname+'/'+key;
 const read=name=>fs.readFileSync(dir+'/'+name+'.js','utf8');
 const art=await import('./'+key+'/art.mjs');
 const exterior=art.exterior?.();
 const engine=art.engine?.().replace(/id="([^"]+)"/g,'id="engine-$1"').replace(/url\(#([^)]*)\)/g,'url(#engine-$1)').replace('engine-reviewEngineCover','reviewEngineCover');
 if(exterior)snapshots[key].svg=exterior;
 const artSource={keepCabin:!!art.keepCabin,exterior,engine};
 const optionalCabin=fs.existsSync(dir+'/cabin.js')?read('cabin'):'';
 const boot='if(window.TRACK2_READY)await window.TRACK2_READY;while(!window.'+car.app+'?.updateUi)await new Promise(r=>setTimeout(r,20));'+car.install+'(window.'+car.app+','+JSON.stringify(artSource)+');';
 const source=[common('canvas'),read('dashboard'),optionalCabin,common('runtime'),read('runtime'),boot].join('\n');
 for(const version of [1,2]){
  const file=root+'/'+car.name+(version===2?' 2.0':'')+'.html';
  const script=new RegExp('<script type="module" id="approved-art-'+key+'">[\\s\\S]*?</script>\\s*');
  let html=fs.readFileSync(file,'utf8').replace(script,'');
  const start=html.indexOf('  function drawCabinFrame('),end=html.indexOf('function drawHeadlights(',start);
  if(start<0||end<start)throw Error(key+' drawing boundary');
  html=html.slice(0,start)+read('drive-hook')+html.slice(end);
  html=html.replace('</body>','<script type="module" id="approved-art-'+key+'">'+source.replace(/<\/script/gi,'<\\/script')+'</script>\n</body>');
  fs.writeFileSync(file,html);
  if(version===1)snapshots[key].sourceHash=createHash('sha256').update(html).digest('hex');
 }
}
function delimitPaintServers(svg,scope) {
  const names = new Set([...svg.matchAll(/<(?:linearGradient|radialGradient|pattern|clipPath|filter) id="([^"]+)"/g)].map(match=>match[1]));
  return svg.replace(/id="([^"]+)"/g,(tag,id)=>names.has(id)?'id="'+scope+'-'+id+'"':tag)
    .replace(/url\(#([^)]*)\)/g,(tag,id)=>names.has(id)?'url(#'+scope+'-'+id+')':tag);
}
const fourthBatch={
 evo:['Mitsubishi Lancer Evo X FQ-440 simulator','EvoApp'],
 m5:['BMW M5 simulator','M5App'],
 r8:['Audi R8 V10 Performance simulator','R8App'],
};
for(const [key,[stem,app]] of Object.entries(fourthBatch)){
 const dir=import.meta.dirname+'/'+key;
 const art=await import('./'+key+'/art.mjs');
 const exterior=delimitPaintServers(art.exterior(),key+'-body');
 const engine=delimitPaintServers(art.engine(),key+'-bay');
 const code=[common('canvas'),common('runtime'),common('features'),fs.readFileSync(dir+'/dashboard.js','utf8'),
  `if(window.TRACK2_READY)await window.TRACK2_READY;
    while(!window.${app}?.updateUi)await new Promise(r=>setTimeout(r,20));
    installBatchFour(window.${app},${JSON.stringify(key)},drawCockpit,${JSON.stringify({exterior,engine})},vehicleFeatures);`].join('\n');
 snapshots[key].svg=exterior;
 for(const version of [1,2]){
  const file=root+'/'+stem+(version===2?' 2.0':'')+'.html';
  let html=fs.readFileSync(file,'utf8').replace(new RegExp('<script type="module" id="approved-art-'+key+'">[\\s\\S]*?</script>\\s*'),'');
  const start=html.indexOf('  function drawCabinFrame('),end=html.indexOf('function drawHeadlights(',start);
  if(start<0||end<start)throw Error('Missing cabin '+key);
  html=html.slice(0,start)+fs.readFileSync(dir+'/drive-hook.js','utf8')+html.slice(end);
  if(key==='m5')html=(await import('./m5/setup-model.mjs')).installMSetup(html);
  html=html.replace('</body>',()=>'<script type="module" id="approved-art-'+key+'">'+code.replace(/<\/script/gi,'<\\/script')+'</script>\n</body>');
  fs.writeFileSync(file,html);
  if(version===1)snapshots[key].sourceHash=createHash('sha256').update(html).digest('hex');
 }
}
const dir=import.meta.dirname,repo=root,read=p=>fs.readFileSync(p,'utf8');
const fifth={agera:['Koenigsegg Agera RS','AgeraApp'],u9:['Yangwang U9','U9App'],slr300:['Mercedes-Benz 300 SLR Uhlenhaut','SlrApp']};
function scoped(svg,scope){
  const ids=new Set([...svg.matchAll(/<(?:linearGradient|radialGradient|pattern|clipPath) id="([^"]+)"/g)].map(m=>m[1]));
  return svg.replace(/id="([^"]+)"/g,(m,id)=>ids.has(id)?'id="'+scope+id+'"':m)
    .replace(/url\(#([^)]*)\)/g,(m,id)=>ids.has(id)?'url(#'+scope+id+')':m);
}
const sixth={project8:['Jaguar XE SV Project 8','Project8App'],s2000:['Honda S2000','S2000App'],mustanggtd:['Ford Mustang GTD','MustangApp']};
const seventh={rx7:['Mazda RX-7','Rx7App'],spectre:['Rolls-Royce Spectre Black Badge','SpectreApp'],f12tdf:['Ferrari F12tdf','F12App']};
const eighth={czinger:['Czinger 21C','CzingerApp'],phantom:['Rolls-Royce Phantom','PhantomApp']};
import {integrate as integrateSpecial} from './ninth-integration.mjs';
const ninth={viperacr:['Dodge Viper ACR Extreme Aero','ViperApp'],mcxtrema:['Maserati MCXtrema','MCXtremaApp'],peugeot9x8:['Peugeot 9X8','Peugeot9X8App']};
import {integrate as integrateTenth} from './tenth-integration.mjs';
const tenth={solusgt:['McLaren Solus GT','SolusApp'],aurora:['Zenvo Aurora Agil','AuroraApp'],tuatara:['SSC Tuatara','TuataraApp']};
import {integrate as integrateEleventh} from './eleventh-integration.mjs';
const eleventh={ferrari499p:['Ferrari 499P','Ferrari499PApp'],porsche919:['Porsche 919 Hybrid','Porsche919App']};
import {integrate as integrateDakar} from './twelfth-integration.mjs';
const twelfth={'dacia': ['Dacia Sandrider Dakar', 'DaciaDakarApp'], 'fordraptor': ['Ford Raptor T1+ Dakar', 'FordDakarApp'], 'grhilux': ['Toyota GR DKR Hilux', 'ToyotaDakarApp'], 'hunter': ['Prodrive Hunter Dakar', 'ProdriveDakarApp']};
const interactive={...twelfth,...eleventh,...fifth,...sixth,...seventh,...eighth,...ninth,...tenth};
for(const key of Object.keys(interactive)){
  const [stem,app]=interactive[key],path=dir+'/'+key,art=await import(pathToFileURL(path+'/art.mjs'));
  const exterior=scoped(art.exterior(),key+'ex-'),engine=scoped(art.engine(),key+'bay-');
  // HTML accepts empty data attributes. Standalone SVG files require XML values.
  for(const [name,markup] of Object.entries({exterior,engine})){
    if(name==="exterior")snapshots[key].svg=markup.replace(/( data-[\w-]+)(?=\/>)/g,'$1=""').replace(/( data-[\w-]+)(?=[ >])/g,'$1=""');
  }
  let dashboard=read(path+'/dashboard.js');
  if(key==='ferrari499p')dashboard=read(path+'/tub.js')+dashboard.replace('  /* WHEEL_TELEMETRY */\n',()=>read(path+'/cluster.js'));
  const scripts=[common('canvas'),read(dir+'/'+(twelfth[key]?'twelfth-':eleventh[key]?'eleventh-':tenth[key]?'tenth-':ninth[key]?'ninth-':eighth[key]?'eighth-':seventh[key]?'seventh-':'')+'instruments.js'),...(twelfth[key]?[read(dir+'/twelfth-controls.js')]:eleventh[key]?[read(dir+'/eleventh-controls.js')]:tenth[key]?[read(dir+'/tenth-controls.js')]:ninth[key]?[read(dir+'/ninth-controls.js')]:eighth[key]?[read(dir+'/eighth-controls.js')]:seventh[key]?[read(dir+'/seventh-controls.js')]:sixth[key]?[read(dir+'/controls.js')]:[]),dashboard,
    `if(window.TRACK2_READY)await window.TRACK2_READY;while(!window.${app}?.updateUi)await new Promise(r=>setTimeout(r,20));
    installCockpit(window.${app},'${key}',drawCockpit,${JSON.stringify({exterior,engine})},vehicleFeatures);`];
  for(const version of (key==='phantom'?[1]:[1,2])){
    const file=stem+' simulator'+(version===2?' 2.0':'')+'.html';let src=read(repo+'/'+file).replace(/<script type="module" id="review-art-[^"]+">[\s\S]*?<\/script>\n?/,'');
    if(twelfth[key]&&!src.includes('app.draw'+key+'Review?.'))src=integrateDakar(src,key);
    if(eleventh[key]&&!src.includes('app.draw'+key+'Review?.'))src=integrateEleventh(src,key);
    if(tenth[key]&&!src.includes('app.draw'+key+'Review?.'))src=integrateTenth(src,key);
    if(ninth[key]&&src.includes('// HAND-DRAWN TRACK SPECIAL'))src=integrateSpecial(src,key);
    let a=src.indexOf('  function drawCabinFrame('),b=src.indexOf('    const dashY =',a),c=src.indexOf('function drawHeadlights(',a);
    if(b<0||b>c) b=src.indexOf('    app.draw'+key+'Review',a);if(twelfth[key])b=src.indexOf('app.draw'+key+'Review',a);if(a<0||b<a||c<b)throw Error(key+' missing drawing boundaries');
    const result=(key==='phantom'||ninth[key]||tenth[key]||eleventh[key]||twelfth[key])?src:src.slice(0,b)+'    app.draw'+key+'Review?.(ctx,w,h);\n  }\n  '+src.slice(c);
    const updated=result.replace('</body>',()=>'<script type="module" id="review-art-'+key+'">'+scripts.join('\n').replace(/<\/script/gi,'<\\/script')+'</script>\n</body>');fs.writeFileSync(repo+'/'+file,updated);if(version===1)snapshots[key].sourceHash=createHash('sha256').update(updated).digest('hex');
  }
}
fs.writeFileSync(root+'/tools/offline/exteriors.json',JSON.stringify(snapshots));
console.log('Installed '+(Object.keys(cars).length+Object.keys(coachwork).length+Object.keys(fourthBatch).length+Object.keys(interactive).length)+' approved, car-specific drawing sets.');
