
const vehicleFeatures=stageCar('Raptor','Raptor T1+ · Performance blue / competition red','M-Sport · sequential lever and trip computer','front clip',389,602);
function drawCockpit(ctx,w,h,s,a,overview=false){
 const red='#ff643b',q=raid(ctx,w,h,s,a,'fordraptor',overview,'#51b9ff'),{C,R,G,P,T,metal,carbon,plate,bolt,gear,speed,sw,leds,ice,gold,rpm,dark}=q;
 P('M-530-55L-274-61L-178-95H95L172-51H864L946 129H-633Z',q.shade,'#575f65',3);
 q.hose('M69 59Q132 198 254 72');q.hose('M587 74Q573 203 423 232');q.tube('M-152 37L-302 217L-515 32',20);
 plate(-84,-36,169,70,dark);R(-71,-23,142,47,2,'#181a19');
 T(gear,-49,12,35,gold);T(speed,9,8,29,'white','center','bold');T('km/h',52,8,10);leds(-55,-28,12,10);
 plate(190,-129,212,116,dark);
 const rows=[['RPM',rpm,'SPD',speed],['H₂O',Math.round(s.waterTempC),'OIL',Math.round(s.oilTempC)],['FUEL',s.fuelKg.toFixed(1),'G',s.lateralG.toFixed(2)],['BRAKE',s.bbias.toUpperCase(),'MAP',s.strat.toUpperCase()]];
 rows.forEach((row,i)=>{let y=-116+24*i;for(let j=0;j<2;j++){let x=199+j*97;R(x,y,96,22,1,i===0?'#3b4d38':'#232b32','#667075');T(row[2*j],x+5,y+15,9,'#e3cc78','left');T(row[2*j+1],x+92,y+15,11,'white','right','bold')}});
 P('M187-13H396L439 184L423 238H166L156 181Z',carbon,'#7a8184',3);
 plate(217,-9,154,56,dark);R(238,4,89,29,2,'#759077');T(q.trip,282,25,19,dark,'center','bold');C(344,21,6,'#99f557');
 q.switches(208,57,4,true);R(382,59,37,115,6,gold);sw('mode',400,83,'MOD',false,gold);sw('aero',400,125,'AIR',s.aeroAuto,gold);T('M-SPORT',400,161,7,dark);
 q.stick(165,8);q.book(449,-111,145,205,true);q.book(603,-111,145,205,true,true);
 q.wheel(()=>{
 q.rim('#4a4d51');P('M-123-29L0-7L122-27V11L51 25L20 130H-24L-53 22L-126 8Z',metal,dark,4);
 P('M-85-37Q0-50 85-37L78 21L25 63H-24L-77 22Z',q.shade,'#4a525c',2);
 T('Ford',0,1,25,ice,'center','bold italic');T('P E R F O R M A N C E',0,15,7,red,'center','bold');
 q.hit('horn',-58,-31,116,64,'Horn',true);sw('radio',-97,-7,'PTT',s.radioLive,gold,true);sw('blip',96,-7,'REV',false,red,true);
 for(let j of [-1,1]){bolt(j*65,-24);bolt(j*13,48)}
 });q.finish(-129)
}
