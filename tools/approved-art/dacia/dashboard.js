
const vehicleFeatures=stageCar('Sandrider','Sandrider • forged carbon / oxide','Modular dash · twin navigator tablets','rear deck',405,600);
function drawCockpit(ctx,w,h,s,a,overview=false){
 const mint='#88b5a5',orange='#ff7741';
 const q=raid(ctx,w,h,s,a,'dacia',overview,mint),{P,C,R,T,plate,metal,dark,carbon,bolt,leds,rpm,gear,speed}=q;
 P('M-780-61H1160L957 61H-660Z',carbon,'#565f63',4);R(-765,44,1827,11,3,metal);
 for(let x of [-438,758]){R(x,88,329,68,4,'#3b524c');for(let j=0;j<32;j++)for(let i=0;i<5;i++)C(x+9+10*j,96+i*11,3,dark)}
 plate(-138,-116,278,222,dark);leds(-88,-104,17,11);
 T(speed,0,4,33,'#f7faff','center','bold');T('KM/H',64,0,11,mint);
 T(gear,-94,-72,31,orange);T(rpm+' rpm',-2,23,11);
 plate(148,-91,245,126,carbon);
 C(266,-28,48,dark,mint);C(266,-28,35,null,'#4b6461');C(266,-28,21,null,'#486266');
 C(266+Math.max(-40,Math.min(40,s.lateralG*24)),-28+(s.brake-s.throttle)*32,4,orange);
 T('G',266,-56,9);T('OIL  '+Math.round(s.oilTempC),190,-51,12);T('H₂O  '+Math.round(s.waterTempC),353,-51,12);T(s.strat.toUpperCase(),355,-19,10,mint);T(s.bbias.toUpperCase(),190,-19,11,mint);
 q.book(409,-121,121,198);q.book(537,-121,121,198,false,true);
 q.stick(174,73);plate(208,49,188,180);q.switches(219,61,4);q.key('lag',405,99,68,32,'ANTI-LAG',s.antiLag,false,orange);
 q.key('mode',405,140,69,32,'MODE');q.key('cool',405,181,69,32,'AIR',s.cool);
 q.wheel(()=>{
 q.rim();P('M-126 45Q-88 140 0 130Q88 140 126 45',null,'#729588',25);
 P('M-135-19H131V23H45L8 132H-9L-45 23H-135Z',carbon,'#646969',2);
 R(-87,-31,174,62,7,metal,dark,3);
 P('M-48-16H-19L0-3L18-16H49V-6H24L14 0L24 6H49V16H18L0 4L-19 16H-48V6H-25L-15 0L-25-6H-48Z',dark);
 for(let j of [-78,78]){bolt(j,-19);bolt(j,19)}
 q.hit('horn',-55,-24,110,48,'Horn',true);
 q.key('radio',-119,-19,29,38,'PTT',s.radioLive,true);q.key('aero',90,-19,29,38,'AIR',s.aeroAuto,true)
 });q.finish(-121)
}
