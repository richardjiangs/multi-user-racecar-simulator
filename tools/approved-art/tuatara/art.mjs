import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../workshop.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber'),hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

const silver=u('quicksilver'),red=u('oxblood'),chrome=u('steel'),defs=materials()+colors('quicksilver','d4dee4 8b9aa8 f6f9fa a5b6c3 465563 273441 85929b')+colors('oxblood','ff8780 dd2330 8d0817 3a050b b11a26')+colors('steel','ffffff 7a828b 384552 eef5f8 404956 161e23 a6b2bc');
const scarlet='#f03738';
function leather(){
 return '<g data-backrest>'+p('M584 276Q602 237 639 162L665 154 684 165 679 202 645 284Z',carbon,'#758089',2)+
 p('M593 276Q576 249 622 211L643 162Q669 156 673 172L638 214 611 274Z',red,'#550910',1.5)+
 p('M641 159Q654 146 676 154L670 182 649 190 630 179Z',hide,scarlet,1.5)+badge(654,171,'SSC','#f5e1d3',8)+
 p('M622 204L665 191 653 209 634 212 616 262 593 282 584 259Z',hide,'#ba1823',2)+
 seams('M629 208L600 266 603 278','#e03747')+times(4,i=>l('M'+(621-i*5)+' '+(220+10*i)+'l16 4','#3e4953',2))+'</g>'+
 p('M498 289L562 277 619 267 625 292 583 309 495 303Z',red,'#4f080d',1.5)+
 p('M494 296L564 284Q582 255 617 264L629 281 594 300 514 308Z',hide,scarlet)+
 seams('M501 298L565 289 593 267',scarlet)+r(562,293,19,4,2,alloy)+screw(602,285,4)+
 '<g data-webbing>'+channel('M656 189L537 289 601 299',8,'#231e24','#725859')+place(553,281,rotate(-35,r(-6,-7,15,14,2,chrome)+r(-4,-4,11,8,1,red)))+'</g>';
}
export function exterior(){
 const cut='M414 219Q497 150 588 130L658 130 746 196 698 240Q650 284 636 329L446 325Q418 293 414 219Z';
 const window='M451 214Q553 137 639 144Q681 164 698 188L616 204Z';
 const leaf=p(cut+window,silver,'#0c1119',2,'fill-rule="evenodd"')+'<g data-door-glass>'+p(window,smoke,'#060b12',5)+
 p('M470 207Q542 157 631 147L541 199Z','#c3ebff40')+l('M643 145L656 196','#152731',4)+'</g>'+
 p('M418 222Q545 210 724 185L734 197Q557 221 423 243Z',carbon)+
 p('M432 259L706 222Q658 257 636 321L453 313Z','#1b283961')+
 l('M431 254Q590 230 705 225','#f4ffff9d',1.6)+p('M449 294L681 248 634 327 457 325Z',graph)+
 l('M462 311L652 290',scarlet,2)+p('M642 221L684 211 671 224 645 225Z',black)+
 p('M443 217L425 191 436 186 455 213Z',carbon)+p('M397 181Q432 163 449 185L430 196 399 190Z',silver,black,2)+l('M403 189L443 190','#fffcf1',2);
 const inner=p('M427 228L716 193 667 255 630 320 459 313Z',hide,chrome,2)+
 p('M447 233L689 208 658 233 501 251Z',red)+channel('M541 244L661 224 642 243',7,'#a5afba','white')+
 p('M482 267L657 247 609 308 515 311Z',carbon,graph,2)+channel('M520 295L579 261 623 254',12)+
 c(483,278,24,mesh,chrome,3)+c(483,278,14,mesh,'#434f58')+seams('M480 240L624 222',scarlet)+
 times(3,i=>r(565+i*15,269-i*3,12,6,1,alloy))+rivets([[443,237],[655,250],[619,308],[516,298]]);
 const well=beyond()+'<g data-opposite>'+place(5,-16,inner)+place(-32,-6,leather().replace('data-backrest','data-far-seat').replace('data-webbing','data-far-belt'))+'</g>'+
 p('M403 205Q462 182 511 205L492 240 455 248 430 284Z',carbon,graph,3)+
 channel('M422 218L489 218 518 230',9)+r(470,213,19,27,4,glass,alloy)+times(4,i=>l('M474 '+(217+5*i)+'h11','#5ec6fb',2))+
 place(517,222,rotate(18,e(0,0,9,33,black,chrome,3)+r(-4,-30,10,58,4,hide,scarlet,2)+r(-9,-26,8,22,2,carbon)+c(3,0,4,chrome)+r(-5,-31,10,5,1,red)))+
 p('M473 243L569 267 622 259 613 284 504 268Z',ledge,alloy)+c(517,253,6,black,alloy)+
 times(4,i=>r(528+i*9,252+i*2,6,7,1,graph,alloy))+leather()+
 p('M412 296L601 307 677 279 667 326 454 338Z',carbon,black,2)+channel('M452 310L620 316',6)+r(503,308,79,11,1,chrome)+badge(543,317,'TUATARA',black,8);
 const body=p('M53 332L104 290Q177 181 294 198L399 210C498 162 550 121 623 123Q703 117 937 175L1123 201 1109 287 1150 344 1010 356C1013 140 818 189 836 354L355 351C363 161 155 163 185 355L63 347Z',silver,'#09141a',2)+
 p('M326 226Q561 110 616 124L663 129 461 222Z',glass)+l('M339 225Q541 115 634 126','#bac7d1',2)+
 p('M659 130L766 155 902 185 787 242 699 251 720 204Z',carbon)+
 p('M690 145Q801 159 985 187L1039 119 1098 142 1114 206 977 217Z',graph,'#1e242b',1.5)+
 p('M716 161L940 181 1039 119 1066 171 1117 202Q968 174 860 208Z',silver,'#86959e')+
 p('M763 173L920 190 820 203Z',mesh)+times(4,i=>l('M'+(827+i*14)+' '+(183+i)+'l-12 13','#10171a',3))+
 '<g data-ex-wing>'+p('M976 166L1137 176 1146 183 1057 184 1036 178Z',carbon,chrome,1.4)+l('M1040 175L1142 178',scarlet,2)+'</g>'+
 p('M998 216L1125 200 1113 265 1046 276Z',black)+p('M1044 226L1119 211 1104 251 1059 261Z',mesh)+
 '<g data-ex-tail>'+l('M1033 221L1124 206 1106 233','#ff191c',5)+l('M1051 230L1105 218','#ff6343',2)+'</g>'+
 p('M1020 284L1097 268 1090 301 1139 313 1160 355 1009 360Z',carbon,graph,3)+
 e(1101,297,23,14,black,chrome,3)+e(1107,296,14,10,mesh,'#91715d',2)+times(4,i=>p('M'+(1029+31*i)+' 357l9-35 11 29Z',graph))+
 p('M349 311L414 286 592 296Q661 256 761 213L866 213 788 331 844 358 354 361Z',carbon,graph,2)+
 p('M625 306L732 239 814 221 749 309Z',mesh,black,4)+p('M649 323L706 298 759 248 784 240 752 307Z',graph)+
 p('M682 222Q928 154 1009 210L1016 261Q948 167 831 233L775 264 812 224Z',silver)+
 l('M704 220Q902 160 1005 207','#dce8ef',2)+
 p('M347 345L437 327 647 323 821 306 730 348 358 358Z',graph)+l('M365 354L639 342 820 311',scarlet,3)+
 rig(cut,well,leaf,inner)+p('M129 268Q215 167 334 204L413 216Q338 227 277 211Q206 209 129 268Z',silver)+l('M180 226Q253 184 351 208','#f8fbfc',2)+
 p('M315 207Q365 206 417 215L423 272 380 322 353 328Q361 236 315 207Z',silver)+
 p('M378 261L420 237 413 286 378 331Z',carbon)+l('M366 240L399 229',black,3)+
 p('M59 328L115 276 220 227 165 264 147 271 171 307 181 354 42 362Z',carbon,'#23304b')+
 p('M69 311L115 275Q196 222 247 214L153 270Z',glass,black,2)+
 '<g data-ex-lamp>'+l('M104 284L149 261 206 233M124 278L149 269','#e1fbff',4)+'</g>'+
 p('M59 349L96 313 117 291 152 288 128 341Z',mesh,black,3)+p('M32 353L184 340 185 360 26 362Z',graph)+l('M31 359L175 352',scarlet,2)+
 p('M151 300L161 337 126 345Z',silver)+rivets([[55,356],[128,352],[385,333],[749,327]])+badge(391,250,'SSC',black,8);
 const wheels=[268,922].map(x=>wheel(x,294,{spokes:5,spokeArt:p('M-9-11L-13-57-5-60 1-32 12-59 21-56 8-10Z',carbon,chrome,1.6)+p('M-3-16L-8-49-2-25 13-50 4-16Z',graph),caliper:r(30,-24,18,48,7,red,black),labelText:''})).join('');
 return svg('SSC Tuatara · canopy, rear fins and active wing',e(590,365,578,38,u('shadow'))+farDoor(leaf)+'<g data-ex-body>'+body+'</g>'+runningGear(wheels,false,'MICHELIN',scarlet).replaceAll('ACR','CUP 2'),defs)
}
export function engine(){
 const turbo=c(0,0,88,black)+c(0,0,78,chrome,'#a18168',6)+c(0,0,56,black,hose,8)+
 '<g data-impeller>'+times(11,i=>rotate(360*i/11,p('M-5 0Q-27-39-3-50L12-47Q-18-38 4-9Z',alloy,'#bbc2cd',1)))+'</g>'+c(0,0,12,alloy)+times(10,i=>rotate(36*i,screw(0,-65,4)));
 const half=p('M21 0H600V700L149 662 32 477Z',carbon,graph,9)+p('M65 41L276 74 196 319 80 304Z',mesh,graph,10)+
 times(8,i=>channel('M91 '+(76+27*i)+'l108 16',8))+reservoir(286,87,'#936667')+box(341,57,74,87)+
 channel('M60 503L188 219 413 29',22)+loom('M316 103Q211 265 309 435L294 593',22)+
 times(4,i=>place(326,187+69*i,tube('M111 0Q-25-28-43 51L-78 '+(292-69*i),27,'#665040','#dab180')+coupler(78,0,0,28)))+
 tube('M132 432Q130 210 259 215L442 182',55,'#3f4852','#bac7ce')+coupler(241,214,-4,58)+coupler(153,298,-60,58)+
 tube('M225 520L257 588Q289 636 456 592',47,'#41352e','#bd926b')+place(186,463,turbo)+
 r(352,151,142,372,22,red,black,7)+r(367,167,107,340,13,carbon,chrome,4)+
 times(4,i=>place(392,214+81*i,r(-13,-25,80,41,6,ledge,alloy)+r(-8,-19,40,28,4,hose)+screw(52,-5)+cable('M6-5L-35-15  -76 8','#a42328')))+
 channel('M350 171V502',9,'#333e48','#8e9dab')+times(4,i=>coupler(350,207+i*83,90,12))+
 tube('M546 53Q451 37 463 113L498 217',58,'#687581','#c2d3da')+coupler(476,147,70,65)+
 cap(398,107,'#e5c269')+rivets([[113,382],[193,203],[365,162],[364,498],[392,44],[417,588]],6);
 const motor=mirror(half)+tube('M472 100Q477 37 541 43H659Q723 37 728 100',26,'#2c3037','#767c85')+mirror(coupler(534,42,0,28)+cable('M331 121L349 59 423 59','#c42924')+
 loom('M317 443L312 507 409 536 443 609')+cap(365,562,'#b4721b')+
 channel('M98 552L184 638 368 638',14)+rivets([[188,633],[291,633],[130,581]],5))+
 r(431,533,338,128,23,graph,alloy,4)+times(8,i=>r(458+i*37,548,21,88,4,carbon))+r(484,82,232,451,36,chrome,black,7)+
 p('M507 103H693L712 424 662 505H538L488 424Z',carbon,black,4)+times(7,i=>r(519,277+i*21,162,10,3,graph))+
 p('M555 126H645L638 197 600 227 562 197Z',red,chrome,5)+badge(600,181,'SSC','white',26)+badge(600,257,'T U A T A R A','#ebeeed',17)+badge(600,458,'5.9   TWIN TURBO','#d6d9db',14)+mirror(rivets([[508,120],[507,416],[563,483]],5));
 const hatch=mirror(p('M0 0H600V700H0Z',silver)+p('M49 0H567L496 669H214Z',carbon,graph,6)+times(7,i=>p('M'+(97+20*i)+' '+(92+79*i)+'l267 33 5 47-255-28Z',mesh,graph,5)))+
 p('M402 40H798L707 614H493Z',glass,chrome,5)+p('M422 60H744L478 315Z','#afc1ce2e')+badge(600,374,'S S C','white',28);
 return svg('Tuatara · twin turbo V8, charge pipes and compressor cutaways',motor+'<g id="reviewEngineCover">'+hatch+'</g>',defs,'0 0 1200 700')
}
