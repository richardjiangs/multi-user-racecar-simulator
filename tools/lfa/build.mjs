import fs from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {exterior,engine} from './art.mjs';
import {withDefaults} from '../driving/defaults.mjs';
const dir=fileURLToPath(new URL('.',import.meta.url));
export const lfaMeta={key:'lfa',label:'Lexus LFA',short:'LFA',mark:'L',appName:'LFAApp',body:'#eeefea',stripe:'#b82736'};
export function addLFA({bundle,cars,files,files2,snapshots,repo,writeFiles=true}){
 const ids=new Map(bundle.sims.lines.map((v,i)=>[v,i])),art={exterior:exterior(),engine:engine().replaceAll('lf','lfe')};
 for(const version of [1,2]){
  let src=fs.readFileSync(repo+'/'+(version===2?files2:files).supra,'utf8');
  src=src.replace(/\(function install\(app,key,svg,engineSvg,draw\)\{[\s\S]*?(?=<\/script>)/,'').replaceAll('SupraApp','LFAApp').replaceAll('"supra"','"lfa"').replaceAll('Toyota Supra MK4','Lexus LFA').replaceAll('Supra','LFA');
  // The 1.259 countergear is part of the LFA transaxle's overall reduction.
  const spec={name:'Lexus LFA',engineLabel:'1LR-GUE 4.8 L naturally aspirated V10',displacementCc:4805,massKg:1480,peakPowerW:412000,peakPowerPS:560,peakPowerHp:552,peakPowerKw:412,peakPowerRpm:8700,peakTorqueNm:480,torqueLoRpm:6800,torqueHiRpm:6800,idleRpm:950,redlineRpm:9000,finalDrive:3.417*1.259,gearRatios:[3.231,2.188,1.609,1.233,.970,.795],reverseRatio:3.587,wheelRadiusM:.352,dragCd:.31,frontalAreaM2:1.96,drivelineEff:.90,tractionCoeff:1.12,topSpeedKmh:325,topSpeedMps:325/3.6,topSpeedLimitedKmh:325,topSpeedLimitedMps:325/3.6,topSpeedRecordKmh:325,topSpeedRecordMps:325/3.6,zeroTo100Kmh:3.7,brakeMaxMps2:11.8,shiftTimeS:.2,launchRpm:4500,aeroClA:.68,aeroDragAdd:.035};
  src=src.replace('const AERO0 =','Object.assign(SPEC,'+JSON.stringify(spec)+');\nconst AERO0 =');
  const torqueStart=src.indexOf('  function engineTorque(rpm) {'),torqueEnd=src.indexOf('  function gearedRpm(',torqueStart);
  if(torqueStart<0||torqueEnd<0)throw Error('LFA torque boundary');
  src=src.slice(0,torqueStart)+`  function engineTorque(rpm) {
    const points=[[0,0],[950,190],[2000,320],[3700,432],[5500,465],[6800,480],[8700,452.2],[9000,432]];
    let i=1;while(i<points.length-1&&rpm>points[i][0])i++;
    const a=points[i-1],b=points[i],t=clamp((rpm-a[0])/(b[0]-a[0]),0,1);
    return Math.min(a[1]+(b[1]-a[1])*t,SPEC.peakPowerW/Math.max(1,rpm*Math.PI/30));
  }
`+src.slice(torqueEnd);
  src=src.replace('    state.rpm = approach(state.rpm, clamp(rawRpm', '    if(!driven && state.ignition && state.lfaRevUntil>performance.now()) rawRpm=Math.max(rawRpm,state.lfaRevTarget||1950);\n    state.rpm = approach(state.rpm, clamp(rawRpm');
  src=src.replace('upRpm: 3800','upRpm: 6500').replace('upRpm: 5400','upRpm: 8500').replace('upRpm: 6300','upRpm: 8950');
  src=src.replace(/const boostTarget =[^\n]+/,'const boostTarget = 0; // Naturally aspirated V10.').replace(/const boostFactor =[^\n]+/,'const boostFactor = 1;').replace('SPEC.idleRpm + state.throttle * 2400','SPEC.idleRpm + state.throttle * (SPEC.redlineRpm-SPEC.idleRpm)').replace('state.rpm > 6900','state.rpm > 8700');
  const start=src.indexOf('function drawCabinFrame('),end=src.indexOf('  function drawHeadlights(',start);if(start<0||end<0)throw Error('LFA cabin boundary');src=src.slice(0,start)+'function drawCabinFrame(w,h,pal){app.drawLFACabin?.(ctx,w,h);}\n'+src.slice(end);
  const a=src.indexOf('  function injectExterior()'),b=src.indexOf('  Object.assign(app, { resizeCanvas',a);if(a<0||b<0)throw Error('LFA art boundary');src=src.slice(0,a)+'  function injectArt() {}\n'+src.slice(b);
  for(const [old,value]of Object.entries({'Toyota':'Lexus','2JZ-GTE':'1LR-GUE','inline-six':'V10','Inline-six':'V10','6-speed Getrag V160':'six-speed ASG','6-speed manual':'six-speed ASG','6-point harness':'Three-point seat belt','Harness released.':'Seat belt released.','Renaissance Red':'Pearl White','GR Aero':'Active rear wing','3.0 L':'4.8 L','3.0L':'4.8L','inline-6':'V10','Targa Roof Panel':'Fixed CFRP roof','Michelin Pilot Super Sport':'Bridgestone Potenza','255 / 275':'265 / 305','sequential twin-turbo':'naturally aspirated','twin-turbo':'naturally aspirated','A80':'LFA','285 km/h':'325 km/h','Doors rising.':'Doors open.','Cold-start flare — the inline-six clears its throat to 3,000 with a smooth growl.':'V10 start-up flare.','front-axle lift':'fixed suspension','safety harness':'seat belt','tan leather':'red leather'}))src=src.replaceAll(old,value);
  const runtime=['dashboard.js','audio.js','runtime.js'].map(f=>fs.readFileSync(dir+f,'utf8')).join('\n');src=src.replace('/* ===== main loop =====',runtime+'\ninstallLFA(window.LFAApp,'+JSON.stringify(art)+');\n/* ===== main loop =====');src=withDefaults(src,'lfa');
  const file='Lexus LFA simulator'+(version===2?' 2.0':'')+'.html';if(writeFiles)fs.writeFileSync(repo+'/'+file,src);(version===2?files2:files).lfa=file;bundle.sims.files['lfa'+(version===2?'@2':'')]=src.split('\n').map(line=>{if(!ids.has(line)){ids.set(line,bundle.sims.lines.length);bundle.sims.lines.push(line);}return ids.get(line);});
 }
 bundle.exteriors.lfa=art.exterior;snapshots.lfa={svg:art.exterior,routes:snapshots.supra.routes};cars.lfa={...lfaMeta,file:files.lfa};
}
export function lfaCard(shell){if(shell.includes('data-car-card="lfa"'))return shell;return shell.replace(/(<section class="cars"[^>]*>)/,`$1<article class="car-card" data-car-card="lfa"><div class="photo"><img class="offline-exterior" data-offline-art="lfa" alt="Lexus LFA hand-drawn side elevation"></div><div class="car-info"><div class="car-title"><h2>Lexus LFA</h2><span>Motomachi · 2011 · V10</span></div><div class="specs"><div class="spec"><b>552 bhp</b><small>4.8 L naturally aspirated V10</small></div><div class="spec"><b>9,000 rpm</b><small>six-speed ASG</small></div><div class="spec"><b>325 km/h</b><small>top speed</small></div><div class="spec"><b>3.7 s</b><small>0–100 km/h target</small></div></div><p class="exterior">Pearl White · red leather and carbon fibre · live sliding-ring instruments · hand-drawn body and 1LR-GUE engine bay.</p><div class="actions"><button class="primary" data-practice="lfa">Private Practice</button><button class="secondary" data-learn="lfa">Learning</button></div></div></article>`);}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const {createHash}=await import('node:crypto'),read=p=>JSON.parse(fs.readFileSync(p)),files=read('tools/tracks2/sim-files.json'),files2=read('tools/tracks2/manifest.json'),snapshots=read('tools/offline/exteriors.json'),bundle={sims:{lines:[],files:{}},exteriors:{}};
 addLFA({bundle,cars:{},files,files2,snapshots,repo:process.cwd()});snapshots.lfa.sourceHash=createHash('sha256').update(fs.readFileSync(files.lfa)).digest('hex');
 for(const[p,v]of [['tools/tracks2/sim-files.json',files],['tools/tracks2/manifest.json',files2]])fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');fs.writeFileSync('tools/offline/exteriors.json',JSON.stringify(snapshots));fs.writeFileSync('assets/cars/lexus-lfa.svg',bundle.exteriors.lfa);console.log('Built Lexus LFA editions.');
}
