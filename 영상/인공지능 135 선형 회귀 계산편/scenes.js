// 선형 회귀 계산편. 블로그그림_선형회귀계산편.py의 좌표·색·도형을 쓴다.
const SCENES = {L02: INTRO, L21: OUTRO};
(() => {
// Paperlogy에 없는 수식 표기를 실제 도형으로 그린다. 원고의 읽기·자막은 그대로 둔다.
const calcSymbols = {
 '²': {width:.46, path:'M21 22 C21 3 79 3 79 27 C79 43 41 58 21 80 H83',scale:.48,rise:.89},
 'Σ': {width:.75, path:'M83 13 H14 L48 48 L14 86 H83',scale:.73,rise:.72},
 'x̄': {width:.62, path:'M16 27 H87 M25 43 L73 87 M73 43 L25 87',scale:.64,rise:.67},
 'ȳ': {width:.60, path:'M15 20 H87 M23 35 L47 73 M75 35 L32 95',scale:.65,rise:.61},
};
const notationForCourse=TextNotation.normalize;
const ns='http://www.w3.org/2000/svg';
const symbolsPattern=/²|Σ|x̄|ȳ/gu;
function symbolShape(symbol,fill) {
 const n=document.createElementNS(ns,'path'),cfg=calcSymbols[symbol];
 for(const [key,value] of Object.entries({d:cfg.path,fill:'none',stroke:fill,'stroke-width':12,'stroke-linecap':'round','stroke-linejoin':'round','data-calc-symbol':symbol}))n.setAttribute(key,value);
 return n;
}
const shapeBySpace=new WeakMap();
TextNotation.normalize=function(root){
 notationForCourse(root);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode()){
  const n=walker.currentNode;
  if(!n.parentElement.closest('script,style,defs,clipPath,desc,title')&&n.textContent.search(symbolsPattern)>=0)nodes.push(n);
 }
 for(const n of nodes){
  const parent=n.parentElement,svgText=parent.closest('svg text'),fragment=document.createDocumentFragment();
  for(const token of n.textContent.split(/(²|Σ|x̄|ȳ)/u)){
   if(!token)continue;
   if(!calcSymbols[token]){fragment.appendChild(document.createTextNode(token));continue;}
   const cfg=calcSymbols[token];
   if(svgText){
    const t=document.createElementNS(ns,'tspan'),size=parseFloat(getComputedStyle(parent).fontSize);
    t.textContent='\u00a0';
    t.setAttribute('data-calc-space',token);t.setAttribute('textLength',size*cfg.width);t.setAttribute('lengthAdjust','spacingAndGlyphs');
    fragment.appendChild(t);
   }else{
    const glyph=document.createElementNS(ns,'svg');glyph.setAttribute('viewBox','0 0 100 100');glyph.setAttribute('aria-label',token);
    glyph.style.cssText='width:'+cfg.width+'em;height:'+cfg.scale+'em;vertical-align:'+(cfg.rise-cfg.scale)+'em;overflow:visible';
    glyph.appendChild(symbolShape(token,'currentColor'));fragment.appendChild(glyph);
   }
  }
  n.replaceWith(fragment);
 }
 for(const space of root.querySelectorAll('svg text [data-calc-space]')){
  const text=space.closest('text'),symbol=space.getAttribute('data-calc-space'),cfg=calcSymbols[symbol],size=parseFloat(getComputedStyle(space).fontSize);
  const position=space.getStartPositionOfChar(0);
  let shape=shapeBySpace.get(space);
  if(!shape){shape=symbolShape(symbol,getComputedStyle(text).fill);text.parentNode.appendChild(shape);shapeBySpace.set(space,shape);}
  shape.setAttribute('transform','translate('+position.x+' '+(position.y-size*cfg.rise)+') scale('+(size*cfg.scale/100)+')');
  shape.setAttribute('opacity',getComputedStyle(text).opacity);
 }
};


const C = {g:'#14936a',r:'#d1495b',p:'#7b4fb5',t:'#00798c',b:'#3a6db5',o:'#e07b1f',pt:'#455a64',k:'#333',gray:'#8a8a8a',border:'#e3e3e3'};
const light = {g:'#e3f4ec',r:'#fbe4e8',p:'#efe7f8',t:'#dff1f4',b:'#e2ebf7',o:'#fdeedd',k:'#f1f1f1'};
const data = [[20,55],[22,55],[25,76],[28,79],[30,95]];
const diffs = data.map(([x,y])=>[x-25,y-72]);
const residual = data.map(([x,y])=>y-(4*x-28));
const signs = ['①','②','③','④','⑤'];
const signed = n => n>0 ? '+'+n : String(n);
const g = p => el('g',{},p);
const rect = (p,x,y,width,height,fill='#fff',stroke='none',rx=16,sw=3) =>
 el('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':sw},p);
const line = (p,x1,y1,x2,y2,stroke=C.gray,sw=3,dash='') =>
 el('line',{x1,y1,x2,y2,stroke,'stroke-width':sw,'stroke-linecap':'round',...(dash?{'stroke-dasharray':dash}:{})},p);
function label(p,x,y,value,size=34,color=C.k,anchor='middle',weight=600) {
 const n=el('text',{x,y,text:String(value),fill:color,'font-size':size,'font-weight':weight,'text-anchor':anchor},p);
 return n;
}
function arrowTo(p,x1,y1,x2,y2,col,sw=4) {
 const a=arrow(p,x1,y1,x2,y2,col,sw);
 a(1);return a;
}
function pill(p,x,y,n,w=112,h=47) {
 const col=[C.g,C.r,C.p,C.t][n-1],out=g(p);
 rect(out,x,y,w,h,col,'none',h/2);
 label(out,x+w/2,y+h*.72,'개념 '+n,Math.min(31,h*.70),'#fff','middle',800);
 return out;
}
function message(p,x,y,w,h,value,color=C.t,fill=light.t,size=37) {
 const out=g(p);rect(out,x,y,w,h,fill,color,16,2);label(out,x+w/2,y+h*.5+size*.35,value,size,color,'middle',800);return out;
}
function star(p,x,y,r=17) {
 const pts=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;return [x+rr*Math.cos(a),y+rr*Math.sin(a)].join(',');});
 return el('polygon',{points:pts.join(' '),fill:C.p,stroke:'#fff','stroke-width':2},p);
}
function dot(p,x,y,r=9,fill=C.pt) {return el('circle',{cx:x,cy:y,r,fill,stroke:'#fff','stroke-width':3},p);}
const plain=s=>s.replace(/[^0-9A-Za-z가-힣]/g,'');
function time(c,phrase,occurrence=1) {
 if(typeof phrase==='number')return phrase;
 const target=plain(phrase);
 const words=c.words.map(w=>plain(w.text));
 for(let i=0;i<words.length;i++){
  if(!words[i])continue;
  let s='';
  for(let j=i;j<words.length&&s.length<target.length;j++)s+=words[j];
  if(s.startsWith(target)&&--occurrence===0)return Math.max(0,c.words[i].start-.09);
 }
 throw Error('선형 회귀 계산편 동작 표지 없음: '+phrase);
}
function scene(title,fn,concept=0,stable='',shortCard={}) {
 return {init(c) {
   this.steps=[];
   const w=c.long?1550:820,h=c.long?750:(shortCard.height??650);
   const p=el('svg',{class:'abs',width:w,height:h,viewBox:'0 0 '+w+' '+h,style:{left:c.long?'180px':'20px',top:c.long?'86px':(shortCard.top??12)+'px'}},c.stage);
   p.setAttribute('data-scene-title',title);
   rect(p,8,8,w-16,h-16,'#fff',c.long?C.g:C.border,24,c.long?4:3);
   if(c.long)rect(p,16,16,w-32,85,'#e0eee5','none',18);
   label(p,w/2,c.long?75:(shortCard.headingY??62),stable||title,c.long?46:(shortCard.headingSize??42),C.k,'middle',800);
   if(concept)pill(p,28,23,concept,c.long?140:110,47);
   const at=(name,n)=>time(c,name,n);
   const animate=fn=>this.steps.push(fn);
   const show=(node,when=0,span=.25)=>{
    const t=at(when);animate(q=>node.setAttribute('opacity',E.ease(E.prog(q,t,span))));return node;
   };
   const hide=(node,when,span=.25)=>{
    const t=at(when);animate(q=>node.setAttribute('opacity',1-E.ease(E.prog(q,t,span))));
   };
   const pulse=(node,when,span=.9)=>{
    const t=at(when);animate(q=>node.setAttribute('opacity',q<t||q>t+span?0:Math.sin(Math.PI*(q-t)/span)));
   };
   fn({c,p,w,h,show,hide,pulse,at,animate});
 },frame(c,t){this.steps.forEach(fn=>fn(t));}};
}
let serial=0;
function graph(p,x,y,w,h,{compact=false,xrange=[18,32],yrange=[45,105],names=['기온(°C)','판매량(개)'],xt=[20,25,30],yt=[55,72,95],portrait=false,outsideTicks=false,outsideTickOffset=40,outsideTickSize=34,axisNameOffset=80,xTitleOffset,xTitleSize,xTitleEnd,axisLabels=!compact && names[0]==='기온(°C)' && names[1]==='판매량(개)'}={}) {
 const root=g(p), X=v=>x+(v-xrange[0])*w/(xrange[1]-xrange[0]),Y=v=>y+h-(v-yrange[0])*h/(yrange[1]-yrange[0]);
 const size=compact?32:34;
 const background=rect(root,x,y,w,h,'#dce9e3','#c4d8cd',7,1);
 if(portrait){
  root.setAttribute('data-portrait-graph','primary');
  background.setAttribute('data-layout-role','main-plot');
 }
 const insetTicks=!outsideTicks&&(portrait||axisLabels);
 const ticks=insetTicks?g(root):root;
 if(!compact){
  yt.forEach(v=>{line(root,x,Y(v),x+w,Y(v),'#e5eae7',2);label(root,x-13,Y(v)+10,v,size,C.pt,'end');});
  xt.forEach(v=>{
   line(root,X(v),y,X(v),y+h,'#e5eae7',2);
   const tick=label(ticks,X(v),y+h+(insetTicks?-9:outsideTicks?outsideTickOffset:34),v,outsideTicks?outsideTickSize:size,C.pt);
   if(insetTicks){
    tick.setAttribute('paint-order','stroke');
    tick.setAttribute('stroke','#dce9e3');
    tick.setAttribute('stroke-width','6');
    tick.setAttribute('stroke-linejoin','round');
   }
  });
  if(axisLabels){
   const axisX=x-axisNameOffset,axisY=y+h/2;
   const yName=label(root,axisX,axisY,names[1],size,C.pt,'middle',700);
   yName.setAttribute('transform','rotate(-90 '+axisX+' '+axisY+')');
   const titleOffset=xTitleOffset??(outsideTicks?86:37),titleSize=xTitleSize??(outsideTicks?34:size);
   label(root,xTitleEnd??x+w/2,y+h+titleOffset,names[0],titleSize,C.pt,xTitleEnd==null?'middle':'end',700);
  }else{
   label(root,x,y-14,names[1],size,C.pt,'start');
   label(root,x+w,y-14,names[0],size,C.pt,'end');
  }
 }
 line(root,x,y,x,y+h,C.gray,3);line(root,x,y+h,x+w,y+h,C.gray,3);
 const id='calc-plot-'+(++serial),defs=el('defs',{},root),clip=el('clipPath',{id},defs);
 rect(clip,x,y,w,h,'#fff','none',0);
 const plot=el('g',{'clip-path':'url(#'+id+')'},root);
 if(insetTicks)root.appendChild(ticks);
 return {root,plot,X,Y,x,y,w,h,xrange};
}
function plottedDots(a,opacity=1){return data.map(([x,y])=>{let n=dot(a.plot,a.X(x),a.Y(y),9);n.setAttribute('opacity',opacity);return n;});}
function fit(a,m=4,b=72-25*m,color=C.g,width=6) {
 return line(a.plot,a.X(a.xrange[0]),a.Y(m*a.xrange[0]+b),a.X(a.xrange[1]),a.Y(m*a.xrange[1]+b),color,width);
}
function refit(n,a,m,b=72-25*m){
 n.setAttribute('y1',a.Y(m*a.xrange[0]+b));n.setAttribute('y2',a.Y(m*a.xrange[1]+b));
}
function means(a,vertical=true,horizontal=true){
 const n=g(a.plot);
 if(vertical)line(n,a.X(25),a.y,a.X(25),a.y+a.h,C.gray,3,'8 8');
 if(horizontal)line(n,a.x,a.Y(72),a.x+a.w,a.Y(72),C.gray,3,'8 8');
 return n;
}
function errors(a,m=4,b=72-25*m){
 return data.map(([x,y])=>line(a.plot,a.X(x),a.Y(y),a.X(x),a.Y(m*x+b),C.r,7));
}
function squares(a) {
 return data.map(([x,y],i)=>{const height=Math.abs(a.Y(y)-a.Y(y-residual[i]));return rect(a.plot,a.X(x),Math.min(a.Y(y),a.Y(y-residual[i])),height,height,light.r,C.r,0,2);});
}
function area(a,i) {
 const [x,y]=data[i],x0=a.X(25),y0=a.Y(72);
 return rect(a.plot,Math.min(x0,a.X(x)),Math.min(y0,a.Y(y)),Math.abs(a.X(x)-x0),Math.abs(a.Y(y)-y0),light.b,C.b,0,2);
}
function delta(a,i,col,offset=0) {
 const [x,y]=data[i],n=g(a.plot),x0=a.X(25),y0=a.Y(72)+offset;
 if(col==='x'&&x!==25)arrowTo(n,x0,y0,a.X(x),y0,C.b,3);
 if(col==='y')arrowTo(n,a.X(x),y0,a.X(x),a.Y(y),C.o,3);
 return n;
}
function grid(p,x,y,w,rowH,fractions,heads,rows,{font=34,headerFont=30,accents=[],emphasizeLast=true}={}) {
 const n=g(p),nRows=rows.length+1;
 rect(n,x,y,w,nRows*rowH,'#fff',C.border,12);
 rect(n,x+2,y+2,w-4,rowH-2,'#dbeae3','none',9);
 const edges=[x];fractions.forEach(f=>edges.push(edges.at(-1)+w*f));
 for(let j=1;j<edges.length-1;j++)line(n,edges[j],y,edges[j],y+rowH*nRows,C.border,2);
 for(let i=1;i<nRows;i++)line(n,x,y+rowH*i,x+w,y+rowH*i,C.border,2);
 heads.forEach((v,j)=>{
  const a=Array.isArray(v)?v:[v];
  a.forEach((s,k)=>label(n,(edges[j]+edges[j+1])/2,y+rowH/2+headerFont*.33+(k-(a.length-1)/2)*(headerFont+1),s,headerFont,accents[j]||C.k));
 });
 const cells=rows.map((row,i)=>row.map((value,j)=>{
  const note=label(n,j?edges[j+1]-13:(edges[0]+edges[1])/2,y+(i+1.5)*rowH+font*.35,value,font,accents[j]||C.k,j?'end':'middle',emphasizeLast&&i===rows.length-1?800:600);
  note.setAttribute('data-cell',i+':'+j);return note;
 }));
 const highlight=(i,j,col=C.t)=>rect(n,edges[j]+3,y+(i+1)*rowH+3,edges[j+1]-edges[j]-6,rowH-6,'none',col,5,5);
 return {n,cells,highlight,edges,rowH,y};
}
function deltaTable(p,x,y,w,h=73,full=true){
 const rows=diffs.map(([dx,dy],i)=>[signs[i],signed(dx),signed(dy),dx*dy,dx*dx]);
 rows.push(['합','','',272,68]);
 const productHeading=full?'두 차의 곱':'가로 차 × 세로 차';
 return grid(p,x,y,w,h,[.11,.19,.19,.30,.21],['날','가로 차','세로 차',productHeading,'가로 차²'],
  full?rows:rows.map(row=>row.map((v,i)=>i===0?v:'')),{accents:[C.k,C.b,C.o,C.t,C.b]});
}
function fitMain(o,opts={}) {
 const {c,p,w}=o;
 return c.long?graph(p,140,185,w-285,420,opts):graph(p,132,159,w-176,342,{...opts,axisLabels:true});
}
function trace(n,a,t,st,duration=.8){
 const x0=a.X(a.xrange[0]),x2=a.X(a.xrange[1]),y0=+n.getAttribute('y1'),y2=+n.getAttribute('y2');
 const length=Math.hypot(x2-x0,y2-y0),u=E.ease(E.prog(t,st,duration));
 n.setAttribute('stroke-dasharray',length);n.setAttribute('stroke-dashoffset',length*(1-u));n.setAttribute('opacity',u>0?1:0);
}
function equationChip(p,x,y,w,v,color=C.g){
 const n=g(p);rect(n,x,y,w,61,light.g,color,10,2);label(n,x+w/2,y+43,v,39,color,'middle',800);return n;
}
function centerTableCells(table){
 table.cells.forEach(row=>row.forEach((cell,j)=>{
  cell.setAttribute('x',(table.edges[j]+table.edges[j+1])/2);
  cell.setAttribute('text-anchor','middle');
 }));
}
function revealRows(o,table,cues){
 table.cells.forEach((row,i)=>row.forEach(n=>o.show(n,cues[i]??0)));
}
SCENES.L01=scene('어디서 나온 숫자일까요?',o=>{
 const {p,w,show,hide,at,animate}=o, initial=g(p);
 const a=graph(initial,330,247,890,330,{outsideTicks:true});plottedDots(a);
 const ln=fit(a);const start=at('직선 개념편');animate(t=>trace(ln,a,t,start));
 const eq=g(initial);label(eq,430,171,'판매량 =',53,C.k);const four=label(eq,620,171,'4',55,C.g);label(eq,765,171,'× 기온',53,C.k);const minus=label(eq,955,171,'- 28',55,C.g);
 show(eq,'직선 개념편');
 const q=g(initial);message(q,577,116,86,72,'?',C.t,light.t,50);message(q,879,116,152,72,'?',C.t,light.t,50);
 const qt=at('누가 정해 준');animate(t=>{const u=E.ease(E.prog(t,qt,.48));q.setAttribute('opacity',u);[four,minus].forEach(n=>n.setAttribute('opacity',u>0?0:1));q.setAttribute('transform','translate(0 '+(-22*(1-u))+')');});
 hide(initial,'표 한 장으로');
 const empty=g(p);grid(empty,444,205,662,54,[.24,.38,.38],['날','기온','판매량'],signs.map(k=>[k,'','']));
 const startTable=at('표 한 장으로'),endTable=at('직접 구해');animate(t=>empty.setAttribute('opacity',E.prog(t,startTable,.25)*(1-E.prog(t,endTable,.32))));
 show(message(p,260,245,w-520,255,'선형 회귀 계산편','#fff',C.g,82),'직접 구해');
});
SCENES.L03=scene('먼저 한 줄로',o=>{
 message(o.p,130,137,1290,112,'오차 제곱합이 가장 작은 기울기와 절편을 공식으로 구하기',C.g,light.g,44);
 o.show(line(o.p,696,220,1000,220,C.g,4),'기울기와 절편을');
 const t=deltaTable(o.p,335,282,880,57,false);o.show(t.n,'표를 하나씩');
 for(const j of [3,4])o.show(label(t.n,(t.edges[j]+t.edges[j+1])/2,665,'?',35,C.t),'공식이');
});
SCENES.L04=scene('오늘 쓸 기록 다섯 개',o=>{
 const {p,show,at,pulse}=o,a=graph(p,866,191,570,418,{outsideTicks:o.c.long});
 const t=grid(p,105,174,604,71,[.25,.35,.40],['날','기온(°C)','판매량(개)'],data.map(([x,y],i)=>[signs[i],x,y]),{emphasizeLast:false});
 centerTableCells(t);
 const cues=['이십 도','이십이 도','이십오 도','이십팔 도','삼십 도'];
 const ps=plottedDots(a);
 cues.forEach((cue,i)=>{
  t.cells[i].forEach(n=>show(n,cue));show(ps[i],cue);
  const [x,y]=data[i],px=a.X(x),py=a.Y(y);
  show(label(a.root,px+(i===1?14:i===4?-25:0),py+(i===2?58:i===1?53:-34),'('+x+', '+y+')',30,C.pt),cue);
  pulse(t.highlight(i,1),at('점 하나예요')+.14*i,.46);
  pulse(dot(a.plot,px,py,13,C.g),at('점 하나예요')+.14*i,.46);
 });
});
const names=['직선은 두 숫자','오차 제곱합','평균점','기울기 공식'];
function mini(p,x,y,w,h,mode){
 const a=graph(p,x,y,w,h,{compact:true});
 if(mode==='area')area(a,4);
 if(['fit','steps','residual','ruler'].includes(mode))fit(a);
 if(mode==='residual'){errors(a);squares(a);}
 if(mode==='steps'){
  line(a.plot,a.X(22),a.Y(60),a.X(26),a.Y(60),C.b,4);
  line(a.plot,a.X(26),a.Y(60),a.X(26),a.Y(76),C.o,4);
 }
 if(['area','mean','ruler'].includes(mode))means(a);
 plottedDots(a);
 if(['area','mean','ruler'].includes(mode))star(a.plot,a.X(25),a.Y(72));
 if(mode==='ruler')dot(a.plot,a.X(20),a.Y(52),10,C.o);
}
SCENES.L05=scene('계산에 쓰는 네 가지 개념',o=>{
 const captions=[['기울기 a와 절편 b만','찾으면 돼요'],['가장 작은 직선이','가장 잘 맞아요'],['가장 잘 맞는 직선은','평균점을 지나요'],['넓이 합 ÷ 퍼짐','272 ÷ 68 = 4']];
 const colors=[C.g,C.r,C.p,C.t];
 names.forEach((name,i)=>{
  const x=50+367*i;rect(o.p,x,136,350,440,'#fff',C.border);
  const n=g(o.p);rect(n,x,136,350,440,'#fff',colors[i]);pill(n,x+110,153,i+1,130,47);
  label(n,x+175,252,name,38,C.k,'middle',800);
  mini(n,x+46,285,258,142,['steps','residual','mean','area'][i]);
  captions[i].forEach((text,j)=>label(n,x+175,478+47*j,text,35,colors[i]));
  o.show(n,['개념 일','개념 이','개념 삼','개념 사'][i]);
 });
 o.show(message(o.p,195,623,1160,73,'네 개념을 차례로 쓰면 가장 잘 맞는 직선이 나와요',C.t,light.t,41),'기울기는 표의');
});
SCENES.L06=scene('네 컷으로 보는 계산 순서',o=>{
 const titles=['점과 평균점 찍기','가로 차·세로 차 재기','기울기 구하기','절편 구해 직선 긋기'];
 const notes=['평균점 (25, 72)','가로 +5 · 세로 +23 · 칸 115','272 ÷ 68 = 4','b = 72 - 4 × 25 = -28'];
 titles.forEach((title,i)=>{
  const x=65+(i%2)*730,y=112+Math.floor(i/2)*306,w=690,h=280;
  rect(o.p,x,y,w,h,'#fff',C.border);
  const n=g(o.p);rect(n,x,y,w,h,'#fff',C.k);
  el('circle',{cx:x+42,cy:y+39,r:24,fill:C.k},n);label(n,x+42,y+50,i+1,30,'#fff');
  label(n,x+80,y+52,title,36,C.k,'start',800);pill(n,x+w-150,y+19,[3,4,4,1][i],124,43);
  if(i!==2)mini(n,x+70,y+85,330,156,['mean','area','','ruler'][i]);
  label(n,i===2?x+w/2:x+530,i===2?y+172:y+164,i===1?'가로 +5 · 세로 +23':i===3?'b = 72 - 4 × 25':notes[i],i===2?66:30,C.t,'middle',800);
  if(i===1||i===3)label(n,x+530,y+215,i===1?'칸의 넓이 115':'= -28',36,C.t);
  o.show(n,['첫째','둘째','셋째','넷째'][i]);
  if(!i)o.pulse(rect(o.p,x+3,y+3,w-6,h-6,'none',C.p,14,8),'따라가 볼게요');
 });
});
SCENES.L07=scene('직선은 두 숫자',o=>{
 const {p,show,pulse,at}=o;
 label(p,430,204,'y = a × x + b',70,C.k);
 const parts=['판매량 =','기울기','× 기온 +','절편'];
 const px=[145,330,525,690],col=[C.k,C.g,C.k,C.gray];
 parts.forEach((s,i)=>show(message(p,px[i]-75,289,150,74,s,col[i],i===1?light.g:light.k,34),at('판매량은')+i*.23));
 const a=graph(p,927,226,485,282,{outsideTicks:true});fit(a);
 const st=g(a.plot);
 for(let x=20;x<29;x+=2){
  line(st,a.X(x),a.Y(4*x-28),a.X(x+2),a.Y(4*x-28),C.b,5);
  line(st,a.X(x+2),a.Y(4*x-28),a.X(x+2),a.Y(4*(x+2)-28),C.o,5);
 }
 show(st,'기울기는');
 show(message(p,924,609,491,69,'가로 1칸 → 세로 a',C.g,light.g,38),'일 도');
 pulse(rect(p,604,285,171,82,'none',C.gray,12,6),'절편은');
 show(message(p,246,490,370,86,'기울기 ?     절편 ?',C.t,light.t,45),'두 숫자뿐이에요');
},1);
function errorLayout(o, moveRowsAsGroups=false) {
 const {c,p}=o;
 const a=c.long?graph(p,134,198,670,369,{outsideTicks:true}):graph(p,132,108,611,284,{axisLabels:true,outsideTicks:true,outsideTickOffset:29,outsideTickSize:30,xTitleOffset:52,xTitleSize:28,xTitleEnd:790});
 const rows=data.map(([x,y],i)=>[x,y,4*x-28,signed(residual[i]),(residual[i]<0?'(-5)':Math.abs(residual[i]))+'² = '+residual[i]**2]);
 const options={font:34,headerFont:32,accents:[C.k,C.k,C.g,C.r,C.r]};
 const fractions=[.14,.15,.15,.19,.37],heads=['기온','실제','예측','오차','오차²'];
 const totals=[...rows,['합','','',0,84]];
 if(c.long){
  const t=grid(p,865,179,620,71,fractions,heads,totals,options);
  centerTableCells(t);
  return {a,t};
 }

 a.root.dataset.portraitGraph='residual';
 const x=39,y=477,w=742,rowH=41,height=4*rowH;
 const defs=el('defs',{},p),id='error-table-window-'+(++serial);
 const outline=el('clipPath',{id},defs);
 rect(outline,x,y,w,height);
 const body=g(p),window=el('g',{'clip-path':'url(#'+id+')'},body);
 const t=grid(window,x,y,w,rowH,fractions,heads,totals,options);
 centerTableCells(t);
 rect(body,x,y,w,height,'none',C.border,12,2);
 const highlight=t.highlight;
 t.highlight=(i,j,col)=>{
  const mark=highlight(i,j,col);
  mark.setAttribute('transform','translate(0 '+(-3*rowH)+')');
  return mark;
 };
 // Keep each cell and its drawn exponent under the same row transform.
 const movingRows=moveRowsAsGroups?t.cells.map(cells=>{
  const row=g(t.n);
  row.dataset.errorRow='';
  cells.forEach(cell=>row.appendChild(cell));
  return [row];
 }):t.cells;
 const placeRow=first=>movingRows.forEach((nodes,i)=>nodes.forEach(n=>{
  n.style.visibility=i>=first&&i<first+3?'visible':'hidden';
  n.setAttribute('transform','translate(0 '+(-first*rowH)+')');
 }));
 return {a,t:{...t,n:body},placeRow};
}
SCENES.L08=scene('오차 = 실제값 - 예측값',o=>{
 const {a,t,placeRow}=errorLayout(o),bars=errors(a);plottedDots(a);fit(a);
 const {at,show,animate,c}=o;
 const first=at('이십 도'),others=at('같은 방법으로'),cancel=at('그냥 더하면');
 const cues=[first,others,at('플러스 사'),at('마이너스 오',2),at('플러스 삼',2)];
 bars.forEach((n,i)=>{
  const y1=a.Y(data[i][1]),y2=a.Y(4*data[i][0]-28),dx=a.X(25)-a.X(data[i][0]);
  animate(q=>{
   const u=E.ease(E.prog(q,cues[i],.42)),k=E.ease(E.prog(q,cancel,.78));
   n.setAttribute('y1',E.lerp(y2,E.lerp(y1,a.Y(72)-(y2-y1)*.34,k),u));
   n.setAttribute('y2',E.lerp(y2,a.Y(72),k));n.setAttribute('transform','translate('+(dx*k)+' 0)');
   n.setAttribute('opacity',u*(1-E.prog(q,cancel+.54,.29)));
  });
  t.cells[i].forEach((n,j)=>j===4?n.setAttribute('opacity',0):show(n,cues[i]));
 });
 t.cells[5].forEach((n,j)=>j===4?n.setAttribute('opacity',0):show(n,j===3?'영이에요':0));
 if(placeRow){
  const shifts=[cues[3],cues[4],at('영이에요')];
  animate(q=>placeRow(shifts.filter(t=>q>=t).length));
 }
 o.pulse(t.highlight(5,3,C.r),'영이에요');
},2,'오차 = 실제값 - 예측값',{height:674});
SCENES.L09=scene('그래서 제곱해서 더해요',o=>{
 const {a,t,placeRow}=errorLayout(o,true),bars=errors(a),sq=squares(a);fit(a);plottedDots(a);
 const st=o.at('제곱해서'),cues=['구 이십오','이십오 십육','십육 이십오','이십오 구','구를 더하면'];
 o.animate(q=>{
  const u=E.ease(E.prog(q,st,.78));
  bars.forEach(n=>n.setAttribute('opacity',u*(1-u)*2));
  sq.forEach((n,i)=>{
   const size=Math.abs(a.Y(data[i][1])-a.Y(data[i][1]-residual[i]));
   n.setAttribute('width',size*u);n.setAttribute('opacity',u);
  });
 });
 t.cells.forEach((row,i)=>o.show(row[4],i===5?'팔십사예요':cues[i]));
 o.pulse(t.highlight(5,4,C.r),'팔십사예요');
 if(placeRow){
  const shifts=[cues[3],cues[4],'팔십사예요'].map(cue=>o.at(cue));
  o.animate(q=>placeRow(q<st?3:shifts.filter(t=>q>=t).length));
  o.hide(t.n,'최소제곱법이라고',.20);
 }
 o.show(message(o.p,o.c.long?236:90,o.c.long?679:511,o.c.long?560:620,o.c.long?45:68,'최소제곱법 · 1805년 르장드르',C.r,light.r,o.c.long?33:34),o.at('최소제곱법이라고')+(o.c.long?0:.24));
},2,'오차 = 실제값 - 예측값',{height:674});
SCENES.L10=scene('평균점에 꽂고 돌려 보기',o=>{
 const a=graph(o.p,126,193,625,378,{outsideTicks:o.c.long,axisNameOffset:o.c.long?68:80});
 const b=graph(o.p,920,193,510,378,{xrange:[3,5],yrange:[70,175],xt:[3,4,5],yt:[84,152],names:['기울기','오차 제곱합'],axisLabels:o.c.long,outsideTicks:o.c.long});
 const errs=errors(a),ln=fit(a);plottedDots(a);o.show(star(a.plot,a.X(25),a.Y(72)),'핀으로 꽂고');
 const vals=Array.from({length:51},(_,i)=>3+i/25);
 el('polyline',{points:vals.map(m=>b.X(m)+','+b.Y(84+68*(m-4)**2)).join(' '),fill:'none',stroke:C.gray,'stroke-width':6},b.plot);
 const marker=dot(b.plot,b.X(4),b.Y(84),13,C.r);
 const v1=label(o.p,420,o.c.long?717:665,'기울기 4.00',o.c.long?38:44,C.g),v2=label(o.p,1175,o.c.long?717:665,'오차 제곱합 84',o.c.long?38:44,C.r);
 const t3=o.at('기울기 삼이면'),t5=o.at('기울기 오여도'),t4=o.at('기울기 사일 때'),shift=o.at('위아래로 옮기면'),back=o.at('그래서 위아래');
 const shiftDuration=.65;
 o.animate(t=>{
  const m=4-E.ease(E.prog(t,t3,.85))+2*E.ease(E.prog(t,t5,1.05))-E.ease(E.prog(t,t4,.86));
  const d=8*(E.ease(E.prog(t,shift,shiftDuration))-E.ease(E.prog(t,back,shiftDuration)));
  const scoreVisibility=o.c.long&&t>=shift&&t<back+shiftDuration?'hidden':'visible';
  marker.setAttribute('visibility',scoreVisibility);
  v2.setAttribute('visibility',scoreVisibility);
  refit(ln,a,m,72-25*m+d);
  errs.forEach((n,i)=>n.setAttribute('y2',a.Y(72+m*(data[i][0]-25)+d)));
  const ss=84+68*(m-4)**2;marker.setAttribute('cx',b.X(m));marker.setAttribute('cy',b.Y(ss));
  v1.textContent='기울기 '+m.toFixed(2);v2.textContent='오차 제곱합 '+Math.round(ss);
 });
});
SCENES.L11=scene('평균점 찍기',o=>{
 const {p,c,show,at,animate}=o,a=c.long?graph(p,322,352,902,268,{outsideTicks:true,outsideTickOffset:36,outsideTickSize:30,xTitleOffset:74,xTitleSize:30}):graph(p,132,270,608,286,{portrait:true,axisLabels:true,outsideTicks:true,outsideTickOffset:30,outsideTickSize:30,xTitleOffset:30,xTitleSize:28,xTitleEnd:786});
 plottedDots(a);
 const xText=c.long?770:410;
 show(label(p,xText,c.long?142:110,'(20 + 22 + 25 + 28 + 30) ÷ 5',c.long?43:37,C.b),'기온 다섯 개를');
 show(label(p,xText,c.long?195:154,'= 125 ÷ 5 = 25   ·   x̄',40,C.b),'이십오예요');
 show(label(p,xText,c.long?247:198,'(55 + 55 + 76 + 79 + 95) ÷ 5',c.long?43:37,C.o),'판매량을');
 show(label(p,xText,c.long?301:242,'= 360 ÷ 5 = 72   ·   ȳ',40,C.o),'칠십이예요');
 show(means(a,true,false),'이십오예요');show(means(a,false,true),'칠십이예요');
 show(star(a.plot,a.X(25),a.Y(72),22),'별을 찍어요');show(message(p,c.long?990:204,c.long?685:608,c.long?424:412,c.long?30:44,'평균점 (25, 72)',C.p,light.p,c.long?26:38),'평균점 이십오');
 const ln=fit(a,3.1);const st=at('반드시 이 점을');animate(t=>{trace(ln,a,t,st);if(t>st+1)ln.setAttribute('opacity',1-.65*E.prog(t,st+1,.65));});
},3,'',{height:668});
function sharedDelta(o){
 const {p}=o,a=graph(p,130,192,625,310,{outsideTicks:o.c.long,axisNameOffset:o.c.long?70:80}),t=deltaTable(p,818,157,666,73);
 centerTableCells(t);
 const areas=data.map((_,i)=>i===2?null:area(a,i));
 means(a);star(a.plot,a.X(25),a.Y(72));
 const arrows=data.map((_,i)=>[delta(a,i,'x',i===1?13:i===3?-12:0),delta(a,i,'y',i===1?13:i===3?-12:0)]);
 plottedDots(a);
 return {a,t,areas,arrows};
}
const setOpacity=(node,value)=>node&&node.setAttribute('opacity',value);
function runDelta(o,part){
 const {a,t,areas,arrows}=sharedDelta(o),{at,show,animate,pulse,p}=o;
 const productCues=part===13?[at('팔십오예요'),...Array.from({length:4},(_,i)=>at('모두 더하면')+i*.15)]:[];
 const squareCues=part===14?['이십오 구','구 영','영 구','구 이십오','이십오를 더하면']:[];
 t.cells.forEach((row,i)=>row.forEach((n,j)=>{
  if(j===0)return;
  if(j<=2){
   if(part!==12||i===5)return;
   show(n,i===0?'마이너스 십칠':at('나머지 점도')+(i-1)*.48);
  }
  if(j===3){
   if(part===12)setOpacity(n,0);
   if(part===13)show(n,i===5?'이백칠십이예요':productCues[i]);
  }
  if(j===4){
   if(part!==14)setOpacity(n,0);
   else show(n,i===5?'육십팔이에요':squareCues[i]);
  }
 }));
 arrows.forEach((pair,i)=>pair.forEach((n,j)=>{
  if(part!==12){if(part===13)o.hide(n,'칸의 넓이예요');else setOpacity(n,0);return;}
  show(n,i===0?(j===0?'옆으로 떨어진 만큼이':'만큼이 세로 차예요'):at('나머지 점도')+(i-1)*.48+j*.15);
 }));
 areas.forEach((n,i)=>{
  if(!n)return;
  if(part===12)setOpacity(n,0);
  if(part===13){
   const st=i===0?at('칸의 넓이예요'):productCues[i];
   const [x,y]=data[i],height=Math.abs(a.Y(y)-a.Y(72));
   animate(q=>{const u=E.ease(E.prog(q,st,.4));n.setAttribute('opacity',u);n.setAttribute('height',height*u);if(y>72)n.setAttribute('y',a.Y(72)-height*u);});
  }
  if(part===14)animate(q=>n.setAttribute('opacity',1-.72*E.prog(q,at('퍼져 있는지를'),.48)));
 });
 if(part===12){
  show(label(p,448,671,'왼쪽·아래는 -, 오른쪽·위는 +',38,C.pt),'부호를 꼭');
  [0,1].forEach(i=>[1,2].forEach(j=>pulse(t.highlight(i,j,j===1?C.b:C.o),'부호를 꼭')));
 }
 if(part===13){
  [[a.x+42,a.y+38,'-'],[a.x+a.w-42,a.y+38,'+'],[a.x+42,a.y+a.h-23,'+'],[a.x+a.w-42,a.y+a.h-23,'-']].forEach(([x,y,s])=>show(label(a.root,x,y,s,45,s==='+'?C.t:C.r),'오른쪽 위나'));
  show(label(p,1130,721,'85 + 51 + 0 + 21 + 115 = 272',39,C.t),'이백칠십이예요');
 }
 if(part===14){
  const st=at('퍼져 있는지를');
  diffs.forEach(([dx],i)=>{
   const y=a.y+a.h+(o.c.long?121+23*i:74+31*i),x0=a.X(25),x=a.X(25+dx),n=line(a.root,x0,y,x0,y,C.b,6);
   const scale=label(a.root,x+(dx<0?-30:30),y+10,signed(dx),29,C.b);
   animate(q=>{const u=E.ease(E.prog(q,st+.14*i,.5));n.setAttribute('x2',E.lerp(x0,x,u));n.setAttribute('opacity',u);scale.setAttribute('opacity',u);});
  });
  [3,4].forEach(j=>show(t.highlight(5,j),'두 합이'));
 }
}
SCENES.L12=scene('가로 차와 세로 차 재기',o=>runDelta(o,12),4,'평균점에서 잰 가로 차와 세로 차');
SCENES.L13=scene('가로 차 × 세로 차는 칸의 넓이',o=>runDelta(o,13),4,'평균점에서 잰 가로 차와 세로 차');
SCENES.L14=scene('가로 차²는 옆으로 퍼진 정도',o=>runDelta(o,14),4,'평균점에서 잰 가로 차와 세로 차');
SCENES.L15=scene('왜 나누면 기울기가 될까요?',o=>{
 const {p,at,show,animate}=o,a=graph(p,129,218,625,385,{outsideTicks:true});means(a);
 const nums=['3.40','5.67','2.33','4.60'],ids=[0,1,3,4];
 const pts=plottedDots(a);star(a.plot,a.X(25),a.Y(72),20);
 const rays=ids.map(i=>{const n=line(a.plot,a.X(25),a.Y(72),a.X(data[i][0]),a.Y(data[i][1]),C.o,6);n.setAttribute('data-weight-ray',i);return n;});
 rays.forEach(n=>show(n,'선을 그으면'));
 ids.forEach((i,j)=>{
  const [x,y]=data[i],off=[[-43,-25],[62,35],[8,90],[53,16]][j];
  const note=label(a.root,a.X(x)+off[0],a.Y(y)+off[1],nums[j],36,C.o);note.setAttribute('data-weight-number',i);
  show(note,['삼 점 사','오 점 육칠','이 점 삼삼','사 점 육'][j]);
 });
 const zero=g(a.root),zx=a.X(25)-101,zy=a.Y(76)-78;
 label(zero,zx,zy,'가로 차 0',33,C.p);
 label(zero,zx,zy+37,'→ 무게 0',33,C.p);
 const leader=line(zero,zx+59,zy+50,a.X(25)-7,a.Y(76)-13,C.p,3);
 leader.dataset.zeroPointLeader='';
 show(zero,'가로 차의 제곱');
 label(p,1130,175,'무게 준 평균',46,C.t,'middle',800);
 const terms=['3.40 × 25 = 85','5.67 × 9 ≈ 51','2.33 × 9 ≈ 21','4.60 × 25 = 115'];
 terms.forEach((s,i)=>{
  const row=g(p),y=208+i*93,mass=i===0||i===3?25:9,ww=mass===25?64:43;
  rect(row,826,y,641,80,light.o,'#f1d7ba');label(row,865,y+52,signs[ids[i]],34,C.o);
  label(row,1110,y+53,s,44,C.k);rect(row,1375-ww/2,y+41-ww/2,ww,ww,C.o,'none',9);
  label(row,1375,y+53,mass,30,'#fff','middle',800);
  const st=at('더 큰 무게를')+i*.23;
  animate(t=>{const u=E.ease(E.prog(t,st,.43));row.setAttribute('opacity',u);row.setAttribute('transform','translate(0 '+(-21*(1-u))+')');});
 });
 show(message(p,840,600,606,84,'합 272 · 무게 합 68',C.t,light.t,45),'가로 차의 제곱');
 const wobble=at('흔들려도');
 animate(t=>{
  const q=E.clamp((t-wobble)/2.2),dy=18*Math.sin(q*Math.PI*4)*Math.sin(Math.PI*q);
  [1,4].forEach(i=>{ const y=a.Y(data[i][1])+dy;pts[i].setAttribute('cy',y);rays[ids.indexOf(i)].setAttribute('y2',y); });
 });
});
SCENES.L16=scene('기울기 공식',o=>{
 const {p,c,at,show,pulse,animate}=o;
 const x=c.long?478:254,formula=g(p),y=c.long?146:113;
 label(formula,x-(c.long?278:167),y+48,'a =',c.long?53:40,C.k);
 label(formula,x+22,y,'Σ(x - x̄)(y - ȳ)',c.long?55:39,C.k);
 line(formula,x-(c.long?188:128),y+25,x+(c.long?235:172),y+25,C.k,4);
 label(formula,x+22,y+71,'Σ(x - x̄)²',c.long?55:39,C.k);
 const oral=g(p),oralX=c.long?125:42,oralY=c.long?249:204,oralW=c.long?710:444,oralH=c.long?70:53;
 message(oral,oralX,oralY,oralW,oralH,'가로 차 × 세로 차의 합',C.t,light.b,c.long?39:32);
 message(oral,oralX,oralY+oralH+10,oralW,oralH,'÷ 가로 차²의 합',C.b,light.k,c.long?39:32);
 show(oral,'말로 바꾸면');
 const products=diffs.map(([dx,dy],i)=>[signs[i],signed(dx),signed(dy),dx*dy,dx*dx]);
 const table=c.long?grid(p,894,136,595,72,[.11,.19,.19,.30,.21],
   ['날','가로 차','세로 차','가로×세로','가로 차²'],[...products,['합','','',272,68]],
   {accents:[C.k,C.b,C.o,C.t,C.b]}):grid(p,520,113,263,61,[.56,.44],['가로×세로','가로 차²'],diffs.map(([dx,dy])=>[dx*dy,dx*dx]).concat([[272,68]]),{font:34,headerFont:28,accents:[C.t,C.b]});
 centerTableCells(table);
 const iNum=c.long?3:0,iDen=c.long?4:1;
 pulse(table.highlight(5,iNum),'곱하기 세로 차의 합을');
 pulse(table.highlight(5,iDen),'제곱의 합으로');
 const paths=g(p),bottom=table.y+7*table.rowH,tableX=table.edges[0];
 const pathsForSums=[iNum,iDen].map((col,j)=>{
  const x=(table.edges[col]+table.edges[col+1])/2;
  const low=bottom+12+j*18;
  const gutter=tableX-(j===0?12:32);
  const y=oralY+oralH/2+j*(oralH+10);
  const goal=oralX+oralW+8,color=j?C.b:C.t;
  const d='M'+x+' '+(bottom+4)+'V'+low+'H'+gutter+'V'+y+'H'+(goal+13);
  const path=el('path',{d,fill:'none',stroke:color,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round','data-sum-transfer':j},paths);
  el('polygon',{points:goal+','+y+' '+(goal+14)+','+(y-7)+' '+(goal+14)+','+(y+7),fill:color},paths);
  return path;
 });
 show(paths,'나누기만');o.hide(paths,'육십팔은 사예요');
 const tokens=['272','68'].map((value,j)=>label(p,0,0,value,c.long?35:31,j?C.b:C.t));
 const st=at('나누기만');
 animate(q=>tokens.forEach((n,j)=>{
  const elapsed=q-st-j*.34,u=E.ease(E.prog(elapsed,0,.81)),route=pathsForSums[j];
  const point=route.getPointAtLength(route.getTotalLength()*u);
  n.setAttribute('x',point.x-17);n.setAttribute('y',point.y+(j?14:-10));
  n.setAttribute('opacity',point.x<=tableX-7&&elapsed>0&&elapsed<.82?.85*Math.sin(Math.PI*E.prog(elapsed,0,.82)):0);
 }));
 show(message(p,c.long?144:52,c.long?439:397,c.long?670:421,c.long?103:74,'272 ÷ 68 = 4',C.t,light.t,c.long?66:53),'육십팔은 사예요');
 const eq=g(p),cy=c.long?625:610,cx=c.long?385:294;
 label(eq,cx-135,cy,'판매량 =',c.long?45:39,C.k);
 const multiplier=label(eq,cx+(c.long?179:137),cy,'× 기온',c.long?45:39,C.k);
 if(c.long)multiplier.dataset.formulaMultiplier='';
 equationChip(eq,cx+(c.long?278:255),cy-47,109,'?',C.t);
 const cover=equationChip(eq,cx+4,cy-47,84,'?',C.t);
 const answer=equationChip(eq,cx+4,cy-47,84,'4',C.g);
 if(c.long){cover.dataset.formulaCover='';answer.dataset.formulaAnswer='';}
 show(eq,'기온이 일 도');
 const end=at('나왔어요');
 animate(q=>{const u=E.ease(E.prog(q,end,.48));cover.setAttribute('opacity',u<.5?1-2*u:0);answer.setAttribute('opacity',u>=.5?2*u-1:0);});
},4);
SCENES.L17=scene('절편을 구하고 직선 긋기',o=>{
 const {p,show,at,animate}=o,a=graph(p,899,232,509,355,{outsideTicks:true});
 label(p,462,156,'b = ȳ - a × x̄',54,C.k);
 label(p,462,225,'절편 = 판매량 평균 - 기울기 × 기온 평균',38,C.k);
 show(message(p,112,261,636,71,'72 - 4 × 25 = -28',C.t,light.t,53),'칠십이 빼기');
 label(p,323,446,'판매량 = 4 × 기온',48,C.g);
 const answer=equationChip(p,590,401,170,'- 28',C.g),cover=equationChip(p,590,401,170,'?',C.t);
 const st=at('마이너스 이십팔이에요');animate(q=>{const u=E.ease(E.prog(q,st,.45));answer.setAttribute('opacity',u>=.5?2*u-1:0);cover.setAttribute('opacity',u<.5?1-2*u:0);});
 plottedDots(a,.42);means(a);
 star(a.plot,a.X(25),a.Y(72),22);
 const meanNote=label(p,1045,322,'① 평균점 (25, 72)',35,C.p,'middle',800);
 meanNote.setAttribute('data-fit-note','mean');
 line(p,1080,336,a.X(25)-12,a.Y(72)-27,C.p,2,'5 6');
 show(dot(a.plot,a.X(20),a.Y(52),12,C.o),'이십 오십이');
 const twentyNote=label(p,1140,552,'② (20, 52)',34,C.o);
 twentyNote.setAttribute('data-fit-note','twenty');
 show(twentyNote,'이십 오십이');
 show(line(p,a.X(20)+14,a.Y(52)+3,1050,545,C.o,2,'5 6'),'이십 오십이');
 const ruler=g(a.plot),x0=a.X(19),x1=a.X(31),y0=a.Y(48)+17,y1=a.Y(96)+17;
 line(ruler,x0,y0,x1,y1,'#e4cda4',26).setAttribute('data-ruler-line','');
 for(let i=1;i<14;i++){const u=i/14,x=E.lerp(x0,x1,u),y=E.lerp(y0,y1,u);line(ruler,x,y,x-7,y-7,'#896b45',2);}
 show(ruler,'자를 대고');o.hide(ruler,'이으면 돼요');
 const ln=fit(a),lnStart=at('이으면 돼요');ln.setAttribute('data-fitted-line','');animate(t=>trace(ln,a,t,lnStart,.9));
 show(dot(a.plot,a.X(30),a.Y(92),13,C.b),'이으면 돼요');
 show(label(p,1319,258,'확인 (30, 92)',33,C.b),'이으면 돼요');
 const hint=g(p);arrowTo(hint,894,564,858,578,C.o,4);label(hint,1153,715,'절편 -28은 0°C일 때라 그래프 밖',30,C.o);
 show(hint,'그래프 밖에');
 show(message(p,132,533,643,91,'오차 제곱합 84',C.r,light.r,54),'똑같아요');
},1);
SCENES.L18=scene('얼마나 잘 맞나 · RMSE',o=>{
 const {p,show,at,animate}=o,a=graph(p,923,189,484,389,{outsideTicks:true});
 const band=el('polygon',{fill:light.g,points:''},a.plot);fit(a);plottedDots(a);
 show(message(p,101,173,658,98,'84 ÷ 5 = 16.8',C.b,light.b,59),'다섯으로 나누면');
 show(label(p,425,310,'평균 제곱 오차',38,C.pt),'십육 점 팔');
 show(message(p,101,348,658,103,'√16.8 ≈ 4.1',C.t,light.t,60),'제곱근을');
 show(message(p,101,487,658,103,'RMSE ≈ 4.1',C.g,light.g,67),'사 점 일');
 const start=at('네 개 정도');
 animate(t=>{
  const d=4*E.ease(E.prog(t,start,.9));
  band.setAttribute('points',[[18,44+d],[32,100+d],[32,100-d],[18,44-d]].map(([x,y])=>a.X(x)+','+a.Y(y)).join(' '));
 });
 show(label(p,1165,710,'보통 4개 정도 차이',40,C.g,'middle',800),'네 개 정도');
});
SCENES.L19=scene('얼마나 잘 맞나 · 결정계수',o=>{
 const {p,show,at,animate}=o,left=g(p),right=g(p);
 const a=graph(left,157,215,510,193,{outsideTicks:true}),b=graph(right,903,215,510,193,{outsideTicks:true});
 label(left,412,152,'평균으로만',43,C.pt,'middle',800);
 label(right,1160,152,'직선으로',43,C.g,'middle',800);
 means(a,false,true);errors(a,0,72);plottedDots(a);fit(b);errors(b);plottedDots(b);
 show(left,'일흔두 개로만');show(right,'팔십사로 줄어요');
 show(label(left,413,542,'289 + 289 + 16 + 49 + 529 = 1,172',35,C.r),'천백칠십이예요');
 show(label(right,1158,554,'84',55,C.r),'팔십사로 줄어요');
 show(label(p,775,625,'R² = 1 - 84 ÷ 1,172 ≈ 0.93',59,C.t,'middle',800),'영 점 구삼');
 const meter=g(p);rect(meter,368,664,814,27,light.t,'none',13);
 const fill=rect(meter,368,664,0,27,C.t,'none',13),st=at('영 점 구삼');
 label(meter,333,691,'0',36,C.t);label(meter,1215,691,'1',36,C.t);
 show(meter,st);animate(t=>fill.setAttribute('width',814*.93*E.ease(E.prog(t,st,.85))));
 show(label(meter,1124,733,'93%',37,C.t,'middle',800),'구십삼 퍼센트');
});
SCENES.L20=scene('네 단계 한 장 정리',o=>{
 const {p,show,pulse}=o;
 const labels=['평균점 (25, 72)','가로 차·세로 차 표','272 ÷ 68 = 4','72 - 4 × 25 = -28'];
 const cues=['평균점을 찍고','가로 차와 세로 차를 재고','두 합을 나눠','평균점으로 절편을'];
 labels.forEach((s,i)=>{
  const n=g(p),y=139+102*i;
  rect(n,78,y,679,87,'#fff',C.border,16,2);pill(n,596,y+19,[3,4,4,1][i],126,50);
  label(n,122,y+56,signs[i],38,C.t);label(n,175,y+56,s,40,C.k,'start');
  show(n,cues[i]);pulse(rect(p,82,y+4,671,79,'none',C.t,13,5),cues[i]);
 });
 const a=graph(p,880,180,520,300,{outsideTicks:true});fit(a);plottedDots(a);
 label(p,1140,624,'판매량 = 4 × 기온 - 28',40,C.g,'middle',800);
 show(label(p,1140,680,'오차 제곱합 84',46,C.r,'middle',800),'오차 제곱합이 가장 작은');
 show(message(p,100,592,310,78,'경사하강법',C.t,light.t,37),'경사하강법과');
 show(message(p,421,592,335,78,'입력이 여러 개일 때',C.t,light.t,36),'입력이 여러 개일 때의');
 show(label(p,430,719,'설명란 블로그 글',36,C.t),'설명란의 블로그 글');
});
SCENES.S1A=scene('점과 직선의 오차',o=>{
 const a=fitMain(o),bars=errors(a);const dots=plottedDots(a),ln=fit(a);
 dots.forEach((n,i)=>o.show(n,o.at('점으로 찍고')+i*.1));
 const t=o.at('직선을 그었어요');o.animate(q=>trace(ln,a,q,t));
 bars.forEach((n,i)=>{
  const st=o.at('빨간 막대가')+i*.12,x=data[i][0],y=data[i][1],pred=4*x-28;
  o.animate(q=>{const u=E.ease(E.prog(q,st,.44));n.setAttribute('y1',a.Y(E.lerp(pred,y,u)));n.setAttribute('opacity',u);});
 });
 o.show(message(o.p,164,554,514,71,'다 더하면?',C.r,light.r,48),'다 더하면');
});
SCENES.S1E=scene('오차를 제곱해서 더하면',o=>{
 const a=graph(o.p,132,205,o.w-176,283,{axisLabels:true});squares(a);plottedDots(a);const n=fit(a),st=o.at('어떻게 한 번에');
 o.animate(t=>{const q=E.clamp((t-st)/.95);refit(n,a,4,-28+1.5*Math.sin(Math.PI*4*q)*Math.sin(Math.PI*q));});
 message(o.p,95,88,632,67,'오차 제곱합 84',C.r,light.r,46);
 o.show(message(o.p,128,557,564,72,'더 작은 직선은?',C.t,light.t,44),'구할까요');
});
SCENES.S2A=scene('어떤 직선이 가장 잘 맞을까요?',o=>{
 const a=fitMain(o);plottedDots(a).forEach((n,i)=>o.show(n,o.at('점으로 찍었어요')+.11*i));
 const lines=[3.15,4.83,3.76].map((m,i)=>fit(a,m,72-25*m+(i-1)*5,C.gray,5));
 const st=o.at('막막하죠'),end=o.at('아무 데나');
 o.animate(t=>lines.forEach((n,i)=>{
  const q=E.clamp((t-st)/2.5),m=[3.15,4.83,3.76][i]+.23*Math.sin((q+i)*Math.PI*3)*Math.sin(q*Math.PI);
  refit(n,a,m,72-25*m+(i-1)*5+3*Math.sin(q*Math.PI));
  n.setAttribute('opacity',E.prog(t,st-i*.15,.35)*(1-.83*E.prog(t,end,.5)));
 }));
 o.show(message(o.p,60,555,700,74,'아무 데나 지나지 않아요',C.t,light.t,42),'아무 데나');
});
function shortEndingGraph(o) {
 if(o.c.long)return fitMain(o);
 return graph(o.p,132,139,o.w-176,342,{
  axisLabels:true,outsideTicks:true,outsideTickOffset:38,outsideTickSize:30,
  xTitleOffset:38,xTitleSize:28,xTitleEnd:606,
 });
}
SCENES.S2E=scene('한 점은 이미 정해졌어요',o=>{
 const a=shortEndingGraph(o);means(a);plottedDots(a);const n=fit(a,4);star(a.plot,a.X(25),a.Y(72),24);
 const st=o.at('얼마나 기울여야');
 o.animate(t=>{const u=E.clamp((t-st)/1.55);refit(n,a,4+Math.sin(2*Math.PI*u)*Math.sin(Math.PI*u)*.72);});
 o.show(message(o.p,178,551,470,75,'기울기 ?',C.t,light.t,48),'얼마나 기울여야');
});
SCENES.S3A=scene('표에 생긴 두 합',o=>{
 const a=graph(o.p,132,66,579,286,{portrait:true,axisLabels:true,outsideTicks:true,outsideTickOffset:28,outsideTickSize:30,xTitleOffset:28,xTitleSize:28,xTitleEnd:755});
 const st=o.at('가로 차와 세로 차를'),fill=o.at('표를 채웠더니');
 [0,1,3,4].forEach((i,k)=>o.show(area(a,i),st+.17*k));
 means(a);plottedDots(a);star(a.plot,a.X(25),a.Y(72),18);
 const t=grid(o.p,44,399,736,37,[.11,.19,.19,.30,.21],['날','가로 차','세로 차','가로×세로','가로 차²'],diffs.map(([dx,dy],i)=>[signs[i],signed(dx),signed(dy),dx*dy,dx*dx]).concat([['합','','',272,68]]),{font:32,headerFont:32,accents:[C.k,C.b,C.o,C.t,C.b]});
 centerTableCells(t);
 t.cells.forEach((row,i)=>row.forEach(n=>o.show(n,i===5?'이백칠십이와':fill+i*.13)));
 [3,4].forEach(j=>{
  const sum=t.highlight(5,j);
  sum.setAttribute('stroke-width',2);
  sum.setAttribute('fill',light.t);
  t.n.insertBefore(sum,t.cells[5][j]);
  o.show(sum,'이백칠십이와');
 });
},0,'',{height:685,top:0,headingY:48,headingSize:30});
SCENES.S3E=scene('기울기 다음은 어디일까요?',o=>{
 const a=shortEndingGraph(o);means(a);plottedDots(a);star(a.plot,a.X(25),a.Y(72),22);
 const n=fit(a),st=o.at('어디에 그어야');
 o.animate(t=>{const q=E.clamp((t-st)/1.9);refit(n,a,4,-28+8*Math.sin(q*Math.PI*2)*Math.sin(q*Math.PI));});
 o.show(message(o.p,84,553,652,76,'판매량 = 4 × 기온 + ?',C.g,light.g,45),'어디에 그어야');
});
for(const id of ['S1C','S1D','S2C','S2D','S3C','S3D']) SCENES[id]={init(){},frame(){}};
})();
