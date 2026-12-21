'use strict';

// The coordinates here are actual part dimensions. Only the instructions convert to paper sizes.
const paperExamples = (() => {
  function board(title, scale, width, height, ox, oy, checks) {
    const lesson={title,viewBox:`0 0 ${width} ${height}`,viewLabels:[],checks,steps:[],strokes:[]};
    const point=(x,y)=>[ox+x*scale,oy+y*scale];
    let group,reason;
    function stage(name,why){group=name;reason=why}
    function add(shape,title,action,tool='直尺、三角板和铅笔',ms=2300) {
      lesson.steps.push({group,title,action,tool,reason,ms,stroke:lesson.strokes.length});
      lesson.strokes.push(shape);
    }
    function line(kind,x,y,u,v,title,action,ms){
      const a=point(x,y),b=point(u,v);
      add({kind,a,b,d:`M${a}L${b}`},title,action,undefined,ms);
    }
    function circle(kind,x,y,r,title,action) {
      const a=point(x+r,y),c=point(x-r,y),R=r*scale;
      add({kind,a,b:a,d:`M${a}A${R} ${R} 0 1 1 ${c}A${R} ${R} 0 1 1 ${a}`},title,action,'圆规、铅笔',3100);
    }
    function arc(x,y,u,v,r,title,action) {
      const a=point(x,y),b=point(u,v),R=r*scale;
      add({a,b,kind:'final',d:`M${a}A${R} ${R} 0 0 0 ${b}`},title,action,'圆规、铅笔',3600);
    }
    function dimension(x,y,u,v,label,tx,ty){
      const a=point(x,y),b=point(u,v);
      add({a,b,kind:'dimension',d:`M${a}L${b}`,arrows:'both',text:{point:point(tx,ty),label}},'标注 '+label,'在尺寸界线之间画细实线和箭头，填写实际尺寸 '+label+'。');
    }
    function finish(){
      lesson.steps.push({group:'整理与核对',title:'擦去作图辅助线',action:'保留规定的图线，按下方要点逐项检查。',reason:'辅助线只用于定位。',finish:true,clean:true,ms:2100});
      return lesson;
    }
    function radius(x,y,r,deg,label,tx,ty){
      const t=deg*Math.PI/180,a=point(x+r*Math.cos(t),y+r*Math.sin(t)),b=point(x,y);
      add({a,b,kind:'dimension',d:'M'+a+'L'+b,arrows:'one',text:{point:point(tx,ty),label}},'标注 '+label,'沿半径方向画尺寸线，单箭头指向圆弧。');
    }
    function angle(x,y,r,start,end,label){
      const p=(a,k=r)=>point(x+k*Math.cos(a*Math.PI/180),y+k*Math.sin(a*Math.PI/180));
      const a=p(start),b=p(end),R=r*scale;
      add({kind:'dimension',a,b,d:'M'+a+'A'+R+' '+R+' 0 0 1 '+b,arrows:'both',toward:[p(start+1),p(end-1)],text:{point:p((start+end)/2,r+3),label}},'标注 '+label,'以角顶点为圆心，画角度尺寸弧，两箭头分别指向角的两边。','圆规、铅笔');
    }
    return {stage,line,circle,arc,dimension,finish,radius,angle};
  }
  function patterns(){
    const b=board('1-4 线型、圆孔与剖面线',3.1,490,582,28,24,[
      '外宽 140，顶部条带高 30，两侧条带宽 12、高 100，底条高 12。','四个 Ø12 小圆的圆心在 Ø70 分度圆上，间隔 90°。','左右剖面线方向相反，同一区域间距相等。按题意不标尺寸。']);
    const {stage,line,circle}=b;
    stage('排图定位','先标出各条带所占的位置，避免把留白也描成轮廓。');
    line('guide',0,0,140,0,'定上边','A3 纸按 1∶1 排图，留出图框和标题栏。在上方轻画长 140 mm 的水平线。',4200);
    line('guide',0,0,0,172,'定左界','沿左端垂直向下量 172 mm，点出上条、侧条与底条的上下界。');
    line('guide',140,0,140,172,'定右界','过右端作垂线，各排的左右界保持对正。');
    stage('条带轮廓','用三角板平移画平行线。每条粗实线到交点停笔。');
    for(const [x,y,w,h,name] of [[0,0,140,30,'上条'],[0,44,12,100,'左条'],[128,44,12,100,'右条'],[0,160,140,12,'底条']]){
      line('final',x,y,x+w,y,name+'上边',`从左上基准向右 ${x}、向下 ${y} mm 处起笔，向右画 ${w} mm。`);
      line('final',x+w,y,x+w,y+h,name+'右边',`向下画 ${h} mm，与上边垂直。`);
      line('final',x+w,y+h,x,y+h,name+'下边',`从右端向左画 ${w} mm。`);
      line('final',x,y+h,x,y,name+'左边','向上连回起点，检查四角闭合。');
    }
    stage('实线、虚线和点画线','细点画线由长画和短点交替组成，虚线的各段等长。');
    for(const [y,k,label] of [[6,'hidden','虚线'],[12,'center','细点画线'],[18,'dimension','细实线'],[24,'hidden','虚线']])
      line(k,0,y,140,y,'上条的'+label,`从顶边向下量 ${y} mm，平移直尺，水平画一条${label}。`);
    for(const x of [6,134])line('hidden',x,44,x,144,'侧条虚线','从侧条外边向内量 6 mm，沿条带中间竖直画虚线。');
    stage('定圆心和同心圆','所有同心圆共用一个圆心。分度圆用细点画线，隐藏圆用细虚线。');
    line('center',21,95,119,95,'水平中心线','从上边向下量 95 mm，过该点作水平细点画线。');
    line('center',70,46,70,144,'竖直中心线','平分总宽 140 mm。在中点下方作竖直细点画线，交点为圆心。');
    for(const [r,k,name] of [[45,'final','外圆'],[35,'center','分度圆'],[25,'final','中间实圆'],[20,'hidden','虚线圆'],[15,'final','内圆']])
      circle(k,70,95,r,`Ø${r*2} ${name}`,`针尖定在中心线交点，圆规张开 ${r} mm，按${k==='center'?'细点画线':k==='hidden'?'虚线':'粗实线'}画圆。`);
    stage('均布四孔','两条正交中心线把分度圆四等分，不要从外圆上取孔心。');
    for(const [x,y,n] of [[70,60,'上'],[105,95,'右'],[70,130,'下'],[35,95,'左']])
      circle('final',x,y,6,n+'方 Ø12 孔',`针尖落在 Ø70 分度圆与中心线的${n}方交点，半径取 6 mm。`);
    stage('分区画剖面线','用 45° 三角板沿直尺平移。左右分区的线分别止于边框或分界。');
    line('final',70,160,70,172,'底条分界','在底条中点竖直画长 12 mm 的分界线。');
    for(const sign of [1,-1]){
      for(let n=3;n<82;n+=4){
        const x=Math.max(0,n-12),u=Math.min(n,70),pos=a=>sign===1?a:140-a;
        line('dimension',pos(x),160+n-x,pos(u),160+n-u,(sign===1?'左区':'右区')+'第 '+((n+1)/4)+' 笔',sign===1?'由左下向右上画细实线，沿水平边等距移尺。':'把三角板翻向另一侧，向左上方画细实线，保持等距。',730);
      }
    }
    return b.finish();
  }
  function proportion(large) {
    const b=board(large?'放大轮廓与相切圆弧':'缩小轮廓与阶梯孔',large?8:5,790,large?605:490,large?245:92,large?440:373,
      [large?'核对 Ø26、Ø13 同心，检查 R10、R13 的切点。':'倒角两直角边相等，阶梯孔上宽下窄，孔壁为虚线。','核对所有尺寸数字均为实际大小，孔径带 Ø，半径带 R。']);
    const {stage,line,circle,arc,dimension}=b;
    if(large){
      const cy=30-Math.sqrt(360), c=Math.sqrt(3)/2, cx=3+31/c, tx=cx-13*c;
      stage('定位与同心圆','比例为 2∶1，图上的线长和圆规的开度取实际值的两倍。');
      line('final',0,0,50,0,'画底边','从左向右画 100 mm 长的水平线。');
      line('center',3,4,3,-46,'定圆心横坐标','从左端向右量 6 mm，作竖直中心线。');
      line('center',-13,-30,19,-30,'定圆心高度','从底边向上量 60 mm，作水平中心线。');
      circle('final',3,-30,6.5,'内圆 Ø13','以交点为圆心，纸上半径取 13 mm。');
      circle('final',3,-30,13,'外圆 Ø26','圆心不动，开度增至 26 mm。');
      stage('作斜切线','圆的半径垂直于经过切点的切线。');
      line('guide',3,-30,3+13*c,-36.5,'定切点','从圆心向右上方作与水平线成 30° 的半径。');
      line('guide',3+13*c,-36.5,tx+7,-13.5+7*Math.sqrt(3),'切线方向','过切点作半径的垂线，向右下方延长。');
      stage('左侧 R10 外切弧','外切时圆心距等于两半径之和，纸上为 26 + 20 = 46 mm。');
      line('guide',-10,2,-10,-35,'偏移竖线','把左侧竖边向左偏移 20 mm。');
      circle('guide',3,-30,23,'定左圆心','以主圆心作纸上半径 46 mm 的辅助圆，与偏移线的下交点为圆心。');
      line('guide',-10,-cy,3,-30,'连接圆心','圆心连线与外圆相交处就是相切点。');
      line('final',0,0,0,-cy,'画左边','从底边左端竖直画至与连接圆心等高的位置。');
      arc(0,-cy,-10+130/23,-cy-10*Math.sqrt(360)/23,10,'连接左弧','在下交点定针，纸上半径 20 mm，连接竖边和外圆。');
      stage('右侧 R13 圆弧','同时与两直线相切的圆心到两线的距离都等于半径。');
      line('guide',20,-7,52,-7,'右台阶高度','距底边 14 mm 作水平线。');
      line('guide',20,-20,52,-20,'圆心高度','再上移 26 mm 作平行线。');
      line('guide',3+26*c,-43,cx,-20,'定圆心','把斜线向右上方垂直偏移 26 mm，与上条平行线相交。');
      line('guide',cx,-20,tx,-13.5,'定斜边切点','从交点向斜线作垂线。');
      line('final',3+13*c,-36.5,tx,-13.5,'加深斜边','只加深两切点之间的线段。');
      arc(tx,-13.5,cx,-7,13,'画右弧','纸上半径取 26 mm，从斜线切点画至圆心正下方的水平边。');
      line('final',cx,-7,50,-7,'右水平边','从相切处向右画至底边右端的正上方。');
      line('final',50,-7,50,0,'右竖边','竖直向下封闭轮廓。');
    } else {
      stage('定位与轴线','图纸比例为 1∶2，纸上所有线性尺寸减半。');
      line('guide',0,-50,100,-50,'上界','左端上方 25 mm 处轻画 50 mm 水平线。');
      line('guide',0,-50,0,0,'左界','沿左端向下轻画 25 mm。');
      line('guide',0,0,100,0,'下界','向右轻画 50 mm。');
      line('guide',100,0,100,-50,'右界','向上连接成定位框。');
      line('center',34,4,34,-55,'左孔轴线','从左边向右量 17 mm，画竖直细点画线。');
      line('center',15,-25,53,-25,'圆心水平线','作距底边 12.5 mm 的水平中心线。');
      line('center',74,4,74,-55,'右孔轴线','从右边向左量 13 mm，画竖直中心线。');
      stage('外形和圆孔','倒角的两边在图上各取 10 mm。圆规开度取纸上直径的一半。');
      for(const [x,y,u,v,name] of [[0,-20,20,0,'倒角'],[20,0,100,0,'下边'],[100,0,100,-50,'右边'],[100,-50,0,-50,'上边'],[0,-50,0,-20,'左边']])
        line('final',x,y,u,v,name,name==='倒角'?'左下角沿两边各取 10 mm，连接两点。':'沿定位框描粗'+name+'，到轮廓交点停笔。');
      circle('final',34,-25,15,'左侧 Ø30','在左侧两中心线的交点定针，开度取 7.5 mm。');
      stage('阶梯孔隐藏轮廓','孔的两侧壁关于右孔轴线对称，投影被遮挡，用虚线。');
      for(const x of [59,89])line('hidden',x,-50,x,-40,'上段孔壁','在轴线'+(x<74?'左':'右')+'侧 7.5 mm 处，从顶向下画 5 mm。');
      line('hidden',59,-40,89,-40,'台阶','用水平虚线连接两端。');
      for(const x of [66.5,81.5])line('hidden',x,-40,x,0,'下段孔壁','在轴线'+(x<74?'左':'右')+'侧 3.75 mm 处，从台阶画至底边。');
    }
    stage('标注定形、定位尺寸','尺寸数字取实际值，与纸上放大或缩小的倍数无关。');
    const ext=(x,y,u,v)=>line('dimension',x,y,u,v,'引尺寸界线','从轮廓附近起笔，越过尺寸线一点即停。',1100);
    if(large){
      ext(0,1,0,12);ext(50,1,50,12);
      dimension(0,10,50,10,'50',25,8);
      ext(3,4,3,6);dimension(0,5,3,5,'3',1.5,4);
      ext(51,-7,59,-7);ext(51,0,59,0);dimension(57,-7,57,0,'7',59,-3);
      ext(-16,-30,-21,-30);ext(-1,0,-21,0);dimension(-19,-30,-19,0,'30',-22,-14.5);
      const t=Math.PI/180;
      for(const [r,a,label] of [[6.5,125,'Ø13'],[13,62,'Ø26']]){
        const dx=Math.cos(a*t),dy=-Math.sin(a*t);
        dimension(3-r*dx,-30-r*dy,3+r*dx,-30+r*dy,label,3+18*dx,-30+18*dy);
        ext(3+r*dx,-30+r*dy,3+16*dx,-30+16*dy);
      }
      const f=30-Math.sqrt(360),h=3+31/(Math.sqrt(3)/2);
      b.radius(-10,-f,10,-25,'R10',-9,-f-4);
      b.radius(h,-20,13,120,'R13',h-1,-14);
      ext(19,-30,35,-30);
      b.angle(3+13*Math.sqrt(3)/2+6.5/Math.sqrt(3),-30,13,0,60,'60°');
    }else{
      ext(0,-51,0,-67);ext(100,-51,100,-67);
      dimension(0,-65,100,-65,'100',50,-67);
      ext(101,-50,115,-50);ext(101,0,115,0);
      dimension(113,-50,113,0,'50',117,-24);
      ext(-1,-50,-11,-50);ext(15,-25,-11,-25);
      dimension(-9,-50,-9,-25,'25',-13,-37);
      ext(59,-51,59,-60);ext(89,-51,89,-60);
      dimension(59,-58,89,-58,'Ø30',74,-60);
      ext(90,-40,107,-40);dimension(105,-50,105,-40,'10',108,-44);
      dimension(66.5,-15,81.5,-15,'Ø15',74,-17);
      const r=15/Math.SQRT2;
      dimension(34-r,-25-r,34+r,-25+r,'Ø30',41,-21);
      for(const x of [0,20,34,74,100])ext(x,x===0?-19:x===34||x===74?4:1,x,12);
      dimension(0,10,20,10,'20',10,8);
      dimension(34,10,74,10,'40',54,8);
      dimension(74,10,100,10,'26',87,8);
      ext(0,0,19,0);b.angle(20,0,14,180,225,'45°');
    }
    return b.finish();
  }
  return {'1-4-1':patterns(),'1-1-1':proportion(true),'1-1-2':proportion(false)};
})();

// 5-P26-2. Normalized projected coordinates from the verified left view, never dimensions.
paperExamples['5-6-8']=(()=>{
  // Transfer from the original CAD coordinates, without inferring millimetres.
  const scale=480/(168458-66025),X=1000,Y=70,plan=Y+(229257-66025)*scale;
  const lesson={title:'双向半圆槽支座 · 补左视图',viewLabels:[[X,30,'左视图　左后 · 右前']],viewBox:'0 0 1500 1330',steps:[],strokes:[],
    given:{file:'assets/workbook/5-6-8.svg',x:60+(336000-351026)*scale,y:Y+(28837.924-66025)*scale,w:326000*scale,h:320733.984*scale},
    checks:['托槽沿前后方向伸出，底座前缘是竖向阶梯半圆缺口。','侧面开口两侧的棱画实线，阶梯缺口被遮住的边画虚线。','尺寸未标注，用题给投影传递高和宽。']};
  const depths={0:229257,9:242930,17:256604,12.5:249767,44.5:301867,58:322377,37.5:288194};
  const levels={0:66025,12.4:86535,20.5:100208,22.63:106014,34:125622,44:142384,47:146109,60:168458};
  const at=(u,v)=>[X+(depths[u]===undefined?u*8:(depths[u]-229257)*scale),Y+(levels[v]===undefined?v*8:(levels[v]-66025)*scale)];
  function draw(kind,p,q,title,action,reason,pixels=false){
    const a=pixels?p:at(...p),b=pixels?q:at(...q);
    const group={guide:'由两图传递高和宽',final:'勾可见轮廓',hidden:'判断遮挡并补虚线'}[kind];
    const stroke=lesson.strokes.push({a,b,d:`M${a}L${b}`,kind})-1;
    lesson.steps.push({group,title,action,reason,stroke,tool:'直尺、三角板和铅笔',ms:3600});
  }
  const guide=(p,q,title,action)=>draw('guide',p,q,title,action,'左视与主视高平齐，与俯视宽相等。',true);
  const right=at(58,0)[0],edge=60+(524459-351026)*scale;
  for(const [v,name,x0] of [[60,'底面',edge],[0,'后壁顶面',60+(484365-351026)*scale],[22.63,'斜肩高点',60+(484365-351026)*scale],[47,'外侧低台',edge]]){
    const y=at(0,v)[1];guide([x0+6,y],[right+25,y],'传递'+name,'由主视图的'+name+'向右引水平细线。');
  }
  guide([X,plan],[right,plan+right-X],'作 45° 转向线','在左视后缘正下方起笔，向右下方轻画转向线。');
  for(const [u,name] of [[0,'后缘'],[58,'前缘'],[12.5,'侧缺口后界'],[44.5,'侧缺口前界']]){
    const x=at(u,0)[0],y=plan+x-X;
    guide([edge+5,y],[x,y],name+'向右引线','从俯视图向右引到转向线。');
    guide([x,y],[x,u===0?54:at(0,22.63)[1]-10],'转移'+name,'在转向线交点处提笔，改用竖线向上对正。');
  }
  const wall='后壁在左，顶部托槽的凸缘朝前伸出。';
  const notch='左侧观察时，能直接看见底座侧面的矩形缺口和斜肩截出的边。';
  const base='前后两脚落在同一底面。';
  const rows=[
    [0,60,0,0,'立后缘','从底面向上画到后壁顶端。',wall],
    [0,0,17,0,'定位托槽前端','按俯视图托槽外缘的深度向右连线。',wall],
    [17,0,17,20.5,'托槽前缘','竖直下画至主视图外半圆的最低点高度。',wall],
    [17,20.5,9,20.5,'凸缘底边','向左连至后壁前表面。',wall],
    [9,22.63,9,0,'后壁前棱','按俯视图后壁厚度，画出后壁与凸缘交接处的可见竖边。',wall],
    [0,22.63,58,22.63,'斜肩上沿','把斜肩高点从后缘接到前缘。',notch],
    [58,22.63,58,60,'前端轮廓','从斜肩高点向下画至底面。',base],
    [58,60,0,60,'底边','沿底面基线向左闭合。',base],
    [0,47,12.5,47,'后脚上缘','沿外侧低台高度向右画至缺口后界。',notch],
    [12.5,60,12.5,34,'后侧立边','从底面向上画到缺口内棱与斜面相交的高度。',notch],
    [12.5,34,44.5,34,'缺口上沿','将主视图斜肩上虚线的上端高度向右投影，两侧界线间连实线。',notch],
    [44.5,34,44.5,60,'前侧立边','从缺口前界向下接到底边。小半圆缺口的后界与这条可见棱重合，不再叠画虚线。',notch],
    [44.5,47,58,47,'前脚上缘','在外侧低台高度补齐前段，缺口中间留空。',notch]
  ];
  for(const [x,y,u,v,title,action,reason] of rows)draw('final',[x,y],[u,v],title,action,reason);
  const cradle='后壁半圆托槽沿前后方向延伸，槽底在左视图里被外壁遮挡。';
  const recess='由俯视图前端的两级半圆缺口传递深度，槽壁从左侧看被斜肩遮挡。';
  for(const [x,y,u,v,title,why] of [
    [0,12.4,17,12.4,'托槽内底',cradle],
    [9,22.63,9,34,'后壁下段','上方的可见竖棱进入斜肩背后，这一段改用虚线。'],
    [9,34,12.5,34,'后端平台','被后脚挡住的部分只画到缺口后界，与实线相接。'],
    [37.5,34,37.5,44,'前端大圆槽后界',recess],
    [37.5,44,58,44,'阶梯底面',recess],
    // The small recess is directly behind the visible front notch edge.
    [44.5,34,58,34,'前端平台','前脚挡住内侧平台，延续中间的实线至前缘时改为虚线。']
  ])draw('hidden',[x,y],[u,v],title,'按两幅已知视图对正高亮线的起点和终点，沿指示方向画虚线。',why);
  lesson.steps.push({group:'核对成图',title:'检查实虚交接',action:'擦去辅助线，对照左视参考图逐段检查。',reason:'同一条空间棱在不同投影方向的可见性可能不同。',clean:true,finish:true});
  return lesson;
})();
