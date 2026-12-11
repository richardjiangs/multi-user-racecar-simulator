// Drawing primitives. Vehicles define their own panel, glazing and powertrain geometry.
export const path = (d, fill, stroke = 'none', width = 1, extra = '') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
export const line = (d, stroke, width = 1, extra = '') => path(d, 'none', stroke, width, extra);
export const circle = (x, y, r, fill, stroke = 'none', width = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const ellipse = (x, y, rx, ry, fill, stroke = 'none', width = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const rect = (x, y, w, h, rx, fill, stroke = 'none', width = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const label = (x,y,value,size=11,color='#d7e0e2',more='') =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="Arial,sans-serif" font-size="${size}" ${more}>${value}</text>`;
export const times = (n, draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
export const place = (x,y,art,attr='') => `<g transform="translate(${x} ${y})" ${attr}>${art}</g>`;
export const rotate = (angle,art) => `<g transform="rotate(${angle})">${art}</g>`;
export const url = id => `url(#${id})`;
export function gradient(id,stops,attr='x1="0" y1="0" x2="0" y2="1"'){
  return `<linearGradient id="${id}" ${attr}>${stops.map(([offset,color])=>`<stop offset="${offset}" stop-color="${color}"/>`).join('')}</linearGradient>`;
}
export const baseMaterials = () => [
  gradient('alloy',[[0,'#aeb8bd'],[.22,'#637481'],[.37,'#dce2e2'],[.53,'#889ca9'],[.75,'#334551'],[1,'#8595a1']]),
  gradient('rubber',[[0,'#29343c'],[.32,'#141d24'],[.53,'#35434b'],[1,'#090e14']]),
  gradient('glazing',[[0,'#919998'],[.28,'#3e565e'],[.57,'#172838'],[.7,'#273e4a'],[1,'#0d1721']]),
  gradient('darkRim',[[0,'#626d78'],[.27,'#293745'],[.49,'#4b5461'],[.75,'#151c26'],[1,'#697785']]),
  '<radialGradient id="tyre"><stop offset=".68" stop-color="#0b1017"/><stop offset=".84" stop-color="#39434d"/><stop offset=".96" stop-color="#141b21"/><stop offset="1" stop-color="#070c12"/></radialGradient>',
  '<radialGradient id="shadow"><stop stop-color="#061017" stop-opacity=".85"/><stop offset=".8" stop-color="#071016" stop-opacity=".45"/><stop offset="1" stop-color="#05090e" stop-opacity="0"/></radialGradient>',
  '<pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#17232d"/><path d="M-3 0l6 6M0-3l9 9M3-3l6 6" stroke="#354652" stroke-width="1"/></pattern>',
].join('');
export function svg(name,geometry,defs='',viewBox='0 0 1200 430'){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${name}"><defs>${baseMaterials()}${defs}</defs>${geometry}</svg>`;
}
export const screw = (x,y,r=5) => circle(x,y,r,'#9ba6ad','#263d4c',1)+line(`M${x-r*.5} ${y+r*.35}l${r} ${-r*.7}`,'#273845',1);
export const tube = (d,w,color='#121d26',highlight='#687986') =>
  line(d,'#090f14',w+4,'stroke-linecap="round"')+line(d,color,w,'stroke-linecap="round"')+line(d,highlight,Math.max(1,w*.15),'stroke-linecap="round" opacity=".58" transform="translate(0 -3)"');
export function wheel(x,y,{radius=79,spokes,spokeArt,caliper,rotor=48,labelText}){
  return place(x,y,
    circle(0,0,radius,url('tyre'),'#111919',1.8)+circle(0,0,radius-6,'none','#647580',.75)+
    circle(0,0,radius-13,'#131e27','#333f4a',1.3)+circle(0,0,rotor,url('alloy'),'#243746',1)+
    circle(0,0,rotor-9,'none','#53646c',.7)+times(24,i=>rotate(i*15,line(`M1 ${9-rotor}l3-6`,'#394c5c',1.2)))+
    caliper+`<g data-review-wheel>`+times(spokes,i=>rotate(i*360/spokes,spokeArt))+
    circle(0,0,60,'none',url('darkRim'),3)+circle(0,0,14,url('darkRim'),'#78939b',1)+
    times(5,i=>rotate(i*72,circle(0,-10,2,'#050e17','#80969f',.6)))+circle(0,0,5.4,url('alloy'))+'</g>'+
    label(0,-radius+9,labelText,5,'#8799a4','text-anchor="middle" letter-spacing="1"'));
}
