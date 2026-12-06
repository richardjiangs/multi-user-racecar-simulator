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
fs.writeFileSync(root+'/tools/offline/exteriors.json',JSON.stringify(snapshots));
console.log('Installed '+Object.keys(cars).length+' approved, car-specific drawing sets.');
