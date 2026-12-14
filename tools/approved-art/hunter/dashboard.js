
const vehicleFeatures=stageCar('Hunter','BRX · Vedacit / carbon','Prodrive · dual instruments and rally controls','front clamshell',387,600);
function drawCockpit(ctx,w,h,s,a,overview=false){
 const yellow='#ffc11e',q=raid(ctx,w,h,s,a,'hunter',overview,yellow),{P,R,C,T,bolt,plate,carbon,metal,dark,sw,speed,gear,rpm,leds}=q;
 P('M-678-78H159L271-126H443L485-56H968V43H-600Z',carbon,'#81858a',3);
 q.tube('M-244 389L-460-87H-609M612 488L922-98H1144',22);P('M-244 389L-460-87H-609M612 488L922-98H1144',null,'#dededc',13);
 plate(-107,-43,214,76,dark);R(-93,-31,186,55,3,yellow);R(-90,-22,47,44,1,'#2db151');T(gear,-66,11,34,dark,'center','bold');T(rpm,22,0,24,dark,'center','bold');T('RPM',72,-3,10,dark);R(-37,6,126,16,1,dark);T(s.strat.toUpperCase(),24,18,11);leds(-74,-34,14,11);
 plate(180,-115,265,133);
 for(let i=0;i<3;i++){
  const x=205+i%2*41,y=-72+Math.floor(i/2)*46;
  C(x,y,18,dark,metal,2);
  ctx.save();ctx.translate(x,y);for(let j=0;j<10;j++){ctx.rotate(.628);R(-1,-15,2,4,1,'#eee')}
  ctx.rotate([s.oilTempC/90,s.waterTempC/105,s.lateralG][i]);P('M0 2V-12',null,yellow,2);ctx.restore();
  T(['OIL','H₂O','G'][i],x,y+8,7)
 }
 sw('radio',247,-25,'PTT',s.radioLive,'#e9573b');
 plate(271,-105,132,112,dark);T(speed,336,-45,36,'white','center','bold');T('km/h',336,-31,9);
 R(282,-94,110,13,1,'#20486b');T('BRX    •    '+s.bbias.toUpperCase(),337,-84,9);
 T(q.trip+' km',337,-10,12,yellow);
 T('BRX',423,-63,13);T('T1+',423,-46,9);
 P('M173 24H450L474 232H157Z',carbon,'#737c80',3);q.switches(189,35,6,true);
 R(365,112,72,57,3,yellow);sw('lag',399,139,'ALS',s.antiLag,'#fa4d35');
 q.key('mode',182,182,111,32,'DRIVE MODE',false);q.key('aero',308,182,104,32,'VENTS',s.aeroAuto);
 q.stick(153,-29);q.book(467,-95,132,204,true);q.hose('M472 123L482 249');
 q.wheel(()=>{
 q.rim('#363a3e',131);
 P('M-132-20L-85-32H84L128-21V6L54 30L9 130H-8L-54 31L-131 7Z',metal,dark,3);
 P('M-82-30Q-38-41 76-34L91-10L85 18L29 72H-26L-81 19Z',q.shade,'#535961',2);
 for(let i of [-1,1]){C(105*i,-6,9,dark);bolt(i*68,-19);bolt(i*23,52)}
 T('prodrive',0,8,28,'#eef1f6','center','bold italic');P('M-50 14H55',null,'#3599c6',3);q.hit('horn',-65,-25,130,67,'Horn',true)
 });q.finish(-126)
}
