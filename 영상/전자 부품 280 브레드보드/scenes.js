// 블로그 그림의 Board 좌표와 부품 색을 사용합니다. 모든 다리·전선은 같은 구멍 좌표를 참조합니다.
const SCENES = {L02: INTRO, L17: {
  init(ctx) {
    OUTRO.init.call(this,ctx);
    this.prev[0].textContent='◀ 캐패시터';
    this.next[0].textContent='전자 부품 재생목록 ▶';
  },
  frame: OUTRO.frame,
}};
(() => {
const ink='#243631', muted='#505e59', rule='#d4e2db', pale='#eef6f1';
const teal='#00798c', purple='#7b4fb5', orange='#a54d12', red='#d1495b', blue='#3a6db5', green='#14936a';
const boardColor='#f4f4f2', holeColor='#55595e', metal='#9aa3ab', leadColor='#4a5056';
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
function cross(p,x,y,size=22) {
  const g=group(p);
  line(g,x-size,y-size,x+size,y+size,red,7);
  line(g,x+size,y-size,x-size,y+size,red,7);
  return g;
}
function check(p,x,y,size=22) {
  return poly(p,[[x-size,y],[x-size*.3,y+size*.7],[x+size,y-size*.8]],green,7);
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
function scene(title,draw,concept) {
  return {
    init(ctx) {
      const p=el('svg',{class:'abs',width:1512,height:750,viewBox:'0 0 1512 750',
        style:{left:'204px',top:'80px'}},ctx.stage);
      rect(p,3,3,1506,744,'#fff',rule,23);
      rect(p,16,16,1480,76,pale,'none',18);
      text(p,756,54,title,43);
      if(concept)card(p,41,29,136,50,'개념 '+concept,accent[concept-1],'#fff',28);
      this.actions=[];
      const motion=(phrase,at,apply,duration=.4)=>{
        const start=cue(ctx,phrase,at);
        this.actions.push(t=>apply(E.ease(E.prog(t,start,duration)),t-start));
      };
      const show=(node,phrase,at,duration)=>{
        const opacity=Number(node.getAttribute('opacity')??1);
        node.setAttribute('opacity',0);
        motion(phrase,at,u=>node.setAttribute('opacity',opacity*u),duration);
        return node;
      };
      draw(p,show,motion);
    },
    frame(ctx,t) { for(const action of this.actions)action(t); },
  };
}
const rows='abcdefghij';
function board(p,x,y,cols,pitch,{half=false,split=0,labels=false,back=false,largeLabels=false,columnsAbove=false}={}) {
  const g=group(p), w=(cols+1)*pitch, h=(half?8.9:16.9)*pitch;
  const hx=col=>x+col*pitch;
  const hy=row=>{
    if(row==='+t')return y+.8*pitch;
    if(row==='-t')return y+1.8*pitch;
    if(row==='-b')return y+15.1*pitch;
    if(row==='+b')return y+16.1*pitch;
    const i=rows.indexOf(row);
    return y+(3.8+i+(i>=5?1:0))*pitch;
  };
  const pos=(col,row)=>[hx(col),hy(row)];
  const smallBoard=largeLabels && pitch<20;
  const stagger=largeLabels && pitch<31;
  const labelSize=largeLabels ? (pitch===54 ? 38 : 25) : 0;
  const sideX=(index,normal)=>!stagger ? x+normal*pitch : x+(index%2 ? -12 : -34);
  rect(g,x,y,w,h,back?'#eadfce':boardColor,'#c9c9c4',10);
  const highlights=group(g), detail=group(g);
  const railRows=half?['+t','-t']:['+t','-t','-b','+b'];
  function band(col,below=false,color=teal) {
    const top=hy(below?'f':'a'),bottom=hy(below?'j':'e');
    const r=rect(highlights,hx(col)-.42*pitch,top-.45*pitch,.84*pitch,bottom-top+.9*pitch,color,'none',5);
    r.setAttribute('opacity',.26);
    return r;
  }
  function rail(row,c0=1,c1=cols) {
    const r=rect(highlights,hx(c0)-.43*pitch,hy(row)-.41*pitch,(c1-c0+.86)*pitch,.82*pitch,orange,'none',5);
    r.setAttribute('opacity',.30);
    return r;
  }
  const vertical=[],horizontal=[];
  if(back) {
    for(let c=1;c<=cols;c++)for(const [a,b] of [['a','e'],['f','j']]){
      vertical.push(rect(detail,hx(c)-.24*pitch,hy(a)-.36*pitch,.48*pitch,hy(b)-hy(a)+.72*pitch,metal,'#88919a',4));
    }
    for(const r of railRows)horizontal.push(rect(detail,hx(1)-.38*pitch,hy(r)-.24*pitch,(cols-.24)*pitch,.48*pitch,metal,'#88919a',4));
  } else {
    if(!half)rect(highlights,x+6,y+8.45*pitch,w-12,.72*pitch,'#dcdcd6','none',4);
    for(const r of railRows){
      const upper=r==='+t'||r==='-b';
      const color=r[0]==='+'?red:blue, yy=hy(r)+(upper?-.54:.52)*pitch;
      const spans=split?[[.7,split+.10],[split+.90,cols+.30]]:[[.7,cols+.30]];
      for(const [a,b] of spans)line(detail,hx(a),yy,hx(b),yy,color,3);
      const railIndex=railRows.indexOf(r);
      const railX=smallBoard ? x-(railIndex%2 ? 34 : 57) : sideX(railIndex,.34);
      if(labels)text(detail,railX,hy(r),r[0]==='+'?'+':'−',labelSize||Math.max(15,pitch*.72),color);
    }
    for(const r of [...railRows,...(half?'abcde':rows)]){
      for(let c=1;c<=cols;c++){
        const [cx,cy]=pos(c,r), k=.34*pitch;
        const node=rect(detail,cx-k/2,cy-k/2,k,k,holeColor,'none',0);
        node.dataset.hole=c+r;
      }
      if(labels && r.length===1)text(detail,sideX(rows.indexOf(r),.38),hy(r),r,labelSize||Math.max(13,pitch*.63),muted);
    }
    if(labels)for(let c=1;c<=cols;c++){
      if(pitch<20&&![1,5,8,10,cols].includes(c))continue;
      const labelY=columnsAbove ? y-.58*pitch : smallBoard ? y+h+12 : y+2.9*pitch;
      const number=text(detail,hx(c),labelY,
        String(c),labelSize||Math.max(13,pitch*.57),muted);
      if(stagger && !smallBoard && c>=10) {
        number.setAttribute('textLength',pitch-5);
        number.setAttribute('lengthAdjust','spacingAndGlyphs');
      }
    }
  }
  return {g,x,y,w,h,pitch,cols,pos,hx,hy,band,rail,detail,highlights,vertical,horizontal};
}
function wire(p,points,color=ink,width=6) {
  const g=group(p);
  poly(g,points,color,width);
  for(const [x,y] of [points[0],points[points.length-1]])dot(g,x,y,width*.67,color);
  return g;
}
function leg(p,points,w) {
  const end=points[points.length-1];
  poly(p,points,'#fff',w+3);
  dot(p,...end,w*.85+1,'#fff');
  poly(p,points,leadColor,w);
  dot(p,...end,w*.85,leadColor).dataset.legTip='true';
}
function resistor(p,a,b,size=1) {
  const g=group(p);
  const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
  leg(g,[[mx,my],a],4*size);
  leg(g,[[mx,my],b],4*size);
  const body=el('g',{transform:'translate('+mx+' '+my+') rotate('+Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+')'},g);
  rect(body,-27*size,-9*size,54*size,18*size,'#e8c99b','#a8875a',7*size);
  ['#d1495b','#d1495b','#6b3d1f','#c9a227'].forEach((color,i)=>rect(body,(-17+i*9)*size,-9*size,4*size,18*size,color,'none',0));
  return g;
}
function lamp(p,a,k,{lit=false,side=false,size=1,rise=46}={}) {
  const g=group(p), s=size, o=9*s,w=4.2*s;
  const mx=side?a[0]+rise:(a[0]+k[0])/2;
  const by=side?(a[1]+k[1])/2:Math.min(a[1],k[1])-rise;
  if(side){
    for(const [end,startY] of [[a,by-o],[k,by+o]]){
      leg(g,[[mx,startY],[mx-.25*rise,startY],[mx-.60*rise,end[1]],end],w);
    }
  } else {
    for(const [end,x] of [[a,mx-o],[k,mx+o]]){
      leg(g,[[x,by],[x,by+.35*rise],[end[0],by+.72*rise],end],w);
    }
  }
  const body=el('g',{transform:side?'translate('+mx+' '+by+') rotate(90)':'translate('+mx+' '+by+')'},g);
  if(lit)dot(body,0,-17*s,37*s,'#ffdb64').setAttribute('opacity',.53);
  const c=lit?'#e23b3b':'#c98585';
  el('path',{d:'M'+(-16*s)+' '+(-4*s)+' V'+(-24*s)+' A'+(16*s)+' '+(16*s)+' 0 0 1 '+(16*s)+' '+(-24*s)+' V'+(-4*s)+' Z',
    fill:c,stroke:'#8a2020','stroke-width':2.5},body);
  rect(body,-20*s,-6*s,40*s,7*s,c,'#8a2020',2);
  g.dataset.lamp=side?'same-column':'separate-columns';
  return g;
}
function chip(b,g,start,pins) {
  const x=b.hx(start)-b.pitch*.49, y=b.hy('e')+b.pitch*.29;
  const h=b.hy('f')-b.hy('e')-.58*b.pitch;
  for(let c=start;c<start+pins;c++){
    leg(g,[[b.hx(c),y+4],b.pos(c,'e')],4);
    leg(g,[[b.hx(c),y+h-4],b.pos(c,'f')],4);
  }
  rect(g,x,y,pins*b.pitch,h,'#2b2e32','none',6);
  dot(g,x+13,y+h/2,5,'#81868b');
}
function feed(b,g) {
  const a=b.pos(1,'+t'), k=b.pos(1,'-t');
  wire(g,[[a[0]-34,a[1]],a],red,5);
  wire(g,[[k[0]-34,k[1]],k],ink,5);
}
function returnLead(b,g,c) {
  const a=b.pos(c,'b'), k=b.pos(b.cols,'-t');
  const edge=b.hx(b.cols)+b.pitch*.76, lane=b.hy('a')+.50*b.pitch;
  return wire(g,[a,[a[0]+b.pitch*.51,a[1]],[a[0]+b.pitch*.51,lane],
    [edge,lane],[edge,k[1]],k],ink,5);
}
function circuit(p,x,y,w,vertical=false) {
  const g=group(p);
  const values=['5V','220Ω','LED','GND'];
  if(vertical){
    for(let i=0;i<4;i++){
      card(g,x,y+76*i,w,51,values[i],i===2?red:ink,'#fff',30);
      if(i<3)arrow(g,x+w/2,y+76*i+54,x+w/2,y+76*i+72);
    }
  } else {
    const gap=49,cell=(w-gap*3)/4;
    for(let i=0;i<4;i++){
      const left=x+i*(cell+gap);
      card(g,left,y,cell,64,values[i],i===2?red:ink,'#fff',29);
      if(i<3)arrow(g,left+cell+5,y+32,left+cell+gap-5,y+32);
    }
  }
  return g;
}
function powerGlow(b,first,last,motion,phrase,at) {
  const overlays=['+t','-t'].map(r=>b.rail(r,first,last));
  overlays.forEach(elm=>{
    const width=Number(elm.getAttribute('width'));
    motion(phrase,at,u=>elm.setAttribute('width',width*u),.85);
  });
}
function centeredBoards(p,x,y,pitch,step) {
  const b=board(p,x,y,13,pitch,{half:true,labels:true,largeLabels:true});
  b.rail('+t');b.rail('-t');
  if(step>=2)b.band(8);
  if(step>=3)b.band(10);
  const g=group(b.g);
  feed(b,g);
  if(step>=2)resistor(g,b.pos(5,'+t'),b.pos(8,'a'),pitch/26);
  if(step>=3)lamp(g,b.pos(8,'c'),b.pos(10,'c'),{size:pitch/27,rise:pitch*2});
  if(step>=4)returnLead(b,g,10);
  return {b,g};
}
SCENES.L01=scene('회로도대로 꽂았는데 왜 안 켜질까요?',(p,show,motion)=>{
  const view=group(p),b=board(view,130,292,13,54,{half:true,labels:true,largeLabels:true,columnsAbove:true});
  // 보기 공간에 맞춰 위 절반 보드를 같은 비율로 줄입니다.
  b.g.setAttribute('transform','translate(0 75) scale(.76)');
  const parts=group(b.g);
  feed(b,parts);
  resistor(parts,b.pos(4,'+t'),b.pos(8,'a'),1.3);
  lamp(parts,b.pos(8,'b'),b.pos(8,'d'),{side:true,size:1.4,rise:90});
  show(view,'회로를',.07);
  show(circuit(p,1004,157,317,true),'회로도대로',.25);
  show(cross(view,558,479,25),'꺼진 채예요',.46);
  const lens=group(view);
  const [x,y]=b.pos(8,'c');
  const ring=dot(lens,x*.76,y*.76+75,58,'none');
  ring.setAttribute('stroke',teal);ring.setAttribute('stroke-width',5);
  text(lens,338,205,'?',68,teal);
  show(lens,'구멍 속에',.58);
  motion('브레드보드를',.80,u=>view.setAttribute('transform','translate(456 400) scale('+(1-.12*u)+') translate(-456 -400)'));
  show(card(p,412,638,688,73,'브레드보드',teal,pale,42),'브레드보드를',.80);
});
SCENES.L03=scene('납땜 없이 꽂아서 회로를 만들어요',(p,show,motion)=>{
  const front=board(p,497,129,13,36,{half:true,labels:true,largeLabels:true});
  const strips=board(p,497,129,13,36,{half:true,back:true});
  p.insertBefore(strips.g,front.g);
  show(front.g,'구멍에 꽂아',.15);
  show(strips.g,'금속 집게가',.35);
  motion('금속 집게가',.35,u=>{if(u>0)front.g.setAttribute('opacity',1-.78*u);});
  const mapped=group(p);
  circuit(mapped,74,581,611);
  arrow(mapped,701,613,813,613,teal);
  const built=board(mapped,854,526,13,16,{half:true});
  const parts=group(built.g);
  resistor(parts,built.pos(4,'+t'),built.pos(8,'a'),.65);
  lamp(parts,built.pos(8,'c'),built.pos(10,'c'),{size:.7,rise:34});
  motion('회로도를 그대로',.73,(_u,t)=>{
    if(t<0){mapped.setAttribute('opacity',0);return;}
    const retract=E.ease(E.prog(t,0,.18));
    strips.g.setAttribute('opacity',1-retract);
    front.g.setAttribute('opacity',.22*(1-retract));
    mapped.setAttribute('opacity',E.ease(E.prog(t,.18,.25)));
  },.43);
});
SCENES.L04=scene('브레드보드의 수수께끼 둘',(p,show,motion)=>{
  for(let i=0;i<2;i++){
    const x=49+i*711;
    rect(p,x,138,703,465,pale);
    const contents=group(p);
    card(contents,x+26,160,64,52,String(i+1),i?orange:teal,'#fff',30);
    text(contents,x+352,191,i?'절반만 전기가 와요':'LED가 안 켜져요',39);
    const b=board(contents,x+105,269,13,35,{half:true,labels:true,split:i?7:0,largeLabels:true,columnsAbove:i===0});
    const parts=group(b.g);
    if(i){
      feed(b,parts);
      powerGlow(b,1,7,motion,'왼쪽 절반만',.48);
      text(contents,b.hx(10.6),250,'전기 없음',32,muted);
    } else {
      resistor(parts,b.pos(4,'+t'),b.pos(8,'a'),.85);
      lamp(parts,b.pos(8,'b'),b.pos(8,'d'),{side:true,size:1.05,rise:64});
      cross(contents,x+593,489,22);
    }
    show(contents,i?'둘째':'첫째',i?.28:.12);
    show(text(p,x+352,665,'?',58,muted),'개념으로 풀려요',.85);
  }
});
SCENES.L05=scene('브레드보드를 이해하는 세 가지 개념',(p,show)=>{
  const descriptions=[['다섯 구멍 한 묶음','세로 다섯 구멍은 서로 이어져요'],
    ['가운데 홈','홈 위와 아래는 따로예요'],['전원 줄','전원 줄은 가로로 이어져요']];
  for(let i=0;i<3;i++){
    const x=43+i*480;
    rect(p,x,145,466,432,pale);
    const g=group(p);
    card(g,x+18,162,430,63,'개념 '+(i+1)+' · '+descriptions[i][0],accent[i],'#fff',29);
    const b=i===1?board(g,x+89,243,15,18,{labels:false}):board(g,x+89,285,11,24,{half:true,labels:false});
    if(i===0){b.band(4);b.band(7);}
    if(i===1){
      const gap=rect(b.highlights,b.x+10,b.y+8.36*b.pitch,b.w-20,.92*b.pitch,purple,'none',5);
      gap.setAttribute('opacity',.45);
      chip(b,group(b.g),4,4);
    }
    if(i===2){b.rail('+t');b.rail('-t');}
    text(g,x+233,i===1?560:535,descriptions[i][1],27,accent[i]);
    show(g,['개념 일','개념 이','개념 삼'][i],.11+i*.23);
  }
  show(card(p,127,617,1258,74,'어느 구멍끼리 이어져 있는지 알면 회로를 옮겨 꽂을 수 있어요',teal,pale,32),'어느 구멍끼리',.84);
});
SCENES.L06=scene('세 개념으로 LED 켜기 네 컷',(p,show)=>{
  const heading=['전원 줄에 5V·GND','저항을 + 줄에서 묶음으로','LED를 두 묶음에 걸쳐','짧은 다리 묶음을 − 줄로'];
  const captions=['+ 줄 전체가 5V가 돼요','저항 다른 다리는 8번 묶음','긴 다리 8번, 짧은 다리 10번','회로가 이어져 LED가 켜져요'];
  const concepts=[3,1,1,3];
  for(let i=0;i<4;i++){
    const x=59+(i%2)*704,y=107+Math.floor(i/2)*304;
    rect(p,x,y,690,289,pale);
    const g=group(p);
    card(g,x+19,y+15,53,47,String(i+1),ink,'#fff',27);
    text(g,x+88,y+39,heading[i],29,ink,'start');
    const c=concepts[i];
    card(g,x+537,y+15,135,47,'개념 '+c,accent[c-1],'#fff',27);
    const state=centeredBoards(g,x+219,y+63,18,i+1);
    if(i===3)show(lamp(state.g,state.b.pos(8,'c'),state.b.pos(10,'c'),{size:18/27,rise:36,lit:true}),'켜져요',.85);
    text(g,x+345,y+270,captions[i],27,accent[c-1]);
    show(g,['첫째','둘째','셋째','넷째'][i],.10+i*.21);
  }
});
function table(p,x,y,widths,values,color=ink) {
  const g=group(p);
  for(let i=0;i<values.length;i++){
    rect(g,x,y,widths[i],66,i===0?pale:'#fff',rule,0);
    text(g,x+widths[i]/2,y+33,values[i],29,color);
    x+=widths[i];
  }
  return g;
}
SCENES.L07=scene('같은 번호 다섯 구멍은 전선 한 가닥',(p,show,motion)=>{
  const b=board(p,126,167,12,25,{labels:true,largeLabels:true});
  show(b.band(6),'에이부터 이',.31);
  show(b.band(6,true),'에프부터 제이',.47);
  const spark=b.g.querySelector('[data-hole="6a"]');
  motion('글자가',.16,u=>spark.setAttribute('fill',u<.98&&u>0?teal:holeColor));
  table(p,608,181,[381,377],['꽂은 자리','전기로 보면'],teal);
  const examples=[['8a와 8c','같은 전선','팔 에이와 팔 씨는'],['8a와 9a','다른 전선','팔 에이와 구 에이는'],['8c와 8h','다른 전선','팔 씨와 팔 에이치는']];
  examples.forEach(([left,right,cue],i)=>{
    const g=table(p,608,247+66*i,[381,377],[left,right],i?muted:green);
    if(i===0)check(g,1325,280,13);
    show(g,cue,.47+i*.15);
  });
  show(card(p,285,626,942,67,'같은 번호라도 홈 위(a~e)와 아래(f~j)는 따로예요',teal,pale,32),'홈 위',.74);
},1);
SCENES.L08=scene('뒷면을 뜯어 보면',(p,show,motion)=>{
  text(p,408,144,'앞면',34,teal);
  text(p,1104,144,'뒷면 스티커를 떼면',34,purple);
  const front=board(p,227,194,13,26,{labels:true,largeLabels:true});
  front.band(6);front.band(6,true);
  const back=board(p,922,194,13,26,{back:true});
  motion('뒷면 스티커를 떼면',.14,u=>{
    back.g.setAttribute('opacity',u);
    back.g.setAttribute('transform','translate(1104 0) scale('+(.05+.95*u)+' 1) translate(-1104 0)');
  },.65);
  function shimmer(nodes,phrase,at) {
    motion(phrase,at,u=>nodes.forEach((node,i)=>{
      const active=Math.abs(nodes.length*u-i)<2 && u>0 && u<1;
      node.setAttribute('fill',active?'#d0d9e1':metal);
    }),1.1);
  }
  shimmer(back.vertical,'세로로 짧은 띠가',.36);
  shimmer(back.horizontal,'가로로 긴 띠가',.54);
  const join=group(p);
  poly(join,[[front.hx(6),front.y+front.h+12],[front.hx(6),665],[back.hx(6),665],[back.hx(6),back.y+back.h+12]],teal,4,'12 9');
  text(join,756,711,'금속 집게 띠가 묶음마다 하나씩 들어 있어요',31,teal);
  show(join,'같은 전선에',.76);
});
SCENES.L09=scene('LED가 안 켜진 이유',(p,show,motion)=>{
  const b=board(p,423,237,13,47,{half:true,labels:true,columnsAbove:true});
  show(b.band(6),'같은 묶음에',.17);
  show(b.band(8),'다른 번호 묶음으로',.55);
  const parts=group(b.g), layers=group(parts);
  const a=b.pos(6,'b'),k0=b.pos(6,'d'),k=b.pos(8,'d');
  const original=lamp(layers,a,k0,{side:true,size:1.20,rise:79});
  const mistake=cross(p,1123,422,27);
  const strip=rect(b.highlights,b.hx(6)-14,b.hy('a')-18,28,b.pitch*4.75,metal,'none',6);
  show(strip,'금속 띠로 바로',.33);
  const bypass=group(p);
  arrow(bypass,b.hx(6)+46,b.hy('a')+2,b.hx(6)+46,b.hy('d')+11,orange);
  card(bypass,790,115,380,61,'LED를 건너뛰어요',orange,'#fff1e4',30);
  show(bypass,'금속 띠로 바로',.33);
  motion('다른 번호 묶음으로',.55,u=>{
    layers.querySelector('[data-moving]')?.remove();
    original.setAttribute('opacity',u===0?1:0);
    mistake.setAttribute('opacity',u===0?1:0);
    if(u===0)return;
    strip.setAttribute('opacity',1-u);
    bypass.setAttribute('opacity',1-u);
    const moving=lamp(layers,a,[k0[0]+(k[0]-k0[0])*u,k0[1]],{size:.90,rise:71});
    moving.dataset.moving='true';
  },.68);
  show(returnLead(b,parts,8),'마이너스 줄과 이으면',.65);
  show(lamp(parts,a,k,{size:.90,rise:71,lit:true}),'켜져요',.77);
  show(check(p,1123,422,27),'켜져요',.77);
  show(card(p,329,668,854,62,'다리 둘은 서로 다른 묶음에',teal,pale,32),'서로 다른 묶음에',.88);
});
SCENES.L10=scene('가운데 홈과 칩',(p,show,motion)=>{
  const b=board(p,111,162,14,29,{labels:true,largeLabels:true});
  const gap=rect(b.highlights,b.x+8,b.y+8.40*b.pitch,b.w-16,.80*b.pitch,purple,'none',5);
  motion('끊어 놓아요',.16,u=>gap.setAttribute('opacity',u*.45));
  const bridge=wire(b.g,[b.pos(6,'e'),b.pos(6,'f')],muted,6);
  motion('전선을 꽂아',.29,u=>bridge.setAttribute('opacity',u));
  const dip=group(b.g);
  chip(b,dip,4,6);
  motion('칩을 꽂는',.43,u=>{
    dip.setAttribute('opacity',u);
    dip.setAttribute('transform','translate(0 '+(-55*(1-u))+')');
    if(u)bridge.setAttribute('opacity',1-u);
  });
  for(let c=4;c<10;c++)for(const below of [false,true]){
    const band=b.band(c,below);
    show(band,'다리마다 자기 묶음을',.60+(c-4)*.012,.25+(c-4)*.10);
  }
  const measure=group(p);
  card(measure,682,234,708,89,'구멍 사이 간격 2.54mm(0.1인치)',purple,'#f3edfa',38);
  for(let i=0;i<4;i++){
    const x=830+i*133;
    rect(measure,x-8,414,16,16,holeColor,'none',0);
    line(measure,x,474,x,501,purple,4);
  }
  line(measure,830,482,1229,482,purple,5);
  text(measure,1030,546,'2.54mm',38,purple);
  show(measure,'이 점 오사 밀리미터',.81);
},2);
SCENES.L11=scene('전원 줄과 끊긴 판',(p,show,motion)=>{
  text(p,756,147,'긴 브레드보드: 색 줄이 가운데에서 끊겼다면',39);
  const b=board(p,122,257,30,41,{half:true,split:15,labels:false});
  show(b.g,'긴 줄이 있어요',.12);
  const parts=group(b.g);
  feed(b,parts);
  powerGlow(b,1,15,motion,'가로로 길게 이어져',.26);
  powerGlow(b,16,30,motion,'짧은 전선으로',.80);
  const glow=rect(p,b.hx(15.5)-15,b.y+11,30,b.pitch*2.32,'none',orange,7);
  motion('두 토막으로',.45,u=>glow.setAttribute('opacity',Math.sin(Math.PI*u)),.75);
  const left=card(p,158,646,545,65,'왼쪽 절반: 5V 있음',green);
  const right=card(p,810,646,545,65,'오른쪽 절반: 전기 없음',red,'#fbecef');
  show(left,'절반만 전기가',.57);
  show(right,'절반만 전기가',.57);
  motion('짧은 전선으로',.80,u=>{if(u)right.setAttribute('opacity',1-u);});
  show(card(p,810,646,545,65,'오른쪽 절반도 5V',green),'짧은 전선으로',.82);
  const jumper=group(p);
  for(const row of ['+t','-t']){
    const a=b.pos(15,row),k=b.pos(16,row);
    wire(jumper,[a,[a[0],a[1]-14],[k[0],k[1]-14],k],orange,5);
  }
  show(jumper,'짧은 전선으로',.80);
  show(card(p,532,179,448,57,'짧은 전선으로 이어요',orange,'#fff1e4',31),'짧은 전선으로',.80);
},3);
SCENES.L12=scene('구멍 이름으로 직접 꽂아 보기',(p,show,motion)=>{
  const b=board(p,111,249,13,55,{half:true,labels:true,columnsAbove:true});
  const left=group(p);
  left.append(b.g);
  const zoom=.90;
  left.setAttribute('transform','translate(2 -9) scale('+zoom+')');
  const parts=group(b.g);
  feed(b,parts);
  show(b.band(8),'팔 에이에',.17);
  show(resistor(parts,b.pos(5,'+t'),b.pos(8,'a'),1.65),'팔 에이에',.17);
  show(b.band(10),'십 씨에',.34);
  show(lamp(parts,b.pos(8,'c'),b.pos(10,'c'),{size:1.55,rise:108}),'십 씨에',.34);
  show(returnLead(b,parts,10),'십 비와',.46);
  show(lamp(parts,b.pos(8,'c'),b.pos(10,'c'),{size:1.55,rise:108,lit:true}),'한 바퀴가',.85);
  card(p,123,682,325,54,'긴 다리 8번',teal,pale,28);
  card(p,468,682,325,54,'짧은 다리 10번',teal,pale,28);
  show(circuit(p,840,180,245,true),'회로도와',.54);
  const labels=['+ 줄','저항','8번 묶음','LED','10번 묶음','− 줄'];
  const phrases=['플러스 줄 저항','저항 팔 번 묶음','팔 번 묶음 엘이디',
    '엘이디 십 번 묶음','십 번 묶음 마이너스 줄','마이너스 줄로 한 바퀴가'];
  const flow=group(p);
  const markers=[b.pos(5,'+t'),b.pos(8,'a'),b.pos(8,'c'),b.pos(10,'c'),b.pos(10,'b'),b.pos(b.cols,'-t')];
  for(let i=0;i<labels.length;i++){
    const lab=card(flow,1122,177+i*76,292,56,labels[i],i===3?red:teal,'#fff',29);
    const dotRadius=19, [x,y]=markers[i];
    const ring=dot(b.g,x,y,dotRadius,'none');
    ring.setAttribute('stroke',teal);
    ring.setAttribute('stroke-width',4);
    const diagramIndex=[0,1,1,2,2,3][i];
    const border=rect(p,836,176+diagramIndex*76,253,59,'none',teal,13);
    motion(phrases[i],.60+i*.052,u=>{
      const flash=u>0&&u<1?Math.sin(Math.PI*u):0;
      lab.setAttribute('opacity',u);
      ring.setAttribute('opacity',flash);
      border.setAttribute('opacity',flash);
    },.65);
    if(i<5)show(arrow(flow,1268,236+i*76,1268,249+i*76),phrases[i],.60+i*.052);
  }
  show(flow,'회로도와',.55);
});
SCENES.L13=scene('브레드보드에 안 맞는 것',(p,show)=>{
  rect(p,58,138,690,485,pale);
  rect(p,764,138,690,485,pale);
  const power=group(p);
  card(power,94,156,617,72,'큰 전류',red,'#fff',40);
  board(power,126,300,9,35,{half:true});
  dot(power,625,376,68,'#fff').setAttribute('stroke','#555');
  text(power,625,376,'모터',36,ink);
  wire(power,[[480,376],[555,376]],red,6);
  cross(power,517,376,21);
  text(power,405,267,'보통 5V · 1A 정도',34,ink);
  const separate=group(power);
  wire(separate,[[625,445],[625,529],[495,529]],ink,6);
  check(separate,665,529,21);
  show(separate,'따로 전선을',.34);
  show(power,'일 암페어 정도까지',.15);
  const fast=group(p);
  card(fast,800,156,617,72,'빠른 신호',purple,'#fff',40);
  const b=board(fast,933,294,10,32,{half:true});
  b.band(5);b.band(6);
  const y=279,a=b.hx(5),k=b.hx(6);
  wire(fast,[b.pos(5,'a'),[a,y],[a+7,y]],purple,5);
  wire(fast,[b.pos(6,'a'),[k,y],[k-7,y]],purple,5);
  line(fast,a+8,y-14,a+8,y+14,purple,5);
  line(fast,k-8,y-14,k-8,y+14,purple,5);
  text(fast,1245,270,'약 2pF',33,purple);
  show(fast,'캐패시터 같은 성질이',.52);
  show(card(p,844,648,543,63,'10MHz 넘으면 잘 안 맞아요',purple,'#f3edfa',30),'십 메가헤르츠가',.79);
});
SCENES.L14=scene('끝으로 이야기 하나',(p,show)=>{
  const question=text(p,756,277,'',138,orange);
  el('tspan',{x:756,y:277},question).textContent='브레드 + 보드 ';
  el('tspan',{x:756,y:488,'font-size':148},question).textContent='= 빵 도마?';
  show(question,'이름',.30);
});
SCENES.L15=scene('진짜 빵 도마였어요',(p,show,motion)=>{
  const wood=group(p);
  rect(wood,345,214,822,320,'#d9b38c','#b8875a',24);
  dot(wood,1111,376,21,'#fff');
  for(let i=0;i<4;i++)line(wood,384,286+i*58,1060,302+i*58,'#e9dcc9',3);
  const nails=[];
  for(const y of [305,444])for(const x of [482,756,1030]){
    nails.push(dot(wood,x,y,14,'#9aa3ab'));
  }
  const copper=group(wood);
  for(const points of [[[482,305],[1030,305]],[[756,305],[756,444]],[[482,444],[1030,444]]]){
    const conductor=poly(copper,points,'#b87333',7),len=conductor.getTotalLength();
    motion('구리선을 박고',.30,u=>{
      conductor.setAttribute('stroke-dasharray',len+' '+len);
      conductor.setAttribute('stroke-dashoffset',len*(1-u));
    },.85);
  }
  for(const nail of nails)wood.append(nail);
  motion('압정이나 작은 못을',.38,u=>nails.forEach((n,i)=>n.setAttribute('fill',Math.abs(u*6-i)<.5?'#e5edf1':'#9aa3ab')),.8);
  show(wood,'빵 도마라는',.09);
  show(text(p,756,157,'bread + board = 빵 도마',42,orange),'빵 도마라는',.09);
  show(card(p,147,566,568,78,'오빌 톰프슨 · 1960년',purple,'#f3edfa',32),'천구백육십 년',.52);
  show(card(p,797,566,568,78,'로널드 포르투갈 · 1971년',teal,pale,32),'천구백칠십일 년',.66);
  const modern=group(p);
  const b=board(modern,511,199,13,35,{half:true,labels:true});
  const [x,y]=b.pos(7,'e'), [x2]=b.pos(8,'e');
  for(const edge of [x,x2])line(modern,edge,y+6,edge,y+22,purple,3);
  line(modern,x,y+17,x2,y+17,purple,3);
  text(modern,(x+x2)/2,y+54,'2.54mm',30,purple);
  motion('이 점 오사 밀리미터예요',.83,u=>{if(u)wood.setAttribute('opacity',1-u);});
  show(modern,'이 점 오사 밀리미터예요',.83);
});
SCENES.L16=scene('브레드보드 정리',(p,show)=>{
  const summary=['세로 다섯 구멍 = 전선 한 가닥','홈을 건너면 끊겨요','전원 줄은 길게, 가운데서 끊긴 판도'];
  for(let i=0;i<3;i++){
    const y=113+i*133,g=group(p);
    rect(g,153,y,1206,119,pale);
    card(g,177,y+32,141,55,'개념 '+(i+1),accent[i],'#fff',27);
    text(g,348,y+59,summary[i],35,ink,'start');
    const b=board(g,1157,y+(i===1?10:27),10,i===1?5.8:7.5,{half:i!==1,split:i===2?5:0});
    if(i===0)b.band(5);
    if(i===1)chip(b,group(b.g),4,4);
    if(i===2){b.rail('+t',1,5);b.rail('-t',1,5);}
    show(g,['개념 일','개념 이','개념 삼'][i],.10+i*.19);
  }
  show(card(p,243,526,1026,69,'다리 둘은 서로 다른 묶음에',teal,pale,39),'서로 다른 묶음에',.70);
  show(card(p,287,621,938,69,'셀프 퀴즈 · 설명란 블로그 글',ink,pale,35),'셀프 퀴즈',.86);
});
})();
