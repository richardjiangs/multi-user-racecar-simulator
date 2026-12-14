
const vehicleFeatures=stageCar('GR DKR Hilux','Toyota Gazoo Racing · GR DKR','GR · exposed shift tower and navigator station','bonnet',370,569);
function drawCockpit(ctx,w,h,s,a,overview=false){
 const red='#fc5a50',q=raid(ctx,w,h,s,a,'grhilux',overview,red),{P,R,C,T,plate,carbon,metal,dark,bolt,sw,gear,speed,rpm,leds,ice,gold}=q;
 q.tube('M-514 239L-237-128H179L264-63H728L925 166',24);P('M-483 231L-232-126H179L264-61H739L930 164',null,'#b7bec1',11);
 q.hose('M-192 120L-155-26H-98');q.hose('M319-24Q448-16 408 213');
 P('M-311 66L-202-102H127L180-67L178 57Z',carbon,'#5d6570',2);plate(-100,-41,200,86,dark);
 R(-86,-31,172,60,2,'#c2cfc0');T(gear,-58,15,38,dark,'center','bold');T(speed,0,10,26,dark,'center','bold');T('km/h',61,9,12,dark);T(rpm+' RPM',7,24,10,dark);leds(-67,-33,14,10);
 plate(-114,-119,234,37,dark);T('TOYOTA',-50,-94,16,'white','center','bold');T('GAZOO Racing',51,-95,11,red);
 plate(182,-124,196,141);R(193,-112,174,116,2,dark);leds(200,-102,17,10);
 T(s.strat.toUpperCase(),279,-75,19,gold);T('OIL',227,-49,11);T('WATER',280,-49,11);T('BRAKE',334,-49,11);
 [s.oilTempC,s.waterTempC,s.brakeTempC].forEach((v,i)=>{T(Math.round(v)+'°',227+53*i,-29,15,ice);R(207+53*i,-24,40,3,1,i===2?red:'#cfe26a')});
 T(s.bbias.toUpperCase()+'   •   '+q.trip+' km',280,-7,10);
 plate(196,23,188,213);q.switches(207,36,4);
 q.key('lag',206,197,75,28,'ALS',s.antiLag,false,red);q.key('mode',289,197,80,28,'MODE');
 q.stick(166,46);
 q.book(408,-116,142,200,true);q.book(560,-116,142,200,false,true);
 plate(424,110,272,82,dark);
 sw('radio',460,151,'PTT',s.radioLive,gold);sw('cool',505,151,'AIR',s.cool);T('G',617,160,26,'white','center','bold italic');R(630,130,32,37,1,'#dc2221');T('R',645,157,24,'white','center','bold italic');
 q.wheel(()=>{
 q.rim('#4b4946',136);
 P('M-130-10L-67-17L0-4L70-18L132-11L127 13L42 27L21 133H-23L-43 27L-127 11Z',q.shade,'#696f75',2);
 for(let j of [-1,1]){R(j*68-16,-6,32,13,6,dark,'#999');bolt(j*97,2)}
 for(let i=0;i<3;i++)C(0,64+20*i,8,dark,'#767a7f');
 C(0,0,48,'#af762b',dark,5);C(0,0,43,carbon,metal);
 for(let i=0;i<6;i++)bolt(36*Math.cos(i*1.047),36*Math.sin(i*1.047),3);
 R(-25,-14,50,28,2,dark);R(0,-14,25,28,1,'#db2820');T('G R',0,7,20,'white','center','bold italic');q.hit('horn',-33,-30,66,60,'Horn',true)
 });q.finish(-128)
}
