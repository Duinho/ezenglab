// 원고 블로그그림_캐패시터.py의 부품과 색을 사용합니다.
const CAP_ART = {
  "phoneOff": "<rect x='-85.0' y='-150.0' width='170' height='300' rx='24' fill='#25292e'/><rect x='-73.0' y='-130.0' width='146' height='260' rx='12' fill='#cfd5da'/>",
  "phoneOn": "<rect x='-85.0' y='-150.0' width='170' height='300' rx='24' fill='#25292e'/><rect x='-73.0' y='-130.0' width='146' height='260' rx='12' fill='#d9f1f4'/>",
  "finger": "<rect x='-27.0' y='-150' width='54' height='150' rx='27.0' fill='#f1c9a5' stroke='#c99a74' stroke-width='3'/><ellipse cx='0' cy='-18' rx='15.120000000000001' ry='10' fill='#f8ddc6'/>",
  "glove": "<rect x='-27.0' y='-150' width='54' height='150' rx='27.0' fill='#7a5c9e' stroke='#c99a74' stroke-width='3'/>",
  "chargerOn": "<rect x='-70' y='-45' width='140' height='90' rx='16' fill='#f4f5f6' stroke='#333' stroke-width='4'/><line x1='70.0' y1='0.0' x2='150.0' y2='0.0' stroke='#333' stroke-width='6' stroke-linecap='round' /><circle cx='-40' cy='-18' r='22' fill='#7fe0a0' opacity='.45'/><circle cx='-40' cy='-18' r='9' fill='#1fae5b'/>",
  "chargerOff": "<rect x='-70' y='-45' width='140' height='90' rx='16' fill='#f4f5f6' stroke='#333' stroke-width='4'/><line x1='70.0' y1='0.0' x2='150.0' y2='0.0' stroke='#333' stroke-width='6' stroke-linecap='round' /><circle cx='-40' cy='-18' r='9' fill='#bbb'/>",
  "knob": "<rect x='-60' y='-230' width='150' height='400' rx='6' fill='#c79a6b' stroke='#8a6a42' stroke-width='4'/><circle cx='0' cy='0' r='24' fill='#c3c9ce' stroke='#6f777e' stroke-width='4'/>",
  "spark": "<polygon points='0.0,-26.0 4.2,-10.1 18.4,-18.4 10.1,-4.2 26.0,0.0 10.1,4.2 18.4,18.4 4.2,10.1 0.0,26.0 -4.2,10.1 -18.4,18.4 -10.1,4.2 -26.0,0.0 -10.1,-4.2 -18.4,-18.4 -4.2,-10.1' fill='#f2b705' stroke='#e07b1f' stroke-width='2'/>",
  "person": "<circle cx='0' cy='-92.0' r='17.0' fill='#f1c9a5'/><rect x='-19.0' y='-72.0' width='38.0' height='52.0' rx='12.0' fill='#3f6e9e'/><rect x='-15.0' y='-24.0' width='12.0' height='26.0' rx='5.0' fill='#2a3b4c'/><rect x='3.0' y='-24.0' width='12.0' height='26.0' rx='5.0' fill='#2a3b4c'/>",
  "emptyPlates": "<rect x='-26.0' y='-100.0' width='52' height='200' fill='#fbefc4'/><rect x='-44.0' y='-100.0' width='18' height='200' rx='4' fill='#8f989f'/><rect x='26.0' y='-100.0' width='18' height='200' rx='4' fill='#8f989f'/>",
  "chargedPlates": "<rect x='-26.0' y='-100.0' width='52' height='200' fill='#fbefc4'/><rect x='-44.0' y='-100.0' width='18' height='200' rx='4' fill='#8f989f'/><rect x='26.0' y='-100.0' width='18' height='200' rx='4' fill='#8f989f'/><circle cx='-60.0' cy='-80.0' r='11' fill='#3a6db5'/><line x1='-66.0' y1='-80.0' x2='-54.0' y2='-80.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='60.0' cy='-80.0' r='11' fill='#d1495b'/><line x1='54.0' y1='-80.0' x2='66.0' y2='-80.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><line x1='60.0' y1='-86.0' x2='60.0' y2='-74.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='-60.0' cy='-40.0' r='11' fill='#3a6db5'/><line x1='-66.0' y1='-40.0' x2='-54.0' y2='-40.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='60.0' cy='-40.0' r='11' fill='#d1495b'/><line x1='54.0' y1='-40.0' x2='66.0' y2='-40.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><line x1='60.0' y1='-46.0' x2='60.0' y2='-34.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='-60.0' cy='0.0' r='11' fill='#3a6db5'/><line x1='-66.0' y1='0.0' x2='-54.0' y2='0.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='60.0' cy='0.0' r='11' fill='#d1495b'/><line x1='54.0' y1='0.0' x2='66.0' y2='0.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><line x1='60.0' y1='-6.0' x2='60.0' y2='6.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='-60.0' cy='40.0' r='11' fill='#3a6db5'/><line x1='-66.0' y1='40.0' x2='-54.0' y2='40.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='60.0' cy='40.0' r='11' fill='#d1495b'/><line x1='54.0' y1='40.0' x2='66.0' y2='40.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><line x1='60.0' y1='34.0' x2='60.0' y2='46.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='-60.0' cy='80.0' r='11' fill='#3a6db5'/><line x1='-66.0' y1='80.0' x2='-54.0' y2='80.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><circle cx='60.0' cy='80.0' r='11' fill='#d1495b'/><line x1='54.0' y1='80.0' x2='66.0' y2='80.0' stroke='#fff' stroke-width='3' stroke-linecap='round' /><line x1='60.0' y1='74.0' x2='60.0' y2='86.0' stroke='#fff' stroke-width='3' stroke-linecap='round' />",
  "plainPlates": "<rect x='-44.0' y='-100.0' width='18' height='200' rx='4' fill='#8f989f'/><rect x='26.0' y='-100.0' width='18' height='200' rx='4' fill='#8f989f'/>",
  "ceramic": "<line x1='-12.0' y1='34.0' x2='-12.0' y2='130.0' stroke='#9a9a9a' stroke-width='6' stroke-linecap='round' /><line x1='12.0' y1='34.0' x2='12.0' y2='130.0' stroke='#9a9a9a' stroke-width='6' stroke-linecap='round' /><ellipse cx='0' cy='0' rx='40' ry='36.800000000000004' fill='#e0a33c' stroke='#b9781f' stroke-width='4'/><text x='0.0' y='9.0' font-size='24' fill='#5a3a0a' text-anchor='middle' font-weight='800'>104</text>",
  "ecap": "<line x1='-12.0' y1='110.0' x2='-12.0' y2='180.0' stroke='#9a9a9a' stroke-width='6' stroke-linecap='round' /><line x1='12.0' y1='110.0' x2='12.0' y2='156.0' stroke='#9a9a9a' stroke-width='6' stroke-linecap='round' /><rect x='-30.0' y='0' width='60' height='110' rx='10' fill='#2f5f9e'/><rect x='12.0' y='0' width='16' height='110' fill='#c9d6e6'/><line x1='16.0' y1='22.0' x2='24.0' y2='22.0' stroke='#2f5f9e' stroke-width='3' stroke-linecap='round' /><line x1='16.0' y1='52.0' x2='24.0' y2='52.0' stroke='#2f5f9e' stroke-width='3' stroke-linecap='round' /><line x1='16.0' y1='82.0' x2='24.0' y2='82.0' stroke='#2f5f9e' stroke-width='3' stroke-linecap='round' /><ellipse cx='0' cy='3' rx='26.0' ry='5' fill='#9fb4cc'/>",
  "polar": "<line x1='-35.0' y1='0.0' x2='35.0' y2='0.0' stroke='#333' stroke-width='7' stroke-linecap='round' /><line x1='-35.0' y1='22.0' x2='35.0' y2='22.0' stroke='#333' stroke-width='7' stroke-linecap='round' /><text x='-49.0' y='-6.0' font-size='26' fill='#333' text-anchor='end' font-weight='800'>+</text>",
  "nonpolar": "<line x1='-35.0' y1='0.0' x2='35.0' y2='0.0' stroke='#333' stroke-width='7' stroke-linecap='round' /><line x1='-35.0' y1='22.0' x2='35.0' y2='22.0' stroke='#333' stroke-width='7' stroke-linecap='round' />",
  "resistor": "<polyline points='0.0,0.0 10.0,-16.0 30.0,16.0 50.0,-16.0 70.0,16.0 90.0,-16.0 110.0,16.0 120.0,0.0' stroke='#333' stroke-width='6' fill='none' stroke-linejoin='round' stroke-linecap='round'/>",
  "battery": "<line x1='-40.0' y1='0.0' x2='40.0' y2='0.0' stroke='#333' stroke-width='6' stroke-linecap='round' /><line x1='-22.0' y1='26.0' x2='22.0' y2='26.0' stroke='#333' stroke-width='12' stroke-linecap='round' />",
  "flash": "<line x1='27.0' y1='0.0' x2='60.0' y2='0.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='23.4' y1='13.5' x2='52.0' y2='30.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='13.5' y1='23.4' x2='30.0' y2='52.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='0.0' y1='27.0' x2='0.0' y2='60.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='-13.5' y1='23.4' x2='-30.0' y2='52.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='-23.4' y1='13.5' x2='-52.0' y2='30.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='-27.0' y1='0.0' x2='-60.0' y2='0.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='-23.4' y1='-13.5' x2='-52.0' y2='-30.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='-13.5' y1='-23.4' x2='-30.0' y2='-52.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='-0.0' y1='-27.0' x2='-0.0' y2='-60.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='13.5' y1='-23.4' x2='30.0' y2='-52.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><line x1='23.4' y1='-13.5' x2='52.0' y2='-30.0' stroke='#ffd24d' stroke-width='6' stroke-linecap='round' /><circle cx='0' cy='0' r='19.2' fill='#ffd24d'/>",
  "board": "<rect x='0' y='0' width='380' height='280' rx='22' fill='#1f8a9a'/><rect x='30' y='20' width='320' height='40' rx='4' fill='#1d1f22'/><rect x='68' y='28' width='24' height='24' fill='#555'/><text x='80.0' y='90.0' font-size='24' fill='#fff' text-anchor='middle' font-weight='800'>5V</text><rect x='178' y='28' width='24' height='24' fill='#555'/><text x='190.0' y='90.0' font-size='24' fill='#fff' text-anchor='middle' font-weight='800'>GND</text><rect x='50' y='170' width='280' height='80' rx='8' fill='#222'/><text x='190.0' y='220.0' font-size='24' fill='#fff' text-anchor='middle' font-weight='800'>아두이노 우노</text>",
  "powerBank": "<rect x='0' y='0' width='126' height='74' rx='16' fill='#fff' stroke='#333' stroke-width='5'/><rect x='126' y='23.7' width='16' height='26.6' rx='5' fill='#333'/><rect x='10' y='10' width='74.2' height='54' rx='10' fill='#efe7f8'/>"
};

const SCENES = { L02: INTRO, L17: OUTRO };
(() => {
  const ink = '#25332c', teal = '#00798c', purple = '#7b4fb5';
  const orange = '#e07b1f', red = '#d1495b', blue = '#3a6db5';
  const mint = '#edf7f1', border = '#cadfd3', violet = '#f2eafa', amber = '#fff2df';
  const concepts = [teal, purple, orange];
  const clamp = value => Math.max(0, Math.min(1, value));
  const group = (p, transform = '') => el('g', {transform}, p);
  const rect = (p,x,y,width,height,fill,stroke='none',rx=18) =>
    el('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':3},p);
  const isShort = node => (node.ownerSVGElement || node).dataset.short === 'true';
  const text = (p,x,y,value,size=43,fill=ink,anchor='middle') =>
    el('text',{x,y,text:value,fill,'font-size':isShort(p)&&!(p.ownerSVGElement||p).dataset.portrait?Math.max(size,52):size,'font-weight':800,'text-anchor':anchor},p);
  const line = (p,x1,y1,x2,y2,stroke=ink,width=6,dash='') =>
    el('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-linecap':'round','stroke-dasharray':dash},p);
  const dot = (p,cx,cy,r,fill) => el('circle',{cx,cy,r,fill},p);
  const stroke = (p,d,color=ink,width=6) =>
    el('path',{d,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'},p);
  const panel = (p,x,y,w,h,fill=mint) => rect(p,x,y,w,h,fill,border,22);
  const icon = (p,key,x,y,s=1) => {
    const result = group(p,`translate(${x} ${y}) scale(${s})`);
    result.innerHTML = CAP_ART[key];
    return result;
  };
  const label = (p,x,y,w,value,color=teal,fill=mint,size=37) => {
    const g = group(p);
    const short=isShort(p);
    rect(g,x,y,w,short?76:63,fill,color,17);
    text(g,x+w/2,y+(short?54:44),value,size,color);
    return g;
  };
  const cross = (p,x,y,size) => {
    const g = group(p);
    line(g,x-size,y-size,x+size,y+size,red,11);
    line(g,x-size,y+size,x+size,y-size,red,11);
    return g;
  };
  const arrow = (p,x,y,end,color=orange) => {
    const g=group(p);
    line(g,x,y,end,y,color,8);
    stroke(g,`M${end-21} ${y-15}L${end} ${y}l-21 15`,color,8);
    return g;
  };
  const clean = value => value.normalize('NFC').replace(/[^가-힣a-zA-Z0-9]/g,'');
  function shortCard(heading,draw) {
    return scene(heading,draw,0,null,true);
  }
  function scene(heading,draw,concept=0,portrait=null,bookend=false) {
    return {
      init(context) {
        const short=context.long===false;
        const native=short&&portrait;
        const tallHeading=short&&bookend;
        const p=el('svg',{class:'abs',width:native?820:short?840:1520,height:native?650:short?415:750,
          viewBox:native?'0 0 820 650':'0 0 1520 750',
          style:{left:native?'20px':short?'10px':'200px',top:native?'15px':short?'110px':'86px'}},context.stage);
        if(short) p.dataset.short = 'true';
        if(native){
          p.dataset.portrait='true';
          panel(p,8,8,804,634,'#fcfefd');
          rect(p,18,18,784,83,mint);
          if (portrait.heading) {
            portrait.heading.forEach((title,index)=>text(p,410,51+35*index,title,34));
          } else {
            text(p,410,70,heading,36);
          }
        } else {
          panel(p,7,7,1506,736,'#fcfefd');
          rect(p,17,17,1486,tallHeading?146:79,mint);
          text(p,760,tallHeading?117:72,heading,tallHeading?66:46);
          if (concept) {
            rect(p,32,29,145,52,concepts[concept-1]);
            text(p,104,66,`개념 ${concept}`,34,'#fff');
          }
        }
        const effects=[];
        const words=context.words.map(word=>clean(word.text));
        const end=context.words.at(-1)?.end ?? 20;
        const at=(cue,fraction=0)=>{
          const key=clean(cue);
          for(let i=0;i<words.length;i++){
            let phrase='';
            for(let j=i;j<words.length && phrase.length<key.length;j++) phrase+=words[j];
            if(phrase.startsWith(key)) return context.words[i].start;
          }
          return end*fraction;
        };
        const animate = fn => effects.push(fn);
        const reveal=(node,cue,fraction=0)=>{
          const start=typeof cue==='number'?cue:at(cue,fraction);
          animate(t=>node.setAttribute('opacity',clamp((t-start)/.32)));
          return node;
        };
        const move=(cue,fraction,seconds,fn)=>{
          const start=at(cue,fraction);
          animate(t=>fn(clamp((t-start)/seconds),t-start));
        };
        (native?portrait.draw:draw)({p,at,reveal,move,animate});
        this.effects=effects;
      },
      frame(_context, time) { this.effects.forEach(effect=>effect(time)); }
    };
  }

  SCENES.L01=scene('장갑을 끼면 왜 터치가 안 될까요?',({p,reveal,move,at,animate})=>{
    panel(p,290,135,940,545);
    const illustration=group(p);
    icon(illustration,'phoneOff',745,410,1.48);
    const bright=icon(illustration,'phoneOn',745,410,1.48);
    const gloves=group(illustration), hand=group(illustration);
    icon(gloves,'glove',745,408,1.35);
    icon(hand,'finger',745,408,1.35);
    const fail=cross(illustration,1010,397,40);
    const contact=at('장갑을 낀 채',.06), bare=at('맨손가락을 대면',.39);
    animate(t=>{
      gloves.setAttribute('opacity',t<bare?clamp((t-contact)/.25):0);
      fail.setAttribute('opacity',t<bare?clamp((t-at('아무 반응이 없어요',.25))/.25):0);
      hand.setAttribute('opacity',clamp((t-bare)/.3));
      bright.setAttribute('opacity',clamp((t-bare-.25)/.4));
    });
    move('장갑을 낀 채',.06,.65,u=>gloves.setAttribute('transform',`translate(0 ${-100*(1-u)})`));
    reveal(text(illustration,975,300,'?',110,teal),'무엇을 알아채는',.66);
    move('캐패시터에',.86,.32,u=>{
      illustration.setAttribute('transform',`translate(745 ${410-21*u}) scale(${1-.23*u}) translate(-745 -410)`);
    });
    reveal(label(p,520,596,450,'캐패시터'),at('캐패시터에',.86)+.26);
  });

  SCENES.L03=scene('전기를 담았다가 내보내요',({p,reveal,at,animate})=>{
    panel(p,323,130,874,425);
    reveal(icon(p,'plainPlates',760,338,1.55),'금속판 두 장을',.05);
    reveal(icon(p,'emptyPlates',760,338,1.55),'살짝 띄워',.18);
    const charge=icon(p,'chargedPlates',760,338,1.55);
    const store=at('담았다가',.27), release=at('내보내는',.43), repeat=at('빨리 담고 빨리',.55);
    animate(t=>charge.setAttribute('opacity',t<release?clamp((t-store)/.7):t<repeat?0:clamp(1-Math.abs(t-repeat-.75)/.75)));
    reveal(label(p,380,418,225,'담기',blue),'담았다가',.27);
    reveal(label(p,915,418,225,'내보내기',orange,amber),'내보내는',.43);
    reveal(arrow(p,900,325,1060),'내보내는',.43);
    reveal(icon(p,'phoneOn',505,645,.38),'휴대폰 화면에도',.68);
    reveal(icon(p,'chargerOn',750,646,.67),'충전기',.75);
    reveal(icon(p,'person',1020,700,.62),'문고리',.82);
  });

  function storyCard(parent,x,y,w,h,title,number) {
    const g=group(parent);
    panel(g,x,y,w,h);
    dot(g,x+35,y+37,24,teal);
    text(g,x+35,y+49,String(number),32,'#fff');
    text(g,x+w/2+26,y+53,title,36);
    return g;
  }
  function glovePhone(p,x,y,scale=1){
    icon(p,'phoneOff',x,y,scale);
    icon(p,'glove',x,y,scale);
    cross(p,x+128*scale,y,19*scale);
  }
  SCENES.L04=scene('한 번쯤 겪는 수수께끼 셋',({p,reveal,animate,at})=>{
    const cards=[
      ['첫째','장갑 끼면 터치가 안 돼요',.12],
      ['둘째','뽑아도 불빛이 남아요',.38],
      ['셋째','문고리가 따끔해요',.69],
    ];
    cards.forEach(([cue,title,fraction],i)=>{
      const x=52+i*478;
      panel(p,x,154,456,476,'#f3f7f5');
      const g=storyCard(p,x,154,456,476,title,i+1),cx=x+228;
      if(i===0) glovePhone(g,cx,388,.93);
      if(i===1){
        rect(g,cx-161,330,74,112,'#cfd5da',ink,12);
        line(g,cx-136,365,cx-136,391);
        line(g,cx-110,365,cx-110,391);
        icon(g,'chargerOff',cx+36,382,1.08);
        const lit=icon(g,'chargerOn',cx+36,382,1.08),time=at('몇 초 더',.52);
        animate(t=>lit.setAttribute('opacity',t<time?1:clamp(1-(t-time)/2)*(.65+.35*Math.cos((t-time)*11))));
      }
      if(i===2){
        icon(g,'knob',cx+101,389,.62);
        const hand=group(g,`translate(${cx+45} 389) rotate(-90)`);
        icon(hand,'finger',0,0,.84);
        const flash=icon(g,'spark',cx+69,388,.95),time=at('따끔해요',.80);
        animate(t=>flash.setAttribute('opacity',t<time?0:clamp(1-(t-time)/.65)));
      }
      reveal(g,cue,fraction);
      reveal(text(p,cx,582,'?',62,'#62726d'),'캐패시터로 풀려요',.89);
    });
  });

  SCENES.L05=scene('세라믹과 전해 캐패시터',({p,reveal})=>{
    panel(p,93,137,640,429);panel(p,786,137,640,429);
    const ceramic=group(p),electro=group(p),symbols=group(p);
    const ceramicPart=icon(ceramic,'ceramic',400,320,1.88);
    for(const lead of ceramicPart.querySelectorAll('line')) lead.setAttribute('y2',117);
    text(ceramic,567,482,'극성 없음',40,teal);
    icon(electro,'ecap',1090,238,1.47);
    text(electro,1278,345,'1000µF 16V',35,blue);
    text(electro,1051,506,'+',43,red);
    text(electro,1134,483,'−',43,blue);
    reveal(ceramic,'작은 원판 모양은',.09);
    reveal(label(p,128,177,548,'10 + 0000 → 100000pF = 100nF',orange,amber,33),'104는',.27);
    reveal(electro,'원통 모양은',.49);
    reveal(label(p,825,166,220,'긴 다리 +',red,'#fcebed'),'긴 다리가',.65);
    icon(symbols,'nonpolar',460,640,1.12);
    icon(symbols,'polar',1040,640,1.12);
    reveal(symbols,'회로 기호는',.83);
  });

  function tank(p,x,y,w,h,percentage,color='#cfe6f7') {
    const g=group(p);
    rect(g,x+5,y+h*(1-percentage),w-10,h*percentage-5,color,'none',3);
    stroke(g,`M${x} ${y}v${h}h${w}v-${h}`,purple,7);
    return g;
  }
  function curve(p,x,y,w,h,{down=false,progress=1,color=orange}={}) {
    const N=90;
    let d=`M${x} ${y+(down?-h:0)}`;
    for(let i=1;i<=N;i++){
      const q=i/N*progress,k=down?Math.exp(-q*5):1-Math.exp(-q*5);
      d+=`L${x+w*q} ${y-h*k}`;
    }
    return stroke(p,d,color,8);
  }
  SCENES.L06=scene('캐패시터를 움직이는 세 가지 개념',({p,reveal})=>{
    const cards=[
      ['개념 일','두 판 사이를 띄워요','손가락과 화면',teal,.08],
      ['개념 이','담는 양 = 용량 × 전압','문고리 정전기',purple,.38],
      ['개념 삼','시간 = 저항 × 용량','충전기 불빛',orange,.68],
    ];
    cards.forEach(([cue,title,example,color,fraction],i)=>{
      const x=51+i*478,cx=x+225;
      panel(p,x,151,456,470,'#f4f7f5');
      const g=group(p);
      panel(g,x,151,456,470);
      label(g,cx-117,177,234,`개념 ${i+1}`,color,'#fff');
      text(g,cx,302,title,38,color);
      if(i===0) icon(g,'chargedPlates',cx,444,1);
      if(i===1) tank(g,cx-115,362,230,153,.55);
      if(i===2){line(g,cx-141,518,cx+151,518);line(g,cx-141,518,cx-141,354);curve(g,cx-140,517,278,150);}
      reveal(g,cue,fraction);
      reveal(text(p,cx,580,example,36,'#64766d'),example,fraction+.13);
    });
  });

  SCENES.L07=scene('문고리가 따끔하기까지',({p,reveal,move})=>{
    const cards=[['첫째','몸에 모아요'],['둘째','전압이 올라가요'],['셋째','한꺼번에 빠져요'],['넷째','따끔해요']];
    cards.forEach(([cue,title],i)=>{
      const x=120+(i%2)*650,y=123+Math.floor(i/2)*282,cx=x+312;
      panel(p,x,y,626,259,'#f4f7f5');
      const g=storyCard(p,x,y,626,259,title,i+1);
      if(i<3) text(g,x+528,y+95,`개념 ${i+1}`,31,concepts[i]);
      if(i===0){
        icon(g,'person',cx,y+233,.76);
        const chargePositions=[[-57,159],[56,158],[-62,192],[57,194],[-44,222]];
        chargePositions.forEach(([dx,dy],n)=>{
          const charge=group(g);
          dot(charge,cx+dx,y+dy,11,blue);
          line(charge,cx+dx-6,y+dy,cx+dx+6,y+dy,'#fff',3);
          reveal(charge,3+n*.6);
        });
      }
      if(i===1){
        icon(g,'person',cx-105,y+233,.72);
        const bar=rect(g,cx+58,y+213,52,1,purple);
        move('수천 볼트까지',.42,.9,u=>{bar.setAttribute('y',y+213-u*105);bar.setAttribute('height',1+u*105);});
        reveal(text(g,cx+183,y+150,'수천 V',38,purple),'수천 볼트까지',.42);
      }
      if(i===2){
        icon(g,'knob',cx+78,y+188,.37);
        const hand=icon(g,'finger',cx-137,y+188,.9);
        hand.setAttribute('transform',`translate(${cx-137} ${y+188}) rotate(90) scale(.9)`);
        const discharge=group(g);
        icon(discharge,'spark',cx+34,y+188,.75);
        arrow(discharge,cx-29,y+226,cx+57);
        reveal(discharge,'한꺼번에',.7);
      }
      if(i===3){
        text(g,cx,y+149,'따끔!',56,orange);
        text(g,cx,y+211,'에너지는 아주 작아요',36,'#62726d');
      }
      reveal(g,cue,.07+i*.23);
    });
  });

  SCENES.L08=scene('전류는 두 판 사이를 건너지 않아요',({p,reveal,move,animate,at})=>{
    panel(p,237,120,1046,615);
    reveal(icon(p,'plainPlates',760,446,1.9),'금속판 두 장이',.03);
    reveal(icon(p,'emptyPlates',760,446,1.9),'띄워 놓아요',.14);
    const wire=group(p);
    const negativeWire=stroke(wire,'M694 266H537V184H724',ink,8);
    const positiveWire=stroke(wire,'M797 184H983V266H827',ink,8);
    line(wire,724,151,724,217,ink,8);
    line(wire,797,133,797,235,ink,9);
    text(wire,680,163,'−',35,blue);text(wire,847,163,'+',35,red);
    reveal(wire,'전지를 이으면',.27);
    reveal(icon(p,'chargedPlates',760,446,1.9),'쌓이고',.44);
    const left=dot(p,724,184,13,blue),right=dot(p,827,266,13,blue);
    const moveElectron=(electron,wire,u)=>{
      const position=wire.getPointAtLength(wire.getTotalLength()*(1-u));
      electron.setAttribute('cx',position.x);
      electron.setAttribute('cy',position.y);
      electron.setAttribute('opacity',Math.sin(Math.PI*u));
    };
    move('쌓이고',.44,.9,u=>moveElectron(left,negativeWire,u));
    move('빠져나가요',.53,.9,u=>moveElectron(right,positiveWire,u));
    reveal(cross(p,760,444,29),'건너가지는 않아요',.64);
    reveal(label(p,294,663,365,'건너가지 않아요',red,'#fcebed'),'건너가지는 않아요',.64);
    const start=at('흐르는 것처럼',.75),stop=at('멈춰요',.9);
    for(const circuit of [negativeWire,positiveWire]){
      const current=group(p);
      const shaft=stroke(current,'',orange,8);
      const headMark=stroke(current,'M-15 -10L0 0L-15 10',orange,8);
      const length=circuit.getTotalLength();
      animate(t=>{
        current.setAttribute('opacity',t>=start&&t<stop?1:0);
        const distance=30+((Math.max(0,t-start)*185)%(length-42));
        const head=circuit.getPointAtLength(distance);
        const tail=circuit.getPointAtLength(distance-7);
        const angle=Math.atan2(head.y-tail.y,head.x-tail.x)*180/Math.PI;
        const trail=Array.from({length:8},(_,i)=>circuit.getPointAtLength(distance-4*i));
        shaft.setAttribute('d',trail.map(({x,y},i)=>`${i?'L':'M'}${x} ${y}`).join(' '));
        headMark.setAttribute('transform',`translate(${head.x} ${head.y}) rotate(${angle})`);
      });
    }
    reveal(label(p,907,663,310,'다 차면 멈춰요'),'멈춰요',.9);
  },1);

  function portraitLabel(p,x,y,w,value,color=teal,fill=mint,size=35) {
    const card=group(p);
    rect(card,x,y,w,62,fill,color,17);
    text(card,x+w/2,y+42,value,size,color);
    return card;
  }

  function portraitTouch({p,reveal,move,animate,at}) {
    panel(p,24,117,772,504);
    const layer=group(p);
    rect(layer,187,331,544,60,'#dbeff8','#a5c9dc',12);
    for(let i=0;i<7;i++)rect(layer,189+77*i,421,72,56,'#8f989f','none',10);
    reveal(layer,'투명한 전극이',.07);
    const bare=group(p),glove=group(p);
    icon(bare,'finger',456,330,1.18);
    icon(glove,'glove',456,330,1.18);
    const contact=at('손가락을 대면',.26),blocked=at('장갑은',.69);
    animate(t=>{
      bare.setAttribute('opacity',t>=contact&&t<blocked?1:0);
      glove.setAttribute('opacity',clamp((t-blocked)/.3));
    });
    move('손가락을 대면',.26,.68,u=>bare.setAttribute('transform','translate(0 '+(-44*(1-u))+')'));
    reveal(portraitLabel(p,61,234,100,'판'),'판 두 장',.39);
    reveal(portraitLabel(p,42,332,122,'벽(유리)',blue,'#ecf7fc',31),'벽이 돼요',.46);
    reveal(portraitLabel(p,61,418,100,'판'),'판 두 장',.39);
    const lit=group(p);
    rect(lit,420,420,72,58,'#1cb9b4',teal,10);
    text(lit,456,540,'이 자리!',42,teal);
    const active=at('그 자리를 알아채요',.59);
    animate(t=>lit.setAttribute('opacity',t>=active&&t<blocked ? .82+.18*Math.sin((t-active)*8) : 0));
    reveal(cross(p,571,249,23),'장갑은',.69);
    reveal(portraitLabel(p,525,133,245,'판 노릇을 못 해요',red,'#fcebed',31),'장갑은',.69);
    const accessories=group(p);
    stroke(accessories,'M258 588l39 -48',teal,13);
    dot(accessories,258,588,6,ink);
    icon(accessories,'glove',347,594,.43);
    stroke(accessories,'M338 551q8 -7 17 0','#eee3ff',4);
    text(accessories,411,578,'터치펜 · 전도 실 장갑',34,teal,'start');
    stroke(accessories,'M722 562l10 12 23 -26',teal,7);
    reveal(accessories,'터치펜은',.87);
  }

  SCENES.L09=scene('장갑을 끼면 왜 터치가 안 될까요?',({p,reveal,move,animate,at})=>{
    const short = isShort(p);
    panel(p,short?49:168,134,short?1422:1184,555);
    const layer=group(p);
    rect(layer,357,352,806,72,'#dbeff8','#a5c9dc',12);
    for(let i=0;i<7;i++)rect(layer,367+114*i,455,96,55,'#8f989f','none',10);
    reveal(layer,'투명한 전극이',.07);
    const bare=group(p),glove=group(p);
    icon(bare,'finger',757,352,1.45);
    icon(glove,'glove',757,352,1.45);
    const contact=at('손가락을 대면',.26),blocked=at('장갑은',.69);
    animate(t=>{
      bare.setAttribute('opacity',t>=contact&&t<blocked?1:0);
      glove.setAttribute('opacity',clamp((t-blocked)/.3));
    });
    move('손가락을 대면',.26,.68,u=>bare.setAttribute('transform',`translate(0 ${-48*(1-u)})`));
    reveal(label(p,217,228,145,'판'),'판 두 장',.39);
    reveal(label(p,short?87:174,355,short?236:166,'벽(유리)',blue,'#ecf7fc',31),'벽이 돼요',.46);
    reveal(label(p,194,456,145,'판'),'판 두 장',.39);
    const lit=group(p);
    rect(lit,709,452,96,60,'#1cb9b4',teal,10);
    text(lit,757,555,'이 자리!',40,teal);
    const active=at('그 자리를 알아채요',.59);
    animate(t=>lit.setAttribute('opacity',t>=active&&t<blocked ? .82+.18*Math.sin((t-active)*8) : 0));
    reveal(cross(p,911,isShort(p)?350:304,27),'장갑은',.69);
    reveal(label(p,isShort(p)?852:964,243,isShort(p)?452:338,'판 노릇을 못 해요',red,'#fcebed'),'장갑은',.69);
    const accessories=group(p,short?'translate(-76 -12)':'');
    stroke(accessories,'M757 628l40 -51',teal,16);
    dot(accessories,757,628,7,ink);
    icon(accessories,'glove',isShort(p)?813:853,643,.48);
    stroke(accessories,isShort(p)?'M804 585q9 -8 18 0':'M844 585q9 -8 18 0', '#eee3ff',5);
    text(accessories,isShort(p)?866:908,626,'터치펜 · 전도 실 장갑',32,teal,'start');
    stroke(accessories,isShort(p)?'M1313 604l11 13 24 -29':'M1259 604l11 13 24 -29',teal,7);
    reveal(accessories,'터치펜은',.87);
  },0,{draw:portraitTouch});

  SCENES.L10=scene('담는 양은 용량 × 전압',({p,reveal,move})=>{
    reveal(label(p,344,125,832,'Q = C × V  ·  담긴 전기의 양',purple,violet,44),'용량 곱하기 전압',.13);
    panel(p,178,225,1164,354,violet);
    tank(p,362,308,205,195,.56);
    const fill=rect(p,792,503,345,0,'#cfe6f7','none',4);
    stroke(p,'M786 308v195h357V308',purple,7);
    move('바닥이 넓은 탱크가',.59,1.3,u=>{fill.setAttribute('y',503-109*u);fill.setAttribute('height',109*u);});
    reveal(line(p,362,394,1143,394,blue,4,'12 12'),'물 높이',.39);
    reveal(text(p,462,551,'바닥 넓이 = 용량',35,purple),'바닥 넓이',.29);
    reveal(text(p,954,345,'물 높이 = 전압',36,blue),'물 높이',.39);
    reveal(text(p,954,551,'물의 양 = 전기의 양',35,teal),'물의 양이에요',.49);
    const plates=icon(p,'emptyPlates',1264,472,.46);
    reveal(plates,'판이 넓을수록',.68);
    move('판이 넓을수록',.68,.7,u=>plates.setAttribute('transform',`translate(1264 472) scale(${.46+.23*u} .46)`));
    reveal(label(p,185,612,574,'에너지 = ½ × C × V × V',purple,violet,38),'두 번 곱해요',.78);
    reveal(label(p,782,612,558,'전압 2배 → 양 2배, 에너지 4배',orange,amber,34),'네 배가',.92);
  },2);

  function portraitStatic({p,at,reveal,move}) {
    panel(p,26,121,366,181,violet);
    panel(p,410,121,384,181,mint);
    const person=icon(p,'person',115,274,1.14);
    const body=group(p);
    el('ellipse',{cx:115,cy:212,rx:43,ry:76,fill:'none',stroke:purple,
      'stroke-width':4,'stroke-dasharray':'9 9'},body);
    text(body,276,234,'몸 = 100pF',36,purple);
    const bodyCue=Math.max(0,at('백 피코패럿',.06)-.18);
    reveal(person,bodyCue);
    reveal(body,bodyCue);
    const bar=rect(p,439,271,46,0,purple);
    move('수천 볼트까지',.32,1.05,u=>{
      bar.setAttribute('y',271-121*u);
      bar.setAttribute('height',121*u);
    });
    reveal(text(p,641,187,'남자 약 4000V',35,purple),'남자는',.41);
    reveal(text(p,641,244,'여자 약 2500V',35,purple),'여자는',.49);
    const energy=group(p);
    rect(energy,26,333,434,134,violet,purple,17);
    text(energy,243,390,'에너지 = ½ × 0.0000000001',30,purple);
    text(energy,243,436,'× 4000 × 4000 = 0.0008J',31,purple);
    reveal(energy,'0.0008J이에요',.55);
    const compare=group(p);
    icon(compare,'powerBank',505,348,.92);
    dot(compare,533,417,4,purple);
    rect(compare,663,356,102,60,purple,'none',8);
    text(compare,635,464,'약 26만 J',35,purple);
    reveal(compare,'26만 J이니',.68);
    reveal(portraitLabel(p,26,516,700,'1500옴 × 100pF = 1천만분의 1.5초',
      orange,amber,34),'1천만분의 1.5초예요',.83);
    reveal(icon(p,'spark',744,606,.82),'따끔하기만',.91);
  }

  SCENES.L11=scene('정전기는 왜 수천 볼트인데 따끔하기만 할까요?',({p,at,reveal,move})=>{
    const short=isShort(p);
    const panelHeight=short?320:337;
    panel(p,132,120,595,panelHeight,violet);
    panel(p,750,120,638,panelHeight,mint);
    const bodyX=short?272:330;
    const person=icon(p,'person',bodyX,410,1.22);
    const body=group(p);
    el('ellipse',{cx:bodyX,cy:302,rx:107,ry:113,fill:'none',stroke:purple,'stroke-width':5,'stroke-dasharray':'12 12'},body);
    text(body,short?554:570,326,'몸 = 100pF',38,purple);
    if(short){
      const bodyCue=Math.max(0,at('백 피코패럿',.06)-.18);
      reveal(person,bodyCue);
      reveal(body,bodyCue);
    } else {
      reveal(body,'100pF',.18);
    }
    const bar=rect(p,840,392,76,0,purple);
    move('수천 볼트까지',.32,1.05,u=>{bar.setAttribute('y',392-207*u);bar.setAttribute('height',207*u);});
    reveal(text(p,1106,228,'약 4000V',52,purple),'남자는',.41);
    reveal(text(p,1106,307,'약 2500V',46,purple),'여자는',.49);
    const energy=group(p);
    rect(energy,short?98:132,short?455:472,short?755:655,short?174:116,violet,purple,17);
    if(short){
      text(energy,476,537,'에너지 = ½ × 0.0000000001',52,purple);
      text(energy,476,594,'× 4000 × 4000 = 0.0008J',52,purple);
    } else {
      text(energy,460,515,'에너지 = ½ × 0.0000000001 × 4000 × 4000',28,purple);
      text(energy,460,563,'= 0.0008J',38,purple);
    }
    reveal(energy,'0.0008J이에요',.55);
    const compare=group(p);
    const offset=short?62:0;
    icon(compare,'powerBank',814+offset,474);
    dot(compare,838+offset,542,4,purple);
    rect(compare,974+offset,476,98,76,purple,'none',8);
    text(compare,1242+offset,525,'약 26만 J',41,purple);
    reveal(compare,'26만 J이니',.68);
    reveal(label(p,132,short?650:609,1074,'1500옴 × 100pF = 1천만분의 1.5초',orange,amber,39),'1천만분의 1.5초예요',.83);
    reveal(icon(p,'spark',1304,641,1.14),'따끔하기만',.91);
  },0,{draw:portraitStatic,heading:['정전기는 왜 수천 볼트인데','따끔하기만 할까요?']});

  SCENES.L12=scene('채우고 비우는 시간은 저항 × 용량',({p,reveal,move})=>{
    panel(p,127,191,447,326);panel(p,598,191,794,326);
    const circuit=group(p,'translate(0 -25)');
    stroke(circuit,'M233 391V303H335 M454 303H487V398 M487 420V490H233V423',ink,7);
    icon(circuit,'battery',233,391,1.22);
    icon(circuit,'resistor',335,303);
    icon(circuit,'nonpolar',487,398);
    reveal(circuit,'처음엔 빨리',.1);
    const gx=714,gy=443,gw=570,gh=175;
    line(p,gx,gy,gx+gw,gy);line(p,gx,gy,gx,252);
    text(p,gx,236,'찬 정도',32,orange);
    text(p,1338,431,'시간',32,orange);
    const draw=group(p);
    move('처음엔 빨리',.1,2,u=>{draw.replaceChildren();curve(draw,gx,gy,gw,gh,{progress:u});});
    reveal(label(p,329,108,862,'시간 상수 = 저항 × 용량',orange,amber,43),'저항 곱하기 용량이',.25);
    const first=group(p),last=group(p);
    line(first,gx+114,gy,gx+114,gy-111,orange,3,'8 8');
    text(first,gx+178,gy-87,'약 63%',31,orange);
    text(first,gx+114,gy+45,'시간 상수',30);
    line(last,gx+gw,gy,gx+gw,gy-174,orange,3,'8 8');
    text(last,gx+gw-64,gy-185,'거의 다',31,orange);
    text(last,gx+gw-32,gy+47,'× 5',31);
    reveal(first,'약 63%가',.40);reveal(last,'다섯 배가',.54);
    reveal(curve(p,gx,gy,gw,gh,{down:true,color:'#818b91'}),'비울 때도',.66);
    const table=group(p);
    const tableX=250, tableY=538, columnWidth=340, rowHeight=62;
    const tableRight=tableX+3*columnWidth, tableBottom=tableY+3*rowHeight;
    rect(table,tableX,tableY,3*columnWidth,3*rowHeight,amber,border,11);
    for (let index=1;index<3;index++) {
      const x=tableX+index*columnWidth, y=tableY+index*rowHeight;
      line(table,x,tableY,x,tableBottom,border,3);
      line(table,tableX,y,tableRight,y,border,3);
    }
    const row1=group(table),row2=group(table);
    [
      [table,['저항','용량','시간 상수'],orange],
      [row1,['10kΩ','100µF','1초'],ink],
      [row2,['20kΩ','100µF','2초'],ink]
    ].forEach(([row,values,color],r)=>{
      values.forEach((value,c)=>{
        text(row,tableX+(c+.5)*columnWidth,tableY+(r+.5)*rowHeight+12,value,32,color);
      });
    });
    reveal(table,'예를 들어',.78);
    reveal(row1,'예를 들어',.78);
    reveal(row2,'이십 킬로옴',.89);
  },3);

  function portraitCharger({p,reveal,move,animate,at}) {
    panel(p,26,116,768,489);
    rect(p,62,264,60,106,'#cfd5da',ink,12);
    line(p,81,295,81,328,ink,5);
    line(p,102,295,102,328,ink,5);
    line(p,217,317,262,317,ink,5);
    const plug=group(p);
    rect(plug,121,290,70,54,'#49555a',ink,11);
    line(plug,189,317,214,317,ink,5);
    move('플러그를 뽑으면',.43,.72,u=>plug.setAttribute('transform','translate('+(22*u)+' 0)'));
    const charging=group(p);
    rect(charging,243,154,374,277,'#f8fbf9',teal,22).setAttribute('stroke-dasharray','11 9');
    portraitLabel(charging,280,180,300,'교류 → 직류',teal,mint,37);
    icon(charging,'ecap',360,253,.86);
    reveal(charging,'교류를 직류로',.13);
    const power=rect(p,559,394,39,0,purple);
    const charge=at('늘 전기가 담겨',.31),fade=at('낮아져서',.66),off=at('꺼져요',.81);
    const lamp=dot(p,708,320,46,'#e6bf33');
    const moving=dot(p,606,366,9,orange),flow=at('내보내요',.56);
    animate(t=>{
      const level=t<charge?0:t<fade?1:clamp(1-(t-fade)/Math.max(.25,off-fade));
      power.setAttribute('height',118*level);
      power.setAttribute('y',394-118*level);
      lamp.setAttribute('opacity',.17+.83*(t<fade?1:level));
      moving.setAttribute('opacity',t>=flow&&t<off?level:0);
      moving.setAttribute('cx',606+69*((Math.max(0,t-flow)*1.55)%1));
    });
    reveal(portraitLabel(p,115,500,590,'시간 = 저항 × 용량',orange,amber,38),'저항 곱하기 용량이',.87);
  }

  SCENES.L13=scene('플러그를 뽑아도 불빛이 남는 이유',({p,reveal,move,animate,at})=>{
    panel(p,159,134,1202,447);
    const wall=rect(p,226,304,93,135,'#cfd5da',ink,12);
    line(p,253,350,253,382);line(p,282,350,282,382);
    line(p,401,371,446,371);
    const plug=group(p),charging=group(p);
    rect(plug,318,333,83,76,'#49555a',ink,13);
    move('플러그를 뽑으면',.43,.72,u=>plug.setAttribute('transform',`translate(${40*u} 0)`));
    rect(charging,446,179,665,357,'#f8fbf9',teal,22).setAttribute('stroke-dasharray','12 10');
    label(charging,484,233,309,'교류 → 직류',teal);
    icon(charging,'ecap',879,225,1.43);
    reveal(charging,'교류를 직류로',.13);
    const power=rect(p,1001,476,43,0,purple),charge=at('늘 전기가 담겨',.31),fade=at('낮아져서',.66),off=at('꺼져요',.81);
    const lamp=dot(p,1194,359,58,'#e6bf33');
    const moving=dot(p,940,398,12,orange),flow=at('내보내요',.56);
    animate(t=>{
      const level=t<charge?0:t<fade?1:clamp(1-(t-fade)/Math.max(.25,off-fade));
      power.setAttribute('height',176*level);
      power.setAttribute('y',476-176*level);
      lamp.setAttribute('opacity',.17+.83*(t<fade?1:level));
      moving.setAttribute('opacity',t>=flow&&t<off?level:0);
      moving.setAttribute('cx',940+230*((Math.max(0,t-flow)*1.55)%1));
    });
    reveal(label(p,403,620,714,'시간 = 저항 × 용량',orange,amber,48),'저항 곱하기 용량이',.87);
  },0,{draw:portraitCharger});

  SCENES.L14=scene('어디에 쓰일까요?',({p,reveal})=>{
    const items=[['전원 옆에','흔들림 메우기'],['울퉁불퉁한','고르게 펴기'],['카메라 플래시는','모았다가 한꺼번에']];
    items.forEach(([cue,title],i)=>{
      const x=52+i*478;
      panel(p,x,143,456,436,'#f4f8f5');
      const g=storyCard(p,x,143,456,436,title,i+1);
      if(i<2){
        stroke(g,`M${x+53} 371q26 -57 54 0t54 0t54 0`,i?purple:teal,7);
        if(i===0)icon(g,'nonpolar',x+239,371,.88);
        else tank(g,x+237,319,87,101,.70);
        line(g,x+327,371,x+409,371,teal,7);
      }
      if(i===2){
        text(g,x+106,328,'1.5V',41,teal);
        text(g,x+111,418,'300V 넘게',35,orange);
        icon(g,'ecap',x+269,271,1.04);
        reveal(icon(g,'flash',x+391,362,.90),'플래시로 내보내요',.76);
      }
      reveal(g,cue,.12+i*.27);
    });
    reveal(label(p,195,614,1130,'전원을 꺼도 전기가 남을 수 있어요 · 함부로 열지 마세요',red,'#fcebed',39),'함부로 열지 마세요',.90);
  });

  SCENES.L15=scene('아두이노로 충전기 불빛 만들기',({p,reveal,animate,at})=>{
    panel(p,66,136,971,443);panel(p,1063,136,390,443);
    const board = icon(p,'board',113,277,.74);
    for (const marking of board.querySelectorAll('text')) {
      marking.setAttribute('font-size', 38);
    }
    const feed=group(p),ground=group(p);
    const supply=stroke(feed,'M172 306V205H608 M728 205H852V332',ink,8);
    icon(feed,'resistor',608,205);
    text(feed,667,174,'220옴',34,teal);
    reveal(feed,'5V에서 220옴',.13);
    stroke(ground,'M852 405V526H419V243H254V306',ink,8);
    reveal(ground,'GND 순서로',.28);
    const light=dot(p,852,367,49,'#f79aa3');
    const diode=group(p);
    line(diode,852,332,852,344);line(diode,852,382,852,405);
    el('path',{d:'M825 344H879L852 378Z',fill:red},diode);
    line(diode,823,382,881,382,red,7);
    text(diode,963,381,'LED',37,red);
    reveal(diode,'LED 긴 다리',.19);
    const charge=group(p);
    stroke(charge,'M517 205V360 M517 382V526',ink,7);
    icon(charge,'polar',517,360,1);
    icon(charge,'ecap',635,295,.73);
    text(charge,645,463,'1000µF 16V',33,blue);
    reveal(dot(charge,517,205,11,orange),'긴 다리는',.50);
    reveal(charge,'1000µF',.45);
    const gap=group(p);
    text(gap,343,178,'끊긴 자리',30,red);
    stroke(gap,'M335 194l22 22 M335 216l22 -22',red,4);
    const unplug=at('5V 선을 뽑으면',.61);
    animate(t=>supply.setAttribute('d',t<unplug?'M172 306V205H608 M728 205H852V332':'M172 306V205H309 M383 205H608 M728 205H852V332'));
    reveal(gap,'5V 선을 뽑으면',.61);
    const start=at('LED 강의와 같은',.31),fade=at('서서히 어두워져요',.66);
    const flowing=dot(p,517,205,11,orange);
    animate(t=>{
      const level=t<start?.25:t<fade?1:clamp(1-(t-fade)/4);
      light.setAttribute('opacity',.18+.82*level);
      flowing.setAttribute('opacity',t>=fade?level:0);
      flowing.setAttribute('cx',517+335*((Math.max(0,t-fade)*level)%1));
    });
    const bare=group(p);
    text(bare,1259,260,'캐패시터 없으면',38);
    dot(bare,1259,380,49,'#a5adb2');
    text(bare,1259,513,'바로 꺼짐',45,'#657078');
    reveal(bare,'캐패시터를 빼면',.80);
    reveal(label(p,246,613,1041,'다리 방향 · 적힌 전압 지키기',red,'#fcebed',45),'전해 캐패시터는',.89);
  });

  SCENES.L16=scene('세 가지 개념 정리',({p,reveal})=>{
    const rows=[['개념 일','두 판 사이를 띄워 담아요','phoneOn'],['개념 이','Q = C × V','knob'],['개념 삼','시간 = 저항 × 용량','chargerOn']];
    rows.forEach(([cue,title,key],i)=>{
      const y=127+i*142,g=group(p);
      panel(g,152,y,1216,119,'#f4f8f5');
      label(g,173,y+27,181,`개념 ${i+1}`,concepts[i],'#fff',35);
      text(g,740,y+77,title,49,concepts[i]);
      icon(g,key,1199,y+60,key==='knob'?.25:.35);
      if (key === 'phoneOn') icon(g,'finger',1220,y+107,.36);
      reveal(g,cue,.1+i*.24);
    });
    const blog=group(p);
    label(blog,174,581,386,'라이덴 병');
    label(blog,580,581,360,'설명란 블로그 글',teal,'#fff');
    label(blog,961,581,386,'셀프 퀴즈');
    reveal(blog,'라이덴 병 이야기',.83);
  });
  SCENES.S1A=shortCard('장갑을 끼면 왜 터치가 안 될까요?',({p,reveal,at,animate})=>{
    icon(p,'phoneOff',677,381,1.4);
    const lit=icon(p,'phoneOn',677,381,1.4);
    const glove=icon(p,'glove',677,412,1.32);
    const bare=icon(p,'finger',677,412,1.32);
    const fail=cross(p,942,384,37);
    const change=at('장갑을 벗으면',.45),press=at('휴대폰을 누르면',.1);
    animate(t=>{
      const touched=clamp((t-press)/.3), uncovered=clamp((t-change)/.3);
      fail.setAttribute('opacity',touched*(1-uncovered));
      glove.setAttribute('opacity',touched*(1-uncovered));
      lit.setAttribute('opacity',uncovered);
      bare.setAttribute('opacity',uncovered);
    });
    reveal(text(p,1035,550,'?',99,teal),'뭘 알아채는',.78);
  });
  SCENES.S2A=shortCard('뽑았는데도 불빛이 남아요',({p,reveal,move})=>{
    rect(p,424,291,138,211,'#cfd5da',ink,20);
    line(p,473,361,473,404);line(p,521,361,521,404);
    const plug=group(p);
    const holder=group(plug,'translate(776 394)');
    icon(holder,'chargerOn',0,0,1.7);
    move('벽에서 뽑았는데',.12,.6,u=>plug.setAttribute('transform',`translate(${88*u} 0)`));
    reveal(text(p,1076,504,'?',103,teal),'어디서 전기를',.79);
  });
  SCENES.S3A=shortCard('문고리 정전기는 수천 볼트?',({p,reveal,move})=>{
    icon(p,'knob',913,381,.9);
    const hand=group(p,'translate(798 391) rotate(-90)');
    icon(hand,'finger',0,0,1.13);
    const spark=icon(p,'spark',817,390,1.5);
    move('손끝이 따끔해요',.22,.75,(u,dt)=>spark.setAttribute('opacity',dt<0?0:1-u));
    reveal(text(p,455,455,'수천 V',91,purple),'수천 볼트',.41);
    reveal(text(p,760,677,'?',92,teal),'왜 따끔하기만',.71);
  });
  SCENES.S1E=shortCard('전기는 얼마나 담길까요?',({p,reveal})=>{
    tank(p,399,227,365,318,.57);
    reveal(label(p,814,365,368,'Q = C × V',purple,violet,48),'얼마나 담길까요',.26);
    reveal(text(p,990,545,'?',86,teal),'얼마나 담길까요',.26);
  });
  SCENES.S2E=shortCard('아두이노로 직접 만들어 볼까요?',({p,reveal})=>{
    const board=icon(p,'board',328,215,1.06);
    if(isShort(p)){
      const [power,ground,name]=board.querySelectorAll('text');
      for(const pin of [power,ground]){
        pin.setAttribute('font-size','46');
        pin.setAttribute('y','133');
      }
      const plate=name.previousElementSibling;
      Object.entries({x:18,y:152,width:344,height:120}).forEach(([key,value])=>plate.setAttribute(key,value));
      name.setAttribute('font-size','50');
      name.setAttribute('y','228');
    }
    icon(p,'ecap',856,258,1.34);
    dot(p,1051,382,46,'#e6bf33');
    line(p,1037,423,1037,473);line(p,1066,423,1066,490);
    reveal(text(p,760,666,'?',92,teal),'직접 만들어',.46);
  });
  SCENES.S3E=shortCard('화면은 손가락을 어떻게 알아챌까요?',({p,reveal})=>{
    icon(p,'phoneOn',690,405,1.48);
    icon(p,'finger',704,413,1.42);
    reveal(text(p,1025,469,'?',100,teal),'어떻게 알아챌까요',.51);
  });
  function splitNextCard(firstLine,rewrittenTitle=null){
    return {init(){
      const card=document.getElementById('ctanext');
      const title=card?.lastChild;
      if(title?.nodeType!==Node.TEXT_NODE)return;
      if(rewrittenTitle && title.data===rewrittenTitle.from) title.data=rewrittenTitle.to;
      if(!title.data.startsWith(firstLine+' '))return;
      const secondLine=title.splitText(firstLine.length+1);
      title.data=firstLine;
      card.insertBefore(document.createElement('br'),secondLine);
    },frame(){}};
  }
  SCENES.S1C=SCENES.S1D=splitNextCard('충전기를 뽑아도');
  SCENES.S2C=SCENES.S2D=splitNextCard('문고리 정전기는 수천 볼트,',{
    from:'문고리 정전기는 수천 볼트인데 왜 안 다칠까?',
    to:'문고리 정전기는 수천 볼트, 왜 안 다칠까?'
  });
  for(const id of ['S3C','S3D']){
    SCENES[id]={init(){},frame(){}};
  }
})();
