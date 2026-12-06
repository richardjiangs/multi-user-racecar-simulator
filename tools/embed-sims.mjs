#!/usr/bin/env node
/* Regenerates the sim registry after editing ANY simulator:
     node tools/embed-sims.mjs

   Writes two things:
     - sims-embedded.js  — every sim gzip/base64-encoded plus the shared track pack. index.html loads this ONLY
       over file:// (offline), where Chrome can't point an iframe at a sibling file.
     - index.html        — between the EMBED markers, just the tiny key -> filename
       SIM_FILES map. Over http(s) the garage lazy-loads each sim file on demand,
       so the initial page stays small (was ~12 MB with the base64 inlined).
*/
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import './tracks2/pack-online.mjs';
import {embedded,offlinePage,LITE_KEYS,prepareCompression} from "./offline/build.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const FILES = {
 z4: "BMW Z4 M40i simulator.html",
 lfa: "Lexus LFA simulator.html",
 xj220: "Jaguar XJ220 simulator.html",
  pagani: "Pagani Huayra BC Simulator.html",
  bugatti: "Bugatti Chiron Super Sport 300+ simulator.html",
  mclaren: "McLaren Speedtail simulator.html",
  ferrari: "Ferrari F80 simulator.html",
  koenigsegg: "Koenigsegg Jesko simulator.html",
  tesla: "Tesla Model S Plaid simulator.html",
  amg: "Mercedes-AMG GT Black Series simulator.html",
  aston: "Aston Martin Valkyrie simulator.html",
  gto: "Ferrari 250 GTO simulator.html",
  revuelto: "Lamborghini Revuelto simulator.html",
  porsche918: "Porsche 918 Spyder simulator.html",
  taycan: "Porsche Taycan Turbo GT simulator.html",
  supra: "Toyota Supra MK4 simulator.html",
  evo: "Mitsubishi Lancer Evo X FQ-440 simulator.html",
  gtr: "Nissan GT-R Nismo simulator.html",
  m5: "BMW M5 simulator.html",
  r8: "Audi R8 V10 Performance simulator.html",
  mcf1: "McLaren F1 1993 simulator.html",
  t33: "Gordon Murray T.33 simulator.html",
  f12tdf: "Ferrari F12tdf simulator.html",
  agera: "Koenigsegg Agera RS simulator.html",
  u9: "Yangwang U9 simulator.html",
  db5: "Aston Martin DB5 simulator.html",
  slr300: "Mercedes-Benz 300 SLR Uhlenhaut simulator.html",
  czinger: "Czinger 21C simulator.html",
  alfa33: "Alfa Romeo 33 Stradale simulator.html",
  tuatara: "SSC Tuatara simulator.html",
  t50s: "Gordon Murray T50s Niki Lauda simulator.html",
  project8: "Jaguar XE SV Project 8 simulator.html",
  s2000: "Honda S2000 simulator.html",
  mustanggtd: "Ford Mustang GTD simulator.html",
  rx7: "Mazda RX-7 simulator.html",
  phantom: "Rolls-Royce Phantom simulator.html",
  spectre: "Rolls-Royce Spectre Black Badge simulator.html",
  venom: "Hennessey Venom F5 simulator.html",
  evija: "Lotus Evija simulator.html",
  amgone: "Mercedes-AMG One simulator.html",
  nevera: "Rimac Nevera simulator.html",
  zr1: "Chevrolet Corvette ZR1 simulator.html",
  p1: "McLaren P1 simulator.html",
  f40: "Ferrari F40 simulator.html",
  p917: "Porsche 917 simulator.html",
  viperacr: "Dodge Viper ACR Extreme Aero simulator.html",
  aurora: "Zenvo Aurora Agil simulator.html",
  mcxtrema: "Maserati MCXtrema simulator.html",
  peugeot9x8: "Peugeot 9X8 simulator.html",
  porsche919: "Porsche 919 Hybrid simulator.html",
  ferrari499p: "Ferrari 499P simulator.html",
  solusgt: "McLaren Solus GT simulator.html",
  roadster2: "Tesla Roadster 2 simulator.html",
  thrustssc: "Thrust SSC simulator.html",
  f1mercedes: "Mercedes F1 2026 simulator.html",
  f1redbull: "Red Bull F1 2026 simulator.html",
  f1ferrari: "Ferrari F1 2026 simulator.html",
  f1mclaren: "McLaren F1 2026 simulator.html",
  f1aston: "Aston Martin F1 2026 simulator.html",
  f1alpine: "Alpine F1 2026 simulator.html",
  f1williams: "Williams F1 2026 simulator.html",
  f1racingbulls: "Racing Bulls F1 2026 simulator.html",
  f1haas: "Haas F1 2026 simulator.html",
  f1audi: "Audi F1 2026 simulator.html",
  f1cadillac: "Cadillac F1 2026 simulator.html",
  dacia: "Dacia Sandrider Dakar simulator.html",
  fordraptor: "Ford Raptor T1+ Dakar simulator.html",
  grhilux: "Toyota GR DKR Hilux simulator.html",
  hunter: "Prodrive Hunter Dakar simulator.html",
};

const FILES_2=JSON.parse(readFileSync(resolve(ROOT,"tools/tracks2/manifest.json")));
const meshFiles=JSON.parse(readFileSync(resolve(ROOT,"assets/tracks-2/files.json")));
const packJs=meshFiles.map(file=>readFileSync(resolve(ROOT,"assets/tracks-2",file),"utf8")).join("\n")+readFileSync(resolve(ROOT,"assets/tracks-2/pack.js"),"utf8");
const enc = {};
for (const [key, file] of Object.entries({...FILES,...Object.fromEntries(Object.entries(FILES_2).map(([k,v])=>[k+"@2",v]))})) {
  const buf = readFileSync(resolve(ROOT, file));
  enc[key] = gzipSync(buf,{level:9}).toString("base64");
  console.log(`${key.padEnd(11)} ${file}  ${(buf.length / 1024).toFixed(0)} KB`);
}

// A content hash over every sim, stamped into the page as SIM_BUILD and appended to each
// sim URL as ?v=. Without it the sim files sit on stable URLs, and prefetchSims() warms
// all 64 into the browser cache on every visit — so a visitor could take a fresh
// index.html and still open last week's simulator out of disk cache. It only changes when
// a sim actually changes, so it does not defeat caching, it just ends staleness.
const gpsContext = readFileSync(resolve(ROOT,"assets/gps/context.json"),"utf8").replace(/</g,"\\u003c");
const gpsContextJs = "window.MUCS_GPS_CONTEXT="+gpsContext+";\n";
const drivingSource = ["tools/vehicle-refinements/runtime.js","tools/vehicle-refinements/traffic-art.js","tools/vehicle-refinements/db5-art.js","tools/vehicle-refinements/profile-art.js","tools/vehicle-refinements/road-art.js","tools/vehicle-refinements/city-network.js","tools/vehicle-refinements/london-data.js","tools/vehicle-refinements/london-map.js","tools/vehicle-refinements/london-sedans.js","tools/vehicle-refinements/prepare.js","tools/driving/recovery.js","tools/driving/controls.js"].map(f=>readFileSync(resolve(ROOT,f),"utf8")).join("\n");
const gpsSource = readFileSync(resolve(ROOT,"tools/gps/navigation.js"),"utf8");
const SIM_BUILD = createHash("sha1")
  .update(readFileSync(resolve(ROOT,"tools/offline/build.mjs"))).update(readFileSync(resolve(ROOT,"tools/offline/recipes.mjs"))).update(readFileSync(resolve(ROOT,"tools/offline/recipe-runtime.js"))).update(readFileSync(resolve(ROOT,"tools/offline/recipe-proof.json"))).update(readFileSync(resolve(ROOT,"tools/offline/recipe-corrections.json"))).update(readFileSync(resolve(ROOT,"tools/offline/exteriors.json")))
  .update(drivingSource).update(gpsSource).update(gpsContext)
  .update(packJs).update(Object.keys(enc).sort().map((k) => k + ":" + enc[k]).join("|"))
  .digest("hex").slice(0, 10);

// 1) base64 copies -> a separate file, loaded by index.html ONLY over file://.
const embedPath = resolve(ROOT, "sims-embedded.js");
await prepareCompression(enc);
const embedJs = embedded(enc);
writeFileSync(embedPath, embedJs);

// 2) index.html carries only the small key -> filename map for the lazy http(s) path.
const indexPath = resolve(ROOT, "index.html");
const html = readFileSync(indexPath, "utf8").replace(/\/\*__DRIVING_START__\*\/[\s\S]*?\/\*__DRIVING_END__\*\//, () => "/*__DRIVING_START__*/\n"+drivingSource+"\n/*__DRIVING_END__*/").replace(/\/\*__GPS_START__\*\/[\s\S]*?\/\*__GPS_END__\*\//, () => "/*__GPS_START__*/\n"+gpsSource+"\n/*__GPS_END__*/");
const START = "/*__EMBED_START__*/", END = "/*__EMBED_END__*/";
const i = html.indexOf(START), j = html.indexOf(END);
if (i < 0 || j < 0) { console.error("EMBED markers not found in index.html"); process.exit(1); }
const line = `${START}const SIM_FILES = ${JSON.stringify(FILES)};const SIM_FILES_2 = ${JSON.stringify(FILES_2)};const SIM_BUILD = ${JSON.stringify(SIM_BUILD)};${END}`;
const newIndex = html.slice(0, i) + line + html.slice(j + END.length);
writeFileSync(indexPath, newIndex);

// 2b) build.txt — the same hash as a standalone file, so a running page can ask "am I stale?"
//     without trusting its own cached copy of index.html. SIM_BUILD is the cache-buster for
//     every simulator, and it lives INSIDE index.html: if the browser holds an old shell it
//     keeps requesting the old ?v= for ever, and no amount of shipping can reach the user.
//     This file is fetched with cache:"no-store", which is the one request that cannot be
//     served from cache.
writeFileSync(resolve(ROOT, "build.txt"), SIM_BUILD + "\n");

// 3) index-offline.html — the original all-in-one page: one self-contained file
//    with every sim embedded inline, always uses the embedded copy (no simulator
//    downloads), works the same from disk or a server. Derived from index.html
//    so it never drifts.
const offline = offlinePage(newIndex,line,FILES,FILES_2,enc,SIM_BUILD,null,embedJs);
const lite = offlinePage(newIndex,line,FILES,FILES_2,enc,SIM_BUILD,LITE_KEYS);
writeFileSync(resolve(ROOT,"index-offline LITE.html"),lite);
console.log(`index-offline LITE.html written (${(Buffer.byteLength(lite)/1048576).toFixed(2)} MB, ${LITE_KEYS.length} cars).`);
const offlinePath = resolve(ROOT, "index-offline.html");
if (offline === newIndex) { console.error("index-offline transform matched nothing — aborting"); process.exit(1); }
writeFileSync(offlinePath, offline);

console.log(`sims-embedded.js written (${(embedJs.length / 1024 / 1024).toFixed(2)} MB — file:// fallback only).`);
console.log(`index.html updated (${(line.length / 1024).toFixed(1)} KB SIM_FILES map inline, build ${SIM_BUILD}).`);
console.log(`index-offline.html written (${(offline.length / 1024 / 1024).toFixed(2)} MB — self-contained, zero network).`);
