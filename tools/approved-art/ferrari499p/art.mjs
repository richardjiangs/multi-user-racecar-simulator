import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from '../parts.mjs';
import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from '../eleventh-workshop.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber'),hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

const rosso=u('rosso'),gold=u('gold'),belts=u('belts'),scarlet='#f32218';
const defs=materials()+g('rosso',[[0,'#610307'],[.09,'#df0004'],[.25,'#ff4735'],[.38,'#c40a0c'],[.48,'#e40805'],[.55,'#970003'],[.81,'#470209'],[1,'#b80c0c']])+
 colors('gold','fff8ac f8ca07 e9aa00 815000 ecb220')+colors('belts','ff5a48 d9151a 7b050a dc262c')+
 colors('scar','ff8b6d ff211d da080b 730107 3a0307')+colors('foil','5d4840 f2ddc5 968276 d7cbc0 856a56')+
 '<pattern id="radiator" width="5" height="8" patternUnits="userSpaceOnUse">'+r(0,0,5,8,0,'#313033')+l('M0 0L4 4 0 8M4 0V8','#938f89',1)+'</pattern>';
function shield(x,y){
 return place(x,y,p('M-7-10L0-9 7-10 6 0Q6 5 0 10Q-6 5-6 0Z',gold,black,.8)+l('M-6-8H6','white')+l('M-6-8H-2','green')+l('M2-8H6','red')+p('M1 6L-2 3 0 0-3-4-2-7 1-5 0-4 3-1 4-5 5 0 3 2 1 2 3 6H2L0 4Z',black)+l('M1-1L-4-2-3 1',black,.8))
}
function labelPanel(x,y){
 return place(x,y,r(0,0,56,43,.5,'#c60616')+r(0,34,56,9,0,'#f6f5ec')+p('M6 4H32L30 10H13L12 14Q37 10 29 25Q25 34 3 31L5 25Q21 28 22 22T4 21ZM34 10L43 4H51L47 32H39L42 12 34 16Z','white')+badge(28,41,'WEC','#182535',8))
}
export function exterior(){
 // Side view, using axle centres as the two datum points.
 const opening='M499 357Q504 325 541 312L606 307 645 315 651 363 610 404 507 404Q496 400 499 357Z';
 const window='M513 352Q522 322 550 317L604 314 634 320 637 337 585 351Z';
 const door=p(opening+window,carbon,'#2c0d0e',1,'fill-rule="evenodd"')+
 '<g data-door-glass>'+p(window,smoke,'#07090d',2)+p('M517 347L551 318 585 317 546 349Z','#bdd9ec49')+p('M553 349L565 320H612L608 345Z','#1c283933','#7a8086',.75)+
 l('M557 322L610 321','#87929d',.8)+'</g>'+
 p('M500 355L583 355 643 341 650 364 609 404H505Z',rosso)+l('M506 375L632 369','#ff9b8b',1)+
 p('M605 309L645 315 648 329 613 317Z',gold)+l('M636 347L648 356','#fdda16',3)+
 r(614,322,23,13,1,'#100f0a','#747368',.75)+badge(626,332,'51','#e8fc59',10)+
 badge(539,366,'GENESYS','white',6)+labelPanel(522,390)+
 channel('M520 355L509 338',3)+p('M479 337Q483 326 511 328Q522 329 518 342Z',gold,'#745101',.8)+
 p('M482 336L516 338 516 342Z',graph)+r(601,353,17,4,1,black,'#ae7371',.5)+rivets([[530,351],[548,350],[574,349],[642,333],[627,368]],.97);
 const interior=beyond().replace('x="405"','x="405"').replace('y="116"','y="116"');
 const well=place(292,239,'<g transform="scale(.5)">'+interior+'</g>')+
 '<g data-opposite>'+p('M499 346L648 337V407H497Z',carbon)+
 p('M504 364L570 354 626 350 601 395 506 397Z',ledge)+channel('M515 365L597 358 613 363',5)+l('M525 369L583 366',scarlet,1)+
 r(535,354,18,3,1,alloy)+'</g>'+
 p('M496 349L533 354 550 370 515 385 497 384Z',graph,black)+
 p('M501 350L528 349 536 357 506 354Z',carbon)+
 tube('M519 361L549 368',5)+coupler(535,365,14,6)+
 place(551,366,rotate(16,r(-4,-16,7,33,3,hose,alloy,.8)+r(-7,-11,4,17,1,carbon)+times(5,i=>c(2,-11+i*5,1.1,['#fbffb6','white','red','#99ff8b','#ec96ff'][i]))))+
 p('M521 376L575 381 586 391H532Z',carbon,'#787f85',.55)+
 times(6,i=>place(536+i*5,378+i*.65,r(0,0,3.6,5,.6,black)+c(1.8,1,1.4,['#90fb43','#ee42dd','#4cabff'][i%3])))+
 '<g data-fixed-backrest>'+p('M549 397L574 389 600 353 614 323Q619 315 640 323L641 357 608 401Z',carbon,'#949899',1.3)+
 p('M557 395Q594 365 610 341L622 342 603 380 585 399Z',hide,'#a99769')+p('M601 326Q616 317 631 328L626 349 607 347 599 342Z',hide,'#b8a678',1.2)+
 badge(614,337,'Sabelt','#fbe484',4)+p('M566 396Q581 375 593 377L604 372 609 393 577 399Z',hose,'#54565b')+
 seams('M566 394L589 380 601 379','#f4c647')+'</g>'+
 '<g data-webbing>'+channel('M611 349L575 392 559 390',4,'#ac100e','#f16239')+place(595,368,rotate(40,r(-4,-5,8,11,1,alloy)+r(-2,-4,4,9,0,belts)))+c(574,391,4.6,alloy)+c(574,391,2.8,'#b60701')+'</g>'+
 p('M498 396Q547 401 611 395L626 384 620 404 499 405Z',carbon,'#819091',1)+badge(562,403,'499P',gold,4.5);
 const inner=p('M507 357L646 340 646 365 612 401 509 401Z',carbon,alloy,1)+p('M519 369L634 354 602 396H520Z',hide,'#58626b')+
 channel('M525 390L565 365 608 361',6)+r(556,361,29,5,1,belts)+r(534,379,10,7,2,alloy)+rivets([[517,366],[633,354],[609,394],[519,394]]);
 const flank=p('M248 443L264 401Q351 329 406 340L453 345Q529 298 554 302L582 294 631 291 676 285 846 331 905 349 1030 355 1018 437 951 437C958 317 819 317 830 438H456C474 319 320 322 338 439Z',rosso,black,1)+
 p('M438 352Q523 296 579 302L637 304 662 341 550 351Z',glass,'#30272d')+
 p('M451 348L509 316 530 311 486 344Z','#d1e6eb55')+l('M460 345L511 319','#adb3b3',1)+
 p('M474 332Q521 303 561 303L635 305 609 313 514 319Z',gold)+badge(536,313,'Ferrari',black,7)+
 p('M573 301Q581 286 632 291L635 282 658 281 670 275 671 282 705 282 825 300 864 302 902 280 980 277 938 334 1016 336 985 352 823 339 669 304Z',carbon,'#55555c',1)+
 p('M578 301L662 299Q773 306 851 343L883 332Q782 297 667 291L615 291Z',graph)+
 badge(667,292,'ADLER','#e0e3e8',9)+p('M656 281L659 269 673 268 688 275 676 282Z',carbon,'#3a4047')+l('M662 270L657 256M673 270V262',alloy,1)+screw(666,273,1.6)+
 p('M877 335L969 273 1030 274 1031 316 990 357 972 357 999 318 949 318 915 341Z',carbon,'#484346',1)+p('M930 318L953 304H1031V318Z',gold)+
 l('M949 307H1031',black,2)+l('M929 343L955 320M941 349L972 320M954 352L987 320','#323337',3)+badge(988,296,'LARSEN','white',6)+rivets([[969,283],[1015,281],[1023,311],[995,310]],1)+
 p('M646 307Q768 317 824 352L890 331 841 382 756 395 650 363Z',rosso)+badge(747,349,'RICHARD MILLE','white',9)+badge(675,316,'Cetilar','white',7)+
 p('M479 373Q712 378 797 364L806 434 479 437Z',u('scar'))+
 p('M537 432Q572 427 610 416T744 404L798 431Z',mesh)+p('M739 398L764 401 748 436H730Z',carbon)+
 p('M593 302H640L651 317 663 328 785 420Q742 406 705 410L631 341V316L595 311Z',gold)+
 l('M596 301L601 311M636 345L718 411','#610806',2)+l('M651 367L760 368','#ffdfad',1)+
 p('M762 372Q868 303 936 343L982 357 1039 354 1036 360 983 370 968 400 970 422 951 436C971 313 817 314 832 434L797 433 776 400Z',u('scar'))+
 l('M790 362Q885 303 958 357','#ff7153',1.4)+p('M971 382L989 365 1026 365 1027 440H950L971 428Z',carbon,black)+p('M993 376L1025 383 1025 407 983 405Z',mesh)+badge(1001,398,'VISTAJET','white',6)+
 '<g data-ex-tail>'+l('M978 358L1038 355','#ff4628',2.7)+'</g>'+r(978,416,48,9,.4,'#1e438c')+badge(1002,423,'MICHELIN','white',6)+
 p('M453 433H839V441H451Z',carbon,'#464850',.7)+l('M470 438H817','#afaa96',.9)+
 labelPanel(522,390)+r(479,406,27,23,0,'#ede4dc')+badge(492,416,'HYPER','#b0130d',6)+badge(492,425,'CAR','#b0130d',8)+times(3,i=>c(516,396+12*i,4,alloy))+
 rig(opening,well,door,inner)+
 p('M263 403Q326 347 380 340Q411 335 493 353L480 367 478 425H457Q463 357 407 349Q337 345 334 435L271 431Z',u('scar'))+
 p('M478 391Q479 344 502 361L503 378Z',black)+shield(463,374)+
 p('M263 402Q295 382 314 382L303 420 282 423Z',glass,black,1)+times(3,i=>r(292+i*5,393,3,19,1,black))+
 '<g data-ex-lamp>'+l('M264 402L292 388','#f5ffff',3)+l('M268 404L290 393','#b1d9ff',1)+'</g>'+
 p('M246 430L334 433 347 450 256 452Z',carbon,black)+l('M252 449L337 448','#c0c7c9',1.5)+badge(306,442,'VISTAJET','white',5)+l('M320 368Q368 323 444 347','#ff887977',1.4);
 const wheelArt=wheel(0,0,{spokes:6,labelText:'',spokeArt:p('M-6-13L-6-34-14-57-9-59 0-40 8-59 13-58 5-32 6-12Z',black,'#5b5856',1.1)+l('M-3-12L-3-31-10-54','#84929e',.7),caliper:r(28,-22,14,48,5,'#837263',graph)});
 const rims=[395,891].map(x=>place(x,406,'<g transform="scale(.69)">'+runningGear(wheelArt,true,'MICHELIN','#edf4ef').replace('data-review-disc>','data-review-disc opacity=".55">').replace('data-review-sidewall>','data-review-sidewall>'+times(2,i=>rotate(i*180,l('M-44-56Q0-87 44-56','#223970',9))))+'</g>')).join('');
 return svg('Ferrari 499P • 51 • Le Mans',e(641,445,401,25,u('shadow'))+farDoor(door)+'<g data-ex-body>'+flank+'</g>'+rims,defs,'220 197 840 301')
}

export function engine(){
 // From the rear of the 120° assembly, with intercooler outriggers.
 const casting=colors('al','26313b 60656a 383c41 9b9e9f 626365 25292b 585d60');
 const al=u('al'),foil=u('foil');
 const pair=(x,y,d)=>place(x,y,rotate(d,r(-25,-18,50,36,4,'#142452',black,3)+times(3,i=>r(-22+i*18,-20,6,40,2,alloy))+screw(0,-16,4)));
 // Lower crossmember, suspension pickups, sill ducts, header tank and cable runs.
 const chassis=mirror(p('M0 0H600V699H0Z',u('scar'))+p('M40 8L464 54H600V696H345L89 574Z',carbon,'#1a1e27',7)+
 p('M113 168L528 60H600V526L355 563 124 465Z',mesh,graph,6)+
 p('M21 439L100 442 272 563 361 659 162 685 23 624Z',ledge,black,5)+
 p('M45 462L96 465 272 591 130 641 59 586Z',carbon,graph,5)+
 times(6,i=>l('M'+(75+i*12)+' '+(493+i*9)+'l19 74','#505159',6))+
 p('M269 188L511 65 545 184 318 358 158 285Z',graph,black,4)+
 tube('M128 249Q153 170 261 234T397 268',24,'#49484a','#9f9c96')+coupler(287,248,26,29)+
 channel('M72 236L241 279 300 364 477 543H600',21)+channel('M48 344L187 210 286 196 462 267',12)+
 box(189,190,87,68)+r(193,212,73,19,1,alloy)+badge(229,226,'BOSCH','#202124',12)+
 cable('M204 212C198 282 130 296 152 373S278 490 363 539L447 535V481','#d76a1a')+
 loom('M228 252L197 319 252 433Q267 479 310 512L421 556 536 545',15)+
 channel('M52 521L393 519 499 466',13)+channel('M169 615L369 551 403 464',13)+
 place(314,520,rotate(18,r(-76,-9,184,18,6,alloy)+r(-40,-19,108,38,6,graph,black,3)+times(11,i=>l('M'+(i*9-40)+' -20l10 39','#d5af47',5))+coupler(-49,0,0,42)+coupler(69,0,0,42)))+
 p('M216 658L397 568H600V697H352Z',graph,black,4)+times(6,i=>p('M'+(261+i*32)+' 654l54-46h22l-48 52Z',mesh,'#3a4246',2))+
 rivets([[40,462],[54,595],[190,599],[278,514],[501,103],[315,507],[457,509],[405,615],[522,546],[339,569]],6))+
 r(425,565,350,98,13,ledge,black,6)+r(438,578,324,74,7,carbon,'#4c5354',2)+rivets([[440,581],[440,645],[760,581],[760,645]],4)+
 p('M372 142Q429 46 600 43Q771 46 828 142L740 181H460Z',carbon,'#7f848b',4)+
 r(493,78,214,63,20,graph,alloy,3)+r(503,87,194,47,16,mesh,black,3)+badge(600,116,'F E R R A R I','#e0e0df',19);
 const half=p('M12 67L310 15 560 29 577 87 371 114 294 201 212 194 139 142Z',carbon,'#63543e',4)+
 r(80,103,178,69,15,ledge)+times(12,i=>l('M'+(99+i*13)+' 115v39','#637076',4))+
 p('M450 248L503 198 588 217 600 505H487L423 432Z',al,black,5)+
 place(512,271,rotate(-31,p('M-99-20H68V165L-90 157Z',al,'#22272d',4)+r(-96,-17,114,138,15,graph,alloy,5)+c(-42,56,42,hose,al,9)+c(-42,56,27,al,black,3)+c(-42,56,12,alloy)+times(8,i=>place(-42,56,rotate(i*45,screw(0,-36,4))))+times(4,i=>r(-87,134+i*8,141,4,2,alloy))+
 r(-107,0,27,111,11,carbon,al,3)+times(3,i=>screw(-92,14+i*41,6))))+
 p('M418 297L481 189 581 158 561 337 492 286Z',foil,'#503f3d',5)+times(16,i=>l('M'+(479+i*4)+' '+(202+i%4*4)+'l-18 58 30 12','#674e3c',1.4))+
 place(483,247,c(0,0,45,'#695748',foil,7)+c(0,0,35,al,'#3c3935',4)+c(0,0,24,black)+
 '<g data-impeller>'+times(11,i=>rotate(i*360/11,p('M-2 0Q12-14 1-22L-8-21Q6-10 0 0Z',alloy)))+'</g>'+c(0,0,5,alloy))+
 channel('M420 370L475 422 507 417 554 376',15)+
 tube('M116 358Q112 309 182 311L272 312Q332 312 401 360L453 385',36,'#777878','#dde1e5')+pair(162,314,-10)+pair(427,375,25)+
 p('M32 362L172 344 257 368 392 428 468 461 451 517 53 421Z',alloy,black,4)+
 p('M35 375L223 379 457 466 449 506 43 417Z',u('radiator'),graph,4)+
 l('M42 405L240 431 449 490','#282c32',6)+
 times(3,i=>place(72+i*73,359+i*8,p('M-11 10L0-17 11-14 17 14Z',al,black,3)+screw(5,-6,4)))+
 channel('M290 396L504 186',19,'#252933','#989da2')+coupler(350,338,-45,23)+screw(294,392,9)+
 cable('M226 393L248 434 390 456 423 433 508 449','#bb302a')+
 loom('M407 288L381 342 420 429 512 444 537 470',10)+r(374,321,33,61,8,graph,black,3)+times(3,i=>r(379,330+i*13,24,6,2,gold))+
 channel('M338 462Q356 392 420 397L510 381 545 327',13)+rivets([[383,404],[457,318],[483,338],[391,367],[418,415],[489,473],[518,440]],5);
 const center=r(485,430,230,91,23,al,black,4)+times(5,i=>l('M493 '+(450+i*12)+'h214','#a5a9ac',4))+
 p('M444 181Q600 109 756 181L683 227 665 311 620 360H580L535 311 517 227Z',carbon,black,4)+
 p('M470 173Q600 122 730 173L708 179Q600 155 492 179Z',gold)+
 p('M554 161L646 161 666 262 636 342 618 355 622 493 578 493 582 355 564 342 534 262Z',ledge,'#090b0e',7)+
 p('M562 202L635 202 653 258 626 334 579 334 548 258Z',graph,'#494d53',3)+
 r(574,174,52,23,4,black,alloy,2)+r(579,180,42,12,1,graph)+shield(600,267)+
 e(600,468,27,35,black,alloy,4)+c(600,468,17,graph,'#666',3)+times(10,i=>place(600,468,rotate(i*36,r(-2,-17,4,7,1,alloy))))+
 mirror(rivets([[499,169],[520,186],[556,258],[568,311],[513,446],[535,504]],4));
 const cover=mirror(p('M0 0H600V700H0Z',rosso)+p('M30 0L323 30 482 627 0 680Z',u('scar'),black,3)+p('M59 22L261 55 390 498 98 535Z',carbon,graph,5)+times(8,i=>p('M'+(69+i*6)+' '+(84+i*54)+'l'+(187+i*10)+' -8 11 28 -'+(190+i*10)+' 12Z',mesh,graph,4))+p('M351 0H443L584 700 503 700Z',gold))+
 p('M492 36H708L648 516 617 690H583L552 516Z',carbon,black,4)+l('M600 42V678','#717983',7)+badge(600,594,'499 P','white',25)+shield(600,83);
 return svg('499P • combustion engine, hot vee and outboard coolers',r(0,0,1200,700,18,u('pool'))+chassis+mirror(half)+center+
 badge(600,606,'F E R R A R I     /     4 9 9 P','#ffce39',17)+badge(600,638,'120°  V6     ·     2 992 cm³     ·     TWIN TURBO','#adb9c4',13)+
 '<g id="reviewEngineCover">'+cover+'</g>',defs+casting,'0 0 1200 700')
}
