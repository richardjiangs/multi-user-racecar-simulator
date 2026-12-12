import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate} from '../parts.mjs';
const ink='#070e13',ti=u('alloy'),carbon=u('weave'),glass=u('glazing'),blue=u('indigo'),amber='#ff9549';
function rim(x){
 return wheel(x,292,{spokes:7,spokeArt:p('M-4-9L-11-60H-6L1-29 10-59H15L6-12Z',u('bronze'),'#352925')+l('M-7-56L0-22 13-57','#ffcc88',1),caliper:p('M28-34Q57-14 44 23L29 20Q37-12 23-23Z',amber),labelText:'MICHELIN   PILOT SPORT'})+place(x,292,c(0,0,12,ink,'#dfaa6d',2)+p('M-6-4H7L-2 2H5L3 4H-7L1-2H-7Z',ti));
}
export function exterior(){
 const flank='M39 305L50 265Q92 225 181 209C232 190 310 197 355 190C450 156 493 117 568 109Q639 101 737 130L896 180Q1001 180 1125 197L1157 229 1129 306 1056 317C1074 154 866 164 885 319L344 322C349 170 156 166 170 318L38 321Z';
 const aperture='M355 196Q508 91 618 117Q692 121 859 184L715 194 632 261 442 295Z';
 return svg('Czinger 21C · tandem canopy and active rear plane',
 e(592,368,599,24,u('shadow'))+rim(257)+rim(970)+'<g data-ex-body>'+
 p('M32 318L166 298 178 326H30ZM345 297H886V335H339ZM1049 293L1165 272 1141 319 1056 333Z',carbon,ink,3)+
 p('M1008 204L1087 128 1106 129 1058 202Z',carbon,'#566571')+
 '<g data-ex-wing>'+p('M985 122L1178 107 1176 122 1058 145Z',carbon,'#82939b')+p('M1095 111L1180 97 1177 144 1145 151 1121 131Z',blue)+l('M1112 120L1176 111',amber,3)+label(1131,136,'21C',12)+'</g>'+
 p(flank,blue,'#364e5b',2)+p('M607 114L624 88 686 96 917 178Z',carbon,'#476471')+p('M630 90L699 101 800 149 664 116Z',blue)+
 p(aperture,ink)+p('M45 272Q142 215 254 207Q322 202 390 220L327 221Q230 188 45 272Z','#a4e9fc')+
 p('M42 288L138 246 159 246 124 309 46 315Z',ink)+times(5,i=>l('M'+(61+14*i)+' 308l19-33','#435966',4))+
 p('M80 258L161 223 222 215 158 236Z',ink,'#6c7e84')+l('M89 254L163 225 204 219','#ecfbff',5,'data-ex-lamp')+
 times(5,i=>p('M'+(265+12*i)+' 206l18-6 6 2-13 5Z',ink))+
 p('M353 230L446 205 711 193 872 186 758 229 697 300 374 314Z',ink)+
 p('M695 281Q740 216 862 196L780 251 760 274Z',u('darkRim'))+
 p('M355 315L737 272Q810 260 899 211Q853 252 850 298L812 311Z',blue)+l('M378 318L775 269 861 233','#78d3fd',2)+
 p('M358 317L826 309 873 255 878 325H362Z',carbon)+l('M351 327L876 323M29 322H156',amber,3)+
 p('M870 198Q952 157 1117 199L1105 203Q977 177 870 198Z','#91c8ea')+times(4,i=>l('M'+(1003+i*17)+' 187l24 11',ink,6))+
 p('M1041 215L1152 210 1129 274 1067 292Z',carbon)+p('M1045 214L1154 211 1149 225 1106 231Z','#ed3933','none',1,'data-ex-tail')+
 e(1104,256,28,14,ti)+e(1105,256,24,10,ink)+times(4,i=>l('M'+(1072+i*18)+' 295l-4 29','#788795',3))+
 '<g data-far-door opacity="0" transform="rotate(-37 412 192)">'+p(aperture,glass,ti,3)+'</g>'+
 '<path data-indicator d="M84 266l76-28" stroke="#ffa000" stroke-width="6"/><g data-ex-door>'+p('M369 191C485 143 519 109 612 113Q699 116 825 182L706 192 644 259 422 294Z',blue,ink,2)+
 p('M384 189Q519 110 598 119Q696 122 793 178L666 182Z',glass,ink,5)+p('M474 160Q546 112 640 125L680 139 568 132Z','#b6d1db','none',1,'opacity=".49"')+
 p('M586 118L611 119 639 182 616 184Z',carbon)+p('M370 196L711 185 666 214 400 236Z',u('edge'))+
 p('M434 288L643 233 704 193 642 263Z',carbon)+l('M415 281Q531 244 665 220','#80e1fd',2)+r(648,199,39,6,2,ink)+label(464,226,'C Z I N G E R',12,'#deeff6')+
 p('M458 192L428 167 397 163 407 180 437 183Z',carbon,ti)+p('M397 165Q420 153 445 169L441 175H400Z',blue)+'</g></g>',
 g('indigo',[[0,'#71d4eb'],[.14,'#0f7190'],[.31,'#052d53'],[.48,'#168fc7'],[.63,'#113b66'],[.94,'#081627'],[1,'#258dc0']])+g('bronze',[[0,'#dda86b'],[.48,'#755138'],[.6,'#f0b87d'],[1,'#68432d']])+g('edge',[[0,'#b5efff'],[.12,'#26c0f6'],[1,'#0a3055']]));
}
export function engine(){
 const side=place(0,0,p('M37 71L345 63 275 251 271 452 343 647H45Z',carbon,ti,3)+
 r(76,153,91,352,9,ink,ti,3)+times(40,i=>l('M86 '+(165+8*i)+'h71','#60808d',3))+
 p('M58 106L122 74 421 217 394 239Z',ti,ink,3)+p('M140 104L354 206 226 159Z',ink)+
 tube('M155 495C222 492 221 385 313 382S366 417 396 464',36)+
 tube('M100 530Q306 650 398 518',19,'#b0794d','#fad6a1')+
 times(4,i=>tube('M429 '+(218+i*54)+'Q'+(225+i*21)+' '+(260+i*31)+' 347 451',19,'#856b60','#e7ba83'))+
 r(397,160,111,314,12,u('darkRim'),ti,3)+times(4,i=>r(415,189+i*67,48,51,7,ink,ti)+screw(440,216+67*i,9)+tube('M466 '+(214+i*67)+'h47',9))+
 times(8,i=>screw(406,180+i*39,4))+c(336,464,66,ti,ink,7)+c(336,464,47,ink,'#364752',7)+
 place(336,464,'<g data-impeller>'+times(12,i=>rotate(30*i,p('M0-9L-8-42Q4-34 6-6Z',ti)))+c(0,0,10,ti)+'</g>')+
 tube('M341 526C448 563 442 421 497 371',24,'#394a51')+p('M98 599L183 555 430 615 392 648Z',ti)+screw(119,603,10)+screw(373,621,8));
 return svg('21C · twin turbo flat-plane V8 · rear power unit',r(23,24,1154,656,56,'#091322','#3a5364',5)+side+'<g transform="translate(1200 0) scale(-1 1)">'+side+'</g>'+
 r(505,66,190,470,38,carbon,ti,4)+times(8,i=>r(531,117+i*48,138,29,12,u('darkRim'),ti))+
 tube('M527 584Q600 490 673 584',32,'#b27e4b')+e(600,579,87,68,ti,ink,5)+e(600,578,71,55,ink)+times(9,i=>place(600,578,rotate(40*i,screw(0,40,5))))+
 label(600,585,'2.88   V8',22,amber,'text-anchor="middle"')+
 '<g id="reviewEngineCover">'+p('M478 130L551 71H649L722 130 676 459 600 503 524 459Z',carbon,ti,5)+l('M516 155L552 432 600 467 648 432 684 155',amber,4)+
 '<g transform="translate(608 289) rotate(-90)">'+label(0,0,'C Z I N G E R',26,'white','text-anchor="middle"')+'</g></g>','','0 0 1200 700')
}
