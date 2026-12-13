import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

const blue=u('blu'),lime='#ccde3a',defs=colors('blu','2f5181 719ace a2bbe1 557cae 243d62 16253b 253f69');
const fork=p('M-9-9L-4-6-2 2-1-9-3-9 0-15 3-9 1-9 2 2 4-6 9-9 6 3H-6ZM-6 4H6V6H-6ZM-2 7H2L4 11H-4Z','#c3d2ea');
export function exterior(){
 const rims=[275,919].map(x=>wheel(x,293,{spokes:10,spokeArt:p('M-4-10L-5-31-15-58-11-59-1-40 3-59 7-59 3-28 5-10Z',graph,black,1)+l('M-13-57L-2-28 0-11','#9aafc0',1),caliper:r(-44,-25,14,47,6,'#28588d'),labelText:'P I R E L L I    P   Z E R O'} )+c(x,293,65,'none',lime,1.3)+c(x,293,11,alloy,black,2)+c(x,293,7,'#a7b677',black,2)).join('');
 const door=p('M434 208L574 133Q640 116 707 145L759 182 712 246 688 302 449 312ZM461 202L579 139Q642 124 699 149L738 178Z',blue,black,1.6,'fill-rule="evenodd"')+p('M461 202L579 139Q642 124 699 149L738 178Z',smoke,'#0c151e',4)+
 l('M561 153L583 189 710 177 681 144M637 133L659 181',graph,3)+p('M480 196L580 141 607 137 547 190Z','#c9e4fd39')+
 p('M450 247L719 222 672 290 447 310Z',carbon,black,1.5)+p('M456 246L720 215 714 222 455 251Z',graph)+l('M459 249l7-1','#398964',5)+l('M466 248l7-1','white',5)+l('M473 247l7-1','#be3941',5)+
 place(602,266,fork)+r(671,194,25,5,2,graph)+screw(690,196,1.7)+p('M477 205L486 178 493 180 488 206Z',carbon)+p('M440 183Q447 157 499 173L493 185Z',blue,black,2);
 const wing=p('M950 200L1006 116 1023 115 997 201M1007 183L1070 107H1087L1046 194Z',carbon,black,3)+p('M936 92L1112 90 1131 110 1012 117 963 110Z',hose,black,4)+
 p('M1030 97L1114 87 1137 100 1130 160 1082 152Z',blue,black,2)+l('M1040 104L1115 94 1129 103','#a3bdd5',2)+label(1070,125,'MCXtrema',10,'#f6fcff','font-style="italic"')+screw(1119,137,3);
 return svg('MCXtrema • Blu Xtrema circuit aero, shark fin and race wing',e(604,365,587,48,u('shadow'))+
 p('M70 336L280 233 579 200 991 235 1106 322 762 334Z',black)+'<g data-far-door opacity="0">'+place(-13,0,door)+'</g><g data-ex-body>'+wing+
 p('M553 142L611 107 679 100 862 132 1029 125 998 188Z',graph,black,3)+p('M568 124L585 104 656 100 707 122Z',carbon,black,3)+r(586,109,33,8,2,black)+
 p('M77 332L100 264Q153 218 226 208L392 195 544 132Q628 100 749 133L864 163Q906 178 1020 178L1105 200 1121 270 1087 307 1008 331C1019 153 818 165 831 330L363 336C376 158 176 171 187 331Z',blue,'#091829',2.5)+
 p('M109 261Q184 219 258 205L398 194 449 210 313 214Q247 180 109 261Z','#c6e1fb75')+
 p('M377 198Q450 161 565 127L584 132 450 209Z',glass,'#152733',3)+l('M416 186L537 140','#deecff',2)+
 times(3,i=>place(339+i*21,198-i*2,p('M-9 1L8-4 18-3 8 3Z',black)))+
 l('M110 260Q189 215 241 212M369 308Q374 222 322 209','#bbcfe9',1.5)+
 p('M362 219L441 212 452 303 395 312Q394 253 362 219Z','#0b203964')+
 l('M442 212L454 310M821 229Q884 162 984 202','#202f44',1.5)+
 times(3,i=>place(382+i*17,231-i*2,p('M0 0l12-2-2 5-9 3Z',black,'#8daabc')))+
 p('M95 267L187 245 158 328 78 335Z',carbon,black,3)+p('M94 285L159 278 139 315 82 322Z',black)+
 '<g data-ex-lamp>'+l('M87 271L173 254 165 261','#ebf8ff',4)+'</g>'+
 p('M146 249L165 247 188 333 146 336Z',graph,black,2)+l('M62 335L192 336',carbon,13)+l('M65 340L186 341','#90abc0',2)+
 p('M719 155L814 178 852 206Q776 224 778 282L706 305 668 278Z',carbon,black,3)+p('M769 191Q795 222 717 293L686 283Z',black)+
 p('M777 171Q864 208 940 185L1021 196 942 191Q824 213 822 299L742 308Q811 234 777 171Z',blue)+
 blades()+birdcage(door)+
 p('M358 329L705 292 807 241 811 308 839 329 368 345Z',carbon,black,3)+l('M370 337L795 311 818 285',graph,5)+l('M692 318l73-5','#c34941',3)+
 p('M1026 211L1107 209 1124 269 1098 321 1006 342 1020 297Z',carbon,black,3)+
 '<g data-ex-tail>'+l('M1041 203L1104 207 1084 214','#fa362d',6)+'</g>'+l('M1032 210L1093 215',black,2)+
 times(4,i=>l('M'+(1045+i*19)+' 304l-10 27',black,8))+place(800,161,fork)+'</g>'+runningGear(rims,true,'PIRELLI',lime),defs+materials())
}
export function engine(){
 const turbo=place(294,354,c(0,0,75,graph,black,4)+c(0,0,59,alloy,black,2)+c(0,0,40,black)+times(14,i=>rotate(i*360/14,p('M0 0Q-13-15-6-37L1-38Q-5-19 5-5Z',alloy)))+screw(0,0,11)+times(8,i=>rotate(i*45,screw(0,51,4))));
 const half=p('M66 125L211 69 463 47 409 321 308 594 81 527Z',blue,black,5)+p('M142 134L384 82 327 250 246 521 110 504Z',carbon,black,4)+
 box(150,135,208,132)+times(8,i=>l('M159 '+(148+i*14)+'h186','#91abc6',2))+
 tube('M232 256Q181 360 306 407',44,graph,'#98aaba')+
 times(3,i=>place(401,202+i*86,tube('M93 5C-19-26 13 109-84 147',30,'#826545','#dad4ad')+
 r(39,-16,93,76,8,'#203b60',alloy,3)+r(54,4,45,26,7,hose)+screw(119,13)+screw(47,-3)))+turbo+
 tube('M305 424Q225 564 498 570',49,graph,'#c5ced2')+tube('M336 322C394 279 333 129 572 136',39,'#162734','#586a7d')+
 times(5,i=>l('M'+(413+i*14)+' 126l16 39',alloy,5))+tube('M414 484L710 624',18,alloy)+
 tube('M95 544L418 102',16,'#555d67','#dee4e7')+times(8,i=>screw(139+27*i,554+i*6,4));
 return svg('MCXtrema • twin turbo Nettuno V6 and charge coolers',
 p('M140 93L565 36H700L1056 98 1136 532 821 650H345L77 530Z',carbon,black,5)+mirror(half)+
 p('M499 194L565 74H635L701 194 686 421 637 490H563L514 421Z',carbon,alloy,5)+
 p('M548 131L574 84H626L655 131V362L600 419 548 362Z',blue,black,4)+
 times(7,i=>r(561,148+i*16,79,7,3,black))+place(600,309,'<g transform="scale(2.5)">'+fork+'</g>')+
 label(544,445,'NETTUNO',21,'white','font-weight="bold"')+box(521,509,157,112)+cap(452,449,'#ecc132')+reservoir(980,465,'#85a4df')+plumbing()+
 '<g id="reviewEngineCover">'+p('M128 120L571 46H640L1069 120 1088 553 800 639H407L99 553Z',blue,black,6)+
 mirror(times(10,i=>p('M211 '+(164+34*i)+'l263-40-10 24-242 39Z',carbon,black,3)))+p('M554 58H646L621 627H579Z',carbon,black,4)+place(600,265,fork)+'</g>',defs+materials(),'0 0 1200 700')
}

import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../workshop.mjs';
const hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
function birdcage(outer){
 const d='M436 207L569 134Q639 113 706 146L754 181 706 245 680 293 454 312Z';
 const liner=p('M446 220L535 174 696 153 735 202 687 295 467 299Z',carbon)+
 p('M529 186Q577 106 706 150L734 174Z',smoke)+
 channel('M465 267L702 150M534 176L675 282',7,'#233652')+
 r(471,262,68,21,8,'#b52e26',alloy,1.2)+r(497,262,12,21,1,alloy)+cable('M471 272L450 269','#e47932');
 const bucket=p('M556 262Q589 273 601 234L624 209 631 156Q663 130 699 166L674 212 652 257 632 284 558 283Z',carbon,graph,4)+
 p('M624 176Q639 140 676 156L664 186 678 200 663 220 644 183Z','#173154',black,3)+
 p('M619 154L654 154 652 179 614 179Q604 164 619 154Z',blue,black,2)+
 badge(633,169,'Sabelt','#eff7ff',8)+
 p('M623 184L657 191 651 215 616 260 593 248Z',hide,'#5b8eba',2)+
 r(625,191,22,9,3,black,alloy)+
 p('M621 207Q667 192 648 225L637 248 607 266 573 261Z',blue,black,2)+seams('M617 217Q644 202 643 219L608 260','#90cffe')+
 '<g data-webbing>'+l('M639 193L592 259',black,12)+l('M639 193L592 259','#e6cc41',8)+
 place(615,227,rotate(31,r(-6,-14,12,28,1,black,alloy)+rotate(-90,badge(0,2,'Sabelt','#ffdc57',6))))+'</g>';
 const tub=beyond()+
 '<g data-opposite>'+liner+'</g>'+
 channel('M455 253L588 181 694 153',7,'#1a2a3d')+
 p('M437 226L519 254 601 283 464 297Z',ledge,graph,2)+
 place(479,266,rotate(13,r(-27,-10,83,20,9,'#b83b2f',black,1)+r(6,-10,12,20,1,alloy)+screw(-21,0,4)))+
 
 p('M645 286L694 159 749 184 719 255 690 284Z',ledge)+
 channel('M524 153L653 137 688 154 658 248 700 281',10)+channel('M687 152L720 188 645 282',8)+
 p('M435 198L502 192 514 217 456 233Z',carbon,graph,2)+
 channel('M487 209L536 207',9)+coupler(517,209,0,13)+
 place(543,205,rotate(-14,r(-8,-23,15,46,4,carbon,alloy)+r(-2,-21,10,41,4,blue)+times(4,i=>c(1,-12+i*8,2,['#ffd34e','#47d9fb','#f34243','white'][i]))))+
 p('M491 241L552 225 585 238 547 264 502 259Z',carbon,graph,1.5)+
 times(5,i=>place(514+i*8,244-i*2,c(0,0,3,black,alloy)+c(0,0,1.6,i%2?'#ffb428':'#4fd5ff')))+
 '<g data-fixed-backrest>'+bucket+'</g>'+p('M550 251L587 264 638 247 643 270 604 288 536 284 515 263Z',blue,black,2)+
 p('M584 265Q630 260 631 278L518 291 511 259Z',carbon,black,2)+
 channel('M456 249L557 280 682 279 711 192',8,'#273b57')+
 c(594,264,8,alloy,black)+c(594,264,4,'#e64f31')+
 p('M447 295L694 276 684 303 452 317Z',carbon,graph,3)+
 l('M493 303L672 288',alloy,4)+place(577,299,rotate(-5,r(-44,-8,88,13,2,black)+badge(0,1,'M C X t r e m a','#d6e5f5',9)))+
 r(701,216,15,18,3,alloy)+r(706,217,7,12,1,black)+rivets([[472,300],[665,289],[675,282],[698,203],[684,170],[651,141]]);
 const back=p('M445 306L687 297 711 245 751 181 766 188 727 250 694 312 451 319Z',ledge,'#788ba2',1.4)+
 r(690,267,16,15,2,alloy)+r(695,271,6,8,1,black)+l('M537 312L609 307',alloy,2)+rivets([[505,311],[657,303],[721,247],[747,206]]);
 return rig(d,tub,outer+seams('M457 301L664 288 706 231','#7293ad')+l('M475 233L676 205','#c4ddff77',2)+rivets([[473,191],[533,161],[651,130],[704,147],[680,183],[610,189]],1.6),back)
}
function blades(){
 return p('M70 325L100 283 149 275 141 313Z',mesh,black,2)+
 l('M105 262Q177 206 281 213L353 207','#d5ecff',1.6)+l('M103 265L174 246',alloy,3)+
 times(8,i=>l('M'+(101+8*i)+' '+(267-i*1.9)+'v4','#9acfff',1.8))+
 channel('M86 326L153 273',2)+l('M165 287L178 321',graph,4)+
 p('M728 226L786 202Q794 254 726 291Z',mesh)+l('M774 195L782 201Q769 259 735 275','#859fc2',2)+
 p('M806 198L882 190 863 196 827 226Z',graph)+
 p('M1034 221H1104L1110 284 1022 302Z',mesh)+e(1052,261,18,20,graph,alloy,2)+e(1054,262,14,17,black)+
 times(9,i=>l('M'+(1033+i*9)+' 201l-4 6','#df5559',1.4))+
 times(4,i=>p('M'+(1039+i*20)+' 301l15-6-8 36-11 5Z',carbon,black,2))+
 c(845,194,11,graph,black)+c(845,194,7,alloy)+screw(845,194,4)+
 rivets([[168,277],[153,256],[103,333],[386,335],[786,313],[956,171],[1006,133],[1108,186]],2);
}
function plumbing(){
 const side=loom('M148 315L111 291 98 202Q101 120 193 119L340 104 401 190 416 399Q419 475 370 492',12)+
 cable('M441 189Q469 165 448 143L374 86 273 93 239 118','#c2933b')+
 coupler(232,272,110,44)+coupler(305,452,98,49)+coupler(421,562,10,50)+coupler(371,188,-61,40)+
 channel('M115 362Q157 267 206 301L229 365',9,'#938475')+
 times(3,i=>place(428,204+i*86,r(22,3,43,24,5,carbon,black)+r(28,6,11,17,2,'#9aabb5')+cable('M30 15L10 14 5 48 -11 56','#5286bb')+screw(61,15,3)))+
 r(437,201,8,228,3,alloy)+
 p('M158 396L225 434 199 505 125 491Z',carbon,alloy,3)+c(183,452,28,alloy,black,3)+
 c(183,452,16,graph,black)+times(6,i=>place(183,452,rotate(i*60,screw(0,21,3))))+
 r(499,558,37,54,5,carbon,alloy,3)+r(472,549,17,41,3,alloy)+
 rivets([[119,183],[162,309],[385,199],[409,357],[511,570],[520,602]],5);
 return mirror(side)+cable('M624 470L614 485 709 505 820 492 882 451','#b16b3c')+
 r(511,395,19,58,5,alloy)+r(670,395,19,58,5,alloy)+badge(599,482,'M A S E R A T I','#e7e3d2',10)+
 mirror(r(94,272,39,43,8,graph,black,3)+c(138,315,14,alloy,black,3)+screw(138,315,8)+r(210,104,51,25,4,graph,black,2)+screw(240,116,5))+r(129,180,103,42,6,carbon,graph,3)+badge(180,198,'CORSE','#e7e6e2',15)+badge(180,214,'V6  •  90°','#bdd5e7',10)
}
