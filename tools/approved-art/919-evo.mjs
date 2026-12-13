// The app key, track IDs, sound bank and historical opponent grid are stable.
// Physics and artwork replace the player's 2017 car in both simulation versions.
export function convertEvo(src){
 function region(left,right,body){
  const a=src.indexOf(left),b=src.indexOf(right,a+1);
  if(a<0||b<a)throw Error('Evo integration: '+left);
  src=src.slice(0,a)+body+src.slice(b)
 }
 region('   PORSCHE 919 HYBRID 2017','   ===','   PORSCHE 919 HYBRID EVO 2018\n');
 region('/* ===== data: Porsche','const KMH=', '/* 2018 Evo. Dry mass plus a modelled driver. See batch-11/REFERENCES.md. */\n');
 region('  // Battery capacity','  app.hybridStep =',`  // Store and recovery rates are estimates. No WEC lap allowance.
  const HYBRID={capacityMJ:4, motorKw:323.62};
  function hybridStep(dt, canMove){
    if(dt<=0)return state.mguPowerKw;
    const v=Math.abs(state.speedMps),soc=clamp(state.hybridEnergy/100,0,1);
    const attack=state.boostHeld||state.keys.KeyV||state.energyMode===1;
    const demand=canMove&&state.gearMode==='G'&&!state.sail&&!state.fcy&&!state.pitLimiter&&state.brake<.1&&state.energyMode!==2;
    const request=demand?HYBRID.motorKw*state.throttle*(attack||v<45?1:.60):0;
    state.coastRecupKw=state.energyMode===2&&state.brake<.1&&state.throttle<=.4&&state.ignition&&v>3?Math.min(90,v*2):0;
    const kinetic=state.brake>.1?Math.min(270,state.brake*v*SPEC.massKg*SPEC.brakeMaxMps2*state.brakeMigration*.000008):state.coastRecupKw;
    const exhaust=canMove&&!state.sail?state.throttle*92*clamp(state.rpm/SPEC.redlineRpm,0,1):0;
    const available=state.ignition&&v>3?kinetic+exhaust:0;
    const store=HYBRID.capacityMJ*1000;
    state.mguPowerKw=state.realMode?Math.min(request,soc*store/dt+available):request;
    state.regenPowerKw=Math.min(available,(1-soc)*store/dt+state.mguPowerKw);
    state.hybridEnergy=state.realMode?clamp(soc+(state.regenPowerKw-state.mguPowerKw)*dt/store,0,1)*100:100;
    state.hybridLapUsedMJ=(state.hybridLapUsedMJ||0)+state.mguPowerKw*dt/1000;
    return state.mguPowerKw;
  }
`);
 region('  /* --- fixed 2017','  // ---- Real Mode',`  // Command both hydraulic surfaces together. Close on lift, steering or braking.
  function updateAero(dt){
    const v=Math.abs(state.speedMps);
    const open=state.aeroAuto && state.gearMode==='G' && state.ignition && !state.fcy && !state.sail && !state.pitLimiter &&
      v>33 && state.brake<.025 && state.throttle>.75 && Math.abs(state.steer)<.095 && Math.abs(state.lateralG||0)<.55;
    const rate=open?.0003:1e-11;
    state.aeroRearDeploy=approach(state.aeroRearDeploy,+open,rate,dt);
    state.aeroFrontDeploy=approach(state.aeroFrontDeploy,+open,rate*.7,dt);
    state.aeroDeploy=state.aeroRearDeploy;
    state.frontFlap=state.aeroFrontDeploy;
    state.aeroDragDeploy=.38*state.frontFlap+.62*state.aeroDeploy;
    state.downforceN=.5*SPEC.airDensity*SPEC.aeroClA*SPEC.frontalAreaM2*v*v*(1-.33*state.aeroDragDeploy);
  }

`);
 region('    // LMP1 hybrid deployment','    const drag =',`    const baseCd=SPEC.dragCd+(SPEC.dragCdTopSpeed-SPEC.dragCd)*state.aeroDragDeploy;
    const cdA=baseCd*SPEC.frontalAreaM2;
`);
 region('  function toggleAero()', '  function toggleExhaust()',`  function toggleAero(){
    state.aeroAuto=!state.aeroAuto;audio.click(700);
    showToast(state.aeroAuto?'DRS armed. Front and rear open together under power on straights.':'DRS off. Full downforce.');
  }
`);
 region('  function toggleLights()', '\n',`  function toggleLights(){state.cameraOff=!state.cameraOff;showToast(state.cameraOff?'Rear monitor off.':'Rear monitor on.');}`);
 region('The rear wheels receive the turbo V4','</p>', 'The 720 PS turbo V4 drives the rear wheels. A 440 PS electric motor drives the front. Use BOOST for maximum deployment or RECUP to recharge under braking and on overrun. Real Mode draws from a finite store. Arm DRS to trim both the front diffuser and rear flap on straights. Lift or brake to restore full downforce.');
 region('Settle into the 2017','</p>', 'Select first gear and press W. Use Z to change energy strategy, V for boost and the blue wheel switch to arm DRS.');
 return src.replaceAll('Porsche 919 Hybrid #2 (2017)','Porsche 919 Hybrid Evo').replaceAll('919 Hybrid</','919 Hybrid Evo</').replace('919 Hybrid driving view','919 Hybrid Evo driving view')
 .replace('8 MJ hybrid class · 7-speed sequential · 875 kg carbon LMP1 monocoque.','7-speed sequential · 849 kg dry.')
 .replace('>294 kW','324 kW').replace('massKg:875','massKg:924,dryMassKg:849')
 .replace('peakPowerW:662000,peakPowerPS:900,peakPowerHp:888,peakPowerKw:662','peakPowerW:853180,peakPowerPS:1160,peakPowerHp:1144,peakPowerKw:853.18')
 .replace('peakTorqueNm:825','peakTorqueNm:710').replace('const peak = 500','const peak = 710').replace('368000 / Math.max(omega','529560 / Math.max(omega')
 .replace('finalDrive:3.32','finalDrive:3.8').replace('dragCd:.43,dragCdTopSpeed:.43','dragCd:.788,dragCdTopSpeed:.615')
 .replace('aeroClA:5.15,aeroDragAdd:.39','aeroClA:5.36,aeroDragAdd:.173')
 .replace('(state.tcLevel || 5) - 5) * .015','(state.tcLevel || 5) - 5) * .007 - Math.max(0, (state.tcRear ?? 5) - 5)*.008')
 .replaceAll('tcLevel:5, flashUntil:0','tcLevel:5, tcRear:5, multi:0, evoDim:false, displayPage:0, flashUntil:0')
 .replace('>Spine Light<','>Shift LEDs<')
 .replace('HYBRID BOOST · energy ${Math.round(state.hybridEnergy)}%', 'HYBRID BOOST · ${state.realMode ? "energy "+Math.round(state.hybridEnergy)+"%" : "continuous — Real Mode off"}')
 .replace('if (state.energyMode === 0 && speed >= 300)','if (state.aeroDeploy>.9) warn.push("DRS open"); if (state.energyMode === 0 && speed >= 300)')
 .replace('Boost requested — limited by available energy.','Boost requested.')
 .replace('zeroTo100Kmh:2.0','zeroTo100Kmh:1.82')
 .replace('tractionCoeff:1.229127773','tractionCoeff:1.34')
 .replace(/topSpeedKmh:334\.9.*?zeroTo100Kmh:2.2/,'topSpeedKmh:369.4,topSpeedMps:369.4*KMH,topSpeedLimitedKmh:369.4,topSpeedLimitedMps:369.4*KMH,topSpeedRecordKmh:369.4,topSpeedRecordMps:369.4*KMH,zeroTo100Kmh:2.0')
 .replace('const govMps = state.fcy ? 80 * KMH : SPEC.topSpeedMps;', 'const govMps = state.fcy ? 80 * KMH : SPEC.redlineRpm*2*Math.PI*SPEC.wheelRadiusM/(60*SPEC.finalDrive*SPEC.gearRatios.at(-1));')
 .replace('limitKmh:334.9','limitKmh:369.4')
 .replace('hybridEnergy: 75','hybridEnergy: 100').replace('hybridEnergy:75','aeroAuto:true,hybridEnergy:100')
 .replace('2017 Le Mans low-drag LMP1','2018 919 Hybrid Evo').replace(/Number 2 Le Mans livery[^<]+/,'919 Tribute · active front diffuser and rear flap')
 .replace(/Single-seat LMP1 safety cell[^<]+/,'Carbon cell · boost, DRS and recuperation')
 .replace('under 500 PS combustion · over 400 PS front MGU · exhaust energy recovery · 8 MJ class','720 PS V4 · 440 PS front MGU · exhaust energy recovery')
 .replace('8 MJ Temporary AWD · Fixed Le Mans Aero','Hybrid AWD · Active Aero')
 .replaceAll('energy-limited LMP1 hybrid','919 Hybrid Evo').replaceAll('8 MJ AUTO','ERS AUTO').replace(' and the 8 MJ lap allowance',' in Real Mode')
 .replace('Show the fixed LMP1 aero load','Arm automatic drag reduction').replace('>Aero Load<','>DRS<').replace('>Wing Load<','>Auto DRS<')
 .replace('state.aeroAuto ? "AUTO" : "FIX"','state.aeroDeploy>.9?"OPEN":state.aeroAuto?"ARM":"OFF"')
 .replace('lights: true','cameraOff:false,lights: false').replace('title="Headlamps">Lights','title="Rear view monitor">Camera').replace('>Headlamps<','>Camera<')
 .replace('setActive("lightsBtn", state.lights); setActive("lightsBtn2", state.lights);','setActive("lightsBtn", !state.cameraOff); setActive("lightsBtn2", !state.cameraOff);')
 .replace(/    if \(pal.night .*drawHeadlights\(w, h\);/,'')
 .replace(/    else if \(action === 'flash'\).*\n.*'wipe'.*\n/,'')
 .replace('fixed aero, world','active aero, world').replace('; the 2017 LMP1 rear wing is fixed','').replace('fresh deployment allowance','lap energy counter')
 .replace(/  \/\/ Hybrid Attack prioritises[^]*?function toggleHybridAttack/, '  function toggleHybridAttack');
}
