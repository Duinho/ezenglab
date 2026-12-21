// 그림과 색은 블로그 계산편의 점수·확률·벌점 구성과 맞춥니다.
const SCENES = {L02: INTRO, L16: OUTRO};
(() => {
const BLUE='#3a6db5', GREEN='#14936a', RED='#d1495b', ORANGE='#e07b1f', TEAL='#00798c';
const INK='#333', GRAY='#66727b', GRID='#d8e5df', WHITE='#fff';
const PALE_BLUE='#e2ebf7', PALE_GREEN='#e3f4ec', PALE_RED='#fbe4e8', PALE_ORANGE='#fdeedd';
const COLORS=[BLUE,GREEN,RED], TINTS=[PALE_BLUE,PALE_GREEN,PALE_RED];
const NO=[20,22,24,25,26,27,28], YES=[26,28,29,30,32];
const svg=(tag,attrs,parent)=>el(tag,attrs,parent);
const group=p=>svg('g',{},p);
const rect=(p,x,y,width,height,fill,stroke='none',rx=0)=>svg('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':3},p);
const dot=(p,cx,cy,r,fill)=>svg('circle',{cx,cy,r,fill,stroke:WHITE,'stroke-width':3},p);
const line=(p,x1,y1,x2,y2,stroke=INK,dash='',width=3)=>svg('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash,'stroke-linecap':'round'},p);
const path=(p,d,stroke,fill='none',width=5)=>svg('path',{d,fill,stroke,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round'},p);
function label(p,x,y,text,size=32,fill=INK,anchor='middle'){
 const width=Number(p.closest('svg')?.getAttribute('width'));
 const minimum=width===820?35:30;
 return svg('text',{x,y,text,fill,'font-size':Math.max(size,minimum),'font-weight':800,'text-anchor':anchor},p);
}
const sig=(x,c=0,k=1)=>100/(1+Math.exp(-k*(x-c)));
const arrowLine=(p,x,y,x2,y2,color=GRAY)=>arrow(p,x,y,x2,y2,color,4)(1);
const clean=s=>String(s).replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();

function timing(c,phrase,fallback){
 if(typeof phrase==='number')return phrase;
 const wanted=clean(phrase);
 const words=c.words.map(w=>clean(w.text)).join('');
 const index=words.indexOf(wanted);
 if(index>=0){
  let end=0;
  for(const word of c.words){
   end+=clean(word.text).length;
   if(end>index)return Math.max(0,word.start-.04);
  }
 }
 return c.dur*fallback;
}
function frame(title, draw, concept=0, shortRaised=false, shortHeight=668, shortBadgeY=96, centerBadge=false){
 return {init(c){
  const w=c.long?1520:820,h=c.long?750:shortRaised?shortHeight:650;
  const p=svg('svg',{class:'abs',width:w,height:h,viewBox:'0 0 '+w+' '+h,
   style:{left:c.long?'200px':'20px',top:c.long?'86px':shortRaised?'2px':'12px'}},c.stage);
  rect(p,8,8,w-16,h-16,WHITE,'#c9dfd0',26);
  rect(p,16,16,w-32,72,'#ecf6f0','none',20);
  label(p,w/2,66,title,c.long?44:38);
  if(concept)badge(p,c.long?43:w-152,c.long?29:shortBadgeY,concept,centerBadge);
  this.actions=[];
  const step=(phrase,f,fraction=.4,d=.45)=>{
   const start=timing(c,phrase,fraction);
   this.actions.push(t=>f(E.ease(E.prog(t,start,d))));
  };
  const show=(node,phrase,fraction=.4)=>{step(phrase,u=>node.setAttribute('opacity',u),fraction);return node;};
  draw({p,w,h,c,long:c.long,step,show});
 },frame(c,t){for(const f of this.actions)f(t);}};
}
function badge(p,x,y,n,centered){
 const g=group(p);
 const width=121,height=centered?62:39;
 const middle=y+39/2;
 rect(g,x,middle-height/2,width,height,COLORS[n-1],'none',centered?height/2:19);
 const text=label(g,x+(centered?width/2:60),centered?middle:y+28,'개념 '+n,25,WHITE);
 if(centered)text.setAttribute('dominant-baseline','central');
 return g;
}
function card(p,x,y,w,h,fill=WHITE,stroke=GRID){
 const g=group(p);
 rect(g,x,y,w,h,fill,stroke,16);
 return g;
}
function textCard(p,x,y,w,h,text,color=TEAL,fill=PALE_GREEN,size=31){
 const g=card(p,x,y,w,h,fill,color);
 label(g,x+w/2,y+h/2+size*.34,text,size,color);
 return g;
}
// 위·아래 첨자는 글리프 대신 보통 숫자나 글자를 별도의 높이에 놓습니다.
function power(p,x,y,before,exp,after,size=34,color=INK){
 const text=label(p,x,y,'',size,color);
 svg('tspan',{text:before},text);
 svg('tspan',{text:exp,dy:-size*.43,'font-size':size*.66},text);
 svg('tspan',{text:after,dy:size*.43},text);
 return text;
}
function weighted(p,x,y){
 const text=label(p,x,y,'',32,BLUE);
 const parts=[['점수 = a',0,32],['1',10,21],['x',-10,32],['1',10,21],[' + a',-10,32],
 ['2',10,21],['x',-10,32],['2',10,21],[' + … + b',-10,32]];
 for(const [value,dy,size] of parts)svg('tspan',{text:value,dy,'font-size':size},text);
}
function axes(p,x,y,w,h,{lo=18,hi=34,max=100,xt=[20,24,28,32],yt=[0,50,100],xtitle='기온(°C)',ytitle='확률',percent=true,axisBelow=false,axisLift=0,axisTitleGap=13,axisTitleX,axisHeaderGap=15,centerYTicks=false,insideYTitle=false,measurePlot=false}={}){
 const g=group(p), X=v=>x+w*(v-lo)/(hi-lo), Y=v=>y+h*(1-v/max);
 const plot=rect(g,x,y,w,h,'#f8fcf9','none',12);
 if(measurePlot)plot.setAttribute('data-review-role','main-plot');
 const guides=group(g);guides.setAttribute('class','grid');
 for(const v of yt){
  line(guides,x,Y(v),x+w,Y(v),GRID);
  const tick=label(g,x-19,Y(v)+(centerYTicks?0:4),v+(percent?'%':''),22,GRAY,'end');
  if(centerYTicks)tick.setAttribute('dominant-baseline','central');
 }
 const temperatureAxis=xtitle==='기온(°C)' && ['확률','강수확률'].includes(ytitle);
 const tickY=y+h+46-axisLift;
 for(const v of xt){
  line(guides,X(v),y,X(v),y+h,GRID);
  label(g,X(v),tickY,String(v),23,GRAY);
 }
 line(g,x,y,x,y+h,INK);line(g,x,y+h,x+w,y+h,INK);
 if(temperatureAxis){
  const yy=y+h/2;
  const short=Number(g.closest('svg').getAttribute('width'))===820;
  const xx=x-(short?135:120);
  const title=label(g,xx,yy,ytitle,32,TEAL);
  title.setAttribute('dominant-baseline','central');
  title.setAttribute('transform','rotate(-90 '+xx+' '+yy+')');
  label(g,short?Math.min(790,x+w+125):x+w,short?tickY+4:y+h+82,xtitle,32,GRAY,'end');
 }else{
  label(g,insideYTitle?x+80:x,insideYTitle?y+67:y-axisHeaderGap,ytitle,24,TEAL,'start');
  if(xtitle)label(g,axisTitleX??(x+w+(axisBelow?109:0)),axisBelow?tickY+axisTitleGap:y-axisHeaderGap,xtitle,22,GRAY,'end');
 }
 const layer=group(g);layer.setAttribute('data-review-role','main-graphic');
 return {g,layer,x,y,w,h,lo,hi,max,X,Y};
}
function curve(g,fn,color=GREEN,from=g.lo,to=g.hi){
 const coords=Array.from({length:91},(_,i)=>{
  const t=from+(to-from)*i/90;
  return g.X(t).toFixed(1)+','+g.Y(fn(t)).toFixed(1);
 });
 return path(g.layer,'M'+coords.join('L'),color,'none',5);
}
function days(g){
 const points=[];
 for(const [data,pct,col] of [[NO,0,BLUE],[YES,100,ORANGE]]){
  for(const value of data)points.push({value,pct,node:dot(g.layer,g.X(value),g.Y(pct),8,col)});
 }
 return points;
}
function reference(g,x,y,text,color=TEAL,down=false){
 const layer=group(g.g);
 line(layer,g.X(x),g.Y(0),g.X(x),g.Y(y),color,'9 7',3);
 line(layer,g.x,g.Y(y),g.X(x),g.Y(y),color,'9 7',3);
 dot(layer,g.X(x),g.Y(y),10,color);
 label(layer,g.X(x)+22,g.Y(y)+(down?33:-18),text,27,color,'start');
 return layer;
}
function panelRows(o,x,y,w,rows,height=69,padding=22){
 const box=card(o.p,x,y,w,rows.length*height+padding);
 rows.forEach(({content,cue,color=INK,at=.2,size=32},i)=>{
  const yy=y+15+(i+1)*height;
  const item=group(box);
  if(typeof content==='function')content(item,x+w/2,yy-17,size);
  else label(item,x+w/2,yy-17,content,size,color);
  if(cue)o.show(item,cue,at);
 });
 return box;
}
function probabilityGraph(o,isTemperature=false,shortBounds=[174,145,507,290],axisTitleGap=13,shortAxis={}){
 const cfg=isTemperature?{axisLift:o.long?0:14}:{lo:-6,hi:6,xt:[-6,-4,-2,0,2,4,6],xtitle:'점수 z',axisBelow:!o.long};
 cfg.measurePlot=!o.long;
 if(!o.long)Object.assign(cfg,{axisTitleGap},shortAxis);
 const dims=o.long?[165,215,550,324]:shortBounds;
 const g=axes(o.p,...dims,cfg);
 curve(g,t=>sig(t,isTemperature?27:0));
 return g;
}
function dial(p,x,y,text,color,angle){
 const g=group(p);dot(g,x,y,28,'#f1f1f1');
 svg('circle',{cx:x,cy:y,r:28,fill:'none',stroke:color,'stroke-width':3},g);
 const arm=line(g,x,y,x,y-19,color,'',4);
 arm.setAttribute('transform','rotate('+angle+' '+x+' '+y+')');
 label(g,x,y+57,text,25,color);
 return g;
}

SCENES.L01=frame('로지스틱 회귀 계산편',o=>{
 const g=axes(o.p,180,195,770,378);
 curve(g,t=>sig(t,27));days(g);
 o.show(reference(g,29,sig(29,27),'88%',TEAL,true),'곡선 높이를 보고',.18);
 o.show(textCard(o.p,1010,249,357,98,'88% = ?',GREEN,'#d6eadf',48),'어떻게 계산할까요',.52);
 o.show(textCard(o.p,1010,388,357,91,'직접 계산해요',BLUE,'#d3e3f3',35),'직접 계산해',.72);
 o.step('눈으로 읽지 않아요',u=>g.g.setAttribute('opacity',1-u*.35),.45);
});
SCENES.L03=frame('기온을 확률로, 확률을 다시 기온으로',o=>{
 const entries=[['기온',GRAY,'#f1f1f1'],['점수',BLUE,PALE_BLUE],['확률',GREEN,PALE_GREEN]];
 for(const [i,[term,color,fill]] of entries.entries()){
  const x=156+i*386;
  const g=textCard(o.p,x,227,307,118,term,color,fill,46);
  if(i){o.show(g,i===1?'점수로 바꾸고':'확률로 바꾸는',.22+i*.10);arrowLine(o.p,x-63,286,x-13,286,color);}
 }
 o.show(textCard(o.p,187,438,735,77,'확률  →  기온',GRAY,'#f1f1f1',39),'거꾸로',.58);
 o.show(textCard(o.p,1003,438,343,77,'벌점으로 채점',RED,PALE_RED,39),'채점하는 법도',.74);
});
SCENES.L04=frame('오늘 쓸 열이틀 기록',o=>{
 const data=[['20 · 22 · 24 · 25°C','아니오'],['26°C','예 1일 · 아니오 1일'],['27°C','아니오'],['28°C','예 1일 · 아니오 1일'],['29 · 30 · 32°C','예']];
 const temps=[[20,22,24,25],[26],[27],[28],[29,30,32]];
 const g=axes(o.p,867,225,479,278);
 const points=days(g);
 const panel=card(o.p,100,182,612,411);
 label(panel,287,233,'기온',32);label(panel,536,233,'80개 넘게 팔렸나?',30);
 for(const [i,[temp,record]] of data.entries()){
  const y=266+i*60;
  const row=card(panel,125,y,558,52);
  label(row,287,y+36,temp,28);
  label(row,536,y+36,record,27,i===4?ORANGE:BLUE);
  const highlights=temps[i].map(t=>points.filter(x=>x.value===t)).flat().map(x=>dot(g.layer,g.X(x.value),g.Y(x.pct),10,x.pct?ORANGE:BLUE));
  o.step(['이십 도','이십육 도','이십칠 도','이십팔 도','이십구 도'][i],u=>{
   const opacity=Math.sin(Math.PI*u);
   row.firstChild.setAttribute('fill',opacity>.15?PALE_BLUE:WHITE);
   for(const d of highlights)d.setAttribute('opacity',opacity);
  },.18+i*.14,1.1);
 }
 textCard(o.p,1130,616,205,50,'예시 숫자',GRAY,'#f1f1f1',24);
});
SCENES.L05=frame('계산에 쓰는 세 가지 개념',o=>{
 const titles=['점수(로짓)','점수 → 확률','벌점으로 채점'];
 const opts=[{lo:-5,hi:5,max:10,xt:[],yt:[],xtitle:'기온',ytitle:'점수',percent:false},
 {lo:-5,hi:5,xt:[],yt:[],xtitle:'점수',ytitle:'확률'},
 {lo:.05,hi:1,max:4,xt:[],yt:[],xtitle:'정답에 준 확률',ytitle:'벌점',percent:false}];
 const detail=['지금은 기온 - 27','점수 0이면 50%','합이 가장 작은 곡선'];
 const formula=['점수 = a × 기온 + b',null,'벌점 = -ln(정답에 준 확률)'];
 const f=[v=>v+5,v=>sig(v),v=>-Math.log(v)];
 for(let i=0;i<3;i++){
  const x=95+i*449;
  const base=card(o.p,x,145,410,443);
  const g=group(base);
  badge(g,x+144,164,i+1);label(g,x+205,246,titles[i],37,COLORS[i]);
  const a=axes(g,x+49,294,311,131,{...opts[i],xtitle:''});
  curve(a,f[i],COLORS[i]);
  if(formula[i])label(g,x+205,526,formula[i],26);
  else power(g,x+205,526,'확률 = 1 ÷ (1 + e','-점수',')',26);
  label(g,x+205,566,detail[i],26,COLORS[i]);
  o.show(g,['개념 일','개념 이','개념 삼'][i],.15+i*.23);
 }
 label(o.p,o.w/2,664,'세 개념을 이으면 확률을 계산하고 곡선을 골라요',35,INK);
});
SCENES.L06=frame('네 컷으로 보는 계산 순서',o=>{
 const titles=['기온을 점수로','점수를 확률로','기준과 비교','벌점으로 곡선 고르기'];
 const cues=['첫째','둘째','셋째','넷째'];
 for(const [i,title] of titles.entries()){
  const x=120+(i%2)*659,y=150+Math.floor(i/2)*274;
  const outer=card(o.p,x,y,622,250);
  const page=group(outer);
  dot(page,x+54,y+55,26,[BLUE,GREEN,ORANGE,RED][i]);
  label(page,x+54,y+64,String(i+1),25,WHITE);
  label(page,x+311,y+64,title,35);
  if(i!==2)badge(page,x+474,y+24,i===3?3:i+1);
  if(i===0){label(page,x+310,y+139,'29°C',47);label(page,x+310,y+208,'점수 = 29 - 27 = 2',38,BLUE);}
  if(i===1){
   const g=axes(page,x+66,y+111,263,102,{lo:-5,hi:5,yt:[],xt:[],xtitle:'',ytitle:''});
   curve(g,t=>sig(t));dot(g.layer,g.X(2),g.Y(sig(2)),9,TEAL);
   power(page,x+465,y+150,'1 ÷ (1 + e','-2',')',28);label(page,x+465,y+205,'≈ 88%',37,GREEN);
  }
  if(i===2){label(page,x+310,y+140,'88% > 50%',44);label(page,x+310,y+207,'→ 예',38,ORANGE);}
  if(i===3){
   [['곡선 A','4.31'],['곡선 B','11.89'],['컴퓨터가 찾은 곡선','4.22']].forEach(([term,value],n)=>{
    label(page,x+57,y+126+n*44,term,27,n===2?RED:INK,'start');
    label(page,x+561,y+126+n*44,value,28,n===2?RED:INK,'end');
   });
  }
  o.show(page,cues[i],.18+i*.18);
 }
});
SCENES.L07=frame('기온을 점수로 바꿔요',o=>{
 const positions=[24,25,26,27,28,29,30], x=t=>170+(t-24)*180;
 const ruler=group(o.p);
 line(ruler,x(24),205,x(30),205,BLUE,'',5);
 for(const t of positions){
  const color=t===27?'#75529f':BLUE;
  dot(ruler,x(t),205,t===27?14:9,color);
  label(ruler,x(t),168,t+'°C',34,color);
  const v=t-27;
  label(ruler,x(t),258,v>0?'+'+v:String(v),33,color);
 }
 const contentMidY=(88+o.h-8)/2;
 const centeredOffset=()=>{
  const {y,height}=ruler.getBBox();
  return contentMidY-(y+height/2);
 };
 const moveRuler=(from,to,u)=>ruler.setAttribute('transform','translate(0 '+(from+(to-from)*u)+')');
 const rulerOnlyY=centeredOffset();
 const arrows=group(ruler);
 arrowLine(arrows,x(27)+15,307,x(29)-15,307,BLUE);
 const rightArrowY=centeredOffset();
 o.show(arrows,'두 칸 오른쪽이라',.26);
 o.step('두 칸 오른쪽이라',u=>moveRuler(rulerOnlyY,rightArrowY,u),.26);
 const back=group(ruler);arrowLine(back,x(27)-15,344,x(26)+15,344,BLUE);
 const bothArrowsY=centeredOffset();
 o.show(back,'한 칸 왼쪽이라',.38);
 o.step('한 칸 왼쪽이라',u=>{if(u>0)moveRuler(rightArrowY,bothArrowsY,u);},.38);
 o.step('두 손잡이를',u=>{if(u>0)moveRuler(bothArrowsY,34,u);},.50);
 o.show(dial(o.p,273,466,'반반 기온',BLUE,21),'두 손잡이를',.50);
 o.show(dial(o.p,508,466,'가파름',TEAL,-35),'두 손잡이를',.50);
 o.show(panelRows(o,667,402,725,[
  {content:'점수 = 가파름 × (기온 - 반반 기온)',cue:'가파름',at:.47,color:BLUE},
  {content:'점수 = a × 기온 + b',cue:'괄호를 풀면',at:.57,color:BLUE}]),'두 손잡이를',.50);
 o.show(textCard(o.p,128,605,1270,72,'컴퓨터 a ≈ 0.992, b ≈ -27.145    ·    이 강좌 a = 1, b = -27',BLUE,PALE_BLUE,35),'계수 에이는',.76);
},1);

function probFormula(p,x,y,size=36){return power(p,x,y,'확률 = 1 ÷ (1 + e','-점수',')',size,GREEN);}
SCENES.L08=frame('점수를 확률로 바꿔요',o=>{
 const graphHeading=134;
 const plotTop=154;
 const g=probabilityGraph(o,false,[174,plotTop,477,290],0,{
  axisHeaderGap:plotTop-graphHeading, axisTitleX:784, axisLift:4, centerYTicks:true
 });
 const x=o.long?826:85,y=o.long?245:503,w=o.long?574:650,h=o.long?78:43;
 o.show(probFormula(o.p,o.long?x+w/2:420,o.long?y-37:graphHeading,o.long?36:27),'식은 이래요',.12);
 if(o.long)o.show(textCard(o.p,978,608,268,45,'e ≈ 2.718',GRAY,'#f1f1f1',24),'인 자연상수',.25);
 else o.show(label(o.p,225,234,'e ≈ 2.718',24,GRAY,'start'),'인 자연상수',.25);
 panelRows(o,x,y,w,[
  {content:(p,xx,yy,sz)=>power(p,xx,yy,'① e','-2',' ≈ 0.135',sz),cue:'영 점 일삼오',at:.50,size:o.long?35:30},
  {content:'② 1 + 0.135 = 1.135',cue:'일 점 일삼오',at:.64,size:o.long?35:30},
  {content:'③ 1 ÷ 1.135 ≈ 0.88 = 88%',cue:'영 점 팔팔',at:.79,size:o.long?36:30,color:GREEN}
 ],h,o.long?22:17);
 o.show(reference(g,2,sig(2),'88%',TEAL,true),'영 점 팔팔',.79);
},2,true,680,106,true);
SCENES.L09=frame('왜 0%와 100% 사이일까요?',o=>{
 badge(o.p,o.long?43:o.w-152,29,2,!o.long);
 const g=probabilityGraph(o,false,[174,154,507,290],0,{axisTitleX:802});
 const x=o.long?826:84,y=o.long?245:503,w=o.long?580:652;
 probFormula(o.p,o.long?x+w/2:420,o.long?y-37:148,o.long?36:27);
 panelRows(o,x,y,w,[
  {content:'아주 크면   1 ÷ (1 + 0) → 100%',cue:'아주 크면',at:.21,size:o.long?34:26},
  {content:'아주 작으면   1 ÷ (아주 큰 수) → 0%',cue:'아주 작으면',at:.38,size:o.long?34:26},
  {content:'점수가 0이면   1 ÷ (1 + 1) → 50%',cue:'영이면',at:.57,size:o.long?34:26}
 ],o.long?76:43,o.long?22:17);
 const tip=dot(g.layer,g.X(0),g.Y(50),11,TEAL);
 o.step('아주 크면',u=>{tip.setAttribute('cx',g.X(5.8*u));tip.setAttribute('cy',g.Y(sig(5.8*u)));},.24,.76);
 const small=dot(g.layer,g.X(0),g.Y(50),11,TEAL);
 o.show(small,'아주 작으면',.41);
 o.step('아주 작으면',u=>{small.setAttribute('cx',g.X(-5.8*u));small.setAttribute('cy',g.Y(sig(-5.8*u)));},.41,.76);
 o.show(dot(g.layer,g.X(0),g.Y(50),11,GREEN),'영이면',.57);
 const invalid=group(g.g);
 // Keep the short-layout line inside the graph area.
 const extension=o.long?120:111;
 const end=o.long?4.8:-5.4+10.8*(extension+12)/132;
 const comparison=line(invalid,g.X(o.long?-4.8:-5.4),g.Y(-12),g.X(end),g.Y(extension),BLUE,'',4);
 if(!o.long)comparison.setAttribute('data-layout-role','line');
 o.show(invalid,'백이십 퍼센트',.83);
},0,true,680);
SCENES.L10=frame('거꾸로 풀기: 90%가 되는 기온',o=>{
 const geo=o.long?[873,270,470,266]:[167,126,467,290];
 const g=axes(o.p,...geo,{axisBelow:!o.long,axisLift:o.long?0:8,axisTitleGap:4,
  axisHeaderGap:o.long?25:15,measurePlot:!o.long});
 curve(g,t=>sig(t,27));if(o.long)days(g);
 const x=o.long?94:93,y=o.long?265:465,w=o.long?610:632;
 label(o.p,o.long?446:460,o.long?218:113,'점수 = ln(확률 ÷ (1 - 확률))',o.long?35:26,GRAY);
 panelRows(o,x,y,w,[
  {content:'① 오즈 = 0.9 ÷ 0.1 = 9',cue:'오즈를 구해요',at:.22,size:o.long?36:25},
  {content:'② 점수 = ln 9 ≈ 2.2',cue:'이 점 이',at:.52,size:o.long?36:25},
  {content:'③ 기온 = 27 + 2.2 ≈ 29.2°C',cue:'이십구 점 이',at:.68,size:o.long?35:25,color:GREEN}
 ],o.long?69:41,o.long?22:4);
 const odds=group(o.p);
 if(!o.long)odds.setAttribute('data-layout-role','shape');
 const width=o.long?35:10,start=o.long?272:660,barY=o.long?519:192;
 for(let i=0;i<10;i++)rect(odds,start+i*(width+3),barY,width,o.long?24:13,i===9?BLUE:ORANGE,'none',3);
 o.show(odds,'오즈를 구해요',.22);
 if(o.long){
  o.show(textCard(o.p,111,537,105,55,'ln',BLUE,PALE_BLUE,35),'엘엔 버튼이에요',.42);
  o.show(textCard(o.p,288,617,898,64,'로짓 = ln(오즈) · 1944년 버크슨 · 점수의 이름',GRAY,'#f1f1f1',33),'로짓이라고',.82);
 }else{
  o.show(textCard(o.p,684,222,72,49,'ln',BLUE,PALE_BLUE,35),'엘엔 버튼이에요',.42);
  const logit=card(o.p,93,600,632,54,'#f1f1f1',GRAY);
  label(logit,409,640,'로짓 = ln(오즈) · 1944년 버크슨',27,GRAY);
  o.show(logit,'로짓이라고',.82);
 }
 const result=reference(g,27+Math.log(9),90,'',RED);
 label(result,g.X(27+Math.log(9))+18,g.Y(90)+63,'29.2°C',25,RED,'start');
 o.show(result,'이십구 점 이',.68);
},2,true,680,106,true);
SCENES.L11=frame('정답에 준 확률로 벌점을 계산해요',o=>{
 const g=axes(o.p,169,223,565,344,{
  lo:0,hi:100,max:4,xt:[],yt:[0,1,2,3,4],xtitle:'',ytitle:'벌점',
  percent:false,centerYTicks:true
 });
 for(const percent of [0,20,40,60,80,100]){
  const x=g.X(percent);
  if(percent)line(g.g,x,g.y,x,g.Y(0),GRID);
  line(g.g,x,g.Y(0),x,g.Y(0)+8,INK);
  label(g.g,x,g.Y(0)+56,percent+'%',30,GRAY);
 }
 label(g.g,g.x+g.w/2,g.Y(0)+95,'정답에 준 확률',32,TEAL);
 g.g.appendChild(g.layer);
 curve(g,percent=>-Math.log(percent/100),RED,100*Math.exp(-4),100);

 const table=card(o.p,826,519,566,116);
 const dividerX=1038, columnWidth=118;
 line(table,826,577,1392,577,GRID);
 for(const x of [dividerX,dividerX+columnWidth,dividerX+2*columnWidth]){
  line(table,x,519,x,635,GRID);
 }
 const labels=[label(table,932,560,'정답에 준 확률',30,TEAL),label(table,932,618,'벌점',30,RED)];
 for(const [row,heading] of labels.entries()){
  const id='penalty-example-heading-'+row;
  const cell=rect(table,826,519+row*58,dividerX-826,58,'none');
  cell.setAttribute('data-layout-role','cell');
  cell.setAttribute('data-layout-id',id);
  heading.setAttribute('data-layout-role','table-header');
  heading.setAttribute('data-layout-target',id);
 }
 const examples=[[90,'0.11','영 점 일일'],[50,'0.69','영 점 육구'],[10,'2.30','이 점 삼']];
 for(const [index,[percent,penalty,cue]] of examples.entries()){
  const x=dividerX+columnWidth*(index+.5);
  const column=group(table);
  label(column,x,560,percent+'%',30,TEAL);
  label(column,x,618,penalty,30,RED);
  o.show(column,cue,.48+index*.14);
  o.show(dot(g.g,g.X(percent),g.Y(-Math.log(percent/100)),11,INK),cue,.48+index*.14);
 }
 panelRows(o,826,246,566,[
  {content:'벌점 = -ln(정답에 준 확률)',cue:'마이너스를 붙인',at:.4,color:RED},
  {content:'넘은 날  →  넘을 확률',cue:'정답에 준 확률이에요',at:.28,color:ORANGE},
  {content:'못 넘은 날  →  1 - 넘을 확률',cue:'정답에 준 확률이에요',at:.28,color:BLUE}
 ],76);
 const square=group(o.p);rect(square,1074,145,69,69,PALE_BLUE,BLUE,8);label(square,1108,189,'오차',23,BLUE);
 o.show(square,'오차 제곱합으로',.14);
 o.show(textCard(o.p,797,652,624,63,'자신 있게 틀릴수록 벌점이 빠르게 커져요',RED,PALE_RED,31),'빠르게 커져요',.84);
},3);
SCENES.L12=frame('26°C 하루의 벌점 비교',o=>{
 const g=axes(o.p,165,198,624,269);days(g);
 const first=curve(g,t=>sig(t,27),GREEN),second=curve(g,t=>sig(t,31),GRAY);
 o.show(first,'곡선 에이는',.19);o.show(second,'곡선 비는',.31);
 const y1=sig(26,27),y2=sig(26,31);
 o.show(reference(g,26,y1,'0.269',GREEN),'영 점 이육구',.46);
 const lowReference=reference(g,26,y2,'',TEAL);
 textCard(lowReference,642,400,126,45,'0.007',TEAL);
 o.show(lowReference,'영 점 영영칠',.64);
 panelRows(o,841,163,568,[
  {content:'A: -ln 0.269 ≈ 1.31',cue:'영 점 이육구',at:.46,color:GREEN,size:36},
  {content:'B: -ln 0.007 ≈ 5.01',cue:'영 점 영영칠',at:.64,color:RED,size:36}
 ],77);
 const g2=axes(o.p,939,395,346,108,{
  lo:0,hi:1,max:5.2,xt:[],yt:[0,5],xtitle:'',ytitle:'벌점',
  percent:false,centerYTicks:true
 });
 label(g2.g,g2.x+g2.w/2,537,'정답에 준 확률',30,TEAL);
 curve(g2,t=>-Math.log(t),RED,.006,1);
 o.show(dot(g2.layer,g2.X(.269),g2.Y(1.31),11,GREEN),'일 점 삼일',.52);
 o.show(dot(g2.layer,g2.X(.007),g2.Y(5.01),11,RED),'크게 깎인',.79);
 const left=113, top=565, rowHeight=39;
 const widths=[143,138,291,192,291,246];
 const headers=['기온','실제','A가 정답에 준 확률','A 벌점','B가 정답에 준 확률','B 벌점'];
 const rows=[
  ['26°C','예','0.269','1.31','0.007','5.01'],
  ['27°C','아니오','0.500','0.69','0.982','0.02'],
  ['30°C','예','0.953','0.05','0.269','1.31']
 ];
 const table=card(o.p,left,top,widths.reduce((a,b)=>a+b,0),4*rowHeight);
 let edge=left;
 for(const [column,width] of widths.entries()){
  const x=edge+width/2;
  const header=label(table,x,top+30,headers[column],30,TEAL);
  const id='daily-penalty-heading-'+column;
  const cell=rect(table,edge,top,width,rowHeight,'none');
  cell.setAttribute('data-layout-role','cell');
  cell.setAttribute('data-layout-id',id);
  header.setAttribute('data-layout-role','table-header');
  header.setAttribute('data-layout-target',id);
  for(const [row,cells] of rows.entries()){
   label(table,x,top+(row+1)*rowHeight+30,cells[column],30,row===0?INK:GRAY);
  }
  edge+=width;
  if(column<widths.length-1)line(table,edge,top,edge,top+4*rowHeight,GRID);
 }
 for(let row=1;row<=3;row++){
  const y=top+row*rowHeight;
  line(table,left,y,edge,y,GRID);
 }
 o.show(table,'크게 깎인',.86);
},3);
SCENES.L13=frame('열이틀의 벌점 합으로 곡선을 골라요',o=>{
 const items=[['곡선 A',4.31,'더하면'],['곡선 B',11.89,'십일 점 팔구'],['컴퓨터가 찾은 곡선',4.22,'사 점 이이']];
 for(const [i,[text,v,when]] of items.entries()){
  const y=218+i*120,g=group(o.p);
  label(g,147,y,text,32,INK,'start');
  label(g,721,y,v.toFixed(2),34,i===2?GREEN:RED,'end');
  const width=500*v/12;
  rect(g,147,y+19,width,36,PALE_RED,i===2?GREEN:RED,12);
  if(i===0)for(let k=1;k<12;k++)line(g,147+k*width/12,y+23,147+k*width/12,y+50,WHITE,'',2);
  o.show(g,when,.24+i*.24);
 }
 const g=axes(o.p,876,235,469,277);days(g);
 const active=curve(g,t=>sig(t,31,.8));
 const lossCard=card(o.p,934,143,353,52,PALE_GREEN,GREEN);
 const total=label(lossCard,1110,180,'',35,GREEN);
 o.show(lossCard,'조금씩 바꿔 가며',.56);
 o.step('조금씩 바꿔 가며',u=>{
  const fraction=Math.floor(u*8)/8;
  const center=31-(31-27.4)*fraction,steep=.8+fraction*.19;
  const penalty=(temperature,sign)=>Math.log1p(Math.exp(sign*steep*(temperature-center)));
  const loss=NO.reduce((sum,t)=>sum+penalty(t,1),0)+YES.reduce((sum,t)=>sum+penalty(t,-1),0);
  total.textContent='벌점 합 = '+loss.toFixed(2);
  const parts=Array.from({length:91},(_,i)=>{
   const t=g.lo+(g.hi-g.lo)*i/90;
   return g.X(t)+','+g.Y(sig(t,center,steep));
  });
  active.setAttribute('d','M'+parts.join('L'));
 },.56,3);
 o.show(textCard(o.p,823,614,559,42,'반반 기온 약 27.4°C · 가파름 약 0.99',GREEN,PALE_GREEN,30),'사 점 이이',.72);
 o.show(textCard(o.p,252,667,1023,55,'공식 없음 → 조금씩 고쳐 가며(경사하강법)',GRAY,'#f1f1f1',31),'공식이 없어서',.84);
},3);
SCENES.L14=frame('입력이 두 개일 때',o=>{
 o.show(label(o.p,493,170,'점수 = (기온 - 27) - 강수확률 ÷ 10',38,BLUE),'한 번 더 빼요',.16);
 panelRows(o,91,223,690,[
  {content:'30°C · 강수확률 0%  →  점수 3  →  95%',cue:'구십오 퍼센트보다',at:.54,color:GREEN,size:31},
  {content:'30°C · 강수확률 40%  →  3 - 4 = -1  →  27%',cue:'사십 퍼센트면',at:.34,color:BLUE,size:30}
 ],86);
 const g=axes(o.p,940,188,396,365,{lo:20,hi:36,xt:[20,24,28,32,36],yt:[0,25,50,75,100],ytitle:'강수확률'});
 const zones=group(g.layer);
 path(zones,'M'+g.X(27)+','+g.Y(0)+'L'+g.X(36)+','+g.Y(0)+'L'+g.X(36)+','+g.Y(90)+'Z','none',PALE_ORANGE,0);
 path(zones,'M'+g.X(20)+','+g.Y(0)+'L'+g.X(27)+','+g.Y(0)+'L'+g.X(36)+','+g.Y(90)+'L'+g.X(36)+','+g.Y(100)+'L'+g.X(20)+','+g.Y(100)+'Z','none',PALE_BLUE,0);
 line(zones,g.X(27),g.Y(0),g.X(36),g.Y(90),INK,'',4);
 label(zones,g.X(23),g.Y(75),'아니오 쪽',31,BLUE);
 label(zones,g.X(34),g.Y(15),'예 쪽',29,ORANGE);
 o.show(zones,'검은 선은',.64);
 o.show(dot(g.layer,g.X(30),g.Y(40),13,BLUE),'사십 퍼센트면',.34);
 o.show(dot(g.layer,g.X(30),g.Y(0),13,ORANGE),'구십오 퍼센트보다',.54);
 o.show(textCard(o.p,144,461,625,74,'검은 선 = 점수 0(확률 50%)',GRAY,'#f1f1f1',34),'검은 선은',.64);
 o.show(textCard(o.p,144,549,625,58,'기온 = 27 + 강수확률 ÷ 10',GRAY,'#f1f1f1',29),'검은 선은',.66);
 const foot=card(o.p,265,663,982,57,PALE_BLUE,BLUE);
 weighted(foot,756,700);
 o.show(foot,'가중치를 곱해',.85);
},1);
SCENES.L15=frame('계산의 세 가지를 한 장으로',o=>{
 const rows=['점수 = a × 기온 + b',null,'벌점 = -ln(정답에 준 확률) · 합이 가장 작은 곡선'];
 for(const [i,term] of rows.entries()){
  const y=146+i*119,card1=card(o.p,146,y,1228,100,TINTS[i],COLORS[i]);
  badge(card1,172,y+31,i+1);
  if(term)label(card1,820,y+64,term,37,COLORS[i]);
  else power(card1,820,y+64,'확률 = 1 ÷ (1 + e','-점수',') · 거꾸로 점수 = ln(오즈)',35,COLORS[i]);
 }
 o.show(textCard(o.p,397,523,726,65,'로지스틱 회귀 = 로짓을 직선으로',BLUE,PALE_BLUE,35),'로짓을 입력의 직선으로',.58);
 o.show(textCard(o.p,231,618,510,55,'곡선 비교 표',GREEN,PALE_GREEN,31),'블로그 글에',.79);
 o.show(textCard(o.p,782,618,510,55,'셀프 퀴즈 · 설명란 블로그 글',TEAL,'#dff1f4',31),'블로그 글에',.79);
});
SCENES.S1A=frame('29°C에서 왜 88%일까요?',o=>{
 const g=probabilityGraph(o,true,[174,145,507,290],13,{axisLift:-15});days(g);
 o.show(reference(g,29,sig(29,27),'88%',TEAL,true),'팔십팔 퍼센트예요',.28);
 o.show(textCard(o.p,96,526,627,80,'29°C  →  점수 2  →  88%?',BLUE,PALE_BLUE,38),'점수로 바꿔서',.54);
});
SCENES.S1E=frame('90%가 되는 기온은 몇 도일까요?',o=>{
 const g=probabilityGraph(o,true,[174,145,507,290],13,{axisLift:-10});days(g);
 const target=27+Math.log(9), questionWidth=270;
 o.show(reference(g,target,90,'90%',RED,true),'구십 퍼센트가 되는',.2);
 o.show(textCard(o.p,g.X(target)-questionWidth/2,523,questionWidth,74,'?°C',TEAL,'#dff1f4',44),'어떻게 구할까요',.55);
});
SCENES.S2A=frame('점수가 커지면 100%를 넘을까요?',o=>{
 o.show(probFormula(o.p,410,259,47),'이 식에',.17);
 o.show(textCard(o.p,173,345,474,77,'e ≈ 2.718',TEAL,'#dff1f4',39),'이 점 칠일팔인',.4);
 o.show(textCard(o.p,131,471,558,89,'100% 넘을 수 있을까?',GREEN,PALE_GREEN,40),'백 퍼센트를',.68);
});
function scoreQuestion(o,cue){
 const g=axes(o.p,166,155,506,290,{axisLift:-15,measurePlot:true});days(g);curve(g,t=>sig(t,27));
 o.show(curve(g,t=>sig(t,31),GRAY),cue,.49);
 o.show(textCard(o.p,261,528,301,81,'채점표  ?',RED,PALE_RED,38),cue,.49);
}
SCENES.S2E=frame('곡선은 어떻게 고를까요?',o=>scoreQuestion(o,'무엇으로 채점해서'));
SCENES.S3A=frame('확률에서 기온을 거꾸로 구해요',o=>{
 const g=probabilityGraph(o,true,[174,145,507,290],13,{axisLift:-15});days(g);
 o.show(textCard(o.p,134,515,550,49,'점수 = 기온 - 27',BLUE,PALE_BLUE,35),'기온 빼기',.43);
 o.show(textCard(o.p,134,580,550,49,'확률 → 기온',TEAL,'#dff1f4',33),'확률에서 기온을',.66);
});
SCENES.S3E=frame('곡선은 무엇으로 채점할까요?',o=>scoreQuestion(o,'어떻게 채점할까요'));
for(const id of ['S1C','S1D','S2C','S2D','S3C','S3D'])SCENES[id]={init(){},frame(){}};
const probabilitySubtitleBreaks = {'확률은 1 ÷ (1 + e의 -점수 제곱)이에요': 3};
SCENES.L08.shortSubtitleBreaks = probabilitySubtitleBreaks;
SCENES.S2A.shortSubtitleBreaks = probabilitySubtitleBreaks;
// 롱폼 L08과 L09는 같은 위치의 확률 곡선을 이어 그립니다.
if (typeof TL !== 'undefined' && TL.layout === 'long') {
 const index=TL.scenes.findIndex(scene=>scene.id==='L08');
 if (index>=0 && TL.scenes[index+1]?.id==='L09') {
  TL.scenes[index].joinNext=true;
  TL.scenes[index+1].joinPrev=true;
 }
}
})();
