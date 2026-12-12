import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,cap,box,bay,screw,tube,hose,label,reservoir,rotate} from '../parts.mjs';
const red=u('mica'),black='#0e1318',alu=u('alloy'),glass=u('glazing'),rub=u('rubber');
function bbs(x){
 return wheel(x,276,{radius:78,rotor:45,spokes:10,labelText:'POTENZA',caliper:p('M22-38L36-35Q53-6 38 23L24 28Z','#da2f1b'),spokeArt:p('M-5-9L-15-58-10-59 0-26 9-59 14-59 5-9Z',alu,'#30343c',1)+l('M-12-54L0-15 11-54','#c1c3bb',1.7)})
}
export function exterior(){
 const color=g('mica',[[0,'#a40518'],[.18,'#e72127'],[.32,'#f77a67'],[.42,'#ff3832'],[.58,'#c71717'],[.85,'#750516'],[1,'#ce2926']]);
 return svg('Mazda RX-7 Spirit R · FD3S Type A',e(591,353,580,25,u('shadow'))+bbs(288)+bbs(927)+
 '<g data-ex-body>'+p('M44 293L34 249Q41 209 143 188Q214 158 414 149C538 53 656 33 786 81L994 149Q1095 153 1130 181L1137 238 1146 248 1127 288 1013 303C1017 158 835 151 841 299L375 303C379 156 198 154 202 306L72 307Z',red,'#4a0e13',3)+
 p('M417 151Q557 48 689 68Q773 71 902 134L790 153Q630 169 417 151Z',black)+
 p('M443 149Q544 74 650 78Q714 76 744 111L741 149Q550 165 443 149ZM771 112L784 97 867 133 774 145Z',glass)+
 l('M445 145Q601 43 716 88M801 94L995 151','#ffb19d',2)+
 p('M763 80L846 103 1008 149 954 149Z',glass)+
 p('M952 158L960 114H930L950 98 1129 103 1113 121H1091L1096 160H1067L1056 118 983 116 973 158Z',red,'#6d0d17',2)+
 l('M951 104L1115 108M978 121l-11 28','#ffa894',2)+
 p('M997 176Q1070 162 1127 177L1133 212Q1028 218 997 176Z',black)+
 times(2,i=>e(1061+i*41,191,18,15,'#bc1820','#58202a',3)+e(1061+i*41,191,12,10,'#ff5642').replace('<ellipse','<ellipse data-ex-tail=""'))+
 l('M1011 229Q1112 234 1136 223M1019 270L1137 257','#831017',3)+p('M1023 301L1051 279 1133 276 1114 298Z',rub)+
 e(1116,287,21,9,black,alu,4)+e(1076,289,18,8,black,alu,4)+
 l('M61 227C145 193 173 180 270 168Q344 161 418 165M192 267C214 145 359 156 390 255M817 251Q868 128 981 194','#ff9b86',3)+
 p('M38 249Q124 215 174 230L147 287 44 289Z',black)+times(4,i=>l('M66 '+(248+i*10)+'l74-10','#424d58',2))+
 p('M41 303L171 288 198 305 192 313 38 314Z',rub)+
 '<g data-pop style="transform-origin:206px 175px;transition:transform .35s">'+p('M99 201L109 143Q160 148 206 175Z',red,'#771417',2)+p('M99 200L108 145 121 152 122 191Z',black)+l('M109 187l4-34','#fff0cd',6,'data-ex-lamp=""')+'</g>'+
 p('M63 219Q99 200 173 196L151 209 71 231Z',alu,'#72222a',2)+l('M72 221l37-12','#f89a28',6)+
 p('M383 192L430 191 420 271Q388 253 383 192Z',black)+l('M386 192Q399 230 425 224','#ce221e',6)+
 p('M428 164L753 153 720 285 436 284Z',rub)+p('M552 238L654 223 692 112 723 113 683 260 573 264Z','#b82027','#371621',3)+
 l('M672 162L616 241M541 258H690','#323435',6)+e(514,179,11,28,'none','#60636b',4)+
 '<g data-far-door opacity="0">'+p('M496 145L554 49 709 26 745 157Z',glass,red,6)+'</g>'+
 '<g data-ex-door>'+p('M422 158Q583 169 768 147Q759 237 730 288L430 293Q411 267 422 158Z',red,'#67101b',2)+
 l('M433 171Q581 181 728 162M443 271L713 259','#ff8870',2)+p('M718 155L767 141 750 188 723 188Z',black)+r(734,152,8,26,4,alu)+
 p('M439 161L451 141Q428 123 472 121Q498 123 493 139L471 146 463 165Z',red,'#711217',2)+
 label(454,211,'SPIRIT',10,'#eeeeea','font-style="italic"')+label(492,212,'R',13,'#fff')+'</g>'+
 p('M373 292Q623 292 836 269L844 305 370 311Z',red)+l('M378 298L839 285','#ee5747',2)+
 c(821,173,17,'none','#851521',2)+e(336,185,11,4,'#e99a27')+'</g>',color)
}
export function engine(){
 const turbo=(x,y)=>place(x,y,c(0,0,59,u('darkRim'),black,3)+c(0,0,42,alu)+c(0,0,30,black)+times(12,i=>rotate(i*30,p('M0 0L-11-27 2-24 8-7Z',alu)))+screw(0,0,10)+times(6,i=>rotate(i*60,screw(0,-48,4))));
 const runners=times(4,j=>tube('M'+(476+j*35)+' 322Q'+(414+j*49)+' 220 '+(514+j*34)+' 170',29,'#788087','#f9f6ea'));
 const rotors=times(2,i=>place(563,260+125*i,r(-102,-63,206,126,24,u('darkRim'),alu,5)+times(11,j=>l('M-96 '+(j*10-48)+'h192','#1d2931',4))+screw(-79,-29,8)+screw(79,29,8)));
 return bay('13B-REW · sequential twin turbo rotary',box(805,352,170,167)+reservoir(274,128,'#84a895')+reservoir(903,144,'#c8ad72')+
 rotors+tube('M750 137Q859 275 735 364L724 465',39,'#7b665e')+turbo(754,212)+turbo(773,335)+runners+
 box(248,331,143,184)+tube('M314 394Q325 254 428 272L501 298',53)+times(10,i=>l('M'+(324+i*10)+' '+(293-Math.sin(i/6)*44)+'l22 42','#74797c',4))+
 p('M430 236Q517 172 639 181L675 278 650 371 451 359Z',alu,black,4)+
 times(5,i=>l('M477 '+(243+20*i)+'h164','#5a666a',9))+
 cap(475,388,'#d3ae43')+hose('M922 434Q826 516 680 485L609 412',708,493)+
 tube('M437 421Q359 535 561 553H810',18)+tube('M681 306Q658 412 742 433',14)+
 times(3,i=>place(496+i*63,465,c(0,0,32,rub,alu,3)+screw(0,0,13)))+
 tube('M168 253L409 121H786L1035 255',18,'#ba2027','#ffa797')+
 times(2,i=>place(i?1030:171,262,c(0,0,38,'none','#ae1524',12)+screw(0,-30,6)+screw(27,8,6))),
 '#a71620',r(449,203,218,149,19,rub,alu,4)+times(7,i=>l('M465 '+(219+18*i)+'h184','#6c7378',4))+r(473,248,173,52,4,black)+label(504,269,'ROTARY',22)+label(490,288,'TWIN TURBO  13B',15,'#eb5347')+screw(461,219)+screw(652,332));
}
