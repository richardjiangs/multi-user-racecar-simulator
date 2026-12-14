export function integrate(html,key){
 const ford=key==='fordraptor',engine={dacia:'Sandrider · 3.0 L twin-turbo V6',fordraptor:'Coyote · 5.0 L naturally aspirated V8',hunter:'EcoBoost · 3.5 L twin-turbo V6',grhilux:'V35A · 3.5 L twin-turbo V6'}[key];
 function splice(a,b,code){const i=html.indexOf(a),j=html.indexOf(b,i);if(i<0||j<0)throw Error(a);html=html.slice(0,i)+code+'\n'+html.slice(j)}
 splice('  function drawCabinFrame(', 'function drawHeadlights(', '  function drawCabinFrame(w,h,pal){app.draw'+key+'Review?.(ctx,w,h)}');
 splice('  function injectExterior(', '  function weave()', '  function injectArt(){app.el.engineCover=document.createElement("div");app.el.turboL=app.el.turboR=null;}');
 const toggle=ford?'coolingFans':'antiLag';
 splice('  function toggleFuel()','  function toggleLights()', '  function toggleFuel(){app.setToggle("'+toggle+'")}');
 html=html.replace(/setActive\("hybridBtn", [^)]+\)/g,'setActive("hybridBtn", state.'+toggle+')')
 .replace(/Cadillac F1 2026 F1 driving view/g,'Rally raid driving view')
 .replace('wheel &amp; headrest','crew doors').replace('FIA rain light','lighting')
 .replace('Power Unit — 1.6L V6 Turbo Hybrid',engine)
 .replace('8-Speed Seamless · Pushrod · RWD','6-speed sequential · 4WD')
 .replace('Load a real F1 V6 recording','Load a recording').replace('Use a real V8 recording','Use a recording')
 .replace(/Qualifying: Z-mode wings[^."<]+/g,'Race mode')
 .replace(/showToast\(state.aeroAuto \? [^;]+;/,'showToast(state.aeroAuto?"Cooling ducts automatic":"Cooling ducts open");')
 .replace('Rain light on — flashing at the rear.','Stage lamps on.').replace('Rain light off.','Stage lamps off.')
 .replace('Roof Scoop</button>','Vents</button>').replace('Roadbook / navigation display','Stage lamps').replaceAll('Roadbook</button>','Lamps</button>')
 .replace('Steering Wheel</button>','Driver</button>').replace('Headrest</button>','Navigator</button>').replace('Wheel + Headrest','Both doors')
 .replace('the Cadillac F1','the stage');
 if(ford)html=html.replace(/<button id="hybridBtn".*?<\/button>/,'<button id="hybridBtn">Fans</button>').replace('id="antiLagBtn"','id="antiLagBtn" style="display:none"').replace('Turbo boost</span>','Throttle</span>').replace('state.boostBar / 1.35 * 100','state.throttle * 100');
 html=html.replace('"ERS" + (state.ersBoost','"PUSH" + (state.ersBoost').replace(' · X-MODE OPEN',' · SAND').replace(/X-mode — the wings[^"]+/,'Sand mode enabled.').replace(/ERS Manual Override —[^"]+/,'Push reserve active.').replace('the full 2026 grid, real per-team pace','rally rivals').replace('>Diff Lock<','>ESC / TC<').replace(/Centre diff lock[^"]+/,'Stability and traction control');
 if(ford)html=html.replace('>Boost</span>','>Oil</span>').replace(/(el.boostText.textContent = ).*?;/,'$1Math.round(state.oilTempC)+"°C";').replace(/(el.boostBar.style.width = ).*?;/,'$1Math.min(100,state.oilTempC/1.4)+"%";');
 html=html.replace('pedal-box reach','seat back').replaceAll('Pedal Box','Seat').replace('Drinks Pump</button>','Heating</button>').replace('id="audioBtn">Co-Driver','id="audioBtn">Music').replace('Exposed gearbox illuminated.','Shift lights enabled.').replace('Gearbox light off.','Shift lights disabled.').replace('AERO F</span>','DUCT F</span>');
 return html;
}
