import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate} from '../parts.mjs';
const black='#070c12',silver=u('alloy'),white=u('arctic'),navy=u('midnight'),gold='#e8c385',glass=u('glazing');
function monogram(x,y,size){
 return place(x,y,label(-size*.49,-size*.05,'R',size,'#e6e8ec','style="font-family:serif"')+label(-size*.22,size*.36,'R',size,'#ecf2f5','style="font-family:serif"'))
}
function rim(x){
 return wheel(x,296,{spokes:9,spokeArt:p('M-6-19L-13-57Q-7-62 8-58L5-20Z',silver,'#414c52')+p('M-12-56L-5-56-3-24-6-22Z','#eff3ee')+l('M5-53L1-24','#56636a',2),caliper:r(24,-24,18,50,6,'#4b5c6d'),labelText:'CONTINENTAL'})+
 place(x,296,c(0,0,25,silver,black)+c(0,0,20,black,'#e8f1ff',2)+monogram(0,4,15))
}
const handle=(x,y)=>place(x,y,e(0,0,25,6,'#081520')+r(-20,-6,40,8,4,silver,'#182539')+l('M-17-4H16','#fff',2));
export function exterior(){
 const outline='M48 301L52 179Q55 161 73 159L371 135Q399 131 434 104L505 65Q551 47 788 54Q830 56 875 74L1019 129 1134 141Q1156 144 1154 165L1161 293 1128 317 1048 323C1057 172 870 176 876 323H323C327 168 140 185 151 322L61 311Z';
 const front='M398 143L516 76Q559 65 640 65L641 306H410Q391 230 398 143Z';
 const rear='M646 65L783 67Q821 69 850 81L912 122 903 213Q854 253 856 306H646Z';
 const lining='M409 156L884 146 843 302H426Z';
 return svg('Rolls-Royce Phantom VIII · four doors · fixed RR centres',
 e(587,372,603,20,u('shadow'))+rim(237)+rim(961)+'<g data-ex-body>'+
 p(outline,navy,black,2)+p('M58 169L72 157 369 134Q405 127 500 65Q545 43 795 52Q843 54 883 75L1025 128 1140 141 1147 150 984 152 930 135 369 153Z',white)+
 p('M368 143L501 73Q564 52 800 62Q844 61 964 129L923 140Z',glass,silver,4)+
 p('M417 139Q538 66 548 68L527 145Z','#c8d6df')+
 p('M876 81L975 128 933 133 906 118Z',white)+
 p('M51 170L73 164V276H48Z',silver,black)+times(5,i=>l('M'+(51+i*4)+' 178l-1 94','#1c2933',2))+
 '<g data-spirit>'+p('M71 162L72 155 61 144 70 146 61 136 72 142 79 132 78 142 92 135 84 148 76 153 78 161Z',silver,'#9da9b7',1)+c(69,140,3,silver)+'</g>'+
 p('M77 178L175 174 151 199 80 203Z',black,silver,2)+l('M81 181L163 178 150 190H95Z','#f1fbff',5,'data-ex-lamp')+times(3,i=>r(93+19*i,186,14,6,2,'#a1b6cc'))+
 p('M48 278L142 272 133 301 53 302Z',black,silver,2)+times(3,i=>l('M59 '+(284+5*i)+'h70','#808893',1))+
 l('M148 307C132 163 335 171 326 306M873 308C864 168 1058 170 1051 310','#667790',3)+
 r(350,205,23,32,2,black,silver,2)+monogram(361,225,13)+
 p('M1090 163L1148 166 1149 239 1110 235Z','#600d19',silver,4)+p('M1096 169L1144 172 1145 233 1115 229Z','#f6414e','none',1,'data-ex-tail')+p('M1108 181L1136 183 1137 218 1119 217Z','#700c23')+
 l('M1052 295L1158 280M332 314H869M63 308L149 314',silver,5)+
 p(lining,black)+r(462,172,107,104,24,'#a49071')+r(687,172,110,106,18,'#cdbb97')+
 '<g data-far-door opacity="0">'+p('M408 126L480 47 595 46 631 165 443 221Z',glass,silver,5)+'</g>'+
 '<g data-far-rear opacity="0">'+p('M655 44H794L921 98 862 211 661 172Z',glass,silver,5)+'</g>'+
 '<g data-ex-door>'+p(front,navy,black,2)+p('M418 140L521 81Q560 71 626 72L626 136Z',glass,silver,4)+
 p('M459 132L531 84 581 78 510 133Z','#a4c1ce','none',1,'opacity=".28"')+l('M401 143L638 139',silver,5)+
 p('M443 145L423 124 391 121Q369 125 376 145L416 150Z',navy,silver,2)+l('M379 140L422 139',silver,3)+handle(606,183)+l('M401 166L642 160',gold,2)+'</g>'+
 '<g data-coach>'+p(rear,navy,black,2)+p('M659 72Q808 69 838 84L894 123 889 131 660 135Z',glass,silver,4)+
 p('M789 75L813 78 837 132 816 132Z',black)+l('M647 139L904 134',silver,5)+handle(681,182)+l('M646 160L903 153',gold,2)+'</g>'+
 l('M75 174L397 166M905 153L1138 148',gold,2)+l('M320 302L860 299',silver,2)+
 '<g data-umbrella opacity="0">'+tube('M649 207L520 283',8,'#b5c2c6')+p('M622 214L546 250 519 283 634 225Z','#8a202a',silver)+tube('M521 281l-17 10q-15 4-14-12',11,'#583226')+'</g></g>',
 g('midnight',[[0,'#596982'],[.085,'#25364a'],[.26,'#101e32'],[.48,'#283655'],[.65,'#152236'],[.87,'#080e1b'],[1,'#33465f']],'gradientUnits="userSpaceOnUse" x1="0" y1="134" x2="0" y2="321"')+g('arctic',[[0,'#f9f8f5'],[.38,'#cad5df'],[.61,'#f8f8ee'],[1,'#aebecd']]))
}
export function engine(){
 const side=p('M41 61L419 66 364 286 362 580 57 588Z',navy,silver,4)+
 c(184,171,89,silver,black,5)+c(184,171,66,u('darkRim'))+c(184,171,32,black,silver,6)+times(6,i=>place(184,171,rotate(i*60,screw(0,53,8))))+
 r(75,342,203,198,27,black,silver,3)+times(19,i=>r(92,356+i*9,163,6,2,u('darkRim')))+
 tube('M166 334Q166 264 252 265L415 307',53,'#1c2530')+
 times(8,i=>l('M'+(205+i*12)+' '+(236+i*2)+'l-13 53','#788797',3))+
 tube('M219 557C230 650 429 620 433 512',41)+tube('M269 122L401 157',31,'#5d6c7e')+
 r(344,101,155,411,12,u('darkRim'),silver,3)+times(6,i=>r(357,119+i*64,43,48,5,black,silver,2)+screw(378,142+i*64,8)+
 tube('M418 '+(140+i*63)+'q-11 25 52 25h72',24,'#7e8b97','#e1e0d4'))+
 r(334,108,7,386,2,silver)+
 tube('M84 308Q46 89 120 82H462',14,'#283340')+screw(71,323,10);
 return svg('Phantom · 6.75 litre V12 · induction and cooling circuits',r(13,17,1174,669,45,black)+side+'<g transform="translate(1200 0) scale(-1 1)">'+side+'</g>'+
 r(495,72,210,454,19,black,silver,5)+times(12,i=>r(513,91+i*32,174,22,8,u('darkRim'),silver))+
 c(600,548,69,u('darkRim'),silver,4)+c(600,548,43,black,silver,6)+times(8,i=>place(600,548,rotate(i*45,screw(0,29,6))))+
 r(57,626,1086,33,7,u('rubber'))+times(70,i=>l('M'+(79+i*15)+' 631v24','#606977',3))+
 '<g id="reviewEngineCover">'+p('M295 85L448 51H752L905 85 860 493 715 552H485L340 493Z',u('darkRim'),silver,7)+
 p('M452 64H748L714 493 656 534H544L486 493Z',black,silver,3)+
 times(2,i=>place(i?1200:0,0,'<g transform="scale('+(i?-1:1)+' 1)">'+times(9,k=>l('M'+(333+k*13)+' 123l32 336',silver,5))+'</g>'))+
 r(551,160,98,121,4,black,silver,4)+monogram(600,233,65)+label(600,358,'V12',42,'#ddd','text-anchor="middle" style="font-family:serif"')+label(600,413,'6 ¾   L I T R E',16,gold,'text-anchor="middle"')+'</g>',
 g('midnight',[[0,'#2f4255'],[1,'#142135']]),'0 0 1200 700')
}
