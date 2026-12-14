import {svg,p,l,c,r,e,g,u,place,times,screw,tube,label,rotate,box,cap,reservoir,materials,channel,seams,rivets,badge,coupler,loom,cable,alloy,carbon,black,glass,graph,hose,hide,ledge,mesh,smoke,colors,mirror,spare,running,lamp,race,bull,door,bay,bank,compressor,air,fan,ducts} from '../twelfth-rally.mjs';

const sun='#ffcc21',paint=u('paint'),defs=colors('paint','fffba1 ffe83a fbc51b e49200 67401d');
export function exterior(){
 const [frame,wheels]=running(248,958,9,'#353538','#ff5726');
 const shell=p('M52 199Q77 148 146 139L319 127Q401 76 485 53Q560 31 670 58L824 98L1014 123Q1112 127 1143 180L1124 249L1072 281Q1048 178 959 174Q873 172 829 278L770 289L392 303L354 245Q302 133 186 195L110 251Z',paint,black,4)+
 p('M310 129Q408 71 478 52Q559 28 677 53L863 108L735 187L657 147L425 133Z',carbon,black,4)+
 p('M331 131Q415 76 484 65L400 146Z',glass,'#818384',2)+channel('M348 125L405 95',4)+
 p('M52 201Q87 145 155 148L267 151Q142 163 124 190L106 225Z',graph,black,3)+
 place(86,180,rotate(-15,r(-21,-12,74,28,12,black)+[0,25].map(x=>'<g data-ex-lamp>'+c(x,0,10,alloy)+c(x,0,7,glass,'#c5edff',2)+c(x-3,-3,3,'white')+'</g>').join('')))+
 p('M44 202L131 225L115 260L53 232Z',alloy,black,2)+l('M62 223L114 240',graph,6)+
 p('M109 259Q147 158 249 161Q357 168 383 270L352 267Q319 179 247 183Q166 189 131 268Z',carbon,black,3)+
 p('M669 59L789 86L873 120L830 163L719 114Z',mesh,black,5)+
 p('M767 118L1014 124L1103 142L1064 154L831 157L773 211L650 238Z',paint,black,2)+badge(941,148,'V E D A C I T',black,19)+
 p('M664 150L775 104L817 132L742 283L635 301Z',graph,black,3)+
 p('M815 257Q858 148 956 152Q1053 154 1107 252L1072 283L1044 218L995 186L903 188L861 234L836 284Z',carbon,black,4)+
 p('M954 122L1043 71H1070L1008 132Z',graph,black,3)+p('M984 63L1154 45L1157 75L998 83Z',carbon,black,3)+
 l('M998 66L1153 52',sun,5)+badge(1079,72,'PRODRIVE','white',11)+
 p('M1074 142Q1126 132 1152 180L1146 218L1110 201Z',paint)+
 '<g data-ex-tail>'+l('M1083 153L1128 161L1143 178','#c32619',10)+'</g>'+
 l('M593 55L612 9M655 64L678 16',black,3)+lamp(481,49,8)+rivets([[169,156],[272,159],[338,193],[374,227],[865,187],[1035,184],[1081,236],[1100,137]],3);
 const cab=door('M380 159L498 68Q568 46 662 74L676 149L626 292H404Z','M403 159L505 77Q561 60 647 80L658 146L449 173Z',387,165,
 p('M394 177L671 151L647 224L514 294H405Z',paint)+p('M400 249L569 274L642 231L626 293H405Z',carbon)+race(418,179,'207')+badge(551,209,'VEDACIT',black,23)+badge(548,229,'B R X   /   H U N T E R',black,9)+badge(482,281,'prodrive','white',17),
 '#e24a32','#e5e3df',600,'BRX   T1+',566);
 return svg('Prodrive BRX Hunter',frame+shell+place(743,201,'<g transform="scale(.61 1)">'+spare(0,0,-16)+'</g>')+p('M629 287L818 217L812 289L644 309Z',carbon,black,3)+badge(719,283,'BFGoodrich','white',13)+cab+channel('M407 167L383 148',6)+e(369,141,22,12,paint,black,2)+wheels,materials()+defs)
}
export function engine(){
 const vent=mirror(fan(408,147)+bank(457,311,3,'#9c2620','EcoBoost')+compressor(313,316)+
 cable('M288 221L391 252L518 225',sun)+tube('M245 306Q235 475 346 481L418 526',29)+coupler(287,460,36,31)+
 channel('M325 391Q382 440 354 541L491 556',19,'#9b7548')+loom('M382 242Q528 187 562 292'))+
 box(519,84,162,112)+r(524,227,152,274,37,graph,black,6)+times(6,i=>r(534,260+i*30,130,22,10,carbon,alloy,2))+
 channel('M597 140V243',57,'#393e43')+coupler(597,204,90,57)+
 r(529,329,142,39,5,black)+badge(600,354,'prodrive','white',22)+
 reservoir(914,495,'#b6754b')+air(490,523,220,67)+cap(626,464,sun)+
 mirror(channel('M224 122L527 593',13,'#c0c3c2','#eee'));
 return bay('P R O D R I V E    /    3.5 ECOBOOST    •    TWIN TURBO',sun,p('M141 175Q599-94 1059 175L999 538L694 613H502L191 538Z',paint,black,5)+p('M444 102H756L672 384H532Z',carbon,black,6)+ducts(535,136,10,130)+badge(600,482,'VEDACIT',black,63)+badge(600,535,'prodrive',black,31),vent,defs)
}
