import {svg,path as p,line as l,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,cap,box,bay,screw,tube,hose,label,reservoir,circle as c,rotate} from '../parts.mjs';
const silver=u('titanium'),cf=u('weave'),glass=u('glazing'),alu=u('alloy'),rubber=u('rubber'),dark='#090f14';
const hub=x=>wheel(x,277,{spokes:7,radius:83,rotor:51,labelText:'MICHELIN  CUP 2 R',caliper:p('M24-41L40-33 47-10 42 26 30 33 21 21 27-6Z','#eb4333')+l('M32-30L38-6 34 20','#5b1115',3),spokeArt:p('M-7-8L-15-59-10-60 2-23 11-60 16-58 6-8Z',u('darkRim'),'#c2b9ae',1.35)+l('M-11-53L-2-13 9-44','#131b25',2)});
export function exterior(){
 const defs=g('titanium',[[0,'#787d82'],[.12,'#dee1e2'],[.29,'#a8afb5'],[.388,'#f9f8f2'],[.45,'#b1b8bd'],[.58,'#616b74'],[.78,'#404750'],[.93,'#8c959b'],[1,'#383d45']])+
 g('shoulder',[[0,'#faf9ed'],[.32,'#a6aeb4'],[.45,'#727b82'],[1,'#1c2938']])+
 g('doorSkin',[[0,'#c5c9cf'],[.055,'#e4e8ea'],[.14,'#88959f'],[.45,'#4d5763'],[.79,'#384449'],[.97,'#98a7ad'],[1,'#4d555d']]);
 const wing=p('M910 148L948 114 1006 78 1055 80 1061 97 1042 97 1037 88 1019 89 969 150Z',cf,'#73808d',2)+
 l('M936 139L1009 83 1041 84','#abb1b7',2)+
 '<g data-ex-wing>'+p('M997 96L1063 96 1153 86 1140 99 1011 108Z',cf,dark,2)+
 p('M1053 77L1156 73 1147 113 1112 114 1079 101Z',u('darkRim'),dark,2)+l('M1061 80L1152 76','#d2dadf',2)+label(1104,96,'GTD',11,'#d2d6dd','font-weight="900" font-style="italic"')+screw(1085,92,3)+'</g>';
 const shell=p('M48 294L54 251 68 235 58 203 114 179Q177 158 393 145Q508 70 589 65Q699 57 795 88L974 142 1094 138 1116 171 1103 214 1121 237 1115 276 1008 301C1014 144 818 146 824 299L387 305C397 151 197 142 203 303L54 307Z',silver,'#161e25',3)+
 p('M73 194L157 165 393 144 444 153 339 162 205 175Z',cf)+
 p('M152 164L292 138 397 141 277 155Z',u('darkRim'))+
 times(5,i=>p('M'+(187+i*19)+' '+(159-i*3)+'l22-6 49-2-18 4Z',dark))+
 l('M86 193Q267 149 421 155M420 144Q604 6 905 126','#f0f4f5',2)+
 p('M394 149Q531 53 666 74Q713 76 785 100L876 139Q698 165 432 160Z',dark)+
 p('M434 149Q536 73 613 82L666 83 697 149Z M703 88L754 103 829 137 730 146Z',glass)+
 p('M484 143L573 91 652 87 681 103 638 95Z','#f9fcff','none',1,'opacity=".20"')+
 l('M439 151L696 150M727 149L847 139','#818e98',2)+
 p('M729 167Q823 131 982 147L1099 148 1106 200 1031 206Q918 137 829 209L743 243Z',u('shoulder'))+
 p('M983 145L994 139 1109 132 1113 145Z',cf)+
 p('M1050 162L1110 157 1103 209 1081 207Z','#35101c',dark,2)+
 times(3,i=>p('M'+(1055+i*18)+' 166l9-1 9 17-4 20-9 1 4-20Z','#ff3a27','#910f20',1,'data-ex-tail=""'))+
 p('M1027 239L1117 216 1125 258 1102 288 1007 309Z',cf,dark,2)+
 p('M1037 261L1124 236 1120 268 1099 276 1105 287 1013 307Z',dark)+
 l('M1047 240L1100 230','#ae151f',4)+l('M1018 297L1100 275','#697e8c',3)+
 times(3,i=>p('M'+(1031+i*25)+' '+(298-i*6)+'l14-4-11 15Z',cf))+
 p('M61 204L185 185 153 219 72 229Z',dark,'#293342',3)+
 p('M71 207L160 194 148 200 77 214Z','#d8f9ff','none',1,'data-ex-lamp=""')+
 times(3,i=>l('M'+(120+i*12)+' '+(205-i*2)+'l-7 10','#e6fbff',4,'data-ex-lamp=""'))+
 p('M66 238L135 228 102 253 86 290 46 290Z',dark)+
 p('M115 261L178 224 158 281 96 291Z',cf,'#151e22',3)+
 p('M29 300L151 287 182 265 203 313 21 313Z',cf,dark,2)+l('M21 308L193 301','#89939c',2)+
 p('M51 270L126 245 83 271ZM57 247L121 232 74 250Z',cf,dark,2)+
 p('M180 222Q256 133 357 168L425 183 391 284 373 211Q267 141 180 222Z',u('shoulder'))+
 times(6,i=>p('M'+(268+16*i)+' '+(169+Math.abs(2-i))+'l15-3-12 13-13 2Z',dark,'#868e94',1))+
 p('M375 191L438 184 461 281 402 282Z',cf,dark,2)+
 times(5,i=>l('M'+(383+5*i)+' '+(204+14*i)+'l31-6','#6e7880',2))+
 p('M369 312L396 275 416 298 803 277 825 251 838 316Z',cf,dark,2)+l('M381 307H826','#98a0a2',2)+
 p('M739 276L807 185 842 194 815 245 789 276Z',dark)+
 p('M761 267Q804 164 899 175L826 206 807 262Z',u('shoulder'))+
 p('M883 156h38l5 18-39 3Z',silver,'#495562',1.4);
 const cabin='<g data-far-door opacity="0">'+p('M466 165L482 60 575 34 725 44 783 172Z',glass,cf,9)+l('M486 111L765 105','#c7cbd0',3)+'</g>'+
 p('M421 161L456 287 726 280 752 163Z',rubber,dark,4)+
 p('M449 183L544 181 589 214 575 266 475 252Z',cf)+
 e(525,193,11,30,'none','#72777e',5)+
 p('M583 226L640 221 663 152 686 155 678 260 582 258Z',cf,'#525d63',4)+
 r(630,132,42,62,11,dark)+l('M648 152L624 221','#b53d32',6)+l('M472 272L718 266','#a7b3ba',3);
 const door='<g data-ex-door>'+p('M414 159L705 149 752 157 741 218 704 278 446 289Q416 225 414 159Z',u('doorSkin'),'#252931',2)+
 p('M424 166L746 155 689 173 436 183Z','#e4e9eb','none',1,'opacity=".45"')+
 p('M442 257L735 218 697 273 451 281Z',u('shoulder'),'none',1,'opacity=".37"')+
 l('M459 274L707 254 736 208','#9aa4aa',2)+
 r(673,165,50,12,6,'#35404e')+r(674,166,45,6,3,alu)+
 p('M428 163L419 135Q431 117 475 128L483 146 453 150 455 163Z',cf,dark,2)+
 l('M421 136L474 141','#dce4e3',2)+label(447,210,'GTD',13,'#ced8dd','font-weight="900" font-style="italic"')+'</g>';
 return svg('Mustang GTD · carbon widebody and active rear wing',e(592,353,587,27,u('shadow'))+hub(296)+hub(917)+'<g data-ex-body>'+wing+shell+cabin+door+
 l('M203 298C185 148 398 137 387 299M824 294C813 149 1023 140 1008 291','#171d21',5)+'</g>',defs)
}
function pulley(x,y,radius){
 return place(x,y,c(0,0,radius,rubber,dark,4)+c(0,0,radius*.75,alu)+times(7,i=>rotate(i*360/7,c(0,-radius*.54,radius*.135,dark)))+screw(0,0,radius*.22))
}
export function engine(){
 // Front-facing service view, plenum between the heads, accessories in front.
 const sides=times(2,i=>'<g transform="'+(i?'translate(1200 0) scale(-1 1)':'')+'">'+
  p('M272 113L453 103 521 373 335 430Z',alu,dark,6)+
  times(4,j=>tube('M'+(378+15*j)+' '+(155+j*58)+'q-87-11-98 70',23,'#66615d','#fce1c5'))+
  '<g transform="translate(331 135) rotate(-14)">'+r(0,0,121,285,22,rubber,alu,4)+
  r(15,14,92,256,17,'#213955','#566574',3)+
  times(4,j=>place(42,j*61+44,c(0,0,23,dark)+r(-15,-14,43,32,5,rubber,'#718190',2)+screw(10,2,6)+tube('M-12 0h-26l-11 10',8)))+
  times(8,j=>screw(97,30+j*32,4))+
  l('M74 26V252','#969ea8',5)+'</g>'+
  tube('M333 126Q253 128 260 202L287 369 257 465',13)+
  times(8,j=>l('M'+(254+3*j)+' '+(209+19*j)+'l19-4','#8a9aa3',4))+
  tube('M208 343Q191 455 305 484L426 498',24)+
  p('M179 283L193 255 429 93 456 109Z',u('darkRim'),dark,2)+screw(190,269,8)+screw(425,109,7)+'</g>');
 const blower=r(477,106,246,305,36,alu,dark,6)+r(493,115,214,267,26,rubber)+
  times(14,i=>r(504,131+i*16,192,11,5,alu,'#707d82',1))+
  times(7,i=>screw(484,141+i*38)+screw(714,141+i*38))+
  p('M526 345L552 429H648L674 345Z',alu,dark,4)+
  tube('M414 496L485 412H713L783 503 608 548H481Z',12)+
  [[420,492,36],[497,422,26],[600,416,46],[694,422,25],[778,499,36],[600,517,47],[491,527,23]].map(a=>pulley(...a)).join('');
 const intake=box(850,364,170,165)+hose('M932 444Q760 509 743 334Q740 267 666 266',765,442)+
  p('M672 231L757 245 761 291 672 305Z',rubber,alu,4)+times(6,i=>l('M'+(682+11*i)+' 243v48','#718597',5))+
  box(172,407,141,115)+cap(383,176,'#dfcd44')+reservoir(232,140,'#d48b71')+reservoir(936,137,'#77a6bd')+
  tube('M300 536C301 615 921 524 946 539',17)+tube('M219 156L228 213Q221 232 314 312',8);
 const cover=p('M458 115L509 93 691 93 742 115 715 329 682 373 518 373 485 329Z',cf,alu,5)+
  r(514,115,172,223,14,rubber,alu,3)+
  times(6,i=>l('M530 '+(137+10*i)+'h140M530 '+(269+10*i)+'h140','#657179',4))+
  label(534,235,'GTD',53,'#efefe9','font-weight="900" font-style="italic"')+label(532,257,'5.2   SUPERCHARGED',13)+
  times(4,i=>screw(490+i%2*220,127+Math.floor(i/2)*179,8));
 return bay('Predator · 5.2 litre supercharged dry-sump V8',sides+blower+intake,u('alloy'),cover)
}
