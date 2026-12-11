// The stock inputs still use the certified engine map. M Setup separates the two
// parameters that used to follow that map even after changing only the engine.
export function installMSetup(html){
  const replacements=[
    ['const damp = mode().damp;', 'const damp = (modeMap[state.m5Chassis] || mode()).damp;'],
    ['const m = mode();\n    const rpm = gearedRpm', 'const m = modeMap[state.m5Shift] || mode();\n    const rpm = gearedRpm'],
  ];
  for(const [stock,modified] of replacements){
    if(html.includes(modified))continue;
    if(!html.includes(stock))throw Error('Missing M5 setup input '+stock);
    html=html.replaceAll(stock,modified);
  }
  return html;
}
