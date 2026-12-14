import {svg,path as p,line as l,circle as c,rect as r,ellipse as e,gradient as g,url as u,place,times,wheel,screw,tube,label,rotate,box,cap,reservoir} from './parts.mjs';
import {beyond,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,runningGear} from './eleventh-workshop.mjs';
const alloy=u('alloy'),carbon=u('weave'),black='#070c11',glass=u('glazing'),graph=u('darkRim'),hose=u('rubber'),hide=u('hide'),ledge=u('ledge'),mesh=u('mesh'),smoke=u('smoke');
const colors=(name,hex)=>g(name,hex.split(' ').map((v,i,a)=>[i/(a.length-1),'#'+v]));
const mirror=body=>body+'<g transform="translate(1200 0) scale(-1 1)">'+body+'</g>';

export {svg,p,l,c,r,e,g,u,place,times,screw,tube,label,rotate,box,cap,reservoir,materials,channel,seams,rivets,badge,coupler,loom,cable,rig,farDoor,alloy,carbon,black,glass,graph,hose,hide,ledge,mesh,smoke,colors,mirror};
const polar=(n,art)=>times(n,i=>rotate(360*i/n,art));
function tyre(n,rim,spare=false){
 const tread=c(0,0,100,u('tyre'),black,2)+polar(40,p('M-6-104H5L8-94L1-88L-5-90Z',hose,'#484947',.9)+p('M-4-87L7-91L4-82L-1-80Z','#202429','#3d4246',.6))+
 c(0,0,78,'none','#656566',1)+c(0,0,74,'none','#101317',3)+c(0,0,60,'none','#555558')+
 polar(2,badge(0,-63,'BFGoodrich','#d6d5c9',9)+rotate(90,badge(0,-64,'KDR  ·  37','#b8b6ab',7)))+
 c(0,0,54,black,'#696765',2)+c(0,0,50,'none',rim,6)+polar(22,screw(0,-50,1.9))+
 c(0,0,43,'none','#6f7478',2)+polar(n,p('M-5-43L6-43L3-15L8-10H-7Z',rim,'#777e83',1)+l('M-3-39L-1-19','#171b1d',2))+
 c(0,0,18,graph,black)+polar(6,screw(0,-13,2.7))+c(0,0,8,alloy)+c(0,0,6,black)+r(36,23,6,4,1,'#fca932');
 return (spare?'':c(0,0,43,graph)+polar(16,c(0,35,1.5,black))+r(-40,-16,13,31,6,'#ad4131'))+'<g '+(spare?'':'data-review-wheel')+'>'+tread+'</g>';
}
export function spare(x,y,angle=0){return place(x,y,rotate(angle,'<g transform="scale(.91)">'+tyre(8,graph,true)+'</g>'+channel('M-83-55L82 53M-76 58L79-57',9,'#393332','#958168')+r(-11,-9,22,18,3,alloy)+r(-6,-5,12,10,1,black)))}
export function running(front,rear,n,rim,spring){
 const suspension=[front,rear].map((x,j)=>place(x,292,'<g transform="scale('+(j?-1:1)+' 1)">'+
 channel('M-112-62L0 12L128-55M-91-85L0-14L97-101',10)+
 place(50,-115,rotate(26,r(-9,0,18,114,2,alloy)+times(11,i=>l('M-14 '+(i*8)+'l28 5',spring,5))))+p('M100-10L136-29L144 69L111 68Z',hose,black,3)+'</g>')).join('');
 return [e(596,398,590,22,u('shadow'))+p('M107 204L282 126H924L1080 224L900 293H275Z',black)+suspension+p('M280 264H904L813 317H363Z',carbon,black,4)+channel('M341 310H825',9)+times(17,i=>screw(384+24*i,303,2)),
 [front,rear].map(x=>place(x,292,tyre(n,rim))).join('')];
}
export const lamp=(x,y,n)=>place(x,y,r(-5,-5,10*n+10,21,5,black,'#56616b',2)+'<g data-ex-lamp>'+times(n,j=>r(j*10,0,9,11,2,alloy)+c(4+j*10,5,3.5,'#ecfdff'))+'</g>');
export const race=(x,y,no)=>place(x,y,r(0,0,53,55,2,'#ffbc38','#241812',2)+r(0,0,53,13,1,'#c72b1d')+badge(26,10,'DAKAR','white',8)+badge(26,37,no,black,25)+badge(26,49,'ULTIMATE',black,6));
export const bull=(x,y)=>place(x,y,c(0,0,47,'#efad26')+p('M-80-6L-61-11L-68-20L-55-18L-42-32L-31-26L-18-28Q2-37 22-23L52-20Q72-17 77-33L84-34Q78-12 58-10L71 5L92 12L95 18L64 13L45 4L29 9L47 19L51 28L17 21L7 8L-20 5L-26 12L-9 22L-8 28L-34 21L-42 10L-56 28L-86 30L-90 25L-66 20L-53 4L-74 8Z','#be1537','#fff',2)+l('M-56-12l7 2M9-26L-1-16L-12-13M37-16L27-6L30 6','#f8ded9',2));
export function door(d,window,x,y,skin,trim,cage,seat,name,glassX){
 const bench=place(seat,265,'<g data-backrest>'+p('M-36-148Q-19-166 19-153L14-115L28-102L6 4H-19L-7-94L-36-106Z',graph,'#878990',2)+
 p('M-32-142H7L3-120H-17Q-39-119-32-142M-16-103L-35-77L-22-48L-31-23H-2L7-100Z',hide,black,2)+badge(-11,-128,seat===569?'RECARO':seat===602?'M-SPORT':'sparco','white',8)+r(-9,-94,12,14,3,black,alloy)+
 '<g data-webbing>'+l('M25-91L-10-89L-48-12',trim,10)+seams('M24-89L-9-87L-48-11','white')+r(-38,-55,17,13,2,alloy)+r(-34,-51,9,5,1,black)+'</g></g>'+
 p('M-113-18Q-99-40-62-15L-20-6L3-21L8 2H-108Z',hide,trim,2)+r(-94,3,101,10,2,graph)+rivets([[-85,8],[-7,8]],3));
 const well=p(window,u('daylight'))+'<g data-opposite>'+p(window,glass)+channel('M435 165L672 74',5)+'</g>'+
 channel('M'+x+' 150L530 60H687L648 289M435 276L678 66',10,cage)+bench+
 place(x,180,p('M-10-34H39L58-11L49 21L-10 37Z',carbon,black,3)+r(25,-46,19,23,2,graph)+r(36,-42,8,17,2,'#a6ddde')+
 channel('M35 5L80-7',11)+place(80,-7,rotate(-16,r(-6,-32,12,64,5,hose,'#879299',2)+r(-6,-29,12,4,0,trim)))+
 tube('M73 91L56 29',5)+r(50,12,12,28,5,black,'#777')+times(3,j=>r(12+13*j,64,9,20,2,alloy))+loom('M32 22Q63 46 10 57',6))+
 channel('M'+x+' 206L658 274M430 277L669 197',9,cage)+channel('M421 289L663 288',13)+
 place(x+105,265,r(-30,-10,60,18,8,'#bf261e',black)+r(-19,-11,5,20,0,alloy)+r(15,-11,5,20,0,alloy)+badge(0,1,'FIRE','white',5));
 const net=times(6,i=>l('M'+(glassX-70+i*21)+' 107l8 49','#101820',2))+times(3,i=>l('M'+(glassX-74)+' '+(118+i*12)+'h107','#13161a',2));
 const pane=p(window,glass,black,6)+p(window,smoke)+
 '<g clip-path="url(#pane)" opacity=".52">'+net+l('M381 154L668 75M387 162L674 84','#95b3c7',3)+'</g>'+place(glassX,107,r(0,0,60,48,4,'#c5e8f311','#a1b1bc')+r(4,4,35,38,2,'#12223288','#91a1ab')+rivets([[4,4],[56,4],[4,43],[56,43]],1.7));
 const panel=p(d,carbon,black,3)+pane+channel('M'+(x+15)+' 190l132 21',9)+l('M'+(x+52)+' 176l17 26 15-25',trim,7);
 const pad=place(x+8,151,r(-3,0,32,40,4,graph,black,2)+r(1,3,24,18,1,'#88bbc7')+times(5,i=>r(2+i*5,23,3,4,1,i===1?trim:alloy))+badge(13,16,'0',black,11)+cable('M3 37q-5 22 14 31',trim));
 const bulk=place(seat+30,162,r(-6,-54,19,154,4,carbon)+times(8,i=>screw(1,-43+i*18,2))+loom('M10-42q41 15 2 99',6));
 return '<defs><clipPath id="pane">'+p(window,'white')+'</clipPath></defs>'+farDoor(panel)+rig(d,well+pad+bulk,p(d,u('paint'),black,3)+skin+pane+badge(glassX+29,99,name,'white',8)+r(x+162,y,31,7,3,black,alloy)+l(d,'#080a0c',2),
 p('M'+x+' 166l16 12 8 101-15 5Z',graph,'#aaa',2)+channel('M'+(x+20)+' 181l60 25',7));
}


export function bay(title,color,deck,inside,defs=''){
 const corners=mirror(p('M50 380L95 103L327 32H508L410 189L297 564L133 628Z',carbon,graph,6)+
  channel('M99 582L224 95L464 46',24,color)+channel('M132 506L355 603',21)+
  place(206,175,c(0,0,58,graph,black,7)+c(0,0,40,alloy)+polar(6,screw(0,29,5))+c(0,0,19,black)+c(0,0,11,color))+
  place(187,320,rotate(12,r(-38,-64,76,212,13,graph,black,3)+times(2,j=>place(-18+j*36,-55,r(-15,0,30,190,9,alloy,black)+r(-15,16,30,57,0,hose)+times(3,i=>r(-16,i*75,32,9,0,'#333942'))+c(0,5,10,color))))))+
  channel('M244 611H966',25)+channel('M347 62H912',18);
 const base=r(14,14,1172,672,64,u('pool'),'#39444b',3)+corners+inside+badge(600,659,title,'#d9e5e9',15);
 return svg(title,base+'<g id="reviewEngineCover">'+deck+'</g>',materials()+defs,'0 0 1200 700')
}
export function bank(x,y,n,col,logo){
 return place(x,y,r(-69,-48,138,n*72+26,22,graph,black,5)+r(-58,-36,116,n*72+7,15,col,'#808889',3)+
 times(n,j=>place(0,72*j,r(-40,-23,52,41,6,hose,black,3)+r(-32,-19,36,31,6,black)+screw(-13,-5,6)+r(-57,-9,30,17,3,'#585454')+loom('M-52 0q-23 0-28 27',8)+rivets([[-52,-26],[49,-26],[-51,29],[49,29]],3)))+
 place(32,n*36-32,rotate(-90,badge(0,0,logo,'#edf5f4',13)))+loom('M-81-18v'+n*72,16))
}
export function compressor(x,y){
 return place(x,y,channel('M0-57Q-70-57-68 9T10 74H74',33,'#967756','#ebe1c7')+c(0,0,66,alloy,black,3)+
 c(0,0,52,graph,'#e3e6e9',2)+polar(10,screw(0,-59,3))+c(0,0,46,black)+
 '<g data-impeller>'+polar(13,p('M3 0Q27-3 4-45Q7-24-9-7Z',alloy,'#4e5457'))+'</g>'+c(0,0,9,alloy)+screw(0,0,5))
}
export function air(x,y,w,h){return place(x,y,r(0,0,w,h,12,mesh,alloy,5)+times(Math.floor((h-16)/6),i=>l('M7 '+(8+6*i)+'h'+(w-14),'#93a0ab',1.7))+times(5,j=>r(10+(w-24)*j/4,0,5,h,0,graph)))}
export function fan(x,y){return place(x,y,c(0,0,77,mesh,graph,6)+'<g data-impeller>'+polar(9,p('M0 0Q41-25 54-45L27-65Q30-40-11-11Z',graph,'#848a91'))+'</g>'+c(0,0,22,black,alloy,3)+screw(0,0,8)+polar(3,channel('M0-23L0-77',6)))}
export function ducts(x,y,count,width){return place(x,y,times(count,i=>place(0,i*18,p('M0 0H'+width+'l-11 13H9Z',black,'#62666c',1)+l('M8 11h'+(width-20),'#717b85',2))))}

