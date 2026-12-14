import {svg,p,l,c,r,e,g,u,place,times,screw,tube,label,rotate,box,cap,reservoir,materials,channel,seams,rivets,badge,coupler,loom,cable,alloy,carbon,black,glass,graph,hose,hide,ledge,mesh,smoke,colors,mirror,spare,running,lamp,race,bull,door,bay,bank,compressor,air,fan,ducts} from '../twelfth-rally.mjs';

const red='#ec242a',white='#eeeeea',paint=u('paint'),defs=colors('paint','ffffff e1e6ee b6bbbf 838990 353b44');
export function exterior(){
 const [frame,wheels]=running(245,948,12,'#383739',red);
 const cab=p('M58 211L66 144L307 119L423 51Q458 35 515 36H727L798 72L811 144L833 288H378L343 206L276 175L168 187L114 266Z',paint,black,4)+
 p('M68 143L321 120L365 164L334 200L144 200L60 187Z',red,black,2)+
 p('M66 171H160L184 192L117 254L55 217Z',graph,black,3)+lamp(73,169,8)+l('M68 185H158L171 195',white,4)+
 p('M56 204L123 243L119 271L67 241Z',alloy,black,3)+l('M100 240L111 244',red,5)+
 p('M309 122L435 50L482 46L371 143Z',glass,black,3)+channel('M323 126L384 97',4)+badge(379,101,'TOYOTA',white,9)+
 p('M123 233L169 169L282 160L351 194L392 283L362 284L322 207L282 185H184L138 244Z',carbon,black,3)+
 p('M591 48H731L786 78L804 181L648 219L597 163Z',red)+
 p('M612 53L732 52L785 78L790 109L627 117Z','#f67624')+place(705,106,rotate(-7,badge(0,0,'repsol',white,28)))+
 p('M599 167L808 128L831 293L597 295Z',carbon,black,3)+p('M779 149L758 173L694 190L671 227L730 211L739 195L704 205L716 186L779 170L748 228L639 257L680 178Z',white)+badge(717,277,'GAZOO Racing',white,14)+
 p('M803 131L1128 114L1141 211L1087 259L1036 190L908 172L836 285L811 285Z',carbon,black,4)+
 p('M805 133L1078 120L1047 156L865 175L821 204Z','#a61223')+l('M844 193L894 162L1057 159L1106 220',graph,18)+
 channel('M814 126L1132 111',8)+badge(957,149,'H I L U X',white,17)+
 '<g data-ex-tail>'+r(1110,127,26,73,6,'#af1e23')+r(1112,151,22,15,2,alloy)+'</g>'+
 p('M484 40L516 19L653 21L698 39Z',graph,black,3)+r(505,27,128,9,3,mesh)+l('M699 46L712 6M765 68L782 21',black,3)+
 rivets([[135,222],[179,177],[294,174],[349,219],[789,98],[790,131],[837,197],[899,165],[1050,165],[1101,212]],3);
 const driver=door('M367 153L479 55H578L611 72L621 172L609 292H390Z','M389 144L483 64H569L597 78L602 143L425 157Z',370,164,p('M375 166L621 149L605 288H392Z',white)+p('M383 202L612 180L604 277L393 290Z',red)+p('M389 282L616 193L605 293H392Z',carbon)+bull(505,218)+race(398,167,'203')+badge(521,280,'TOYOTA',white,16),red,'#dbdce1',569,'GR   •   T1+',516);
 return svg('GR DKR Hilux',frame+cab+driver+channel('M401 155L359 145',8)+r(334,126,44,23,6,graph,black,2)+r(335,127,43,6,2,red)+wheels,materials()+defs)
}
export function engine(){
 const bayArt=mirror(bank(470,207,3,graph,'V35A  •  D-4ST')+compressor(327,377)+channel('M330 310L344 167L488 120L533 212',32,'#4c5661','#c4c7cb')+coupler(338,232,94,34)+
 tube('M323 453Q285 529 445 533H482',34)+coupler(385,530,10,35)+air(397,466,158,102)+cable('M340 177L363 118H525V189',red)+loom('M458 416V444H357Q294 444 266 412',9))+
 r(545,141,110,311,39,graph,alloy,4)+times(6,i=>place(600,208+i*36,rotate(i%2?18:-18,r(-75,-15,150,30,14,hose,'#8d9496'))))+
 r(561,256,77,49,5,black)+r(599,257,38,46,1,red)+badge(600,289,'G R',white,24)+
 channel('M219 120L467 94H724L975 122',21,white)+reservoir(896,232,'#b37543')+box(262,217,88,63)+cap(468,396,red)+tube('M602 415V531',49)+cap(603,539,black);
 return bay('T O Y O T A    /    V35A    •    TWIN TURBO',white,p('M164 98L426 45H800L1044 98L1066 504L870 596H340L144 504Z',red,black,7)+mirror(ducts(264,126,8,166)+l('M213 453L476 78',white,46))+r(434,338,338,72,8,black)+badge(602,386,'T O Y O T A',white,36),bayArt,defs)
}
