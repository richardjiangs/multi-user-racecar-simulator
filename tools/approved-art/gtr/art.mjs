// Original side elevation based on the 2024 Nismo production body and wheelbase.
// Photo reference: https://usa.nissannews.com/en-US/releases/2024-nissan-gt-r-exterior
export const keepCabin = true;

const path = (d, fill, attrs = '') => `<path d="${d}" fill="${fill}" ${attrs}/>`;
const circle = (x, y, radius, fill, attrs = '') =>
  `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" ${attrs}/>`;
const line = (d, stroke, width = 1, attrs = '') =>
  path(d, 'none', `stroke="${stroke}" stroke-width="${width}" ${attrs}`);
const repeat = (count, render) => Array.from({ length: count }, (_, i) => render(i)).join('');

function wheel(x, front) {
  const rotor = front ? 49 : 46;
  const caliper = front ? 'M-48-32Q-36-39-31-29L-32 25Q-35 37-47 31Q-58 8-48-32Z'
    : 'M-46-25Q-35-33-31-23L-31 22Q-36 30-45 25Q-53 0-46-25Z';
  return `<g transform="translate(${x} 290)">
    ${circle(0, 0, 85, 'url(#r35Tyre)', 'stroke="#0b0d10" stroke-width="2"')}
    ${circle(0, 0, 79, 'none', 'stroke="#46515b" stroke-width="1" stroke-opacity=".72"')}
    ${circle(0, 0, 73, 'none', 'stroke="#12181d" stroke-width="1"')}
    ${circle(0, 0, 64, '#0b0e13', 'stroke="#333d44" stroke-width="2"')}
    ${circle(0, 0, rotor, 'url(#r35Rotor)', 'stroke="#667076" stroke-width=".7"')}
    ${circle(0, 0, rotor - 8, 'none', 'stroke="#252b2f" stroke-width="1"')}
    ${repeat(27, i => `<g transform="rotate(${i * 40 / 3})">
      ${circle(1, -rotor + 4, 1.1, '#141b20')}
      ${circle(3, -rotor + 8, .9, '#1b2329')}
      ${circle(5, -rotor + 12, .8, '#22292d')}
    </g>`)}
    ${path(caliper, 'url(#r35Caliper)', 'stroke="#634e1a" stroke-width="1.3"')}
    <text transform="translate(-44 2)rotate(-90)" fill="#24230f" font-size="6.2" text-anchor="middle" font-family="sans-serif" font-weight="700">brembo</text>
    <g data-r35-wheel>
      ${circle(0, 0, 62, 'none', 'stroke="url(#r35Rim)" stroke-width="4"')}
      ${circle(0, 0, 64, 'none', 'stroke="#a6343d" stroke-width="1.45"')}
      ${repeat(9, i => `<g transform="rotate(${i * 40})">
        ${path('M-6-13Q-2-34-8-58L-6-62H2Q2-42 7-29L8-13Z', 'url(#r35Rim)', 'stroke="#10151a" stroke-width=".7"')}
        ${line('M-4-55Q1-36 4-18', '#7b858d', .7, 'opacity=".8"')}
      </g>`)}
      ${circle(0, 0, 16, 'url(#r35Rim)', 'stroke="#747e84" stroke-width=".75"')}
      ${repeat(5, i => `<g transform="rotate(${i * 72})">${circle(0, -11, 2.1, '#080d12', 'stroke="#87949c" stroke-width=".5"')}</g>`)}
      ${circle(0, 0, 6, '#09121b', 'stroke="#77838c" stroke-width=".9"')}
      ${line('M-3 0h6', '#8f9ba1', .64)}
    </g>
    <text x="0" y="-68" text-anchor="middle" font-family="sans-serif" font-size="5.8" letter-spacing="1.2" fill="#8b9297">DUNLOP · SPORT MAXX</text>
  </g>`;
}

export function exterior() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 430" role="img" aria-label="2024 Nissan GT-R Nismo in Stealth Gray, left side profile">
  <defs>
    <linearGradient id="r35Paint" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="45" y2="380"><stop stop-color="#c6cdd0"/><stop offset=".31" stop-color="#8d9da8"/><stop offset=".49" stop-color="#62717b"/><stop offset=".66" stop-color="#485761"/><stop offset=".84" stop-color="#3e4b55"/><stop offset=".94" stop-color="#778995"/><stop offset="1" stop-color="#3b464e"/></linearGradient>
    <linearGradient id="r35Shoulder" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d5dde0" stop-opacity=".68"/><stop offset=".24" stop-color="#a8b9c5" stop-opacity=".13"/><stop offset=".58" stop-color="#bac9d1" stop-opacity=".19"/><stop offset="1" stop-color="#4c626e" stop-opacity="0"/></linearGradient>
    <linearGradient id="r35Glass" x1=".2" y1="0" x2=".75" y2="1"><stop stop-color="#69787d"/><stop offset=".24" stop-color="#1a272d"/><stop offset=".53" stop-color="#344550"/><stop offset=".66" stop-color="#465660"/><stop offset="1" stop-color="#142027"/></linearGradient>
    <linearGradient id="r35Trim" x2="0" y2="1"><stop stop-color="#5a6975"/><stop offset=".28" stop-color="#303940"/><stop offset=".58" stop-color="#12191e"/><stop offset=".9" stop-color="#242e35"/><stop offset="1" stop-color="#070c11"/></linearGradient>
    <linearGradient id="r35Metal" x2="0" y2="1"><stop stop-color="#edf1ee"/><stop offset=".32" stop-color="#bcc6cc"/><stop offset=".52" stop-color="#f2f2e8"/><stop offset="1" stop-color="#617c89"/></linearGradient>
    <linearGradient id="r35Lamp" x2=".2" y2="1"><stop stop-color="#eff4f4"/><stop offset=".38" stop-color="#8da4b2"/><stop offset=".63" stop-color="#243e50"/><stop offset=".85" stop-color="#c4d7de"/><stop offset="1" stop-color="#4b6573"/></linearGradient>
    <radialGradient id="r35Tyre"><stop offset=".66" stop-color="#070a0e"/><stop offset=".83" stop-color="#2a3137"/><stop offset=".91" stop-color="#181e23"/><stop offset=".98" stop-color="#111519"/><stop offset="1" stop-color="#050709"/></radialGradient>
    <linearGradient id="r35Rim" x2=".83" y2="1"><stop stop-color="#777f85"/><stop offset=".3" stop-color="#242b32"/><stop offset=".55" stop-color="#4b555e"/><stop offset="1" stop-color="#090f16"/></linearGradient>
    <radialGradient id="r35Rotor"><stop stop-color="#6b747b"/><stop offset=".57" stop-color="#424b50"/><stop offset=".87" stop-color="#747a7b"/><stop offset="1" stop-color="#333b3f"/></radialGradient>
    <linearGradient id="r35Caliper" x2="1" y2=".35"><stop stop-color="#9a7218"/><stop offset=".55" stop-color="#fbd954"/><stop offset="1" stop-color="#9f7d26"/></linearGradient>
    <radialGradient id="r35Shadow"><stop stop-color="#04070a" stop-opacity=".72"/><stop offset=".71" stop-color="#030709" stop-opacity=".55"/><stop offset="1" stop-color="#030709" stop-opacity="0"/></radialGradient>
    <pattern id="r35Weave" width="7" height="7" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="#121b23"/><path d="M-3 0l7 7m-3-7l7 7m-3-7l7 7" stroke="#39444d" stroke-width="1.2"/>
    </pattern>
    <clipPath id="r35Skin"><path d="M37 252Q45 228 68 219Q102 196 145 183Q216 158 301 147L420 139Q465 112 510 86Q559 56 612 53Q667 50 743 61Q860 75 933 119L980 133 1109 133Q1125 132 1135 139L1143 159Q1157 186 1167 232L1171 306 1163 322Q1122 337 1035 341C1050 281 1015 201 947 200C878 196 839 264 851 349L344 354C356 275 323 198 256 199C186 196 142 265 155 351L58 352Q30 352 29 339L34 321Z"/></clipPath>
    <clipPath id="r35FrontGlass"><path d="M450 141Q525 84 597 66Q670 61 755 72L741 133Z"/></clipPath>
  </defs>
  <ellipse cx="601" cy="365" rx="584" ry="26" fill="url(#r35Shadow)"/>
  ${wheel(255, true)}
  ${wheel(944, false)}
  <g id="r35Body">
    <g aria-hidden="true">
      ${path('M1002 128L976 107l8-8 37-3 13-18 15 2q-22 17-7 35l26 17Z','url(#r35Weave)','stroke="#5b6970" stroke-width="1" opacity=".7"')}
      ${path('M1042 135Q1020 117 1018 104Q1018 89 1042 81L1069 75 1071 82Q1051 87 1050 96Q1050 116 1087 134Z','url(#r35Trim)','stroke="#202b34" stroke-width="1.2"')}
      ${line('M1039 89Q1023 97 1028 108Q1032 119 1053 130','#8d9ea9',1.2)}
      <g id="r35Wing">
      ${path('M982 104L1013 98Q1063 79 1138 75l10 3-3 13Q1079 91 1021 107l-35 4Z','url(#r35Weave)','stroke="#697985" stroke-width="1"')}
      ${path('M1106 79l40-4 15 5-6 12-11 11-31-1Z','url(#r35Trim)','stroke="#596975" stroke-width=".8"')}
      ${line('M1108 80l36-4 12 4','#a5b4bd',.65)}
      </g>
    </g>
    <g clip-path="url(#r35Skin)">
      <rect width="1200" height="380" fill="url(#r35Paint)"/>
      ${path('M27 223Q169 160 304 149L422 140 939 131 1126 135 1157 212Q1128 200 1076 209Q1002 206 960 184Q878 156 794 187L436 207 375 192Q326 183 282 183Q190 178 141 213L47 249Z','url(#r35Shoulder)')}
      ${path('M367 226Q438 242 554 235Q696 226 777 196Q812 192 906 190Q864 205 838 226Q810 236 771 247L426 276Z','#9db0bb','opacity=".15"')}
      ${path('M349 304Q486 323 758 305Q840 301 875 272L866 329 788 349H342Z','url(#r35Shoulder)')}
      ${path('M23 234Q81 184 220 157L395 139 423 140Q264 151 158 183Q87 205 54 231Z','url(#r35Weave)','opacity=".92"')}
      ${line('M40 241Q72 217 122 199Q171 179 235 171','#d2dde5',1.2,'opacity=".63"')}
      ${path('M414 141Q468 111 512 85Q557 58 615 52Q673 49 744 60Q831 70 885 94Q844 85 804 79Q709 54 602 66Q525 84 450 141Z','url(#r35Weave)')}
      ${line('M418 139Q482 94 537 72Q586 47 649 54Q727 55 804 73','#d0dce2',1.3,'opacity=".8"')}
      ${path('M427 145Q514 86 592 65Q684 56 779 75Q852 89 887 123Q890 131 872 134L736 143 476 152Z','#131d23','stroke="#131b21" stroke-width="2"')}
      ${path('M755 74Q836 85 876 118Q882 123 876 128L753 136Z','url(#r35Glass)','stroke="#788895" stroke-width=".8"')}
      ${path('M764 79Q831 91 863 113L777 115Z','#aab9bc','opacity=".19"')}
      ${path('M450 141Q525 84 597 66Q670 61 755 72L741 133Z','url(#r35Glass)','stroke="#748590" stroke-width="1.1"')}
      <g clip-path="url(#r35FrontGlass)">
        ${path('M571 100Q604 91 620 98l-2 36-34 9-25-8Z','#1d272e','opacity=".84"')}
        ${path('M677 95q15-2 23 7l5 9-4 11 18 14-47 12-14-12 10-13-1-18Z','#111f28','opacity=".75"')}
        ${path('M464 135Q512 102 583 89Q686 83 756 92l-4 11Q650 93 575 107l-90 39Z','#b3c6cd','opacity=".23"')}
        ${line('M460 139l90-33m7-3l48-11','#c4d6dd',.8,'opacity=".5"')}
      </g>
      ${path('M743 70l12 2-12 64-10 1Z','#111b22','stroke="#5d6d74" stroke-width=".8"')}
      ${line('M438 143l301-6 133-7','#c8d3d7',1.05,'opacity=".73"')}
      ${path('M1096 135q29-7 43 1l8 16-48-5Z','url(#r35Weave)')}
      ${line('M898 141Q1007 126 1108 141','#d1d9da',1.05,'opacity=".65"')}
      ${path('M1084 160Q1131 151 1143 161L1163 215 1151 240 1079 247Q1067 219 1035 198Z','url(#r35Shoulder)')}
      <g id="r35DoorOpening" opacity="0">
        ${path('M448 144L737 138Q763 151 748 201L698 323H446Q432 265 430 208Q428 170 448 144Z','#10171e','stroke="#283844" stroke-width="3"')}
        ${path('M452 315q151 3 244-16l-4 19H452Z','url(#r35Weave)')}
        ${path('M660 190q31-19 60 0l-13 72-36 31-41-17 15-25Z','#323943','stroke="#58646b" stroke-width="1"')}
        ${line('M671 198q20-8 37-2l-8 54-28 26','#823944',2)}
      </g>
      <g id="r35Door">
        ${path('M448 143Q533 144 738 136Q772 150 753 197L700 326 446 330Q431 275 427 212Q425 179 448 143Z','url(#r35Paint)','stroke="#202a31" stroke-width="1.45"')}
        ${path('M447 149Q595 149 737 142q21 15 16 38Q614 180 442 199Z','url(#r35Shoulder)')}
        ${line('M444 316Q546 325 708 301','#9aafb9',3.3,'opacity=".42"')}
        ${line('M449 320Q556 331 710 306','#c3d0d3',.8,'opacity=".55"')}
        ${path('M688 170Q706 167 730 165l7 3-2 5-47 4Z','#263843','stroke="#98a6ad" stroke-width=".7"')}
        ${path('M692 170l39-4 3 3-3 1-39 5Z','url(#r35Metal)')}
        ${line('M726 169l1 3','#455761',.65)}
        ${path('M492 145l6-22 17-5 5 6-13 22Z','url(#r35Trim)')}
        ${path('M493 123Q493 105 519 100Q543 99 548 109l-2 10-24 9Z','url(#r35Weave)','stroke="#6b7982" stroke-width="1"')}
        ${line('M496 120q26-5 49-6','#b8363d',1.15)}
        ${line('M502 108q21-11 39-4','#a4b3bc',.9)}
      </g>
      ${path('M159 187q79-25 124-18l25 20q-43-10-116 13Z','url(#r35Weave)','stroke="#54636d" stroke-width=".8"')}
      ${repeat(6,i=>path(`M${169+i*17} ${186-i*2.2}l10 7 11-3-7-7Z`,'#111821','stroke="#78838a" stroke-width=".4"'))}
      ${path('M367 192l56-8-1 9-39 8 57 88-12 1-53-81Z','url(#r35Metal)','stroke="#374752" stroke-width=".9"')}
      ${path('M381 199l43-5-7 60 11 24Z','#202c34')}
      ${line('M385 201l26 42m3 5l16 24','#090d11',2.6)}
      <text x="378" y="194" fill="#76262e" font-family="sans-serif" font-size="6.4" font-weight="700">GT-R</text>
      ${line('M343 336L853 332','#1b262d',1.5)}
      ${path('M33 309l49-6 75 29-3 23H29Z','url(#r35Trim)')}
      ${path('M344 329L852 325 865 346 851 355 342 357Z','url(#r35Weave)','stroke="#354851" stroke-width="1"')}
      ${line('M352 339Q620 342 845 335','#889ca8',.8)}
      ${path('M1031 318l92-9 46-17-1 42-31 7-104 8Z','url(#r35Weave)','stroke="#273740" stroke-width=".85"')}
      ${repeat(6,i=>line(`M${1060+i*14} ${324-i*.95}l-7 14`,'#74828a',.75,'opacity=".5"'))}
    </g>
    ${line('M37 252Q45 228 68 219Q102 196 145 183Q216 158 301 147L420 139Q465 112 510 86Q559 56 612 53Q667 50 743 61Q860 75 933 119L980 133 1109 133Q1125 132 1135 139L1143 159Q1157 186 1167 232L1171 306 1163 322','#637582',1.25)}
    ${line('M155 351C142 265 186 196 256 199C323 198 356 275 344 354M851 349C839 264 878 196 947 200C1015 201 1050 281 1035 341','#303e47',3)}
    ${line('M148 305Q149 231 209 205Q262 182 311 214Q349 240 354 295M844 301Q846 241 895 213Q938 189 979 206Q1028 229 1041 267','#bfccd3',1.5,'opacity=".73"')}
    ${path('M38 243q26-15 61-19l-12 14-51 17Z','#14202a')}
    ${path('M56 224Q66 206 126 190l42-8q-24 12-51 26l-44 23-21 2Z','url(#r35Lamp)','stroke="#344857" stroke-width="1.15"')}
    ${line('M58 228l17-16 21-7 8-6 28-9','#d5e6ed',2)}
    ${repeat(3,i=>path(`M${65+i*11} ${224-i*5}q1-7 9-10l-2 5-6 6Z`,'#deedf5','stroke="#7e98a8" stroke-width=".6"'))}
    <path id="r35Headlight" d="M59 228l15-15 22-8 8-6 28-9" fill="none" stroke="#edffff" stroke-width="2.9" opacity=".10"/>
    ${path('M40 270L67 262l-3 45-28 12Z','url(#r35Weave)','stroke="#81919c" stroke-width=".8"')}
    ${line('M41 274l18-4m-20 17l19-4m-21 16l18-4','#81929e',.85)}
    <g id="r35Daylight" fill="#eef6fb" opacity=".5">${repeat(4,i=>path(`M${40+i*5} ${289-i*.9}l2-2 3 1v3l-3 1Z`,'#d4e3ee'))}</g>
    ${line('M27 312l95-16-19 7-74 17','#516773',1.6)}
    ${path('M100 218l28-5 19 2-21 6-26 1Z','url(#r35Lamp)','stroke="#637583" stroke-width=".57"')}
    ${path('M1079 161q20-1 41 2l18 19-6 7-32-9-16-13Z','#27282f','stroke="#919da5" stroke-width=".85"')}
    ${path('M1088 165l31 2 12 11-23-4Z','#74353c')}
    <path id="r35Tail" d="M1090 166l30 2 10 10" fill="none" stroke="#ff6776" stroke-width="2.5" opacity=".24"/>
    ${path('M1138 202l12 7 6 14-8 2Z','url(#r35Lamp)','stroke="#374b58" stroke-width=".8"')}
    <path id="r35Reverse" d="M1142 207l8 13" stroke="#eaffff" stroke-width="2.2" opacity="0"/>
    ${path('M1123 325l39-9-5 16-35 10-7-5Z','url(#r35Metal)','stroke="#3e4b54" stroke-width="1.4"')}
    ${path('M1130 327l30-7-1 7-33 9Z','#060c12','stroke="#7b8a93" stroke-width=".6"')}
    ${line('M27 343q40 11 120 5m201 5l500-1m193-9l123-20','#ca3549',2.2)}
    ${line('M36 345q49 8 112 5m200 5l498-1m195-9l120-20','#e08f91',.6)}
    <text x="1039" y="236" font-family="sans-serif" font-size="7" font-weight="700" font-style="italic" fill="#d7dfe2">nism<tspan fill="#db3349">o</tspan></text>
  </g></svg>`;
}
