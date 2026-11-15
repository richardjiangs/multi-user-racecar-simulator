// JV6 synthesis: six four-stroke pressure pulses per 720 degrees, separate
// exhaust banks and damped turbo/intake orders. This is synthesis, not a recording.
function installXJ220Audio(app){
 const a=app.audio,s=app.state,init=a.init.bind(a);const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
 a.init=function(){if(this.ready)return;init();if(!this.ctx)return;const c=this.ctx;for(const q of this.oscs||[])try{q.o.stop();}catch{}this.oscs=[];this.engineBus.gain.value=0;
  const bus=c.createDynamicsCompressor();bus.threshold.value=-12;bus.knee.value=9;bus.ratio.value=5;bus.attack.value=.006;bus.release.value=.15;bus.connect(this.master);
  const makeBank=(bank)=>{const N=1024,signal=new Float32Array(N),real=new Float32Array(65),imag=new Float32Array(65);for(let i=0;i<N;i++){const cycle=i/N;let v=0;for(let j=0;j<3;j++){const phase=((cycle-j/3-bank/6)%1+1)%1;v+=(1-j*.045)*Math.exp(-phase*125)*(1-Math.cos(phase*690));}signal[i]=v;}
   for(let n=1;n<65;n++)for(let i=0;i<N;i++){real[n]+=signal[i]*Math.cos(2*Math.PI*n*i/N)/N*2;imag[n]+=signal[i]*Math.sin(2*Math.PI*n*i/N)/N*2;}
   const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),pan=c.createStereoPanner();o.setPeriodicWave(c.createPeriodicWave(real,imag));o.frequency.value=7;f.type='lowpass';f.Q.value=.55;f.frequency.value=1200;g.gain.value=0;pan.pan.value=bank?.23:-.23;o.connect(f);f.connect(g);g.connect(pan);pan.connect(bus);o.start();return{o,f,g};};
  const banks=[makeBank(0),makeBank(1)],turbo=[];for(let i=0;i<2;i++){const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type='sine';o.frequency.value=950+i*42;f.type='bandpass';f.frequency.value=2100;f.Q.value=.8;g.gain.value=0;o.connect(f);f.connect(g);g.connect(bus);o.start();turbo.push({o,g});}
  const sub=c.createOscillator(),subGain=c.createGain();sub.type='sine';sub.frequency.value=45;subGain.gain.value=0;sub.connect(subGain);subGain.connect(bus);sub.start();this.xjSound={banks,turbo,sub,subGain,bus};
 };
 a.update=function(){if(!this.ready||!this.xjSound)return;const c=this.ctx,t=c.currentTime,q=this.xjSound,rpm=clamp(s.rpm||0,0,7500),on=!!s.ignition&&!!s.started,load=clamp(s.throttle||0,0,1),boost=clamp(s.boostBar||0,0,1.3),outside=document.body.classList.contains('view-exterior')||document.body.classList.contains('view-engine'),target=(p,v,tc=.035)=>p.setTargetAtTime(v,t,tc);
  target(this.engineBus.gain,0);for(const name of ['windGain','roadGain','turboGain'])if(this[name])target(this[name].gain,0);
  const record=this.useRecording&&this.engineSrc;target(this.recGain.gain,record&&on?.8:0);if(record){target(this.engineBus.gain,on?.7:0);target(this.engineSrc.playbackRate,Math.max(.25,rpm/3000),.08);}
  const level=on&&!record?(.038+.11*load)*(.7+.3*clamp(rpm/3000,0,1)):0;
  q.banks.forEach((b,i)=>{target(b.o.frequency,Math.max(4,rpm/120)*(1+(i?.00045:-.00045)),.045);target(b.f.frequency,(outside?1000:680)+rpm*.29+load*800,.08);target(b.g.gain,level*(i?.93:1),.06);});
  q.turbo.forEach((b,i)=>{target(b.o.frequency,900+boost*1900+rpm*.12+i*61,.22);target(b.g.gain,on&&!record?.004*boost*load:0,.1);});target(q.sub.frequency,Math.max(24,rpm/20),.05);target(q.subGain.gain,on&&!record?.012+.018*load:0,.08);
  this.telemetry={kind:'XJ220-JV6-six-pulse-twin-turbo',firingHz:rpm/20,rpm,load,boost,synthesized:true};
 };
 a.startupFlair=()=>{};a.crackle=()=>{};a.blip=()=>{};
}
