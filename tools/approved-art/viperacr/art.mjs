import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

const paint=u('silver'),red='#bf202e',defs=colors('silver','9aa2b2 ebedef bbc3d3 f7f8fa 9aa1aa 586473 c4ced8 6b7077');
export function exterior(){
 const wheels=[289,926].map(x=>wheel(x,293,{spokes:6,spokeArt:p('M-6-9L-14-59-9-59 0-23 10-59 15-59 6-10Z',graph,'#12171b',1.4)+l('M-12-58L-3-15M13-58L4-15','#6c7176',1.4),caliper:r(27,-28,15,51,6,red)+l('M36-18v29','#fff',2),labelText:'KUMHO ECSTA V720'})).join('');
 const door=p('M490 213L780 187 776 257Q770 305 724 308L513 316Q493 286 490 213Z',paint,'#414751',1.4)+
 p('M494 220L774 194 776 207 515 232Z','#d8dee5')+p('M504 293Q561 265 765 219L752 279 732 290 520 304Z','#42495b55')+
 l('M521 301L741 286 767 264','#edf0f3',2)+r(723,201,31,6,3,graph)+l('M530 215l-8-15',graph,9)+p('M495 196Q492 171 529 177L547 192Q544 200 495 196Z',paint,black);
 const silhouette='M80 327L99 272Q135 234 228 211Q288 187 438 189Q509 160 588 128Q664 101 763 126L910 171 1074 181 1107 221 1090 310 1018 326C1025 170 827 151 838 333L378 337C396 173 188 164 201 335L90 334Z';
 return svg('Viper ACR Extreme Aero • twin dive planes, sill exhaust and fixed dual-element wing',
 e(597,366,584,41,u('shadow'))+p('M83 326L218 264 344 264 444 322H843L866 249H972L1066 313 1009 333H145Z',black)+
 '<g data-far-door opacity="0">'+p('M510 206L589 136 661 129 729 197Z',smoke,black,4)+place(27,-3,door)+'</g><g data-ex-body>'+
 p('M991 192L1039 127 1053 127 1023 190M942 185L990 132H1002L973 186Z',carbon,black,3)+
 p('M944 117L1116 109 1107 124 962 133Z',carbon,black,2)+p('M965 124L1126 119 1119 144 974 136Z',hose,black,2)+l('M973 128L1110 124','#939aa2',2)+l('M1028 122l10 15',red,6)+
 p(silhouette,paint,'#252b36',2)+l('M103 263Q248 207 426 199L492 182','#fff',3)+
 p('M425 193Q547 128 616 123L584 134 472 193Z',glass,black)+p('M490 203L616 135Q670 112 735 139Q793 161 816 180L764 188Z',glass,black,5)+
 p('M753 145L802 176 774 182Z',glass)+l('M716 135L758 187M762 149L796 183',black,6)+
 p('M836 172Q872 155 962 175L1066 191 982 188Q911 167 790 218Z','#ffffff82')+
 p('M98 270Q158 224 205 230L166 254 128 263Z',graph,black,2)+'<g data-ex-lamp>'+c(161,244,8,'#eefbff')+l('M117 260L165 249 192 236','#fff',3)+'</g>'+
 p('M1053 191L1093 204 1104 227 1074 216Z','#571523',black,3)+'<g data-ex-tail>'+l('M1064 198L1091 208 1095 216','#f4332f',6)+'</g>'+
 p('M101 281L146 279 134 326 89 327Z',black)+times(2,i=>place(0,i*19,p('M63 275L169 272Q126 284 63 287Z',carbon,black,2)))+
 p('M49 336L200 328 198 342 37 344Z',carbon,black,3)+l('M70 337L108 279',alloy,3)+
 times(4,i=>place(349+i*24,194-i*.55,p('M0 4L15 1 22-7 12-6Z',hose)))+
 p('M363 221L476 209 463 290 418 303 446 260Z',carbon,'#424954',2)+p('M395 232L469 224 453 276Z',black)+label(396,223,'ACR',11,red,'font-weight="900"')+
 srtDetails()+v10Cabin(door)+
 p('M371 321L841 307 842 336 371 342Z',alloy,black)+l('M367 343L847 337',carbon,8)+e(793,323,28,10,black,'#777f85',4)+e(793,322,21,6,'#080709','#666b6e',2)+
 p('M1010 319L1098 289 1122 301 1061 331H1013Z',carbon,black,2)+times(4,i=>l('M'+(1054+i*14)+' 308l-6 18',black,4))+
 r(192,264,5,22,1,'#d67822')+c(835,189,11,'none','#535967',1.2)+'</g>'+runningGear(wheels,false,'KUMHO  ECSTA','#aab2b8'),defs+materials())
}
export function engine(){
 const bank=p('M323 124L485 108 471 519 303 482Z',graph,black,7)+r(341,141,105,366,18,red,black,4)+
 times(5,i=>place(321,161+73*i,
 r(0,-6,53,25,6,black,'#677279',2)+screw(96,6)+tube('M18 3Q-65 6-29 42L-85 32',12)+
 p('M128-14Q164-42 239-15L238 35Q175 7 132 44Z','#b51222',black,3)+l('M136-3Q169-27 228-6','#ff8073',5)+screw(128,24)))+
 times(3,i=>l('M'+(380+10*i)+' 152v334',alloy,4))+tube('M212 135Q197 320 245 406T270 546',17)+
 c(177,225,66,hose,graph,4)+c(177,225,45,alloy)+c(177,225,21,red)+times(6,i=>screw(177+48*Math.sin(i*1.047),225+48*Math.cos(i*1.047)))+
 tube('M511 479Q497 587 388 552',57)+times(5,i=>l('M479 '+(492+i*9)+'l61 12','#67707a',4))+box(218,502,198,88);
 const bridge=tube('M178 222L920 536',23,'#31373d','#c0c5cb')+tube('M178 222L343 525',19,'#383e47');
 return svg('Front-mid 8.4 L V10 • five intake runners on each bank',p('M59 167L214 50H978L1141 161 1099 564 868 642H298L103 566Z',paint,black,6)+r(217,81,766,535,76,'#13191e')+
 times(44,i=>l('M'+(258+i*16)+' 53l12 36',black,6))+mirror(bank)+reservoir(231,121,'#ceb098')+box(882,93,146,98)+cap(833,463,'#fbdd42')+
 r(551,107,98,385,21,'#af1622','#440e12',5)+times(4,i=>l('M'+(562+i*25)+' 126v333',alloy,5))+
 place(600,270,rotate(-90,r(-107,-30,220,55,8,'#191d21',alloy,4)+label(-89,8,'VIPER   V10',31,'#f8eded','font-style="italic" font-weight="900"')))+
 viperPlumbing()+mirror(bridge)+r(541,357,118,54,9,carbon,alloy,4)+label(567,391,'SRT',28,'#eee','font-weight="800"')+
 times(28,i=>screw(258+i*25,620,3))+'<g id="reviewEngineCover">'+p('M67 127Q600-36 1133 127L1052 590Q593 669 147 590Z',paint,'#272b36',6)+r(476,84,217,520,3,black)+r(710,84,42,520,2,red)+mirror(times(5,i=>p('M227 '+(157+i*57)+'l200 20-20 32-154-17Z',carbon,black,3)))+'</g>',defs+materials(),'0 0 1200 700')
}

import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../workshop.mjs';
const hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
function v10Cabin(outer){
 const cut='M490 211L607 138Q653 113 706 133L750 181 776 190 762 265Q752 302 711 305L519 314Q501 286 490 211Z';
 const window='M498 206L610 138Q650 118 706 132L749 184Z';
 const leather=p('M506 219L751 191 743 260 661 288 511 275Z',hide,'#495260',2)+l('M518 230L710 211',alloy,4)+
 p('M607 240Q637 220 715 221L702 233 639 245Z',ledge)+r(633,223,30,5,2,alloy)+e(548,260,19,14,mesh,graph,3);
 const trim=beyond()+
 '<g data-opposite>'+p(window,glass)+leather+'</g>'+
 p('M601 245L630 175 634 145 662 139 675 166 652 233 636 251Z',hide,black,2)+
 p('M627 174L641 143 658 142 666 163 649 178Z',ledge,'#667481',1.5)+
 badge(648,158,'SRT','#b7bdbf',7)+r(634,174,17,7,3,black,graph)+
 seams('M610 240L633 183 658 179','#bc4043')+
 
 p('M513 282L702 233 750 304 503 326Z',u('pool'))+
 p('M493 218Q509 185 562 190L584 204 563 242 501 247Z',hide,black,3)+
 seams('M502 209Q548 201 572 210',red)+r(521,210,24,11,2,mesh,alloy)+
 channel('M533 214L580 214',9)+place(578,214,rotate(-22,e(0,0,7,28,'none',black,6)+e(0,0,8,29,'none','#626873',1.2)+l('M-4 0L3-19M0 0L4 18',graph,5)+c(0,0,6,alloy)+l('M-4-28h7',red,3)))+
 p('M547 256L578 239H663V264L555 271Z',graph,black,2)+p('M565 247L578 231 590 245Z',hide)+r(574,225,5,12,2,alloy)+c(576,224,6,black,alloy)+
 times(3,i=>place(531+13*i,268,rotate(-12,r(0,0,9,17,1,alloy)+times(3,j=>l('M2 '+(4+j*4)+'h5',black,1)))))+
 p('M589 283Q595 258 630 261L693 249 717 281 693 293Z',hide,black,2)+
 '<g data-backrest>'+p('M622 268L651 231 672 204 685 148Q695 133 716 147L715 196Q737 211 715 244L692 282Z',carbon,'#9c9da0',2)+
 p('M663 195L683 151Q688 139 708 148L699 189 678 224 652 269 623 265Z',hide,'#0f131b',1.8)+
 p('M632 257L662 218Q693 190 702 211L684 245 679 277 658 281Z','#303139','#080b0e',2)+
 p('M658 235Q671 212 693 209L682 218 676 245Z',mesh)+seams('M628 261Q668 199 693 207L697 211 676 266','#ff6262')+
 r(679,180,21,9,4,black,alloy,1.5)+badge(694,163,'SRT','#e0e3df',9)+
 '<g data-webbing>'+l('M690 183L648 269',red,7)+seams('M690 184L648 269','#feb978')+place(665,230,rotate(22,r(-5,-9,10,18,1,alloy)+r(-3,-7,6,14,0,'#37171a')))+'</g></g>'+
 p('M583 277Q588 251 609 259L650 272 676 247 702 268Q698 294 649 291L590 287Z',hide,'#0a0f14',2)+
 seams('M587 275Q592 259 610 263L654 278 685 263',red)+r(595,290,109,6,2,graph)+r(648,268,12,13,2,black,alloy)+r(650,268,9,4,1,red)+
 rivets([[611,293],[686,293],[740,255],[744,209],[756,199]])+
 p('M506 305L736 295 750 306 514 319Z',ledge,alloy,1.5)+badge(630,306,'V I P E R   •   A C R','#f2f2f0',7)+
 p('M727 160L749 180 769 190 756 257 747 264 742 225Z',hide)+r(752,219,9,17,2,alloy)+r(753,222,6,9,2,black);
 const lining=p('M749 190L781 188 778 247 765 275 738 301 718 305 737 269Z',ledge,alloy,2)+
 r(749,224,21,25,3,graph,black,2)+r(755,229,11,11,1,black)+screw(755,245,2)+screw(765,245,2)+l('M730 291l27-17',red,5);
 return rig(cut,trim,'<g data-door-glass>'+p(window,smoke,'#171d21',3)+p('M538 194L619 138 660 130 593 192Z','#e0f3f531')+l('M712 138L749 183',black,4)+'</g>'+outer+
 p('M500 234L754 206Q588 237 567 252L520 288Z','#50657a38')+l('M515 225L696 204','#eef4ff',2)+e(748,214,3,3,alloy),lining)
}
function srtDetails(){
 return p('M103 287L144 285 133 322H93Z',mesh)+r(124,277,14,4,1,alloy)+
 p('M110 266L175 233 203 231 165 258Z',smoke,black,1.5)+
 c(156,246,8,graph,alloy,2)+c(154,245,4,'#d7eaff')+times(8,i=>c(126+i*6,260-i*1.6,1.5,'#eefaff'))+
 l('M188 243Q261 168 355 218L451 209','#fff9',2)+l('M208 222Q265 189 326 208','#34383f',1.5)+
 p('M382 232L461 217 453 267Z',mesh)+times(3,i=>l('M'+(397+i*14)+' 230l8 11',graph,2))+
 p('M334 208Q393 197 441 197L419 203Z','#0a142244')+
 p('M785 213L829 194 887 187Q815 204 804 279L751 303Z','#323b4b50')+l('M779 287Q830 209 862 207','#fff9',2)+
 l('M1025 194L1097 209 1100 219 1070 214Z','#781524',2)+
 times(7,i=>r(1063+i*5,200+i*1.8,3,6,.6,'#d76961'))+
 rivets([[1105,133],[1000,129],[1022,184],[1069,290],[75,337],[180,335]],2)+
 l('M976 136l77 2 37 8',black,2)+label(1049,134,'ACR',7,'white','font-weight="bold"')
}
function viperPlumbing(){
 const one=times(5,i=>place(302,169+i*73,
   cable('M17 0C-7-30-49-15-49 17L-41 36','#ae4332')+r(8,-9,24,15,2,graph,black,2)+r(16,-9,5,15,1,'#ceb796')+
   r(123,-2,17,22,3,alloy,black)+r(125,1,13,14,3,black)+screw(144,22,4)))+
 loom('M247 136Q222 194 256 257T263 455Q261 499 193 481L168 380',15)+
 cable('M307 137Q364 100 414 113T460 138','#c59355')+l('M439 138L431 489',alloy,5)+
 coupler(293,112,-18,20)+coupler(511,510,12,60)+
 channel('M214 86Q125 103 126 192',14)+
 times(8,i=>r(232+i*21,509,9,70,3,mesh,'#657078',1))+
 rivets([[165,364],[166,468],[224,518],[400,518],[304,139],[445,462]],4)+
 l('M77 305L118 515 187 575',graph,12)+l('M75 305L115 514 185 574',alloy,2);
 return mirror(one)+r(145,352,72,112,7,carbon,black,3)+r(154,376,52,32,2,'#deded4')+badge(180,395,'SRT',black,13)+
 r(163,413,29,16,1,red)+c(177,420,3,alloy)+cable('M178 417Q134 440 152 489L254 520',red)+
 channel('M756 126Q773 83 900 103',8)+cap(961,397,'#b6c3c9')+cap(376,434,'#cfab35')+r(552,526,96,61,6,mesh,graph,4)+
 times(6,i=>l('M'+(561+i*15)+' 531v51',alloy,3))+rivets([[529,361],[654,360],[177,226],[1023,226]],7)
}
