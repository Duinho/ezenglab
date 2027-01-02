// IS-100 롱폼. 두 화제를 같은 색의 네 원리로 연결한다.
const SCENES = { L02: INTRO, L17: {
  init(ctx) {
    OUTRO.init.call(this, ctx);
    this.prev[0].textContent = '◀ 노이즈 캔슬링';
    this.next[0].textContent = '요즘 화제 원리 재생목록 ▶';
  },
  frame: OUTRO.frame,
}};

(() => {
const ink = '#26334b', muted = '#56657c', lineColor = '#dfd6e6';
const rose = '#b8336a', pink = '#fdf2f7', blue = '#3374bd', red = '#bc3347';
const accent = ['#087e86', '#7555a7', '#a94d16', '#08774f'];
const tint = ['#e6f5f5', '#f1eafa', '#fcf0e6', '#e8f5ee'];
const group = (p, x=0, y=0) => el('g', {transform:'translate('+x+' '+y+')'}, p);
const rect = (p,x,y,width,height,fill='#fff',stroke='none',rx=16) =>
  el('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':3},p);
const line = (p,x1,y1,x2,y2,stroke=ink,width=4,dash='') =>
  el('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash,'stroke-linecap':'round'},p);
const dot = (p,cx,cy,r,fill,stroke='none') => el('circle',{cx,cy,r,fill,stroke,'stroke-width':3},p);
const text = (p,x,y,value,size=38,fill=ink,anchor='middle',weight=800) =>
  el('text',{x,y,text:value,fill,'font-size':size,'font-weight':weight,'text-anchor':anchor,'dominant-baseline':'central'},p);
function arrow(p,x,y,X,Y,color=muted) {
  line(p,x,y,X,Y,color,5);
  const a=Math.atan2(Y-y,X-x);
  for (const d of [-.54,.54]) line(p,X,Y,X-16*Math.cos(a+d),Y-16*Math.sin(a+d),color,5);
}
function label(p,x,y,w,h,value,bg=pink,color=ink,size=34) {
  const g=group(p,x,y);
  rect(g,0,0,w,h,bg,'none',16);
  text(g,w/2,h/2,value,size,color);
  return g;
}
function card(p,x,y,w,h,heading,theme=rose) {
  const g=group(p,x,y);
  rect(g,0,0,w,h,'#fff',lineColor,24);
  if(heading) text(g,w/2,49,heading,36,theme);
  return g;
}
const norm = s => String(s).toLowerCase().replace(/[^0-9a-z가-힣]/g,'');
function scene(id,title,draw,badges=[]) {
  SCENES[id] = {
    init(ctx) {
      const p=el('svg',{class:'abs',width:1640,height:800,viewBox:'0 0 1640 800',
        style:{left:'140px',top:'60px'}},ctx.stage);
      rect(p,0,0,1640,800,pink,lineColor,32);
      text(p,820,66,title,54);
      badges.forEach((n,i)=>label(p,38+i*148,40,130,52,'원리 '+n,tint[n-1],accent[n-1],28));
      const actions=this.actions=[];
      const words=ctx.words.map(w=>({value:norm(w.text),start:w.start}));
      const spoken=words.map(w=>w.value).join('');
      const when=(phrase,fallback)=>{
        const offset=spoken.indexOf(norm(phrase));
        if(offset<0) return ctx.dur*fallback;
        let count=0;
        for(const word of words) {
          count+=word.value.length;
          if(count>offset) return Math.max(0,word.start-.04);
        }
        return ctx.dur*fallback;
      };
      const move=(phrase,fallback,apply,span=.38)=>{
        const start=when(phrase,fallback);
        actions.push(t=>apply(E.ease(E.prog(t,start,span)),t-start));
      };
      const opacity=new WeakMap();
      const visibility=(node,key,phrase,fallback)=>{
        if(!opacity.has(node))opacity.set(node,{enter:1,leave:1});
        const state=opacity.get(node);
        move(phrase,fallback,u=>{
          state[key]=key==='enter'?u:1-u;
          node.setAttribute('opacity',state.enter*state.leave);
        });
      };
      const show=(node,phrase,fallback)=>visibility(node,'enter',phrase,fallback);
      const hide=(node,phrase,fallback)=>visibility(node,'leave',phrase,fallback);
      draw({p,show,hide,move,when});
    },
    frame(ctx,t){ this.actions.forEach(action=>action(t)); },
  };
}
function wave(p,x,y,w,a,kind='mixed',color=blue) {
  const points=Array.from({length:181},(_,i)=>{
    const t=i/180;
    const low=.69*Math.sin(t*Math.PI*8), high=t>=.5?.31*Math.sin(t*Math.PI*58):0;
    const z=kind==='low'?low:kind==='high'?high:kind==='knock'?(t>.49&&t<.52?Math.sin(t*1700):0):low+high;
    return [x+w*t,y-a*z].map(n=>n.toFixed(1)).join(',');
  });
  return el('polyline',{points:points.join(' '),fill:'none',stroke:color,'stroke-width':5,'stroke-linejoin':'round'},p);
}
const heat=['#172340','#264b76','#407da3','#62aeb3','#e5b854','#fbe581'];
function spec(p,x,y,w,h,kind='mixed') {
  const g=group(p,x,y), columns=24, rows=9;
  const dx=w/columns, dy=h/rows;
  const strips=[];
  for(let j=0;j<columns;j++){
    const col=group(g);
    strips.push(col);
    for(let i=0;i<rows;i++){
      let energy=kind==='knock'?(j===12?5:j===11||j===13?2:0):
        kind==='current'&&j%5===2?4:
        i===6?4:i===2&&j>=12&&kind==='mixed'?5:(i+j)%7===0?1:0;
      rect(col,j*dx,i*dy,dx+.05,dy+.05,heat[energy],'none',0);
    }
  }
  return {g,strips};
}
function car(p,x,y) {
  const g=group(p,x,y);
  el('path',{d:'M7 97V68Q9 44 60 39L109 7H202L245 40Q291 48 298 75V101H7Z',fill:blue,stroke:ink,'stroke-width':4},g);
  el('path',{d:'M118 20H194L225 42H86Z',fill:'#e2f1fd'},g);
  [69,241].forEach(cx=>{dot(g,cx,103,30,ink);dot(g,cx,103,13,'#b9d0e9');});
  dot(g,241,103,38,'none',red);
  return g;
}
function keyboard(p,x,y,showLetters=false) {
  const g=group(p,x,y);
  rect(g,14,0,260,125,'#d9e8f5',ink,14);
  rect(g,0,116,288,showLetters?82:66,'#e2edf4',ink,13);
  for(let i=0;i<9;i++)rect(g,17+i*29,128,21,17,'#fff','none',3);
  for(let i=0;i<5;i++)rect(g,78+i*29,156,21,17,'#fff','none',3);
  [16,224].forEach((px,i)=>{
    rect(g,px,showLetters?147:151,48,showLetters?43:22,accent[0],'none',5);
    if(showLetters)text(g,px+24,168.5,i===0?'A':'L',38,'#fff');
  });
  return g;
}
function phone(p,x,y) {
  const g=group(p,x,y);
  rect(g,0,0,82,145,'#354961','none',16);
  rect(g,7,13,68,113,'#dcecf4','none',8);
  dot(g,41,135,4,'#fff');
  return g;
}
function keyRow(p,x,y,value,color=accent[0],size=74) {
  const g=group(p,x,y);
  Array.from(value).forEach((c,i)=>{
    rect(g,i*(size+12),0,size,size,c==='?'?'#fae8eb':'#edf5f6',lineColor,10);
    text(g,i*(size+12)+size/2,size/2,c,size*.62,c==='?'?red:color);
  });
  return g;
}
function principle(p,x,y,n,wide=140) {
  return label(p,x,y,wide,54,'원리 '+n,tint[n-1],accent[n-1],31);
}
scene('L01','두 이야기에는 어떤 공통점이 있을까요?',({p,show,hide,move})=>{
  const pictures=group(p);
  const a=card(pictures,66,145,460,547,'차의 고장 난 부품');
  car(a,77,175);wave(a,68,397,320,39,'knock');
  show(a,'부품을',.12);
  const b=card(pictures,1114,145,460,547,'키보드로 친 글');
  keyboard(b,86,137,true);wave(b,68,399,320,39);
  show(b,'친 글까지',.36);
  const c=card(pictures,598,240,444,344,'같은 원리');
  spec(c,74,111,296,164);
  const join=group(pictures);
  arrow(join,543,414,580,414);arrow(join,1098,414,1060,414);
  show(join,'원리는 똑같아요',.54);show(c,'원리는 똑같아요',.54);
  const q=label(p,684,628,272,91,'어떻게 알았을까요?',tint[1],accent[1],35);
  show(q,'어떻게',.72);hide(q,'소리로 알아내기를',.87);
  move('소리로 알아내기를',.87,u=>{
    const scale=1-.32*u;
    pictures.setAttribute('transform',`translate(820 ${418-34*u}) scale(${scale}) translate(-820 -418)`);
  },.54);
  show(label(p,653,628,334,91,'소리로 알아내기',rose,'#fff',46),'소리로 알아내기를',.87);
});
scene('L03','소리를 그림으로 바꿔 무늬를 견줘요',({p,show})=>{
  const a=card(p,110,165,620,420,'소리');
  wave(a,90,223,440,82);
  const b=card(p,910,165,620,420,'소리 그림');
  const {g}=spec(b,80,112,460,236);
  show(g,'그림으로 그리면',.29);
  arrow(p,765,369,871,369,rose);
  [['화제','화제가 된 일'],['원리','원리를 풀고'],['이것까지','무엇까지'],['막는 법','막는 법을']].forEach(([name,cue],i)=>
    show(label(p,110+i*364,637,328,88,name,tint[i],accent[i],44),cue,.53+i*.11));
});
scene('L04','화제 1 · 차 소리로 찾은 고장',({p,show})=>{
  ['달리며 2분 녹음','소리의 무늬 분석','정비소도 같은 답'].forEach((name,i)=>{
    const c=card(p,62+i*514,162,488,409,name);
    const g=group(c);
    if(i===0) {car(g,85,130);wave(g,87,331,314,30,'knock');}
    if(i===1) {spec(g,69,125,350,175,'current');text(g,244,341,'뒷바퀴 베어링',37);}
    if(i===2) {dot(g,244,238,106,'#e8f5ee',accent[3]);line(g,186,238,224,276,accent[3],12);line(g,224,276,302,197,accent[3],12);}
    show(g,['이 분쯤','AI에 올렸더니','정비사도'][i],.18+i*.23);
  });
  show(label(p,204,626,1232,100,'맞힌 사례 하나예요. 확인은 정비사가 해요',tint[2],accent[2],45),'다만',.82);
});
scene('L05','화제 2 · 자판이 안 보이는 영상',({p,show,move})=>{
  const l=card(p,76,158,658,435,'화면에는 자판이 안 보였어요');
  keyboard(l,104,119);phone(l,441,139);
  show(label(l,92,236,309,76,'안 보여요','#edf0f2',muted),'안 보였는데',.24);
  show(keyRow(l,196,338,'HE?',accent[0],57),'일부 알아냈어요',.35);
  const r=card(p,774,158,790,435,'올린 사람의 설명');
  line(r,199,118,199,282,lineColor);
  text(r,176,151,'손 움직임',31,muted,'end');
  text(r,176,235,'소리',31,blue,'end');
  rect(r,200,127,160,47,'#b6c1cd','none',0);
  const longer=rect(r,200,210,1,47,blue,'none',0);
  move('소리가 훨씬',.5,u=>longer.setAttribute('width',40+452*u));
  show(label(r,92,330,606,68,'보안 전문가 브루스 슈나이어',tint[0],accent[0],31),'슈나이어도',.68);
  show(label(p,218,641,1204,91,'되풀이해 확인된 시험은 아니에요',tint[2],accent[2],45),'다만',.87);
});
scene('L06','두 이야기를 잇는 네 가지 원리',({p,show})=>{
  const captions=[['물건마다 다른 떨림','높이별 소리 그림','규칙적인 딱 소리','평소와 지금'],['키마다 다른 떨림','높이별 소리 그림','가장 닮은 키','말이 되는 순서']];
  const cues=[['원리 일','원리 이','딱 소리를','평소 소리와'],['원리 일','원리 이','닮은 키를','글자 순서와']];
  label(p,38,250,150,70,'차','#e9f3fc',blue,38);
  label(p,38,509,150,70,'키보드',tint[0],accent[0],34);
  for(let c=0;c<4;c++){
    const x=218+c*344;
    principle(p,x+82,138,c+1,148);
    for(let r=0;r<2;r++){
      const panel=card(p,x,215+r*243,312,209,'');
      const content=group(panel);
      text(content,156,167,captions[r][c],30,accent[c]);
      if(c===0&&!r)wave(content,46,81,220,35);
      if(c===0&&r){
        text(content,54,54,'A',25,accent[0]);wave(content,83,54,179,21,'low');
        text(content,54,105,'L',25,accent[0]);wave(content,83,105,179,23,'mixed');
      }
      if(c===2&&!r)wave(content,46,81,220,35,'knock');
      if(c===1)spec(content,48,38,216,85);
      if(c===2&&r)[90,65,32].forEach((w,j)=>{text(content,55,44+j*37,'ASL'[j],25);rect(content,79,33+j*37,w*1.7,23,accent[2],'none',0);});
      if(c===3&&!r){spec(content,35,39,111,82,'normal');spec(content,166,39,111,82,'current');}
      if(c===3&&r)text(content,156,86,'HEKLO → HELLO',33,accent[3]);
      show(content,cues[r][c],.16+c*.22+r*.04);
    }
  }
  const same=group(p);
  const border=rect(same,201,201,678,477,'none','#778297',26);
  border.setAttribute('stroke-dasharray','10 10');
  label(same,386,704,320,58,'여기까지 똑같아요','#edf0f3',muted,34);
  show(same,'똑같아요',.49);
});
scene('L07','같은 소리, 두 가지 그림',({p,show,move,hide})=>{
  const left=card(p,66,159,726,553,'시간에 따른 떨림');
  const right=card(p,848,159,726,553,'스펙트로그램');
  const mixed=group(left);
  text(mixed,115,153,'섞인 소리',30,muted);
  wave(mixed,224,153,420,50);
  show(mixed,'섞여 있어요',.18);
  const split=group(left);
  text(split,115,277,'낮은 소리',30,muted);wave(split,224,277,420,56,'low');
  text(split,115,399,'높은 소리',30,muted);wave(split,224,399,420,62,'high',accent[1]);
  line(split,434,102,434,446,'#9474bd',3,'8 9');
  show(split,'높이별로',.37);
  const {g,strips}=spec(right,136,108,516,300);
  move('이어 붙인',.51,u=>strips.forEach((s,i)=>s.setAttribute('opacity',Math.max(0,Math.min(1,24*u-i)))),1);
  const axes=group(right);
  line(axes,128,107,128,417,muted,3);line(axes,128,417,652,417,muted,3);
  text(axes,395,451,'시간',33,accent[1]);
  const y=text(axes,60,262,'소리 높이',32,accent[1]);
  y.setAttribute('transform','rotate(-90 60 262)');
  show(axes,'가로는',.66);
  const bright=label(right,207,486,406,44,'밝을수록 센 소리',tint[1],accent[1],28);
  show(bright,'밝을수록',.74);
  const knock=spec(right,136,108,516,300,'knock').g;
  show(knock,'세로 줄로',.92);hide(g,'세로 줄로',.92);
  hide(mixed,'세로 줄로',.92);hide(split,'세로 줄로',.92);
  const impulse=group(left);
  text(impulse,361,163,'짧은 충격음',34,accent[1]);
  wave(impulse,104,286,522,78,'knock');
  show(impulse,'세로 줄로',.92);
},[1,2]);
scene('L08','베어링에서 왜 딱 소리가 날까요?',({p,show,move,when})=>{
  const l=card(p,66,154,691,564,'흠을 지날 때 작은 충격');
  const cx=345,cy=271,r=144;
  [192,105].forEach((a,i)=>dot(l,cx,cy,a,i?'#fff':'#dceaf5',blue));
  const balls=Array.from({length:8},()=>dot(l,cx,cy,18,'#80aed7',ink));
  line(l,cx+r-14,cy-18,cx+r+17,cy+18,red,8);
  const flash=dot(l,cx+r,cy,32,'none',red);
  const defect=when('지날 때마다',.36)-when('구슬이 굴러요',.22);
  move('구슬이 굴러요',.22,(_,elapsed)=>{
    const phase=Math.max(0,elapsed)*.9;
    balls.forEach((b,i)=>{
      const a=phase+i*Math.PI/4;
      b.setAttribute('cx',cx+r*Math.cos(a)); b.setAttribute('cy',cy+r*Math.sin(a));
    });
    const nearest=Math.abs(Math.sin(4*phase));
    flash.setAttribute('opacity',elapsed>=defect&&nearest<.29?1:0);
  });
  label(l,160,480,371,58,'실제보다 느리게 그렸어요','#edf1f5',muted,29);
  const a=card(p,789,154,786,564,'0.1초 동안 나는 ‘딱’');
  ['1초에 약 100번','1초에 약 50번'].forEach((name,i)=>{
    const g=group(a,0,119+i*185), count=i===0?10:5, step=i===0?61:122;
    text(g,76,18,name,35,muted,'start');
    line(g,76,89,694,89,lineColor,4);
    for(let j=0;j<count;j++)line(g,101+j*step,54,101+j*step,103,blue,8);
    line(g,101,128,101+step,128,accent[2],4);
    show(g,i===0?'백 번쯤':'오십 번으로',.55+i*.19);
  });
},[3]);
scene('L09','평소 소리와 지금 소리',({p,show,move})=>{
  label(p,648,128,344,54,'만들어 본 예','#edf1f5',muted,31);
  const a=card(p,72,216,716,452,'평소'),b=card(p,852,216,716,452,'지금');
  show(spec(a,75,113,566,260,'normal').g,'멀쩡할 때도',.22);
  show(spec(b,75,113,566,260,'current').g,'나란히',.51);
  const stripes=group(b);
  for(let x=2;x<24;x+=5)rect(stripes,75+x*566/24,113,566/24,260,'none','#fae37c',0);
  move('없던 줄무늬가',.72,(u,t)=>stripes.setAttribute('opacity',t<0?0:.52+.46*Math.sin(8*t)**2));
},[4]);
scene('L10','가장 닮은 키를 고르기',({p,show,hide,move})=>{
  const before=group(p), charts=group(p);
  ['A','S','L'].forEach((k,i)=>{
    const a=card(before,80+i*503,170,474,430,k);
    spec(a,73,126,328,163,i===2?'current':'mixed');
    if(i===0){
      const mark=rect(a,54,107,366,201,'none',accent[2],15);
      show(mark,'가장 닮은',.33);
    }
  });
  label(before,539,628,562,73,'옆자리 A와 S는 닮았어요',tint[0],accent[0],39);
  show(before,'조금씩 달라요',.18);hide(before,'구십오 퍼센트',.53);
  const board=card(charts,182,142,1276,570,'연구에서 관측한 정확도');
  const x=182,y=414;
  line(board,x,130,x,y,muted,4);line(board,x,y,1110,y,muted,4);
  text(board,104,270,'정확도',29,muted);
  [['같은 노트북',95,'구십오 퍼센트'],['화상 통화',93,'맞혔어요'],['평소 입력 습관',43,'사십삼 퍼센트']].forEach(([name,v,phrase],i)=>{
    const mid=354+i*286, height=v*2.44;
    const bar=rect(board,mid-77,y-height,154,height,i===2?accent[2]:blue,'none',0);
    const value=label(board,mid-67,y-height-78,134,54,v+'%',i===2?tint[2]:tint[0],i===2?accent[2]:blue,39);
    text(board,mid,451,name,33,muted);
    move(phrase,.53+i*.1,u=>{bar.setAttribute('height',height*u);bar.setAttribute('y',y-height*u);value.setAttribute('opacity',u===1?1:0);});
  });
  show(charts,'구십오 퍼센트',.53);
  show(label(board,321,493,634,57,'다른 연구라 시험 방법도 달라요',tint[2],accent[2],32),'시험 방법이',.78);
},[3]);
scene('L11','앞뒤 글자가 주는 단서',({p,show,move})=>{
  const a=card(p,75,162,721,526,'뜻이 있는 낱말');
  const b=card(p,844,162,721,526,'마구 섞은 글자');
  show(keyRow(a,151,136,'HE?LO'),'놓쳐도',.15);
  const hint=group(a);
  arrow(hint,360,243,360,293,accent[3]);
  keyRow(hint,151,335,'HELLO',accent[3]);
  show(hint,'짐작할 수',.34);
  const same=group(b);
  keyRow(same,151,136,'X7?QM');
  arrow(same,360,243,360,293,muted);
  keyRow(same,151,335,'X7?QM');
  show(same,'마구 섞은',.62);
  const mark=rect(b,317,327,90,90,'none',red,14);
  move('힌트가 없어요',.72,(u,t)=>{mark.setAttribute('opacity',u);mark.setAttribute('transform','translate('+Math.sin(Math.max(0,t)*29)*Math.max(0,1-t)*6+' 0)');});
},[4]);
scene('L12','노래·새소리·기침도 소리 그림으로',({p,show,move})=>{
  ['노래 제목 찾기','새 이름 찾기','기침 선별 연구'].forEach((name,i)=>{
    const x=70+i*510;
    const a=card(p,x,175,480,509,name);
    const g=group(a);
    if(i===0){
      text(g,245,128,'♫',84,blue);
      spec(g,76,211,328,144,'normal');
      const stars=group(g);
      [[102,302],[177,244],[227,285],[286,236],[375,311]].forEach(([x,y])=>dot(stars,x,y,8,'#fbdc66'));
      show(stars,'별자리처럼',.32);
    }
    if(i===1){
      el('path',{d:'M135 157Q178 111 230 135Q255 82 294 111L322 130L348 136L318 145Q290 203 236 202Q175 211 135 157Z',transform:'translate(53 25) scale(.78)',fill:blue,stroke:ink,'stroke-width':4},g);
      spec(g,76,211,328,144);
      label(g,113,386,254,67,'6,000종 넘게',tint[0],accent[0],38);
    }
    if(i===2){
      dot(g,214,143,58,'#f0cdac',ink);
      dot(g,232,134,5,ink);line(g,246,159,260,160,ink,5);
      wave(g,76,282,328,55,'knock');
      const caution=label(g,76,386,328,67,'진단은 병원에서',tint[2],accent[2],36);
      show(caution,'진단은',.89);
    }
    show(g,['첫째','둘째','셋째'][i],.13+i*.24);
  });
});
scene('L13','소리의 도착 차이로 누수 찾기',({p,show,move,when})=>{
  label(p,642,126,356,55,'만들어 본 예','#edf0f3',muted,30);
  const c=card(p,105,208,1430,502,'');
  const l=153,r=1277,t=216,leak=l+(r-l)*.2;
  rect(c,86,161,1258,116,'#8aa6c2','none',16);
  line(c,110,t,1320,t,'#d7eaf4',8);
  [l,r].forEach(x=>{
    rect(c,x-29,64,58,72,accent[0],'none',14);line(c,x,135,x,160,accent[0],7);
  });
  const flash=dot(c,l,99,42,'none',accent[0]);
  flash.setAttribute('opacity',0);
  const broken=dot(c,leak,t,17,red,'#fff');
  const sound=[dot(c,leak,t,23,'none','#fff'),dot(c,leak,t,23,'none','#fff')];
  const start=when('양쪽으로',.26);
  const arrives=Math.max(.12,when('먼저 닿아요',.36)-start);
  move('양쪽으로',.26,(_,elapsed)=>{
    [l,r].forEach((end,i)=>{
      const distance=Math.abs(end-leak);
      const position=leak+Math.sign(end-leak)*Math.min(distance,Math.max(0,elapsed)*Math.abs(l-leak)/arrives);
      sound[i].setAttribute('cx',position);
      sound[i].setAttribute('opacity',elapsed>=0&&elapsed<=arrives*(i?4:1)?1:0);
    });
    flash.setAttribute('opacity',elapsed>=arrives&&elapsed<arrives+.62?1:0);
  });
  [l,leak,r].forEach(x=>line(c,x,293,x,307,muted,3));
  line(c,l,300,r,300,muted,3);
  text(c,(l+leak)/2,337,'20m',34,rose);text(c,(leak+r)/2,337,'80m',34,muted);
  show(label(c,108,396,590,65,'1,200m × 0.05초 = 60m',tint[0],accent[0],38),'육십을',.72);
  show(label(c,732,396,590,65,'(100 − 60) ÷ 2 = 20m',tint[2],accent[2],38),'나눠요',.84);
  const pointer=group(c);
  arrow(pointer,leak,56,leak,181,red);
  show(pointer,'이십 미터',.92);
  broken.parentNode.appendChild(broken);
});
scene('L14','소리 말고 책상의 떨림으로도',({p,show,move})=>{
  const a=card(p,83,170,714,528,'점 찍는 프린터');
  const b=card(p,843,170,714,528,'책상에 전해진 떨림');
  b.querySelector('text').setAttribute('y',45);
  const q=group(a);
  rect(q,183,177,348,145,'#c6d9eb',ink,23);
  rect(q,252,114,210,126,'#fff',lineColor,4);
  [142,161,180].forEach(y=>line(q,281,y,432,y,muted,3,'4 8'));
  label(q,203,376,308,73,'최대 72%',tint[1],accent[1],48);
  show(q,'프린터 소리로',.22);
  const g=group(b);
  keyboard(g,60,138);
  const stationaryPhoneY=160;
  const handset=phone(g,442,stationaryPhoneY);
  line(g,60,371,648,371,lineColor,4);
  const ripple=wave(g,358,346,210,14,'mixed',accent[0]);
  label(g,203,394,308,73,'최대 80%',tint[1],accent[1],48);
  show(g,'책상 떨림으로',.6);
  const distance=group(g);
  const guide=group(distance);
  const laptopEdge=334, phoneEdge=442;
  const rulerY=220;
  line(guide,laptopEdge,rulerY,phoneEdge,rulerY,accent[0],4);
  for (const x of [laptopEdge,phoneEdge]) line(guide,x,rulerY-10,x,rulerY+10,accent[0],4);
  label(distance,312,81,152,32,'약 7.6cm',tint[0],accent[0],29);
  move('다만 약',.822,u=>distance.setAttribute('opacity',u),.12);
  move('안에서만',.91,(_u,elapsed)=>{
    const departure=E.ease(Math.max(0,Math.min(1,(elapsed-1.27)/.34)));
    handset.setAttribute('transform','translate('+(phoneEdge+44*departure)+' '+stationaryPhoneY+')');
    ripple.setAttribute('opacity',1-.8*departure);
    distance.setAttribute('visibility',departure>0?'hidden':'visible');
  });
});
scene('L15','소리 단서를 줄이는 네 가지 방법',({p,show,move})=>{
  const methods=['뜻 없는 긴 비밀번호','두 단계 인증','통화 중 마이크 끄기','휴대폰은 자판에서 멀리'];
  methods.forEach((name,i)=>{
    const c=group(p,80+i%2*760,150+Math.floor(i/2)*306);
    const shell=rect(c,0,0,720,276,'#fff',lineColor,24);
    shell.setAttribute('opacity','.36');
    const g=group(c);
    rect(g,0,0,720,276,'#fff',lineColor,24);
    text(g,360,49,name,36,accent[3]);
    if(i===0){label(g,105,119,408,67,'Rm8!Q7z#Tb4W',tint[3],accent[3],34);text(g,360,215,'예',28,muted);}
    if(i===1){
      const fingerprint=group(g,143,99);
      ['M0 48C0 12 44 12 44 48V56','M7 49C7 20 37 20 37 49V63',
       'M14 53C14 29 30 29 30 51Q30 63 23 69','M21 49Q19 59 13 66'].forEach(d=>
        el('path',{d,fill:'none',stroke:accent[3],'stroke-width':4,'stroke-linecap':'round'},fingerprint));
      text(g,165,210,'지문',31,accent[3]);
      const face=group(g,328,108);
      rect(face,0,0,64,64,tint[3],accent[3],14);
      dot(face,21,25,4,accent[3]);dot(face,43,25,4,accent[3]);
      el('path',{d:'M21 43Q32 53 43 43',fill:'none',stroke:accent[3],'stroke-width':4,'stroke-linecap':'round'},face);
      text(g,360,210,'얼굴',31,accent[3]);
      label(g,474,127,192,69,'2단계 인증',tint[3],accent[3],32);
    }
    if(i===2){
      rect(g,331,94,58,91,tint[3],accent[3],24);
      line(g,360,183,360,221,accent[3],6);line(g,318,119,400,214,red,8);
    }
    if(i===3){
      const low=keyboard(g,159,95); low.setAttribute('transform','translate(159 95) scale(.72)');
      const ph=phone(g,422,164);
      move('떨어뜨려 놓아요',.87,u=>ph.setAttribute('transform','translate('+(422+94*u)+' 164) scale(.64)'));
    }
    if(i!==1)principle(g,538,94,i===0?4:1,139);
    show(g,['첫째','둘째','셋째','넷째'][i],.19+i*.19);
  });
});
scene('L16','소리는 단서, 확인은 따로',({p,show})=>{
  const words=['소리는 떨림','그림으로','무늬 찾기','기준과 견주기'];
  words.forEach((name,i)=>{
    const x=80+i*388;
    const node=label(p,x,174,306,109,name,tint[i],accent[i],42);
    if(i<3)arrow(node,323,55,369,55);
    show(node,['정리할게요','그림으로 바꾸고','무늬를 찾아','기준과 견주면'][i],.05+i*.08);
  });
  show(label(p,130,357,656,106,'차: 확인은 정비사',tint[2],accent[2],43),'정비소에서',.62);
  show(label(p,854,357,656,106,'비밀번호: 두 단계 인증',tint[3],accent[3],43),'두 단계로',.73);
  const links=group(p);
  text(links,820,543,'설명란 블로그 글',35,rose);
  label(links,130,593,656,92,'소리로 고장 찾기','#fff',blue,39);
  label(links,854,593,656,92,'키보드 소리로 입력 알아내기','#fff',accent[0],38);
  show(links,'블로그 글 두 편에',.89);
});
})();
