import {path as p,line as l,rect as r,circle as c,place,rotate,times,url as u,label,screw,gradient as g,ellipse as e} from './svg.mjs';
const alloy=u('alloy'),rub=u('rubber'),cf=u('weave'),dark='#070b0e';
export function materials(){
 return g('daylight',[[0,'#64849d'],[.24,'#b5cbd0'],[.43,'#f0eede'],[1,'#71736d']])+g('hide',[[0,'#0a1018'],[.24,'#484d54'],[.39,'#242934'],[.71,'#151721'],[.92,'#363e45'],[1,'#11141b']],'x1="0" y1=".25" x2="1" y2=".39"')+
 g('ledge',[[0,'#697481'],[.13,'#232732'],[.28,'#090b11'],[.72,'#161d24'],[.95,'#02040b'],[1,'#536170']])+
 g('smoke',[[0,'#d2f6ff88'],[.24,'#839ca65f'],[.6,'#09141b6e'],[1,'#172431ba']])+
 '<pattern id="mesh" width="7" height="6" patternUnits="userSpaceOnUse">'+r(0,0,7,6,0,dark)+p('M2 0L5 0 7 3 5 6H2L0 3Z','none','#39424c',.8)+'</pattern>'+
 '<radialGradient id="pool" cx="60%" cy="4%" r="91%"><stop stop-color="#697380"/><stop offset=".72" stop-color="#141b22"/><stop offset="1" stop-color="#050608"/></radialGradient>'
}
export const channel=(d,w,body='#1d2632',shine='#7e8d99')=>l(d,'#030507',w+3)+l(d,body,w)+l(d,shine,w*.25,'transform="translate(0 -1)"');
export const seams=(d,col)=>l(d,dark,2.5)+l(d,col,1,'stroke-dasharray="2.6 2"');
export const rivets=(pts,size=2)=>pts.map(([x,y])=>screw(x,y,size)).join('');
export const badge=(x,y,t,col='#f6f6ef',size=8)=>label(x,y,t,size,col,'font-weight="700" letter-spacing="0.7" text-anchor="middle"');
export const coupler=(x,y,a,w=21)=>place(x,y,rotate(a,r(-13,-w/2,26,w,3,rub,dark)+times(3,i=>r(-10+8*i,-w/2-1,4,w+2,1,alloy))+screw(0,0,2.5)));
export const cable=(d,col)=>l(d,'#080b0f',6)+l(d,col,3)+l(d,'#eae8e67d',.8,'transform="translate(0 -1)"');
export const loom=(d,w=12)=>l(d,dark,w+3)+l(d,'#333a42',w,'stroke-dasharray="2 2.5"')+l(d,'#8d97a655',1.6,'transform="translate(0 -2)"');
export const rig=(d,interior,door,inside)=>'<defs><clipPath id="opening">'+p(d,'white')+'</clipPath></defs>'+
 p(d,u('pool'),'#0b1116',5)+'<g clip-path="url(#opening)" data-well>'+interior+'</g>'+l(d,'#687683',1.8)+
 '<g data-ex-door>'+door+'<g data-return opacity="0">'+inside+'</g></g>';
export const farDoor=art=>'<g data-far-door opacity="0">'+art+'</g>';
// The rotor, hub, lettering and valve move with the rim. The caliper bolts to the upright.
export function runningGear(src,race,tire,accent){
 const disc=times(12,i=>rotate(i*30,times(3,j=>c(2+j*2,-37-j*3.6,.93,dark,'#aba99c',.35))))+
 c(0,0,30,'#222931','#1c2126',2)+times(12,j=>rotate(30*j,screw(0,-27,1.6)));
 const studs=race?p('M-11 0L-5-9H5L11 0 5 9H-5Z',alloy,dark,1.7)+c(0,0,5,dark,accent,1.5)+l('M3-4l7-7',accent,1.5):
 times(6,j=>rotate(j*60,screw(0,-10.6,2.25)))+c(0,0,6,dark,alloy)+p('M-3-2H3L0 4Z',accent);
 return src.replaceAll('<g data-review-wheel>','<g data-review-disc>'+disc+'</g><g data-review-wheel>')
 .replace(/<circle cx="0" cy="0" r="14"[^]*?r="5.4"[^>]+\/>/g,c(0,0,14.5,rub,'#82868b')+studs+c(34,50,2,alloy)+c(0,0,57,'none','#d5e6e93c',1.2))
 .replace(/<text x="0" y="-70"[^]*?<\/text>/g,'<g data-review-sidewall>'+times(2,j=>rotate(180*j,[...tire].map((letter,i)=>rotate((i-tire.length/2+.5)*5,badge(0,-68.5,letter,accent,6))).join('')+rotate(61,l('M-4-72h8',accent,3))+rotate(106,badge(0,-69,race?'RACING':'ACR',accent,5))))+'</g>');
}
// View through the far opening in the exterior inspection scene.
export function beyond(){
 return r(405,116,386,180,1,u('daylight'))+p('M408 188L457 176 516 178 562 169 613 177 644 173 714 182 793 168V261H408Z','#455a64')+
 r(410,193,387,48,1,'#75845a')+times(14,i=>r(415+29*i,170,2,37,0,'#8898a4'))+
 times(3,i=>r(408,196+4*i,380,3,0,i===1?'#73848c':'#b6c1c3'))+
 p('M411 224L776 209V267H411Z','#454c53')+l('M416 236L793 216','#c6c9ce',2)+r(413,244,372,76,3,u('ledge'))
}
