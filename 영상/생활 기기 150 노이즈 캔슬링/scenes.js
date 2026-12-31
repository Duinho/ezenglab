// 노이즈 캔슬링 장면표 L01–L15. 블로그 도해의 색과 이어폰 단면을 따른다.
const SCENES = {L02: INTRO, L15: {
  init(ctx) {
    OUTRO.init.call(this,ctx);
    this.prev[0].textContent='◀ 전자레인지';
    this.next[0].textContent='생활 기기 재생목록 ▶';
  },
  frame: OUTRO.frame,
}};
(() => {
const ink='#243631', muted='#505e59', rule='#d4e2db', pale='#eef6f1';
const teal='#00798c', purple='#7b4fb5', orange='#a54d12', red='#bd3849', blue='#3a6db5', green='#08784f';
const accent=[teal,purple,orange];
const group=p=>el('g',{},p);
const rect=(p,x,y,width,height,fill='#fff',stroke=rule,rx=13)=>
  el('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':3},p);
const line=(p,x1,y1,x2,y2,stroke=rule,width=3,dash='')=>
  el('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash,'stroke-linecap':'round'},p);
const dot=(p,cx,cy,r,fill)=>el('circle',{cx,cy,r,fill},p);
const text=(p,x,y,value,size=31,fill=ink,anchor='middle')=>
  el('text',{x,y,text:value,fill,'font-size':size,'font-weight':800,'text-anchor':anchor,'dominant-baseline':'central'},p);
function card(p,x,y,w,h,value,color=ink,bg=pale,size=32) {
  const g=group(p);
  rect(g,x,y,w,h,bg);
  text(g,x+w/2,y+h/2,value,size,color);
  return g;
}
function poly(p,points,color,width,dash='') {
  return el('polyline',{points:points.map(point=>point.join(',')).join(' '),fill:'none',stroke:color,
    'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':dash},p);
}
function arrow(p,x1,y1,x2,y2,color=muted) {
  const g=group(p);
  line(g,x1,y1,x2,y2,color,5);
  const angle=Math.atan2(y2-y1,x2-x1),size=15;
  poly(g,[[x2-size*Math.cos(angle-.55),y2-size*Math.sin(angle-.55)],[x2,y2],
    [x2-size*Math.cos(angle+.55),y2-size*Math.sin(angle+.55)]],color,5);
  return g;
}
const normalized=value=>String(value).toLowerCase().replace(/[^0-9a-z가-힣]/g,'');
function cue(ctx,phrase,fallback) {
  const words=ctx.words.map(w=>({value:normalized(w.text),start:w.start}));
  const offset=words.map(w=>w.value).join('').indexOf(normalized(phrase));
  if(offset<0)return ctx.dur*fallback;
  let count=0;
  for(const word of words) {
    count+=word.value.length;
    if(count>offset)return Math.max(0,word.start-.05);
  }
  return ctx.dur*fallback;
}
function scene(title,draw,principle) {
  return {
    init(ctx) {
      const p=el('svg',{class:'abs',width:1512,height:750,viewBox:'0 0 1512 750',
        style:{left:'204px',top:'80px'}},ctx.stage);
      rect(p,28,25,1456,70,pale,'none',17);
      text(p,756,61,title,43);
      if(principle)card(p,48,36,142,49,'원리 '+principle,accent[principle-1],'#fff',30);
      this.actions=[];
      const motion=(phrase,at,apply,duration=.45)=>{
        const start=cue(ctx,phrase,at);
        this.actions.push(t=>apply(E.ease(E.prog(t,start,duration)),Math.max(0,t-start)));
      };
      const show=(node,phrase,at)=>{
        node.setAttribute('opacity',0);
        motion(phrase,at,u=>node.setAttribute('opacity',u));
      };
      draw(p,show,motion);
    },
    frame(ctx,t) { for(const action of this.actions)action(t); },
  };
}
function wave(p,x,y,w,a,cycles,color,phase=0) {
  const n=240;
  const points=(amp,shift)=>Array.from({length:n+1},(_,i)=>
    [x+w*i/n,y-amp*Math.sin(2*Math.PI*cycles*i/n+shift)].map(v=>v.toFixed(2)).join(',')).join(' ');
  const path=el('polyline',{points:points(a,phase),fill:'none',stroke:color,
    'stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'},p);
  return (amp,shift=phase)=>path.setAttribute('points',points(amp,shift));
}
function ear(p,x,y,s=1,cut=false) {
  const g=el('g',{transform:'translate('+x+' '+y+') scale('+s+')'},p);
  el('ellipse',{cx:0,cy:0,rx:70,ry:56,fill:'#fff',stroke:ink,'stroke-width':4},g);
  rect(g,-16,39,32,111,'#fff',ink,14);
  el('ellipse',{cx:66,cy:0,rx:22,ry:30,fill:'#dfe3e6',stroke:ink,'stroke-width':4},g);
  if(cut) {
    dot(g,-48,-14,9,teal);
    dot(g,46,-20,9,teal);
    rect(g,-22,-16,40,30,ink,'none',4);
    el('path',{d:'M27 4L43-8V30L27 18Z',fill:orange},g);
  }
  return g;
}
function plane(p,x,y,s) {
  const g=el('g',{transform:'translate('+x+' '+y+') scale('+s+')'},p);
  el('path',{d:'M-128-12L-146-62H-122L-84-20Z M34 6L-46 62H-20L74 8Z',fill:'#7d8790'},g);
  el('path',{d:'M-134-10Q-126-22-96-22H78Q118-20 136 2Q124 20 78 20H-60Q-112 12-134-10Z',fill:'#9aa3ab'},g);
  el('path',{d:'M94-17Q110-13 119-4H96Z M34 6L-46 62H-20L74 8Z',fill:'#626d77'},g);
  for(let i=0;i<7;i++)rect(g,-58+19*i,-11,10,10,'#fff','none',3);
  return g;
}
function sum(p,x,y,w,a=27) {
  wave(p,x,y,w,a,2,red);
  wave(p,x,y+78,w,a,2,blue,Math.PI);
  line(p,x,y+154,x+w,y+154,green,6);
}
SCENES.L01=scene('어떤 소리는 왜 더 잘 줄어들까요?',(p,show,motion)=>{
  rect(p,64,140,900,249,'#fff');
  rect(p,64,420,900,249,'#fff');
  text(p,514,186,'엔진·바퀴 웅웅 소리',39);
  text(p,514,466,'옆 사람 말소리',39);
  const low=wave(p,124,267,340,45,2,red), high=wave(p,124,548,340,31,9,red);
  arrow(p,494,267,571,267); arrow(p,494,548,571,548);
  const a=group(p); line(a,602,267,898,267,green,6); text(a,750,332,'많이 줄어요',34,green);
  const b=group(p); wave(b,602,548,296,23,9,red); text(b,750,610,'덜 줄어요',34,red);
  const icon=ear(p,1220,276,1.23);
  show(card(p,1135,476,170,58,'켜기',orange,'#fff4df'),'켜요',.24);
  show(a,'거의 사라져요',.33); show(b,'여전히 들려요',.53);
  motion('거의 사라져요',.33,u=>low(45-15*u)); motion('여전히 들려요',.53,u=>high(31-5*u));
  show(text(p,1350,286,'?',88,purple),'왜 어떤 소리만',.69);
  motion('노이즈 캔슬링을',.78,u=>icon.setAttribute('transform','translate(1220 276) scale('+(1.23-.15*u)+')'));
  show(text(p,1220,615,'노이즈 캔슬링',41),'노이즈 캔슬링을',.78);
});
SCENES.L03=scene('소리로 소음을 줄여요',(p,show)=>{
  show(card(p,380,137,752,90,'소리 + 반대 소리 = 0',ink,pale,45),'한 줄로',.04);
  const a=group(p),b=group(p),c=group(p);
  wave(a,94,367,348,61,2,red); text(a,268,479,'소음',38,red);
  text(b,505,367,'+',53); wave(b,584,367,348,61,2,blue,Math.PI); text(b,758,479,'반대 소리',38,blue);
  text(c,993,367,'=',53); line(c,1070,367,1418,367,green,8); text(c,1244,479,'0',38,green);
  show(a,'마이크로 듣고',.29);show(b,'거꾸로 된 소리를',.44);show(c,'서로 지워져요',.58);
  show(card(p,204,570,530,97,'귀마개: 막아요',muted,'#f2f4f4',40),'막는 게 아니라',.7);
  show(card(p,778,570,530,97,'노이즈 캔슬링: 더해요',purple,'#f4edf9',40),'하나 더 더해서',.83);
});
SCENES.L04=scene('이어폰으로 켰다 꺼 보기',(p,show,motion)=>{
  ear(p,756,282,1.2);
  const button=(x,label,color)=>{const g=group(p);const bg=rect(g,x,490,140,64,'#fff',color);text(g,x+70,522,label,34,color);return bg;};
  const on=button(599,'켜기',orange),off=button(773,'끄기',muted);
  rect(p,225,192,110,124,'#edf1f2',ink,14);line(p,225,239,335,239,ink,4);line(p,248,257,248,276,ink,4);
  rect(p,1180,203,112,78,'#fff',ink,18);
  el('path',{d:'M1202 278v22l24-22',fill:'#fff',stroke:ink,'stroke-width':3},p);
  text(p,1236,242,'…',38);
  const low=wave(p,101,405,360,49,2,red),high=wave(p,1051,405,360,34,8,red);
  text(p,281,499,'냉장고의 낮은 소리',36);text(p,1231,499,'말소리',36);
  motion('켰다 꺼 봐요',.26,(u,t)=>{
    const active=t>0&&Math.floor(t/1.1)%2===0;
    on.setAttribute('fill',active?'#ffe0a2':'#fff');
    off.setAttribute('fill',active?'#fff':'#e0e5e6');
    low(active?10:49);
  });
  motion('말하는 소리로',.51,(u,t)=>high(t>0&&Math.floor(t/1.1)%2===0?24:34));
  show(text(p,756,650,'낮은 웅웅 소리가 훨씬 크게 달라져요',42,orange),'훨씬 크게',.76);
});
SCENES.L05=scene('노이즈 캔슬링의 세 가지 원리',(p,show)=>{
  const cells=[
    ['소리는 공기의 출렁임','출렁이는 빠르기가','높낮이(주파수)','높낮이','원리 일'],
    ['반대 모양을 더하면 0','같은 크기, 거꾸로 된 소리','1936년 뤼크 특허','1936년','원리 이'],
    ['듣고 계산해 내기','마이크 → 계산 → 스피커','1950년대 헬기·비행기','1950년대','원리 삼'],
  ];
  cells.forEach(([title,desc,date,when,principleCue],i)=>{
    const x=54+475*i,c=x+227;
    rect(p,x,145,454,533,'#fff',rule,22);
    const g=group(p);
    rect(g,x,145,454,533,'#fff',accent[i],22);
    card(g,c-70,166,140,55,'원리 '+(i+1),accent[i],pale,32);
    text(g,c,250,title,35);
    if(i===0){
      wave(g,x+56,340,342,23,2,red);text(g,c,396,'낮은 소리',32);
      wave(g,x+56,462,342,23,7,red);text(g,c,513,'높은 소리',32);
    } else if(i===1){
      sum(g,x+45,337,310,22);text(g,x+393,375,'+',38);text(g,x+393,454,'=',38);
    } else {
      ear(g,c-12,365,1.3,true).setAttribute('data-owner','F106');
    }
    text(g,c,i===2?592:584,desc,31);show(text(g,c,631,date,31,accent[i]),when,.18+i*.35);
    show(g,principleCue,.13+i*.26);
  });
});
SCENES.L06=scene('세 원리로 소음이 지워지는 네 컷',(p,show)=>{
  const rows=[
    ['바깥 마이크가 들어요','소음을 전기 신호로 바꿔요',1,'첫째'],
    ['반대 모양을 계산해요','같은 크기, 거꾸로 된 모양',3,'둘째'],
    ['스피커로 함께 내요','스피커가 둘을 함께 내보내요',3,'셋째'],
    ['귓속에서 지워져요','안쪽 마이크가 남은 소리를 확인해요',2,'넷째'],
  ];
  rows.forEach(([title,desc,n,when],i)=>{
    const x=54+716*(i%2),y=119+299*Math.floor(i/2);
    rect(p,x,y,688,275,'#fff');
    const g=group(p);
    rect(g,x,y,688,275,'#fff',accent[n-1],19);
    card(g,x+22,y+16,53,49,String(i+1),'#fff',accent[n-1],31);
    text(g,x+93,y+43,title,34,ink,'start');
    card(g,x+523,y+15,141,51,'원리 '+n,accent[n-1],pale,30);
    if(i===0){
      wave(g,x+83,y+150,280,30,2,red);arrow(g,x+381,y+150,x+449,y+150);
      ear(g,x+525,y+144,.65,true);
    } else if(i===1){
      card(g,x+48,y+119,132,60,'칩','#fff',ink,33);
      wave(g,x+231,y+114,376,19,2,red);wave(g,x+231,y+188,376,19,2,blue,Math.PI);
    } else if(i===2){
      ear(g,x+149,y+120,.69,true);text(g,x+423,y+132,'♪ 음악',34,muted);
      text(g,x+423,y+181,'+ 반대 소리',34,blue);
    } else {
      wave(g,x+58,y+113,300,15,2,red);wave(g,x+58,y+157,300,15,2,blue,Math.PI);
      line(g,x+58,y+199,x+358,y+199,green,6);text(g,x+397,y+145,'+',35);text(g,x+397,y+190,'=',35);
      text(g,x+532,y+166,'♪ 음악만 남아요',31,green);
    }
    const caption=text(g,x+344,y+246,desc,31);
    if(i===3)show(caption,'안쪽 마이크는',.9);
    show(g,when,.11+i*.2);
  });
});
SCENES.L07=scene('높은 소리일수록 파장이 짧아요',(p,show)=>{
  show(card(p,318,125,876,68,'파장 = 343m ÷ 1초에 출렁이는 횟수',ink,pale,38),'343m를',.24);
  const air=group(p);
  for(let i=0;i<54;i++)dot(air,438+i*12,224+9*Math.sin(i*.69),4+1.5*Math.sin(i*.25)**2,teal);
  show(air,'높아졌다 낮아졌다',.09);
  [['100Hz · 파장 약 3.4m · 엔진·바퀴의 낮은 웅웅',1,820,'엔진 같은 낮은 백 헤르츠'],
   ['1,000Hz · 파장 약 34cm · 말소리 높이쯤',10,82,'1,000Hz는']].forEach(([label,cycles,len,when],i)=>{
    const y=253+227*i,g=group(p);
    rect(g,88,y,1336,211,'#fff');
    text(g,756,y+35,label,34);
    wave(g,346,y+91,820,24,cycles,red);
    line(g,346,y+143,346+len,y+143,teal,5);
    for(const x of [346,346+len])line(g,x,y+134,x,y+152,teal,5);
    text(g,i===0?756:603,y+183,'한 번 출렁이는 길이',30,teal);
    show(g,when,.42+i*.27);
  });
  text(p,756,724,'길이 비율은 줄여 그렸어요',31,muted);
},1);
SCENES.L08=scene('소리 + 반대 소리 = 0',(p,show,motion)=>{
  rect(p,54,136,687,549,'#fff',purple,22);
  const left=group(p),right=group(p);
  rect(right,771,136,687,549,'#fff',orange,22);
  text(p,397,185,'반대 모양을 제때 더하면',36,purple);text(right,1114,185,'반 박자 늦게 더하면',36,orange);
  wave(left,104,263,484,37,2,red);wave(left,104,358,484,37,2,blue,Math.PI);
  text(left,662,263,'소음',31,red);text(left,662,358,'반대',31,blue);
  show(left,'그대로 더해져요',.16);
  const mark=group(p),x=164.5;
  line(mark,x,218,x,405,muted,3,'7 7');dot(mark,x,226,8,red);dot(mark,x,395,8,blue);
  text(mark,120,220,'+3',31,red);text(mark,217,409,'−3',31,blue);
  show(mark,'서로 깎여요',.28);
  const total=group(p);
  line(total,104,452,588,452,green,7);text(total,662,452,'합',31,green);
  const table=[['순간','소음','반대','합'],['1','+3','−3','0'],['2','+1','−1','0'],['3','−2','+2','0']];
  table.forEach((row,i)=>{
    rect(total,142,484+i*44,510,43,i===0?pale:'#fff');
    row.forEach((value,j)=>text(total,207+j*126,506+i*44,value,29,[ink,red,blue,green][j]));
  });
  show(total,'0이 돼요',.43);
  wave(right,837,263,555,37,2,red);
  const late=wave(right,837,358,555,37,2,blue,Math.PI);
  show(right,'반 박자 늦게',.62);
  motion('반 박자 늦게',.62,u=>late(37,Math.PI*(1-u)),1.3);
  const amplified=group(right);
  wave(amplified,837,493,555,74,2,red);
  text(amplified,1114,628,'같은 모양끼리 겹쳐 오히려 커져요',35,orange);
  show(amplified,'오히려 커져요',.83);
},2);
SCENES.L09=scene('듣고, 계산하고, 내보내요',(p,show)=>{
  rect(p,50,130,914,516,'#fff',orange,20);rect(p,987,130,473,516,'#fff',rule,20);
  const parts=group(p);
  wave(parts,85,331,221,34,3,red);arrow(parts,313,331,356,331,red);
  el('ellipse',{cx:797,cy:339,rx:100,ry:126,fill:'#f1c9a5',stroke:'#c99a74','stroke-width':4},parts);
  el('ellipse',{cx:700,cy:343,rx:19,ry:32,fill:'#e7b48c',stroke:'#c99a74','stroke-width':4},parts);
  ear(parts,526,338,1.86,true);
  show(parts,'마이크가 들어 있어요',.11);
  const outer=group(p),inner=group(p);
  line(outer,437,312,397,249,teal,4);text(outer,368,223,'바깥 마이크',32,teal);
  line(inner,612,301,566,230,teal,4);text(inner,566,200,'안쪽 마이크',32,teal);
  show(outer,'바깥쪽 마이크로',.24);show(inner,'안쪽 마이크로',.39);
  const other=group(parts);
  line(other,509,348,411,514,ink,3);text(other,351,553,'칩: 반대 소리 계산',32);
  line(other,597,374,674,514,orange,3);text(other,708,553,'스피커',32,orange);
  [['피드포워드','바깥 마이크로 미리','바깥쪽 마이크로'],
   ['피드백','안쪽 마이크로 확인','안쪽 마이크로'],
   ['하이브리드','둘 다','하이브리드예요']].forEach(([a,b,when],i)=>{
    const g=group(p),y=177+149*i;
    card(g,1025,y,398,56,a,teal,pale,35);text(g,1224,y+95,b,33);
    show(g,when,.24+i*.16);
  });
  show(card(p,431,660,650,64,'한 예: 1초에 200번 조절',orange,'#fff4df',34),'1초에 200번',.88);
},3);
SCENES.L10=scene('말소리는 왜 덜 지워질까요?',(p,show)=>{
  show(text(p,756,137,'머리 너비 약 21.5cm와 소리의 파장',38),'21.5cm예요',.12);
  const cases=[
    ['100Hz','파장이 머리보다 훨씬 길어요',green,.45,'낮은 소리는'],
    ['800Hz','파장이 머리 너비의 약 두 배',orange,1,'800Hz'],
    ['3,000Hz','파장이 짧아 자리마다 모양이 달라요',red,3.5,'높은 소리는 파장이 짧아서'],
  ];
  cases.forEach(([name,note,color,cycles,when],i)=>{
    const y=177+i*151;
    const height=i===2?171:131;
    rect(p,68,y,1376,height,'#fff');
    const g=group(p);
    rect(g,68,y,1376,height,'#fff');
    text(g,111,y+65,name,38,color,'start');
    rect(g,454,y+28,385,77,'#f5d9bf','#d6a885',39);
    wave(g,409,y+67,480,34,cycles,color);
    text(g,923,y+65,note,32,ink,'start');
    show(g,when,.22+i*.16);
  });
  const cancel=group(p),grow=group(p);
  wave(cancel,454,582,170,11,1,blue,Math.PI);line(cancel,454,612,624,612,green,6);
  wave(grow,667,582,172,11,1,blue);wave(grow,667,614,172,13,1,red);
  show(cancel,'한쪽에서 지워지면',.68);show(grow,'커질 수 있어요',.75);
  show(card(p,82,669,1348,57,'1,000Hz가 넘는 높은 소리는 자리마다 지워졌다 커졌다 해서 맞추기 어려워요',orange,'#fff4df',34),'막는 방식이',.88);
});
SCENES.L11=scene('이어폰을 들여다보면',(p,show)=>{
  ear(p,731,285,1.15,true);
  const labels=[
    [93,143,396,'알아채기: 바깥·안쪽 마이크',teal,'알아채고',.15,676,269],
    [155,354,380,'판단하기: 칩',ink,'판단해 만들고',.30,716,293],
    [1026,178,394,'움직이기: 스피커',orange,'스피커가',.45,770,303],
  ];
  labels.forEach(([x,y,w,label,color,when,at,dx,dy],i)=>{
    const g=group(p);
    const fromX=i<2?x+w:x;
    const fromY=y+32;
    line(g,fromX,fromY,dx,dy,color,4);card(g,x,y,w,64,label,color,'#fff',33);
    if(i===0)poly(g,[[x+w,y+19],[596,208],[785,208],[784,262]],teal,3);
    show(g,when,at);
  });
  const analog=group(p),digital=group(p);
  rect(analog,80,484,420,191,'#fff');text(analog,290,527,'아날로그 회로',34);
  wave(analog,132,605,316,24,2,red);
  rect(digital,518,484,485,191,'#fff');text(digital,761,527,'디지털: 소리를 재서 숫자로',33);
  wave(digital,580,605,362,24,2,blue);
  for(let i=0;i<=10;i++)show(dot(digital,580+i*36.2,605-24*Math.sin(i*2*Math.PI/5),7,teal),'일정한 간격으로',.63+i*.015);
  show(analog,'아날로그 회로로',.46);show(digital,'디지털로',.56);
  const g=group(p);
  card(g,1023,509,405,57,'주변음 듣기',muted,pale,34);
  text(g,1225,601,'바깥 소리를 들여보내요',32,muted);
  arrow(g,1173,366,858,333,muted);
  show(g,'주변음 듣기',.87);
});
SCENES.L12=scene('끝으로 이야기 하나',(p,show,motion)=>{
  const icon=plane(p,730,384,2.1);
  show(icon,'비행기 안에서',.31);
  motion('비행기 안에서',.31,u=>icon.setAttribute('transform','translate('+(436+294*u)+' 384) scale(2.1)'),.8);
});
SCENES.L13=scene('비행기에서 떠올린 헤드폰',(p,show,motion)=>{
  rect(p,68,132,682,482,'#fff');rect(p,770,132,674,482,'#fff');
  const aircraft=plane(p,348,243,1.18);
  const date=text(p,409,345,'1978년 4월 19일 · 취리히 → 보스턴',35);
  show(date,'1978년 4월 19일',.03);
  motion('비행기를 탔어요',.15,u=>aircraft.setAttribute('transform','translate('+(267+282*u)+' 243) scale(1.18)'),1.2);
  el('path',{d:'M365 510v-32a48 48 0 0 1 96 0v32',fill:'none',stroke:ink,'stroke-width':14},p);
  rect(p,345,492,34,55,ink,'none',9);rect(p,447,492,34,55,ink,'none',9);
  const noise=wave(p,105,496,203,12,3,red),note=text(p,598,498,'♪',82,muted);
  motion('소음이 오히려',.4,u=>{noise(12+26*u);note.setAttribute('font-size',82-37*u);});
  const sketch=group(p);
  rect(sketch,840,193,534,355,'#f8f8f6',muted,15);
  wave(sketch,895,262,389,32,2,red);
  show(sketch,'연필을 들고',.57);
  const math=group(sketch);
  wave(math,895,370,389,32,2,blue,Math.PI);
  line(math,895,478,1284,478,green,6);text(math,1326,317,'+',37);text(math,1326,424,'=',37);
  show(math,'반대 소리를 더하는',.72);
  const name=group(p);
  card(name,362,642,788,69,'아마르 보스 · 약 8시간 뒤 개념 완성',ink,pale,40);
  show(name,'그려 놓았어요',.89);
});
SCENES.L14=scene('세 원리를 한 장으로 정리',(p,show)=>{
  const lines=[
    ['파장 = 343m ÷ 주파수','원리 일',teal],
    ['소리 + 반대 소리 = 0','원리 이',purple],
    ['마이크 → 칩 → 스피커','원리 삼',orange],
  ];
  lines.forEach(([label,when,color],i)=>{
    const g=group(p),y=130+127*i;
    rect(g,74,y,1364,111,'#fff',color,18);
    card(g,100,y+26,155,59,'원리 '+(i+1),color,pale,35);
    text(g,317,y+57,label,40,ink,'start');
    if(i===0)wave(g,1033,y+55,300,25,3,teal);
    if(i===1){wave(g,1042,y+25,285,8,2,red);wave(g,1042,y+57,285,8,2,blue,Math.PI);line(g,1042,y+90,1327,y+90,green,6);}
    if(i===2)ear(g,1186,y+37,.39,true);
    show(g,when,.09+i*.2);
  });
  show(card(p,227,526,1058,62,'낮은 소리는 잘, 높은 소리는 덜',orange,'#fff4df',39),'높은 소리는',.62);
  const blog=group(p);
  card(blog,120,627,400,69,'헷갈리는 점',purple,pale,35);
  card(blog,556,627,400,69,'셀프 퀴즈',teal,pale,35);
  text(blog,1174,662,'설명란 블로그 글',34,muted);
  show(blog,'블로그 글',.8);
});
})();
