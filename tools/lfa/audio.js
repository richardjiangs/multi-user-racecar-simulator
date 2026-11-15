// 72-degree even-fire V10, ten combustion events per four-stroke cycle.
// Lexus documents an exhaust bypass at 3,000 rpm and tuned intake resonance.
// This is a responsive physical-order synthesis, not a sampled LFA recording.
function installLFAAudio(app){
 const a=app.audio,s=app.state,init=a.init.bind(a),clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
 a.init=function(){if(this.ready)return;init();if(!this.ctx)return;const c=this.ctx;for(const q of this.oscs||[])try{q.o.stop();}catch{}this.oscs=[];this.engineBus.gain.value=0;
  const sum=c.createGain(),compressor=c.createDynamicsCompressor();sum.gain.value=.7;compressor.threshold.value=-11;compressor.knee.value=12;compressor.ratio.value=3.5;compressor.attack.value=.009;compressor.release.value=.14;sum.connect(compressor);compressor.connect(this.master);
  const N=2048,signal=new Float32Array(N),real=new Float32Array(101),imag=new Float32Array(101),strength=[1,.97,1.015,.985,1.02,.99,1.005,.965,1.025,.98];
  for(let i=0;i<N;i++){const cycle=i/N;for(let j=0;j<10;j++){const p=((cycle-j/10)%1+1)%1;signal[i]+=strength[j]*(Math.exp(-p*195)-Math.exp(-p*920))*(.84+.16*Math.cos(p*740));}}
  for(let n=1;n<real.length;n++)for(let i=0;i<N;i++){real[n]+=signal[i]*Math.cos(2*Math.PI*n*i/N)/N*2;imag[n]+=signal[i]*Math.sin(2*Math.PI*n*i/N)/N*2;}
  const source=c.createOscillator(),exhaust=c.createBiquadFilter(),exhaustGain=c.createGain(),body=c.createBiquadFilter();source.setPeriodicWave(c.createPeriodicWave(real,imag));source.frequency.value=950/120;exhaust.type='lowpass';exhaust.Q.value=.65;exhaust.frequency.value=800;body.type='peaking';body.frequency.value=170;body.Q.value=.8;body.gain.value=3;exhaustGain.gain.value=0;source.connect(exhaust);exhaust.connect(body);body.connect(exhaustGain);exhaustGain.connect(sum);source.start();
  const intake=c.createOscillator(),intakeGain=c.createGain(),resonator=c.createBiquadFilter(),air=c.createBiquadFilter();const ir=new Float32Array([0,0,0,0,0,0,0]),ii=new Float32Array([0,1,.37,.15,.07,.04,.018]);intake.setPeriodicWave(c.createPeriodicWave(ir,ii));intake.frequency.value=950/12;resonator.type='peaking';resonator.frequency.value=300;resonator.Q.value=.9;resonator.gain.value=5;air.type='lowpass';air.frequency.value=3400;air.Q.value=.45;intakeGain.gain.value=0;intake.connect(resonator);resonator.connect(air);air.connect(intakeGain);intakeGain.connect(sum);intake.start();
  const mechanical=c.createOscillator(),mechanicalGain=c.createGain();mechanical.type='sine';mechanical.frequency.value=950/30;mechanicalGain.gain.value=0;mechanical.connect(mechanicalGain);mechanicalGain.connect(sum);mechanical.start();
  this.lfaSound={source,exhaust,exhaustGain,body,intake,intakeGain,resonator,air,mechanical,mechanicalGain,sum,compressor};
 };
 a.update=function(){if(!this.ready||!this.lfaSound)return;const c=this.ctx,t=c.currentTime,q=this.lfaSound,rpm=clamp(s.rpm||0,0,9500),on=!!s.ignition&&!!s.started,load=clamp(s.throttle||0,0,1),outside=document.body.classList.contains('view-exterior')||document.body.classList.contains('view-engine'),target=(p,v,tc=.03)=>p.setTargetAtTime(v,t,tc);
  target(this.engineBus.gain,0);for(const name of ['windGain','roadGain','turboGain'])if(this[name])target(this[name].gain,0);
  const recording=this.useRecording&&this.engineSrc;target(this.recGain.gain,recording&&on?.7:0);if(recording){target(this.engineBus.gain,on?.75:0);target(this.engineSrc.playbackRate,Math.max(.25,rpm/4500),.05);}
  const live=on&&!recording,opening=clamp((rpm-2850)/400,0,1),rev=clamp(rpm/9000,0,1),cut=s.shiftTimer>0?.24:1;
  target(q.source.frequency,Math.max(3,rpm/120),.018);target(q.exhaust.frequency,500+rpm*(.13+opening*.19)+load*1400,.055);target(q.exhaustGain.gain,live?(outside?.19:.125)*(.25+.75*load)*(.8+.2*rev)*cut:0,.045);
  target(q.body.frequency,105+rpm*.018,.06);target(q.body.gain,4.2-opening*2,.08);
  target(q.intake.frequency,Math.max(12,rpm/12),.018);target(q.resonator.frequency,260+rev*390,.06);target(q.resonator.gain,3+load*4,.06);target(q.air.frequency,1400+rpm*.42,.045);target(q.intakeGain.gain,live?(outside?.06:.12)*(.12+.88*load)*(.4+.6*rev)*cut:0,.035);
  target(q.mechanical.frequency,Math.max(20,rpm/30),.03);target(q.mechanicalGain.gain,live?.012*(1-.45*load):0,.06);
  this.telemetry={kind:'LFA-72-degree-NA-V10',rpm,load,firingHz:rpm/12,cycleHz:rpm/120,exhaustBypass:opening,intakeResonanceHz:260+rev*390,synthesized:true};
 };
 a.startupFlair=()=>{s.lfaRevUntil=performance.now()+650;s.lfaRevTarget=1950;};a.crackle=()=>{};a.blip=()=>{s.lfaRevUntil=performance.now()+320;s.lfaRevTarget=Math.min(9000,(s.rpm||950)+2300);};
}
