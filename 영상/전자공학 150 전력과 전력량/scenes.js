const SCENES = {L02: INTRO, L16: OUTRO};

(() => {
  const ink = '#333333';
  const gray = '#68757b';
  const border = '#c8d9d0';
  const blue = '#3a6db5';
  const teal = '#00798c';
  const orange = '#e07b1f';
  const purple = '#7b4fb5';
  const green = '#14936a';
  const red = '#d1495b';
  const tint = {
    [blue]: '#e2ebf7', [teal]: '#dff1f4', [orange]: '#fdeedd',
    [purple]: '#efe7f8', [green]: '#e3f4ec', [red]: '#fbe4e8',
    [gray]: '#f1f1f1', [ink]: '#ffffff',
  };
  const concepts = [
    ['전류', 'mA', '1초 동안 지나가는 전기의 양', blue],
    ['전하량', 'mAh', '전류 × 시간', teal],
    ['전력', 'W', '전압 × 전류', orange],
    ['전력량', 'Wh', '전력 × 시간 = 전압 × Ah', purple],
  ];
  const outline = (p, x, y, w, h, fill, stroke=border, radius=20) =>
    el('rect', {x, y, width:w, height:h, rx:radius, fill, stroke, 'stroke-width':3}, p);
  const group = p => el('g', {}, p);
  const txt = (p, x, y, text, size=39, fill=ink, align='middle') =>
    el('text', {x,y,text,fill,'text-anchor':align,'font-size':size,'font-weight':700}, p);
  const line = (p, x1, y1, x2, y2, stroke=ink, width=4, dash='') =>
    el('line', {x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-linecap':'round','stroke-dasharray':dash}, p);
  const dot = (p, cx, cy, r, fill) => el('circle',{cx,cy,r,fill},p);
  function label(p,x,y,w,h,value,color=teal,size=37) {
    const g=group(p);
    outline(g,x,y,w,h,tint[color],color);
    txt(g,x+w/2,y+h/2+size*.33,value,size,color);
    return g;
  }
  function pointer(p,x1,y1,x2,y2,color=ink) {
    const g=group(p), a=Math.atan2(y2-y1,x2-x1);
    const x=x2-18*Math.cos(a), y=y2-18*Math.sin(a);
    line(g,x1,y1,x,y,color);
    el('polygon',{fill:color,points:[x2+','+y2,(x-8*Math.sin(a))+','+(y+8*Math.cos(a)),(x+8*Math.sin(a))+','+(y-8*Math.cos(a))].join(' ')},g);
    return g;
  }
  function battery(p,x,y,w,h,big='',small='',charge=0) {
    const g=group(p);
    outline(g,x+w,y+h*.34,18,h*.32,ink,ink,4);
    outline(g,x,y,w,h,'#fff',ink,15);
    if(charge) outline(g,x+8,y+8,(w-16)*charge,h-16,tint[purple],'none',11);
    if(big) txt(g,x+w/2,y+h*.55,big,w<320?33:45);
    if(small) txt(g,x+w/2,y+h*.82,small,28,gray);
    return g;
  }
  function bucket(p,x,y) {
    const g=group(p);
    el('polygon',{points:`${x},${y} ${x+114},${y} ${x+102},${y+74} ${x+12},${y+74}`,fill:tint[teal],stroke:ink,'stroke-width':4},g);
    line(g,x+8,y+26,x+106,y+26,teal,3);
    return g;
  }
  function wheel(p,x,y,r) {
    const g=group(p);
    el('circle',{cx:x,cy:y,r,fill:'#fff',stroke:orange,'stroke-width':6},g);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      line(g,x,y,x+r*Math.cos(a),y+r*Math.sin(a),orange,4);
      dot(g,x+r*Math.cos(a),y+r*Math.sin(a),8,orange);
    }
    return g;
  }
  function heat(p,x,y,count) {
    const g=group(p);
    for(let i=0;i<count;i++) {
      const dx=x+i*34;
      el('path',{d:`M${dx} ${y} q-13 -12 0 -25 t0 -25`,fill:'none',stroke:red,'stroke-width':4,'stroke-linecap':'round'},g);
    }
    return g;
  }
  const plain = value => String(value).replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();
  function scene(title,concept,draw) {
    return {
      init(c) {
        const height=c.long?730:1605;
        if(!c.long) c.stage.style.height='866px';
        const s=el('svg',{class:'abs',width:c.long?1550:820,height:c.long?730:850,
          viewBox:`0 0 1550 ${height}`,
          style:{left:c.long?'185px':'20px',top:c.long?'93px':'14px'}},c.stage);
        rectFrame(s,title,concept,height);
        const art=group(s), steps=[];
        const at = cue => {
          if(typeof cue==='number') return cue;
          const raw=c.words.map(word=>plain(word.text));
          const tokens=raw.join('');
          const position=tokens.indexOf(plain(cue));
          if(position<0) throw Error('전력과 전력량 동작 기준어 없음: '+cue);
          let i=0, n=0;
          for(;i<raw.length-1 && n+raw[i].length<=position;i++) n+=raw[i].length;
          return Math.max(0,c.words[i].start-.06);
        };
        const action=(cue,callback,duration=.35,delay=0)=>{
          const start=at(cue)+delay;
          steps.push(t=>callback(E.ease(E.prog(t,start,duration)),Math.max(0,t-start)));
        };
        const show=(node,cue,delay=0)=>{action(cue,u=>node.setAttribute('opacity',u),.24,delay);return node;};
        const hide=(node,cue)=>action(cue,u=>node.setAttribute('opacity',1-u));
        const pulse=(node,cue,delay=0)=>action(cue,u=>node.setAttribute('opacity',Math.sin(Math.PI*u)),.82,delay);
        draw({p:art,c,action,show,hide,pulse});
        this.steps=steps;
      },
      frame(_c,t){this.steps.forEach(step=>step(t));}
    };
  }
  function rectFrame(p,title,concept,height) {
    const color=concepts[concept-1]?.[3]||green;
    outline(p,8,8,1534,height-16,'#fff',border,27);
    outline(p,22,21,1506,81,tint[color],'none',18);
    if(concept) label(p,43,34,153,55,'개념 '+concept,color,32);
    txt(p,concept?850:775,77,title,height===730?47:60);
  }

  SCENES.L01=scene('보조배터리, 들고 탈 수 있을까요?',0,o=>{
    const opening=group(o.p);
    o.show(battery(opening,170,217,410,169,'20000mAh','',.67),'앞면에는');
    const right=group(opening);
    outline(right,974,196,413,214,'#fff',gray);
    txt(right,1180,256,'기내 반입 기준',44);
    txt(right,1180,319,'1인 2개',44,gray);
    txt(right,1180,371,'1개당 160Wh 이하',36,purple);
    o.show(right,'단위가');
    const compare=group(opening);
    txt(compare,663,316,'mAh',40,teal); txt(compare,776,328,'≠',65,red); txt(compare,897,316,'Wh',40,purple);
    o.show(compare,'단위가 달라서');
    const question=label(opening,269,501,1012,97,'단위가 달라서 바로 비교할 수 없어요',gray,43);
    const title=label(opening,269,501,1012,97,'전력과 전력량',green,62);
    o.show(question,'들고 탈 수 있을까요');
    o.action('전력과 전력량이에요',u=>{
      const showTitle=u>=.5;
      question.setAttribute('display',showTitle?'none':'inline');
      title.setAttribute('display',showTitle?'inline':'none');
    },.03);
  });

  SCENES.L03=scene('세기 × 시간 = 총량',0,o=>{
    const left=group(o.p), right=group(o.p);
    outline(left,130,170,515,333,'#fff',border);
    txt(left,387,226,'세기',51);
    label(left,216,270,160,70,'mA',blue,46); label(left,403,270,160,70,'W',orange,46);
    for(const y of [386,416,446]) pointer(left,243,y,527,y,blue);
    o.show(left,'세기예요');
    outline(right,909,170,510,333,'#fff',border);
    txt(right,1164,226,'총량',51);
    label(right,986,270,166,70,'mAh',teal,44); label(right,1175,270,166,70,'Wh',purple,44);
    bucket(right,1024,387); bucket(right,1211,387);
    const times=group(o.p);
    pointer(times,675,355,878,355);
    txt(times,777,321,'× 시간',36);
    o.show(right,'총량이에요');o.show(times,'총량이에요');
    o.pulse(outline(o.p,663,278,224,102,'none',orange,14),'시간을 곱해');
    o.show(label(o.p,302,564,946,77,'배터리는 전압까지 곱한 Wh로 비교',purple,43),'봐야 정확히');
  });

  SCENES.L04=scene('네 가지 개념',0,o=>{
    const {p}=o;
    txt(p,455,164,'1초 동안의 세기',39);txt(p,1140,164,'× 시간 = 총량',39);
    txt(p,151,282,'전기의 양',32,gray);txt(p,151,534,'에너지',33,gray);
    const boxes=[[235,190],[889,190],[235,443],[889,443]];
    const cues=['개념 일','개념 이','개념 삼','개념 사'];
    concepts.forEach(([name,unit,meaning,color],i)=>{
      const [x,y]=boxes[i];
      outline(p,x,y,484,202,'#fbfdfc',border);
      const box=group(p);
      outline(box,x,y,484,202,tint[color],color);
      label(box,x+21,y+17,126,45,'개념 '+(i+1),color,25);
      txt(box,x+180,y+57,name+' · '+unit,37,color,'start');
      if(i===0) {
        for(let k=0;k<6;k++) dot(box,x+161+k*26,y+109,6,blue);
        pointer(box,x+158,y+125,x+324,y+125,blue);
      } else if(i===1) bucket(box,x+183,y+75);
      else if(i===2) {
        wheel(box,x+257,y+109,29); outline(box,x+187,y+79,15,57,green,'none',4);
      } else battery(box,x+189,y+85,110,48,'','',.76);
      txt(box,x+242,y+182,meaning,29,color);
      o.show(box,cues[i]);
    });
    for(const y of [289,542]){
      const a=group(p);
      pointer(a,735,y,872,y);
      txt(a,801,y-24,'× 시간',27);
      o.show(a,'왼쪽은 세기');
      o.pulse(outline(p,728,y-55,150,75,'none',orange,12),'왼쪽은 세기');
    }
    for(const x of [475,1129]){
      const a=group(p);
      pointer(a,x,396,x,439,green);
      txt(a,x+22,425,'× 전압',30,green,'start');
      o.show(a,'윗줄에 전압을');
      o.pulse(outline(p,x+12,396,126,42,'none',green,10),'윗줄에 전압을');
    }
  });

  function shortBatterySteps(o){
    const {p}=o;
    const items=[
      ['mAh를 Ah로','개념 2','20000mAh ÷ 1000 = 20Ah',teal,'첫째'],
      ['전압을 곱해 Wh로','개념 3·4','3.7V × 20Ah = 74Wh',purple,'둘째'],
      ['규정과 비교','개념 4','74Wh',purple,'셋째'],
      ['얼마나 쓸까','개념 3','74Wh ÷ 10W = 7.4시간',orange,'넷째'],
    ];
    items.forEach(([title,badge,value,color,cue],i)=>{
      const y=122+i*344, x=112, w=1326, h=i===2?313:300;
      outline(p,x,y,w,h,'#fbfdfc',border);
      const card=group(p);
      outline(card,x,y,w,h,'#fff',color);
      label(card,x+30,y+35,92,76,String(i+1),color,63);
      txt(card,x+150,y+99,title,65,ink,'start');
      label(card,x+955,y+34,331,78,badge,color,60);
      if(i===2){
        const bar=outline(card,x+100,y+115,486,15,tint[purple],purple,7);
        o.action('규정과 비교해요',u=>bar.setAttribute('width',486*u),.65);
        txt(card,x+340,y+211,value,61,purple);
        for(const [label,mark] of [['100Wh',738],['160Wh',1125]]){
          line(card,x+mark,y+112,x+mark,y+135,gray,5,'6 5');
          txt(card,x+mark,y+211,label,61,gray);
        }
        const check=el('path',{d:`M${x+157} ${y+193} l15 16 l31 -38`,fill:'none',stroke:green,'stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'},card);
        o.show(check,'항공사 승인 없이');
        txt(card,x+w/2,y+286,'100Wh 초과~160Wh 이하 · 항공사 사전 승인',59,purple);
      } else {
        txt(card,775,y+208,value,73,color);
        if(i===3) txt(card,775,y+278,'이론상 값이에요, 실제로는 손실만큼 짧아요',57,gray);
      }
      o.show(card,cue);
      if(i===1) o.show(outline(p,x+7,y+7,w-14,h-14,'none',purple,19),'둘째 단계에');
    });
    o.show(label(p,210,1486,1130,78,'위험한 건 담긴 에너지 → Wh',purple,62),'둘째 단계에');
  }

  SCENES.L05=scene('보조배터리를 읽는 네 컷',0,o=>{
    if(!o.c.long){ shortBatterySteps(o); return; }
    const {p}=o;
    const entries=[
      ['mAh를 Ah로','개념 2','20000mAh ÷ 1000 = 20Ah',teal,'첫째'],
      ['전압을 곱해 Wh로','개념 3·4','3.7V × 20Ah = 74Wh',purple,'둘째'],
      ['규정과 비교','개념 4','74Wh',purple,'셋째'],
      ['얼마나 쓸까','개념 3','74Wh ÷ 10W = 7.4시간',orange,'넷째'],
    ];
    entries.forEach(([title,tag,value,color,cue],i)=>{
      const x=i%2?808:124, y=i<2?140:390;
      outline(p,x,y,615,222,'#fbfdfc',border);
      const g=group(p);
      outline(g,x,y,615,222,'#ffffff',color);
      label(g,x+19,y+17,55,48,String(i+1),color,34);
      txt(g,x+92,y+52,title,35,ink,'start');
      label(g,x+452,y+19,141,45,tag,color,27);
      if(i!==2) txt(g,x+307,y+137,value,40,color);
      if(i===3) txt(g,x+307,y+184,'이론상 값이에요, 실제로는 손실만큼 짧아요',27,gray);
      if(i===2) {
        const chart=outline(g,x+42,y+108,216,35,tint[purple],purple,7);
        o.action('규정과 비교해요',u=>chart.setAttribute('width',216*u),.65);
        txt(g,x+119,y+186,'74Wh',32,purple);
        for(const [threshold,dx] of [['100Wh',329],['160Wh',520]]) {
          line(g,x+dx,y+96,x+dx,y+160,gray,3,'7 7');
          txt(g,x+dx,y+189,threshold,28,gray);
        }
        o.show(txt(g,x+261,y+176,'✓',35,green),'항공사 승인 없이');
      }
      o.show(g,cue);
      if(i===1) o.show(outline(p,x+5,y+5,605,212,'none',purple,20),'둘째 단계에');
    });
    o.show(label(p,334,632,880,62,'위험한 건 담긴 에너지 → Wh',purple,37),'둘째 단계에');
  });

  SCENES.L06=scene('전류는 1초 동안의 세기',1,o=>{
    const {p}=o;
    outline(p,149,260,1252,112,tint[blue],blue,51);
    line(p,774,230,774,400,gray,4,'8 8');
    txt(p,774,435,'한 지점',35,gray);
    pointer(p,468,194,1080,194,blue);
    txt(p,774,163,'1초 동안 지나가는 양',40,blue);
    const electrons=Array.from({length:10},(_,i)=>dot(p,185+i*114,316,13,blue));
    o.action('지나가는 전기의 양이에요',(_,t)=>electrons.forEach((node,i)=>{
      const x=186+(i*114+120*t)%1178;
      node.setAttribute('cx',x);
      node.setAttribute('opacity',Math.abs(x-774)<34?1:.65);
    }));
    o.show(label(p,185,511,537,100,'1A = 1000mA',blue,55),'일 암페어는');
    const led=group(p);
    outline(led,806,511,559,116,tint[gray],gray);
    txt(led,1064,568,'20mA로 켠다 → 얼마나 오래?',35,gray);
    txt(led,1312,591,'?',58,gray);
    o.show(led,'얼마나 오래');
  });

  SCENES.L07=scene('전하량은 직사각형의 넓이',2,o=>{
    const {p}=o;
    pointer(p,176,487,795,487,gray);pointer(p,176,487,176,184,gray);
    txt(p,110,222,'전류',35,gray);txt(p,761,531,'시간',35,gray);
    const cases=[['1000mA','1시간',48,192,205,'직사각형의 넓이예요'],['100mA','10시간',96,96,291,'열 시간'],['10mA','100시간',192,48,417,'십 밀리암페어로 백 시간']];
    const header=group(p);
    outline(header,846,170,562,341,'#fff',border);
    ['전류','시간','전하량'].forEach((s,i)=>txt(header,938+i*187,221,s,34,teal));
    cases.forEach(([amps,time,w,h,x,cue],i)=>{
      const bar=outline(p,x,485-h,w,h,tint[teal],teal,3);
      o.show(bar,cue);
      o.pulse(outline(p,x,485-h,w,h,'none',orange,3),'넓이는 모두');
      const row=group(p);
      line(row,860,246+i*85,1394,246+i*85,border,2);
      [amps,time,'1000mAh'].forEach((s,j)=>txt(row,938+j*187,300+i*85,s,33,j===2?teal:ink));
      o.show(row,cue);
    });
    o.show(label(p,443,579,664,70,'전압은 들어 있지 않아요',gray,40),'들어 있지 않아요');
  });

  SCENES.L08=scene('전력은 전압 × 전류',3,o=>{
    const {p}=o;
    txt(p,568,171,'P = V × I',53,orange);
    txt(p,568,218,'전력 = 전압 × 전류',34,gray);
    for(const [i,x,cue] of [[0,361,'물레방아로 보면'],[1,775,'높이가 두 배면']]){
      const art=group(p), w=wheel(art,x,367,58);
      outline(art,x-153,410-(i+1)*53,23,(i+1)*53,green,'none',5);
      for(let j=0;j<3;j++)dot(art,x-80,269+j*20,8,blue);
      o.action(cue,(_,t)=>w.setAttribute('transform',`rotate(${(i+1)*42*t} ${x} 367)`));
      o.show(art,cue);
    }
    outline(p,180,470,773,179,'#fff',border);
    ['전압','전류','전력'].forEach((s,i)=>txt(p,310+i*258,513,s,32,gray));
    [['5V','2A','10W','오 볼트에 이 암페어면'],['9V','2A','18W','구 볼트로 올리면']].forEach(([v,a,w,cue],row)=>{
      const g=group(p);
      [v,a,w].forEach((s,i)=>txt(g,310+i*258,566+row*55,s,38,i===2?orange:ink));
      o.show(g,cue);
    });
    const charger=group(p);
    outline(charger,1058,294,287,191,tint[orange],orange);
    txt(charger,1201,366,'65W',62,orange);
    txt(charger,1201,417,'1초에 최대 보낼 수 있는',28,gray);
    txt(charger,1201,452,'전력의 세기',32,gray);
    o.show(charger,'육십오 와트는');
  });

  SCENES.L09=scene('전력량은 전력 × 시간',4,o=>{
    const {p}=o;
    o.show(txt(p,775,160,'10W × 3시간 = 30Wh',37,gray),'십 와트를 세 시간');
    o.show(txt(p,775,232,'Wh = V × Ah',60,purple),'전압 곱하기');
    for(const [x,device,energy,ratio,cue] of [[211,'A · 3.7V 5000mAh','18.5Wh',.5,'삼 점 칠 볼트'],[883,'B · 7.4V 5000mAh','37Wh',1,'칠 점 사 볼트']]){
      battery(p,x,327,438,122);
      const g=group(p);
      battery(g,x,327,438,122,'','',ratio);
      txt(g,x+219,292,device,37);
      txt(g,x+219,532,energy,53,purple);
      o.show(g,cue);
    }
    o.show(label(p,216,575,1118,75,'mAh가 같아도 전압이 두 배면 에너지도 두 배',purple,42),'비교해야');
  });

  function shortRatedCapacity(o){
    const {p}=o, front=group(p);
    battery(front,245,355,990,390,'','',.53);
    txt(front,740,521,'10000mAh',98);
    txt(front,740,670,'정격 5500mAh (5V 3A)',72,gray);
    o.show(txt(front,1335,626,'?',112,red),'줄어든 걸까요');
    o.hide(front,'아니에요');
    const cards=group(p);
    for(const y of [250,650]) outline(cards,115,y,1320,230,'#fafdfb',border);
    o.show(cards,'아니에요',.2);
    for(const [y,title,volts,amp,wh,cue] of [[250,'셀 안','3.7V','10Ah','37Wh','삼 점 칠 볼트로'],[650,'휴대폰 쪽','5V','5.5Ah','27.5Wh','오 볼트로']]){
      const g=group(p);
      label(g,152,y+27,330,79,title,gray,61);
      txt(g,306,y+187,volts,77,green);txt(g,525,y+187,'×',71);
      txt(g,743,y+187,amp,77,teal);txt(g,924,y+187,'=',71);
      txt(g,1165,y+187,wh,82,purple);
      o.show(g,cue);
    }
    const loss=group(p);
    heat(loss,496,579,3);txt(loss,821,581,'회로·열 손실',63,red);
    o.show(loss,'열에서');
    const bars=group(p);
    outline(bars,192,1009,810,58,purple,'none',9);txt(bars,1186,1057,'37Wh',68,purple);
    outline(bars,192,1135,810*(27.5/37),58,purple,'none',9);txt(bars,1186,1184,'27.5Wh',68,purple);
    txt(bars,775,1342,'약 74%',80,purple);
    o.show(bars,'칠십사 퍼센트가');
    o.show(label(p,155,1450,1240,102,'줄어든 게 아니라 다른 전압으로 센 값',purple,66),'다른 전압으로');
  }

  SCENES.L10=scene('한 배터리에 적힌 mAh 두 개',0,o=>{
    if(!o.c.long){ shortRatedCapacity(o); return; }
    const {p}=o, front=group(p);
    battery(front,462,235,606,178,'10000mAh','정격 5500mAh (5V 3A)',.53);
    o.show(txt(front,1134,348,'?',85,red),'줄어든 걸까요');
    o.hide(front,'아니에요');
    const outlineGroup=group(p);
    for(const y of [239,414]) outline(outlineGroup,150,y,850,116,'#fafdfb',border);
    o.show(outlineGroup,'아니에요',.2);
    for(const [y,title,volts,amp,wh,cue] of [[239,'셀 안','3.7V','10Ah','37Wh','삼 점 칠 볼트로'],[414,'휴대폰 쪽','5V','5.5Ah','27.5Wh','오 볼트로']]){
      const g=group(p);
      label(g,172,y+31,165,56,title,gray,31);
      txt(g,440,y+74,volts,45,green);txt(g,532,y+74,'×',40);
      txt(g,628,y+74,amp,45,teal);txt(g,735,y+74,'=',40);txt(g,862,y+74,wh,48,purple);
      o.show(g,cue);
    }
    const loss=group(p);
    heat(loss,552,405,3);txt(loss,724,396,'회로·열 손실',36,red);
    o.show(loss,'열에서');
    const bars=group(p);
    outline(bars,1074,248,283,44,purple,'none',7);txt(bars,1220,329,'37Wh',35,purple);
    outline(bars,1074,394,283*(27.5/37),44,purple,'none',7);txt(bars,1214,477,'27.5Wh',35,purple);
    txt(bars,1221,539,'약 74%',43,purple);
    o.show(bars,'칠십사 퍼센트가');
    o.show(label(p,243,608,1064,69,'줄어든 게 아니라 다른 전압으로 센 값',purple,42),'다른 전압으로');
  });

  function outputs(o,continued=false) {
    const {p}=o;
    const rows=[['5V','3A','15W',15,'오 볼트 삼 암페어'],['9V','2.23A','약 20W',20,'둘 다'],['12V','1.67A','약 20W',20,'둘 다'],['10V','2.25A','22.5W',22.5,'이십이 점 오 와트']];
    const x=o.c.long?172:123, y=o.c.long?210:340, step=o.c.long?91:234;
    const barX=x+(o.c.long?340:525), maxW=o.c.long?448:458, fs=o.c.long?40:75;
    const rowW=o.c.long?960:1304;
    rows.forEach(([v,a,w,watts,cue],i)=>{
      const rowY=y+i*step;
      outline(p,x,rowY,rowW,o.c.long?70:151,'#fff',border,15);
      const g=group(p);
      txt(g,x+46,rowY+(o.c.long?48:99),v,fs,ink,'start');
      txt(g,x+(o.c.long?152:245),rowY+(o.c.long?48:99),a,fs,blue,'start');
      const bar=outline(g,barX,rowY+(o.c.long?19:42),maxW*watts/22.5,o.c.long?30:67,orange,'none',6);
      const valueX=barX+(continued&&i===0?maxW:maxW*watts/22.5)+(o.c.long?23:38);
      txt(g,valueX,rowY+(o.c.long?49:103),w,o.c.long?34:61,orange,'start');
      if(!continued) {
        o.show(g,cue);
        o.action(cue,u=>bar.setAttribute('width',maxW*watts/22.5*u),.55);
        o.pulse(outline(p,x+(o.c.long?141:235),rowY+7,o.c.long?116:235,o.c.long?56:134,'none',blue,9),'전류는 내려가요',.12*i);
      }
    });
    return {x,y,step,barX,maxW,rowW};
  }
  SCENES.L11=scene('한 보조배터리의 출력 네 줄',0,o=>{
    outputs(o);
    o.show(txt(o.p,775,o.c.long?166:224,'전력 = 전압 × 전류',o.c.long?37:73,orange),'한계가 있어서');
    o.show(label(o.p,300,o.c.long?603:1380,950,o.c.long?66:142,'전압이 오르면 전류는 내려가요',gray,o.c.long?40:65),'전류는 내려가요');
  });

  SCENES.L12=scene('5V는 왜 15W에서 멈출까',0,o=>{
    const {p}=o, {x,y,step,barX,maxW,rowW}=outputs(o,true);
    o.show(outline(p,x+3,y+3,rowW-6,64,'none',orange,15),'십오 와트밖에');
    const estimate=group(p);
    const dashed=outline(estimate,barX+maxW*15/22.5,y+16,maxW/3,36,'none',gray,4);
    dashed.setAttribute('stroke-dasharray','8 7');
    txt(estimate,965,187,'22.5W라면 4.5A',34,gray);
    o.show(estimate,'사 점 오 암페어가');
    const cable=group(p);
    el('path',{d:'M1224 464 C1321 525 1443 472 1395 380',stroke:ink,fill:'none','stroke-width':11},cable);
    outline(cable,1160,434,77,40,ink,ink,8);
    el('circle',{cx:1355,cy:341,r:95,fill:'#fff',stroke:gray,'stroke-width':4},cable);
    outline(cable,1276,311,158,60,tint[gray],ink,7);
    txt(cable,1355,351,'전류 한도 칩',29);
    txt(cable,1355,219,'3A 넘으려면',34,red);
    o.show(cable,'케이블은');
    o.pulse(outline(p,1268,303,174,76,'none',red,6),'칩이');
    o.show(txt(p,477,624,'3A에서 멈춤',37,red),'전압을 올려서');
    o.pulse(outline(p,x+3,y+3*step+3,rowW-6,64,'none',orange,15),'전압을 올려서');
    o.show(txt(p,1060,627,'전압을 올려 22.5W',40,orange),'전압을 올려서');
  });

  SCENES.L13=scene('같은 20W를 보내면',0,o=>{
    const {p}=o, short=!o.c.long;
    const base=short?390:249, step=short?450:168;
    o.show(line(p,454,base+33,1114,base+33,ink,short?18:13),'전선에도');
    const sample=heat(p,781,base+2,1);
    o.show(sample,'열이 나요');
    o.action('오 볼트로 보내면',u=>sample.setAttribute('display',u>0?'none':'inline'),.03);
    for(const [i,value,amps,cue] of [[0,'5V × 4A',4,'오 볼트로 보내면'],[1,'10V × 2A',2,'십 볼트로 보내면']]){
      const y=base+step*i, row=group(p);
      if(i===1) line(row,454,y+33,1114,y+33,ink,short?18:13);
      txt(row,223,y+51,value,short?78:54,blue);
      const electrons=Array.from({length:amps},(_,j)=>dot(row,483+j*135,y+33,short?22:15,blue));
      const warm=heat(row,688,y-3,amps===4?4:1);
      txt(row,1281,y+41,amps===4?'열 4배':'열 1배',short?72:48,red);
      o.action(cue,(_,t)=>{
        electrons.forEach((d,j)=>d.setAttribute('cx',480+(j*(540/amps)+t*109)%609));
        warm.setAttribute('transform',`translate(0 ${-7*(1+Math.sin(t*4))})`);
      });
      o.show(row,cue);
    }
    o.show(label(p,short?215:348,short?1150:487,short?1120:854,short?123:61,'전선의 열 = 전류 × 전류 × 저항',gray,short?61:38),'전류 곱하기 전류 곱하기 저항이라');
    o.show(txt(p,775,short?1376:607,'전류가 절반이면 열은 4분의 1',short?69:42,red),'사분의 일이에요');
    o.show(label(p,short?105:211,short?1450:638,short?1340:1128,short?115:61,'같은 전력은 전압을 올려 적은 전류로 보내요',orange,short?60:35),'전압을 올리는');
  });

  SCENES.L14=scene('자주 헷갈리는 점',0,o=>{
    const {p}=o;
    const ys=[154,339,518];
    ys.forEach(y=>outline(p,142,y,1266,140,'#fbfdfc',border));
    const first=group(p);
    txt(first,310,235,'mA/h',56,gray);txt(first,811,235,'mAh = mA × 시간',52,teal);
    const wrong=line(first,212,214,410,214,red,6);
    o.action('나눈 게 아니라',u=>wrong.setAttribute('x2',212+198*u));
    o.show(first,'밀리암페어시는');
    const second=group(p);
    txt(second,514,405,'65W 충전기 → 74Wh 배터리',43,orange);
    txt(second,1080,405,'74 ÷ 65 ≈ 1.1시간',44,purple);
    txt(second,775,450,'이론상 걸리는 시간',34,gray);
    o.show(second,'육십오 와트');
    const third=group(p);
    outline(third,257,528,244,120,tint[purple],purple,8);
    txt(third,379,564,'전기 요금 고지서',30,gray);txt(third,379,627,'kWh',44,purple);
    txt(third,902,607,'1kWh = 1000Wh',53,purple);
    o.show(third,'집 전기 요금');
  });

  SCENES.L15=scene('네 단위로 읽는 전력과 전력량',0,o=>{
    const {p}=o;
    o.show(txt(p,775,160,'mA와 W는 세기, mAh와 Wh는 시간을 곱한 총량',41),'정리할게요');
    concepts.forEach(([name,unit,meaning,color],i)=>{
      const y=199+i*83, row=group(p);
      outline(row,180,y,1189,65,'#fff',color);
      label(row,202,y+8,128,49,'개념 '+(i+1),color,31);
      txt(row,376,y+45,name+' · '+unit,35,color,'start');
      txt(row,701,y+45,meaning,36,ink,'start');
      o.show(row,i<2?'세기':i===2?'전력은 전압':'전력량은 전력',i<2?i*.2:0);
    });
    o.show(label(p,309,542,931,62,'전압이 다른 배터리는 Wh로 비교',purple,39),'비교해요');
    const extras=group(p);
    label(extras,261,630,362,60,'충전기 라벨 읽기',blue,34);
    label(extras,650,630,247,60,'셀프 퀴즈',teal,34);
    txt(extras,1098,670,'설명란 블로그 글',35,gray);
    o.show(extras,'셀프 퀴즈는');
  });
  SCENES.S1A=scene('출력 칸에 왜 여러 줄이 있을까요?',0,o=>{
    const {p}=o;
    battery(p,108,360,752,730);
    txt(p,483,513,'출력',86,ink);
    for(let i=0;i<4;i++){
      const y=621+i*102;
      o.show(line(p,249,y,715,y,gray,13),'여러 줄',i*.15);
    }
    o.show(label(p,942,585,478,145,'W = V × A',orange,73),'와트인데');
    o.show(txt(p,775,1440,'?',130,red),'왜 그럴까요');
  });

  SCENES.S2A=scene('기내에 들고 탈 수 있을까요?',0,o=>{
    const {p}=o;
    const body=battery(p,92,420,615,339);
    txt(body,399,617,'20000mAh',76);
    const limit=group(p);
    outline(limit,847,420,612,430,tint[blue],blue);
    txt(limit,1153,523,'1개당 160Wh 이하',61,blue);
    txt(limit,1153,615,'100Wh 초과',59,blue);
    txt(limit,1153,688,'160Wh 이하',59,blue);
    txt(limit,1153,782,'항공사 사전 승인',61,blue);
    o.show(limit,'백육십 와트시');
    o.show(txt(p,775,677,'≠',95,red),'단위가 달라서');
    o.show(txt(p,775,1310,'?',128,red),'들고 탈 수');
  });

  function dualCapacity(p){
    const shape=battery(p,335,447,879,568);
    txt(shape,775,682,'10000mAh',117);
    txt(shape,775,868,'5500mAh',78,gray);
  }

  SCENES.S3A=scene('한 배터리에 용량이 두 개?',0,o=>{
    dualCapacity(o.p);
    o.show(txt(o.p,775,1340,'?',128,red),'어느 쪽이');
  });

  SCENES.S1E=scene('담긴 에너지는 어떻게 셀까요?',0,o=>{
    battery(o.p,336,445,878,505,'','',.68);
    o.show(txt(o.p,775,755,'? Wh',120,purple),'어떻게 셀까요');
  });

  SCENES.S2E=scene('두 값 중 어느 쪽을 봐야 할까요?',0,o=>{
    dualCapacity(o.p);
    o.show(txt(o.p,775,1340,'?',125,red),'어느 쪽을');
  });

  SCENES.S3E=scene('왜 전압을 올릴까요?',0,o=>{
    const {p}=o;
    outline(p,235,628,396,368,tint[orange],orange,49);
    line(p,631,746,738,746,ink,21);
    line(p,631,878,738,878,ink,21);
    outline(p,935,468,193,530,tint[green],green,26);
    const bar=outline(p,950,971,163,12,green,'none',12);
    o.action('전압을 올릴까요',u=>{
      bar.setAttribute('height',12+475*u);
      bar.setAttribute('y',983-12-475*u);
    },.65);
    o.show(txt(p,775,1320,'?',125,red),'올릴까요');
  });

  for(const id of ['S1C','S1D','S2C','S2D','S3C','S3D']){
    SCENES[id]={init(){},frame(){}};
  }
})();
