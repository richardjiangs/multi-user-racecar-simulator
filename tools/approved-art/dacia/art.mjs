import {svg,p,l,c,r,e,g,u,place,times,screw,tube,label,rotate,box,cap,reservoir,materials,channel,seams,rivets,badge,coupler,loom,cable,alloy,carbon,black,glass,graph,hose,hide,ledge,mesh,smoke,colors,mirror,spare,running,lamp,race,bull,door,bay,bank,compressor,air,fan,ducts} from '../twelfth-rally.mjs';

const red='#f44227',sand='#bbb7a8',paint=u('paint'),defs=colors('paint','dad9d1 99978d 746f67 474749 22232a');
export function exterior(){
 const [under,wheels]=running(255,941,8,graph,red);
 const side=p('M63 219L107 160L349 132L476 55L523 46H734L895 93L1125 144L1114 216L1060 252L1028 195L994 172L886 171L837 203L804 286L384 301L357 211L314 181L205 183L155 220L135 254Z',paint,black,4)+
 p('M68 216L178 155L353 142L395 182L351 232L311 193H202L140 252Z',carbon,black,3)+
 p('M92 181L190 150L360 136L348 162L165 170Z',sand)+l('M103 164L341 136L478 54',red,6)+
 p('M346 138L482 58L521 55L413 149Z',glass,black,5)+channel('M359 136L421 104',3)+lamp(109,179,6)+p('M60 220L138 223L126 255Z',alloy)+
 p('M657 59L763 69L891 116L838 188L738 275L670 238Z',carbon,black,3)+
 p('M680 91L802 114L858 142L820 241L675 178Z',red)+p('M676 167L817 218L803 284L654 287Z',graph)+
 p('M661 58L744 65L799 91L699 161Z',mesh,black,5)+badge(722,99,'DACIA','white',12)+
 p('M778 66L1122 134L1109 211L1051 250L1032 187L874 163Z',graph,black,3)+
 p('M879 93L1074 130L1022 158L862 139Z',mesh,sand,3)+channel('M773 78L1111 151',14)+badge(971,135,'S A N D R I D E R','white',10)+
 '<g data-ex-tail>'+r(1097,147,18,45,3,red)+'</g>'+channel('M1092 221L1042 273',8)+
 p('M441 71L483 42L739 39L811 59L769 68L521 56Z',alloy,black,3)+lamp(487,41,9)+l('M680 42L686 9M725 42L732 20',black,3)+
 place(757,234,rotate(24,badge(0,0,'THE DACIA','white',11)+badge(0,15,'SANDRIDERS','white',10)))+rivets([[98,206],[177,170],[335,169],[756,69],[799,89],[786,258],[1116,165]],3);
 const cockpit=door('M402 151L517 62H649L676 168L651 290H410Z','M422 150L522 72H637L653 153L541 166Z',405,176,p('M412 169L663 181L645 286H414Z','#28282a')+l('M414 174L502 245L651 270',sand,4)+l('M420 282H648',red,8)+badge(535,271,'D Λ C I Λ','white',28)+race(523,184,'200')+r(431,194,56,16,1,'#b92c24')+badge(459,206,'MOTUL','white',11)+badge(463,219,'BFGoodrich','white',7),red,'#6e757a',600,'SANDRIDER',566);
 return svg('Dacia Sandrider',under+side+cockpit+place(416,150,p('M0 0L-39-22L-53-8L-10 14Z',graph,black,2)+r(-48,-18,25,5,2,red))+wheels,materials()+defs)
}
export function engine(){
 const hardware=mirror(air(306,93,171,102)+bank(467,300,3,graph,'V6  •  D I')+compressor(305,390)+
 tube('M292 323Q251 184 349 167',36)+coupler(276,259,76,38)+channel('M351 119Q546 68 544 218',31,'#767f82')+
 cable('M280 470L470 514Q511 512 505 448',red)+channel('M280 550L390 471',16,sand))+
 r(541,193,118,267,33,carbon,alloy,4)+times(7,i=>r(557,223+i*29,85,14,7,graph))+badge(600,417,'DACIA','white',15)+
 air(364,521,472,80)+tube('M575 158V89H430',24)+reservoir(873,249,'#ce8242')+box(249,207,115,66)+cap(600,486,red);
 return bay('D A C I A    /    3.0 V6    •    MID ENGINE',sand,p('M206 117L305 36H865L1004 135L926 545L756 611H392L219 503Z',paint,black,5)+mirror(ducts(301,194,12,165)+l('M254 113L376 563',red,25))+badge(600,335,'D Λ C I Λ','white',35),hardware,defs)
}
