import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate} from '../parts.mjs';
const paint=u('vapour'),steel=u('darkRim'),gl=u('glazing'),chrome=u('alloy'),onyx='#0e0f16',carbon=u('weave');
function disc(x){
 const rim=wheel(x,277,{radius:85,rotor:49,spokes:5,labelText:'ROLLS-ROYCE',caliper:p('M30-36L42-27 44 23 27 32Z','#9684aa'),spokeArt:p('M-14-13L-30-54-11-61 25-56 10-12Z',steel,'#aaa6b8',1.6)+p('M-10-21L-19-52 8-57 22-53 8-26Z',onyx)+l('M-24-52L-10-18M12-57L6-32','#e1e3e3',1.7)});
 return rim+place(x,277,c(0,0,18,onyx,chrome,2)+label(-8,5,'R',16)+label(-3,9,'R',16));
}
export function exterior(){
 const defs=g('vapour',[[0,'#281c36'],[.14,'#867696'],[.23,'#4d3a60'],[.37,'#a699ac'],[.425,'#59466b'],[.53,'#38234b'],[.8,'#190e28'],[.94,'#4c365c'],[1,'#281938']])+
 g('panel',[[0,'#92859a'],[.085,'#705684'],[.17,'#47345a'],[.57,'#2d193e'],[.84,'#23142f'],[1,'#604775']]);
 return svg('Black Badge Spectre · pillarless fastback and rear-hinged coach doors',e(602,362,582,23,u('shadow'))+disc(259)+disc(924)+
 '<g data-ex-body>'+p('M52 162Q95 146 405 134Q527 29 654 43Q764 33 925 108L1022 142 1124 154Q1144 163 1139 212L1152 253 1138 290 1012 313C1019 147 825 154 833 312H349C358 152 167 147 169 313L42 300 35 266 52 244Z',paint,'#17101c',3)+
 p('M92 147L408 130Q512 48 617 43L731 44Q847 57 998 133L928 126 489 124Z',steel)+
 p('M423 132Q541 46 643 51Q773 42 929 125L694 141Z',onyx,'#1a1521',3)+
 p('M447 127Q551 59 640 59L689 59 713 131Z M701 60Q782 63 898 122L724 131Z',gl)+
 l('M447 124Q646-10 890 118M445 133Q689 145 927 126','#acabb0',2.5)+
 p('M705 64L785 107 813 109 760 73Z M494 119L607 68 661 63 561 102Z','#ecf2f3','none',1,'opacity=".15"')+
 p('M43 157L95 151 77 253 41 256Z',steel,onyx,2)+times(7,i=>l('M'+(53+i*5)+' 164l-7 77','#9475af',2))+
 '<g data-mascot style="transition:opacity .45s">'+p('M81 150L88 134 84 128 90 124 94 132 114 120 98 137 96 149Z',chrome,onyx,1)+e(89,150,14,3,chrome)+'</g>'+
 p('M87 167L208 163 185 175 88 181Z M78 212L160 199 147 226 73 230Z',onyx)+
 l('M94 173L194 167M81 217l61-8','#e8f6ff',5,'data-ex-lamp=""')+
 p('M32 269L117 258 147 298 39 288Z',onyx)+times(3,i=>l('M46 '+(270+5*i)+'l69-6','#4b5357',2))+
 p('M39 299L162 309 170 318 32 309Z M343 302L837 303 832 318H352Z M1015 298L1137 273 1134 300 1012 316Z',steel)+
 p('M375 154L750 151 758 297H385Z',onyx)+
 p('M438 203L522 211 575 243 545 273H428Z',steel)+e(510,186,13,30,'none','#686276',5)+
 p('M551 248L644 227 686 141 715 150 688 274H558Z','#c6b9ab','#382943',4)+
 l('M707 173L608 249','#534262',9)+r(399,284,323,7,3,chrome)+
 '<g data-far-door opacity="0">'+p('M421 194L551 22 731 57 738 177Z',gl,steel,7)+l('M488 119L731 148','#b9afc0',4)+'</g>'+
 '<g data-ex-door>'+p('M383 141L764 139 757 302H365L360 226Z',u('panel'),'#21182a',2)+
 l('M387 149L760 149','#c9a7e2',2)+l('M372 284L753 279','#8c7599',2)+
 r(391,164,64,13,6,onyx)+r(393,165,57,6,3,chrome)+
 p('M428 143L412 125Q416 100 472 114L479 135 450 137 450 151Z',steel,onyx,2)+l('M421 124L470 128','#d3dde7',2)+'</g>'+
 l('M97 158L381 149M764 149L1108 163','#d1ace6',2)+
 l('M168 290Q166 180 256 180Q339 182 354 282M831 282Q841 169 938 181Q1012 185 1018 281','#7c698b',3)+
 p('M1090 161L1130 168 1137 240 1096 233Z',steel,'#b8b5bd',2)+l('M1101 171L1123 177 1130 230 1105 225Z','#ff304a',6,'data-ex-tail=""')+
 l('M1027 268L1144 246','#9c819c',2)+r(781,171,49,38,8,'none','#231d30',2)+
 '<g data-socket>'+r(782,171,48,37,8,onyx)+c(806,190,14,steel,'#77dfbb',2)+times(5,i=>c(806+6*Math.sin(i*1.256),190+6*Math.cos(i*1.256),2,onyx))+p('M783 171L826 172 842 156 789 154Z',paint,steel,1.5)+'</g>'+
 r(343,183,19,25,3,steel,chrome,1)+label(346,198,'RR',9)+
 '<g data-umbrella opacity="0">'+l('M402 225L188 187',chrome,7)+p('M188 178L379 217 372 225 187 197Z',carbon,'#878792',2)+l('M193 190l-27-5q-26-4-19 14q2 6 13 4','#b1aabc',9)+'</g></g>',defs)
}
function driveUnit(x,front){
 return place(x,327,times(2,i=>place(0,i?202:-202,r(-94,-48,188,96,37,u('rubber'),'#606067',3)+times(11,j=>l('M'+(-70+14*j)+' -34l17 65','#080b0f',6))+
 l('M-58-49h122M-58 47h122','#7d838b',2)))+
 r(-12,-170,24,340,5,chrome)+times(2,j=>place(0,j?135:-135,r(-24,-20,48,40,7,onyx)+times(5,i=>l('M-23 '+(-16+8*i)+'h46','#6b7377',4))))+
 p('M-99-114L83-137 112 112-82 134Z',steel,chrome,3)+
 r(-79,-81,157,164,24,chrome,onyx,4)+times(13,j=>l('M'+(-63+j*10)+' -70v131','#52545e',4))+
 c(0,0,62,onyx,chrome,5)+times(24,i=>rotate(15*i,r(-4,-53,8,18,2,'#dc8c54')))+c(0,0,33,steel,chrome,3)+screw(0,0,15)+
 place(front?61:-61,0,r(-29,-47,57,96,9,carbon,chrome,3)+times(4,i=>screw(-18+i%2*36,-34+Math.floor(i/2)*68,4))));
}
export function engine(){
 const plate=r(351,135,498,383,28,carbon,chrome,4)+p('M375 159L446 155 470 186H730L754 155 825 159V494H375Z',steel,onyx,4)+
 times(10,j=>l('M418 '+(201+j*29)+'h366','#090e17',9))+r(522,252,156,143,19,onyx,chrome,4)+label(552,330,'102',54)+label(571,368,'kWh',23)+times(12,i=>screw(i%2?827:373,167+Math.floor(i/2)*63,7));
 return svg('Spectre · dual motor electric drivetrain · schematic top view',r(15,12,1170,676,32,'#0d1019')+
 p('M51 315Q50 187 135 184L354 88H882L1146 227 1151 435 861 588H334L76 456Z','#282033','#9779ad',5)+
 times(2,i=>l('M259 '+(i?530:125)+'H953',chrome,13))+
 r(346,132,508,391,16,onyx,chrome,6)+times(30,i=>place(362+(i%6)*81,149+Math.floor(i/6)*73,r(0,0,73,65,5,'#294353','#618e9f',2)+times(8,j=>l('M'+(8+j*8)+' 8v49','#7aafbd',2))+r(4,3,14,6,1,'#ffa455')+r(53,3,15,6,1,chrome)))+
 tube('M172 288L314 241 336 192H858L886 244 1002 295',14,'#cc6429','#ffc093')+tube('M171 377L313 406 333 457H870L889 415 1012 379',15,'#bd5921','#ffb971')+
 driveUnit(202,true)+driveUnit(990,false)+
 '<g id="reviewEngineCover">'+plate+'</g>'+
 l('M584 531H300L243 417M616 531H911L971 416','#76fbdf',5,'stroke-dasharray="12 20" data-bus=""')+
 label(122,638,'FRONT MOTOR',20)+label(911,638,'REAR MOTOR',20)+label(602,641,'0 kW',31,'#9ae4f3','text-anchor="middle" data-delivery=""')+
 label(600,77,'B L A C K    B A D G E    /    S P E C T R E',18,'#c9b1e4','text-anchor="middle"'),'', '0 0 1200 700')
}
