const LOGISTIC_ART = {
  "colors": {
    "TEAL": "#00798c",
    "G": "#14936a",
    "R": "#d1495b",
    "O": "#e07b1f",
    "B": "#3a6db5",
    "K": "#333",
    "GR": "#8a8a8a",
    "LIGHT": {
      "g": "#e3f4ec",
      "o": "#fdeedd",
      "r": "#fbe4e8",
      "b": "#e2ebf7",
      "p": "#efe7f8",
      "t": "#dff1f4",
      "k": "#f1f1f1"
    }
  },
  "no": [
    20,
    22,
    24,
    25,
    26,
    27,
    28
  ],
  "yes": [
    26,
    28,
    29,
    30,
    32
  ],
  "fit": [
    0.10340226817878585,
    -2.314876584389593
  ],
  "icons": {
    "personA": "<circle cx='60' cy='44' r='30' fill='#f4c9a5' stroke='#c99572' stroke-width='3'/><path d='M20,174 Q20,84 60,84 Q100,84 100,174 z' fill='#00798c'/>",
    "personB": "<circle cx='60' cy='44' r='30' fill='#f4c9a5' stroke='#c99572' stroke-width='3'/><path d='M20,174 Q20,84 60,84 Q100,84 100,174 z' fill='#d1495b'/>",
    "umbrella": "<path d='M20,80 A70,60 0 0 1 160,80 Q137,68 113,80 Q90,68 67,80 Q43,68 20,80 z' fill='#5b8fd6'/><line x1='90.0' y1='20.0' x2='90.0' y2='150.0' stroke='#333' stroke-width='5' stroke-linecap='round' /><path d='M90,150 q0,16 -16,16' stroke='#333' stroke-width='5' fill='none'/>",
    "mail": "<rect x=\"150\" y=\"140\" width=\"160\" height=\"110\" rx=\"12\" fill=\"#e2ebf7\" stroke=\"#3a6db5\" stroke-width=\"4\" /><polyline points=\"150,146 230,206 310,146\" stroke=\"#3a6db5\" stroke-width=\"4\" fill=\"none\" />",
    "aid": "<rect x=\"590\" y=\"140\" width=\"140\" height=\"110\" rx=\"16\" fill=\"#fff\" stroke=\"#d1495b\" stroke-width=\"4\" /><rect x=\"646\" y=\"158\" width=\"28\" height=\"74\" fill=\"#d1495b\" /><rect x=\"623\" y=\"181\" width=\"74\" height=\"28\" fill=\"#d1495b\" />",
    "house": "<polygon points=\"1010,200 1090,136 1170,200\" fill=\"#e07b1f\" /><rect x=\"1028\" y=\"198\" width=\"124\" height=\"60\" fill=\"#fdeedd\" stroke=\"#e07b1f\" stroke-width=\"4\" /><rect x=\"1076\" y=\"222\" width=\"28\" height=\"36\" fill=\"#e07b1f\" />"
  }
};
// 로지스틱 회귀 개념편. 원고 블로그그림_로지스틱회귀개념편.py의 부품과 색을 사용한다.
const SCENES={L02:INTRO,L21:OUTRO};
(() => {
const {G,TEAL,R,B,O,K,GR,LIGHT}=LOGISTIC_ART.colors;
const soft={g:LIGHT.g,b:LIGHT.b,r:LIGHT.r,o:LIGHT.o,t:LIGHT.t||'#dff2f3',k:LIGHT.k};
const concepts=[TEAL,G,R];
const no=LOGISTIC_ART.no,yes=LOGISTIC_ART.yes;
const recordOrder=[[28,100],[20,0],[32,100],[25,0],[26,100],[24,0],[29,100],[28,0],[22,0],[30,100],[26,0],[27,0]];
const xpts=[18,22,26,30,34], ticks=[0,50,100];
const longPlot={x:204,y:220,w:912,h:313};
const shortPlot={x:172,y:225,w:567,h:247};
const graphTimes=[25,26,27,28,29,30];
const shownProbability=[12,27,50,73,88,95];

const group=(p,transform)=>el('g',transform?{transform}:{},p);
const rect=(p,x,y,width,height,fill='#fff',stroke='none',rx=0,sw=0)=>
 el('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':sw},p);
const line=(p,x1,y1,x2,y2,stroke=K,sw=4,dash='')=>
 el('line',{x1,y1,x2,y2,stroke,'stroke-width':sw,'stroke-linecap':'round',...(dash?{'stroke-dasharray':dash}:{})},p);
const path=(p,d,stroke=K,sw=4,fill='none')=>
 el('path',{d,stroke,fill,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'},p);
const circle=(p,cx,cy,r,fill,stroke='none',sw=0)=>
 el('circle',{cx,cy,r,fill,stroke,'stroke-width':sw},p);
const text=(p,x,y,value,size=40,fill=K,weight=800,anchor='middle')=>
 el('text',{x,y,text:value,'text-anchor':anchor,'font-size':size,'font-weight':weight,fill},p);
const card=(p,x,y,w,h,fill='#fff',stroke='#c6ddcf',radius=20)=>rect(p,x,y,w,h,fill,stroke,radius,3);
const sig=(x,c=27,k=1)=>100/(1+Math.exp(-k*(x-c)));
const boundary=p=>27+Math.log(p/(100-p));
const arrowTo=(p,x,y,xx,yy,color=K,width=5)=>arrow(p,x,y,xx,yy,color,width)(1);

function box(p,x,y,w,h,label,color=G,fill=soft.g,size=37){
 const a=group(p);
 card(a,x,y,w,h,fill,color,16);
 text(a,x+w/2,y+h/2+size*.33,label,size,color);
 return a;
}
function pill(p,x,y,n,short=false){
 const a=group(p), w=short?130:138;
 rect(a,x,y,w,46,concepts[n-1],'none',23);
 text(a,x+w/2,y+33,'개념 '+n,short?34:32,'#fff');
 a.setAttribute('data-concept',String(n));
 return a;
}
function mark(p,x,y,col,size=23,check=false){
 const a=group(p);
 if(check)path(a,'M'+(x-size)+' '+y+'l'+(size*.73)+' '+(size*.69)+' '+(size*1.33)+' '+(-size*1.48),col,7);
 else{
  line(a,x-size,y-size,x+size,y+size,col,7);line(a,x-size,y+size,x+size,y-size,col,7);
 }
 return a;
}
function icon(p,key,view,x,y,w,h){
 const a=el('svg',{x,y,width:w,height:h,viewBox:view,preserveAspectRatio:'xMidYMid meet'},p);
 a.innerHTML=LOGISTIC_ART.icons[key];
 return a;
}
function cloud(p,x,y,s=1){
 const a=group(p,'translate('+x+' '+y+') scale('+s+')');
 path(a,'M-87 27C-109 26-113 -5-90 -18C-81 -24-67 -22-59 -19C-47 -63 11 -66 31 -31C60 -40 86 -17 82 4C100 8 101 38 82 42H-85C-92 40-94 34-87 27Z',B,5,soft.b);
 return a;
}
function cone(p,x,y,s=1){
 const a=group(p,'translate('+x+' '+y+') scale('+s+')');
 path(a,'M-35 0L0 106L35 0Z','#a0602b',4,'#e9b67c');
 for(const [x0,y0,x1,y1] of [[-21,19,21,19],[-15,42,15,42],[-8,63,8,63],[-11,3,4,82],[11,3,-4,82]])line(a,x0,y0,x1,y1,'#b88653',3);
 circle(a,0,-20,40,'#f6c9a6','#b87a60',4);
 circle(a,-13,-39,9,'#ffe4d0');
 return a;
}
function helperDial(p,cx,cy,size,color=G){
 const a=group(p);
 circle(a,cx,cy,size+9,'#fff',color,4);
 circle(a,cx,cy,size-3,soft.k,'#adbeb4',4);
 const arm=group(a);line(arm,cx,cy,cx,cy-size+9,color,7);
 return angle=>arm.setAttribute('transform','rotate('+angle+' '+cx+' '+cy+')');
}
const clean=s=>String(s).replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();
function locate(c,phrase,n=1){
 if(typeof phrase==='number')return phrase;
 const wanted=clean(phrase), words=c.words.map(w=>clean(w.text));
 for(let i=0;i<words.length;i++){
  if(!words[i])continue;
  let joined='';
  for(let j=i;j<words.length&&joined.length<wanted.length;j++)joined+=words[j];
  if(joined.startsWith(wanted)&&--n===0)return Math.max(0,c.words[i].start-.045);
 }
 throw Error(c.id+' 장면 동작 표지 없음: '+phrase);
}
function scene(title,draw,concept=0,shortHeight=650){
 return {init(c){
  const long=c.long,w=long?1520:820,h=long?750:shortHeight;
  const p=el('svg',{class:'abs',width:w,height:h,viewBox:'0 0 '+w+' '+h,
    style:{left:long?'200px':'20px',top:long?'86px':shortHeight>650?'8px':'12px'}},c.stage);
  p.setAttribute('data-logistic-scene',title);
  card(p,8,8,w-16,h-16,'#fff','#c9dfd0',26);
  rect(p,16,16,w-32,long?78:68,'#e9f5ee','none',20);
  const heading=text(p,w/2,long?70:63,title,long?46:38,K);
  if(concept)pill(p,32,long?30:103,concept,!long);
  this.steps=[];
  const at=(word,n)=>locate(c,word,n);
  const animate=f=>this.steps.push(f);
  const step=(word,f,d=.55,n)=>{const start=at(word,n);animate(t=>f(E.ease(E.prog(t,start,d)),t,start));};
  const fades=new Map();
  const state=n=>{
   if(!fades.has(n)){
    const config={enter:null,leave:null};fades.set(n,config);
    animate(t=>{
     const alpha=config.enter?E.ease(E.prog(t,...config.enter)):1;
     const remain=config.leave?1-E.ease(E.prog(t,...config.leave)):1;
     n.setAttribute('opacity',alpha*remain);
    });
   }
   return fades.get(n);
  };
  const show=(n,word,d=.30,rep)=>{state(n).enter=[at(word,rep),d];return n;};
  const hide=(n,word,d=.25,rep)=>{state(n).leave=[at(word,rep),d];return n;};
  draw({c,p,w,h,long,heading,at,animate,step,show,hide});
 },frame(c,t){for(const fn of this.steps)fn(t);}};
}
function graph(p,geometry,opt={}){
 const {x,y,w,h}=geometry, lo=opt.lo??18,hi=opt.hi??34;
 const g=group(p), base=group(g), grids=group(g), plot=group(g), marks=group(g);
 grids.setAttribute('class','grid');
 const X=t=>x+(t-lo)*w/(hi-lo),Y=pct=>y+h*(1-pct/100);
 const tickGap=opt.tickGap??57;
 if(opt.frame!==false)rect(base,x,y,w,h,'#f8fcf9','none',12);
 for(const v of (opt.xt??xpts)){
  if(v<lo||v>hi)continue;
  line(grids,X(v),y,X(v),y+h,'#dce9e1',2);
  if(opt.labels!==false)text(marks,X(v),y+h+tickGap,String(v),opt.font??34,GR);
 }
 for(const v of (opt.yt??ticks)){
  const col=opt.outcome?(v===100?'#efd0b6':'#c7d7ef'):'#dce9e1';
  line(grids,x,Y(v),x+w,Y(v),col,3,opt.outcome?'8 7':'');
  if(opt.labels!==false)text(marks,x-25,Y(v)+11,opt.yLabels?.[v]??(v+'%'),opt.font??34,opt.outcome?(v===100?O:B):GR,800,'end');
 }
 line(grids,x,y,x,y+h,K,4);line(grids,x,y+h,x+w,y+h,K,4);
 const axisTitle=opt.labels===false?null:group(marks);
 let verticalTitle=null;
 if(axisTitle){
  const size=opt.font??34;
  if(opt.yTitle!==false){
   verticalTitle=group(axisTitle,'translate('+(x-(opt.yTitleGap??139))+' '+(y+h/2)+') rotate(-90)');
   text(verticalTitle,0,size*.33,opt.yTitle??'확률',size,TEAL).dataset.axisTitle='y';
  }
  text(axisTitle,x+w*(opt.xTitlePosition??.5),y+h+tickGap+44,'기온(°C)',size,K).dataset.axisTitle='x';
 }
 return {g,base,grids,plot,marks,verticalTitle,x,y,w,h,X,Y,lo,hi};
}
function curve(gr,{center=27,steep=1,color=G,width=7,dash='',key=false}={}){
 const points=(c,k)=>Array.from({length:161},(_,i)=>{
  const x=gr.lo+(gr.hi-gr.lo)*i/160;
  return gr.X(x).toFixed(2)+','+gr.Y(sig(x,c,k)).toFixed(2);
 }).join(' ');
 const a=el('polyline',{points:points(center,steep),stroke:color,'stroke-width':width,fill:'none',
  'stroke-linejoin':'round','stroke-linecap':'round',...(dash?{'stroke-dasharray':dash}:{})},gr.plot);
 if(key)a.setAttribute('data-main-sigmoid','');
 return {node:a,shape:(c,k)=>a.setAttribute('points',points(c,k))};
}
function dots(gr,{r=12,order=recordOrder,layer=gr.plot}={}){
 return order.map(([t,y])=>{
  const a=circle(layer,gr.X(t),gr.Y(y),r,y===100?O:B,'#fff',3);
  a.setAttribute('data-record',t+':'+(y/100));
  return {a,t,y,r};
 });
}
function drawIn(o,node,when,span=1){
 const len=node.getTotalLength();
 node.setAttribute('stroke-dasharray',len+' '+len);
 o.step(when,u=>{
  node.setAttribute('stroke-dashoffset',(1-u)*len);
  node.setAttribute('opacity',u>0?1:0);
 },span);
}
function flash(o,node,word,span=.8,max=.95){
 o.step(word,u=>node.setAttribute('opacity',Math.sin(Math.PI*u)*max),span);
}
function pointer(o,gr,t,pct,up,across,{small=false,label=true}={}){
 const a=group(gr.plot);
 const cx=gr.X(t),cy=gr.Y(sig(t)),bottom=gr.Y(0);
 const vertical=line(a,cx,bottom,cx,bottom,TEAL,5,'10 6');
 const horizontal=line(a,cx,cy,cx,cy,TEAL,5,'10 6');
 o.step(up,u=>vertical.setAttribute('y2',E.lerp(bottom,cy,u)),.40);
 o.step(across,u=>horizontal.setAttribute('x2',E.lerp(cx,gr.x+7,u)),.48);
 o.show(circle(a,cx,cy,12,TEAL,'#fff',3),across);
 if(label){
  const lx=gr.x-7,ly=cy+(pct>=80?50:-19);
  const value=box(a,lx-103,ly-52,102,53,pct+'%',TEAL,soft.t,small?34:39);
  o.show(value,across);
 }
 a.setAttribute('data-probability',t+':'+pct);
 return a;
}
function labelRows(p,x,y,w,rows){
 const a=group(p);
 rows.forEach((entry,i)=>{
  const [s,c]=entry;
  text(a,x+w/2,y+i*42,s,36,c);
 });
 return a;
}


SCENES.L01=scene('내일은 80개 넘을까요?',o=>{
 const {p,w,at,show,hide,step}=o;
 const shop=group(p);
 card(shop,69,164,523,488,'#f4f9fd','#c0d4e6',28);
 rect(shop,124,301,415,271,'#fff','#889aa6',16,5);
 rect(shop,163,352,146,105,soft.b,B,9,4);
 rect(shop,341,354,133,220,'#f6e9d6','#a18e72',8,4);
 circle(shop,445,465,6,O);
 for(let i=0;i<7;i++){
  const x=108+64*i,fc=i%2?'#fff3e5':'#f6be9e';
  path(shop,'M'+x+' 244h64l17 86q-31 29-65 0z','#9a7859',3,fc);
 }
 cone(shop,237,388,.42);
 text(shop,331,620,'아이스크림 가게',39,B);
 const forecast=group(p);
 card(forecast,640,153,799,112,soft.t,TEAL);
 const thermometer=group(forecast);
 rect(thermometer,691,178,24,53,'#fff',R,11,4);
 circle(thermometer,703,235,16,R);
 const red=line(thermometer,703,231,703,223,R,8);
 step('이십팔 도래요',u=>red.setAttribute('y2',231-u*38));
 text(forecast,1025,221,'내일 28°C',55,TEAL);
 show(forecast,'이십팔 도래요');
 const a=box(p,650,311,365,113,'28°C · 넘음',O,soft.o,48);
 const b=box(p,1056,311,365,113,'28°C · 못 넘음',B,soft.b,45);
 show(a,'하루는 넘었고');show(b,'하루는 못 넘었어요');
 const question=box(p,660,469,763,91,'80개 넘을까?',TEAL,soft.t,50);
 show(question,'여든 개 넘게');hide(question,'예나 아니오로는');
 const yesno=box(p,660,469,763,91,'예? 아니오?',K,soft.k,49);
 show(yesno,at('예나 아니오로는')+.27);hide(yesno,'확률부터');
 show(box(p,660,469,763,91,'넘을 확률 ?%',TEAL,soft.t,52),at('확률부터')+.27);
 show(box(p,647,602,793,87,'로지스틱 회귀 개념편',G,soft.g,52),'로지스틱 회귀를');
});
SCENES.L03=scene('입력으로 확률을 구하고 기준과 비교해요',o=>{
 const {p,at,show}=o;
 const tiles=[['입력(기온)',B,soft.b,0],['확률',TEAL,soft.t,'확률을'],['기준과 비교',R,soft.r,'기준을 넘으면'],['예 / 아니오',G,soft.g,'예로 판단하는']];
 tiles.forEach(([str,col,fill,when],i)=>{
  const x=63+i*365;
  card(p,x,137,299,85,'#f7faf8','#d9e8df');
  const a=box(p,x,137,299,85,str,col,fill,36);
  if(i)arrowTo(a,x-53,180,x-14,180,GR,4);
  show(a,when);
 });
 const model=[
  {x:66,title:'선형 회귀 · 몇 개?',value:'약 80개',show:'선형 회귀는',color:B,fill:soft.b},
  {x:778,title:'로지스틱 회귀 · 80개 넘을까?',value:'넘을 확률 88%',show:'여든 개 넘게 팔릴까',color:G,fill:soft.g}
 ];
 model.forEach((m,i)=>{
  const a=group(p);card(a,m.x,272,674,411,m.fill,m.color);
  text(a,m.x+337,335,m.title,i===0?44:42,m.color);
  const gr=graph(a,{x:m.x+147,y:390,w:384,h:166},{labels:false,xt:[20,26,32]});
  if(i)curve(gr,{width:7});
  else line(gr.plot,gr.x,gr.y+gr.h-17,gr.x+gr.w,gr.y+16,B,7);
  const val=box(a,m.x+111,593,452,69,m.value,m.color,'#fff',42);
  if(i)show(val,'팔십팔 퍼센트처럼');
  show(a,m.show,.44);
 });
});
function umbrellaPanels(o,previous=false){
 const {p,w,long}=o;
 const base=group(p);
 const cx=w/2,cy=long?180:161;
 const weather=group(base);
 card(weather,cx-(long?343:299),long?129:120,long?686:598,long?108:92,soft.b,B);
 cloud(weather,cx-(long?230:202),cy-2,long?.77:.66);
 text(weather,cx+54,cy+17,'강수확률 70%',long?53:45,B);
 const y=long?272:238, cw=long?654:370, ch=long?342:296;
 const dimensions=long
  ? {personHeight:155,barOffset:246,resultOffset:previous?34:40,resultHeight:previous?52:48}
  : {personHeight:previous?116:106,barOffset:previous?187:174,resultOffset:previous?89:90,resultHeight:previous?38:40};
 const boxes=[0,1].map(i=>{
  const x=(long?76:32)+i*(long?712:388),col=i?R:TEAL,thr=i?80:30;
  const a=group(base);
  const panel=card(a,x,y,cw,ch,i?soft.r:soft.t,col);
  text(a,x+cw/2,y+(long?53:46),(i?'B':'A')+'의 기준 '+thr+'%',long?44:34,col);
  const artY=y+(long?75:62),personW=long?154:122;
  icon(a,i?'personB':'personA','8 9 104 175',x+cw*.27-personW/2,artY,personW,dimensions.personHeight);
  const handX=x+cw*.70,handY=y+(long?141:110);
  const question=group(a);circle(question,handX,handY,long?42:34,'#fff',col,4);
  text(question,handX,handY+(long?21:16),'?',long?62:49,col);
  const chosen=group(a);
  if(i){
   mark(chosen,handX,handY,R,long?24:19);
  }else{
   const size=long?135:117;
   icon(chosen,'umbrella','7 12 168 158',handX-size/2,handY-size*.52,size,size);
  }
  const bx=x+(long?71:32),bw=cw-(long?142:64),by=y+dimensions.barOffset;
  rect(a,bx,by,bw,24,'#fff','#bacbd6',10,2);
  rect(a,bx+2,by+2,(bw-4)*.7,20,B,'none',8);
  const tx=bx+bw*thr/100,fx=bx+bw*.7;
  line(a,tx,by-12,tx,by+21,R,5,'7 6');
  line(a,fx,by-5,fx,by+22,K,4);
  text(a,bx,by+70,'0%',long?35:34,GR,800,'start').setAttribute('data-umbrella-scale','');
  text(a,bx+bw,by+70,'100%',long?35:34,GR,800,'end').setAttribute('data-umbrella-scale','');
  const result=box(a,x+cw*.24,by+dimensions.resultOffset,cw*.44,dimensions.resultHeight,
   i?'안 챙겨요':'챙겨요',col,'#fff',long?39:34);
  result.setAttribute('data-umbrella-result','');
  return {a,question,chosen,result,panel,baseHeight:ch};
 });
 if(previous){
  for(const box of boxes)box.chosen.setAttribute('opacity',0);
  for(const box of boxes)box.result.setAttribute('opacity',0);
 }
 return {weather,boxes};
}
SCENES.L04=scene('우산을 챙길까요?',o=>{
 const {show,at}=o,data=umbrellaPanels(o,true);
 show(data.weather,'칠십 퍼센트래요');
 show(data.boxes[0].a,'에이는',.38);
 show(data.boxes[1].a,'비는',.38);
 for(const item of data.boxes)show(item.question,'챙길까요');
});
SCENES.L05=scene('우산을 챙길까요?',o=>{
 const {p,w,long,heading,at,show,hide,step,animate}=o;
 const {boxes}=umbrellaPanels(o,false);
 const opening=at('에이는 챙기고'),closing=at('비는 안 챙겨요');
 for(const [i,item] of boxes.entries()){
  const when=i?closing:opening;
  hide(item.question,when,.30);
  show(item.chosen,when,.47);
  step(when,u=>item.panel.setAttribute('height',item.baseHeight+(long?10:26)*u),.37);
  show(item.result,when+(long?.12:.30),long?.30:.25);
 }
 const [a]=boxes;
 step(opening,u=>{const pivotX=(long?76:32)+(long?654:370)*.70,pivotY=(long?272:238)+(long?141:110);
  a.chosen.setAttribute('transform','translate('+pivotX+' '+pivotY+') scale('+(0.57+.43*u)+') translate('+(-pivotX)+' '+(-pivotY)+')');
 },.62);
 const h2=text(p,w/2,long?70:63,'확률은 같아도 기준이 달라요',long?46:38,K);
 hide(heading,'확률은 칠십 퍼센트로',.2);
 show(h2,at('확률은 칠십 퍼센트로')+.2);
 const strip=group(p),y=long?651:584,ww=long?530:321,left=long?174:48, right=w-left-ww;
 card(strip,left,y,ww,long?70:66,soft.t,TEAL);
 card(strip,right,y,ww,long?70:66,soft.r,R);
 const aicon=cloud(strip,left+(long?70:72),y+36,long?.36:.24);
 text(strip,left+ww*(long?.56:.60),y+49,'① 확률 알기',long?40:34,TEAL);
 arrowTo(strip,w/2-42,y+34,w/2+40,y+34,K,long?6:4);
 text(strip,right+ww/2,y+49,'② 기준과 비교',long?40:34,R);
 show(strip,'두 단계를');
 const dotsIcon=group(strip);
 for(let i=0;i<5;i++)circle(dotsIcon,left+43+(i%3)*19,y+27+Math.floor(i/3)*19,7,i%2?B:O);
 hide(aicon,'직접 구한다는');show(dotsIcon,at('직접 구한다는')+.16);
 const label=strip.querySelector('text');
 hide(label,'직접 구한다는',.2);
 show(text(strip,left+ww*.60,y+49,'기록에서 직접',long?39:34,TEAL),at('직접 구한다는')+.22);
},0,678);
SCENES.L06=scene('열이틀 동안의 기록',o=>{
 const {p,show,hide,at,animate}=o;
 const gr=graph(p,{...longPlot,y:longPlot.y-14},{outcome:true,yt:[0,100],yLabels:{0:'아니오',100:'예'},yTitle:'80개 넘음'});
 const pts=dots(gr);
 pts.forEach(({a},i)=>show(a,at('적었어요')+.20*i,.19));
 const band=rect(gr.base,gr.X(26)-11,gr.y,gr.X(28)-gr.X(26)+22,gr.h,'#f0e9db','none',0);
 const mixed=group(p);box(mixed,1150,429,298,78,'섞인 구간',K,'#f5ead8',37);
 show(band,'섞이는 곳에서는');show(mixed,'섞이는 곳에서는');
 const uneven=group(gr.plot);line(uneven,gr.X(23),gr.y,gr.X(23),gr.y+gr.h,TEAL,4,'10 8');
 show(uneven,'이십삼 도라면');
 const status=box(p,1150,269,298,78,'23°C · 아니오',B,soft.b,38);
 show(status,'이십삼 도라면');hide(status,'이십팔 도는',.17);
 const picked=group(gr.plot);
 line(picked,gr.X(28),gr.y-10,gr.X(28),gr.y+gr.h+8,R,5,'10 8');
 show(picked,'이십팔 도는');
 show(box(p,1150,269,298,78,'28°C · ?',R,soft.r,39),at('이십팔 도는')+.19);
 for(const {t,y} of pts.filter(d=>d.y===0&&d.t<=25)){
  flash(o,circle(gr.plot,gr.X(t),gr.Y(y),21,'none',B,4),'한 번도',1.15);
 }
 show(box(p,277,650,756,66,'넘은 날 5일 · 못 넘은 날 7일',TEAL,soft.t,39),'적었어요',.5);
});
SCENES.L07=scene('로지스틱 회귀를 움직이는 세 개념',o=>{
 const {p,show}=o;
 const entries=[
  ['개념 일','높이는 확률','0%~100% 사이','29°C · 88%',soft.t],
  ['개념 이','S자 곡선','바닥 · 오르막 · 천장','기록에 맞춘 곡선',soft.g],
  ['개념 삼','기준','처음엔 50%','기준을 넘으면 예',soft.r]
 ];
 entries.forEach(([when,title,first,second,fill],i)=>{
  const x=53+i*487,col=concepts[i],cx=x+216;
  card(p,x,135,433,430,'#f8faf9','#dce6e0');
  const a=group(p);card(a,x,135,433,430,fill,col);
  pill(a,x+25,154,i+1);
  text(a,cx,264,title,45,col);
  const gr=graph(a,{x:x+68,y:293,w:295,h:113},{labels:false});
  curve(gr,{width:6});
  if(i===0){
   const [px,py]=[gr.X(29),gr.Y(sig(29))];
   line(gr.plot,px,gr.Y(0),px,py,TEAL,4,'7 6');
   line(gr.plot,gr.x,py,px,py,TEAL,4,'7 6');
   circle(gr.plot,px,py,8,TEAL);
  }
  if(i===2)line(gr.plot,gr.x,gr.Y(50),gr.x+gr.w,gr.Y(50),R,5,'8 7');
  text(a,cx,474,first,40,col);text(a,cx,528,second,35,K,700);
  show(a,when,.45);
 });
 show(box(p,191,609,1138,74,'세 개념을 이으면 예/아니오를 확률로 판단할 수 있어요',G,soft.g,40),'개념 삼');
});
SCENES.L08=scene('세 개념으로 예/아니오를 정하는 네 컷',o=>{
 const {p,show,at}=o;
 const steps=[
  ['첫째','기록을 점으로 찍어요',0,'80개 넘은 날은 위'],
  ['둘째','S자 곡선을 맞춰요',2,'바닥에서 천장까지'],
  ['셋째','곡선의 높이를 읽어요',1,'29°C · 88%'],
  ['넷째','기준과 비교해요',3,'88% > 50% · 예']
 ];
 steps.forEach(([cue,title,number,note],i)=>{
  const x=53+728*(i%2),y=123+307*Math.floor(i/2),w=686;
  card(p,x,y,w,279,'#f8faf9','#dce6e0');
  const a=group(p),col=number?concepts[number-1]:G;
  card(a,x,y,w,279,'#fff',col);
  rect(a,x+20,y+17,50,47,col,'none',11);
  text(a,x+45,y+51,String(i+1),34,'#fff');
  text(a,x+88,y+52,title,38,col,800,'start');
  if(number)pill(a,x+w-155,y+16,number);
  const gr=graph(a,{x:x+132,y:y+92,w:420,h:108},{labels:false});
  if(i===1)drawIn(o,curve(gr,{width:6,key:true}).node,cue,1.25);
  if(i>=2)curve(gr,{width:6,key:true});
  if(i<2)dots(gr,{r:8});
  if(i>=2){
   const pr=pointer(o,gr,29,88,cue,at(cue)+.25,{label:false});
   if(i===3)line(gr.plot,gr.x,gr.Y(50),gr.x+gr.w,gr.Y(50),R,4,'8 6');
   pr.setAttribute('data-cut',String(i+1));
  }
  if(i===0){
   text(gr.marks,gr.x-26,gr.Y(100)+10,'예',32,O,800,'end');
   text(gr.marks,gr.x-26,gr.Y(0)+10,'아니오',32,B,800,'end');
  }else{
   const axis=group(gr.marks,'translate('+(gr.x-65)+' '+(gr.y+gr.h/2)+') rotate(-90)');
   text(axis,0,9,'확률',32,col);
  }
  text(gr.marks,x+215,y+250,'기온',32,K);
  if(i===3){
   text(a,x+w-75,y+137,'기준',35,col);
   text(a,x+w-75,y+203,'50%',36,R);
  }
  text(a,x+306,y+250,note,36,col,800,'start');
  show(a,cue,.35);
 });
});


SCENES.L09=scene('곡선의 높이는 확률',o=>{
 const {p,at,show,hide,step}=o;
 const rise=51;
 const gr=graph(p,{...longPlot,y:longPlot.y-rise});
 dots(gr);
 curve(gr,{key:true});
 const up=at('위로 올라가다'),across=at('높이를 읽으면');
 const r29=pointer(o,gr,29,88,up,across,{label:false});
 const start28=at('이십팔 도는'),start27=at('이십칠 도는');
 const r28=pointer(o,gr,28,73,start28,start28+.42,{label:false});
 const r27=pointer(o,gr,27,50,start27,start27+.42,{label:false});
 hide(r29,start28,.17);hide(r28,start27,.17);
 const focus=group(gr.marks);circle(focus,gr.X(29),gr.Y(0),24,'none',TEAL,5);
 flash(o,focus,'가로축에서');
 const summary=group(p);
 card(summary,1166,256-rise,288,252,soft.t,TEAL);
 text(summary,1310,312-rise,'확률 읽는 순서',39,TEAL);
 text(summary,1310,373-rise,'기온 찾기',38,K);
 text(summary,1310,425-rise,'곡선까지 위로',38,K);
 text(summary,1310,477-rise,'세로축에서 읽기',38,K);
 show(summary,'가로축에서');
 const phases=[
  [29,'팔십팔 퍼센트',start28],
  [28,'칠십삼 퍼센트',start27],
  [27,'오십 퍼센트',null]
 ];
 const important=[];
 for(const [value,spoken,next] of phases){
  const pct=shownProbability[graphTimes.indexOf(value)];
  const boxNode=box(p,1190,538-rise,242,69,value+'°C · '+pct+'%',TEAL,soft.t,37);
  show(boxNode,spoken);if(next!==null)hide(boxNode,next,.21);
  important.push([value,at(spoken),next]);
 }
 graphTimes.forEach((t,i)=>{
  const x=103+i*222,y=659-rise,w=203,h=112,cell=group(p);
  card(cell,x,y,w,h,'#f5fbf8','#c4ded0',14);
  const active=card(cell,x,y,w,h,soft.t,TEAL,14);
  const check=important.find(([value])=>value===t);
  if(check){
   const [,start,end]=check;
   show(active,start,.23);
   if(end!==null)hide(active,end,.17);
  }else active.setAttribute('opacity',0);
  text(cell,x+w/2,y+47,t+'°C',30,GR);
  text(cell,x+w/2,y+87,shownProbability[i]+'%',32,TEAL);
 });
 const highlight=rect(gr.verticalTitle,-45,-24,90,48,'none',TEAL,12,3);
 flash(o,highlight,'판매 개수가 아니에요',1.4);
},1);
SCENES.L10=scene('바닥·오르막·천장',o=>{
 const {p,show,at}=o;
 const gr=graph(p,longPlot);
 const zones=[
  [18,25.5,'바닥','4일 중 0일 넘음','나흘은',B,soft.b],
  [25.5,28.5,'오르막','5일 중 2일 넘음','닷새는',K,'#f4eee1'],
  [28.5,34,'천장','3일 중 3일 넘음','사흘은',O,soft.o]
 ];
 const pts=dots(gr);
 zones.forEach(([from,to,name,desc,cue,col,fill],i)=>{
  const shade=rect(gr.base,gr.X(from),gr.y,gr.X(to)-gr.X(from),gr.h,fill);
  show(shade,cue,.42);
  const block=group(p),x=1182,y=255+i*113;
  card(block,x,y,274,102,fill,col);
  text(block,x+137,y+34,name,38,col);
  text(block,x+137,y+80,desc,34,col,700);
  show(block,cue);
  if(i!==1)for(const d of pts.filter(x=>i===0?x.t<=25:x.t>=29)){
   flash(o,circle(gr.plot,gr.X(d.t),gr.Y(d.y),23,'none',col,4),cue,1.38);
  }
 });
 const raw=path(gr.plot,'M'+gr.x+' '+gr.Y(0)+'H'+gr.X(25.5)+'V'+gr.Y(40)+'H'+gr.X(28.5)+'V'+gr.Y(100)+'H'+(gr.x+gr.w),'#869188',5);
 show(raw,'그 사이에 있어요');
 const cg=curve(gr,{key:true}).node;
 drawIn(o,cg,'부드럽게 이으면',1.58);
 show(box(p,317,666,602,59,'세 구간을 부드럽게 이어요',G,soft.g,41),'부드럽게 이으면');
},2);
SCENES.L11=scene('스위치와 밝기 조절 다이얼',o=>{
 const {p,show,step,at}=o;
 const left=66,right=788,wide=667,y=131;
 card(p,left,y,wide,551,'#fafbf9','#dce4dd');
 card(p,right,y,wide,551,'#fafbf9','#dce4dd');
 const switched=group(p),softened=group(p);
 card(switched,left,y,wide,551,soft.r,R);
 card(softened,right,y,wide,551,soft.g,G);
 text(switched,left+wide/2,193,'딱 잘라 정하기(스위치)',42,R);
 text(softened,right+wide/2,193,'부드럽게 정하기(다이얼)',40,G);
 const switchBase=group(switched);
 rect(switchBase,320,221,154,58,'#fff',R,28,5);
 circle(switchBase,423,249,23,R);
 const dial=helperDial(softened,1096,268,46,G);
 const leftG=graph(switched,{x:left+99,y:334,w:476,h:186},{labels:false,xt:[20,24,28,32]});
 const rightG=graph(softened,{x:right+99,y:334,w:476,h:186},{labels:false,xt:[20,24,28,32]});
 const st=path(leftG.plot,'M'+leftG.x+' '+leftG.Y(0)+'H'+leftG.X(28)+'V'+leftG.Y(100)+'H'+(leftG.x+leftG.w),R,7);
 drawIn(o,st,'딱 자르는',.85);
 dots(leftG,{r:9});dots(rightG,{r:9});
 for(const [t,value] of [[26,100],[28,0]])show(circle(leftG.plot,leftG.X(t),leftG.Y(value),21,'none',R,5),'틀리는 날이');
 show(switched,'딱 자르는');
 const ruler=group(switched);
 card(ruler,left+72,565,524,79,'#fff',R,15);
 text(ruler,left+334,615,'27.9°C는 아니오, 28.0°C는 예',35,R);
 show(ruler,'이십팔 점 영 도는 예가');
 show(circle(leftG.plot,leftG.X(28),leftG.Y(50),39,'none',R,5),'이십팔 점 영 도는 예가');
 const c=curve(rightG,{key:true});
 drawIn(o,c.node,'다이얼과',1.1);
 const lamp=group(softened),light=circle(lamp,1278,262,30,'#efe7ce','#94865e',4);
 rect(lamp,1262,289,31,12,'#777f84','none',3);
 step('서서히 밝아지고',u=>{dial(-100+200*u);light.setAttribute('fill',u>.78?'#ffe285':u>.31?'#eee0ad':'#efe7ce');},2.6);
 const m=circle(rightG.plot,rightG.X(21),rightG.Y(sig(21)),12,TEAL,'#fff',3);
 step('서서히 밝아지고',u=>{const t=21+10*u;m.setAttribute('cx',rightG.X(t));m.setAttribute('cy',rightG.Y(sig(t)));},2.6);
 show(m,'서서히 밝아지고');
 const second=labelRows(softened,right+66,577,wide-132,[['추울 땐 거의 꺼짐',K],['더우면 완전히 켜짐',G]]);
 show(second,'추울 땐');
 show(softened,'다이얼과');
});
SCENES.L12=scene('직선으로 그으면 안 될까요?',o=>{
 const {p,long,show,at}=o;
 const geometry=long?longPlot:{x:156,y:232,w:588,h:230};
 const gr=graph(p,geometry,{yt:[0,50,100],yLabels:{0:'0',50:'0.5',100:'1'},yTitle:'출력값',yTitleGap:long?139:118,font:34,xTitlePosition:long?.72:.82});
 if(long){
  rect(gr.base,gr.x,154,gr.w,gr.y-154,soft.r);
  rect(gr.base,gr.x,gr.Y(0),gr.w,146,soft.r);
 }else{
  rect(gr.base,gr.x,179,gr.w,gr.y-179,soft.r);
  rect(gr.base,gr.x,gr.Y(0),gr.w,113,soft.r);
 }
 const [m,b]=LOGISTIC_ART.fit;
 const yAt=t=>100*(m*t+b);
 const from=(0-b)/m,to=(1-b)/m;
 const basic=line(gr.plot,gr.X(from),gr.Y(0),gr.X(to),gr.Y(100),B,7);
 drawIn(o,basic,'직선을 그으면',1.04);
 for(const [a,z] of [[from,18],[to,34]]){
  const outside=line(gr.plot,gr.X(a),gr.Y(yAt(a)),gr.X(z),gr.Y(yAt(z)),B,7);
  if(z===18)outside.setAttribute('data-linear-lower-tail','');
  drawIn(o,outside,'끝없이',1.25);
 }
 dots(gr,{r:long?12:11});
 const low=group(gr.plot),high=group(gr.plot);
 circle(low,gr.X(18),gr.Y(yAt(18)),12,R,'#fff',3);
 circle(high,gr.X(34),gr.Y(yAt(34)),12,R,'#fff',3);
 const yTail=gr.Y(yAt(18)),yHigh=gr.Y(yAt(34))-(long?15:13);
 const lowLabelX=gr.X(18)+(long?167:139);
 line(low,gr.X(18)+18,yTail,lowLabelX-19,yTail,R,3,'7 7');
 const negative=text(low,lowLabelX,yTail-(long?15:-4),'18°C · -0.45',long?42:36,R,800,'start');
 negative.setAttribute('data-linear-lower-label','');
 text(high,gr.X(34)-31,yHigh,'34°C · 1.20',long?42:36,R,800,'end');
 show(low,'마이너스 영 점 사오');show(high,'일 점 이');
 const cg=curve(gr,{width:7,key:true});
 drawIn(o,cg.node,'눕기 때문에',1.35);
 const advice=group(p);
 if(long){
  card(advice,1154,203,307,367,'#f9fbfa','#c7dcd0',20);
  text(advice,1307,257,'파란 직선',43,B);
  text(advice,1307,311,'0.103 × 기온',37,B);
  text(advice,1307,356,'- 2.31',37,B);
  text(advice,1307,413,'칸을 벗어나요',39,R);
 }else{
  text(advice,65,139,'0.103 × 기온 - 2.31',38,B,800,'start');
 }
 show(advice,'직선을 그으면');
 const safe=long?box(p,1152,598,310,69,'0%~100% 안',G,soft.g,39):
                 box(p,205,580,410,46,'S자 곡선 · 0%~100% 안',G,soft.g,34);
 show(safe,'눕기 때문에');
});
SCENES.L13=scene('곡선의 두 손잡이',o=>{
 const {p,show,at,step,animate}=o;
 const panels=[];
 ['손잡이 1: 반반 기온','손잡이 2: 가파름'].forEach((title,i)=>{
  const x=58+i*735;
  card(p,x,127,669,449,'#f8faf9','#dce5df');
  const a=group(p);
  a.dataset.handlePanel=String(i+1);
  const border=card(a,x,127,669,449,soft.g,G);
  border.dataset.handleBorder='';
  text(a,x+335,185,title,42,G);
  const dialGroup=group(a);
  const dial=helperDial(dialGroup,x+560,246,40,G);
  dialGroup.dataset.curveDial='';
  const gr=graph(a,{x:x+168,y:239,w:306,h:169},{xt:[18,27,34],font:32,tickGap:43,yTitleGap:129});
  const midTick=[...gr.marks.querySelectorAll('text[text-anchor="end"]')].find(tick=>tick.textContent==='50%');
  midTick.setAttribute('x',Number(midTick.getAttribute('x'))+7);
  gr.marks.dataset.probabilityTicks='';
  gr.grids.dataset.probabilityGrid='';
  const c=curve(gr,{width:7,key:true});
  panels.push({a,gr,dial,c,x});
  if(i===0){
   curve(gr,{center:26,color:'#8daada',width:4,dash:'8 7'});
   curve(gr,{center:28,color:O,width:4,dash:'8 7'});
   text(a,x+568,335,'26°C',35,B);
   text(a,x+568,379,'27°C',35,G);
   text(a,x+568,423,'28°C',35,O);
  }else{
   curve(gr,{steep:.35,color:'#94afd7',width:4,dash:'8 7'});
   curve(gr,{steep:3,color:O,width:4,dash:'8 7'});
   text(a,x+569,335,'완만',34,B);
   text(a,x+569,379,'보통',34,G);
   text(a,x+569,423,'가파름',34,O);
  }
  text(a,x+334,548,i===0?'곡선이 왼쪽 · 오른쪽으로 움직여요':'오르막이 짧아지거나 길어져요',37,G);
 });
 const [p1,p2]=panels;
 show(p1.a,'반반 기온이에요');show(p2.a,'가파른지예요');
 const stepPath=path(p2.gr.plot,'M'+p2.gr.x+' '+p2.gr.Y(0)+'H'+p2.gr.X(27)+'V'+p2.gr.Y(100)+'H'+(p2.gr.x+p2.gr.w),R,4);
 stepPath.setAttribute('stroke-dasharray','10 8');show(stepPath,'계단에 가까워져요');o.hide(stepPath,'조금씩 돌려');
 const leftCue=at('반반 기온이에요'),rightCue=at('가파른지예요'),computer=at('조금씩 돌려');
 animate(t=>{
  const a=E.prog(t,leftCue,3.1),b=E.prog(t,rightCue,3.4),u=E.prog(t,computer,6.3);
  const leftDev=.98*Math.sin(Math.PI*2*a), steep=Math.pow(2.0,1.5*Math.sin(Math.PI*2*b));
  const alt=u>0&&u<1?Math.sin(Math.PI*7*u)*(1-u):0;
  const center=27+leftDev+.5*alt;
  const slope=steep+Math.sin(6*Math.PI*u)*.3*(1-u);
  p1.c.shape(center,1);
  p2.c.shape(27,slope);
  p1.dial(-20+(center-27)*62);
  p2.dial(20+Math.log2(slope)*44);
 });
 for(const m of panels){
  const layer=group(m.gr.plot);
  dots(m.gr,{r:8,layer});show(layer,'조금씩 돌려');
 }
 show(box(p,104,617,1303,60,'기록으로 찾은 반반 기온 약 27.4°C · 그림은 27°C',TEAL,soft.t,39),'이십칠 점 사 도예요');
 show(box(p,995,690,414,40,'채점 계산은 계산편에서',G,soft.g,33),'계산편에서');
},2);
SCENES.L14=scene('기준을 옮기면 판단이 바뀌어요',o=>{
 const {p,long,at,show,animate}=o;
 if(!long)p.querySelector('[data-concept]').setAttribute('transform','translate(625 0)');
 const gr=graph(p,long?longPlot:{x:198,y:164,w:541,h:292},long?{}:{tickGap:47});
 const shade=rect(gr.base,gr.X(27),gr.y,gr.X(34)-gr.X(27),gr.h,soft.o);
 shade.setAttribute('data-yes-area','');
 curve(gr,{key:true});
 const lineLayer=group(gr.plot);
 const rule=line(lineLayer,gr.x,gr.Y(50),gr.x+gr.w,gr.Y(50),R,6,'12 8');
 rule.setAttribute('data-threshold','');
 const vertical=line(lineLayer,gr.X(27),gr.Y(50),gr.X(27),gr.Y(0),R,5,'10 8');
 const dot=circle(lineLayer,gr.X(27),gr.Y(50),12,R,'#fff',3);
 const yn=text(gr.marks,(gr.X(27)+gr.X(34))/2,gr.y+47,'예',long?49:42,O);
 const init=at('오십 퍼센트라서'),low=at('삼십 퍼센트로 낮춰서'),high=at('구십 퍼센트처럼 높여요');
 show(shade,init);show(lineLayer,init);show(yn,init);
 animate(t=>{
  const where=t>=high?E.lerp(30,90,E.ease(E.prog(t,high,1.1))):E.lerp(50,30,E.ease(E.prog(t,low,1.1)));
  const px=gr.X(boundary(where)),py=gr.Y(where);
  rule.setAttribute('y1',py);rule.setAttribute('y2',py);
  vertical.setAttribute('x1',px);vertical.setAttribute('x2',px);vertical.setAttribute('y1',py);
  dot.setAttribute('cx',px);dot.setAttribute('cy',py);
  shade.setAttribute('x',px);shade.setAttribute('width',gr.X(34)-px);
  yn.setAttribute('x',(gr.X(34)+px)/2);
  yn.setAttribute('y',Math.max(gr.y+67,py+67));
  gr.g.setAttribute('data-threshold-current',where.toFixed(3));
 });
 const entries=[
  ['기준 50%','27°C부터 예',init],
  ['기준 30% · 재고','약 26.2°C부터',low],
  ['기준 90% · 스팸','약 29.2°C부터',high]
 ];
 entries.forEach(([a,b,start],i)=>{
  const x=long?1157:26+i*257, y=long?227+i*135:562;
  const cw=long?295:252,ch=long?107:86;
  card(p,x,y,cw,ch,'#faf8f8','#f4e3e4',15);
  const row=group(p);
  row.setAttribute('data-threshold-card','');
  card(row,x,y,cw,ch,soft.r,R,15);
  text(row,x+cw/2,y+(long?46:35),a,long?38:32,R);
  text(row,x+cw/2,y+(long?87:72),b,long?35:34,K);
  show(row,start,.34);
  const rim=rect(row,x,y,cw,ch,'none',O,16,5);
  flash(o,rim,'판단이 달라져요',1.15);
 });
},3,670);


SCENES.L15=scene('입력이 여러 개라면',o=>{
 const {p,show,at,step}=o;
 const gr=graph(p,longPlot,{hi:38,xt:[18,22,26,30,34,38]});
 const dry=curve(gr,{key:true});
 const rain=curve(gr,{center:27,color:B,width:6,dash:'14 10'});
 const info=group(p);
 card(info,1162,204,293,178,soft.b,B);
 cloud(info,1307,264,.68);
 show(text(info,1307,352,'강수확률 40%',37,B),'사십 퍼센트인');
 show(info,'강수확률도');
 const who=at('사 도 밀려요');
 show(rain.node,who,.45);
 step(who,u=>{rain.shape(27+4*u,1);dry.node.setAttribute('opacity',1-.44*u);},1.24);
 const shift=group(gr.plot);
 arrowTo(shift,gr.X(27)+14,gr.Y(50),gr.X(31)-17,gr.Y(50),K,6);
 text(shift,gr.X(28.5),gr.Y(50)+66,'+4°C',39,K);
 show(shift,who+.55);
 const x=gr.X(30);
 const marks=group(gr.plot);line(marks,x,gr.y,x,gr.y+gr.h,TEAL,4,'9 7');
 show(marks,'삼십 도라도');
 const hi=circle(marks,x,gr.Y(sig(30)),12,G,'#fff',3);
 const lo=circle(marks,x,gr.Y(sig(30,31)),12,B,'#fff',3);
 show(hi,'구십오 퍼센트');show(lo,'이십칠 퍼센트로');
 show(box(p,1162,413,293,69,'비 소식 없음 · 95%',G,soft.g,35),'구십오 퍼센트');
 show(box(p,1162,500,293,69,'비 소식 있음 · 27%',B,soft.b,35),'이십칠 퍼센트로');
 show(box(p,1157,627,301,68,'예시 숫자',TEAL,soft.t,36),'설명을 위한 예시예요');
});
SCENES.L16=scene('이름이 왜 로지스틱일까요?',o=>{
 const {p,show,at}=o;
 const gr=graph(p,{x:140,y:253,w:824,h:349},{labels:false});
 const graphic=curve(gr,{width:10,key:true});
 drawIn(o,graphic.node,'시그모이드',1.25);
 show(box(p,179,133,673,76,'시그모이드 = 로지스틱 함수',G,soft.g,44),'시그모이드');
 const note=group(p);
 card(note,1001,209,449,287,soft.t,TEAL);
 text(note,1226,275,'베르휠스트',50,TEAL);
 text(note,1226,347,'1830~1840년대',43,K);
 text(note,1226,422,'인구가 늘어나는 모양',43,TEAL);
 show(note,'베르휠스트가');
 const crowds=[['처음엔 천천히',21,1,155,508],['중간엔 빠르게',27,4,397,400],['나중엔 더 못 늘고',33,9,727,293]];
 crowds.forEach(([when,t,n,x,y],i)=>{
  const a=group(p),cc=i===0?B:i===1?TEAL:G;
  const drawSize=longIconScale(n),cx=gr.X(t),cy=gr.Y(sig(t));
  line(a,cx,cy,cx,cy+61,cc,4,'8 8');
  circle(a,cx,cy,11,cc,'#fff',3);
  for(let j=0;j<n;j++){
   const ix=x+(j%5)*drawSize*.74,iy=y+Math.floor(j/5)*drawSize*.85;
   icon(a,i===0?'personB':'personA','8 9 104 175',ix,iy,drawSize,drawSize*1.06);
  }
  show(a,when,.43);
 });
 show(box(p,253,650,981,67,'이름은 회귀, 쓰임은 분류',G,soft.g,46),'분류에');
 function longIconScale(n){return n===1?86:n===4?67:50;}
});
SCENES.L17=scene('88%는 틀림없다는 뜻이 아니에요',o=>{
 const {p,show,step,at}=o;
 const left=group(p),right=group(p);
 card(left,77,140,681,565,soft.o,O);
 card(right,790,140,653,565,soft.t,TEAL);
 text(left,414,218,'29°C · 88%',57,O);
 text(right,1117,218,'27°C · 50%',57,TEAL);
 const square=28, pitch=35, x0=242,y0=260, blueCells=[];
 for(let i=0;i<100;i++){
  const cell=rect(left,x0+(i%10)*pitch,y0+Math.floor(i/10)*pitch,square,square,i>=88?B:O,'#fff',5,1.8);
  cell.setAttribute('data-probability-cell',i>=88?'NO':'YES');
  if(i>=88)blueCells.push(cell);
 }
 step('백 번 중 열두 번쯤은',(u,q,start)=>{
  for(const cell of blueCells)cell.setAttribute('opacity',q<start?1:.71+.29*Math.cos(Math.min(q-start,1.15)*Math.PI*2/1.15));
 },1.18);
 text(left,414,676,'넘음 88 · 못 넘음 12',39,K);
 show(left,'팔십팔 퍼센트는');
 const gr=graph(right,{x:925,y:270,w:368,h:117},{lo:25,hi:29,labels:false,xt:[26,28]});
 dots(gr,{r:13,order:[[26,100],[26,0],[28,100],[28,0]]});
 text(gr.marks,gr.X(26),gr.y+gr.h+48,'26°C',37,K);
 text(gr.marks,gr.X(28),gr.y+gr.h+48,'28°C',37,K);
 show(gr.g,'결과가 갈렸죠');
 const a=group(right);card(a,863,484,503,78,'#fff','#acbbb3');
 text(a,1077,534,'50개 팔림',42,K);mark(a,1261,524,R,18);
 const b=group(right);card(b,863,590,503,78,'#fff',G);
 text(b,1089,640,'넘을지 반반',42,G);
 circle(b,1260,630,21,'none',G,6);
 show(a,'쉰 개가 팔린다는');show(b,'반반이라는');
 show(right,'결과가 갈렸죠',.4);
});
SCENES.L18=scene('오르막이 한 곳뿐이에요',o=>{
 const {p,show,at}=o;
 const gr=graph(p,{x:218,y:261,w:902,h:304},{lo:-5,hi:37,xt:[0,5,10,15,20,25,30,35],yt:[0,100],
  outcome:true,yLabels:{0:'아니오',100:'예'},yTitle:'산책하기 좋은 날',tickGap:79});
 const example=[[-2,0],[3,0],[8,0],[12,100],[15,100],[18,100],[21,100],[24,100],[29,0],[32,0],[35,0]];
 const samples=dots(gr,{order:example,r:13});
 samples.filter(d=>d.y===0).forEach((d,i)=>show(d.a,at('너무 추워도 너무 더워도')+.09*i));
 const g=curve(gr,{center:10,steep:.4,width:6,key:true});
 drawIn(o,g.node,'한 방향으로만',1.25);
 for(const t of [29,32,35]){
  show(circle(gr.plot,gr.X(t),gr.Y(0),24,'none',R,5),'나타내지 못해요');
 }
 show(box(p,1151,161,291,65,'예시 숫자',TEAL,soft.t,39),'산책하기 좋은 날을');
 const panel=group(p);card(panel,1151,319,291,254,soft.g,G);
 const x=1296,y=368;
 line(panel,x,y,x-72,y+88,G,6);line(panel,x,y,x+72,y+88,G,6);
 circle(panel,x,y,16,G);circle(panel,x-72,y+88,16,TEAL);circle(panel,x+72,y+88,16,O);
 text(panel,x,529,'결정 트리',43,G);
 show(panel,'결정 트리');
});
SCENES.L19=scene('생활 속 로지스틱 회귀',o=>{
 const {p,show,at}=o;
 const items=[
  ['메일함','스팸일 확률','mail','141 131 178 128','메일의 특징',B,soft.b],
  ['구급·병원','살아날 확률','aid','581 131 158 128','응급의학에서',R,soft.r],
  ['은행·대출','갚지 못할 가능성','house','1000 127 180 140','금융에서는',O,soft.o]
 ];
 items.forEach(([title,result,key,view,when,col,fill],i)=>{
  const x=46+i*492,w=446,y=146;
  card(p,x,y,w,508,'#f8faf9','#dce5df');
  const a=group(p);
  card(a,x,y,w,508,fill,col);
  text(a,x+w/2,214,title,48,col);
  icon(a,key,view,x+111,244,224,174);
  const gr=graph(a,{x:x+92,y:435,w:264,h:114},{labels:false,xt:[20,26,32]});
  drawIn(o,curve(gr,{width:6}).node,at(when)+.32,.97);
  text(a,x+w/2,616,result,43,col);
  show(a,when,.40);
 });
});
SCENES.L20=scene('확률 곡선으로 예/아니오 맞히기',o=>{
 const {p,show,at}=o;
 const rows=[
  [1,'곡선의 높이는 확률이에요','곡선의 높이는'],
  [2,'기록에 맞게 S자 곡선을 그려요','에스 자 곡선을'],
  [3,'50%부터 시작해 기준을 옮겨요','기준은 오십 퍼센트가']
 ];
 const a=group(p);card(a,66,139,1391,422,'#f8fcf9','#c2ddcd',26);
 rows.forEach(([n,s,when],i)=>{
  const y=168+i*120;
  const li=group(a);card(li,105,y,880,97,'#fff','#c7dfd0',20);
  pill(li,130,y+24,n);
  text(li,295,y+63,s,42,concepts[n-1],800,'start');
  flash(o,rect(li,105,y,880,97,'none',concepts[n-1],20,5),when,1.55);
 });
 const gr=graph(a,{x:1047,y:255,w:347,h:219},{labels:false,xt:[20,26,32]});
 curve(gr,{width:7,key:true});
 line(gr.plot,gr.x,gr.Y(50),gr.x+gr.w,gr.Y(50),R,5,'11 7');
 show(box(p,67,609,705,77,'다음: 로지스틱 회귀 계산편',TEAL,soft.t,38),'다음 계산편과');
 show(box(p,791,609,663,77,'블로그: 로지스틱 회귀 개념편',G,soft.g,38),'다음 계산편과');
});
SCENES.S1E=scene('기록만 보고 확률을 구할까요?',o=>{
 const {p,show}=o;
 const gr=graph(p,shortPlot,{outcome:true,yt:[0,100],yLabels:{0:'아니오',100:'예'},yTitle:'80개 넘음'});
 dots(gr,{r:12});
 const iconCloud=cloud(p,445,147,.72);
 iconCloud.setAttribute('data-s1e-cloud','');
 show(iconCloud,0,.31);
 const cross=mark(p,451,148,R,28);
 cross.setAttribute('data-s1e-cross','');
 show(cross,'일기예보 없이');
 show(box(p,340,318,203,103,'?%',TEAL,soft.t,61),'어떻게 구할까요');
});
SCENES.S2A=scene('열이틀 동안의 기록을 숫자로',o=>{
 const {p,show,at}=o;
 const gr=graph(p,{x:209,y:230,w:538,h:219},{outcome:true,yt:[0,100],yLabels:{0:'0(못 넘음)',100:'1(넘음)'},yTitle:'80개 넘음',yTitleGap:162});
 const pts=dots(gr);
 pts.forEach(({a},i)=>show(a,at('적었어요')+i*.109,.18));
 for(const d of pts)flash(o,circle(gr.plot,gr.X(d.t),gr.Y(d.y),22,'none',d.y===100?O:B,4),d.y===100?'일':'영이에요',.9);
 show(box(p,245,566,350,64,'넘을 확률은?',TEAL,soft.t,40),'확률을');
});
SCENES.S2E=scene('이 곡선을 어떻게 맞춰 그릴까요?',o=>{
 const {p,show,step}=o;
 const gr=graph(p,{x:172,y:232,w:567,h:183});
 const a=curve(gr,{width:7,key:true});
 step('어떻게 맞춰',u=>a.shape(27+1.2*Math.sin(2*Math.PI*u),1),1.18);
 const question=group(p);
 for(const [x,col] of [[310,TEAL],[511,G]]){
  circle(question,x,575,43,'#fff',col,5);
  text(question,x,593,'?',49,col);
 }
 show(question,'그릴까요');
});
SCENES.S3A=scene('곡선에서 확률을 읽어요',o=>{
 const {p,at,show}=o;
 const gr=graph(p,{x:198,y:173,w:541,h:292},{tickGap:47});
 const cg=curve(gr,{key:true,width:7});
 drawIn(o,cg.node,'곡선이 있어요',.65);
 const a=at('오십 퍼센트'),b=at('팔십팔 퍼센트예요');
 pointer(o,gr,27,50,a-.12,a+.23,{small:true,label:false});
 pointer(o,gr,29,88,b-.12,b+.23,{small:true,label:false});
 show(box(p,49,576,324,53,'27°C · 50%',TEAL,soft.t,40),a);
 show(box(p,448,576,324,53,'29°C · 88%',TEAL,soft.t,40),b);
 show(box(p,282,106,260,47,'기준 ?%',R,soft.r,41),'판단해야');
});
SCENES.S3E=scene('확률 곡선은 어떻게 그릴까요?',o=>{
 const {p,show,hide}=o;
 const gr=graph(p,shortPlot);
 curve(gr,{key:true});
 const temp=boundary(90),red=group(gr.plot);
 line(red,gr.x,gr.Y(90),gr.x+gr.w,gr.Y(90),R,5,'10 7');
 line(red,gr.X(temp),gr.Y(90),gr.X(temp),gr.Y(0),R,4,'9 7');
 hide(red,'기준과 비교할',.85);
 const q=group(p);
 circle(q,408,157,35,'#fff',TEAL,4);
 text(q,408,179,'?',58,TEAL);
 show(q,'어떻게 그릴까요');
});
for(const id of ['S1C','S1D']){
 SCENES[id]={
  init(){
   const next=document.getElementById('ctanext');
   const label=next?.firstElementChild;
   if(!label)return;
   const title=next.textContent.slice(label.textContent.length);
   const cut=title.indexOf(' 확률이 ');
   if(cut<0)return;
   next.replaceChildren(label,title.slice(0,cut+1),document.createElement('br'),title.slice(cut+1));
  },
  frame(){}
 };
}
for(const id of ['S2C','S2D','S3C','S3D'])SCENES[id]={init(){},frame(){}};
})();
