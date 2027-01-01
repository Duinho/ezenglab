// GPS 장면표 L01–L17. 위성·휴대폰·거리 원은 블로그 도해의 모양과 색을 따른다.
const SCENES={L02:INTRO,L17:{
  init(ctx){
    OUTRO.init.call(this,ctx);
    this.prev[0].textContent='◀ UART';
    this.next[0].textContent='통신 재생목록 ▶';
  },
  frame:OUTRO.frame,
}};
(() => {
const ink='#243631',muted='#505e59',rule='#d4e2db',pale='#eef6f1';
const teal='#00798c',purple='#7b4fb5',orange='#a54d12',red='#bd3849',blue='#3a6db5',green='#08784f';
const accent=[teal,purple,orange,green];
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
function scene(title,draw,concept,portrait) {
  return {
    init(ctx){
      const vertical=!ctx.long&&portrait;
      const width=vertical?820:1512,height=vertical?650:750;
      const p=el('svg',{class:'abs',width,height,viewBox:'0 0 '+width+' '+height,
        style:{left:vertical?'20px':'204px',top:vertical?'15px':'80px'}},ctx.stage);
      if(vertical){
        rect(p,10,12,800,67,pale,'none',18);
        text(p,410,46,title,40);
      }else{
        rect(p,28,24,1456,76,pale,'none',18);
        text(p,756,62,title,43);
        if(concept)card(p,48,36,150,52,'개념 '+concept,accent[concept-1],'#fff',31);
      }
      this.actions=[];
      const motion=(phrase,at,apply,duration=.44)=>{
        const start=cue(ctx,phrase,at);
        this.actions.push(t=>apply(E.ease(E.prog(t,start,duration)),Math.max(0,t-start)));
      };
      const show=(node,phrase,at)=>{
        node.setAttribute('opacity',0);
        motion(phrase,at,u=>node.setAttribute('opacity',u));
      };
      (vertical?portrait:draw)(p,show,motion);
    },
    frame(ctx,t){for(const action of this.actions)action(t);},
  };
}
const circle=(p,cx,cy,r,stroke,fill='none')=>el('circle',{cx,cy,r,stroke,fill,'stroke-width':4},p);
const dotted=(p,x,y,X,Y,c=teal)=>line(p,x,y,X,Y,c,5,'10 10');
function sat(p,x,y,s=1,color='#9aa3ab') {
  const g=el('g',{transform:'translate('+x+' '+y+') scale('+s+')'},p);
  line(g,-34,0,34,0,'#606771',6);
  for(const left of [-60,24]){
    rect(g,left,-12,36,24,blue,'#264a80',2);
    line(g,left+18,-10,left+18,10,'#c3dbf7',2);
  }
  rect(g,-16,-18,32,36,color,'#555',5);
  return g;
}
function phone(p,x,y,s=1) {
  const g=el('g',{transform:'translate('+x+' '+y+') scale('+s+')'},p);
  rect(g,-26,-46,52,92,'#2b2e32','none',9);
  rect(g,-21,-38,42,72,'#cfe6f7','none',5);
  line(g,-17,11,17,5,'#fff',7);line(g,-6,-34,3,31,'#fff',6);
  return dot(g,0,-5,7,red);
}
function building(p,x,y,w,h) {
  rect(p,x,y,w,h,'#b9c0c6','#7d8790',5);
  for(let col=0;col<3;col++)for(let row=0;row<Math.floor(h/55);row++)
    rect(p,x+14+col*(w-28)/3,y+14+46*row,(w-28)/3-8,20,'#e8eef3','none',2);
}
const crossAt=(p,x,y)=>cross(p,x,y,17);
function sourceRow(p,c,y,s,n,step) {
  for(let i=0;i<n;i++)sat(p,c+(i-(n-1)/2)*step,y,s,i===3?'#ffca9e':undefined);
}
function ranges(p,x,y,s,count=3,mark=true) {
  const offsets=[[-70,0],[70,0],[0,-75]],pt=[x,y+44*s];
  const rings=offsets.slice(0,count).map(([dx,dy],i)=>{
    const cx=x+dx*s,cy=y+dy*s,r=Math.hypot(cx-pt[0],cy-pt[1]);
    return {node:circle(p,cx,cy,r,accent[i]),cx,cy,r};
  });
  rings.forEach(({cx,cy})=>sat(p,cx,cy,.32));
  const point=mark?dot(p,...pt,9,red):null;
  return {rings,point,pt};
}
function frameCard(p,x,y,w,h,color=rule){
  rect(p,x,y,w,h,'#fff',color,21);
  return group(p);
}
function lines(p,x,y,values,size=34,color=ink,gap=44){
  values.forEach((value,i)=>text(p,x,y+i*gap,value,size,color));
}
SCENES.L01=scene('실내에서 GPS가 튀는 이유',(p,show,motion)=>{
  rect(p,82,132,1348,536,'#fff',rule,21);
  const intro=group(p);
  sat(intro,575,207,1.15);building(intro,378,347,395,248);
  dotted(intro,575,238,575,343);const pin=phone(intro,575,481,1.38);
  const handset=pin.parentElement;
  motion('건물 안에 들어가면',.08,u=>handset.setAttribute('transform','translate('+(331+244*u)+' 481) scale(1.38)'),1.1);
  const rim=rect(intro,493,171,164,72,'none',green,12);
  motion('위성은 그대로',.46,(u,t)=>rim.setAttribute('opacity',t>0&&t<1.5?Math.sin(Math.PI*t/1.5):0));
  motion('GPS를',.82,u=>intro.setAttribute('transform','translate('+575*.12*u+' '+369*.12*u+') scale('+(1-.12*u)+')'));
  motion('엉뚱한 곳으로 튀거나',.28,(u,t)=>{pin.setAttribute('cx',15*Math.sin(9*t)*(1-u*.4));pin.setAttribute('cy',-4+18*Math.sin(13*t)*(1-u*.4));},1.4);
  show(crossAt(intro,575,344),'건물',.3);
  const up=group(p);
  dotted(up,865,520,865,251,muted);arrow(up,865,314,865,247,muted);
  crossAt(up,865,390);
  text(up,1136,391,'보내지 않아요',40,muted);
  show(up,'아무것도 보내지 않는데',.59);
  show(text(p,1112,521,'GPS',105,teal),'GPS를',.82);
});
SCENES.L03=scene('위성의 시각 신호로 내 위치를 찾아요',(p,show,motion)=>{
  const signals=group(p);
  for(const x of [370,756,1142]){
    sat(signals,x,175,.84);
    show(card(signals,x-100,222,200,51,'지금 몇 시',teal,pale,30),'지금 몇 시',.17);
    const ray=dotted(signals,x,290,x,290);
    motion('걸린 시간으로',.31,u=>{ray.setAttribute('x2',x+(756-x)*u);ray.setAttribute('y2',290+163*u);},.85);
  }
  const disks=group(signals);ranges(disks,756,488,.66,3,false);
  motion('거리를 겹쳐서',.46,(u,t)=>disks.setAttribute('opacity',t>0&&t<2.1?Math.sin(Math.PI*t/2.1):0));
  phone(signals,756,517,1.0);show(signals,'위성',.12);
  show(card(p,927,486,251,56,'인터넷 없음',muted,'#f1f3f4',32),'인터넷이 안 되는 곳',.87);
  const a=frameCard(p,80,586,660,123),b=frameCard(p,772,586,660,123);
  rect(a,131,632,72,38,teal,'none');rect(a,300,632,72,38,teal,'none');
  arrow(a,222,630,280,630);arrow(a,280,674,222,674);
  text(a,569,650,'UART·I2C: 주고받기',33);
  sat(b,880,650,.56);arrow(b,937,650,1027,650,teal);phone(b,1052,650,.47);
  text(b,1228,650,'GPS: 받기만',34,teal);
  show(a,'주고받',.61);show(b,'받기만',.77);
});
SCENES.L04=scene('GPS에 관한 두 가지 수수께끼',(p,show,motion)=>{
  const a=frameCard(p,62,132,674,560),b=frameCard(p,776,132,674,560);
  card(a,91,154,63,57,'1','#fff',teal,33);text(a,405,184,'실내에서는 안 잡혀요',39);
  sat(a,399,269,.82);dotted(a,399,297,399,364);
  building(a,270,367,258,194);phone(a,399,495,.91);crossAt(a,399,363);
  card(b,805,154,63,57,'2','#fff',orange,33);text(b,1120,184,'처음 켜면 한참 걸려요',39);
  rect(b,995,240,240,143,'#1f8a9a','none',18);card(b,1055,274,120,76,'GPS',ink,'#c9ced2',34);
  const count=text(b,1113,457,'찬 시작 약 0초',56,orange);
  motion('약 27초',.57,u=>count.textContent='찬 시작 약 '+Math.round(27*u)+'초',1.05);
  show(text(b,1113,542,'뜨거운 시작 약 1초',37),'약 1초가',.72);
  show(text(a,399,630,'?',52,muted),'개념으로 풀려요',.87);
  show(text(b,1113,630,'?',52,muted),'개념으로 풀려요',.87);
  show(a,'첫째',.13);show(b,'둘째',.37);
});
SCENES.L05=scene('GPS를 이해하는 네 가지 개념',(p,show)=>{
  const captions=[['거리 = 시간 × 빠르기','걸린 시간으로 거리를 재요'],['거리 셋으로 위치','겹치는 곳이 내 위치예요'],
    ['넷째 위성과 시계','위치와 시계 오차를 함께 풀어요'],['상대성 보정','빠르게 가는 시계를 맞춰요']];
  captions.forEach(([title,desc],i)=>{
    const x=64+702*(i%2),y=129+298*Math.floor(i/2),c=x+341;
    const g=frameCard(p,x,y,682,274,accent[i]);
    card(g,x+25,y+18,128,49,'개념 '+(i+1),accent[i],pale,30);text(g,x+170,y+44,title,35,ink,'start');
    if(i===0){sat(g,c-185,y+135,.8);dotted(g,c-109,y+135,c+135,y+135);phone(g,c+170,y+135,.86);text(g,c+13,y+172,'약 0.07초',32,teal);}
    if(i===1)ranges(g,c,y+164,.48);
    if(i===2){sourceRow(g,c,y+116,.66,4,115);text(g,c,y+178,'시계 맞춤',35,orange);}
    if(i===3)text(g,c,y+141,'+45µs − 7µs = +38µs',45,green);
    text(g,c,y+239,desc,32);
    show(g,'개념 '+(i+1),.1+i*.2);
  });
});
SCENES.L06=scene('네 개념으로 내 위치를 찾는 네 컷',(p,show,motion)=>{
  const titles=['위성이 시각을 보내요','걸린 시간으로 거리','거리 원이 겹치는 곳','넷째 위성으로 시계 맞춤'];
  const concept=[4,1,2,3],when=['첫째','둘째','셋째','넷째'];
  titles.forEach((title,i)=>{
    const x=62+708*(i%2),y=122+302*Math.floor(i/2),c=x+341,n=concept[i];
    const g=frameCard(p,x,y,680,277,accent[n-1]);
    card(g,x+22,y+17,55,52,String(i+1),'#fff',accent[n-1],31);
    text(g,x+96,y+43,title,32,ink,'start');card(g,x+520,y+17,135,52,'개념 '+n,accent[n-1],pale,30);
    if(i===0){sourceRow(g,c,y+134,.8,3,166);text(g,c,y+222,'지금 몇 시',36,green);}
    if(i===1){sat(g,c-192,y+138,.78);dotted(g,c-111,y+139,c+135,y+139);phone(g,c+180,y+138,.85);text(g,c,y+224,'거리 = 걸린 시간 × 빛의 빠르기',35,teal);}
    if(i===2){
      const d=ranges(g,c,y+160,.45);
      motion('셋째',.46,(u,t)=>{
        d.rings.forEach(({node,r},j)=>{node.setAttribute('stroke-dasharray',2*Math.PI*r);node.setAttribute('stroke-dashoffset',2*Math.PI*r*(1-Math.min(1,Math.max(0,t-.40*j))));});
        d.point.setAttribute('opacity',t>1.8?1:0);
      },1.9);
      text(g,c,y+237,'세 원이 만나는 한 점이 내 위치',32,purple);
    }
    if(i===3){sourceRow(g,c,y+126,.68,4,127);lines(g,c,y+192,['위치 셋 + 시계 하나 = 모르는 값 넷','그래서 위성이 적어도 넷'],32,orange,43);}
    show(g,when[i],.09+i*.22);
  });
});
SCENES.L07=scene('거리 = 걸린 시간 × 빛의 빠르기',(p,show,motion)=>{
  const orbit=group(p);
  el('path',{d:'M52 719Q786 455 1461 719Z',fill:'#dbe9f5',stroke:'#86adca','stroke-width':4},p);
  sat(orbit,412,204,1.28);phone(p,1261,579,1.18);
  dotted(orbit,477,229,1222,550);text(orbit,813,275,'약 20,200km',42,teal);
  show(orbit,'20,200km 높이에서',.1);
  const packet=dot(p,477,229,10,teal);
  motion('0.067초가',.24,(u,t)=>{
    packet.setAttribute('opacity',t>0&&u<1?1:0);
    packet.setAttribute('cx',477+745*u);packet.setAttribute('cy',229+321*u);
  },1.1);
  show(card(p,782,169,657,62,'빛의 빠르기 약 30만 km/s → 약 0.067초',teal,'#fff',31),'0.067초가',.24);
  const labels=[['1/1,000초 틀리면','약 300km','1/1,000초 틀리면'],
    ['1/1,000,000초 틀리면','약 300m','100만분의 1초'],
    ['10억분의 1초 틀리면','약 30cm','10억분의 1초만']];
  labels.forEach(([a,b,when],i)=>{
    const y=398+i*81,g=frameCard(p,77,y,625,69);
    text(g,273,y+35,a,34,red);text(g,586,y+35,b,34);
    show(g,when,.46+i*.14);
  });
  const highlight=group(p);rect(highlight,320,161,184,86,'none',green,19);show(highlight,'아주 정확해야',.89);
},1);
SCENES.L08=scene('건물 안에서는 왜 안 잡힐까요?',(p,show,motion)=>{
  const left=frameCard(p,63,130,666,502,red),right=frameCard(p,757,130,692,502,teal);
  text(left,396,176,'막혀요',41,red);text(right,1103,176,'튕겨요',41,teal);
  sat(left,395,240,.8);building(left,260,355,270,207);phone(left,395,487,.8);
  const blocked=group(left);dotted(blocked,395,272,395,351);crossAt(blocked,395,353);
  show(blocked,'벽과 지붕에',.18);
  sat(right,921,240,.77); building(right,804,396,139,184);building(right,1310,326,102,254);
  dotted(right,924,273,868,394,muted);
  const bounced=group(right);poly(bounced,[[955,263],[1310,379],[1117,527]],teal,5,'10 10');
  show(bounced,'튕긴 신호가',.46);
  show(text(right,1126,400,'더 먼 길 → 더 오래',31,teal),'더 오래 걸려요',.54);
  const location=phone(right,1100,550,.99);
  motion('엉뚱한 곳으로',.66,u=>location.setAttribute('cx',15*u));
  show(text(right,1231,518,'엉뚱한 곳',31,red),'엉뚱한 곳으로',.66);
  show(card(p,296,650,920,65,'하늘이 트인 곳에서 잘 돼요',teal,pale,38),'하늘이 트인',.83);
},null,shortBuildings);
SCENES.L09=scene('거리 셋으로 위치를 좁혀요',(p,show,motion)=>{
  const captions=[['위성 하나','원 위 어딘가'],['위성 둘','두 점'],['위성 셋','한 점']];
  captions.forEach(([title,desc],i)=>{
    const x=55+472*i,c=x+228,y=132,when=['위성 하나까지의','위성 둘이면','위성 셋이면'][i];
    const g=frameCard(p,x,y,456,452,accent[i]);
    card(g,c-103,155,206,66,title,accent[i],pale,36);
    if(i===0){
      circle(g,c,379,108,teal);sat(g,c,379,.55);
      const point=dot(g,c+108,379,10,red);
      motion(when,.12,u=>{point.setAttribute('cx',c+108*Math.cos(u*2*Math.PI));point.setAttribute('cy',379+108*Math.sin(u*2*Math.PI));},2.1);
    } else {
      const d=ranges(g,c,417,.90,i+1);
      if(i===1)dot(g,c,417-44*.90,9,red);
      if(i===2){
        const shade=el('ellipse',{cx:c,cy:417,rx:117,ry:44,fill:'none',stroke:purple,'stroke-width':3,'stroke-dasharray':'6 8'},g);
        show(shade,'원이 아니라 공이에요',.65);
        d.point.parentElement.appendChild(d.point);
      }
    }
    text(g,c,546,desc,37);
    show(g,when,.1+i*.19);
  });
  const note=group(p);
  rect(note,126,612,1260,99,pale,rule,16);
  lines(note,756,642,['평면 그림이에요. 실제로는 공(구)이라 셋으로 두 점까지 좁히고,','넷째 위성으로 정해요'],33,muted,41);
  show(note,'넷째 위성이',.84);
},2);
SCENES.L10=scene('위성은 왜 넷이어야 할까요?',(p,show,motion)=>{
  const a=frameCard(p,60,129,680,506,orange),b=frameCard(p,772,129,680,506,purple);
  card(a,182,151,436,62,'수신기 시계가 조금 빠르면',orange,pale,34);
  const shape=ranges(a,400,411,.75);
  motion('조금 빠르면',.19,u=>{
    shape.rings.forEach(({node,r})=>{node.setAttribute('r',r+31*u);node.setAttribute('stroke-dasharray',u>.4?'10 9':'');});
    shape.point.setAttribute('opacity',1-u);
  },1.35);
  const warn=group(a);lines(warn,400,538,['모든 거리가 같이 틀려','원이 한 점에서 안 만나요'],34,red,42);show(warn,'같이 틀려',.36);
  card(b,922,151,380,62,'모르는 값 넷',purple,pale,38);
  [['동서 위치','동서'],['남북 위치','남북'],['높이','높이'],['수신기 시계 오차','시계 오차 하나를']].forEach(([label,when],i)=>{
    const x=807+322*(i%2),y=256+95*Math.floor(i/2);
    show(card(b,x,y,292,68,label,i===3?orange:purple,i===3?'#fff4df':'#f4edf9',33),when,.39+i*.09);
  });
  show(text(b,1112,520,'식이 넷 필요 → 위성 넷',39),'위성이 넷',.74);
  const globe=group(p);
  circle(globe,611,689,29,blue,'#dbe9f5');
  for(let i=0;i<10;i++){const angle=i*.2*Math.PI;dot(globe,611+53*Math.cos(angle),689+33*Math.sin(angle),4,teal);}
  text(globe,853,689,'지구 둘레에 적어도 24개',35,teal);show(globe,'24개',.89);
},3,shortClock);
SCENES.L10A=SCENES.L10;
SCENES.L11=scene('GPS의 장단점',(p,show)=>{
  const rows=[
    ['장점',['수신기가 몇 대든','인터넷 없이도','거의 어디서나'],green,'장점은'],
    ['단점',['건물에 막히고 튕겨요','처음 켜면 시간이 걸려요','1초에 50비트로 느려요'],red,'단점은'],
    ['잘 맞는 곳',['하늘이 트인 밖','지도 · 드론 · 자동차','시계 맞추기'],teal,'잘 맞아요'],
  ];
  rows.forEach(([header,values,color,when],i)=>{
    const x=62+i*470,c=x+223,g=frameCard(p,x,148,446,535,color);
    card(g,c-136,174,272,68,header,color,pale,39);
    if(i===0){sat(g,c,302,.88);for(const dx of [-88,0,88]){dotted(g,c,327,c+dx,386);phone(g,c+dx,421,.65);}}
    if(i===1){building(g,c-92,294,184,167);dotted(g,c-142,267,c-92,316);crossAt(g,c-94,315);}
    if(i===2){rect(g,c-97,297,194,157,'#dbe9f5',blue,22);line(g,c-78,338,c+77,406,'#fff',11);line(g,c+33,309,c-44,437,'#fff',11);circle(g,c,362,25,red,red);el('path',{d:'M'+(c-20)+' 378L'+c+' 418L'+(c+20)+' 378Z',fill:red},g);dot(g,c,362,10,'#fff');}
    values.forEach((value,j)=>show(text(g,c,522+j*59,value,34,color),when,.07+i*.26+j*.035));
  });
});
SCENES.L12=scene('통신 시리즈 비교표',(p,show,motion)=>{
  const widths=[126,233,193,224,212,205,248];
  const headers=[['통신'],['쓰는 선'],['동기·비동기'],['흔한 속도'],['거리'],['연결 수'],['잘 받았는지 확인']];
  const rows=[
    [['UART'],['TX·RX','(+GND)'],['비동기'],['9600~','115200bps'],['TTL은 짧게','RS-232는','약 15m'],['1:1'],['패리티(선택)']],
    [['I2C'],['SDA·SCL','(+GND)'],['동기'],['100k·400k','bit/s'],['보드 안','약 2~3m'],['7비트','주소로 보통','112개까지'],['바이트마다','ACK']],
    [['GPS'],['선 없음','전파','1575.42MHz'],['한 방향 방송'],['50bit/s'],['약','20,200km'],['받는 쪽은','몇 대든'],['30비트마다','패리티 6비트']],
  ];
  const cues=['GPS 줄을','쓰는 선','한 방향 방송','50bit/s','20,200km','몇 대든','패리티'];
  const uart=[];
  const metrics=document.createElement('canvas').getContext('2d');
  [headers,...rows].forEach((cells,i)=>{
    let x=44;
    const y=128+[0,87,215,343][i],h=i===0?87:128;
    cells.forEach((values,j)=>{
      const w=widths[j],g=group(p),cell=rect(g,x,y,w,h,i===0?pale:'#fff',rule,3);
      cell.setAttribute('id','gps-table-'+i+'-'+j);
      if(i===1)uart.push(cell);
      values.forEach((value,k)=>{
        const t=text(g,x+w/2,y+h/2+(k-(values.length-1)/2)*39,value,i===0&&j!==6?32:30,i===3?teal:i===0?ink:muted);
        if(i===0){
          cell.dataset.layoutRole='cell';cell.dataset.layoutId=cell.id;
          t.dataset.layoutRole='table-header';t.dataset.layoutTarget=cell.id;
          t.setAttribute('dominant-baseline','alphabetic');
          let centered=false;
          motion('',0,()=>{
            if(centered)return;
            const style=getComputedStyle(t);
            metrics.font=style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
            const inkBox=metrics.measureText(value);
            t.setAttribute('y',y+h/2+(inkBox.actualBoundingBoxAscent-inkBox.actualBoundingBoxDescent)/2);
            centered=document.fonts.check(metrics.font,value);
          });
        }
      });
      if(i===3)show(g,cues[j],.13+j*.095);
      x+=w;
    });
  });
  const chain=group(p);
  sat(chain,280,663,.62);text(chain,280,711,'위성',30);
  arrow(chain,338,663,666,663,teal);text(chain,499,630,'GPS 줄',31,teal);
  rect(chain,688,640,140,48,teal,'none');text(chain,758,663,'모듈',31,'#fff');
  arrow(chain,853,663,1169,663,blue);text(chain,1010,630,'UART 줄',31,blue);
  rect(chain,1190,640,169,48,blue,'none');text(chain,1274,663,'아두이노',31,'#fff');
  show(chain,'다시 UART예요',.88);
  motion('다시 UART예요',.88,u=>uart.forEach(cell=>cell.setAttribute('fill',u>0?'#ebf4fd':'#fff')));
});
SCENES.L13=scene('아두이노로 GPS 모듈 읽기',(p,show,motion)=>{
  const hardware=group(p);
  show(card(p,310,121,900,67,'TX → RX, RX → TX (엇갈려 이어요)',teal,pale,38),'엇갈려 이어요',.29);
  const left=frameCard(hardware,59,216,760,307,rule);
  text(left,210,245,'아두이노 우노',34,blue);text(left,655,245,'GPS 모듈',34,blue);
  rect(left,96,278,179,219,'#1f8a9a','none',16);rect(left,105,367,25,80,'#262c34','none',12);
  rect(left,83,295,54,56,'#c9ced2','#7f8792',6);
  rect(left,629,278,148,219,'#3974ad','none',16);rect(left,738,314,25,117,'#dbe3ea','#7f8792',8);
  const ss=[309,364,419,474],rr=ss;
  const a=['5V','GND','4번(RX)','3번(TX)'],b=['VCC','GND','TX','RX'];
  const color=[red,ink,teal,orange],cues=['5V는','GND는','TX와','RX는'];
  ss.forEach((y,i)=>{
    dot(left,275,y,7,color[i]);dot(left,629,rr[i],7,color[i]);
    text(left,251,y,a[i],29,'#fff','end');text(left,651,rr[i],b[i],29,'#fff','start');
    const wire=group(left);
    line(wire,275,y,629,rr[i],color[i],6);
    show(wire,cues[i],.18+i*.04);
  });
  show(hardware,'UART로 보내요',.08);
  const monitor=group(p);
  rect(monitor,842,216,612,310,'#20272b','none',19);
  const nmea=['$GPGGA,092750.000,','5321.6802,N,','00630.3372,W,','1,8,1.03,61.7,M,…*76'];
  const entries=nmea.map((value,i)=>text(monitor,888,268+58*i,value,37,'#b7ef90','start'));
  motion('9600bps로',.38,u=>{
    let remaining=Math.floor(u*nmea.join('').length);
    entries.forEach((node,i)=>{node.textContent=nmea[i].slice(0,Math.max(0,remaining));remaining-=nmea[i].length;});
  },2.4);
  show(monitor,'9600bps로',.38);
  show(text(p,1148,558,'9600bps로 1초마다 문장이 와요',33),'9600bps로',.38);
  const readouts=[
    [['092750.000','09:27:50'],'9시 27분 50초'],
    [['5321.6802,N','북위 53도','21.6802분'],'북위 53도'],
    [['8','위성 8개'],'위성 8개로'],
  ];
  readouts.forEach(([values,when],i)=>{
    const x=576+293*i,g=frameCard(p,x,588,272,126,teal);
    lines(g,x+136,652-(values.length-1)*17,values,30,teal,35);show(g,when,.56+i*.1);
  });
  const orbit=group(p);
  sat(orbit,200,604,.75);dotted(orbit,270,605,480,605,teal);
  text(orbit,316,663,'궤도 정보 50bit/s',32,teal);show(orbit,'50비트씩 느리게',.86);
});
SCENES.L14=scene('끝으로 이야기 하나',(p,show)=>{
  show(card(p,335,216,842,360,'하루 10km?',orange,'#fff4df',118),'10km씩',.31);
});
SCENES.L15=scene('아인슈타인과 하루 10km',(p,show,motion)=>{
  text(p,756,155,'위성 시계와 땅 위 시계를 하루 견주면',38);
  const sc=sat(p,1283,211,.92);
  show(sc,'원자시계가',.06);
  line(p,511,215,511,398,muted,4);
  text(p,511,420,'0',32,muted);
  const slow=rect(p,511,264,0,57,'#7f8893','none',5);
  const fast=rect(p,511,264,0,57,'#30a277','none',5);
  motion('빨리 달려서',.22,u=>{slow.setAttribute('x',511-91*u);slow.setAttribute('width',91*u);},.75);
  motion('중력이 약해서',.36,u=>fast.setAttribute('width',585*u),.75);
  const minus=group(p),plus=group(p);
  text(minus,370,293,'−7µs',37,muted,'end');text(minus,347,356,'빨리 달려서',33,muted);
  text(plus,1140,293,'+45µs',38,green,'start');text(plus,821,356,'높은 곳이라 중력이 약해서',34,green);
  show(minus,'빨리 달려서',.22);show(plus,'중력이 약해서',.36);
  show(card(p,185,449,1142,65,'합치면 하루 약 38µs(= 38,000ns) 빨라요',green,pale,39),'38µs',.50);
  show(text(p,756,552,'38,000ns × 약 30cm ≈ 11km',40),'11km예요',.67);
  show(text(p,756,624,'고치지 않으면 위치 오차가 하루 약 10km씩 쌓여요',40,red),'10km씩',.76);
  const adjusted=group(p);rect(adjusted,1193,169,180,84,'none',green,14);
  text(adjusted,756,689,'그래서 위성 시계를 미리 맞춰 보정해요',34,muted);
  show(adjusted,'미리 맞춰',.9);
},4,shortRelativity);
SCENES.L16=scene('GPS를 네 가지로 정리',(p,show)=>{
  const list=['거리 = 시간 × 빛의 빠르기','거리 원이 겹치는 곳','모르는 값 넷 → 위성 넷','하루 약 38µs 보정'];
  list.forEach((value,i)=>{
    const y=113+i*126,g=frameCard(p,77,y,1358,116,accent[i]);
    card(g,110,y+28,152,60,'개념 '+(i+1),accent[i],pale,33);
    text(g,306,y+58,value,40,ink,'start');
    if(i===0){sat(g,1000,y+58,.61);dotted(g,1057,y+58,1276,y+58);phone(g,1321,y+58,.62);}
    if(i===1)ranges(g,1160,y+62,.26);
    if(i===2)sourceRow(g,1171,y+58,.58,4,112);
    if(i===3)rect(g,975,y+43,357,32,green,'none',8);
    show(g,'개념 '+(i+1),.08+i*.18);
  });
  const extra=group(p);
  card(extra,125,641,381,63,'아두이노 코드',teal,pale,36);
  card(extra,545,641,381,63,'셀프 퀴즈',purple,pale,36);
  text(extra,1180,673,'설명란 블로그 글',35,muted);show(extra,'아두이노 코드 전체',.82);
});

function shortRelativity(p,show,motion){
  text(p,410,116,'위성 시계와 땅 위 시계를 하루 견주면',34);
  show(sat(p,718,179,.88),'원자시계가',.06);
  line(p,261,172,261,326,muted,4);
  text(p,261,347,'0',33,muted);
  const slow=rect(p,261,205,0,42,'#7f8893','none',5);
  const fast=rect(p,261,276,0,42,'#30a277','none',5);
  motion('빨리 달려서',.22,u=>{slow.setAttribute('x',261-73*u);slow.setAttribute('width',73*u);},.75);
  motion('중력이 약해서',.36,u=>fast.setAttribute('width',466*u),.75);
  show(text(p,163,227,'−7µs',37,muted,'end'),'빨리 달려서',.22);
  show(text(p,120,275,'빨리 달려서',33,muted),'빨리 달려서',.22);
  show(text(p,597,298,'+45µs',37,'#fff'),'중력이 약해서',.36);
  show(text(p,551,352,'높은 곳이라 중력이 약해서',33,green),'중력이 약해서',.36);
  show(card(p,27,386,766,62,'하루 약 38µs (= 38,000ns) 빨라요',green,pale,36),'삼십팔 마이크로초',.50);
  show(text(p,410,475,'38,000ns × 약 30cm ≈ 11km',38),'십일 킬로미터예요',.67);
  show(text(p,410,530,'고치지 않으면 하루 약 10km씩 틀려요',35,red),'십 킬로미터씩',.76);
  const adjusted=group(p);
  rect(adjusted,651,150,134,58,'none',green,13);
  card(adjusted,96,567,628,61,'그래서 위성 시계를 미리 맞춰요',green,pale,35);
  show(adjusted,'미리 맞춰',.9);
}

function shortClock(p,show,motion){
  card(p,55,95,710,57,'수신기 시계가 조금 빠르면',orange,pale,36);
  const shape=ranges(p,414,279,.49);
  motion('조금 빠르면',.19,u=>{
    shape.rings.forEach(({node,r})=>{node.setAttribute('r',r+10*u);node.setAttribute('stroke-dasharray',u>.4?'10 9':'');});
    shape.point.setAttribute('opacity',1-u);
  },1.35);
  const warn=group(p);
  lines(warn,410,372,['모든 거리가 같이 틀려','원이 한 점에서 안 만나요'],34,red,42);
  show(warn,'같은 만큼 틀려서',.36);
  text(p,410,460,'모르는 값 넷',38,purple);
  [['동서 위치','동서'],['남북 위치','남북'],['높이','높이'],['수신기 시계 오차','시계 오차 하나를']].forEach(([label,when],i)=>{
    show(card(p,[46,211,376,492][i],494,[151,151,102,282][i],57,label,i===3?orange:purple,i===3?'#fff4df':'#f4edf9',32),when,.39+i*.09);
  });
  show(text(p,410,580,'식이 넷 필요 → 위성 넷',37,purple),'위성이 넷',.74);
  const globe=group(p);
  circle(globe,242,627,18,blue,'#dbe9f5');
  for(let i=0;i<10;i++){
    const angle=i*.2*Math.PI;
    dot(globe,242+35*Math.cos(angle),627+22*Math.sin(angle),3.5,teal);
  }
  text(globe,455,627,'지구 둘레에 적어도 24개',34,teal);
  show(globe,'스물네 개',.89);
}

function shortBuildings(p,show,motion){
  const left=frameCard(p,26,96,768,211,red),right=frameCard(p,26,331,768,236,teal);
  text(left,150,139,'막혀요',38,red);
  sat(left,417,133,.70);
  building(left,322,208,190,72);
  phone(left,416,249,.58);
  const blocked=group(left);
  dotted(blocked,417,157,417,207);
  crossAt(blocked,417,201);
  show(blocked,'벽과 지붕에',.18);
  text(right,150,373,'튕겨요',38,teal);
  sat(right,258,399,.69);
  building(right,124,463,111,82);
  building(right,642,401,108,144);
  dotted(right,247,424,208,462,muted);
  const bounced=group(right);
  poly(bounced,[[295,399],[642,451],[447,517]],teal,5,'10 10');
  show(bounced,'튕긴 신호가',.46);
  show(text(right,492,372,'더 먼 길 → 더 오래',35,teal),'더 오래 걸려요',.54);
  const point=phone(right,447,522,.72);
  motion('엉뚱한 곳으로',.66,u=>point.setAttribute('cx',15*u));
  show(text(right,553,538,'엉뚱한 곳',34,red),'엉뚱한 곳으로',.66);
  show(card(p,78,586,664,60,'하늘이 트인 곳에서 잘 돼요',teal,pale,37),'하늘이 트인',.83);
}

const portraitOnly=(title,draw)=>scene(title,draw,null,draw);
SCENES.S1A=portraitOnly('지도와 아인슈타인',(p,show)=>{
  phone(p,308,323,2.75);
  show(card(p,464,240,305,92,'하루 10km?',orange,'#fff4df',45),'십 킬로미터씩',.45);
  show(text(p,553,415,'?',107,teal),'왜 그럴까요',.81);
});
SCENES.S2A=portraitOnly('넷째 위성은 뭘 할까요?',(p,show)=>{
  sourceRow(p,410,251,1.05,4,183);
  phone(p,410,455,2.18);
  show(text(p,685,380,'?',103,orange),'넷째 위성은',.81);
});
SCENES.S3A=portraitOnly('실내에서는 왜 위치가 튈까요?',(p,show,motion)=>{
  sat(p,251,219,1.08);
  building(p,340,283,221,240);
  const point=phone(p,451,440,1.65);
  dotted(p,298,233,391,283);
  show(crossAt(p,383,280),'건물 안에',.32);
  motion('엉뚱한 곳으로',.51,u=>point.setAttribute('cx',14*u));
  show(text(p,634,416,'?',103,orange),'왜 그럴까요',.79);
});

SCENES.S1E=portraitOnly('시계로 어떻게 거리를 잴까요?',(p)=>{
  sat(p,238,316,1.45);
  dotted(p,338,316,554,316);
  phone(p,610,323,1.87);
  text(p,446,246,'?',86,teal);
});
SCENES.S2E=portraitOnly('건물 안에서는 왜 위치가 튈까요?',(p)=>{
  building(p,235,205,245,318);
  phone(p,583,424,2.0);
  text(p,605,261,'?',96,orange);
});
SCENES.S3E=portraitOnly('위성 시계는 왜 빨라질까요?',(p)=>{
  sat(p,386,219,1.67);
  rect(p,275,365,290,49,'#30a277','none',11);
  text(p,624,385,'?',96,green);
});
const empty={init(){},frame(){}};
for(const id of ['S1C','S1D','S2C','S2D','S3C','S3D'])SCENES[id]=empty;
})();
