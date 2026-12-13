import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../workshop.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber'),hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

const pearl=u('porcelain'),copper=u('bronze'),blue='#51c9ef',defs=materials()+colors('porcelain','8998a8 ffffff f1f3f8 cdd6e0 a5aebe 586776 1e2936 7a848f')+colors('bronze','ffdfb9 bd8864 61361c e4b082 784933')+colors('suede','28475d 172535 0a121b 29333c');
const suede=u('suede');
function chair(){
 return '<g data-fixed-backrest>'+
 p('M503 296L579 267 629 173Q651 156 670 176L670 198 651 207 647 246 620 272 610 300Z',carbon,'#8e9da8',3)+
 p('M511 289Q510 275 537 278L576 268 622 195 650 200 604 288 563 300Z',suede,'#6a8595',2)+
 p('M614 191L633 168 661 166Q674 176 657 194L637 190Z',hide,'#b5bcc3')+badge(644,182,'Z',blue,10)+
 p('M551 290Q581 238 607 247L626 201 644 204 614 250 602 285Z',hide,blue,1.4)+
 times(6,i=>l('M'+(567+i*5)+' 279l9-21','#547086',1))+
 r(620,200,19,8,4,black,alloy)+seams('M516 286L541 289 579 266 605 259',blue)+
 '<g data-webbing>'+channel('M641 195L559 283',11,'#136e95',blue)+channel('M590 296L543 278',10,'#183a55',blue)+
 place(603,236,rotate(41,r(-8,-8,16,16,2,alloy)+r(-5,-5,10,9,1,black)))+c(559,282,9,alloy)+c(559,282,6,'#c53b20')+'</g></g>'
}
export function exterior(){
 const cut='M421 216Q508 123 609 126L665 136 728 199 691 241 692 284 640 324 451 321Q419 297 421 216Z';
 const win='M456 210Q518 143 604 143L640 148 689 193 612 208Z';
 const opposite=p('M419 205L729 178 705 287 436 296Z',hide)+p('M451 214L696 197 660 245 504 241Z',carbon)+
 channel('M490 219L640 212 662 223',7)+l('M480 214L675 204',blue,1.6)+c(664,227,10,mesh,alloy)+place(-33,-7,chair());
 const inside=beyond()+'<g data-opposite>'+opposite+'</g>'+p('M429 202L490 184 522 205 483 228 462 277 424 291Z',suede,'#96a9b7')+
 channel('M431 215L485 213 517 225',8)+e(476,207,12,10,mesh,alloy,2)+
 place(513,228,rotate(15,tube('M-31 0H7',14)+r(-5,-30,11,60,4,hide,alloy,2)+r(-6,-29,12,4,1,blue)+l('M-6-19V13',copper,3)+c(3,2,3,blue)+c(3,12,3,'#dd5144')))+
 p('M467 245L554 267 630 248 681 273 527 297 474 261Z',carbon,graph,2)+
 times(6,i=>place(495+10*i,248+i*3,c(0,0,4,alloy)+r(-2,-5,4,7,1,i===2?'red':graph)))+
 chair()+p('M420 295L607 295 706 266 689 306 629 327 437 316Z',ledge,'#697986')+
 channel('M456 303L614 306 662 290',4)+badge(545,317,'A U R O R A','#c4cdd7',7)+rivets([[457,310],[631,303],[676,283]]);
 const blade='M423 215Q535 222 705 202L676 227 539 261 475 307 446 303Z';
 const outer=p(cut+win,carbon,'#87939e',1.5,'fill-rule="evenodd"')+'<g data-door-glass>'+p(win,smoke,black,4)+
 l('M623 146L655 198','#1d262d',4)+p('M465 206L531 158 568 150 527 203Z','#f4ffff31')+'</g>'+
 p(blade,pearl,'#435464')+l('M436 225Q580 236 679 214','#ffffffbc',1.5)+p('M480 308L598 247 674 231 593 295Z',graph)+
 channel('M482 308L638 297 689 263',6)+p('M648 213L683 210 673 217 650 220Z',black)+
 channel('M450 216L432 181',5)+p('M400 181Q419 158 448 176L442 188 409 188Z',graph,'#b7c2d0')+l('M406 180L439 182','#bbdde9',2);
 const inner=p('M435 218L715 202 672 273 636 315 462 312Z',suede,alloy,3)+
 p('M461 236L682 214 630 277 493 297Z',carbon,graph,2)+channel('M472 242L631 227 655 235',12)+
 channel('M500 297L573 250 624 246',12,'#30556c',blue)+c(481,271,19,mesh,alloy,2)+r(632,249,31,8,3,alloy)+rivets([[451,231],[691,219],[471,302],[628,305]],3);
 const front=p('M35 349L104 326 169 328 191 363 36 361Z',carbon,graph,2)+
 p('M49 340L111 265Q187 182 291 201L419 215 451 278 380 343 354 354C369 151 144 186 189 351L167 337 130 286Z',pearl,'#576977')+
 p('M52 348L111 274 137 283 170 345Z',mesh,black,3)+p('M72 337L93 305 114 350 78 348Z',carbon,'#617082',2)+
 p('M93 279Q137 243 221 230L148 258 132 279Z',glass,black,2)+
 '<g data-ex-lamp>'+l('M104 273L147 254 203 236M136 271L148 257','#e6fcff',3)+'</g>'+
 l('M155 235Q208 194 327 212','#ffffff',2)+p('M337 225L429 219 400 255 357 268Z',carbon)+p('M368 278L427 245 422 284 361 335Z',black)+
 p('M354 329L389 258 398 263 373 333Z',graph)+l('M85 330L56 351 181 355','#929fa9',2)+rivets([[58,355],[155,354],[376,312]]);
 const rear=p('M624 129Q724 136 866 192L1005 211 1109 264 1158 349 998 355C1038 153 830 166 839 349H643Z',carbon,'#425161',2)+
 p('M660 139Q773 163 850 204L785 198Z',graph)+l('M747 171L790 200 858 206','#d7dce3',3)+
 p('M669 311L756 206 824 210 732 326Z',mesh)+p('M694 283L760 223 820 213 789 242Z',black)+
 p('M677 268Q770 174 974 197L1136 215 1083 247 1071 299 1015 355C1030 174 843 183 837 313L812 271 763 249Z',pearl,'#aab9be')+
 p('M1007 228L1128 217 1082 251 1044 252Z',carbon)+
 '<g data-ex-tail>'+l('M1038 233L1123 219 1094 235','#ef2925',4)+'</g>'+
 p('M1061 242L1101 239 1149 345 1010 354Z',mesh)+p('M1013 349L1151 333 1168 355H1011Z',ledge)+l('M1022 348L1158 343','#9aabb4',2)+times(4,i=>p('M'+(1014+32*i)+' 354l18-54 8 6-4 45Z',graph,'#364556'))+
 p('M890 196L1019 152 1051 151 969 202Z',carbon,graph,2)+
 '<g data-ex-wing>'+p('M925 149L1134 125 1150 139 1112 161 978 160Z',graph,'#aeb8bf',1.6)+p('M1042 145L1146 126 1125 172 1089 168Z',carbon,alloy,1.4)+badge(1101,153,'ZENVO','white',8)+'</g>'+
 times(5,i=>l('M'+(778+12*i)+' '+(216-i*3)+'l17-7','#4d5c68',3));
 const skirts=p('M327 340L406 284 453 320 642 319 738 264 819 316 846 356 347 361Z',carbon,'#354450',2)+
 p('M368 349L442 331 638 332 783 277 702 334Z',graph)+l('M363 352L677 342 815 311','#b1bec5',2);
 const rims=[269,925].map(x=>wheel(x,294,{spokes:7,spokeArt:p('M-5-9L-5-29-20-56-15-59 1-37 12-59 16-58 5-29 5-9Z',graph,'#b9c1ca',1)+l('M0-16L0-33','#a6b3bd',2),caliper:r(-49,-23,19,46,6,copper,black,2),labelText:''})).join('');
 return svg('Zenvo Aurora Agil · pearl white and structural carbon',e(605,366,575,48,u('shadow'))+farDoor(outer)+'<g data-ex-body>'+rear+skirts+rig(cut,inside,outer,inner)+front+'</g>'+runningGear(rims,true,'MICHELIN','#9fa6a8').replaceAll('RACING','CUP 2 R'),defs)
}
export function engine(){
 const charger=place(0,0,c(0,0,58,graph,black,5)+c(0,0,51,alloy)+c(0,0,34,black,graph,4)+'<g data-impeller>'+times(12,i=>rotate(i*30,p('M-3-3Q12-17 3-31Q19-16 3-3Z',alloy)))+'</g>'+c(0,0,8,copper)+times(8,i=>rotate(i*45,screw(0,-43,3.8))));
 const side=p('M12 654L48 39 343 7 524 38 580 210 502 654Z',carbon,'#657483',4)+
 p('M65 113L247 94 217 553 63 591Z',mesh,graph,7)+times(9,i=>channel('M68 '+(148+43*i)+'l154-19',6))+
 p('M275 50L448 76 457 492 263 511Z',hide,'#83939c',5)+
 times(6,i=>place(286,119+i*58,r(0,0,145,47,6,graph,alloy,2)+r(19,3,99,41,6,carbon)+screw(9,24)+screw(132,24)+cable('M43 16H-30V0','#e0ae70')+tube('M151 13Q202-14 216 33',20,'#824d2d','#ddad82')))+
 loom('M258 91L240 518 419 565',16)+
 place(378,278,rotate(-90,r(-176,-26,352,52,7,suede,copper,3)))+
 times(2,i=>place(519,190+198*i,tube('M-233-87L-88-84Q-15-89 19-37',40)+coupler(-166,-85,0,42)+charger))+
 cable('M161 594Q299 513 469 575L537 627','#ff770d')+cable('M162 610Q299 529 469 589L531 638','#ff891a')+
 place(172,577,rotate(-32,r(-13,-130,26,226,7,alloy)+times(14,i=>r(-28,-98+i*12,56,10,5,copper,black))+screw(0,76,11)))+
 tube('M308 464Q305 519 401 519L489 510',15)+coupler(424,517,-6,16)+
 channel('M460 188L454 314 472 397',5)+channel('M440 423L425 476 364 479',6)+
 box(245,62,69,66)+cap(185,104,'#edc666')+loom('M234 86L191 88 158 66')+
 channel('M65 42L236 512 449 639',17)+channel('M145 46L219 209',12)+
 rivets([[78,67],[238,513],[448,632],[337,82],[275,481],[531,76]],7);
 const cover=mirror(p('M0 0H600V700H0Z',pearl)+p('M83 10L583 53 526 631 250 700Z',carbon,graph,5)+times(7,i=>p('M'+(150+i*24)+' '+(122+i*72)+'l350-45 -12 42-315 41Z',mesh,graph,5)))+r(545,0,110,700,9,ledge)+place(600,350,rotate(-90,badge(0,7,'A U R O R A   /   A G I L',alloy,23)));
 return svg('Aurora · quad turbo V12 cutaway and P2 hybrid drive',mirror(side)+[378,822].map(x=>place(x,311,rotate(x>600?90:-90,badge(0,5,'M J Ø L N E R','#e0b389',12)))).join('')+r(464,12,272,76,25,graph,alloy,4)+badge(600,62,'Z E N V O','#e5ddd5',23)+r(461,490,278,187,34,graph,black,8)+times(9,i=>r(479,513+i*16,242,9,4,alloy))+r(518,537,164,76,11,suede,copper,3)+badge(600,581,'P2   /   HYBRID','#dcd4bf',16)+'<g id="reviewEngineCover">'+cover+'</g>',defs,'0 0 1200 700')
}
