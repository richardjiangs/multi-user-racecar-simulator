export * from './svg.mjs';
import {gradient as g,rect as r,path as p,ellipse as e,line as l,screw,times,svg,url as u,tube,place,circle as c,label} from './svg.mjs';
export function bay(name,body,color,cover){
 const rim=p('M60 116Q149 45 302 43H907Q1065 52 1143 129L1121 575 956 646H228L65 577Z',color,'#424d57',6)+
 p('M136 149L291 83H925L1050 167 1028 519 918 597H267L148 500Z','#10161c','#424850',6)+
 times(34,i=>l('M'+(330+i*16)+' 63l8 19','#121b23',5))+
 times(2,i=>place(i?1026:171,271,c(0,0,68,u('darkRim'),'#070a0e',5)+c(0,0,46,u('alloy'))+c(0,0,28,'#0a1017')+screw(0,0,14)+times(6,j=>screw(42*Math.sin(j*Math.PI/3),42*Math.cos(j*Math.PI/3),5))))+
 r(282,554,628,59,5,u('rubber'))+times(54,i=>l('M'+(301+i*11)+' 565v36','#6b7980',3))+
 times(15,i=>screw(165+i*62,625,4));
 return svg(name,rim+body+'<g id="reviewEngineCover">'+cover+'</g>','','0 0 1200 700')
}
export const hose=(d,x,y)=>tube(d,34)+place(x,y,times(6,i=>l('M'+i*7+' -17v34','#56606a',3)));
export const cap=(x,y,col)=>place(x,y,c(0,0,23,u('rubber'),'#9a9d9b',3)+c(0,0,15,col)+l('M-9 0h18','#202b30',5));
export const box=(x,y,w,h)=>place(x,y,r(0,0,w,h,11,u('rubber'),'#54616c',3)+times(10,i=>l('M'+(14+i*(w-28)/9)+' 11v'+(h-22),'#5b666e',3))+screw(7,6)+screw(w-7,h-6));
export const reservoir=(x,y,col)=>place(x,y,r(-51,-27,100,74,19,'#bebbb0','#686e70',4)+r(-47,16,92,27,9,col)+cap(0,-9,'#e7bc51'));
