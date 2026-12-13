import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

const pearl=u('pearl'),lime='#ddec27',defs=colors('pearl','717f87 f5f7f1 b3c0c2 e8eae6 a0aeb5 646e73');
const cat=(col)=>p('M0 21L18 3 55 0 80 25 77 59 50 94 63 39 44 24 55 59 29 88 39 55 21 62 11 49 32 40 7 38 0 28 27 24 22 17Z',col);
export function exterior(){
 const tyres=[267,925].map(x=>wheel(x,295,{spokes:9,spokeArt:p('M-6-12L-11-57-6-58 1-36 7-59 11-57 4-12Z',graph,black,1)+l('M-9-56L-3-11','#bdc6c8',1.4),caliper:r(30,-26,14,48,5,lime),labelText:'MICHELIN'} )+c(x,295,64,'none','#979794',2)+c(x,295,9,alloy,black,3)).join('');
 const glazing=p('M450 198Q497 147 555 144L621 140 690 172 611 194Z','#0e243d77',black,4)+p('M474 188L554 148 581 147 531 188Z','#ccf5ff44')+l('M570 143L568 192M623 141L670 176',black,4)+
 p('M574 158L619 152 644 173 577 183Z','none','#728388',1.2)+times(5,i=>screw(576+15*i,184-i*2,1.5));
 const door=p('M426 217L489 154 583 132 625 133 713 173 679 241 574 272 498 268ZM450 198Q497 147 555 144L621 140 690 172 611 194Z',pearl,black,2,'fill-rule="evenodd"')+glazing+
 p('M441 218L676 192 628 245 518 269 482 256Z',black)+place(478,207,'<g transform="scale(.56)">'+cat(lime)+'</g>')+
 p('M555 256L634 198 657 198 597 249 628 216Z',pearl)+
 l('M480 211L463 172 450 170',black,6)+p('M416 157L460 153 473 168 424 175Z',lime,black,2)+r(658,190,24,5,2,black);
 const fin=p('M555 130L586 97Q670 106 799 148L1019 154 1033 194 749 182Z',carbon,black,3)+
 p('M666 122L830 161 876 158 903 186 830 173Z',lime)+place(621,122,rotate(12,label(0,0,'TotalEnergies',15,'white','font-weight="bold"')))+
 r(544,99,62,14,4,black,lime,2)+l('M562 101L567 65M571 102V84',black,2);
 const rear=p('M940 197L1016 103H1032L986 188 1066 112H1083L1039 205Z',carbon,black,3)+p('M974 97L1142 87 1128 108 1001 121Z',hose,black,3)+
 p('M1051 98L1145 85 1141 167 1108 161Z',carbon,black,3)+place(1085,99,'<g transform="scale(.47)">'+cat(lime)+'</g>')+l('M1072 97l64-9',lime,3);
 const body='M43 332L78 253Q178 183 264 192L370 195 488 144Q562 106 639 130L768 184 933 170 1107 191 1130 246 1099 326 1011 333C1020 167 830 165 839 335L354 336C365 164 164 167 181 336Z';
 return svg('2024 9X8 • number 94, fixed wing and lion livery',e(598,367,594,45,u('shadow'))+
 p('M59 334L211 263 925 207 1114 325 674 340Z',black)+'<g data-far-door opacity="0">'+place(-23,3,door)+'</g><g data-ex-body>'+rear+fin+
 p(body,pearl,black,2)+p('M55 329L78 254 167 232 153 318 178 336Z',carbon,black,2)+l('M33 337L182 341',black,12)+l('M43 334L166 337',lime,3)+
 p('M98 243L225 194 347 195 262 205 214 205 149 249Z',graph)+
 place(192,201,'<g transform="rotate(-16) scale(.32)">'+cat(lime)+'</g>')+
 '<g data-ex-lamp>'+times(3,i=>l('M'+(106+i*18)+' '+(254-i*4)+'l-20 54','#e5fcff',6))+'</g>'+
 p('M283 195L409 178 475 157 449 206 378 222Z',black)+times(5,i=>l('M'+(322+i*16)+' 196l23-5',graph,3))+
 p('M372 201Q462 133 546 136L473 205Z',glass,black,3)+l('M394 192L507 147',black,3)+
 p('M327 214L471 203 734 177 910 194 815 333 355 335Z',carbon,black,2)+
 p('M697 168L876 194 759 216 697 238 676 201Z',black)+l('M700 180L764 179 860 193',lime,3)+
 hypercell(door)+
 p('M363 235L456 224 507 273 490 327 375 325Z',pearl,black,2)+
 times(3,i=>l('M'+(386+i*13)+' 245l-9 56',black,6))+
 p('M475 296Q645 258 753 218L925 178 871 210 796 290 675 334H497Z',pearl,'#566369',2)+
 p('M593 329L706 251 817 216 745 269 801 246 746 303Z',black)+
 place(712,248,'<g transform="rotate(-22) scale(.85)">'+cat(lime)+'</g>')+l('M534 324L684 266 639 303 778 223',lime,7)+
 r(497,269,74,61,3,'#c52332','#ddd',2)+label(506,311,'94',45,'#fff','font-weight="900"')+r(497,314,74,16,1,'white')+label(523,326,'WEC',11,black,'font-weight="900"')+
 label(614,261,'9X8',23,black,'font-weight="bold" transform="rotate(-18 614 261)"')+
 p('M353 332L761 319 825 299 837 338 359 347Z',carbon,black,3)+l('M367 342L818 332',lime,2)+
 p('M851 191L969 175 1108 190 1123 221 1042 224 970 202Z',graph)+
 place(956,181,'<g transform="scale(.53)">'+cat('#f1f3ea')+'</g>')+p('M1040 214L1119 214 1129 303 1091 334 1012 337 1011 281Z',carbon,black,3)+
 '<g data-ex-tail>'+times(3,i=>l('M'+(1069+i*16)+' 203l-11 32','#ff3e29',6))+'</g>'+
 times(5,i=>p('M'+(1018+21*i)+' 304l22-4-8 43-12-2Z',black))+racework()+'</g>'+runningGear(tyres,true,'MICHELIN','#edeedb'),defs+materials())
}
const whiteInk='#eff2ef';
export function engine(){
 // Rear bay, with the high voltage feed heading forwards behind the bulkhead.
 const frame=p('M50 141L347 62 475 103 390 587 85 529Z',carbon,black,6)+p('M69 139L366 57 360 84 100 191V510L49 506Z',pearl,black,4)+
 p('M80 125L102 115 74 303 54 291Z',lime)+
 place(153,151,rotate(7,r(0,0,182,278,7,graph,alloy,5)+times(22,i=>l('M8 '+(13+12*i)+'h166','#0b1017',6))+times(10,i=>l('M'+(11+i*18)+' 8v264','#808789',2))))+
 tube('M209 455L381 465 458 391',22,'#171a1d','#aab4bd')+place(222,478,rotate(-18,r(-15,-14,216,28,7,alloy)+times(12,i=>p('M'+(i*13)+'-18l10 37', 'none',lime,6))))+
 tube('M402 147Q220 120 287 294L360 331',41,graph)+
 place(370,327,c(0,0,64,alloy,black,5)+c(0,0,47,graph)+times(10,i=>rotate(i*36,screw(52,0,4)))+c(0,0,27,hose,'#977853',6))+
 times(3,i=>place(441,177+i*81,
 tube('M62 9Q-11-9-34 88L-63 135',23,'#9d7962','#e8c7a3')+r(-10,-21,97,59,11,graph,black,4)+screw(4,9)+screw(72,9)+r(20,-11,36,37,4,carbon)))+
 tube('M382 360Q384 516 540 549L550 613',53,'#776357','#dfc19c')+
 tube('M138 555L439 107',16,'#252931','#d4d5d7')+tube('M138 555L501 551',16,graph)+
 times(7,i=>screw(156+39*i,575,5));
 return svg('9X8 rear compartment • longitudinal twin-turbo V6, dampers, cooling and HV lines',
 p('M313 41H887L1141 162 1112 558 782 655H413L82 549 61 125Z',carbon,black,5)+mirror(frame)+
 r(382,45,432,82,14,graph,black,5)+box(439,53,325,68)+
 p('M513 123H689L708 320 657 454H545L492 320Z',carbon,alloy,4)+
 p('M546 124H654L677 284 639 399H561L523 284Z',black,'#555d65',3)+
 times(3,i=>p('M'+(581+i*28)+' 167h15l-33 115-6-21Z',lime))+
 label(540,310,'PEUGEOT',24,whiteInk,'font-weight="bold"')+label(563,337,'SPORT',19,lime,'letter-spacing="2"')+
 times(2,i=>place(i*23,0,tube('M309 54L307 119Q310 155 372 154L413 153',15,'#e56c20','#ffbf69')+r(398,140,23,24,3,black)))+
 box(510,456,180,106)+times(2,i=>place(549+i*102,617,e(0,0,34,27,alloy,black,5)+e(0,0,27,21,black,'#83694c',4)))+
 cap(735,413,lime)+reservoir(909,110,'#c4d3d5')+hybridServices()+
 '<g id="reviewEngineCover">'+p('M108 126L491 51H709L1092 126 1051 531 788 602H412L149 531Z',pearl,black,7)+
 mirror(p('M142 154L412 86 322 538 201 505Z',carbon)+times(8,i=>l('M208 '+(182+38*i)+'l114-32',graph,18)))+
 p('M494 55L600 29 706 55 649 587H551Z',carbon,black,5)+place(545,206,'<g transform="scale(1.4)">'+cat(lime)+'</g>')+label(547,442,'94',96,whiteInk,'font-weight="900"')+'</g>',defs+materials(),'0 0 1200 700')
}

import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../workshop.mjs';
const hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
function hypercell(panel){
 const hole='M427 216L489 154Q538 125 625 133L707 174 678 232 570 268 500 266Z';
 const rim=p('M488 247L615 134 666 166 645 231 599 267Z',carbon,black,2)+
 channel('M492 167Q610 109 678 160L698 180 650 250',9)+
 channel('M688 178L627 176 635 237',7)+
 p('M655 160L703 173 684 206 649 217Z',mesh,graph,2)+
 times(6,i=>l('M'+(654+6*i)+' 174l-4 21',graph,1.7))+
 rivets([[656,166],[682,181],[679,209],[666,223],[619,141],[511,159]]);
 const padding=p('M551 236L567 196 564 154 592 142 625 142 643 176 607 248Z',hide,black,3)+
 p('M555 158Q566 141 592 144L615 155 609 179 553 177Z',carbon,graph,2)+
 p('M555 156L590 148 602 171 561 172Z',black,lime,1.6)+badge(579,165,'9X8','#fafde0',10)+
 p('M577 181L614 178 626 207 605 228 574 235Z','#485450',black,2)+
 p('M584 191L604 186 608 206 583 219Z',carbon)+r(580,180,17,7,2,black,alloy)+
 '<g data-webbing>'+l('M592 184L557 235',black,11)+l('M592 184L557 235',lime,8)+
 place(575,208,rotate(32,r(-6,-8,12,18,2,alloy)+r(-4,-5,8,10,1,black)))+'</g>';
 const cockpit=beyond()+'<g data-opposite>'+p('M457 211L538 147 628 138 661 186Z',glass)+p('M437 231L622 185 675 246 520 285Z',ledge)+
 l('M496 200L644 178',alloy,3)+times(3,i=>channel('M'+(522+19*i)+' 191l-15 45',4))+'</g>'+rim+
 p('M425 211L486 185 494 197 475 230 438 243Z',mesh,black,3)+
 r(470,180,17,16,2,graph,black)+r(481,182,5,10,1,lime)+channel('M469 203L508 200',8)+
 place(513,197,rotate(-17,r(-8,-17,17,37,4,carbon,alloy,2)+r(-6,-10,8,16,2,black,lime)+times(5,j=>c(6,-10+j*5,1.8,['#ff6c62',lime,'#26c7ff','white','#ff8833'][j]))))+
 '<g data-fixed-backrest>'+padding+'</g>'+
 p('M505 231Q539 252 609 214L614 239 551 260 493 252Z',graph,black,2)+p('M552 235L598 214 611 217 579 242Z',carbon)+
 c(558,234,8,black,alloy)+c(558,234,4,'#d72a27')+
 loom('M453 214Q462 235 498 236T543 251',5)+
 p('M450 231L499 245 579 244 691 211 678 246 557 275H497Z',carbon,graph,2)+
 l('M470 241L507 257H575L669 225',lime,2)+badge(535,254,'PEUGEOT',whiteInk,8)+
 place(655,222,rotate(-22,r(-13,-10,26,16,3,alloy)+r(-8,-5,16,8,1,black)))+
 rivets([[504,263],[518,264],[579,253],[617,239],[672,218]],1.6);
 const seal=p('M498 262L565 265 672 231 704 172 718 174 687 246 575 276 490 273Z',ledge,graph,1.6)+
 l('M556 273L676 238',lime,1.6)+r(657,236,19,8,1,alloy)+r(662,238,10,4,0,black)+
 rivets([[509,268],[538,270],[695,204],[704,189],[596,260]],1.4);
 return rig(hole,cockpit,panel+times(6,i=>screw(501+i*24,150-Math.sin(i*.62)*14,1.3))+l('M465 200L662 179','#b9cfdd',1)+
 p('M647 202L656 197 672 203 663 215 645 228 656 208Z',lime),seal)
}
function racework(){
 return p('M65 321L93 254 165 240 140 320Z',mesh,black,2)+
 p('M119 232Q192 186 260 198L288 204 239 202 167 222Z',pearl)+
 p('M177 220L216 209 203 217 184 222Z',carbon)+l('M62 325L152 322 164 302',graph,4)+
 times(3,j=>place(108+18*j,253-4*j,l('M0 0l-20 56','#57777b',11)+times(7,i=>l('M'+(-3*i)+' '+(8*i)+'l-2 6','#eaffff',5))))+
 p('M328 219L387 191 405 191 367 217 408 200 377 236Z',pearl)+
 p('M380 228L421 201 431 209 427 231Z',carbon)+
 place(419,269,rotate(15,r(-9,-10,18,49,2,'#172228')+badge(0,0,'HY',lime,8)+times(3,i=>l('M-6 '+(8+i*7)+'h12',lime,3))))+
 label(447,313,'Capgemini',8,black)+badge(612,316,'SPORT',black,8)+
 p('M754 183L833 176 789 198 754 205 776 188Z',lime)+p('M704 197L730 184 775 192 718 205Z',mesh)+
 r(704,160,34,13,2,black)+times(3,i=>c(710+i*11,166,3,i===0?lime:'#405257'))+
 l('M940 182L965 196 994 199',alloy,2)+l('M1043 217L1106 222',graph,3)+
 p('M1008 238L1060 232 1092 247 1102 282 1035 305Z',mesh)+
 label(1027,269,'PEUGEOT',13,whiteInk,'font-weight="bold"')+badge(1058,283,'SPORT',lime,8)+
 times(6,i=>l('M'+(1003+i*18)+' 305l-10 29',graph,3))+
 rivets([[834,305],[825,324],[493,329],[384,332],[1072,115],[1117,104],[66,335]],2);
}
function hybridServices(){
 const tie=channel('M205 456L81 497 78 224',16,'#191f27')+
 place(125,469,c(0,0,42,graph,black,4)+times(5,i=>rotate(i*72,screw(0,32,4)))+c(0,0,21,alloy,black,3)+c(0,0,10,darkNut))+
 coupler(287,451,-17,44)+coupler(388,402,-21,26)+
 times(3,i=>place(443,159+i*81,r(26,9,22,22,4,graph,black)+r(31,14,10,10,1,'#bc8c56')+cable('M35 19L11 23-8 15-38 12','#495f7c')))+
 loom('M419 429Q400 365 403 291L405 149Q409 109 474 97',12)+
 cable('M141 470Q223 536 353 493L373 458','#b07154')+
 channel('M108 314L140 304 168 377 194 395',12)+
 times(4,i=>r(245+i*20,563,12,32,4,graph,black,2))+
 l('M267 604L401 625 510 621',alloy,5)+
 rivets([[379,454],[424,432],[147,226],[409,147],[247,578],[304,590]],4);
 return mirror(tie)+r(319,142,86,30,2,graph,black)+times(4,i=>r(329+i*18,142,5,30,1,alloy))+
 r(544,466,112,61,4,carbon,graph,3)+badge(600,490,'P E U G E O T','#e2e5e7',11)+badge(600,514,'HYBRID4',lime,12)+
 times(2,i=>place(549+i*102,569,r(-31,-7,62,16,2,alloy,black,2)+times(3,j=>r(-16+j*13,-5,5,10,0,graph))))+
 rivets([[559,545],[639,545],[437,64],[763,64],[645,121],[557,121]],4)
}
const darkNut='#141920';
