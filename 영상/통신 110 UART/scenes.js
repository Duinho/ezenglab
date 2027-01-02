// UART 원고에서 옮긴 통신 시리즈 SVG 부품.
const UART_ART = {
  "board": "<rect x='-115.0' y='-75.0' width='230' height='150' rx='12' fill='#1f8a9a' stroke='#126470' stroke-width='4'/><rect x='-40' y='-24' width='80' height='48' rx='4' fill='#1d1f22'/><rect x='88.0' y='-49' width='18' height='18' rx='3' fill='#f2d36b' stroke='#9a7d1d' stroke-width='2'/><text x='81.0' y='-33.0' font-size='18' fill='#fff' text-anchor='end' font-weight='800'>TX</text><rect x='88.0' y='-9' width='18' height='18' rx='3' fill='#f2d36b' stroke='#9a7d1d' stroke-width='2'/><text x='81.0' y='7.0' font-size='18' fill='#fff' text-anchor='end' font-weight='800'>RX</text><rect x='88.0' y='31' width='18' height='18' rx='3' fill='#f2d36b' stroke='#9a7d1d' stroke-width='2'/><text x='81.0' y='47.0' font-size='18' fill='#fff' text-anchor='end' font-weight='800'>GND</text>",
  "boardFlip": "<rect x='-115.0' y='-75.0' width='230' height='150' rx='12' fill='#1f8a9a' stroke='#126470' stroke-width='4'/><rect x='-40' y='-24' width='80' height='48' rx='4' fill='#1d1f22'/><rect x='-106.0' y='-49' width='18' height='18' rx='3' fill='#f2d36b' stroke='#9a7d1d' stroke-width='2'/><text x='-81.0' y='-33.0' font-size='18' fill='#fff' text-anchor='start' font-weight='800'>TX</text><rect x='-106.0' y='-9' width='18' height='18' rx='3' fill='#f2d36b' stroke='#9a7d1d' stroke-width='2'/><text x='-81.0' y='7.0' font-size='18' fill='#fff' text-anchor='start' font-weight='800'>RX</text><rect x='-106.0' y='31' width='18' height='18' rx='3' fill='#f2d36b' stroke='#9a7d1d' stroke-width='2'/><text x='-81.0' y='47.0' font-size='18' fill='#fff' text-anchor='start' font-weight='800'>GND</text>",
  "lips": "<path d='M-44.0,0 Q-22.0,-22.0 0,-7.333333333333333 Q22.0,-22.0 44.0,0 Q0,30.799999999999997 -44.0,0 Z' fill='#d1495b' stroke='#9c2f40' stroke-width='3'/><line x1='-37.4' y1='0.0' x2='37.4' y2='0.0' stroke='#9c2f40' stroke-width='3' stroke-linecap='round' />",
  "ear": "<path d='M-18.0,34.0 C-40.0,20.0 -34.0,-40.0 0,-42.0 C34.0,-42.0 40.0,-4.0 18.0,14.0 C6.0,24.0 8.0,40.0 -6.0,44.0 C-12.0,46.0 -16.0,40.0 -18.0,34.0 Z' fill='#f2c9a5' stroke='#b07a52' stroke-width='3'/><path d='M-10.0,14.0 C-20.0,-10.0 -6.0,-26.0 10.0,-20.0' fill='none' stroke='#b07a52' stroke-width='3'/>",
  "router": "<rect x='60' y='110' width='560' height='400' rx='18' fill='#2f6b4f' stroke='#1e4a36' stroke-width='5'/><rect x='250' y='230' width='150' height='150' rx='8' fill='#1d1f22'/><text x='325.0' y='312.0' font-size='26' fill='#fff' text-anchor='middle' font-weight='800'>칩(SoC)</text><rect x='80' y='70' width='40' height='26' rx='4' fill='#c9ced3' stroke='#5c636a' stroke-width='2'/><rect x='132' y='70' width='40' height='26' rx='4' fill='#c9ced3' stroke='#5c636a' stroke-width='2'/><rect x='184' y='70' width='40' height='26' rx='4' fill='#c9ced3' stroke='#5c636a' stroke-width='2'/><rect x='236' y='70' width='40' height='26' rx='4' fill='#c9ced3' stroke='#5c636a' stroke-width='2'/><text x='186.0' y='58.0' font-size='26' fill='#8a8a8a' text-anchor='middle' font-weight='700'>랜선 구멍</text><circle cx='540' cy='170' r='9' fill='#9be37a'/><circle cx='540' cy='210' r='9' fill='#9be37a'/><circle cx='540' cy='250' r='9' fill='#9be37a'/><circle cx='470' cy='450' r='10' fill='#f2d36b' stroke='#9a7d1d' stroke-width='3'/><circle cx='500' cy='450' r='10' fill='#f2d36b' stroke='#9a7d1d' stroke-width='3'/><circle cx='530' cy='450' r='10' fill='#f2d36b' stroke='#9a7d1d' stroke-width='3'/><circle cx='560' cy='450' r='10' fill='#f2d36b' stroke='#9a7d1d' stroke-width='3'/><line x1='400.0' y1='330.0' x2='470.0' y2='440.0' stroke='#7fbf9a' stroke-width='3' stroke-linecap='round' stroke-dasharray='6 5'/><text x='340.0' y='470.0' font-size='26' fill='#fff' text-anchor='middle' font-weight='800'>이름표 없는 구멍 네 개</text><text x='340.0' y='550.0' font-size='26' fill='#333' text-anchor='middle' font-weight='800'>와이파이 공유기 속 기판</text>",
  "unoBase": "<rect x='120' y='80' width='780' height='460' rx='22' fill='#1f8a9a' stroke='#126470' stroke-width='5'/><rect x='80' y='140' width='120' height='100' rx='8' fill='#c9ced3' stroke='#5c636a' stroke-width='4'/><text x='140.0' y='200.0' font-size='26' fill='#333' text-anchor='middle' font-weight='800'>USB</text><rect x='250' y='270' width='120' height='80' rx='6' fill='#1d1f22'/><rect x='520' y='380' width='320' height='90' rx='6' fill='#1d1f22'/><text x='680.0' y='435.0' font-size='26' fill='#fff' text-anchor='middle' font-weight='800'>ATmega328P</text><text x='639.0' y='184.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>DIGITAL</text><rect x='420' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='431.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800' textLength=\"25\" lengthAdjust=\"spacingAndGlyphs\">13</text><rect x='452' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='463.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800' textLength=\"25\" lengthAdjust=\"spacingAndGlyphs\">12</text><rect x='484' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='495.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800' textLength=\"25\" lengthAdjust=\"spacingAndGlyphs\">11</text><rect x='516' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='527.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800' textLength=\"25\" lengthAdjust=\"spacingAndGlyphs\">10</text><rect x='548' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='559.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>9</text><rect x='580' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='591.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>8</text><rect x='612' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='623.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>7</text><rect x='644' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='655.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>6</text><rect x='676' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='687.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>5</text><rect x='708' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='719.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>4</text><rect x='740' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='751.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>3</text><rect x='772' y='102' width='22' height='22' rx='3' fill='#1d1f22' stroke='#9a7d1d' stroke-width='2'/><text x='783.0' y='146.0' font-size='26' fill='#cfe9ee' text-anchor='middle' font-weight='800'>2</text><rect x='804' y='102' width='22' height='22' rx='3' fill='#ffd23f' stroke='#9a7d1d' stroke-width='2'/><text x='815.0' y='146.0' font-size='26' fill='#ffd23f' text-anchor='middle' font-weight='800'>1</text><rect x='836' y='102' width='22' height='22' rx='3' fill='#ffd23f' stroke='#9a7d1d' stroke-width='2'/><text x='847.0' y='146.0' font-size='26' fill='#ffd23f' text-anchor='middle' font-weight='800'>0</text>",
  "unoLink": "<text x='310.0' y='318.0' font-size='26' fill='#fff' text-anchor='middle' font-weight='800'>16U2</text><text x='310.0' y='380.0' font-size='26' fill='#fff' text-anchor='middle' font-weight='800'>USB ↔ UART 변환</text><line x1='815.0' y1='176.0' x2='760.0' y2='380.0' stroke='#ffd23f' stroke-width='4' stroke-linecap='round' stroke-dasharray='8 6'/><line x1='847.0' y1='176.0' x2='780.0' y2='380.0' stroke='#ffd23f' stroke-width='4' stroke-linecap='round' stroke-dasharray='8 6'/><line x1='370.0' y1='310.0' x2='520.0' y2='410.0' stroke='#ffffff' stroke-width='4' stroke-linecap='round' stroke-dasharray='8 6'/>",
  "beacon": "<path d='M-94.5,0 L-90.828,-39.6 L-67.572,-39.6 L-63.900000000000006,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.25'/><line x1='-92.7' y1='-19.8' x2='-65.7' y2='-19.8' stroke='#6f6a63' stroke-width='1.8' stroke-linecap='round' /><path d='M-79.2,-75.6 C-63.0,-55.8 -64.8,-43.2 -79.2,-39.6 C-93.60000000000001,-43.2 -95.4,-55.8 -79.2,-75.6 Z' fill='#f2661f'/><path d='M-79.2,-59.400000000000006 C-72.0,-50.400000000000006 -72.9,-42.300000000000004 -79.2,-39.6 C-85.5,-42.300000000000004 -86.4,-50.400000000000006 -79.2,-59.400000000000006 Z' fill='#ffd23f'/><path d='M-54.900000000000006,0 L-51.228,-39.6 L-27.972,-39.6 L-24.3,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.25'/><line x1='-53.1' y1='-19.8' x2='-26.1' y2='-19.8' stroke='#6f6a63' stroke-width='1.8' stroke-linecap='round' /><path d='M-15.3,0 L-11.628,-39.6 L11.628,-39.6 L15.3,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.25'/><line x1='-13.5' y1='-19.8' x2='13.5' y2='-19.8' stroke='#6f6a63' stroke-width='1.8' stroke-linecap='round' /><path d='M24.3,0 L27.972,-39.6 L51.228,-39.6 L54.900000000000006,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.25'/><line x1='26.1' y1='-19.8' x2='53.1' y2='-19.8' stroke='#6f6a63' stroke-width='1.8' stroke-linecap='round' /><path d='M63.900000000000006,0 L67.572,-39.6 L90.828,-39.6 L94.5,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.25'/><line x1='65.7' y1='-19.8' x2='92.7' y2='-19.8' stroke='#6f6a63' stroke-width='1.8' stroke-linecap='round' />",
  "monitor": "<rect x='0' y='0' width='540' height='420' rx='10' fill='#fff' stroke='#7d8798' stroke-width='4'/><rect x='0' y='0' width='540' height='52' rx='10' fill='#e9edf1'/><text x='24.0' y='35.0' font-size='22' fill='#333' text-anchor='start' font-weight='800'>시리얼 모니터</text><text x='30.0' y='110.0' font-size='30' fill='#7b4fb5' text-anchor='start' font-weight='600'>A</text><rect x='340' y='360' width='176' height='40' rx='6' fill='#f4f6f8' stroke='#9aa3ab' stroke-width='2'/><text x='428.0' y='388.0' font-size='20' fill='#333' text-anchor='middle' font-weight='600'>9600 baud</text>",
  "glyph1": "<rect x='51' y='205' width='50' height='110' rx='8' fill='#1f8a9a'/><rect x='241' y='205' width='50' height='110' rx='8' fill='#1f8a9a'/><line x1='101.0' y1='230.0' x2='241.0' y2='290.0' stroke='#3a6db5' stroke-width='5' stroke-linecap='round' /><line x1='101.0' y1='290.0' x2='241.0' y2='230.0' stroke='#e07b1f' stroke-width='5' stroke-linecap='round' /><line x1='101.0' y1='305.0' x2='241.0' y2='305.0' stroke='#333' stroke-width='4' stroke-linecap='round' /><text x='76.0' y='340.0' font-size='23' fill='#8a8a8a' text-anchor='middle' font-weight='600'>TX·RX</text><text x='266.0' y='340.0' font-size='23' fill='#8a8a8a' text-anchor='middle' font-weight='600'>TX·RX</text>",
  "glyph2": "<rect x='393' y='220' width='25' height='64' fill='#e3f4ec'/><rect x='518' y='220' width='25' height='64' fill='#e3f4ec'/><path d='M368.0,230.0 L393.0,230.0 L393.0,274.0 L418.0,274.0 L418.0,230.0 L443.0,230.0 L443.0,274.0 L468.0,274.0 L468.0,274.0 L493.0,274.0 L493.0,274.0 L518.0,274.0 L518.0,230.0 L543.0,230.0 L543.0,230.0 L568.0,230.0' fill='none' stroke='#3a6db5' stroke-width='5' stroke-linejoin='round'/>",
  "glyph3": "<path d='M695.0,274.0 L755.0,274.0 L755.0,230.0 L815.0,230.0 L815.0,274.0 L875.0,274.0 L875.0,274.0 L935.0,274.0' fill='none' stroke='#3a6db5' stroke-width='4' stroke-linejoin='round'/><line x1='725.0' y1='320.0' x2='725.0' y2='290.0' stroke='#7b4fb5' stroke-width='3' marker-end='url(#uartArrowp)'/><line x1='785.0' y1='320.0' x2='785.0' y2='290.0' stroke='#7b4fb5' stroke-width='3' marker-end='url(#uartArrowp)'/><line x1='845.0' y1='320.0' x2='845.0' y2='290.0' stroke='#7b4fb5' stroke-width='3' marker-end='url(#uartArrowp)'/><line x1='905.0' y1='320.0' x2='905.0' y2='290.0' stroke='#7b4fb5' stroke-width='3' marker-end='url(#uartArrowp)'/>",
  "glyph4": "<line x1='1027.0' y1='300.0' x2='1247.0' y2='300.0' stroke='#8a8a8a' stroke-width='2' stroke-linecap='round' /><rect x='1037' y='230' width='70' height='70' fill='#fdeedd' stroke='#e07b1f' stroke-width='3'/><text x='1072.0' y='275.0' font-size='20' fill='#e07b1f' text-anchor='middle' font-weight='800'>5V</text><rect x='1167' y='300' width='70' height='50' fill='#fdeedd' stroke='#e07b1f' stroke-width='3'/><text x='1202.0' y='333.0' font-size='26' fill='#e07b1f' text-anchor='middle' font-weight='800'>−</text><text x='1072.0' y='222.0' font-size='23' fill='#8a8a8a' text-anchor='middle' font-weight='600'>TTL</text><text x='1202.0' y='222.0' font-size='23' fill='#8a8a8a' text-anchor='middle' font-weight='600'>RS-232</text>",
  "defs": "<marker id=\"uartArrowo\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#e07b1f\"/></marker><marker id=\"uartArrowk\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#333\"/></marker><marker id=\"uartArrowg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#14936a\"/></marker><marker id=\"uartArrowr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#d1495b\"/></marker><marker id=\"uartArrowb\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#3a6db5\"/></marker><marker id=\"uartArrowp\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#7b4fb5\"/></marker><marker id=\"uartArrowt\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#00798c\"/></marker><marker id=\"uartArrowgr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10Z\" fill=\"#8a8a8a\"/></marker>"
};
const SCENES = (() => {
  const scenes = {};
  const ink = '#24333a', gray = '#52616c', border = '#baccc6', white = '#fcfefd';
  const teal = '#00798c', blue = '#3a6db5', purple = '#7b4fb5', orange = '#e07b1f';
  const green = '#14936a', red = '#d1495b';
  const colors = [teal, blue, purple, orange];
  const tints = {
    [teal]:'#dff1f4', [blue]:'#e2ebf7', [purple]:'#efe7f8',
    [orange]:'#fdeedd', [green]:'#e3f4ec', [red]:'#fbe4e8'
  };
  const asciiA = '01000001', lsbA = '10000010', dataFrame = '0'+lsbA+'1';
  const group = (p, transform) => el('g',transform?{transform}:{},p);
  const rect = (p,x,y,w,h,fill,stroke='none',rx=16) =>
    el('rect',{x,y,width:w,height:h,rx,fill,stroke,'stroke-width':3},p);
  const line = (p,x1,y1,x2,y2,stroke=ink,width=5) =>
    el('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-linecap':'round'},p);
  const dot = (p,cx,cy,r,fill,stroke='none') =>
    el('circle',{cx,cy,r,fill,stroke,'stroke-width':4},p);
  const path = (p,d,stroke,fill='none',sw=6) =>
    el('path',{d,stroke,fill,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'},p);
  const text = (p,x,y,value,fs=39,fill=ink,anchor='middle') =>
    el('text',{x,y,text:value,'font-size':fs,'font-weight':800,fill,'text-anchor':anchor},p);
  function art(p,key,x,y,scale=1){
    const g=group(p,'translate('+x+' '+y+') scale('+scale+')');
    g.innerHTML=UART_ART[key];
    return g;
  }
  function tag(p,x,y,w,h,value,color=teal,fs=35,solid=false){
    const g=group(p);
    rect(g,x,y,w,h,solid?color:tints[color],color,Math.min(18,h/3));
    text(g,x+w/2,y+h/2+fs*.33,value,fs,solid?'#fff':color);
    return g;
  }
  function arrow(p,x,y,xx,yy,color){
    const g=group(p), a=Math.atan2(yy-y,xx-x), back=18;
    const bx=xx-back*Math.cos(a),by=yy-back*Math.sin(a);
    line(g,x,y,bx,by,color,5);
    path(g,'M'+xx+' '+yy+'L'+(bx+8*Math.sin(a))+' '+(by-8*Math.cos(a))+'L'+(bx-8*Math.sin(a))+' '+(by+8*Math.cos(a))+'Z','none',color,0);
    return g;
  }
  const plain = s => String(s).replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();
  function findCue(c,key,n=1){
    if(typeof key==='number') return key;
    const target=plain(key);
    for(let i=0;i<c.words.length;i++){
      let sample='';
      for(let j=i;j<c.words.length&&sample.length<target.length;j++) sample+=plain(c.words[j].text);
      if(sample.startsWith(target)&&--n===0) return c.words[i].start-.06;
    }
    console.error('UART '+c.id+' 동작 기준어 없음: '+key+' ('+n+')');
    return 0;
  }
  function scene(title,concept,draw,shortDraw){
    const shortScenes = new Set(['L06','L07','S1E','S2A','S2E','S3A','S3E']);
    return {
      init(c){
        c.id=this.id;
        const nativeShort=!c.long && shortDraw;
        const routerShort=nativeShort && (c.id==='L17' || c.id==='L18');
        const shortHeight=routerShort?677:695;
        const width=nativeShort?850:1600, height=nativeShort?shortHeight:c.long?802:822;
        if(nativeShort) c.stage.style.height=(shortHeight+10)+'px';
        else if(!c.long) c.stage.style.removeProperty("height");
        const s=el('svg',{class:'abs',width:c.long?1600:850,height:c.long?802:nativeShort?shortHeight:660,
          viewBox:`0 0 ${width} ${height}`,style:{left:c.long?'160px':'5px',top:c.long?'61px':'10px'}},c.stage);
        const defs=el('defs',{},s); defs.innerHTML=UART_ART.defs;
        const color=colors[concept-1]||teal;
        if(nativeShort){
          rect(s,8,8,834,shortHeight-16,white,border,22);
          rect(s,22,22,806,62,tints[color],'none',16);
          text(s,425,65,title,39);
        } else {
          rect(s,8,8,1584,c.long?786:806,white,border,28);
          rect(s,22,22,1556,86,tints[color],'none',21);
          if(concept){
            if(c.long) tag(s,42,36,151,57,'개념 '+concept,color,32,true);
            else tag(s,42,30,210,70,'개념 '+concept,color,59,true);
          }
          text(s,concept?868:800,80,title,51);
        }
        const p=group(s), actions=[];
        const at=(key,n)=>findCue(c,key,n);
        function action(key,f,seconds=.32,n=1,delay=0){
          const first=at(key,n)+delay;
          actions.push(t=>f(E.ease(E.prog(t,first,seconds)),t-first));
        }
        function show(node,key,delay=0,n=1){
          action(key,u=>node.setAttribute('opacity',u),.22,n,delay);
          return node;
        }
        function growing(node,key,seconds=.55){
          const length=node.getTotalLength();
          node.setAttribute('stroke-dasharray',length+' '+length);
          action(key,u=>node.setAttribute('stroke-dashoffset',length*(1-u)),seconds);
          return node;
        }
        (nativeShort?shortDraw:draw)({p,s,c,at,action,show,growing});
        if(!c.long && shortScenes.has(c.id)){
          const sx=s.getScreenCTM().a;
          for(const label of s.querySelectorAll('text')){
            const scale=label.getScreenCTM().a/sx;
            const fs=Number(label.getAttribute('font-size'));
            if(fs*scale<59) label.setAttribute('font-size',Math.ceil(59/scale));
          }
        }
        this.actions=actions;
      },
      frame(_c,t){this.actions.forEach(action=>action(t));}
    };
  }
  function boardPair(p,x1,x2,y,scale=1.55,left='아두이노 1',right='아두이노 2'){
    const leftPin=x1+105*scale,rightPin=x2-105*scale;
    const leftBoard=art(p,'board',x1,y,scale), rightBoard=art(p,'boardFlip',x2,y,scale);
    const short=p.ownerSVGElement?.viewBox.baseVal.width===1600 &&
      p.ownerSVGElement.width.baseVal.value===850;
    if(short){
      for(const [board,x] of [[leftBoard,-88],[rightBoard,43]]){
        const chip=board.querySelector('rect[fill="#1d1f22"]');
        chip.setAttribute('x',x);
        chip.setAttribute('width',45);
      }
    }
    const captionY=y+97*scale+(short?20:0);
    text(p,x1,captionY,left,38,teal); text(p,x2,captionY,right,38,teal);
    return {leftPin,rightPin,top:y-40*scale,mid:y,bottom:y+40*scale};
  }
  function wires(o,p,pins,key,wrong=false,gnd=0){
    const {leftPin:l,rightPin:r,top,mid,bottom}=pins;
    o.growing(line(p,l,top,r,wrong?top:mid,wrong?red:blue,8),key);
    o.growing(line(p,l,mid,r,wrong?mid:top,wrong?red:orange,8),key);
    o.growing(line(p,l,bottom,r,bottom,ink,7),gnd);
  }
  function wave(p,x,y,bits,w,h,{greenAt=[],labels=false,names=[],color=blue,grid=true}={}){
    const g=group(p), cells=[];
    for(let i=0;i<bits.length;i++){
      const local=group(g), l=x+w*i, level=bits[i]==='1'?y:y+h;
      if(greenAt.includes(i)) rect(local,l,y-14,w,h+28,tints[green],'none',0);
      if(grid) line(local,l,y-14,l,y+h+12,'#d4dfdc',2);
      if(i&&bits[i]!==bits[i-1]) line(local,l,y,l,y+h,color,6);
      line(local,l,level,l+w,level,color,6);
      if(labels) text(local,l+w/2,y-27,bits[i],34,greenAt.includes(i)?green:color);
      if(names[i]) text(local,l+w/2,y+h+57,names[i],32,greenAt.includes(i)?green:gray);
      cells.push(local);
    }
    if(grid) line(g,x+w*bits.length,y-14,x+w*bits.length,y+h+12,'#d4dfdc',2);
    return {g,cells};
  }
  function bits(p,x,y,values,w=59,color=blue){
    const g=group(p);
    [...values].forEach((v,i)=>{
      rect(g,x+i*w,y,w-6,55,tints[color],color,8);
      text(g,x+i*w+(w-6)/2,y+39,v,34,color);
    });
    return g;
  }
  function clock(p,x,y,color=purple){
    const g=group(p);
    dot(g,x,y,27,white,color);
    line(g,x,y,x,y-15,color,4);line(g,x,y,x+12,y+6,color,4);
    return g;
  }
  function mouthLine(p,x,y,receivers,negative=false,earScale=.9){
    const color=negative?red:blue;
    const mouths=negative?[y-52,y+52]:[y];
    const g=group(p), arrows=group(g), icons=group(g);
    mouths.forEach(my=>art(icons,'lips',x,my,1.52));
    receivers.forEach(ry=>art(icons,'ear',x+505,ry,earScale));
    for(const my of mouths) for(const ry of receivers){
      arrow(arrows,x+77,my,x+457,ry,color);
      for(const r of [15,27]){
        path(arrows,'M'+(x+120)+' '+(my-r)+'a'+r+' '+r+' 0 0 1 0 '+(2*r),color,'none',4);
      }
    }
    return {g,arrows,icons};
  }

  scenes.L01=scene('이름표가 같은 핀끼리 이었어요',0,o=>{
    const {p,show,action}=o, diagram=group(p), pins=boardPair(diagram,375,1225,360,2.0);
    wires(o,diagram,pins,'이름표대로',true,'이름표대로');
    const packet=group(diagram);
    bits(packet,0,0,'1',59,red);
    action('아무리 보내도',(u,dt)=>{
      packet.setAttribute('transform','translate('+(pins.leftPin+28+224*u)+' '+(pins.top-72)+')');
      packet.setAttribute('opacity',dt<0?0:Math.min(1,(1-u)*3));
    },1.2);
    const error=tag(diagram,260,626,1080,78,'1에서 보낸 글자가 2에 하나도 안 와요. 왜?',red,42);
    show(error,'어디가');
    action('통신이에요',u=>{
      diagram.setAttribute('transform','translate('+(336*u)+' '+(83*u)+') scale('+(1-.42*u)+')');
      diagram.setAttribute('opacity',1-.62*u);
    });
    show(tag(p,494,540,612,166,'UART',teal,112,true),'통신이에요');
  });
  scenes.L02=INTRO;

  scenes.L03=scene('엇갈려 잇고, 빠르기만 약속해서, 한 글자씩',0,o=>{
    const {p,show}=o, diagram=group(p);
    const pins=boardPair(diagram,298,970,383,1.73,'보내는 쪽','받는 쪽');
    wires(o,diagram,pins,'엇갈려',false,'엇갈려');
    show(tag(p,527,218,214,72,'9600',purple,46,true),'빠르기만');
    show(tag(p,303,631,274,69,'비동기',purple,40),'비동기');
    show(tag(p,674,631,274,69,'직렬',orange,40),'직렬');
    const mon=group(p);
    rect(mon,1210,265,334,251,'#1d1f22','#83939b',18);
    text(mon,1377,323,'시리얼 모니터',29,'#d4dfdc');
    text(mon,1377,442,'A',80,'#9be37a');
    show(mon,'시리얼 기능이');
  });

  scenes.L04=scene('UART를 이해하는 네 가지 개념',0,o=>{
    const {p,show}=o;
    const items=[
      ['엇갈린 두 선','내 TX → 상대 RX','GND 함께, 1:1','개념 일'],
      ['프레임','쉬는 1 → 시작 0','데이터 8 → 정지 1','개념 이'],
      ['보레이트와 가운데 읽기','빠르기를 똑같이','비트 한가운데 읽기','개념 삼'],
      ['전압 약속','TTL(0V·5V)','RS-232(± 거꾸로)','개념 사']
    ];
    items.forEach(([title,a,b,cue],i)=>{
      const g=group(p), x=48+i*381, cx=x+179, col=colors[i];
      rect(p,x,151,357,464,'#f6f9f8','#dde6e3',21);
      rect(g,x,151,357,464,tints[col],col,21);
      tag(g,cx-68,177,136,62,'개념 '+(i+1),col,32,true);
      text(g,cx,292,title,i===2?32:43,col);
      const src=171+i*322;
      art(g,'glyph'+(i+1),cx-src*1.19,68,1.19);
      text(g,cx,534,a,34); text(g,cx,580,b,34);
      p.appendChild(g);
      show(g,cue);
    });
    show(tag(p,194,668,1212,66,'네 가지를 지키면 박자 선 없이도 한 글자씩 주고받아요',teal,37),'옛 컴퓨터');
  });

  scenes.L05=scene('글자 A가 건너가는 네 컷',0,o=>{
    const {p,show}=o;
    const items=[
      [50,140,'엇갈려 잇고 1로 쉬기','개념 1·4','첫째'],
      [813,140,'0으로 내려 시작 비트','개념 2·3','둘째'],
      [50,462,'작은 자리부터 8비트, 정지 1','개념 2','셋째'],
      [813,462,'가운데 읽고 거꾸로 모아 A','개념 3','넷째']
    ];
    const panes=items.map(([x,y,cap,badge,key],i)=>{
      rect(p,x,y,737,294,'#f6f9f8',border,19);
      const g=group(p,'translate('+x+' '+y+')');
      rect(g,0,0,737,294,tints[colors[i===0?0:i===3?2:1]],colors[i===0?0:i===3?2:1],19);
      dot(g,48,45,25,teal);
      text(g,48,57,''+(i+1),34,'#fff');
      text(g,91,59,cap,35,ink,'start');
      tag(g,519,18,194,55,badge,colors[i===0?0:i===3?2:1],30,true);
      show(g,key);
      return g;
    });
    const a=panes[0];
    rect(a,78,114,128,110,'#1f8a9a','#126470',12);
    rect(a,530,114,128,110,'#1f8a9a','#126470',12);
    line(a,206,146,530,190,blue,6); line(a,206,190,530,146,orange,6);line(a,206,218,530,218,ink,6);
    text(a,142,269,'보내는 쪽',34);text(a,594,269,'받는 쪽',34);text(a,369,130,'TX → RX',34,blue);
    const b=panes[1];
    wave(b,111,155,'11110',103,66,{greenAt:[4]});
    show(arrow(b,523,132,523,151,purple),'시작 비트를');
    text(b,523,122,'여기서 시계 맞춤',32,purple);
    text(b,309,274,'1로 쉬다가',34,gray);text(b,572,274,'시작 비트',34,green);
    const c=panes[2];
    const cells=wave(c,73,151,dataFrame,59,58,{greenAt:[0,9],labels:true}).cells;
    cells.forEach((cell,i)=>show(cell,'작은 자리부터',i*.15));
    text(c,368,267,'A = 01000001을 오른쪽 끝 비트부터',35,blue);
    const d=panes[3];
    wave(d,79,139,lsbA,60,58,{labels:true});
    for(let i=0;i<8;i++) show(arrow(d,109+i*60,232,109+i*60,208,purple),'한가운데를',i*.11);
    show(text(d,652,186,'A',74,teal),'거꾸로');
    text(d,375,273,'거꾸로 모으면 01000001',35,blue);
  });

  scenes.L06=scene('내 입(TX)은 상대 귀(RX)로',1,o=>{
    const {p,c,at,action,show}=o, pins=boardPair(p,351,1249,402,1.70,'보내는 쪽 A','받는 쪽 B');
    const m=group(p);
    art(m,'lips',c.long?445:412,192,1.35); art(m,'ear',c.long?1164:1190,185,.77);
    text(m,c.long?588:611,206,'TX = 입',39,red);text(m,1000,206,'RX = 귀',39,orange);
    show(m,'사람으로');
    show(arrow(p,741,189,865,189,blue),'상대 귀에');
    const correct=group(p);
    wires(o,correct,pins,'엇갈려 이어요',false,'지엔디');
    const confusion=group(p,c.long?undefined:'translate(0 349)');
    art(confusion,'lips',630,250,.83);
    art(group(confusion,'translate(1940 0) scale(-1 1)'),'lips',970,250,.83);
    line(confusion,681,251,919,251,red,5);
    text(confusion,800,c.long?239:230,'TX─TX',29,red);
    text(confusion,800,c.long?296:324,'안 들려요',31,red);
    const atWrong=at('입과 입을 맞댄'), fadeOut=at('지엔디')-.28;
    action('입과 입을 맞댄',(u,dt)=>{
      const time=atWrong+dt;
      const fade=1-E.ease(E.prog(time,fadeOut,.22));
      const visible=Math.min(u,fade);
      confusion.setAttribute('opacity',visible);
      correct.setAttribute('opacity',1-.65*visible);
    },.22);
    show(tag(p,246,626,1108,85,'GND끼리 함께 이어 같은 0V를 기준으로',green,43),'지엔디');
  });

  scenes.L07=scene('두 입이 한 귀에 말하면',1,o=>{
    const {p,c,show,action}=o;
    rect(p,98,142,1404,268,tints[red],red,21);
    rect(p,98,431,1404,c.long?279:256,tints[green],green,21);
    const one=mouthLine(p,309,272,[272],true);
    show(one.icons,'두 입이');show(one.arrows,'동시에 말하면');
    const bang=text(p,650,210,'?!',57,red);
    show(bang,'알아들을');
    action('알아들을',(u,dt)=>bang.setAttribute('transform','translate('+(dt>=0&&dt<.65?9*Math.sin(dt*32)*(1-u):0)+' 0)'),.65);
    show(path(p,'M705 229l8 22 24-2-17 17 9 24-24-13-23 11 7-22-16-17 24 2Z',red,'#f3b6c0',3),'부딪히는');
    show(text(p,1172,255,'두 입이 한 귀에',45,red),'두 입이');
    show(text(p,1172,322,'겹쳐서 못 알아들어요',38,red),'알아들을');
    const many=c.long?mouthLine(p,309,573,[478,573,668],false,.76):
      mouthLine(p,309,560,[473,560,647],false,.55);
    show(many.icons,'한 입이 여러');show(many.arrows,'여러 귀에');
    show(text(p,1172,553,'한 입이 여러 귀에',45,green),'한 입이 여러');
    show(text(p,1172,620,'모두 잘 들어요',39,green),'괜찮아요');
    const next=c.long?tag(p,1034,725,468,58,'여러 장치와 함께: I2C',teal,32):
      tag(p,765,716,737,74,'여러 장치와 함께: I2C',teal,59);
    show(next,'아이투씨가');
  });

  scenes.L08=scene('한 글자를 감싸는 프레임',2,o=>{
    const {p,show}=o;
    const w=118,x=92, yy=266;
    rect(p,70,158,1460,342,'#f4f8fa',border,21);
    const names=['쉼','시작',...Array.from({length:8},(_,i)=>'b'+i),'정지','쉼'];
    const cells=wave(p,x,yy,'1'+dataFrame+'1',w,79,{greenAt:[1,10],labels:true,names}).cells;
    show(cells[0],'일로 쉬고'); show(cells[1],'영으로 한 칸');
    cells.slice(2,10).forEach((cell,i)=>show(cell,'작은 자리부터',.15*i));
    show(cells[10],'정지 비트로'); show(cells[11],'정지 비트로',.15);
    const bracket=group(p);
    path(bracket,'M328 427v15h944v-15',blue,'none',4);
    text(bracket,800,482,'데이터 8비트: 작은 자리(b0)부터',37,blue);
    show(bracket,'작은 자리부터');
    show(text(p,338,578,'선에 나간 순서',35,gray),'선에는 거꾸로');
    show(bits(p,105,608,lsbA),'선에는 거꾸로');
    show(arrow(p,612,640,722,640,teal),'거꾸로');
    show(text(p,997,578,'거꾸로 모으면',35,gray),'거꾸로');
    show(bits(p,760,608,asciiA),'거꾸로');
    show(text(p,1383,648,'= 65 = A',57,teal),'거꾸로');
  });

  scenes.L09=scene('쉬는 선은 왜 1일까, 8N1',2,o=>{
    const {p,show}=o;
    wave(p,146,258,'11110',189,54,{grid:false,greenAt:[4]});
    text(p,546,373,'쉬는 동안 1(전신 시대 흔적)',41,blue);
    show(text(p,625,232,'?',68,purple),'왜 켜 두고');
    show(art(p,'beacon',1300,344,1.06),'봉수대가');
    const fr=wave(p,150,500,dataFrame,130,49,{greenAt:[0,9],labels:true});
    fr.cells.forEach((cell,i)=>show(cell,'에잇 엔 원이라고',.11*i));
    show(text(p,800,605,'8N1 = 시작 1 + 데이터 8 + 정지 1 = 10비트',39,green),'에잇 엔 원이라고');
    show(tag(p,91,662,671,79,'9600 ÷ 10 = 960글자/초',blue,40),'구백육십 개');
    show(tag(p,837,662,671,79,'19200 ÷ 10 = 1920글자/초',purple,40),'천구백이십 개');
  });

  function markerRow(o,y,label,{shift=false,cue=0,labelOffset=85}={}){
    const {p,show}=o;
    text(p,105,y-labelOffset,label,37,shift?red:purple,'start');
    const x=157,w=124;
    const waveform=wave(p,x,y,dataFrame,w,56,{greenAt:[0,9],labels:true});
    if(!shift) for(const digit of waveform.g.querySelectorAll('text')) digit.setAttribute('y',y-19);
    for(let i=0;i<10;i++){
      const xx=x+(i+.5)*w*(shift?1.05:1);
      show(arrow(p,xx,y+(shift?111:119),xx,y+72,shift&&i===9?red:purple),cue,i*.11);
    }
  }
  scenes.L10=scene('보레이트와 가운데 읽기',3,o=>{
    const {p,show}=o;
    const start=group(p);
    wave(start,126,249,'1'+dataFrame,122,69,{greenAt:[1,10],labels:true});
    show(arrow(start,248,177,248,228,purple),'내려가는 순간');
    show(text(start,111,169,'시계 맞춤',33,purple,'start'),'시계를 맞추고');
    for(let i=1;i<=10;i++) show(arrow(start,126+(i+.5)*122,393,126+(i+.5)*122,340,purple),'한가운데에서',.12*i);
    const zoom=group(p);
    rect(zoom,101,459,803,275,tints[purple],purple,20);
    wave(zoom,284,566,'101',144,62,{grid:false});
    for(const k of [0,1,2,3]) {
      const x=429+(k-1.5)*8;
      path(zoom,'M'+x+' 572l5 7-5 7 5 7-5 7 5 7','#a2a7ad','none',3);
    }
    arrow(zoom,500,652,500,629,purple);
    text(zoom,500,707,'가장 안정된 곳',39,purple);
    show(zoom,'가장자리는');
    const history=group(p);
    rect(history,951,459,548,274,'#242830','#6d727b',22);
    text(history,1225,518,'9600 baud',42,'#a6e586');
    show(text(history,1225,589,'baud ← Baudot',41,'#e9d5fa'),'사람 이름이에요');
    show(bits(history,1077,623,'10101',58,purple),'다섯 칸');
    show(history,'시리얼 모니터의');
  });

  scenes.L11=scene('빠르기는 얼마나 틀려도 될까',3,o=>{
    const {p,show}=o;
    markerRow(o,240,'빠르기가 같으면',{labelOffset:77});
    markerRow(o,505,'받는 쪽 시계가 5% 느리면',{shift:true,cue:'조금씩 뒤로'});
    show(text(p,1470,651,'정지 비트 끝',30,red),'옆 비트를');
    show(tag(p,97,649,628,67,'반 비트 ÷ 10비트 ≈ 5%',purple,39),'오 퍼센트');
    show(text(p,408,763,'권장: 받는 쪽 ±2% 안쪽(마이크로칩 데이터시트)',30,gray),'플러스 마이너스');
    const reset=group(p);
    for(let i=0;i<2;i++){
      const x=844+i*309;
      rect(reset,x,662,266,73,tints[blue],blue,12);
      rect(reset,x,662,57,73,tints[green],green,12);
      clock(reset,x+31,698);
      text(reset,x+157,713,'글자 '+(i+1),35,blue);
    }
    show(reset,'다시 맞추니');
  });

  scenes.L12=scene('전압 약속, TTL과 RS-232',4,o=>{
    const {p,show}=o;
    function chart(x,head,rows,cue){
      rect(p,x,150,690,428,'#f8faf9',border,21);
      const g=group(p);
      text(g,x+345,221,head,43,orange);
      rows.forEach(([label,col],i)=>{
        rect(g,x+44,258+i*83,602,68,tints[col]||'#eeeeef','none',12);
        text(g,x+345,305+i*83,label,39,col);
      });
      return show(g,cue);
    }
    chart(75,'TTL: 보드끼리',[['5V(또는 3.3V) = 1',orange],['0V = 0',blue]],'티티엘 수준을');
    chart(835,'RS-232: 옛 시리얼 포트',[['+3V ~ +15V = 0',blue],['−3V ~ +3V 정하지 않음',gray],['−3V ~ −15V = 1',orange]],'알에스 이삼이를');
    show(arrow(p,1440,458,1343,458,purple),'거꾸로예요');
    show(text(p,1180,561,'거리 약 15m',41,orange),'십오 미터까지');
    const warning=group(p);
    rect(warning,95,610,1410,139,tints[red],red,20);
    text(warning,800,668,'RS-232를 아두이노 TX·RX 핀에 바로 이으면 보드가 망가질 수 있어요',39,red);
    show(text(warning,800,720,'사이에 전압 변환 칩',38),'변환 칩을');
    show(warning,'망가질 수');
  });

  scenes.L13=scene('UART, 장단점',0,o=>{
    const {p,show}=o;
    const rows=[
      [145,251,'장점',[
        ['선이 적어요(TX·RX·GND)','선이 적고'],
        ['빠르기만 맞추면 돼요','빠르기만 맞추면'],
        ['동시에 주고받아요(전이중)','동시에 주고받을'],
        ['거의 모든 보드에 있어요','거의 모든']
      ]],
      [414,190,'단점',[
        ['한 쌍은 두 장치끼리','두 장치끼리만'],
        ['빠르기가 어긋나면 깨져요','빠르기가 어긋나면'],
        ['시작·정지 비트를 덤으로','시작정지 비트를']
      ]],
      [622,108,'잘 맞는 곳',[['보드와 컴퓨터, 보드와 모듈 1:1','보드와 컴퓨터']]]
    ];
    for(const [y,h,label,items] of rows){
      rect(p,99,y,1402,h,white,border,18);
      rect(p,100,y,300,h,tints[teal],teal,17);
      text(p,250,y+h/2+16,label,46,teal);
      items.forEach(([label,cue],i)=>{
        const ty=y+(items.length===1?68:57+i*54);
        show(text(p,493,ty,label,39,ink,'start'),cue);
      });
    }
  });

  scenes.L14=scene('통신 시리즈 비교표',0,o=>{
    const {p,show,action}=o;
    const widths=[130,250,182,309,286,126,267], start=25, y=171;
    const headings=['통신','쓰는 선','동기·비동기','흔한 속도','거리','연결 수','잘 받았는지 확인'];
    const values=[
      [['UART'],'유아트 줄을'],
      [['TX·RX(+GND)'],'티엑스와'],
      [['비동기'],'비동기예요'],
      [['9600~115200bps'],'구천육백에서'],
      [['TTL은 짧게','RS-232는 약 15m'],'티티엘이면'],
      [['1:1'],'일대일이고'],
      [['패리티(선택)'],'패리티로만']
    ];
    let x=start;
    for(let i=0;i<widths.length;i++){
      const w=widths[i], center=x+w/2;
      const cell = rect(p,x,y,w,92,tints[teal],border,0);
      const cellId = 'uart-compare-header-' + i;
      cell.dataset.layoutRole = 'cell';
      cell.dataset.layoutId = cellId;
      const heading = text(p,center,y+59,headings[i],i===2?30:32,teal);
      heading.dataset.layoutRole = 'table-header';
      heading.dataset.layoutTarget = cellId;
      const uartCellId = 'uart-compare-value-' + i;
      for(let j=0;j<4;j++){
        const tableCell = rect(p,x,y+92+j*111,w,111,j===0?'#eaf5f1':white,border,0);
        if(j===0){
          tableCell.dataset.layoutRole = 'cell';
          tableCell.dataset.layoutId = uartCellId;
        }
      }
      const [labels,cue]=values[i];
      const size = [33,31,33,29,30,33,33][i];
      for(let j=0;j<labels.length;j++){
        const value = text(p,center,y+160+(j-(labels.length-1)/2)*46,labels[j],size,i===0?teal:ink);
        value.dataset.layoutTarget = uartCellId;
        show(value,j>0?'알에스 이삼이면':cue);
      }
      if(i===0){
        ['I2C','SPI','CAN'].forEach((name,j)=>text(p,center,y+268+j*111,name,35,gray));
      }
      if(i===4){
        ['다음 강좌','강좌에서','강좌에서'].forEach((name,j)=>text(p,center,y+268+j*111,name,31,'#72818a'));
      }
      x+=w;
    }
    const outline=rect(p,start,y+203,x-start,111,'none',teal,0);
    outline.setAttribute('stroke-width','6');
    action('아이투씨 줄을',(u,dt)=>outline.setAttribute('opacity',dt<0?0:u*(.72+.28*Math.cos(6*dt))),.45);
  });

  function unoArt(p,x,y,scale=1){
    return art(p,'unoBase',x,y,scale);
  }
  scenes.L15=scene('아두이노 우노의 UART',0,o=>{
    const {p,show,action}=o, sx=1.14, ox=27, oy=66;
    unoArt(p,ox,oy,sx);
    for(const [pin,cue] of [[0,'영 번 핀이'],[1,'일 번 핀이']]){
      const x=ox+(431+(13-pin)*32)*sx, y=oy+113*sx;
      const halo=dot(p,x,y,22,'none','#fff3b5');
      action(cue,(_u,dt)=>halo.setAttribute('opacity',dt>=0&&dt<1.1?Math.sin(Math.PI*dt/1.1):0),1.1);
      show(text(p,x,y+(pin===1?94:145),pin===1?'TX':'RX',29,'#fff'),cue);
    }
    const links=art(p,'unoLink',ox,oy,sx);
    const pinLinks=links.querySelectorAll('line[stroke="#ffd23f"]');
    pinLinks[0].setAttribute('y1',217);
    pinLinks[1].setAttribute('y1',262);
    show(links,'변환 칩이');
    show(tag(p,126,709,1063,65,'0번·1번에 다른 부품을 꽂으면 업로드가 방해받을 수 있어요',red,30),'방해받을');
    const checks=group(p);
    rect(checks,1128,161,412,468,tints[green],green,20);
    text(checks,1334,243,'세 가지만 기억하세요',37,green);
    [['엇갈려 잇기','엇갈려 잇기'],['GND 잇기','지엔디 잇기'],['빠르기 맞추기','빠르기 맞추기']].forEach(([label,cue],i)=>{
      const g=group(checks), y=342+i*99;
      dot(g,1194,y-13,29,green);
      text(g,1194,y,''+(i+1),37,'#fff');
      text(g,1243,y,label,35,ink,'start');
      show(g,cue);
    });
    show(checks,'세 가지만');
  });

  const router={x:49,y:109,scale:1.05};
  const routerPins=[470,500,530,560].map(x=>router.x+router.scale*x);
  const routerPinY=router.y+router.scale*450;
  const routerPinBottom=routerPinY+11*router.scale;
  function routerBoard(p){
    const board=art(p,'router',router.x,router.y,router.scale);
    for(const label of board.querySelectorAll('text')){
      if(label.textContent==='이름표 없는 구멍 네 개'){
        label.setAttribute('x',251);
        label.setAttribute('y',442);
      }
      if(label.textContent==='와이파이 공유기 속 기판'){
        label.setAttribute('x',247);
        label.setAttribute('y',540);
        label.setAttribute('font-size',28);
      }
    }
    return board;
  }
  function routerFrame(p){
    const g=group(p);
    rect(g,949,287,590,365,'#24282c','#64717a',20);
    line(g,950,369,1537,369,'#64717a',3);
    text(g,1242,343,'공유기가 켜질 때 들리는 혼잣말',33,'#cdd6dc');
    return g;
  }
  function routerLines(p){
    return [
      text(p,984,423,'U-Boot 1.1.4 …',39,'#9be37a','start'),
      text(p,984,479,'DRAM: 32 MB',39,'#9be37a','start'),
      text(p,984,535,'Flash: 4 MB',39,'#9be37a','start'),
      text(p,984,589,'…',39,'#9be37a','start')
    ];
  }
  function routerWarning(p){
    text(p,1537,778,'뜯으면 감전·보증 위험, 따라 하지 마세요',32,gray,'end');
  }
  scenes.L16=scene('끝으로, 이야기 하나',0,o=>{
    const {p,show,action}=o;
    const previous=art(p,'unoBase',-110,141,1.05);
    previous.setAttribute('opacity','.19');
    const teaser=tag(p,383,453,834,131,'그런데 말이죠…',teal,66,true);
    const device=group(p);
    rect(device,603,255,394,140,'#2f6b4f','#1e4a36',23);
    [666,933].forEach(x=>line(device,x,255,x,197,'#2f6b4f',12));
    [724,800,876].forEach(x=>dot(device,x,329,12,'#9be37a'));
    show(device,'공유기 속에');
    const board=routerBoard(p);
    action('해 볼게요',(u,dt)=>{
      const s=.30+(router.scale-.30)*u, x=672+(router.x-672)*u, y=264+(router.y-264)*u;
      board.setAttribute('transform','translate('+x+' '+y+') scale('+s+')');
      board.setAttribute('opacity',dt<0?0:Math.min(1,u*3));
      for(const label of board.querySelectorAll('text')) label.setAttribute('opacity',s>=1?u:0);
      if(dt>=0) device.setAttribute('opacity',1-Math.min(1,u*3));
      teaser.setAttribute('opacity',1-u);
      previous.setAttribute('opacity',.19*(1-u));
    },.72);
  });

  // 세로판은 기판과 읽기 장치를 재배치해 1:1 좌표에서 글자 크기와 핀 간격을 확보합니다.
  function shortRouterBoard(p,wide){
    const board=group(p), width=wide?425:398, x=40;
    rect(board,x,155,width,216,'#2f6b4f','#1e4a36',18);
    for(let i=0;i<4;i++) rect(board,x+15+i*41,133,32,16,'#bdc4c9','#64717a',4);
    rect(board,x+104,215,151,65,'#1d1f22','none',10);
    text(board,x+179,260,'칩(SoC)',35,'#fff');
    const pins=wide?[82,194,306,418]:[255,306,357,408];
    const tracePath=wide ? `M295 264H342V354H${pins[2]+4}` : `M295 264L${pins[2]-12} 308L${pins[2]} 330`;
    const trace=path(board,tracePath,'#7fbf9a','none',3);
    trace.setAttribute('stroke-dasharray','5 5');
    pins.forEach(x=>dot(board,x,345,10,'#efc16b','#bb933d'));
    text(board,137,191,'랜선 구멍',35,'#fff');
    text(board,241,123,'와이파이 공유기 속 기판',34,gray);
    return {board,pins};
  }
  function shortRouterTerminal(p){
    const terminal=group(p);
    rect(terminal,482,158,328,342,'#24282c','#64717a',16);
    text(terminal,646,207,'공유기가 켜질 때',35,'#cdd6dc');
    text(terminal,646,251,'들리는 혼잣말',35,'#cdd6dc');
    line(terminal,499,269,793,269,'#64717a',3);
    const lines=['U-Boot 1.1.4 …','DRAM: 32 MB','Flash: 4 MB','…'].map(
      (value,i)=>text(p,504,310+54*i,value,36,'#9be37a','start')
    );
    return {terminal,lines};
  }
  function shortRouterNotice(p,bandY=528){
    const band=tag(p,174,bandY,502,57,'115200bps · 8N1 · 3.3V',orange,36,true);
    text(p,425,645,'뜯으면 감전·보증 위험, 따라 하지 마세요',35,gray);
    return band;
  }
  function shortRouterStory({p,show,action,growing}){
    const {board,pins}=shortRouterBoard(p,false);
    text(board,241,417,'이름표 없는 구멍 네 개',35,gray);
    action('뚜껑을 열면',u=>board.setAttribute('opacity',.38+u*.62));
    const link=group(p);
    growing(path(link,`M${pins[2]} 355V380H469V511H630V500`,blue,'none',6),'선을 대고');
    show(tag(link,249,447,220,61,'USB 변환기',blue,35),'선을 대고');
    const {terminal,lines}=shortRouterTerminal(p);
    show(terminal,'선을 대고');
    lines.forEach((node,i)=>show(node,'쏟아내요',.21*i));
    pins.forEach((x,i)=>{
      const halo=dot(p,x,345,15,'none','#ffe29b');
      action('구멍 네 개가',(_u,dt)=>halo.setAttribute('opacity',dt<i*.04||dt>.8?0:Math.sin(Math.PI*(dt-i*.04)/.8)),.8);
      show(text(p,x,321,'?',38,'#fff'),'어느 게',i*.12);
    });
    for(const [cue,node] of [['삼십이 메가바이트',lines[1]],['사 메가바이트',lines[2]]]){
      action(cue,(_u,dt)=>node.setAttribute('fill',dt>=0&&dt<.8?'#ffd23f':'#9be37a'),.8);
    }
    show(shortRouterNotice(p),'이 네 구멍이');
  }
  function shortRouterAnswer({p,show,action}){
    const {pins}=shortRouterBoard(p,true);
    const waves=group(p);
    show(wave(waves,488,122,'1111',73,19,{grid:false}).g,'높은 전압으로');
    const pulse=wave(waves,489,132,'10110011',39,17,{grid:false});
    pulse.cells.forEach((cell,i)=>show(cell,'출렁여요',.11*i));
    shortRouterTerminal(p);
    const volt=group(p);
    const readings=['0V','3.3V','3.3V','3.3V'].map((voltage,i)=>{
      const x=pins[i], color=i===2?blue:teal;
      const cell=group(volt);
      line(cell,x,355,x,391,color,4);
      rect(cell,x-50,391,100,124,tints[color],color,11);
      text(cell,x,330,String(i+1),35,'#fff');
      const reading=text(cell,x,444,voltage,35,green);
      if(i>0){
        reading.setAttribute('textLength',60);
        reading.setAttribute('lengthAdjust','spacingAndGlyphs');
      }
      if(i===0){
        const gnd=text(cell,x,491,'GND',35,teal);
        gnd.setAttribute('textLength',60);
        gnd.setAttribute('lengthAdjust','spacingAndGlyphs');
        show(gnd,'지엔디끼리');
      }
      if(i===2) show(text(cell,x,491,'TX',35,blue),'티엑스예요');
      return reading;
    });
    show(volt,'삼 점 삼 볼트로',.24);
    action('출렁여요',(_u,dt)=>{
      readings[2].textContent=dt>=0&&dt<1.5&&Math.sin(dt*20)>.3?'2.6V':'3.3V';
    },1.5);
    const extra=group(p);
    const spec=shortRouterNotice(p,533);
    extra.appendChild(spec);
    show(spec,'십일만 오천이백');
    action('떠들고 있었던',u=>{
      waves.setAttribute('opacity',1-u);
      extra.setAttribute('opacity',1-u);
    },.2);
    show(tag(p,97,533,656,57,'집 안 전자제품도 UART로 말해요',teal,36),'떠들고 있었던',.2);
  }

  scenes.L17=scene('공유기 속 이름 없는 구멍 네 개',0,o=>{
    const {p,c,show,action,growing}=o;
    const board=routerBoard(p);
    const previous=typeof TL==='undefined'?null:TL.scenes[TL.scenes.findIndex(row=>row.id==='L17')-1];
    if(!c.long || previous?.id!=='L16'){
      board.setAttribute('opacity','.38');
      action('뚜껑을 열면',u=>board.setAttribute('opacity',.38+u*.62));
    }
    const terminal=routerFrame(p);
    const link=group(p);
    growing(path(link,'M'+routerPins[2]+' '+routerPinBottom+'V609H949',blue,'none',7),'선을 대고');
    const adapter=tag(link,720,578,209,62,'USB 변환기',blue,30);
    show(adapter,'선을 대고');
    routerPins.forEach((x,i)=>{
      const halo=dot(p,x,routerPinY,17,'none','#ffe29b');
      action('구멍 네 개가',(_u,dt)=>halo.setAttribute('opacity',dt<i*.04||dt>.8?0:Math.sin(Math.PI*(dt-i*.04)/.8)),.8);
      const question=text(p,x,544,'?',31,'#fff');
      show(question,'어느 게',i*.12);
    });
    show(terminal,'선을 대고');
    const lines=routerLines(p);
    lines.forEach((node,i)=>show(node,'쏟아내요',.21*i));
    [['삼십이 메가바이트',lines[1]],['사 메가바이트',lines[2]]].forEach(([cue,node])=>{
      action(cue,(_u,dt)=>node.setAttribute('fill',dt>=0&&dt<.8?'#ffd23f':'#9be37a'),.8);
    });
    show(tag(p,972,668,544,62,'115200bps · 8N1 · 3.3V',orange,37,true),'이 네 구멍이');
    routerWarning(p);
  },shortRouterStory);

  scenes.L18=scene('쉬는 선이 TX를 알려 줘요',0,o=>{
    const {p,show,action}=o;
    const board=routerBoard(p);
    const boardBody=board.querySelector('rect[width="560"]');
    const boardPins=[...board.querySelectorAll('circle[cy="450"]')];
    const boardName=[...board.querySelectorAll('text')].find(node=>node.textContent==='와이파이 공유기 속 기판');
    const holeName=[...board.querySelectorAll('text')].find(node=>node.textContent==='이름표 없는 구멍 네 개');
    const oldTrace=board.querySelector('line[stroke-dasharray]');
    const boardTrace=path(board,'M400 330L470 440','#7fbf9a','none',3);
    boardTrace.setAttribute('stroke-dasharray','6 5');
    oldTrace.replaceWith(boardTrace);
    const measurementPins=[145,290,435,580];
    action('삼 점 삼 볼트로',u=>{
      boardBody.setAttribute('height',400-u*27);
      boardPins.forEach((pin,i)=>pin.setAttribute('cx',470+30*i+u*(measurementPins[i]-(470+30*i))));
      const initialBend=400+(470-400)*94/110;
      const bend=initialBend+(490-initialBend)*u;
      boardTrace.setAttribute('d','M400 330L'+bend+' 424L'+(470+u*(measurementPins[2]-470))+' 440');
      boardName.setAttribute('x',u>0?486:247);
      boardName.setAttribute('y',u>0?61:540);
      holeName.setAttribute('y',u>0?172:442);
    },.24);
    routerFrame(p);routerLines(p);
    const waves=group(p);
    show(wave(waves,1005,192,'1111',108,32,{grid:false}).g,'높은 전압으로');
    const volt=group(p);
    const readings=['0V','3.3V','3.3V','3.3V'].map((v,i)=>{
      const x=router.x+router.scale*measurementPins[i], cell=group(volt);
      const color=i===2?blue:teal;
      text(cell,x,548,String(i+1),32,'#fff');
      line(cell,x,routerPinBottom,x,645,color,3);
      rect(cell,x-66,645,132,129,tints[color],color,13);
      const reading=text(cell,x,697,v,34,green);
      if(i===0) show(text(cell,x,750,'GND',30,teal),'지엔디끼리');
      if(i===2) show(text(cell,x,750,'TX',30,blue),'티엑스예요');
      return reading;
    });
    show(volt,'삼 점 삼 볼트로',.24);
    action('출렁여요',(_u,dt)=>{
      readings[2].textContent=dt>=0&&dt<1.5&&Math.sin(dt*20)>.3?'2.6V':'3.3V';
    },1.5);
    const pulse=wave(waves,992,235,'10110011',57,25,{grid:false});
    pulse.cells.forEach((c,i)=>show(c,'출렁여요',.11*i));
    show(tag(p,972,668,544,62,'115200bps · 8N1 · 3.3V',orange,37,true),'십일만 오천이백');
    action('떠들고 있었던',u=>waves.setAttribute('opacity',1-u),.2);
    show(tag(p,940,164,595,73,'집 안 전자제품도 UART로 말해요',teal,35),'떠들고 있었던',.2);
    routerWarning(p);
  },shortRouterAnswer);

  scenes.L19=scene('UART 한 장 정리',0,o=>{
    const {p,show}=o;
    text(p,800,194,'빠르기만 약속하고 한 글자씩 보내는 비동기 직렬 통신',47);
    const rows=[
      ['내 TX → 상대 RX, GND 함께, 1:1','상대 알엑스로'],
      ['쉬는 1 → 시작 0 → 데이터 8 → 정지 1(8N1)','시작 비트와 정지'],
      ['시작 비트에서 시계, 비트 한가운데 읽기','시계를 맞추고'],
      ['TTL(0V·5V) / RS-232(± 거꾸로)','옛 포트는']
    ];
    rows.forEach(([s,cue],i)=>{
      const y=234+i*92,col=colors[i];
      rect(p,189,y,1222,72,'#f3f8f6',border,12);
      const g=group(p);
      rect(g,189,y,1222,72,tints[col],col,12);
      tag(g,207,y+9,153,54,'개념 '+(i+1),col,32,true);
      text(g,393,y+47,s,37,ink,'start');
      show(g,cue);
    });
    const blog=group(p);
    text(blog,234,663,'설명란 블로그 글',35,teal,'start');
    tag(blog,189,688,590,66,'print와 write 실험',teal,37);
    tag(blog,821,688,590,66,'자주 헷갈리는 점',teal,37);
    show(blog,'블로그 글에');
  });

  scenes.S2A=scene('두 입이 한 귀에 말하면?',0,({p,show,action})=>{
    show(tag(p,375,165,850,74,'TX = 입 · RX = 귀',teal,44),'보내는 선은');
    const pair=mouthLine(p,483,420,[420],true,1.2);
    show(pair.arrows,'동시에 말하면');
    const question=text(p,800,672,'?',76,red);
    show(question,'어떻게 될까요');
    action('동시에 말하면',(u,dt)=>{
      const shift=dt>=0&&dt<.65?Math.sin(dt*32)*(1-u)*8:0;
      pair.icons.setAttribute('transform','translate('+shift+' 0)');
    },.65);
  });

  scenes.S3A=scene('TX끼리 이었는데 왜 안 올까요?',0,o=>{
    const {p,show}=o;
    const pins=boardPair(p,375,1225,365,1.9);
    wires(o,p,pins,'이름표대로',true,'이름표대로');
    show(tag(p,588,605,424,100,'왜?',red,61),'어디가');
  });

  scenes.S1E=scene('한 글자는 어떻게 건너갈까요?',0,({p,show})=>{
    show(tag(p,226,300,298,112,'시작',green,55),'한 글자를');
    show(tag(p,560,300,480,112,'데이터',blue,55),'한 글자를');
    show(tag(p,1076,300,298,112,'정지',green,55),'한 글자를');
    show(text(p,800,632,'?',81,teal),'보낼까요');
  });

  scenes.S2E=scene('보드끼리는 어떻게 이을까요?',0,({p,show})=>{
    const pair=group(p);
    boardPair(pair,402,1198,382,1.75);
    show(pair,'보드끼리는');
    show(text(p,800,414,'?',78,teal),'이을까요');
  });

  scenes.S3E=scene('엇갈린 선을 타고 글자가 가요',0,o=>{
    const {p,action,show}=o, pins=boardPair(p,366,1234,415,1.7);
    wires(o,p,pins,0,false,0);
    const packet=bits(p,0,0,'1',77,blue);
    action('글자는',(u,dt)=>{
      packet.setAttribute('opacity',dt>=0?1:0);
      const x=pins.leftPin+28+(pins.rightPin-pins.leftPin-142)*.5*u;
      const y=pins.top-75+(pins.mid-pins.top)*.5*u;
      packet.setAttribute('transform','translate('+x+' '+y+')');
    },1);
    show(text(p,800,650,'?',78,teal),'건너갈까요');
  });

  for(const id of ['S1C','S1D','S2C','S2D','S3C','S3D']){
    scenes[id]={init(){},frame(){}};
  }

  const initOutro=OUTRO.init;
  OUTRO.init=function(c){
    initOutro.call(this,c);
    if(c.long){
      this.prev[0].textContent='이전 강의 · 통신 첫걸음';
      this.next[0].textContent='통신 재생목록';
    }
  };
  scenes.L20=OUTRO;
  for(const [id,value] of Object.entries(scenes)){
    if(value!==INTRO&&value!==OUTRO) value.id=id;
  }
  return scenes;
})();

if(typeof TL!=='undefined' && TL.layout==='long'){
  const transition=TL.scenes.findIndex(row=>row.id==='L16');
  if(transition>=0 && TL.scenes[transition+1]?.id==='L17'){
    TL.scenes[transition].joinNext=true;
    TL.scenes[transition+1].joinPrev=true;
  }
}
