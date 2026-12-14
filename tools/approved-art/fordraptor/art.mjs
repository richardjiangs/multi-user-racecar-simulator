import {svg,p,l,c,r,e,g,u,place,times,screw,tube,label,rotate,box,cap,reservoir,materials,channel,seams,rivets,badge,coupler,loom,cable,alloy,carbon,black,glass,graph,hose,hide,ledge,mesh,smoke,colors,mirror,spare,running,lamp,race,bull,door,bay,bank,compressor,air,fan,ducts} from '../twelfth-rally.mjs';

const blue='#2175c8',fox='#f78228',paint=u('paint'),defs=colors('paint','4776b1 1a5598 0e3673 0b1e3f 080f21');
export function exterior(){
 const [bottom,wheels]=running(244,946,10,'#655f5a',fox);
 const truck=p('M53 160L166 137L332 119L442 54Q460 35 505 34H650L736 64L823 119L1107 143L1148 162L1132 230L1074 268L1040 212L1004 177H881L839 230L808 294H382L352 231L301 178L194 175L146 210L122 271L63 232Z',paint,black,4)+
 p('M55 157L324 116L387 146L352 167L167 162L52 181Z',carbon)+
 l('M158 141L302 123L358 141','#e6e5de',8)+p('M332 120L445 49L505 47L399 133Z',glass,black,4)+
 p('M63 219L119 216L164 167H318L405 215L377 294L319 218L290 193H189L141 238L127 279Z',graph,black,4)+
 l('M120 210L170 159L320 164L393 211',blue,9)+badge(239,180,'BFGoodrich','white',12)+
 p('M52 175H131L115 208H52Z',mesh,'#768695',3)+lamp(58,179,6)+l('M53 181H107L99 206H58','#f7cc89',5)+
 p('M51 221L125 231L117 267L82 245Z',alloy,black,3)+
 p('M462 44L493 24H650L682 45Z',graph,black,3)+lamp(482,33,12)+l('M618 27L627 4M660 36L685 11',black,3)+
 p('M652 53L738 68L806 116L721 190L682 277L651 288Z',carbon,black,3)+
 p('M682 83L744 93L783 122L711 170Z',mesh,'#28558a',5)+badge(725,120,'M-SPORT','white',10)+
 p('M695 259L810 117L1130 144L1136 202L1086 232L1020 184H873L810 292H652Z',paint,black,3)+
 p('M793 285L862 170L1012 168L1104 213L1067 266L1018 208L987 192H895L830 280Z',graph,black,4)+
 l('M772 263L854 159H1007L1094 206',blue,7)+badge(943,154,'R A P T O R','#f4f4eb',24)+
 badge(766,273,'M-SPORT','white',9)+place(801,172,rotate(-46,badge(0,0,'FOX',fox,17)))+'<g data-ex-tail>'+r(1111,152,30,51,5,'#a11523')+l('M1137 160H1118V192H1137','#fb6952',5)+'</g>'+
 rivets([[163,169],[326,180],[345,204],[809,243],[853,185],[1018,181],[1061,207],[744,82]],3);
 const cab=door('M383 139L495 50H621L656 78L686 158L650 285L418 290L381 204Z','M403 138L500 61H612L640 83L651 129L589 148L427 156Z',389,157,p('M391 150L618 142L680 175L626 288H423Z','#111831')+p('M385 156L481 144L435 265L389 211Z','#f5ad2a')+bull(547,211)+race(403,159,'225')+badge(547,279,'Red Bull','#ef3543',23),blue,'#303338',602,'FORD PERFORMANCE',550);
 return svg('Ford Raptor T1+',bottom+truck+cab+place(399,139,channel('M0 19L-22 3',6)+r(-53,-12,46,20,7,paint,black,2)+r(-48,1,37,3,1,alloy))+wheels,materials()+defs)
}
export function engine(){
 const motor=mirror(bank(439,217,4,graph,'COYOTE  •  5.0')+times(4,j=>channel('M352 '+(211+j*66)+'Q260 '+(222+j*71)+' 338 526',17,'#95663a','#e1bf8a'))+
 tube('M497 111H338Q264 119 280 258',37)+coupler(395,110,0,38)+cable('M361 167L527 154V435L437 462',blue))+
 r(520,134,160,308,43,carbon,black,5)+times(8,i=>place(600,174+32*i,rotate(i%2?8:-8,r(-75,-15,150,31,14,hose,'#657384',2))))+
 e(600,281,60,28,'#163a81','white',2)+badge(600,288,'Ford','white',22)+
 channel('M600 426V484H755V546',58,'#293038')+coupler(656,483,0,58)+box(727,513,140,68)+reservoir(881,151,'#c48331')+cap(446,489,fox)+
 air(298,522,378,77)+channel('M223 108L608 91L995 113',16,blue)+badge(600,96,'F O R D    P E R F O R M A N C E');
 return bay('F O R D   /   COYOTE V8    •    DRY SUMP',blue,p('M173 78Q595 5 1027 78L1091 487L921 602H290L110 493Z',paint,black,6)+mirror(ducts(263,202,9,181)+l('M475 56L374 575','#eee',16))+e(600,461,86,41,'#18376a','white',3)+badge(600,472,'Ford','white',32),motor,defs)
}
