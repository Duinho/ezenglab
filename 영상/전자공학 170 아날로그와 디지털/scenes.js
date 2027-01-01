// 아날로그와 디지털. 파형과 그림의 색은 블로그 원본과 같습니다.
const SCENES = {L02: INTRO, L17: {
  init(ctx) {
    OUTRO.init.call(this,ctx);
    this.prev[0].textContent = '◀ 전력과 전력량';
    this.next[0].textContent = '전자공학 재생목록 ▶';
  },
  frame: OUTRO.frame,
}};
(() => {
const ink='#243631', muted='#55615e', rule='#d3e1dc', soft='#eff6f2';
const teal='#00798c', purple='#7b4fb5', orange='#e07b1f', red='#d1495b', blue='#3a6db5', green='#14936a';
const lightBlue='#9fb9e0';
const group=p=>el('g',{},p);
const rect=(p,x,y,width,height,fill='#fff',stroke=rule,rx=13)=>
  el('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':3},p);
const line=(p,x1,y1,x2,y2,stroke=rule,width=3,dash='')=>
  el('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash,'stroke-linecap':'round'},p);
const dot=(p,cx,cy,r,fill)=>el('circle',{cx,cy,r,fill},p);
const label=(p,x,y,value,size=32,fill=ink,anchor='middle')=>
  el('text',{x,y,text:value,'text-anchor':anchor,'dominant-baseline':'central','font-size':size,'font-weight':800,fill},p);
function card(p,x,y,w,h,value,fg=ink,bg=soft,size=32) {
  const g=group(p);
  rect(g,x,y,w,h,bg);
  label(g,x+w/2,y+h/2,value,size,fg);
  return g;
}
const norm=value=>String(value).toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
function cue(ctx,phrase,fraction) {
  const words=ctx.words.map(w=>({value:norm(w.text),start:w.start}));
  const index=words.map(w=>w.value).join('').indexOf(norm(phrase));
  if(index<0)return ctx.dur*fraction;
  let count=0;
  for(const word of words) {
    count+=word.value.length;
    if(count>index)return Math.max(0,word.start-.05);
  }
  return ctx.dur*fraction;
}
const colors=[teal,purple,orange];
function scene(title,draw,concept) {
  return {
    init(ctx) {
      const p=el('svg',{class:'abs',width:1512,height:750,viewBox:'0 0 1512 750',
        style:{left:'204px',top:'80px'}},ctx.stage);
      rect(p,3,3,1506,744,'#fff',rule,23);
      rect(p,16,16,1480,76,soft,'none',18);
      label(p,756,54,title,43);
      if(concept)card(p,41,29,136,50,'개념 '+concept,colors[concept-1],'#fff',28);
      this.actions=[];
      const motion=(phrase,at,update,duration=.42)=>{
        const start=cue(ctx,phrase,at);
        this.actions.push(t=>update(E.ease(E.prog(t,start,duration)),t-start));
      };
      const show=(node,phrase,at,duration)=>{
        node.setAttribute('opacity',0);
        motion(phrase,at,u=>node.setAttribute('opacity',u),duration);
        return node;
      };
      draw(p,show,motion);
    },
    frame(ctx,t) { for(const update of this.actions)update(t); },
  };
}
const tau=2*Math.PI;
const signal=t=>.7*Math.sin(tau*2*t)+.25*Math.sin(tau*5*t+.6);
const actual=t=>Math.sin(tau*9*t);
const alias=t=>-Math.sin(tau*t);
const point=(area,t,v)=>[area.x+t*area.w,area.y+area.h/2-v*area.h/2.3];
function poly(p,points,color,width=5,dash='') {
  return el('polyline',{points:points.map(q=>q.join(',')).join(' '),fill:'none',stroke:color,
    'stroke-width':width,'stroke-dasharray':dash,'stroke-linecap':'round','stroke-linejoin':'round'},p);
}
function plot(p,area,fn,{color=blue,width=5,dash='',n=350}={}) {
  return poly(p,Array.from({length:n+1},(_,i)=>point(area,i/n,fn(i/n))),color,width,dash);
}
function sweep(node,motion,phrase,at,duration=.85) {
  const len=node.getTotalLength();
  node.setAttribute('stroke-dasharray',len+' '+len);
  motion(phrase,at,u=>node.setAttribute('stroke-dashoffset',len*(1-u)),duration);
  return node;
}
function samples(p,area,fn,count,color,{stems=false,join=false}={}) {
  const g=group(p);
  const points=Array.from({length:count+1},(_,i)=>point(area,i/count,fn(i/count)));
  if(join)poly(g,points,color,4,'9 8');
  const dots=points.map(([x,y])=>{
    const mark=group(g);
    if(stems)line(mark,x,area.y+area.h/2,x,y,color,2);
    dot(mark,x,y,count>15?6:9,color);
    return mark;
  });
  return {g,dots,points};
}
function progressively(marks,motion,phrase,at,duration=.9) {
  motion(phrase,at,u=>marks.forEach((mark,i)=>mark.setAttribute('opacity',u*marks.length>i?1:0)),duration);
}
function quant(p,area,levels,rails=true) {
  if(rails)for(let i=0;i<levels;i++){
    const y=point(area,0,-1+i*2/(levels-1))[1];
    line(p,area.x,y,area.x+area.w,y,'#d8cbea',2);
  }
  const round=v=>-1+2*Math.round((v+1)*(levels-1)/2)/(levels-1);
  const points=[point(area,0,round(signal(0)))];
  for(let i=1;i<=42;i++) {
    const t=i/42;
    points.push(point(area,t,round(signal((i-1)/42))),point(area,t,round(signal(t))));
  }
  return poly(p,points,purple,5);
}
function wheel(p,cx,cy,r,angle) {
  const g=group(p);
  const rim=dot(g,cx,cy,r,'#fff');
  rim.setAttribute('stroke','#333');
  rim.setAttribute('stroke-width',6);
  const rotor=group(g);
  for(let k=0;k<4;k++){
    const a=k*tau/4;
    line(rotor,cx,cy,cx+r*Math.cos(a),cy+r*Math.sin(a),'#333',5);
  }
  dot(rotor,cx+r,cy,9,red);
  dot(g,cx,cy,7,'#333');
  const turn=degrees=>rotor.setAttribute('transform','rotate('+degrees+' '+cx+' '+cy+')');
  turn(angle);
  return {g,turn};
}
function knob(p,cx,cy,r,tick='#dbe6f5') {
  const g=group(p);
  const outer=dot(g,cx,cy,r,'#f2f2f2');
  outer.setAttribute('stroke','#333');
  outer.setAttribute('stroke-width',6);
  for(const a of [-135,-90,-45,0,45,90,135]){
    const rad=(a-90)*Math.PI/180;
    line(g,cx+(r+10)*Math.cos(rad),cy+(r+10)*Math.sin(rad),cx+(r+24)*Math.cos(rad),cy+(r+24)*Math.sin(rad),tick,3);
  }
  const hand=line(g,cx,cy,cx,cy-r*.75,'#333',9);
  return degrees=>hand.setAttribute('transform','rotate('+degrees+' '+cx+' '+cy+')');
}
function potentiometer(p,x,y,width,height,r) {
  const g=group(p);
  rect(g,x,y,width,height,blue,'none',14);
  return knob(g,x+width/2,y+height/2,r);
}
function mic(p,x,y) {
  rect(p,x-22,y-58,44,75,'#555','#333',22);
  el('path',{d:'M'+(x-34)+' '+(y-5)+'q0 47 34 47t34 -47',fill:'none',stroke:'#333','stroke-width':5},p);
  line(p,x,y+43,x,y+71,'#333',5);
  line(p,x-25,y+71,x+25,y+71,'#333',5);
}
function tape(p,x,y) {
  const g=group(p);
  rect(g,x,y,312,174,'#2b2e32','none',13);
  rect(g,x+34,y+31,244,88,'#cfd5da','none',8);
  for(const center of [x+104,x+208]){
    dot(g,center,y+74,29,'#2b2e32');
    dot(g,center,y+74,24,'#fff');
    dot(g,center,y+74,8,'#2b2e32');
  }
  rect(g,x+94,y+135,124,22,'#55595e','none',4);
  return g;
}
function tableRow(p,x,y,widths,values,fg=ink,bg='#fff',height=58) {
  const g=group(p);
  values.forEach((value,i)=>{
    rect(g,x,y,widths[i],height,bg,rule,0);
    label(g,x+widths[i]/2,y+height/2,value,29,fg);
    x+=widths[i];
  });
  return g;
}
SCENES.L01=scene('바퀴가 왜 거꾸로 도는 것처럼 보일까요?',(p,show,motion)=>{
  const w=wheel(p,756,374,182,-90);
  const trail=group(p);
  for(const a of [15,30,45]){
    const rad=a*Math.PI/180;
    line(trail,756,374,756+167*Math.sin(rad),374-167*Math.cos(rad),lightBlue,5);
  }
  motion('앞으로 달리는데',.12,u=>trail.setAttribute('opacity',u));
  show(card(p,435,115,642,60,'실제: 앞으로 빠르게 →',green), '앞으로 달리는데',.12);
  motion('앞으로 달리는데',.12,(u,t)=>w.turn(-90+t*380));
  motion('거꾸로 도는 것처럼',.32,(u,t)=>{
    if(u>0){
      w.turn(-90-10*Math.floor(Math.max(0,t)*2));
      trail.setAttribute('opacity',0);
    }
  });
  show(card(p,435,576,642,60,'← 영상: 거꾸로 천천히',red),'거꾸로 도는 것처럼',.32);
  show(label(p,1022,282,'?',78,teal),'왜 그럴까요',.57);
  motion('아날로그와 디지털을',.78,u=>w.g.setAttribute('transform','translate(756 374) scale('+(1-u*.25)+') translate(-756 -374)'));
  show(card(p,482,650,548,67,'아날로그와 디지털',teal,soft,39),'아날로그와 디지털을',.78);
});
SCENES.L03=scene('아날로그를 디지털로 바꾸면',(p,show,motion)=>{
  const a={x:87,y:262,w:580,h:220},b={...a,x:838};
  rect(p,41,146,691,446,soft);
  rect(p,780,146,691,446,soft);
  label(p,387,194,'아날로그',40,blue);
  label(p,1125,194,'디지털',40,teal);
  sweep(plot(p,a,signal),motion,'끊김 없이',.12);
  show(plot(p,b,signal,{color:lightBlue}), '일정한 간격으로 재서',.37);
  const points=samples(p,b,signal,12,teal);
  progressively(points.dots,motion,'일정한 간격으로 재서',.38);
  show(quant(p,b,10,false),'숫자로 적어',.49);
  show(label(p,1125,541,'312, 1840, 2210, …',38,purple),'숫자로 적어',.49);
  show(card(p,249,620,452,75,'얼마나 자주?',teal),'얼마나 자주',.76);
  show(card(p,810,620,452,75,'얼마나 잘게?',purple),'얼마나 잘게',.86);
});
SCENES.L04=scene('아날로그와 디지털의 수수께끼',(p,show,motion)=>{
  for(const [i,title] of ['거꾸로 도는 바퀴','아두이노 눈에는'].entries()){
    const x=53+i*707;
    rect(p,x,135,693,483,soft);
    const g=group(p);
    card(g,x+28,154,58,51,String(i+1),i?purple:teal,'#fff',28);
    label(g,x+352,183,title,37);
    if(i===0) {
      for(let k=0;k<3;k++){
        const xx=x+67+k*195;
        const cx=xx+84.5;
        rect(g,xx,247,169,169,'#fff');
        wheel(g,cx,331.5,61,-90+80*k);
        label(g,cx,448,(k+1)+'장',31,muted);
      }
      label(g,x+346,526,'실제로는 시계 방향 →',33,green);
    } else {
      const turn=potentiometer(g,x+76,232,228,217,72);
      rect(g,x+357,259,259,163,'#1d1f22','none',14);
      const value=label(g,x+486,340,'512',69,'#7cfc9a');
      motion('사이 정수만',.52,u=>value.textContent=String(u<.33?0:u<.67?512:1023));
      motion('아주 살짝 돌리면',.72,u=>{
        if(u>0){ value.textContent='512'; turn(7*u); }
      });
      label(g,x+349,526,'0~5V → 0~1023',37,purple);
    }
    show(g,i?'둘째':'첫째',i?.29:.12);
    show(label(p,x+344,665,'?',60,muted),'개념으로 풀려요',.87);
  }
});
SCENES.L05=scene('아날로그를 디지털로 바꾸는 세 가지 개념',(p,show,motion)=>{
  const names=['샘플링','양자화','두 배보다 빨리'];
  const descriptions=[['얼마나 자주 잴까','1초에 몇 번(Hz)'],['얼마나 잘게 나눌까','비트가 늘면 칸 수도 늘어요'],['가장 높은 소리의','두 배보다 자주 재요']];
  for(let i=0;i<3;i++){
    const x=41+i*481,g=group(p),phrase=['개념 일','개념 이','개념 삼'][i];
    rect(p,x,139,466,524,soft);
    p.appendChild(g);
    card(g,x+17,158,432,64,'개념 '+(i+1)+' · '+names[i],colors[i],'#fff',30);
    const a={x:x+37,y:277,w:392,h:185};
    sweep(plot(g,a,i===2?actual:signal,{color:i?lightBlue:blue,width:i?3:5}),motion,phrase,.12+i*.24);
    if(i===0)progressively(samples(g,a,signal,8,teal,{stems:true}).dots,motion,phrase,.12);
    if(i===1)quant(g,a,6);
    if(i===2){
      plot(g,a,alias,{color:red,dash:'12 8'});
      progressively(samples(g,a,actual,10,orange).dots,motion,phrase,.59);
    }
    label(g,x+233,540,descriptions[i][0],30,muted);
    label(g,x+233,594,descriptions[i][1],30,colors[i]);
    show(g,phrase,.12+i*.24);
  }
});
SCENES.L06=scene('세 개념으로 소리를 숫자로 담는 네 컷',(p,show,motion)=>{
  const titles=['소리를 전압으로','일정한 간격으로 재요','가까운 칸 숫자로 적어요','숫자로 담고 다시 소리로'];
  const cues=['첫째','둘째','셋째','넷째'];
  for(let i=0;i<4;i++){
    const x=51+i%2*710,y=115+Math.floor(i/2)*298;
    rect(p,x,y,699,277,soft);
    const g=group(p);
    card(g,x+16,y+17,51,49,String(i+1),i?colors[i-1]:ink,'#fff',29);
    label(g,x+87,y+42,titles[i],31,ink,'start');
    if(i)card(g,x+538,y+16,137,50,'개념 '+i,colors[i-1],'#fff',28);
    const area={x:x+(i===0?200:73),y:y+81,w:i===0?440:553,h:123};
    if(i===0){ mic(g,x+114,y+144); plot(g,area,signal); }
    if(i===1){
      plot(g,area,signal,{color:lightBlue});
      progressively(samples(g,area,signal,12,teal,{stems:true}).dots,motion,'둘째',.31);
    }
    if(i===2)quant(g,area,12);
    if(i===3) {
      rect(g,x+12,y+96,538,80,'#1d1f22','none',9);
      const values=[['312,',58],['1840,',151],['2210,',252],['1975,',353],['1023,',454],['…',526]];
      const digits=values.map(([value,center])=>label(g,x+center,y+136,value,29,'#7cfc9a'));
      progressively(digits,motion,'숫자 열로',.68,1.2);
      poly(g,[[x+572,y+119],[x+592,y+119],[x+618,y+101],[x+618,y+164],[x+592,y+147],[x+572,y+147],[x+572,y+119]],teal,6);
      for(const offset of [11,23])el('path',{d:'M'+(x+619+offset)+' '+(y+112-offset/2)+'q22 19 0 '+ (40+offset),stroke:teal,fill:'none','stroke-width':4},g);
    }
    label(g,x+350,y+241,['끊김 없이 변하는 전압(아날로그)','음악은 1초에 44,100번','16비트면 65,536칸','가장 높은 소리의 두 배보다 자주 재요'][i],29,i?colors[i-1]:blue);
    show(g,cues[i],.12+i*.2);
  }
});
SCENES.L07=scene('샘플링, 얼마나 자주 잴까?',(p,show,motion)=>{
  show(card(p,291,107,930,61,'재는 간격 = 1초 ÷ 1초에 재는 횟수',teal,soft,37),'샘플링 주파수라고',.08);
  for(const [i,count] of [8,32].entries()){
    const y=182+i*215;
    const g=group(p);
    rect(g,82,y,1348,201,'#fff');
    label(g,114,y+36,'1초에 '+count+'번 재면 · 간격 1/'+count+'초',32,teal,'start');
    const a={x:146,y:y+60,w:1220,h:118};
    plot(g,a,signal,{color:lightBlue,width:4});
    const marks=samples(g,a,signal,count,teal,{join:true});
    const phrase=i?'서른두 번 재면':'여덟 번 재면';
    progressively(marks.dots,motion,phrase,i?.49:.27);
    show(g,phrase,i?.49:.27);
    if(i){
      const ruler=group(g);
      const x=marks.points[16][0],x2=marks.points[17][0];
      line(ruler,x,y+176,x2,y+176,purple,4);
      line(ruler,x,y+168,x,y+183,purple);
      line(ruler,x2,y+168,x2,y+183,purple);
      show(ruler,'간격은 절반이',.72);
    } else {
      const glints=[6.5/8,2.5/8].map(t=>{
        const [x,yp]=point(a,t,signal(t));
        const ring=dot(g,x,yp,15,'none');
        ring.setAttribute('stroke',orange);
        ring.setAttribute('stroke-width',4);
        return ring;
      });
      motion('꽤 달라요',.44,u=>glints.forEach(node=>node.setAttribute('opacity',Math.sin(Math.PI*u))));
    }
  }
  show(card(p,342,620,828,69,'44,100번 → 간격 ≈ 0.0000227초',teal,soft,37),'영 점 영영영영이이칠 초예요',.86);
},1);
SCENES.L08=scene('양자화, 얼마나 잘게 적을까?',(p,show,motion)=>{
  for(const [i,levels] of [4,16].entries()){
    const x=65+i*707,a={x:x+(675-591)/2,y:228,w:591,h:196};
    rect(p,x,145,675,304,soft);
    label(p,x+337.5,185,i?'4비트 = 16칸':'2비트 = 4칸',37,purple);
    plot(p,a,signal,{color:lightBlue,width:4});
    const step=group(p);
    quant(step,a,levels);
    show(step,i?'사 비트면':'이 비트면',i?.61:.48);
    if(!i){
      const t=.31,v=signal(t);
      const [cx,cy]=point(a,t,v);
      const goal=point(a,t,-1+2*Math.round((v+1)*1.5)/3)[1];
      const mark=dot(p,cx,cy,10,teal);
      motion('가장 가까운 칸 번호로',.21,u=>{
        mark.setAttribute('opacity',u>0?1:0);mark.setAttribute('cy',cy+(goal-cy)*u);
      });
      const flash=group(p);
      for(let k=0;k<8;k++){
        const y=point(a,0,-1+k*2/7)[1];
        line(flash,a.x,y,a.x+a.w,y,'#d0bce6',3);
      }
      motion('두 배가 돼요',.43,u=>flash.setAttribute('opacity',Math.sin(u*Math.PI)),.85);
    }
  }
  const cols=[225,225,618];
  tableRow(p,222,493,cols,['비트 수','칸 수','쓰는 곳'],purple,soft);
  show(tableRow(p,222,551,cols,['10비트','1,024칸','아두이노 우노 analogRead']),'아두이노는',.74);
  show(tableRow(p,222,609,cols,['16비트','65,536칸','음악 CD']),'음악 CD는',.85);
},2);
SCENES.L09=scene('두 배보다 드물게 재면',(p,show,motion)=>{
  const area={x:168,y:267,w:1176,h:275};
  label(p,756,151,'1초에 9번 출렁이는 소리를 1초에 10번만 재면',41);
  line(p,area.x,area.y+area.h/2,area.x+area.w,area.y+area.h/2);
  const wave=plot(p,area,actual,{color:lightBlue,width:4,n:900});
  sweep(wave,motion,'아홉 번 출렁이는',.28,1.3);
  const fake=plot(p,area,alias,{color:red,width:6,dash:'14 10',n:1000});
  let clipId='ee170-alias';
  const clip=el('clipPath',{id:clipId},p);
  const reveal=rect(clip,area.x-7,area.y,0,area.h,'#fff','none',0);
  fake.setAttribute('clip-path','url(#'+clipId+')');
  motion('잰 점들만 이으면',.54,u=>{
    wave.setAttribute('opacity',1-.52*u);
    reveal.setAttribute('width',(area.w+14)*u);
  },1.2);
  progressively(samples(p,area,actual,10,orange).dots,motion,'열 번만 재 볼게요',.4,1.35);
  show(card(p,635,202,242,57,'앨리어싱',red,'#fff'), '앨리어싱이라고',.72);
  for(const [i,value] of ['실제 소리: 1초에 9번','잰 점','점이 그리는 가짜: 1초에 1번'].entries()){
    const x=[89,633,887][i],color=[blue,orange,red][i];
    if(i===1)dot(p,x+27,561,10,color);
    else line(p,x,561,x+60,561,color,5,i?'12 9':'');
    label(p,x+76,561,value,29,color,'start');
  }
  show(card(p,261,615,990,76,'9의 두 배인 18번보다 자주 재야 해요',orange,'#fff1e4',36),'열여덟 번보다',.84);
},3);
SCENES.L10=scene('바퀴는 왜 거꾸로 돌까?',(p,show,motion)=>{
  label(p,756,152,'바큇살 네 개, 영상 한 장마다 80도씩 돌면',40);
  for(let i=0;i<4;i++){
    const x=62+i*364,g=group(p);
    const cx=x+147.5;
    rect(g,cx-112.5,209,225,225,soft);
    const w=wheel(g,cx,321.5,89,-90+i*80);
    const pin=w.g.querySelector('g circle');
    show(pin,'팔십 도씩 돌면',.44);
    if(i===0)motion('구십 도마다',.32,(u,t)=>{if(t>=0)w.turn(-90+90*u);});
    if(i===0)motion('팔십 도씩 돌면',.44,(u,t)=>{if(t>=0)w.turn(-90);});
    label(g,cx,468,(i+1)+'장',32,muted);
    show(label(g,cx,518,'빨간 점 '+(i*80)+'도',31,red),'팔십 도씩 돌면',.44);
    show(g,'사진을 찍어',.11+i*.04,.32+i*.18);
    if(i<3)show(label(p,x+329,321,'←',33,muted),'십 도씩',.61);
  }
  show(label(p,756,575,'바큇살만 보면 바로 옆 살이 10도씩 뒤로 간 것처럼 보여요',34),'십 도씩',.61);
  show(card(p,290,622,932,69,'띄엄띄엄 찍은 사진이 만든 가짜 움직임',orange,'#fff1e4',38),'가짜 움직임을',.85);
});
SCENES.L11=scene('그래서 1초에 40,000번 넘게',(p,show,motion)=>{
  const left=163,width=1179,x=v=>left+width*v/44100;
  const auditory=group(p);
  el('path',{d:'M209 252 C155 264 169 177 213 182 C265 182 265 254 223 268 Q211 279 208 295',fill:'none',stroke:blue,'stroke-width':7,'stroke-linecap':'round'},auditory);
  label(auditory,541,252,'들리는 소리 20Hz~20,000Hz',36,blue);
  const band=rect(auditory,left,347,0,45,'#c3d5f2','none',10);
  show(auditory,'이만 헤르츠예요',.22);
  motion('이만 헤르츠예요',.22,u=>band.setAttribute('width',(x(20000)-left)*u));
  line(p,left,416,x(44100),416,muted,4);
  line(p,left,404,left,431,muted,4);
  label(p,left,468,'0',31,muted);
  const twice=group(p);
  line(twice,x(20000)+29,366,x(40000)-31,366,orange,5);
  poly(twice,[[x(40000)-48,352],[x(40000)-31,366],[x(40000)-48,380]],orange);
  label(twice,(x(20000)+x(40000))/2,323,'× 2',40,orange);
  line(twice,x(40000),401,x(40000),435,orange,4);
  label(twice,x(40000)-14,472,'40,000',32,orange,'end');
  show(twice,'두 배는',.42);
  const cd=group(p);
  line(cd,x(44100),400,x(44100),435,teal,5);
  label(cd,x(44100)+25,472,'44,100',34,teal);
  show(cd,'사만 사천백 번은',.66);
  const margin=group(p);
  rect(margin,x(40000)+4,351,x(44100)-x(40000)-8,38,'#c8d1cd','none',6);
  line(margin,x(42050),350,x(42050),308,muted,3);
  label(margin,x(42050),272,'필터 여유',33,muted);
  show(margin,'필터 몫이에요',.84);
},3);
SCENES.L12=scene('아두이노 눈에는 0~1023',(p,show,motion)=>{
  rect(p,66,222,283,242,'#1f8a9a','none',15);
  label(p,207,510,'아두이노 우노',31,muted);
  const turn=potentiometer(p,551,211,218,261,63);
  const terminals=[273.5,341.5,409.5];
  for(const [i,y] of terminals.entries()){
    const color=[red,teal,ink][i];
    label(p,310,y,['5V','A0','GND'][i],29,'#fff','end');
    dot(p,349,y,8,ink);
    dot(p,551,y,7,ink);
    const wire=poly(p,[[350,y],[551,y]],color,7);
    sweep(wire,motion,'가변저항 양쪽 다리를',.09,1.3);
  }
  label(p,660,510,'가변저항',31,muted);
  rect(p,820,152,626,350,'#1d1f22','none',15);
  label(p,1133,192,'시리얼 모니터',34,'#7cfc9a');
  label(p,983,246,'숫자',31,'#7cfc9a');
  label(p,1273,246,'전압',31,'#7cfc9a');
  line(p,860,273,1406,273,'#65736b',2);
  const rows=[['0','0.00V'],['205','1.00V'],['512','2.50V'],['1023','5.00V']];
  const display=rows.map(([number,voltage],i)=>{
    const g=group(p),y=307+i*48;
    label(g,983,y,number,33,'#7cfc9a');
    label(g,1273,y,voltage,33,'#7cfc9a');
    return g;
  });
  motion('영 볼트는',.26,u=>{if(u>0)turn(-124*u);});
  motion('천이십삼이 나와요',.36,u=>{if(u>0)turn(-124+248*u);},.9);
  show(display[0],'영 볼트는',.26);
  for(let i=1;i<display.length;i++){
    motion('천이십삼이 나와요',.36,u=>display[i].setAttribute('opacity',u*3>=i?1:0),.9);
  }
  show(card(p,820,521,626,68,'전압 = 숫자 × 5 ÷ 1023',purple,'#f3ecfa',33),'천이십사 칸으로',.49);
  show(card(p,1081,611,365,69,'한 칸 ≈ 4.9mV',purple,'#f3ecfa',30),'사 점 구 밀리볼트라서',.58);
  show(card(p,91,611,913,69,'delay(100) → 1초에 약 10번',teal,soft,33),'딜레이 백을',.74);
  motion('빠르게 흔들면',.87,(u,t)=>{
    if(t>0){
      turn(109*Math.sin(t*16));
      const row=display[Math.floor(t*3)%4].querySelectorAll('text');
      display.forEach(item=>item.querySelectorAll('text').forEach(text=>text.setAttribute('fill','#7cfc9a')));
      row.forEach(text=>text.setAttribute('fill','#e5ff9c'));
    }
  },1.2);
});
SCENES.L13=scene('많이, 잘게 잴수록 좋을까요?',(p,show)=>{
  const fields=[['44,100번',teal,'사만 사천백 번'],['16비트',purple,'십육 비트'],['2채널',muted,'두 채널']];
  fields.forEach(([value,fg,phrase],i)=>{
    const x=165+i*414;
    show(card(p,x,223,355,114,value,fg,soft,51),phrase,.24+i*.13);
    if(i)show(label(p,x-30,279,'×',43,ink),phrase,.24+i*.13);
  });
  show(card(p,284,377,944,89,'= 1,411,200비트(1초)',ink,soft,48),'백사십일만 천이백 비트예요',.63);
  show(label(p,756,524,'1분 ≈ 10.6MB',43,purple),'일 분이면',.74);
  show(card(p,366,617,780,72,'꼭 필요한 만큼만 재요',teal,soft,38),'꼭 필요한 만큼만',.87);
});
SCENES.L14=scene('끝으로 이야기 하나',(p,show)=>{
  const question=label(p,756,385,'44,100?',286,teal);
  question.setAttribute('letter-spacing','32');
  show(question,'사만 사천백일까요',.42);
});
SCENES.L15=scene('44,100은 비디오테이프에서 왔어요',(p,show,motion)=>{
  show(tape(p,167,200),'비디오테이프에',.09);
  const tv=group(p);
  rect(tv,597,158,357,204,'#26383a','none',16);
  for(let i=0;i<6;i++)line(tv,629,196+i*25,921,196+i*25,i===2?'#9de0d7':'#91a2a3',i===2?6:2);
  line(tv,959,246,1020,246,teal,4);
  card(tv,1024,191,323,132,'',teal,soft);
  line(tv,1050,229,1320,229,teal,3);
  for(let i=0;i<3;i++)dot(tv,1108+i*77,229,9,teal);
  label(tv,1185,276,'한 줄에 3개',32,teal);
  show(tv,'한 줄에',.17);
  const widths=[230,203,196,100,268];
  const results=[];
  [['NTSC(흑백)','245줄','× 60장','× 3','= 44,100'],['PAL','294줄','× 50장','× 3','= 44,100']].forEach((values,i)=>{
    const y=415+i*70,cues=i?['팔 방식은','이백구십사 줄','오십 장이니','곱하기 삼','역시 사만 사천백']:['엔티에스씨 흑백 방식은','이백사십오 줄','육십 장이니','곱하기 삼','사만 사천백이에요'];
    let x=257;
    values.forEach((value,j)=>{
      const g=tableRow(p,x,y,[widths[j]],[value],j===4?teal:ink,j===4?'#e4f4ef':'#fff',70);
      if(j===4)results.push(g);
      const phrase=i&&j===3?'오십 곱하기 삼':!i&&j===3?'육십 곱하기 삼':cues[j];
      show(g,phrase,(i?.55:.29)+j*.035);
      x+=widths[j];
    });
  });
  motion('역시 사만 사천백이에요',.7,u=>results.forEach(g=>g.querySelector('rect').setAttribute('fill',u>0&&u<1?'#c4efe4':'#e4f4ef')));
  show(card(p,1080,107,360,59,'1980년 CD 규격',teal,soft,30),'천구백팔십 년',.83);
  show(label(p,756,641,'20,000Hz × 2 = 40,000 < 44,100',37,orange),'두 배도 넘었어요',.91);
});
SCENES.L16=scene('아날로그와 디지털 정리',(p,show)=>{
  const captions=['간격 = 1초 ÷ 횟수','비트 하나 → 칸 수 두 배','가장 높은 소리의 두 배보다 자주'];
  for(let i=0;i<3;i++){
    const y=136+i*143,g=group(p);
    rect(g,146,y,1220,126,soft);
    card(g,175,y+32,139,62,'개념 '+(i+1),colors[i],'#fff',29);
    label(g,361,y+64,captions[i],37,ink,'start');
    const a={x:1035,y:y+11,w:247,h:104};
    if(i===0){plot(g,a,signal,{color:lightBlue});samples(g,a,signal,8,teal);}
    if(i===1)quant(g,a,8);
    if(i===2)plot(g,a,alias,{color:red,dash:'12 8'});
    show(g,['개념 일','개념 이','개념 삼'][i],.13+i*.21);
  }
  show(card(p,267,600,445,65,'아두이노 코드',teal),'아두이노 코드 전체와',.79);
  show(card(p,798,600,445,65,'셀프 퀴즈',purple),'셀프 퀴즈는',.82);
  show(label(p,756,703,'설명란 블로그 글',34,muted),'설명란의 블로그 글에서',.88);
});
})();
