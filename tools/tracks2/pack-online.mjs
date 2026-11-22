// Ship the same route coordinates without compiling 22 MB of JavaScript literals.
// The canonical pack remains available to offline/build tools.
import fs from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {encodeTables,decodeTables} from '../offline/numeric-tables.mjs';
const file=new URL('../../assets/tracks-2/pack.js',import.meta.url),source=fs.readFileSync(file,'utf8');
const match=source.match(/^window.TRACK2_CATALOG=(.*);$/m);if(!match)throw Error('Route catalog missing');
const raw=Buffer.from(match[1]),data=JSON.parse(match[1]),table=encodeTables(data),packed=gzipSync(table,{level:9});assert.deepEqual(gunzipSync(packed),table);assert.equal(JSON.stringify(decodeTables(table)),match[1]);
const runtime=source.slice(match.index+match[0].length).replace("const root=document.currentScript?.src?new URL('.',document.currentScript.src).href:new URL('assets/tracks-2/',document.baseURI).href;",'const root=assetRoot;');
const out=`/* Lossless catalog; immutable complete route meshes load on selection. */
(()=>{const assetRoot=new URL('.',document.currentScript.src).href;
window.TRACK2_UNPACK=(async()=>{
 const bytes=Uint8Array.from(atob(${JSON.stringify(packed.toString('base64'))}),c=>c.charCodeAt(0));
 window.TRACK2_CATALOG=(${decodeTables.toString()})(new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()));
 ${runtime}
 return await window.TRACK2_UNPACK;
})();})();\n`;
fs.writeFileSync(new URL('../../assets/tracks-2/pack-online.js',import.meta.url),out);
console.log('Online route catalog:',(raw.length/1e6).toFixed(2),'MB →',(Buffer.byteLength(out)/1e6).toFixed(2),'MB, identical coordinates.');
