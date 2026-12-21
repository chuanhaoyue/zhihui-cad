'use strict';

const counterboreLesson = (() => {
  const a = createPaperDrawing({
    title: '5-7 第 2 题组合体三视图与尺寸', board: [818, 692], scale: 1.32, paperScale: .5,
    frontX: 73, sideX: 535, floor: 287, planY: 409,
    checks: [
      '俯视两耳中心距 200。加上两端各 R42，轴向总长推得 284。总深 144，两端耳板在深度方向居中。',
      '三个底部高度层要分清：耳板厚 32，中部底块高 48，全高 126。顶板厚 32，顶板下表面为高 94。',
      '中央 Ø32 孔轴在宽度中面，距前端 45。Ø54 沉孔只深 10，穿过敞口上下两块材料的部分画虚线，空档留白。',
      '两耳孔标 2×Ø42 通孔。孔径、圆角、定形和定位尺寸优先标在特征清楚的视图中，同一尺寸只注一次。',
    ],
  });
  const front = 'front', top = 'top', side = 'side';
  const details = '孔槽虚实与中心线';
  const leftEar = 42, rightEar = 242, axis = 142;
  const left = axis - 53, right = axis + 53;
  const depth = 144, holeDepth = depth - 45;
  a.addStep('读题', '辨认两耳、C 形缺口和沉孔',
    '摊开 A3 横向图纸，按 1:2 试排。面向有敞口的一侧，令两个耳孔在主视中左右分布。把左视放右边，俯视放下方。',
    '主视的两耳关于中心对称，左视可直接读出 C 形开口。操作中的量取距离已换算为纸上毫米数，依据和标注数字使用实际值。');
  a.layout(284, 144, 126);

  a.chain(front, [[0,0],[284,0],[284,32],[right,32],[right,126],[left,126],[left,32],[0,32],[0,0]],
    '主视总轮廓', '两端耳板高 32，中间部分到高 126。两孔中心距 200，加两端 R42 得总长 284。');
  a.edge(front,[left,0],[left,32],'左耳与中块交线','主视近处的底块前面比耳板前缘更靠前，高度不变处仍存在台阶。');
  a.edge(front,[right,0],[right,32],'右耳与中块交线','右侧和左侧按长度中心对称。');
  a.edge(front,[left,48],[right,48],'底块上边','正对近处的底块前面，底块顶面高 48。');
  a.edge(front,[left,94],[right,94],'顶板下边','顶板厚 32，其底面高度是 126−32=94，开口位于 48 和 94 两线之间。');
  for (const x of [left + 20, right - 20]) a.edge(front,[x,94],[x,126],'主视顶板倒角立边 · 距左 ' + x,
    '顶板前端两个 20×20 倒角，前沿的斜面与中间正面相交。');

  a.chain(top, [[left,0],[right,0],[right,30],[rightEar,30]], '俯视后缘与右耳后侧',
    '中块沿前后深 144，宽 106。耳半径 42、两侧让开 30，耳中心位于深度 72。');
  a.arc(top,[rightEar,72],42,270,450,'右耳外半圆 R42','俯视看见耳端的半圆实形，从后侧切点沿外缘到前侧切点。');
  a.chain(top, [[rightEar,114],[right,114],[right,144],[left,144],[left,114],[leftEar,114]],
    '俯视前缘与两耳前侧','耳宽 84，与前、后边各差 30。中块前端仍是整个矩形的边。');
  a.arc(top,[leftEar,72],42,90,270,'左耳外半圆 R42','与右耳镜像，后、前切点深度相同。');
  a.chain(top,[[leftEar,30],[left,30],[left,0]],'俯视左耳后侧到中块','两耳各接到中块端面。');
  for (const x of [left,right]) a.edge(top,[x,30],[x,114],'俯视耳板台阶 · 距左 ' + x,
    '从上方可见两端较低的耳板与中块边界。');
  a.edge(top,[left,20],[right,20],'俯视后上斜边交线','斜面从后缘向前 20 接到水平顶面。连接处出现可见的横棱。');
  a.edge(top,[left,124],[left+20,144],'俯视顶板左倒角','向前与向内各退 20。底块的直角仍留在外侧。');
  a.edge(top,[right,124],[right-20,144],'俯视顶板右倒角','反向按同样的两个 20 mm 倒角。');
  for (const center of [leftEar,rightEar]) a.circle(top,[center,72],21,'俯视耳板 Ø42 孔 · 距左 ' + center,'在圆弧中心用圆规画实圆，通孔和 R42 外弧同心。');
  a.circle(top,[axis,holeDepth],27,'俯视 Ø54 沉孔口','孔中心在中面上，距前缘 45。沉孔的孔口直径 54。','俯视沉孔与通孔');
  a.circle(top,[axis,holeDepth],16,'俯视 Ø32 通孔口','大孔底部还能看到直径 32 的同心小孔。','俯视沉孔与通孔');

  a.chain(side,[[0,0],[144,0],[144,48],[45,48],[45,94],[144,94],[144,126],[20,126],[0,94],[0,0]],
    '左视 C 形外轮廓','以俯视传来的深度确定 0、20、45 和 144。高 48 的底台、高 94 的顶板底组成开口；后部斜边跨深 20、升 32。');
  a.chain(side,[[30,0],[30,32],[114,32],[114,0]],'左视近侧耳板轮廓','两个耳板沿长度方向投影重合，近侧耳板盖住底块相应区域。');
  a.edge(side,[124,94],[124,126],'左视顶板前角折边','俯视中距前缘 20 的倒角开始位置，沿等深关系传入左视。');

  for (const center of [leftEar, rightEar]) for (const x of [center - 21, center + 21]) {
    a.edge(front,[x,32],[x,0],'主视耳板通孔边 · 距左 ' + x,'耳孔轴竖直。主视沿孔的侧面看，孔壁被耳板前侧材料遮住。','hidden',details);
  }
  a.edge(top,[left,45],[right,45],'俯视开口后壁','后壁距后缘 45，被上方顶板挡住。','hidden',details);

  function steppedBore(view, center) {
    for (const x of [center-16,center+16]) {
      a.edge(view,[x,0],[x,48],'底台 Ø32 孔壁 · ' + x,'孔一直穿到机件底面。孔在这个投影中被实体遮住。','hidden',details);
      a.edge(view,[x,94],[x,116],'顶板 Ø32 孔壁 · ' + x,'小孔从沉孔的孔底通到顶板下表面。C 形开口处没有材料，虚线不能穿过。','hidden',details);
    }
    for (const sign of [-1,1]) {
      a.edge(view,[center+sign*27,126],[center+sign*27,116],'Ø54 沉孔侧壁 · ' + sign,'大孔只从顶面下钻 10，止于高 116。','hidden',details);
      a.edge(view,[center+sign*27,116],[center+sign*16,116],'沉孔台肩 · ' + sign,'沉孔底面和小孔相接，台肩只在两个直径之间。','hidden',details);
    }
    a.edge(view,[center,-4],[center,130],'中央孔细点画轴线','两个不同直径的孔共轴。','center',details);
  }
  steppedBore(front,axis);
  steppedBore(side,holeDepth);
  for (const d of [51,93]) a.edge(side,[d,32],[d,0],'左视耳板孔壁 · 深度 ' + d,
    '两耳的 Ø42 孔在左视重合，位置等于俯视的中心深度 72 加减 21。','hidden',details);
  a.edge(side,[72,-4],[72,35],'左视耳板孔轴','近耳与远耳同轴深度，轴线投影重合。','center',details);
  for (const center of [leftEar,rightEar]) {
    a.edge(front,[center,-4],[center,36],'主视耳孔轴 · ' + center,'与俯视耳孔中心同一长度位置。','center',details);
    a.edge(top,[center,46],[center,98],'俯视耳孔纵轴 · ' + center,'细点画线通过俯视孔心。','center',details);
  }
  a.edge(top,[14,72],[270,72],'俯视两耳共同中心线','两个耳孔中心位于同一深度 72。','center',details);
  a.edge(top,[axis,61],[axis,133],'俯视中央孔纵轴','与主视中央孔轴上下对齐。','center',details);
  a.edge(top,[axis-33,holeDepth],[axis+33,holeDepth],'俯视中央孔横轴','定位沉孔距前缘 45。','center',details);
  a.cleanOutline();

  a.dimension(front,[left,126],[right,126],87,'106','把中块的宽度注在主视上方。');
  a.dimension(front,[0,0],[0,32],43,'32','耳板厚度为 32，在左侧耳板端部量。');
  a.dimension(front,[284,0],[right,126],468,'126','用主视图标总高，从底面量到最高台面。');
  a.dimension(side,[144,0],[144,48],752,'48','底块高 48，从同一底面起算。');
  a.dimension(side,[144,94],[144,126],752,'32','顶板厚 32，位置与底块高度分开。');
  a.dimension(side,[0,94],[20,126],509,'32','左后斜面两端的高差。两条界线取斜面低、高端的高度。');
  a.dimension(side,[0,94],[20,126],101,'20','左后倒角沿深度方向的长度。','horizontal');
  a.dimension(side,[0,48],[45,48],232,'45','朝向开口的后壁距后端 45。');
  a.dimension(top,[leftEar,72],[rightEar,72],633,'200','以两圆孔的中心作为界线起点，标中心距。');
  a.dimension(top,[right,0],[right,144],491,'144','在俯视右侧标机件总深。');
  a.dimension(top,[right,114],[right,144],473,'30','耳板前侧到中块前侧相差 30，位置在俯视判断。');
  a.dimension(top,[axis,holeDepth],[axis,144],257,'45','尺寸方向沿深度，从前缘到中央孔轴。');
  a.callout(top,[leftEar-30,72+29],[38,567],'R42','用一条半径引线标耳板圆头，两侧外弧相同。');
  a.callout(top,[leftEar,51],[120,446],'2×Ø42 通孔','两个安装孔相同，任选一孔集中标注两处。');
  a.callout(top,[axis,holeDepth-27],[347,459],'Ø54 深10','引线指向大圆，写明沉孔只深 10。');
  a.callout(top,[axis-16,holeDepth],[154,589],'Ø32 通孔','小孔穿至底面，注意顶板与底块之间有开口。');
  a.callout(top,[right-10,134],[381,605],'两处 20×20','两处前倒角在俯视图上分别沿长度和深度退 20。');
  return clipPaperLines(a.finish());
})();

