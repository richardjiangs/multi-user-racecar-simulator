import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../workshop.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber'),hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

const papaya=u('orange'),defs=materials()+colors('orange','ffe2ad ff9631 fb5408 f03409 ac1b04 fe6411')+colors('tub','728392 354650 0c171f 111a22 070907 323e48');
const tub=u('tub'),amber='#ff840c';
export function exterior(){
 const opening='M354 224Q437 163 493 153L615 135 704 175 706 243Q631 291 429 276Z';
 const clear='M391 218Q509 98 625 146L666 185Q609 205 391 218Z';
 const canopy=p('M351 226C452 125 548 104 621 130Q659 144 694 188L647 207Q494 239 351 226Z'+clear,tub,'#788993',1,'fill-rule="evenodd"')+
 '<g data-door-glass>'+p(clear,smoke,'#050a0c',5)+p('M413 208Q510 127 586 138Q516 146 494 186Z','#d9f5ff47')+l('M527 142L508 209M613 144L639 193','#111a20',3)+'</g>'+
 l('M362 225Q524 232 677 196','#778b92',1.7)+channel('M410 202L456 156',4)+screw(409,202,3)+rivets([[435,222],[481,220],[520,216],[575,210],[625,202]]);
 const well=beyond()+p('M399 208L504 197Q566 178 640 191L679 148 710 155V277H380Z',carbon)+p('M377 218Q540 171 687 183L702 207 456 253Z',ledge)+channel('M398 233L609 221 681 204',7)+
 '<g data-fixed-backrest>'+p('M516 257L585 244 630 161Q670 147 677 173L648 211 642 249 614 271H514Z',carbon,'#87959e',3)+
 p('M521 249L571 243 617 178 653 169 607 255 559 262Z',hide,amber,1.7)+
 p('M610 173Q626 147 659 154L647 181 615 185Z',hose,'#667585')+badge(633,169,'McLaren','#f5f2e8',6)+
 p('M536 253L567 244Q596 216 609 223L609 248Q579 267 535 259Z',graph,'#879194')+seams('M540 253Q601 247 604 229',amber)+
 '<g data-webbing>'+channel('M637 186L562 250 528 246',9,'#e44c08',amber)+place(593,224,rotate(-40,r(-6,-7,14,13,1,alloy)+r(-5,-4,12,7,1,amber)))+c(565,248,8,alloy)+c(565,248,5,'#c1320d')+'</g></g>'+
 p('M390 216L456 195 482 201 465 216 399 240Z',graph)+tube('M451 215L501 209',9)+coupler(483,211,-9,11)+
 place(505,209,rotate(12,r(-7,-28,13,56,6,hose,'#82939e',2)+r(-10,-23,6,31,2,carbon)+times(4,i=>c(5,-19+i*10,2.4,[amber,'#95dcff','red','white'][i]))))+
 times(2,i=>place(435+i*14,248,rotate(19,r(0,0,9,19,2,alloy)+times(4,j=>r(2,2+j*4,6,1,0,black)))))+
 channel('M414 272Q566 274 671 244',9)+times(8,i=>place(466+10*i,262,screw(0,0,3)+c(0,-3,2,i===1?'red':alloy)));
 const deck=p('M72 331L196 245 340 213 604 208Q739 190 945 201L1092 223 1134 318 1142 352 999 358C1023 157 815 164 844 353L352 355C385 158 156 158 188 352L51 352Z',tub,'#192630',2)+
 p('M613 136L641 112 687 112Q746 158 1023 213L963 236 678 206Z',carbon,'#8899a4')+p('M638 118L677 117 824 184 716 175Z',tub)+
 p('M620 135L637 111H665L646 136Z',mesh,graph,3)+channel('M663 115V94',3)+l('M662 94V81','#bbcace',1.5)+
 p('M833 206L1028 176 1042 138 1051 140 1044 189 911 209Z',graph)+p('M933 145L1134 136 1142 164 1109 177 1075 154 963 158Z',carbon,'#6f828e')+l('M953 147L1118 140',amber,3)+
 p('M1074 149L1124 129 1148 133 1135 197 1101 181Z',tub,'#586978')+rivets([[1101,156],[1126,151],[1129,177]])+
 p('M1032 230L1121 231 1110 302 1027 331Z',mesh)+times(4,i=>p('M'+(1019+i*26)+' 328l19-22 7 45-24 4Z',graph,'#344550'))+
 rig(opening,well,canopy,channel('M378 226L530 218',5)+screw(521,220,4))+
 '<g data-lift-arm style="transform-origin:414px 227px;transform:scaleY(0);transition:transform .55s">'+channel('M452 227L362 139',6)+channel('M389 223L328 149',7)+tube('M435 222L345 145',3,'#c1cad4')+coupler(396,189,41,7)+rivets([[362,139],[328,149],[411,202]],4)+'</g>'+
 p('M333 229Q585 274 756 193L889 208 806 324 703 346 367 344Z',tub,'#5a7079')+
 p('M376 263Q610 283 847 212L804 303 664 321 453 309Z',black)+p('M403 262Q695 283 817 222L761 253 655 276Z',graph)+
 p('M361 325L657 309 789 272 829 328 812 348H349Z',carbon)+l('M376 331L683 319 786 287','#576873',1.5)+
 p('M45 349L182 342 186 357 356 354 830 341 849 363 348 365 316 352 45 359Z',graph)+l('M360 357L831 350',amber,4)+
 badge(604,298,'S O L U S   G T','#d2dadf',10)+
 p('M66 345C107 274 153 213 244 197Q316 183 438 222L407 226 345 339C373 176 159 170 185 351Z',papaya,'#ffb47b')+
 p('M79 345Q139 228 294 196Q185 221 153 333Z',mesh)+p('M260 203L385 216 315 217Z',black)+p('M354 243L429 227 391 301 352 329Z',graph)+
 l('M96 300Q164 200 298 197','#fff4db9c',2)+l('M123 267L181 230','#101521',9)+'<g data-ex-lamp>'+l('M124 267L178 231','#ddfaff',3)+'</g>'+
 p('M755 339Q814 175 947 194L1131 232 1071 242 1023 330 1007 355C1030 159 816 171 839 340Z',papaya,'#fb965a')+
 p('M801 266L843 229 824 322 784 332Z',carbon)+p('M987 207L1102 231 1011 229Z',mesh)+l('M812 257Q897 154 1030 215','#fff9e689',2)+
 '<g data-ex-tail>'+l('M1041 234L1125 231','#ff341b',4)+'</g>'+badge(1045,252,'VP1','#f7d5b0',10);
 const wheels=[267,924].map(x=>wheel(x,294,{spokes:10,spokeArt:p('M-5-10Q-5-40-17-58L-14-59Q-1-34 1-24L8-60H12L4-11Z',graph,'#c0cbd2',.95),caliper:r(28,-23,16,47,6,'#339bc6'),labelText:''})).join('');
 return svg('Solus GT · central monocoque and forward canopy',e(600,364,580,46,u('shadow'))+'<g data-ex-body>'+deck+'</g>'+runningGear(wheels,true,'GOODYEAR','#ecead5'),defs)
}
export function engine(){
 const half=p('M19 54L175 13 442 23 560 151 544 643 225 676 71 564Z',carbon,'#62707b',4)+p('M44 118L165 91 242 528 84 503Z',mesh,graph,9)+
 p('M230 56L368 22 490 132 404 518 230 572Z',graph)+
 times(5,i=>place(327,138+63*i,tube('M92 0Q-48 2-68 34C-104 98-12 '+(380-62*i)+' -48 '+(400-62*i),19,'#976648','#dfc59c')+coupler(77,0,0,20)))+
 p('M357 104L494 79 542 446 398 469Z',hose,'#adb3ae',4)+times(5,i=>place(389+i*8,139+i*69,r(0,0,71,38,8,ledge,'#73818e')+r(8,7,32,23,3,graph)+screw(60,18)+cable('M17 11L-16-1','#ef8120')))+
 loom('M342 72L389 455Q383 505 349 527')+channel('M145 47L314 470 504 579',19)+channel('M45 570L310 463',16)+
 place(193,539,rotate(65,r(-10,-109,20,212,6,alloy)+times(13,i=>r(-22,-75+12*i,44,8,4,papaya,black))+screw(0,87,11)))+
 r(218,532,105,128,18,alloy,black,5)+e(270,595,39,54,black,graph,8)+e(269,605,30,43,mesh)+
 rivets([[149,55],[331,485],[343,72],[380,415],[453,114],[480,260],[491,404]],6);
 const motor=mirror(half)+r(488,381,224,281,24,graph,black,7)+times(8,i=>r(501,447+i*24,198,9,3,alloy))+box(523,514,154,100)+
 mirror(times(5,i=>place(484,111+i*65,rotate(-9,r(-18,0,79,46,10,alloy)+coupler(21,22,0,42)))))+
 p('M461 14L739 14 682 214 699 400 641 463H559L501 400 518 214Z',carbon,'#84959c',6)+
 p('M476 22H724L693 100H507Z',mesh,graph,7)+l('M600 102V441',amber,6)+place(575,267,rotate(-90,badge(0,0,'McLaren','#f6f7f1',28)))+place(641,267,rotate(90,badge(0,0,'V10    5.2','#b5bdc0',19)))+
 mirror(rivets([[525,168],[520,315],[534,405],[548,485],[510,637]],5));
 const cover=mirror(p('M0 0H601V700H0Z',papaya)+p('M33 180Q264 54 438 26L533 635 233 670Z',carbon,black,7)+times(9,i=>p('M'+(120+14*i)+' '+(218+i*38)+'l290 -82 3 21-285 85Z',tub,'#7b878f',2)))+r(530,0,140,700,14,tub)+badge(600,354,'SOLUS GT','white',17);
 return svg('Solus GT · structural V10, intake, headers and transaxle',motor+'<g id="reviewEngineCover">'+cover+'</g>',defs,'0 0 1200 700')
}
