'use strict';

function createPaperDrawing({ title, board, scale, paperScale = 1, frontX, sideX, floor, planY, checks }) {
  const views = { front: '主视', top: '俯视', side: '左视' };
  const lesson = {
    title, viewBox: '0 0 ' + board.join(' '), checks, steps: [], strokes: [],
    viewLabels: [
      [frontX, 26, '主视图'], [sideX, 26, '左视图'], [sideX, 46, '左后 · 右前', true],
      [frontX, planY - 42, '俯视图'], [frontX, planY - 22, '上后 · 下前', true],
    ],
  };
  const outlines = [];
  const ruler = '铅笔、直尺和三角板';
  function at(view, [u, v]) {
    return [(view === 'side' ? sideX : frontX) + scale * u, view === 'top' ? planY + scale * v : floor - scale * v];
  }

  function addStep(group, title, action, reason, extras = {}) {
    lesson.steps.push({ group, title, action, reason, ...extras });
  }

  function addStroke(group, title, action, reason, shape, extras = {}) {
    lesson.strokes.push(shape);
    addStep(group, title, action, reason, { tool: ruler, stroke: lesson.strokes.length - 1, ...extras });
  }

  function shapeLine(a, b, kind) {
    return { a, b, d: 'M ' + a.join(' ') + ' L ' + b.join(' '), kind };
  }

  function guide(a, b, title, action, reason, label) {
    addStroke('排图与对齐', title, action, reason, shapeLine(a, b, 'guide'), { label });
  }

  function layout(length, depth, height, upperDatum = '总高') {
    guide(at('front', [0,0]), at('side', [depth,0]), '定主、左视底面基线',
      '从主视左端底面位置起笔，沿尺边水平向右，过左视预计的前缘停笔。', '主视和左视同高，底面都是高度 0。', '底面基线');
    guide(at('front', [0,0]), at('top', [0,depth]), '把主视左端向下投',
      '从主视左端的底面起笔，竖直向下，到俯视前缘位置停。', '主、俯视的左端对应。');
    guide(at('front', [length,0]), at('top', [length,depth]), '把主视右端向下投',
      '在底面基线上向右量至总长，过该处竖直向下引到俯视前缘位置。', '主、俯视同长。', '总长 ' + length);
    guide(at('front', [0,height]), at('side', [depth,height]), '把' + upperDatum + '投到左视',
      '从底基线向上量纸上 ' + height * paperScale + ' mm。在主视左侧测点画水平细线，到左视前缘位置停。',
      '主、左视共用这个高度。', upperDatum + ' ' + height);
    guide(at('top', [0,0]), [sideX, planY], '定俯视后缘向右的传递线',
      '从俯视左后角向右画水平细线，到左视预计后缘正下方。', '转向线从后缘的深度零点开始。');
    const knee = [sideX + depth * scale, planY + depth * scale];
    guide([sideX, planY], knee, '用 45° 转向线等深传递',
      '把三角板放在俯视后缘延长线上，从与左视后缘对齐处向右下画细斜线。在前缘所在深度停。',
      '从俯视往右引到 45° 线，再竖直往上，可把前后距离等长传给左视。', '45°');
    guide(at('top', [length,depth]), knee, '俯视前缘向右引到转向线',
      '从俯视右前角向右引细水平线，碰到 45° 线就停。', '总深由俯视向左视传递。', '总深 ' + depth);
    guide(knee, at('side', [depth,height]), '由转向线定左视前缘',
      '在刚才的交点竖直向上，到先画出的上方水平线停。', '第一角画法中，左视的前面在右侧。');
  }

  const fmt = value => String(Number(value.toFixed(2)));
  const paper = value => fmt(Math.abs(value) * paperScale) + ' mm';
  function location(view, [u, v]) {
    const origin = view === 'side' ? '后缘' : '左端';
    const horizontal = u >= 0 ? '距' + origin + ' ' : origin + '外侧 ';
    const vertical = view === 'top' ? (v >= 0 ? '距后缘 ' : '后缘外侧 ') : (v >= 0 ? '高 ' : '底面下方 ');
    return horizontal + paper(u) + '、' + vertical + paper(v) + ' 的点';
  }

  function edge(view, a, b, title, reason, kind = 'pencil', group = views[view] + '底稿') {
    if (a[0] === b[0] && a[1] === b[1]) return;
    const p = at(view, a);
    const q = at(view, b);
    const shape = shapeLine(p, q, kind);
    const direction = (q[0] > p[0] ? '右' : q[0] < p[0] ? '左' : '') +
      (q[1] > p[1] ? '下' : q[1] < p[1] ? '上' : '');
    const action = '在' + views[view] + '的' + location(view, a) + '起笔，沿尺向' + direction +
      (kind === 'hidden' ? '画细虚线，到' : kind === 'center' ? '画细点画线，到' : '画到') + location(view, b) + '停。';
    if (kind === 'pencil') outlines.push({ title, reason, shape, tool: ruler });
    addStroke(group, title, action, reason, shape);
  }

  function chain(view, points, title, reason, kind = 'pencil', group) {
    points.slice(1).forEach((end, i) => edge(view, points[i], end, title + ' · ' + (i + 1), reason, kind, group));
  }

  function arc(view, center, radius, startAngle, endAngle, title, reason, kind = 'pencil', group = views[view] + '底稿') {
    const [cx, cy] = at(view, center);
    const r = radius * scale;
    const point = degree => {
      const radians = degree * Math.PI / 180;
      return [cx + r * Math.cos(radians), cy + r * Math.sin(radians)];
    };
    const start = point(startAngle);
    const end = point(endAngle);
    const span = endAngle - startAngle;
    const sweep = span > 0 ? 1 : 0;
    const arcTo = (size, p) => ' A ' + r + ' ' + r + ' 0 ' + (size > 180 ? 1 : 0) + ' ' + sweep + ' ' + p.join(' ');
    const circle = Math.abs(span) === 360;
    const d = 'M ' + start.join(' ') + (circle ? arcTo(180, point(startAngle + span / 2)) + arcTo(180, start)
      : arcTo(Math.abs(span), end));
    const shape = { a: start, b: circle ? start : end, d, kind };
    const tool = '圆规、铅笔';
    if (kind === 'pencil') outlines.push({ title, reason, shape, focus: [cx, cy], tool });
    addStroke(group, title, '在' + views[view] + '的' + location(view, center) + '扎下圆规针，开到 ' +
      paper(radius) + '，从实心点' + (sweep ? '顺' : '逆') + '时针画' + (circle ? '一圈回到起点。' : '到空心终点。'),
      reason, shape, { tool, focus: [cx, cy], label: 'R' + fmt(radius) });
  }

  function circle(view, center, radius, title, reason, group) {
    arc(view, center, radius, 0, 360, title, reason, 'pencil', group);
  }

  function cleanOutline() {
    addStep('检查与加深', '核对后擦去辅助线', '沿投影关系逐项核对，擦掉普通细定位线。保留细点画中心线和不可见边的细虚线。',
      '同一条真实棱线在相邻视图的位置、虚实都要有依据。', { clean: true });
    for (const { title, shape, reason, tool, focus } of outlines) {
      addStroke('检查与加深', '加深 ' + title, '从高亮的起点描过底稿，' + (shape.a === shape.b ? '回到起点后停。' : '到终点停。'),
        reason, { ...shape, kind: 'final' }, { clean: true, tool, focus });
    }
  }

  function dimension(view, a, b, offset, label, reason, axis) {
    const from = at(view, a);
    const to = at(view, b);
    const horizontal = axis ? axis === 'horizontal' : Math.abs(to[0] - from[0]) >= Math.abs(to[1] - from[1]);
    const p = horizontal ? [from[0], offset] : [offset, from[1]];
    const q = horizontal ? [to[0], offset] : [offset, to[1]];
    const group = '尺寸标注';
    const opts = { clean: true, tool: '细笔、直尺' };
    addStroke(group, label + ' · 第一条尺寸界线', '从第一个被量点按指示引出细实线。', reason, shapeLine(from, p, 'dimension'), opts);
    addStroke(group, label + ' · 第二条尺寸界线', '从第二个被量点引出与上一笔平行的细实线。', reason, shapeLine(to, q, 'dimension'), opts);
    const shape = shapeLine(p, q, 'dimension');
    shape.arrows = 'both';
    shape.text = { point: [(p[0] + q[0]) / 2 + (horizontal ? 0 : 10), (p[1] + q[1]) / 2 - 5], label };
    addStroke(group, '标 ' + label, '连接尺寸界线的端点，加箭头，再写尺寸数字。图纸比例改变线的长度，数字写实际值。', reason,
      shape, opts);
  }

  function callout(view, a, end, label, reason) {
    const p = at(view, a);
    const shape = shapeLine(p, end, 'dimension');
    shape.arrows = 'start';
    shape.text = { point: [end[0], end[1] - 5], label };
    addStroke('尺寸标注', '标 ' + label, '沿高亮的引线从对应特征引出，落下箭头，在另一端写标注。',
      reason, shape, { clean: true, tool: '细笔、直尺' });
  }

  function finish(partial = false) {
    if (partial) return { ...lesson, partial: true };
    addStep('成图自检', '对照原题和成图', '用直尺联系三张视图中相同的边和孔。逐项完成下方自检，再对照原题。',
      '主、俯视同长，主、左视等高，俯、左视等深。', { clean: true, finish: true });
    return lesson;
  }

  return { at, addStep, guide, layout, edge, chain, arc, circle, cleanOutline, dimension, callout, finish };
}


// Keep visible edges over hidden ones. Reuse existing ink for shared extension lines.
function clipPaperLines(lesson){
  const ink=[],steps=[],strokes=[];
  function segment(s){
    if(!/^M[\d., -]+L[\d., -]+$/.test(s.d))return;
    const [x,y]=s.a,dx=s.b[0]-x,dy=s.b[1]-y,L=Math.hypot(dx,dy);
    if(L<.001)return;
    return {x,y,L,c:dx/L,t:dy/L};
  }
  for(const step of lesson.steps){
    if(step.stroke===undefined){steps.push(step);continue}
    const shape=lesson.strokes[step.stroke],seg=segment(shape);
    const put=s=>steps.push({...step,stroke:strokes.push(s)-1});
    if(!seg||['guide','pencil'].includes(shape.kind)){put(shape);continue}
    const {x,y,L,c,t}=seg,at=z=>[x+c*z,y+t*z];
    let spans=[[0,L]];
    if(shape.kind==='hidden'||(shape.kind==='dimension'&&!shape.text)){
      for(const s of ink){
        if(shape.kind==='hidden'&&s.kind==='center')continue;
        const ends=[s.a,s.b];
        if(ends.some(([a,b])=>Math.abs((a-x)*t-(b-y)*c)>.005))continue;
        const [u,v]=ends.map(([a,b])=>(a-x)*c+(b-y)*t).sort((a,b)=>a-b);
        spans=spans.flatMap(([lo,hi])=>u>=hi||v<=lo?[[lo,hi]]:[[lo,u],[v,hi]].filter(([a,b])=>b-a>.01));
      }
    }
    for(const [lo,hi] of spans){
      const a=at(lo),b=at(hi);
      put(lo===0&&hi===L?shape:{...shape,a,b,d:'M'+a+'L'+b});
    }
    ink.push(shape);
  }
  return {...lesson,steps,strokes};
}
