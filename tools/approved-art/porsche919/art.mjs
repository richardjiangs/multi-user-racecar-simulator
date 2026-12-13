import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../eleventh-workshop.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber'),hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';
const pearl=u('pearl'),onyx=u('onyx'),foil=u('wrap'),red='#cf1025',merlot=u('merlot'),gilt=u('gold');
const defs=materials()+colors('pearl','a0a6ae ffffff faf9f5 d4d3cf f7f4f1 bbb8b6 847d7d')+
 colors('onyx','585259 211e23 0c0a0d 100d10 1e1918 030304')+colors('merlot','ff5158 d5011b a10019 620710')+
 colors('gold','5e3b0a f4af35 ffe199 9e5f07 f5c86c')+colors('wrap','61452d d6a653 f6dbac 887051 d0b887 44301d')+
 '<pattern id="names" width="47" height="8" patternUnits="userSpaceOnUse">'+
 r(0,0,47,8,0,'#c81727')+times(2,j=>times(14,i=>r(3*i+j*2,4*j+1,1.7,1.9-((i+j)%3)*.4,.1,'#ffa29a')))+
 '</pattern><pattern id="cooler" width="10" height="12" patternUnits="userSpaceOnUse">'+r(0,0,10,12,0,black)+l('M1 0V12M2 1L9 6 2 11','#998d80',2)+'</pattern>';
const title=(x,y,name,size,col='#211c1e',space=1.4)=>label(x,y,name,size,col,'text-anchor="middle" letter-spacing="'+space+'" font-weight="bold"');
function porsche(x,y,w){
 // Outline the square-cut lettering in the fin stripe.
 return place(x,y,'<g transform="scale('+w/158+' .95)">'+l('M1 12V2H19V7H1M25 2H43V12H25ZM50 12V2H68V7H50M60 7L69 12M91 2H75V7H91V12H74M114 2H97V12H114M119 1V13M119 7H135M135 1V13M158 2H141V12H158M141 7H158','#261d1b',2.35)+'</g>')
}
function cabin(){
 const d='M490 326L504 282Q558 253 656 271L667 344 636 384 587 399 521 394 491 366Z';
 const glasshouse='M490 326L504 282Q558 253 656 271L664 322 607 341 540 343Z';
 const window='M525 312L531 295Q533 289 542 289L602 290 590 313Z';
 const tub=place(0,104,beyond())+
 '<g data-opposite>'+p('M485 326L653 317 673 404H474Z',carbon)+
 p('M482 327L512 272Q579 270 644 278L659 318Z',smoke,'#191923',4)+l('M547 321L604 325 637 317',black,5)+'</g>'+
 channel('M509 352L528 285 602 269 644 279 662 361',6)+
 '<g data-fixed-backrest>'+p('M546 391L568 382Q603 359 602 313L600 294Q616 284 644 301L650 351 617 390Z',carbon,'#666d74',2)+
 p('M542 391L573 377 593 358 604 325 623 338 612 369 586 392Z',hide)+seams('M560 389Q604 366 605 333','#787980')+
 p('M584 330L579 300Q603 282 638 298L641 331Z',gilt,'#171415',1)+p('M582 321L588 303 610 299 627 309 626 327 593 328Z',hide)+
 badge(604,317,'PORSCHE','white',4.5)+l('M582 324L605 327 636 323','#edcd88',1.5)+'</g>'+
 '<g data-webbing>'+l('M620 331L585 375 566 369M605 334L585 375 572 390M618 375L585 375','#061821',8)+
 seams('M620 331L585 375 566 369M605 334L585 375 572 390','#628798')+r(602,343,11,6,1,'#ffe195',black)+c(585,375,6,alloy)+c(585,375,4,'#e92717')+'</g>'+
 p('M482 317L524 327 537 348 521 356 521 377 483 372Z',carbon,black)+
 place(536,344,rotate(32,r(-4,-18,9,36,3,onyx,alloy,.8)+r(-12,-4,10,9,1,alloy)+times(5,i=>c(4,i*5-12,1.4,['red','orange','#4cc','#fd6','#e0f'][i]))))+
 l('M534 363L566 379 575 377','#61676c',4)+p('M502 364L562 381 625 378 654 370 618 401H492Z',carbon,black)+
 times(8,i=>c(509+i*5,368+i*1.5,1.7,i%3===0?red:alloy))+
 tube('M514 393L630 388 656 368',4)+rivets([[616,382],[645,374],[555,387],[521,383]],2);
 const panel=p(d,pearl,'#4a4645',1.4)+p(glasshouse,onyx,black,1)+
 p('M499 321L514 285Q578 265 648 278L656 320 584 338 532 336Z',glass)+
 p('M515 286Q590 266 645 277L575 314 517 324Z','#e5eef027')+p(window,smoke,'#262326',3)+
 l('M526 313H589L601 290','#aaa397',.9)+l('M518 335L523 292 532 279M616 277L610 330','#07090b',1.5)+
 c(642,304,4,'#e46d24')+c(642,304,2.6,black)+
 p('M500 333Q543 355 649 330L627 355 531 361Z','#ffffff91')+
 p('M568 363L606 365 622 350 647 344 643 357 609 373Z','#aeaaa5')+r(638,344,14,8,2,graph)+
 p('M496 354L551 356V396L517 396 495 373Z',merlot)+r(497,355,53,21,1,'#151c3b')+label(504,370,'LE MANS',9,'white','font-style="italic" font-weight="bold"')+
 p('M496 389L512 382H522V397H510V392L498 397Z','white')+rivets([[511,320],[607,359],[620,369],[548,337],[651,290]],1.4);
 const inner=p('M493 328L554 350 660 331 631 382 578 396 525 389 496 359Z',carbon,black)+
 p('M521 346L575 358 639 347 599 382 540 378Z',ledge,graph,1.4)+
 tube('M552 360L573 371 626 358',5,'#45484b','white')+l('M581 369L611 362',red,4)+r(539,369,12,7,1,alloy)+
 rivets([[508,350],[555,383],[594,388],[637,351],[545,358]],2);
 return {d,tub,panel,inner}
}



export function exterior(){
 const {d,tub,panel,inner}=cabin();
 const tail=p('M665 239L1027 242 1056 269 1066 289 995 311 768 304 678 278Z',pearl,graph)+
 p('M989 241L1028 242 1068 268 1076 280 1033 307 986 306Z',onyx)+
 p('M972 241L996 241 991 311 966 301Z',u('names'))+porsche(781,244,157)+
 label(780,276,'919 tribute',21,red,'font-weight="bold" font-style="italic"')+
 p('M1013 304L1045 272 1109 267 1156 293 1056 306Z',onyx)+
 tube('M1032 291L1107 278',9)+l('M1070 279L1112 274','#dbd8ca',3)+
 p('M1097 279L1122 235 1205 236 1205 325 1186 359 1125 358 1125 329 1097 322Z',onyx,black,1.5)+
 '<g data-ex-wing>'+p('M1118 236L1124 225 1206 225 1206 234 1126 237Z',carbon,'#848386',1)+l('M1124 227H1203','#d6dfec',1.5)+'</g>'+
 badge(1163,243,'CHOPARD','white',10)+badge(1162,251,'OFFICIAL TIMING PARTNER','white',4)+
 badge(1164,278,'VELTINS','white',14)+title(1157,343,'70',24,'#ffffff',-1)+badge(1158,354,'PORSCHE','white',5)+
 rivets([[1104,285],[1168,287],[1190,303],[1136,318],[1182,349]],1.6);
 const tubFlank=p('M126 441Q156 282 399 307Q527 235 670 257L784 302Q938 280 1078 324L1126 328 1125 430 1047 444 1046 381C1039 295 907 302 906 396L908 441 423 443 425 391C417 280 272 283 256 389L260 452Z',pearl,black,1.3)+
 p('M421 402L782 388 917 365 908 429 915 456H430Z',onyx)+p('M422 425L913 419 908 452 426 456Z',carbon)+
 l('M435 449L903 440','#686162',2)+p('M419 373Q599 427 915 385L909 405Q878 433 581 427L420 419Z',u('names'))+
 p('M562 358L684 332Q757 339 793 369L891 370 879 388Q732 405 616 398L588 382Z',pearl)+
 p('M581 364L591 431 711 417Q607 410 581 364Z',onyx)+p('M587 395L669 421 591 426Z','#48081288')+
 p('M867 375L917 365 907 385 867 391Z','#92888a')+p('M871 379L904 375 892 385 872 389Z',graph)+
 l('M679 327L686 363 684 395M785 303L792 369H871M420 347L575 363 601 359M619 398L687 373','#625857',.8)+
 r(697,359,21,9,1,onyx)+place(686,370,'<g transform="scale(1 .56)">'+porsche(0,0,91)+'</g>')+title(744,388,'INTELLIGENT',9,'#121214',3.05)+title(756,397,'PERFORMANCE',9,'#111215',3.45)+
 title(858,325,'SCHAEFFLER',14,'#1e171c',.5)+badge(467,344,'CHOPARD','#211718',9)+
 r(468,355,81,79,1,red,'#651226',.7)+r(468,355,81,21,1,'#101634')+label(472,370,'24h',12,'white','font-style="italic" font-weight="bold"')+p('M491 388L511 382H522V429H508V395L493 400Z','white')+
 p('M400 308Q488 235 651 252L717 287Q782 310 722 318L656 325 615 337 526 341Z',onyx,'#33282c',1.8)+
 p('M402 307Q472 265 563 259L639 263 655 281 523 277 485 298 460 321Z',glass)+
 p('M405 308L466 276 498 269 474 317Z',smoke)+l('M441 296Q498 267 584 272','#d5ebf3',1.3)+
 p('M536 254V240L681 239 684 260 671 265Q600 248 536 254Z',pearl,graph,.7)+p('M574 238L577 214 581 233H639L653 225 648 232H680V239Z',onyx)+
 l('M684 254L691 278 731 296M705 286L734 325','#61595e',1.3)+r(686,298,42,19,8,black)+c(716,307,5,glass,'#5c575b')+
 badge(564,250,'Mobil 1',black,11)+badge(540,270,'919  HYBRID',red,5)+
 p('M462 322L475 307 483 306 475 325Z',onyx)+p('M468 310L474 300H487L484 308 477 312Z',pearl,graph)+
 rivets([[481,321],[557,349],[690,361],[680,248],[695,336],[858,357],[787,390],[714,290]],1.4)+
 rig(d,tub,panel,inner);
 const bib=(x,y)=>place(x,y,e(0,0,5,6,'white')+times(6,i=>e(0,5+i*3.3,8.8-i*.7,2.6,'white','#6c6c6f',.7))+
 c(-2,-1,1,black)+c(2,-1,1,black)+l('M-5 4L-12 10-6 15M6 4L13 10 8 14','white',3)+l('M-5 17L-2 32M5 17L2 32','white',3));
 const nose=p('M124 435Q150 304 337 303L394 308 436 347 423 360Q387 283 301 316Q234 343 264 451H113Z',onyx,'#241c26',1)+
 p('M194 331Q255 292 350 304L394 306 430 342 419 351Q368 280 279 326L261 350Z',pearl)+
 p('M193 332Q228 315 247 314L279 327 260 352Q228 333 193 332Z',u('names'))+
 p('M134 411Q167 328 248 349Q198 350 160 421Z','#fff4f00d')+
 e(216,360,14,10,'none','white',2)+badge(216,363,'Esso','white',7)+bib(217,387)+
 badge(146,402,'SCHAEFFLER','white',6)+badge(145,415,'CHOPARD','white',8)+
 p('M111 447L127 432 252 435 268 456 109 455Z',carbon,black)+
 '<g data-ex-flap>'+p('M109 451L128 430 180 433 203 442 254 449 262 454H113Z',onyx)+l('M110 453L250 452','#71727c',2)+'</g>'+
 p('M1051 440C1066 318 977 293 918 342Q976 288 1061 318L1126 326 1127 422Z',onyx,black)+
 p('M1006 302L1041 312 1034 323 1004 312Z',u('names'))+badge(1091,342,'Mobil 1','white',12)+bib(1095,369)+
 p('M1050 438L1130 419 1126 438Z',carbon,'#9a9195',1)+l('M973 297Q1031 300 1094 326','#fff9',1.6);
 const spoke=p('M-9-8L-6-33-8-59-4-59 0-31 5-59 8-59 5-29 8-9Z',onyx,'#5c5959',.9)+l('M-5-14L-4-32-7-58','#b0a69b',.65);
 const rim=runningGear(wheel(0,0,{spokes:10,spokeArt:spoke,labelText:'',caliper:r(-44,-22,14,46,6,graph,black)}),true,'MICHELIN','#cec1a7')
 .replaceAll('url(#alloy)','url(#darkRim)').replace('data-review-sidewall>','data-review-sidewall>'+l('M-16 70l2 8m2-8 2 8','#db2438',2)+c(-21,-62,2.2,'#ebe17b'));
 return svg('Porsche 919 Hybrid Evo • 919 Tribute',e(639,459,560,23,u('shadow'))+farDoor(panel)+'<g data-ex-body>'+tail+tubFlank+nose+'</g>'+place(340,390,rim)+place(979,396,'<g transform="scale(.9)">'+rim+'</g>'),defs,'64 126 1180 423')
}

export function engine(){
 const plate=colors('heat','42352b 7e5c3e 93755d e8d6ab 988670 493921')+
 colors('mag','4a0b41 b94a94 602387 240932')+colors('cyan','064a62 45c2e9 08779d 053342')+
 '<pattern id="wrinkles" width="12" height="8" patternUnits="userSpaceOnUse">'+l('M0 6L4 1 6 7 12 3M0 1L4 3 8 0','#45290955',1.2)+'</pattern>';
 const heat=u('heat');
 const panel=d=>p(d,foil,'#584336',3)+p(d,u('wrinkles'));
 const pipe=(d,w)=>tube(d,w,'#775b43','#efca9a')+l(d,'#f7d7b381',w*.86,'stroke-dasharray="2 4"')+l(d,'#543b27a6',w,'stroke-dasharray="1 11"')+l(d,'#e4e5e157',w*.28,'transform="translate(0 -6)"');
 const body=mirror(p('M0 0H600V700H0Z',pearl)+p('M19 114L288 21 600 13V700H10Z',onyx,black,3)+
 p('M165 65L449 11H600V200L402 231 227 167Z',carbon,graph,4)+
 panel('M333 95L473 32H600V216L355 266Z')+
 p('M15 0H425L314 101 86 198 50 448H0Z',pearl)+p('M14 76L228 0H279L108 87 33 169Z',merlot)+
 p('M68 160L266 110 335 481 86 552Z',graph,alloy,4)+p('M81 174L251 134 314 467 95 530Z',u('cooler'),black,5)+
 channel('M81 185L308 465M101 506L245 159',6,'#443936','#948568')+
 times(4,i=>l('M'+(86+i*3)+' '+(215+i*82)+'l'+(172+i*11)+' -50','#c8bcab',2.3))+
 channel('M223 163L330 479 489 560',21)+coupler(260,271,71,27)+box(315,152,81,124)+
 cap(355,153,gilt)+loom('M369 212Q438 236 397 298L446 386 438 477 485 541',17)+
 cable('M387 143Q457 176 465 232T464 327L567 424','#ef700c')+
 channel('M274 140L359 134 489 252',13)+coupler(314,137,0,17)+
 channel('M69 508L338 527 478 338M211 448L326 510 390 569',18)+
 rivets([[77,170],[98,218],[106,340],[113,476],[249,145],[293,355],[282,300],[399,158],[437,102],[483,55],[319,245]],5));
 const attachments=mirror(p('M279 438L389 417 516 434 553 577 466 519 380 524Z',graph,black,4)+
  box(320,348,79,117)+cable('M343 349Q305 293 394 276L435 241','#b86933')+channel('M328 426L422 502 551 455',18)+
  loom('M331 356Q258 340 272 406T373 459L485 496',11)+
  tube('M216 455L326 434Q388 432 417 356',14)+coupler(316,436,-10,22)+
  channel('M111 531L335 478 457 536',14)+rivets([[321,361],[383,350],[381,437],[384,477],[272,439]],5));
 const motor=mirror(place(464,269,rotate(-27,r(-76,-68,156,216,12,graph,black,6)+r(-68,-59,132,193,9,heat,black,6)+
 r(-55,-51,113,177,11,onyx,graph,5)+times(2,i=>place(0,80*i-10,c(0,0,29,graph,alloy,3)+c(0,0,16,onyx)+c(0,0,8,alloy)+times(6,j=>rotate(j*60,screw(0,-22,4)))+
 loom('M-56 0L-23-21 0-8 31-28 71-30',8)+r(-40,-19,20,13,3,'#8b6e20',black,2)))+
 times(5,i=>screw(-65,-47+i*40,5)))))+
 p('M431 102L522 23 653 14 781 133 721 221 557 269 436 214Z',ledge,alloy,5)+
 times(4,i=>place(492+i*71,194+Math.sin(i*1.12)*32,rotate(26-i*18,r(-26,-41,52,91,11,u('mag'),black,5)+times(3,j=>r(-25,-34+j*33,51,8,1,alloy)))))+
 p('M515 6H646L675 94 757 146Q681 243 459 155L525 85Z',carbon,alloy,4)+
 p('M534 7H631L666 106 731 143Q618 209 482 149L542 91Z',ledge,'#2f343c',5)+
 r(559,64,70,29,3,gilt,black,1)+badge(594,83,'CAUTION',black,10)+
 panel('M368 344L422 295 486 308 556 393 505 444 403 406Z')+
 panel('M723 192L790 185 846 257 787 297 742 269Z')+
 pipe('M353 372Q357 488 467 461L584 393 641 324',45)+
 pipe('M835 274Q905 313 751 408L645 483Q597 508 647 584',42)+
 place(647,584,e(0,0,24,17,heat,black,2)+e(0,1,18,13,black))+
 pipe('M749 299Q753 401 582 539L462 555',35)+
 place(613,308,c(0,0,89,heat,black,4)+c(0,0,65,graph,heat,6)+c(0,0,46,black,alloy,4)+
 '<g data-impeller>'+times(13,j=>rotate(j*360/13,p('M-6-4Q10-18 3-44L15-39Q21-18 2-5Z',alloy)))+'</g>'+c(0,0,11,heat,alloy,4)+times(10,j=>rotate(j*36,screw(0,-55,5))))+
 panel('M505 274L542 211 612 203 689 225 747 212 832 284 787 321 708 290 660 261 588 245Z')+
 pipe('M681 331C674 404 508 438 564 565',39)+coupler(629,401,-39,45)+
 e(564,564,23,16,heat,black,2)+e(564,565,18,11,black)+
 cable('M431 303Q340 247 297 306L241 365 99 401','#375068')+
 coupler(329,287,-25,17)+loom('M836 238L889 267 902 400 912 412 1041 456',15);
 const springs=mirror(p('M323 635L427 479 564 515 600 641V700H313Z',carbon,alloy,3)+
 channel('M379 639L169 528 288 667M165 491L464 583',19)+
 p('M80 700L84 578Q153 490 298 578L346 700Z',hose,black,6)+
 times(8,i=>l('M'+(94+i*26)+' 700l-6-116','#141414',4))+
 place(398,560,rotate(22,r(-92,-8,201,16,5,alloy)+r(-77,-24,126,48,9,u('cyan'),black,4)+
 times(4,j=>r(-66+j*26,-24,6,48,1,graph))+r(-49,-8,53,12,1,'#c5d5dc')+badge(-23,2,'DAMPER',black,7)+coupler(48,0,0,39)+
 r(-64,29,106,26,8,u('cyan'),black,3)+times(3,i=>screw(-48+32*i,42,5))+c(108,0,17,gilt,black,3)+screw(108,0,8)))+
 channel('M301 621L348 687 485 577',14)+rivets([[308,533],[333,586],[457,618],[479,573],[398,651]],6))+
 r(417,623,366,67,8,onyx,graph,4)+badge(600,653,'9 1 9   H Y B R I D   E V O','white',18)+badge(600,675,'2.0 L   /   V4    •    90°    /    TURBO','#d0b693',12);
 const cover=mirror(p('M0 0H600V700H0Z',pearl)+p('M0 0H178L121 576 0 671Z',onyx)+p('M166 0H232L187 698H113Z',u('names'))+
 p('M297 69L485 103 530 469 286 508Z',onyx,graph,5)+times(8,i=>p('M295 '+(89+i*48)+'l'+(182+i*5)+' 13 9 23-'+(189+i*5)+'-5Z',carbon,graph,3)))+
 p('M581 0H619L609 606 591 606Z',onyx)+porsche(424,632,352);
 return svg('919 Evo • V4, single turbo and rear suspension',body+attachments+motor+springs+'<g id="reviewEngineCover">'+cover+'</g>',defs+plate,'0 0 1200 700')
}
