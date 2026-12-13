// Driver's sightline over the two fender tops. The passive cowl hides the
// steering shaft. The switch bank bolts to the angled bulkhead behind it.
function ferrariCell(ctx,q,s,overview){
 const {P,G,C,R,T,dark,bolt,metal,carbon}=q;
 const ca=ctx.canvas,cache='pitWeave';
 if(!ca[cache]){
   let a=document.createElement('canvas');a.width=a.height=96;
   let b=a.getContext('2d');
   b.fillStyle='#111116';b.fillRect(0,0,96,96);
   for(let j=-4;j<26;j++)for(let i=-3;i<24;i++){
    b.fillStyle=(j+i)%2?'#25252a':'#38383a';
    b.fillRect(i*4+((j%4+4)%4)*1,j*4,3.7,3.4);
    b.fillStyle='#94959438';b.fillRect(i*4+((j%4+4)%4)*1,j*4,1,3.5)
   }
   ca[cache]=ctx.createPattern(a,'repeat')
 }
 const twill=ca[cache],steel=G(0,-114,4,-75,['#414149','#171820','#0e0d10','#292a30','#060608']),
 shade=G(-400,-80,490,102,['#0a0a0dd9','#41506144','#030206bc','#3030396e','#080709de']),
 flannel=G(33,-139,23,12,['#141315','#323035','#19191e','#060608']);
 const rosso=G(0,-158,0,-33,['#7d0b14','#ff4234','#c7090e','#5e050c','#d4131c']);
 const carbonPart=(path,col='#787580',width=1.1)=>{P(path,twill,col,width);P(path,shade)};
 for(let side of [-1,1]){
  ctx.save();ctx.scale(side,1);if(side<0)ctx.translate(-160,0);
  P('M135-75Q277-121 362-114C428-135 447-162 510-168Q657-179 776-44L797 41Z',rosso,'#2b0307',2);
  P('M273-100Q407-118 447-145L472-153Q457-128 403-96Z','#ffd522');
  P('M401-125Q506-188 622-135Q518-170 445-119Z','#ffffff5a');
  P('M467-134Q520-157 589-134L672-78 411-94Z','#100c11');
  for(let j=0;j<5;j++)P('M'+(471-j*9)+' '+(-135+j*7)+'q57-15 '+(115+15*j)+' 2l7 6q-68-14 -'+(130+15*j)+'-2Z',steel,'#605759',.65);
  P('M404-106L631-95 704-39 531-33Z',rosso);
  P('M578-164L622-174 678-108 633-116Z','#fae92b');
  ctx.restore();
 }
 P('M-2000-61L-450-119 342-104 720-115 2100-30V900H-2000Z','#06070a');
 const brow='M-500-105L-306-119Q54-135 330-113L805-107 985 1Q365-51 234-24L-206-16-477 40Z';
 P(brow,flannel,'#101013',4);
 P('M-440-100Q-29-135 628-94L668-89Q145-103-440-91Z','#66646f4d');
 P('M-433-93L-327-70 285-76 440-98',null,'#7c797a',1.5);
 P('M-638-148L-581-120-497-99-342-87-137-61 72-58 485-84 828-113 900-18 599 123-355 212-599 30Z',dark);
 carbonPart('M-590-100L-277-75 0-53 470-83 909-107 931 18 677 142 510 193 430 129 222 125 185 19-221 64-339 155-508 110Z');
 P('M-530-84Q-22-24 535-89L789-101M-406-54L-351-52',null,'#ffffff71',2);
 for(let i=0;i<13;i++){let x=i*84-375;bolt(x,-51-Math.abs(x)*.035,3.1)}
 P('M-245-43Q-225-67-165-58L205-49Q245-13 228 54L192 273-160 271-220 84Z','#030405',dark,5);
 for(let side of [-1,1]){
  ctx.save();ctx.scale(side,1);
  P('M108-24L142-13Q155 123 201 258L112 351 36 213Z',G(68,0,175,0,['#231509','#855937','#cfa981','#37251e','#090a0d']),'#272126',2);
  P('M136 22L187 251 196 263',null,'#eabc87',2.7);
  P('M166 31L190 10 204 134 190 151Z',carbon,'#626172',1);
  P('M0 373L109 205 156 166 200 255 252 401Z',G(0,181,125,291,['#04050b','#181a1d','#05060a']),dark,4);
  ctx.restore();
 }
 // Pedestal behind the display, sensor grilles and two metal fasteners.
 P('M-178-84L-143-126Q-72-136 113-126L165-102 157-66-175-50Z',steel,'#070608',4);
 P('M-171-91L-144-124Q0-132 110-123L163-99 139-105Z',flannel,'#66646b',1);
 R(-163,-103,317,26,8,'#020207','#656369',1.2);
 for(let x of [-115,41]){R(x,-127,96,6,2,metal);R(x+5,-125,86,2,0,dark)}
 for(let i=0;i<20;i++)R(-144+i*14.9,-100,6,19,2,steel);
 // Tub couplings, ribbed cable bundle, pressure hoses and vent pull.
 carbonPart('M-971-1322L-826-1190Q-461-540-394-201L-372-67-236-56-225 79-314 139-494 94Z');
 P('M-417-195L-387-98-399-74-450-222-558-558',null,'#8a8787',4);
 P('M-624-564L-454-204-400-53',null,'#09090c',34);
 P('M-622-564L-452-204-398-53',null,'#9d2326',5);
 carbonPart('M718-48Q807-411 1005-979L1398-946 1041 81Z');
 P('M760-91Q856-440 1008-885',null,'#86272b',5);
 P('M-471-211L-428-154-403-56-302-40',null,'#6a131a',9);
 for(let j=0;j<4;j++){
  let x=-272+j*4,y=-83+30*j;
  let hose='M'+x+' '+y+'C-377 '+(y-5)+' -359 '+(y-74)+' -429 '+(y-103);
  P(hose,null,'#060608',12);P(hose,null,'#3d3e44',6);ctx.save();ctx.setLineDash([2,3]);P(hose,null,'#969498',5);ctx.restore();P(hose,null,'#0805068c',4);
  R(x-8,y-7,18,16,3,metal,dark);C(x-6,y,8,'#141318','#9498a8',1);bolt(x-7,y,3)
 }
 for(let x of [-341,598]){
  C(x,-41,31,dark,metal,3);C(x,-41,25,twill,'#050507',6);
  for(let j=0;j<15;j++){
   let a=j*2.39996,r=4.9*Math.sqrt(j);
   C(x+r*Math.cos(a),-41+r*Math.sin(a),1.9,'#ad9059',dark,.5)
  }
 }
 P('M571-55C543-127 625-144 645-86Q657-31 710-9M589-21Q618 31 736 28',null,dark,13);
 P('M571-59C543-131 625-148 645-90Q657-35 710-13M589-25Q618 27 736 24',null,'#605a59',2);
 carbonPart('M488-12L656-43 817 35 776 149 512 91Z');
 P('M515 0L651-27 794 37 635 64 537 41Z',G(598,-20,591,55,['#221911','#885824','#d8ae65','#966734','#342116']),dark,4);
 P('M525 0L650-21 760 28M535 7L642 49',null,'#ffdb95',1.8);
 P('M684 39L831-5 904 118 756 198 732 107Z',twill,dark,7);
 P('M733 31L805 9 873 109 788 77Z',G(768,23,795,124,['#ffec99','#d0a100','#6f2b05']));
 if(overview){
  P('M-380-12L-319 121-302 378-386 624M867 9L781 97 715 284 767 667',null,'#941d1d',16);
  P('M-373-11L-312 121-295 378-379 624M860 9L774 97 708 284 760 667',null,'#f24a28',2);
 }
 return twill;
}

