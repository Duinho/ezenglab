// 롱폼 L01~L16. 그림 부품은 블로그 원본의 SVG 도형과 색을 사용합니다.
const SCENES = {L02: INTRO, L16: {
  init(ctx) {
    OUTRO.init.call(this, ctx);
    this.prev[0].textContent = '◀ 로지스틱 회귀 계산편';
    this.next[0].textContent = '인공지능 재생목록 ▶';
  },
  frame: OUTRO.frame,
}};

(() => {
const ink = '#21322c', gray = '#55615b', orange = '#a74a13', purple = '#684799';
const teal = '#006e70', green = '#1d7647', red = '#b93444', yellow = '#ffd24d';
const rule = '#d9e5dd', soft = '#eff6f1';
const art = {
  "snow_wolf": {
    "viewBox": "0 0 400 240",
    "svg": "<clipPath id='c0_0'><rect x='0' y='0' width='400' height='240' rx='10'/></clipPath><g clip-path='url(#c0_0)'><rect x='0' y='0' width='400' height='240' fill='#dbe9f5'/><ellipse cx='100.0' cy='240' rx='200.0' ry='100.8' fill='#eef5fb'/><ellipse cx='340.0' cy='244.8' rx='180.0' ry='86.39999999999999' fill='#ffffff'/><circle cx='40.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='92.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='144.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='196.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='248.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='300.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='352.0' cy='28.8' r='4' fill='#ffffff'/><polygon points='144.8,88.8 152.0,31.2 185.6,72.0' fill='#8a7a66' stroke='#5f5446' stroke-width='3'/><polygon points='255.2,88.8 248.0,31.2 214.4,72.0' fill='#8a7a66' stroke='#5f5446' stroke-width='3'/><polygon points='140.0,84.0 260.0,84.0 252.8,151.2 200.0,194.4 147.2,151.2' fill='#8a7a66' stroke='#5f5446' stroke-width='3' stroke-linejoin='round'/><polygon points='176.0,136.8 224.0,136.8 214.4,172.8 200.0,184.8 185.6,172.8' fill='#b7aa96'/><circle cx='178.4' cy='115.2' r='6.0' fill='#222'/><circle cx='221.6' cy='115.2' r='6.0' fill='#222'/><ellipse cx='200.0' cy='160.8' rx='10.8' ry='7.2' fill='#222'/></g><rect x='0' y='0' width='400' height='240' rx='10' fill='none' stroke='#333' stroke-width='3'/>"
  },
  "snow_husky": {
    "viewBox": "0 0 400 240",
    "svg": "<clipPath id='c0_0'><rect x='0' y='0' width='400' height='240' rx='10'/></clipPath><g clip-path='url(#c0_0)'><rect x='0' y='0' width='400' height='240' fill='#dbe9f5'/><ellipse cx='100.0' cy='240' rx='200.0' ry='100.8' fill='#eef5fb'/><ellipse cx='340.0' cy='244.8' rx='180.0' ry='86.39999999999999' fill='#ffffff'/><circle cx='40.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='92.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='144.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='196.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='248.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='300.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='352.0' cy='28.8' r='4' fill='#ffffff'/><polygon points='144.8,88.8 152.0,31.2 185.6,72.0' fill='#9aa3ab' stroke='#59616a' stroke-width='3'/><polygon points='255.2,88.8 248.0,31.2 214.4,72.0' fill='#9aa3ab' stroke='#59616a' stroke-width='3'/><polygon points='140.0,84.0 260.0,84.0 252.8,151.2 200.0,194.4 147.2,151.2' fill='#9aa3ab' stroke='#59616a' stroke-width='3' stroke-linejoin='round'/><polygon points='164.0,120.0 190.4,88.8 200.0,108.0 209.6,88.8 236.0,120.0 224.0,160.8 200.0,184.8 176.0,160.8' fill='#ffffff'/><circle cx='178.4' cy='115.2' r='6.0' fill='#222'/><circle cx='221.6' cy='115.2' r='6.0' fill='#222'/><ellipse cx='200.0' cy='160.8' rx='10.8' ry='7.2' fill='#222'/></g><rect x='0' y='0' width='400' height='240' rx='10' fill='none' stroke='#333' stroke-width='3'/>"
  },
  "grass_wolf": {
    "viewBox": "0 0 400 240",
    "svg": "<clipPath id='c0_0'><rect x='0' y='0' width='400' height='240' rx='10'/></clipPath><g clip-path='url(#c0_0)'><rect x='0' y='0' width='400' height='240' fill='#e5f2dc'/><ellipse cx='120.0' cy='240' rx='220.00000000000003' ry='96.0' fill='#cfe8c4'/><ellipse cx='360.0' cy='244.8' rx='180.0' ry='81.60000000000001' fill='#8cc47a'/><polygon points='144.8,88.8 152.0,31.2 185.6,72.0' fill='#8a7a66' stroke='#5f5446' stroke-width='3'/><polygon points='255.2,88.8 248.0,31.2 214.4,72.0' fill='#8a7a66' stroke='#5f5446' stroke-width='3'/><polygon points='140.0,84.0 260.0,84.0 252.8,151.2 200.0,194.4 147.2,151.2' fill='#8a7a66' stroke='#5f5446' stroke-width='3' stroke-linejoin='round'/><polygon points='176.0,136.8 224.0,136.8 214.4,172.8 200.0,184.8 185.6,172.8' fill='#b7aa96'/><circle cx='178.4' cy='115.2' r='6.0' fill='#222'/><circle cx='221.6' cy='115.2' r='6.0' fill='#222'/><ellipse cx='200.0' cy='160.8' rx='10.8' ry='7.2' fill='#222'/></g><rect x='0' y='0' width='400' height='240' rx='10' fill='none' stroke='#333' stroke-width='3'/>"
  },
  "grass_husky": {
    "viewBox": "0 0 400 240",
    "svg": "<clipPath id='c0_0'><rect x='0' y='0' width='400' height='240' rx='10'/></clipPath><g clip-path='url(#c0_0)'><rect x='0' y='0' width='400' height='240' fill='#e5f2dc'/><ellipse cx='120.0' cy='240' rx='220.00000000000003' ry='96.0' fill='#cfe8c4'/><ellipse cx='360.0' cy='244.8' rx='180.0' ry='81.60000000000001' fill='#8cc47a'/><polygon points='144.8,88.8 152.0,31.2 185.6,72.0' fill='#9aa3ab' stroke='#59616a' stroke-width='3'/><polygon points='255.2,88.8 248.0,31.2 214.4,72.0' fill='#9aa3ab' stroke='#59616a' stroke-width='3'/><polygon points='140.0,84.0 260.0,84.0 252.8,151.2 200.0,194.4 147.2,151.2' fill='#9aa3ab' stroke='#59616a' stroke-width='3' stroke-linejoin='round'/><polygon points='164.0,120.0 190.4,88.8 200.0,108.0 209.6,88.8 236.0,120.0 224.0,160.8 200.0,184.8 176.0,160.8' fill='#ffffff'/><circle cx='178.4' cy='115.2' r='6.0' fill='#222'/><circle cx='221.6' cy='115.2' r='6.0' fill='#222'/><ellipse cx='200.0' cy='160.8' rx='10.8' ry='7.2' fill='#222'/></g><rect x='0' y='0' width='400' height='240' rx='10' fill='none' stroke='#333' stroke-width='3'/>"
  },
  "snow_husky_lit": {
    "viewBox": "0 0 400 240",
    "svg": "<clipPath id='c0_0'><rect x='0' y='0' width='400' height='240' rx='10'/></clipPath><g clip-path='url(#c0_0)'><rect x='0' y='0' width='400' height='240' fill='#dbe9f5'/><ellipse cx='100.0' cy='240' rx='200.0' ry='100.8' fill='#eef5fb'/><ellipse cx='340.0' cy='244.8' rx='180.0' ry='86.39999999999999' fill='#ffffff'/><circle cx='40.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='92.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='144.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='196.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='248.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='300.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='352.0' cy='28.8' r='4' fill='#ffffff'/><rect x='0' y='160.0' width='400' height='80.0' fill='#ffd24d' opacity='0.55'/><rect x='0' y='0' width='100.0' height='160.0' fill='#ffd24d' opacity='0.55'/><rect x='300.0' y='0' width='100.0' height='160.0' fill='#ffd24d' opacity='0.55'/><polygon points='144.8,88.8 152.0,31.2 185.6,72.0' fill='#9aa3ab' stroke='#59616a' stroke-width='3'/><polygon points='255.2,88.8 248.0,31.2 214.4,72.0' fill='#9aa3ab' stroke='#59616a' stroke-width='3'/><polygon points='140.0,84.0 260.0,84.0 252.8,151.2 200.0,194.4 147.2,151.2' fill='#9aa3ab' stroke='#59616a' stroke-width='3' stroke-linejoin='round'/><polygon points='164.0,120.0 190.4,88.8 200.0,108.0 209.6,88.8 236.0,120.0 224.0,160.8 200.0,184.8 176.0,160.8' fill='#ffffff'/><circle cx='178.4' cy='115.2' r='6.0' fill='#222'/><circle cx='221.6' cy='115.2' r='6.0' fill='#222'/><ellipse cx='200.0' cy='160.8' rx='10.8' ry='7.2' fill='#222'/></g><rect x='0' y='0' width='400' height='240' rx='10' fill='none' stroke='#333' stroke-width='3'/>"
  },
  "snow_wolf_lit": {
    "viewBox": "0 0 400 240",
    "svg": "<clipPath id='c0_0'><rect x='0' y='0' width='400' height='240' rx='10'/></clipPath><g clip-path='url(#c0_0)'><rect x='0' y='0' width='400' height='240' fill='#dbe9f5'/><ellipse cx='100.0' cy='240' rx='200.0' ry='100.8' fill='#eef5fb'/><ellipse cx='340.0' cy='244.8' rx='180.0' ry='86.39999999999999' fill='#ffffff'/><circle cx='40.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='92.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='144.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='196.0' cy='28.8' r='4' fill='#ffffff'/><circle cx='248.0' cy='45.6' r='4' fill='#ffffff'/><circle cx='300.0' cy='62.4' r='4' fill='#ffffff'/><circle cx='352.0' cy='28.8' r='4' fill='#ffffff'/><rect x='0' y='160.0' width='400' height='80.0' fill='#ffd24d' opacity='0.55'/><rect x='0' y='0' width='100.0' height='160.0' fill='#ffd24d' opacity='0.55'/><rect x='300.0' y='0' width='100.0' height='160.0' fill='#ffd24d' opacity='0.55'/><polygon points='144.8,88.8 152.0,31.2 185.6,72.0' fill='#8a7a66' stroke='#5f5446' stroke-width='3'/><polygon points='255.2,88.8 248.0,31.2 214.4,72.0' fill='#8a7a66' stroke='#5f5446' stroke-width='3'/><polygon points='140.0,84.0 260.0,84.0 252.8,151.2 200.0,194.4 147.2,151.2' fill='#8a7a66' stroke='#5f5446' stroke-width='3' stroke-linejoin='round'/><polygon points='176.0,136.8 224.0,136.8 214.4,172.8 200.0,184.8 185.6,172.8' fill='#b7aa96'/><circle cx='178.4' cy='115.2' r='6.0' fill='#222'/><circle cx='221.6' cy='115.2' r='6.0' fill='#222'/><ellipse cx='200.0' cy='160.8' rx='10.8' ry='7.2' fill='#222'/></g><rect x='0' y='0' width='400' height='240' rx='10' fill='none' stroke='#333' stroke-width='3'/>"
  },
  "cross": {
    "viewBox": "0 0 64 64",
    "svg": "<line x1=\"10\" y1=\"10\" x2=\"54\" y2=\"54\" stroke=\"#d1495b\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"10\" y1=\"54\" x2=\"54\" y2=\"10\" stroke=\"#d1495b\" stroke-width=\"7\" stroke-linecap=\"round\"/>"
  },
  "check": {
    "viewBox": "0 0 64 64",
    "svg": "<polyline points='10.0,32.0 25.4,47.4 54.0,14.4' fill='none' stroke='#14936a' stroke-width='7' stroke-linecap='round' stroke-linejoin='round'/>"
  },
  "horse": {
    "viewBox": "0 0 305 279",
    "svg": "<g transform='translate(19.0,268.0) scale(1.0)' stroke-linejoin='round'><path d='M34 -140 C6 -146 -8 -118 -4 -88 C-3 -74 -10 -62 -14 -54 C8 -58 18 -78 16 -98 C15 -114 22 -122 34 -122 Z' fill='#4a3020'/><path d='M58 -105 L70 -62 L66 -36 L68 0 L84 0 L83 -36 L90 -64 L98 -100 Z' fill='#94643a' stroke='#6e4a2c' stroke-width='3'/><path d='M148 -105 L152 -52 L150 0 L165 0 L168 -52 L176 -100 Z' fill='#94643a' stroke='#6e4a2c' stroke-width='3'/><path d='M26 -122 C26 -160 66 -160 108 -153 C146 -149 170 -164 192 -160 C214 -142 212 -98 188 -88 C152 -76 112 -80 82 -84 C46 -84 26 -94 26 -122 Z' fill='none' stroke='#6e4a2c' stroke-width='6'/><path d='M152 -148 C178 -168 194 -204 206 -234 L240 -212 C234 -178 224 -140 206 -106 Z' fill='none' stroke='#6e4a2c' stroke-width='6'/><path d='M204 -236 C214 -246 232 -244 242 -232 L274 -198 C282 -188 275 -174 262 -176 L234 -186 C216 -188 204 -206 204 -236 Z' fill='none' stroke='#6e4a2c' stroke-width='6'/><path d='M210 -236 L213 -262 L230 -239 Z' fill='none' stroke='#6e4a2c' stroke-width='6'/><path d='M28 -128 C26 -98 46 -84 42 -62 L34 -40 L38 0 L55 0 L53 -38 C58 -60 82 -72 90 -100 Z' fill='none' stroke='#6e4a2c' stroke-width='6'/><path d='M172 -118 L214 -86 C222 -80 224 -72 221 -64 L211 -28 L196 -32 L203 -66 L160 -88 Z' fill='none' stroke='#6e4a2c' stroke-width='6'/><path d='M26 -122 C26 -160 66 -160 108 -153 C146 -149 170 -164 192 -160 C214 -142 212 -98 188 -88 C152 -76 112 -80 82 -84 C46 -84 26 -94 26 -122 Z' fill='#b07a4a'/><path d='M152 -148 C178 -168 194 -204 206 -234 L240 -212 C234 -178 224 -140 206 -106 Z' fill='#b07a4a'/><path d='M204 -236 C214 -246 232 -244 242 -232 L274 -198 C282 -188 275 -174 262 -176 L234 -186 C216 -188 204 -206 204 -236 Z' fill='#b07a4a'/><path d='M210 -236 L213 -262 L230 -239 Z' fill='#b07a4a'/><path d='M28 -128 C26 -98 46 -84 42 -62 L34 -40 L38 0 L55 0 L53 -38 C58 -60 82 -72 90 -100 Z' fill='#b07a4a'/><path d='M172 -118 L214 -86 C222 -80 224 -72 221 -64 L211 -28 L196 -32 L203 -66 L160 -88 Z' fill='#b07a4a'/><path d='M67 -9 L68 0 L84 0 L84 -9 Z' fill='#33302d' stroke='#33302d' stroke-width='4'/><path d='M150 -9 L150 0 L165 0 L165 -9 Z' fill='#33302d' stroke='#33302d' stroke-width='4'/><path d='M37 -9 L38 0 L55 0 L55 -9 Z' fill='#33302d' stroke='#33302d' stroke-width='4'/><path d='M213 -36 L211 -26 L194 -30 L197 -40 Z' fill='#33302d' stroke='#33302d' stroke-width='4'/><path d='M206 -240 C188 -230 180 -196 150 -152 C166 -156 178 -168 186 -180 C198 -196 206 -214 214 -232 Z' fill='#4a3020'/><circle cx='233' cy='-216' r='4.5' fill='#222'/><circle cx='267' cy='-189' r='2.5' fill='#4a3020'/><path d='M190 -10 q12 8 26 0 M184 0 q18 11 38 0' fill='none' stroke='#8a8a8a' stroke-width='3' stroke-linecap='round'/></g>"
  },
  "person": {
    "viewBox": "0 0 74 192",
    "svg": "<g transform='translate(37.0,185.0) scale(1.0)' stroke-linejoin='round' stroke-linecap='round'><path d='M-20 -62 L-19 -4 L-3 -4 L0 -50 L3 -4 L19 -4 L20 -62 Z' fill='#3d4450'/><path d='M-28 0 Q-28 -9 -18 -9 L-2 -9 L-2 0 Z M-3 0 Q-3 -9 5 -9 L20 -9 L20 0 Z' fill='#26292e'/><rect x='-7' y='-134' width='14' height='18' fill='#c99a74'/><path d='M-12 -122 L12 -122 Q28 -120 29 -104 L24 -56 L-24 -56 L-29 -104 Q-28 -120 -12 -122 Z' fill='#3f6e9e'/><path d='M-24 -108 L-30 -70' stroke='#2f567e' stroke-width='13'/><path d='M24 -108 L30 -70' stroke='#2f567e' stroke-width='13'/><circle cx='-31' cy='-60' r='6.5' fill='#f1c9a5'/><circle cx='31' cy='-60' r='6.5' fill='#f1c9a5'/><circle cx='0' cy='-152' r='24' fill='#f1c9a5' stroke='#c99a74' stroke-width='3'/><path d='M-20 -165 Q-14 -182 6 -180 Q28 -176 26 -148 Q20 -150 18 -162 Q0 -160 -20 -165 Z' fill='#4b4540'/><circle cx='-13' cy='-152' r='2.8' fill='#222'/><circle cx='3' cy='-152' r='2.8' fill='#222'/><path d='M-19 -160 L-10 -164 M0 -164 L9 -160' stroke='#4b4540' stroke-width='2.5'/><path d='M-11 -139 q6 -3 12 0' fill='none' stroke='#6a4a32' stroke-width='3'/></g>"
  },
  "xray": {
    "viewBox": "0 0 400 240",
    "svg": "<rect x='0' y='0' width='400' height='240' rx='10' fill='#1f2429'/><ellipse cx='128.0' cy='124.8' rx='60.0' ry='76.8' fill='#5d6670'/><ellipse cx='272.0' cy='124.8' rx='60.0' ry='76.8' fill='#5d6670'/><rect x='188.0' y='28.8' width='24.0' height='192.0' fill='#c9cfd4'/><path d='M56.0 67.2 Q128.0 48.0 200.0 67.2 Q272.0 48.0 344.0 67.2' fill='none' stroke='#aeb6bd' stroke-width='3'/><path d='M56.0 96.0 Q128.0 76.8 200.0 96.0 Q272.0 76.8 344.0 96.0' fill='none' stroke='#aeb6bd' stroke-width='3'/><path d='M56.0 124.8 Q128.0 105.6 200.0 124.8 Q272.0 105.6 344.0 124.8' fill='none' stroke='#aeb6bd' stroke-width='3'/><path d='M56.0 153.6 Q128.0 134.4 200.0 153.6 Q272.0 134.4 344.0 153.6' fill='none' stroke='#aeb6bd' stroke-width='3'/><path d='M56.0 182.4 Q128.0 163.2 200.0 182.4 Q272.0 163.2 344.0 182.4' fill='none' stroke='#aeb6bd' stroke-width='3'/><rect x='10' y='10' width='120.0' height='31.2' rx='4' fill='#ffd24d'/>"
  }
};
// 각 액자가 독립적인 clipPath를 참조하도록 이름을 붙입니다.
let artId = 0;
const group = p => el('g', {}, p);
const box = (p,x,y,w,h,fill='#fff',stroke=rule,rx=15) =>
  el('rect',{x,y,width:w,height:h,rx,fill,stroke,'stroke-width':3},p);
const line = (p,x1,y1,x2,y2,stroke=rule,width=3) =>
  el('line',{x1,y1,x2,y2,stroke,'stroke-width':width},p);
const text = (p,x,y,value,size=32,fill=ink,anchor='middle') =>
  el('text',{x,y,text:value,fill,'font-size':size,'font-weight':750,'text-anchor':anchor},p);
const card = (p,x,y,w,h,value,fg=ink,bg=soft,size=32) => {
  const g = group(p);
  box(g,x,y,w,h,bg);
  text(g,x+w/2,y+h/2,value,size,fg).setAttribute('dominant-baseline','central');
  return g;
};
function drawArt(p,key,x,y,w,h) {
  const view = art[key];
  const g = el('svg',{x,y,width:w,height:h,viewBox:view.viewBox},p);
  const id = 'ai280art' + ++artId;
  g.innerHTML = view.svg.replace(/c0_0/g,id);
  return g;
}
function photo(p,x,y,w,h,bg,kind,highlight=false) {
  const g = drawArt(p,bg+'_'+kind+(highlight?'_lit':''),x,y,w,h);
  if (highlight) grid(g);
  return g;
}
function grid(p) {
  for (const x of [100,200,300]) line(p,x,1,x,239,'#fff',2.6);
  for (const y of [80,160]) line(p,1,y,399,y,'#fff',2.6);
}
// 막대는 축 쪽 모서리를 유지하고 반대쪽만 둥글게 그립니다.
function horizontalBar(p,x,y,h,color) {
  const node=el('path',{fill:color},p);
  return width=>{
    const r=Math.min(8,h/2,width/2), end=x+width;
    node.setAttribute('d','M'+x+' '+y+' H'+(end-r)+' Q'+end+' '+y+' '+end+' '+(y+r)+
      ' V'+(y+h-r)+' Q'+end+' '+(y+h)+' '+(end-r)+' '+(y+h)+' H'+x+' Z');
  };
}
function verticalBar(p,x,base,w,color) {
  const node=el('path',{fill:color},p);
  return height=>{
    const top=base-height, r=Math.min(9,w/2,height/2), right=x+w;
    node.setAttribute('d','M'+x+' '+base+' V'+(top+r)+' Q'+x+' '+top+' '+(x+r)+' '+top+
      ' H'+(right-r)+' Q'+right+' '+top+' '+right+' '+(top+r)+' V'+base+' Z');
  };
}
const norm = value => String(value).replace(/[^0-9가-힣a-z]/gi,'').toLowerCase();
function wordTime(ctx,phrase,fallback) {
  const words = ctx.words.map(word => ({value:norm(word.text),start:word.start}));
  const start = words.map(word => word.value).join('').indexOf(norm(phrase));
  if (start < 0) return ctx.dur * fallback;
  let count = 0;
  for (const word of words) {
    count += word.value.length;
    if (count > start) return Math.max(0,word.start-.07);
  }
  return ctx.dur * fallback;
}
function scene(title,make,concept) {
  return {
    init(ctx) {
      const p = el('svg',{class:'abs',width:1512,height:750,viewBox:'0 0 1512 750',
        style:{left:'204px',top:'80px'}},ctx.stage);
      box(p,3,3,1506,744,'#fff',rule,24);
      box(p,16,16,1480,77,soft,'none',17);
      text(p,756,68,title,44);
      if (concept) card(p,42,30,135,49,'개념 '+concept,[orange,purple,teal][concept-1],'#fff',28);
      this.actions = [];
      const anim = (phrase,fallback,fn,duration=.42) => {
        const start = wordTime(ctx,phrase,fallback);
        this.actions.push(t => fn(E.ease(E.prog(t,start,duration))));
      };
      const show = (node,phrase,fallback) => {
        node.setAttribute('opacity',0);
        anim(phrase,fallback,u => node.setAttribute('opacity',u));
        return node;
      };
      make(p,show,anim);
    },
    frame(ctx,t) {
      for (const action of this.actions) action(t);
    },
  };
}
function pairs(p,x,y,w,h,label,fill,stagger) {
  return ['snow','grass'].flatMap((bg,row) =>
    Array.from({length:4},(_,i) => {
      const g = photo(p,x+i*(w+13),y+row*(h+13),w,h,bg,row?'husky':'wolf',fill&&!row);
      if (label && i===3) text(p,x+4*(w+13)+72,y+row*(h+13)+h*.61,row?'허스키':'늑대',31);
      if (stagger) stagger(g,row*4+i);
      return g;
    }));
}
function bars(p,x,y,labels,values,colors,anim,phrases) {
  labels.forEach((label,i) => {
    const row = y + i*78;
    const [value,str] = values[i];
    text(p,x,row+28,label,29,ink,'start');
    horizontalBar(p,x+332,row,35,soft)(410);
    const bar=horizontalBar(p,x+332,row,35,colors[i]);
    const result=text(p,x+768,row+28,str,30,colors[i],'start');
    anim(phrases[i][0],phrases[i][1],u => {
      bar(410*value*u);
      result.setAttribute('opacity',u);
    });
  });
}
SCENES.L01=scene('무엇을 보고 맞혔을까요?',(p,show,anim) => {
  const image=show(photo(p,326,144,680,445,'snow','husky'),'허스키 사진을',.04);
  show(card(p,1052,259,283,108,'늑대',red,'#fcebef',45),'늑대라고 답했어요',.25);
  show(drawArt(p,'cross',1146,383,90,90),'늑대라고 답했어요',.27);
  anim('분명 허스키인데요',.43,u=>image.setAttribute('transform','translate(666 367) scale('+(1+.07*Math.sin(u*Math.PI))+') translate(-666 -367)'));
  show(text(p,666,145,'?',64,teal),'무엇을 보고',.58);
  const shrink=group(p);
  shrink.append(image);
  anim('지름길 학습을',.8,u=>shrink.setAttribute('transform','translate(666 367) scale('+(1-.1*u)+') translate(-666 -367)'));
  show(card(p,446,614,620,89,'지름길 학습',teal,soft,47),'지름길 학습을',.8);
});
SCENES.L03=scene('정답과 함께 다니는 엉뚱한 단서로 맞혀요',(p,show,anim) => {
  const exam=group(p);
  box(exam,406,128,700,189,soft);
  text(exam,756,180,'시험지',40);
  text(exam,583,255,'답',35);
  text(exam,893,255,'풀이',35);
  drawArt(exam,'check',637,222,55,55);
  drawArt(exam,'cross',968,222,55,55);
  show(exam,'답은 맞혔는데',.22);
  const formula=group(p);
  card(formula,271,349,970,81,'점수 = 가중치 × 특징 + …',ink,soft,42);
  bars(formula,299,473,['눈 배경','얼굴 모양'],[[.91,''],[.25,'?']],[orange,gray],anim,[['큰 가중치를',.63],['진짜 이유인지는',.78]]);
  show(formula,'가중치를 곱해',.42);
});
SCENES.L04=scene('허스키와 늑대 실험',(p,show,anim) => {
  show(card(p,104,113,490,61,'리베이루 연구진 · 2016년',purple),'리베이루 연구진은',.04);
  show(text(p,1000,153,'일부러 고른 사진',29,gray),'일부러',.83);
  pairs(p,115,195,267,150,true,false,(node,i)=>show(node,'학습 사진은',.15+i*.025));
  const flash=group(p);
  for(let i=0;i<4;i++) box(flash,119+i*280,293,259,47,'#fff','none',7);
  anim('모두 배경에 눈이',.35,u=>flash.setAttribute('opacity',.63*Math.sin(Math.PI*u)));
  show(text(p,251,243,'?',42,gray),'귀나 털',.44);
  const lit=group(p);
  for(let i=0;i<4;i++) photo(lit,115+i*280,195,267,150,'snow','wolf',true);
  show(lit,'배경의 눈을',.76);
  show(card(p,112,559,553,68,'눈 있음 → 늑대',orange,'#fff0e1'),'눈이 있으면 늑대',.51);
  show(card(p,818,559,553,68,'눈 없음 → 허스키',orange,'#fff0e1'),'눈이 있으면 늑대',.54);
  show(text(p,756,691,'배운 것 = 눈',47,orange),'배경의 눈을',.77);
});
SCENES.L05=scene('지름길 학습을 이해하는 세 가지 개념',(p,show) => {
  const labels=['지름길 단서','우연한 공통점','확인하기'];
  const explain=['눈이 있으면 늑대로 골라요','같은 정답에만 눈이 있어요','근거를 칠하고 새 사진을 봐요'];
  const colors=[orange,purple,teal];
  for(let i=0;i<3;i++){
    const x=42+i*481;
    box(p,x,144,466,421,soft);
    const g=group(p);
    card(g,x+15,158,436,66,'개념 '+(i+1)+' · '+labels[i],colors[i],'#fff',30);
    if(i===0) photo(g,x+61,247,344,211,'snow','wolf');
    if(i===1) for(let j=0;j<6;j++) photo(g,x+25+(j%3)*141,254+Math.floor(j/3)*100,133,87,j<3?'snow':'grass',j<3?'wolf':'husky');
    if(i===2){
      photo(g,x+26.5,255,199,162,'snow','husky',true);
      photo(g,x+240.5,255,199,162,'grass','wolf');
      text(g,x+125,455,'근거 칠하기',28,teal);
      text(g,x+340,455,'새 사진',28,teal);
    }
    text(g,x+233,524,explain[i],28,colors[i]);
    show(g,['개념 일','개념 이','개념 삼'][i],.13+i*.22);
  }
  show(card(p,180,604,1152,85,'정답률만 보지 말고, 무엇을 보고 맞혔는지 확인해요',teal,soft,33),'들춰 내요',.85);
});
SCENES.L06=scene('세 개념으로 보는 실험 네 컷',(p,show) => {
  const titles=['사진을 모아요','단서를 배워요','새 사진에서 틀려요','근거를 칠해 보면'];
  const terms=['개념 2','개념 1','','개념 3'];
  const colors=[purple,orange,red,teal];
  for(let i=0;i<4;i++){
    const x=47+(i%2)*718,y=119+Math.floor(i/2)*295;
    box(p,x,y,699,280,soft);
    const g=group(p);
    card(g,x+20,y+15,58,50,String(i+1),colors[i],'#fff',28);
    text(g,x+103,y+51,titles[i],32,ink,'start');
    if(terms[i]) card(g,x+540,y+17,137,49,terms[i],colors[i],'#fff',28);
    if(i===0) pairs(g,x+64,y+76,133,86,false,false);
    if(i===1){
      text(g,x+350,y+131,'늑대 사진에만 있는 것은?',35,orange);
      card(g,x+81,y+153,537,78,'흰 눈 배경 → 늑대',orange,'#fff0e1',38);
    }
    if(i>=2){
      photo(g,x+54,y+80,300,176,'snow','husky');
      const aside=group(g);
      if(i===2){
        text(aside,x+486,y+180,'→ 늑대',38,red);
        drawArt(aside,'cross',583+x,y+142,66,66);
      } else {
        photo(aside,x+54,y+80,300,176,'snow','husky',true);
        text(aside,x+500,y+151,'동물이 아니라 눈',35,teal);
        text(aside,x+500,y+207,'→ 지름길 들통',33,teal);
        show(aside,'칠해진 곳은',.86);
      }
    }
    show(g,['첫째','둘째','셋째','넷째'][i],.12+i*.21);
  }
});
SCENES.L07=scene('AI는 가장 쉬운 단서를 골라요',(p,show,anim) => {
  const table=group(p);
  text(table,532,144,'만들어 본 예: 사진 여섯 장과 두 단서',32,ink);
  box(table,70,165,912,357,'#fff');
  box(table,72,167,908,54,soft,'none',8);
  const xs=[165,353,589,848];
  ['사진','정답','흰 눈 배경','뾰족한 귀'].forEach((name,i)=>text(table,xs[i],202,name,28));
  const snow=group(table), ears=group(table);
  ['있음','있음','없음','있음','없음','없음'].forEach((value,i)=>{
    const y=219+i*49;
    line(table,73,y,980,y);
    text(table,xs[0],y+35,String(i+1),28);
    text(table,xs[1],y+35,i<3?'늑대':'허스키',29);
    text(snow,xs[2],y+35,i<3?'있음':'없음',29,orange);
    text(ears,xs[3],y+35,value,29);
  });
  [259,458,722].forEach(x=>line(table,x,167,x,520));
  box(snow,459,167,260,353,'none',orange,6);
  show(table,'사진 여섯 장으로',.25);
  show(snow,'흰 눈 배경으로',.43);
  show(ears,'뾰족한 귀로',.61);
  show(card(p,1011,234,414,78,'흰 눈 배경 6장 모두 일치',orange,'#fff0e1',29),'흰 눈 배경으로',.45);
  show(card(p,1011,351,414,78,'뾰족한 귀 6장 중 4장 일치',gray,soft,28),'뾰족한 귀로',.64);
  const weight=group(p);
  text(weight,196,588,'눈',31);
  text(weight,196,651,'귀',31);
  horizontalBar(weight,250,618,41,'#a2aca8')(255);
  const grow=horizontalBar(weight,250,555,41,orange);
  show(weight,'가중치를 고치는',.13);
  anim('눈 쪽 가중치가',.76,u=>grow(255+542*u));
},1);
SCENES.L08=scene('단서는 데이터를 모은 방식에서 생겨요',(p,show,anim) => {
  show(card(p,91,111,443,59,'잭 연구진 · 2018년',purple),'잭 연구진은',.11);
  for(let i=0;i<2;i++){
    const x=184+i*706,g=group(p);
    drawArt(g,'xray',x,225,439,264);
    const tag=card(g,x,179,439,60,i?'병원 나: 폐렴 환자 적음':'병원 가: 폐렴 환자 많음',ink,i?'#dcebf9':'#fff1b0',29);
    show(g,'엑스선 사진',.28);
    anim('어느 병원에서',.52,u=>tag.setAttribute('opacity',1-.34*Math.sin(u*Math.PI)));
  }
  show(card(p,301,505,910,86,'AI가 알아챈 것: 어느 병원 사진인지 · 99.95%',purple,'#efe7f6',37),'구십구 점 구오 퍼센트',.64);
  show(card(p,301,617,910,68,'병원 가 사진이면 폐렴일 가능성이 높다',orange,'#fff0e1',33),'지름길이 될 수',.82);
},2);
SCENES.L09=scene('판단 근거를 칠해 봐요',(p,show,anim) => {
  const titles=['조각으로 나눠요','가려 보며 점수를 봐요','많이 바뀐 조각을 칠해요'];
  const steps=['여러 조각으로','이리저리 가린','그런 조각을 칠하면'];
  for(let i=0;i<3;i++){
    const x=39+i*480;
    box(p,x+23.5,157,420,403,soft);
    if (i>0) {
      const connector=el('path',{
        d:'M0 8 H13 V2 L22 11 L13 20 V14 H0 Z',
        transform:'translate('+(x-17.5)+' 357)',fill:'#222',
      },p);
      show(connector,steps[i],.15+i*.30);
    }
    const g=group(p);
    text(g,x+234,221,(i+1)+'. '+titles[i],30,teal);
    const picture=photo(g,x+37.5,250,392,235.2,'snow','husky',i===2);
    if (i===1){
      const clipId=picture.querySelector('clipPath').id;
      const maskLayer=el('g',{'clip-path':'url(#'+clipId+')'},picture);
      const masks=Array.from({length:2},()=>box(maskLayer,0,0,100,80,'#a3abae','none',0));
      box(picture,0,0,400,240,'none','#333',10);
      const placements=[[[200,0],[300,80]],[[100,80],[200,160]],[[0,160],[300,160]]];
      anim(steps[i],.38,u=>{
        const cells=placements[Math.min(2,Math.floor(u*3))];
        masks.forEach((mask,j)=>{
          mask.setAttribute('x',cells[j][0]);
          mask.setAttribute('y',cells[j][1]);
        });
      },1.15);
    }
    if(i<2)grid(picture);
    if(i===1){
      text(g,x+103,531,'늑대 점수',27,gray);
      horizontalBar(g,x+178,511,22,'#d6e2d9')(220);
      const score=horizontalBar(g,x+178,511,22,orange);
      anim('뚝 떨어지면',.56,u=>score(190-140*u));
    }
    if(i===2)text(g,x+234,534,'칠해진 곳 = 판단 근거',29,teal);
    show(g,steps[i],.15+i*.30);
  }
  text(p,756,637,'리베이루 연구진(2016)의 방법을 쉽게 그린 그림',31,gray);
},3);
SCENES.L10=scene('판단 근거를 보여 주면 믿음이 달라져요',(p,show,anim) => {
  const plot=group(p),base=571,unit=10.65;
  text(plot,647,149,'대학원생 27명에게 판단 근거를 보여 줬더니',34);
  text(plot,159,421,'27명 중',30,gray);
  for(let i=0;i<=27;i+=9){
    const y=base-i*unit;
    line(plot,283,y,1128,y);
    text(plot,248,y+10,String(i),29,gray,'end');
  }
  line(plot,283,base-27*unit,283,base,gray);
  const data=[[413,10,'#8c9792','근거를 보기 전에는',.25],[566,3,orange,'세 명만',.43],
              [804,12,'#8c9792','열두 명에서',.56],[957,25,teal,'스물다섯 명으로',.69]];
  for(const [x,count,color,phrase,at] of data){
    const bar=verticalBar(plot,x,base,103,color);
    const caption=group(plot);
    const backdrop=box(caption,x+2,0,99,36,'#fff','none',0);
    const lab=text(caption,x+51.5,0,count+'명',32,color);
    lab.setAttribute('dominant-baseline','central');
    anim(phrase,at,u=>{
      const height=count*unit*u, y=base-height-27;
      bar(height);
      backdrop.setAttribute('y',y-18);
      lab.setAttribute('y',y);
      caption.setAttribute('opacity',u>0?1:0);
    });
  }
  text(plot,541,625,'이 AI를 믿어요',31);
  text(plot,932,625,'눈이 단서 같아요',31);
  text(plot,700,691,'회색: 근거 보기 전 · 색 막대: 근거 본 뒤',30,gray);
  show(plot,'스물일곱 명에게',.03);
  show(photo(p,1185,154,219,136,'snow','husky',true),'눈을 보고 있다는',.83);
});
SCENES.L11=scene('단서와 정답이 엇갈린 데이터로 시험해요',(p,show,anim) => {
  const tests=group(p);
  for(let i=0;i<2;i++){
    const x=50+i*712;
    box(tests,x,128,695,382,soft);
    const g=group(tests);
    show(text(tests,x+348,178,i?'단서와 정답이 엇갈린 짝':'학습 사진과 같은 짝',33),
         '엇갈리는 데이터를',.12);
    for(let j=0;j<2;j++){
      const px=x+38+326*j;
      photo(g,px,204,280,172,j?'grass':'snow',(i===j)?'wolf':'husky');
      text(g,px+113,419,j?'→ 허스키':'→ 늑대',31,i?red:green);
      drawArt(g,i?'cross':'check',px+215,391,42,42);
    }
    text(g,x+348,478,i?'여기서 정답률이 무너지면 지름길':'여기서는 정답률 100%',30,i?red:green);
    show(g,i?'눈 속 허스키와 풀밭 늑대에서':'눈 속 늑대와 풀밭 허스키만',i?.43:.25);
  }
  anim('폐렴 AI도',.65,u=>tests.setAttribute('transform','translate(756 128) scale('+(1-.14*u)+') translate(-756 -128)'));
  const hospital=group(p);
  drawArt(hospital,'xray',263,505,279,166);
  box(hospital,289,521,67,20,'#9b77ba','none',5);
  text(hospital,704,554,'처음 보는 병원',32,purple,'start');
  show(hospital,'폐렴 AI도',.66);
  show(text(p,704,617,'다섯 번 견줘 세 번 성적이 떨어졌어요',34,red,'start'),'세 번은',.84);
},3);
SCENES.L12=scene('정답률이 높으면 괜찮지 않나요?',(p,show,anim) => {
  box(p,66,148,671,409,soft);
  box(p,775,148,671,409,soft);
  const left=group(p);
  text(left,402,217,'정답률이 높으면?',40);
  card(left,163,253,477,130,'정답률 100%',green,'#fff',61);
  show(text(left,402,466,'같은 짝으로만 시험',35,gray),'같은 짝이면',.31);
  show(left,'괜찮지 않냐고요',.11);
  const right=group(p);
  text(right,1111,217,'많이 모으면?',40);
  for(let i=0;i<4;i++)drawArt(right,'xray',945+i*41,247+i*18,230,160);
  const badge=box(right,1075,309,70,15,yellow,'none',5);
  anim('병원을 알아봤어요',.63,u=>badge.setAttribute('opacity',1-.65*Math.sin(u*Math.PI)));
  text(right,1111,522,'15만 장 넘게',46,purple);
  show(right,'많이 모으면',.44);
  show(card(p,198,601,1116,83,'양보다, 엇갈린 데이터가 있는지',teal,soft,40),'양보다',.82);
});
SCENES.L13=scene('끝으로 이야기 하나',(p,show) => {
  show(drawArt(p,'horse',504,212,504,413),'말 이야기예요',.34);
});
SCENES.L14=scene('셈하는 말 한스',(p,show,anim) => {
  const stage=group(p);
  drawArt(stage,'horse',218,219,315,279);
  drawArt(stage,'person',623,284,100,213);
  show(stage,'셈하는 말 한스',.045);
  show(card(p,198,126,1116,73,'8일이 화요일이면 그다음 금요일은?',purple,'#efe7f6',39),'며칠이냐고',.16);
  const taps=text(stage,482,488,'톡',29,orange);
  anim('열한 번',.29,u=>{
    taps.textContent=u>=.95?'11':Array.from({length:Math.floor(u*4)},()=> '톡').join(' ');
  },.9);
  show(card(p,880,246,447,71,'심리학자 풍스트 · 1907년',purple),'풍스트가',.41);
  bars(p,303,518,['질문자가 보일 때','질문자가 안 보일 때'],[[50/56,'89% · 56번 중 50번'],[2/35,'6% · 35번 중 2번']],[green,red],anim,[['오십육 번 중 오십 번을',.51],['삼십오 번 중 두 번만',.64]]);
  show(card(stage,750,333,238,58,'긴장이 풀림',orange,'#fff2ad',29),'긴장이 풀리는',.76);
  show(card(p,193,677,1126,55,'질문자의 신호 = 한스의 지름길',orange,'#fff0e1',32),'지름길이었어요',.89);
});
SCENES.L15=scene('지름길 학습 정리',(p,show) => {
  const items=[['가장 쉬운 단서에 큰 가중치',orange],['데이터를 모은 방식에서 생겨요',purple],
    ['근거 칠하기 · 엇갈린 데이터로 시험',teal]];
  items.forEach(([label,color],i)=>{
    const g=group(p),y=126+140*i;
    box(g,146,y,1220,126,soft);
    card(g,177,y+36,139,57,'개념 '+(i+1),color,'#fff',29);
    text(g,360,y+77,label,36,ink,'start');
    if(i===1)drawArt(g,'xray',1125,y+14,180,99);
    else photo(g,1125,y+14,180,99,'snow',i?'husky':'wolf',i>0);
    show(g,['가장 쉬운','모은 방식','근거를'][i],.09+i*.2);
  });
  show(card(p,147,560,1219,74,'정답률만 보지 말고, 무엇을 보고 맞혔는지',teal,soft,36),'정답률만 보지',.73);
  show(card(p,335,655,843,61,'셀프 퀴즈 · 설명란 블로그 글',ink,soft,33),'셀프 퀴즈',.86);
});
})();
