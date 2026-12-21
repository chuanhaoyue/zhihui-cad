'use strict';
const $=id=>document.getElementById(id);
const lessons=[{name:'轮廓、倒角与阶梯孔',scale:'1:2',image:'assets/workbook/redrawn/1-1-2.svg',view:'-26 -80 158 100',steps:[
{title:'先定比例，再安排图幅',action:'轻画一个定位框，给图形与外围尺寸留出空间。这一步只确定范围，暂不描深轮廓。',data:'实际外形：<b>100 × 50</b><br>纸上定位框：<b>50 × 25 mm</b>',reason:'1:2 表示纸上长度为实际尺寸的一半。比例改变图形大小，尺寸数字仍表示实际大小。',principle:'先把实际尺寸与纸上长度分开，后面的定位就不会混乱。',hints:['把比例写成“纸上长度 ÷ 实际长度”。','100 × 1/2 = 50；50 × 1/2 = 25。用细线画定位框。'],q:'实际长度100，按1:2画出后，尺寸数字写多少？',options:['50','100','200'],correct:1,feedback:'尺寸标注始终表达实际大小，因此仍写100。'},
{title:'用尺寸链，找准两条轴线',action:'先从右边定位阶梯孔轴线，再向左定位圆心。通过已有尺寸求位置，不靠目测。',data:'右孔轴线：<b>x = 100 − 26 = 74</b><br>左圆圆心：<b>(74 − 40, 50 − 25) = (34, 25)</b>',reason:'圆心的水平位置由总长、右侧距离与两轴间距共同确定；竖直位置由距顶边25确定。',principle:'尺寸链能推导出未直接标注的位置：100 − 26 − 40 = 34。',hints:['从已知最明确的右边界向左推：先减26，再减40。','纸上左圆心距左边17 mm、距底边12.5 mm；右轴线距右边13 mm。'],q:'左圆圆心距左边的实际距离是多少？',options:['26','34','40'],correct:1,feedback:'100 − 26 − 40 = 34；按1:2绘制时，纸上为17 mm。'},
{title:'连接外轮廓，作出45°斜边',action:'在左下角，沿底边向右取20，沿左边向上取20，连接两点。其余边沿定位框绘制。',data:'实际斜边端点：<b>(0,20)、(20,0)</b><br>纸上两边截距：<b>各10 mm</b>',reason:'45°斜边与水平线、竖直线形成等腰直角三角形，因此水平和竖直截距相同。',principle:'先分析角度带来的几何关系，再求未标注的长度。',hints:['观察切去的三角形：有一个直角和一个45°角。','两条直角边相等。先在纸上各量10 mm，再连接，不需要量斜边长。'],q:'如果水平截距改为24、角度仍为45°，竖直截距为？',options:['12','24','48'],correct:1,feedback:'45°保持不变，两条直角边相等，所以竖直截距也为24。'},
{title:'以中心线交点画圆',action:'用刚才确定的圆心画φ30圆。先核对圆心，再设置圆规半径，避免把直径当半径。',data:'实际圆心：<b>(34,25)</b>，直径：<b>30</b><br>纸上直径：<b>15 mm</b>，圆规半径：<b>7.5 mm</b>',reason:'φ表示直径。圆规使用半径，所以先按比例缩小直径，再除以2。',principle:'比例换算与直径转半径是两个独立步骤：30 × 1/2 ÷ 2 = 7.5。',hints:['先算纸上直径，再把直径折半。','30 ÷ 2 = 15 mm（纸上直径）；15 ÷ 2 = 7.5 mm（圆规半径）。'],q:'本题圆规应张开多少？',options:['7.5 mm','15 mm','30 mm'],correct:0,feedback:'圆规用半径，按1:2绘制φ30圆，张开7.5 mm。'},
{title:'用虚线表达阶梯孔',action:'围绕右侧中心线对称定位：上部宽30、深10，下部宽15。用虚线表示当前视图中被遮挡的孔轮廓。',data:'上部两侧：<b>x = 59、89</b>；台阶：<b>y = 40</b><br>下部两侧：<b>x = 66.5、81.5</b>',reason:'两个孔段共用轴线。上部每侧离轴线15，下部每侧离轴线7.5；轴线本身用细点画线。',principle:'虚线表达不可见轮廓，细点画线表达中心位置，两者含义不同。',hints:['先把直径除以2，得到每一侧距轴线的距离。','纸上：上部每侧7.5 mm，下部每侧3.75 mm，台阶距顶边5 mm。'],q:'表示孔轴线应该用哪种线？',options:['粗实线','虚线','细点画线'],correct:2,feedback:'孔轴线用细点画线；被遮挡的孔边界用虚线。'},
{title:'核对关系，再整理标注',action:'核对轮廓、圆心与阶梯孔位置，擦去不需要的辅助线，再整理粗实线、虚线和中心线，补齐尺寸。',data:'检查：<b>34 + 40 + 26 = 100</b><br>纸上长度减半；标注仍为<b>100、50、φ30、φ15…</b>',reason:'用尺寸链、对称关系和比例交叉检查，比只看“像不像”更可靠。数字正确与线型正确同样重要。',principle:'完成原题后，试着改变一个条件。能重新推导，才说明掌握了方法。',hints:['从“尺寸、位置、线型、比例”四个方面各核对一遍。','圆心距上、下边均为25；右孔两侧应关于x=74对称。'],q:'纸上总长为50，题目实际总长100，应标注？',options:['50','100','1:2'],correct:1,feedback:'总长处写100，比例1:2应在比例说明处表达。'}]},
{name:'圆弧连接与相切作图',scale:'2:1',image:'assets/workbook/redrawn/1-1-1.svg',view:'-23 -60 91 85',steps:[
{title:'确定底边与圆心基准',action:'以左侧竖边和底边的交点为原点。圆心在左侧竖边右方3、底边上方30；右端距左侧竖边50。',data:'实际主圆圆心：<b>O = (3,30)</b><br>纸上圆心：<b>(6,60) mm</b>；底边长：<b>100 mm</b>',reason:'先建立统一基准，才能把后续圆、直线和连接圆弧放在同一套位置关系中。',principle:'本题按2:1放大绘制。纸上长度乘2，标注数字保持实际值。',hints:['图中的3是左侧竖边到圆心竖直轴线的水平距离。','在纸上先画底边，再在其上方60 mm、左边基准右方6 mm处定位圆心。'],q:'实际半径10按2:1绘制，圆规半径为？',options:['5 mm','10 mm','20 mm'],correct:2,feedback:'2:1表示放大两倍，半径10画成20 mm。'},
{title:'画出两条同心圆',action:'以同一个圆心画φ13和φ26圆，保留水平、竖直中心线。先画细线，核对后再描深。',data:'实际半径：<b>6.5、13</b><br>纸上圆规半径：<b>13、26 mm</b>',reason:'同心关系由共用圆心保证。φ26外圆还是后续斜线和R10连接圆弧的定位依据。',principle:'外圆不是装饰，它为相切构造提供已知圆心与半径。',hints:['φ是直径，先除以2，再乘绘图比例2。','两次作圆都不要移动圆规针尖位置。'],q:'φ26圆的实际半径为？',options:['13','26','52'],correct:0,feedback:'实际半径为13；纸上半径为26 mm。'},
{title:'确定60°斜切线',action:'斜线向右下倾斜，与向右的水平线成60°。从圆心向右上30°方向作半径，在其端点作垂线。',data:'实际切点约：<b>T = (14.258,36.500)</b><br>关系：<b>半径 OT ⟂ 切线</b>',reason:'只有方向不能确定直线位置；再使用与外圆相切的条件，才能确定题目所需的右侧切线。',principle:'相切最基本的依据：圆心到切线的垂线段，长度等于半径。',hints:['切线与水平夹角60°，其法线就与水平夹角30°。','在外圆右上方取30°半径的端点，作其垂线，向右下延长。'],q:'过切点的半径与切线夹角为？',options:['30°','60°','90°'],correct:2,feedback:'半径与切线在切点处垂直，这是相切定位的核心。'},
{title:'用轨迹交点确定R10圆心',action:'左侧R10圆弧同时与竖边、φ26外圆相切。在竖边左方作距离10的平行线，再以O为圆心作半径23的辅助圆，取较低交点。',data:'辅助圆半径：<b>13 + 10 = 23</b><br>连接圆心约：<b>C₁ = (−10,11.026)</b>',reason:'与直线相切，圆心距直线为10；与外圆外切，两圆心距为13+10。两个条件的交点确定圆心。',principle:'把“找圆心”变成“找两条轨迹的交点”，是圆弧连接的通用方法。',hints:['先分别考虑：只与竖边相切时，圆心可以在哪？只与外圆外切时呢？','圆心位于x=−10和以O为圆心、R23的圆上。取下方交点，连接两圆心确定切点。'],q:'本题外切辅助圆的实际半径应为？',options:['13 − 10 = 3','13 + 10 = 23','10'],correct:1,feedback:'两圆外切时圆心距为半径之和，因此取23。'},
{title:'完成右侧R13连接',action:'右侧水平边在底边上方7。向上偏移13得到圆心轨迹，再将斜切线向右上侧平移13，交点即连接圆心。',data:'圆心高度：<b>7 + 13 = 20</b><br>连接圆心约：<b>C₂ = (38.796,20)</b>',reason:'同时与两条直线相切的圆，其圆心距两条直线都等于半径。距离指垂直距离。',principle:'两线相切圆弧：偏移两条直线 → 求交点 → 作垂线找切点。',hints:['先处理水平线：圆心一定在y=20上。','再作与斜线垂直距离13的平行线，取右上侧，与y=20求交。'],q:'圆心到斜切线的哪个距离应等于13？',options:['水平距离','竖直距离','垂直距离'],correct:2,feedback:'点到直线的距离是垂直距离，不能用水平或竖直距离代替。'},
{title:'保留切点间的弧，完成检查',action:'R10、R13均只保留题目需要的切点间圆弧。整理竖边、底边、右侧水平边与斜线，核对连接处是否光滑。',data:'纸上连接半径：<b>R10 → 20 mm；R13 → 26 mm</b><br>标注仍写：<b>R10、R13</b>',reason:'光滑连接由相切保证。切点处半径应与相邻直线垂直；两圆相切点应位于两圆心连线上。',principle:'验证连接关系比凭目测“看起来顺滑”更可靠。',hints:['不要把辅助圆整圈描深，只保留所需连接弧。','逐个检查：圆心到切线是否垂直、两圆切点是否在圆心连线上。'],q:'两圆相切的切点位于哪里？',options:['两圆心连线上','任意一条水平线上','两圆心中点'],correct:0,feedback:'两圆切点与两圆心共线；切点通常不在两圆心的中点。'}]}];
let saved={};try{saved=JSON.parse(localStorage.getItem('draftwise-v1')||'{}')||{}}catch{}let current=Number(saved.current)||0;if(!lessons[current])current=0;let step=0,overview=false,zoom=1,hintLevel=0,uploadUrl;
function persist(){saved.current=current;saved.steps={...saved.steps,[current]:step};saved.visited=saved.visited||{};saved.visited[current]=Array.from(new Set([...(saved.visited[current]||[]),step]));saved.date=new Date().toLocaleDateString('zh-CN');try{localStorage.setItem('draftwise-v1',JSON.stringify(saved))}catch{toast('当前浏览器无法保存记录')}}
function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3000)}
function line(x1,y1,x2,y2,extra=''){return `<line x1="${x1}" y1="${-y1}" x2="${x2}" y2="${-y2}" ${extra}/>`}function circle(x,y,r){return `<circle cx="${x}" cy="${-y}" r="${r}"/>`}function path(d){return `<path d="${d}"/>`}
function group(n,body,kind='outline'){const active=!overview&&step===n;const color=active?'#3469e8':kind==='helper'?'#a0b5d5':'#35465f';return `<g class="geo" stroke="${color}" stroke-width="${kind==='helper'?.7:1.5}" ${kind==='helper'?'stroke-dasharray="5 2 1 2"':''} opacity="${overview||step>=n?1:.0}">${body}</g>`}
function dim(x1,y1,x2,y2,t,tx,ty){return `<g class="dim">${line(x1,y1,x2,y2)}${line(x1-1,y1-1,x1+1,y1+1)}${line(x2-1,y2-1,x2+1,y2+1)}</g><text class="dim-text" x="${tx}" y="${-ty}" text-anchor="middle">${t}</text>`}
function drawingMarkup(index,all=false){let result='';const helper=$('helpers').checked; if(index===0){if(!overview&&(step===0||helper&&step<5))result+=group(0,path('M0 0H100V-50H0Z'),'helper');result+=group(1,line(34,-5,34,56)+line(15,25,53,25)+line(74,-5,74,56),'helper');result+=group(2,path('M0 -20L20 0H100V-50H0Z'));result+=group(3,circle(34,25,15));result+=group(4,`<g stroke-dasharray="5 3">${line(59,50,59,40)}${line(89,50,89,40)}${line(59,40,89,40)}${line(66.5,40,66.5,0)}${line(81.5,40,81.5,0)}</g>`);if(step===5||overview||all)result+=dim(0,64,100,64,'100',50,66)+dim(113,0,113,50,'50',118,25)+dim(34,-10,74,-10,'40',54,-15)+dim(74,-10,100,-10,'26',87,-15)+`<text class="dim-text" x="38" y="-28">φ30</text><text class="dim-text" x="76" y="-26">φ15</text><text class="dim-text" x="75" y="-54">φ30</text>`;}
else{const c1y=30-Math.sqrt(360);const cx=(13+Math.sqrt(3)/2*3+15+13-10)/(Math.sqrt(3)/2);const tx=cx-13*Math.sqrt(3)/2; if(helper)result+=group(0,line(-14,30,23,30)+line(3,-4,3,49)+line(0,0,50,0),'helper');result+=group(1,circle(3,30,13)+circle(3,30,6.5));if(step>=2||overview)result+=group(2,line(3+13*Math.sqrt(3)/2,36.5,tx,13.5));result+=group(0,line(0,0,50,0));if(helper&&step===3&&!overview)result+=group(3,circle(3,30,23)+line(-10,-2,-10,35)+line(-10,c1y,3,30),'helper');result+=group(3,line(0,0,0,c1y)+path(`M0 ${-c1y} A10 10 0 0 0 ${-10+130/23} ${-(c1y+10*Math.sqrt(360)/23)}`));if(helper&&step===4&&!overview)result+=group(4,line(0,20,55,20)+line(cx,20,tx,13.5)+circle(cx,20,13),'helper');result+=group(4,path(`M${tx} -13.5 A13 13 0 0 0 ${cx} -7`)+line(cx,7,50,7)+line(50,0,50,7));if(step===5||overview||all)result+=dim(0,-8,50,-8,'50',25,-13)+dim(-16,0,-16,30,'30',-20,15)+`<text class="dim-text" x="7" y="-32">φ13</text><text class="dim-text" x="15" y="-43">φ26</text><text class="dim-text" x="-14" y="-16">R10</text><text class="dim-text" x="29" y="-4">R13</text><text class="dim-text" x="26" y="-27">60°</text>`;}
return `<g transform="translate(${current===0?50:20},${current===0?-25:-20}) scale(${zoom}) translate(${current===0?-50:-20},${current===0?25:20})">${result}</g>`}

function selectSavedStep(lessonIndex) {
  const value = Math.trunc(Number(saved.steps?.[lessonIndex])) || 0;
  return Math.max(0, Math.min(lessons[lessonIndex].steps.length - 1, value));
}

function updateDrawing() {
  $('drawing').setAttribute('viewBox', lessons[current].view);
  $('drawing').setAttribute('aria-label', lessons[current].name + (overview ? '成图' : '本步图样'));
  $('drawing').innerHTML = drawingMarkup(current);
  $('drawing-label').textContent = overview ? '成图对照'
    : step === lessons[current].steps.length - 1 ? '成图标注与核对' : '蓝色是本步新增';
  $('overview-mode').textContent = overview ? '返回本步' : '查看成图';
  $('overview-mode').setAttribute('aria-pressed', String(overview));
  $('zoom-reset').textContent = Math.round(zoom * 100) + '%';
}

function updateHint() {
  const hints = lessons[current].steps[step].hints;
  $('hint-content').replaceChildren();
  for (const hint of hints.slice(0, hintLevel + 1)) {
    const item = document.createElement('li');
    item.textContent = hint;
    $('hint-content').append(item);
  }
  $('hint-button').hidden = hintLevel + 1 >= hints.length;
}

function answer(optionIndex, button) {
  const currentStep = lessons[current].steps[step];
  const correct = optionIndex === currentStep.correct;
  $('answers').querySelectorAll('.answer').forEach(choice => {
    choice.classList.remove('correct', 'wrong');
    choice.setAttribute('aria-pressed', String(choice === button));
  });
  button.classList.add(correct ? 'correct' : 'wrong');
  $('answer-feedback').textContent = correct ? currentStep.feedback : '再想一想。' + currentStep.hints[0];
  if (correct) {
    saved.answers ??= {};
    saved.answers[current + '-' + step] = true;
    persist();
  }
}

function render() {
  const lesson = lessons[current];
  const currentStep = lesson.steps[step];
  $('lesson-select').value = current;
  $('scale-label').textContent = '比例 ' + lesson.scale;
  $('step-fraction').textContent = '第 ' + (step + 1) + ' / ' + lesson.steps.length + ' 步';
  const jump = $('step-select');
  jump.replaceChildren(new Option('跳到步骤', ''));
  lesson.steps.forEach((entry, i) => {
    jump.add(new Option((i + 1) + '. ' + entry.title, String(i)));
  });

  $('step-title').textContent = currentStep.title;
  $('hands-on-text').textContent = practiceActions[current][step];
  $('instruction').textContent = currentStep.action;
  $('step-data').innerHTML = currentStep.data;
  $('reason-text').textContent = currentStep.reason;
  $('principle-text').textContent = currentStep.principle;
  for (const id of ['explain', 'hint', 'checkpoint']) $(id).open = false;
  hintLevel = 0;
  updateHint();

  $('question').textContent = currentStep.q;
  $('answer-feedback').textContent = '';
  $('answers').replaceChildren();
  currentStep.options.forEach((choice, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = choice;
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => answer(i, button);
    $('answers').append(button);
  });

  $('mark-complete').checked = !!saved.completed?.[current + '-' + step];
  $('prev-step').disabled = step === 0;
  $('next-step').textContent = step === lesson.steps.length - 1 ? '做变式题' : '下一步';
  updateDrawing();
  persist();
}

function go(nextStep) {
  step = nextStep;
  overview = false;
  render();
}

function selectLesson(index) {
  current = index;
  step = selectSavedStep(index);
  overview = false;
  zoom = 1;
  render();
  const url = new URL(location.href);
  if (url.searchParams.has('lesson')) {
    url.searchParams.set('lesson', String(index));
    history.replaceState(null, '', url);
  }
}

function modal(content) {
  $('more').open = false;
  $('modal-content').innerHTML = content;
  if (!$('modal').open) $('modal').showModal();
}

function challenge() {
  const first = current === 0;
  const question = first
    ? '总长改为 120 mm，右孔轴线距右边仍为 26 mm，两轴间距仍为 40 mm。左圆圆心距左边多少毫米？'
    : '主圆半径改为 16 mm，连接圆弧半径仍为 10 mm，两圆仍为外切。用来确定连接圆心的辅助圆半径是多少？';
  modal('<h2 id="dialog-title">变式练习</h2><p>' + question + '</p>' +
    '<label for="challenge-input">答案（mm）</label><div class="option-row"><input id="challenge-input" type="number" inputmode="decimal">' +
    '<button class="primary" id="check-challenge">检查答案</button>' +
    '<button id="challenge-help">看提示</button></div><p id="challenge-feedback" aria-live="polite"></p>');
  $('check-challenge').onclick = () => {
    const value = $('challenge-input').value;
    if (!value) {
      $('challenge-feedback').textContent = '请先填写结果。';
      return;
    }
    const correct = Number(value) === (first ? 54 : 26);
    $('challenge-feedback').textContent = correct
      ? (first ? '正确。120 − 26 − 40 = 54 mm。' : '正确。外切的圆心距等于半径之和，16 + 10 = 26 mm。')
      : (first ? '从右边界出发，依次减去 26 和 40。' : '回想外切时，两圆的圆心距怎样由半径算出。');
    if (correct) {
      saved.challenges = { ...saved.challenges, [current]: true };
      persist();
    }
  };
  $('challenge-help').onclick = () => {
    $('challenge-feedback').textContent = first
      ? '设左圆圆心距左边为 x，沿水平方向有 x + 40 + 26 = 120。'
      : '两圆外切时，圆心距 = 主圆半径 + 连接圆弧半径。';
  };
}

function showRecords() {
  modal('<h2 id="dialog-title">学习记录</h2>' + lessons.map((lesson, i) => {
    const done = lesson.steps.filter((_, j) => saved.completed?.[i + '-' + j]).length;
    const visited = saved.visited?.[i]?.length || 0;
    const correct = lesson.steps.filter((_, j) => saved.answers?.[i + '-' + j]).length;
    return '<section class="record-row"><h3>' + lesson.name + '</h3><p>已画 ' + done + '/' +
      lesson.steps.length + ' 步 · 已看 ' + visited + ' 步 · 自检答对 ' + correct + ' 题</p>' +
      '<button data-resume="' + i + '">继续练习</button></section>';
  }).join('') + '<p class="muted">记录保存在当前浏览器。</p><button id="reset-progress">重置学习记录</button>');
  $('modal-content').querySelectorAll('[data-resume]').forEach(button => {
    button.onclick = () => {
      $('modal').close();
      selectLesson(Number(button.dataset.resume));
    };
  });
  $('reset-progress').onclick = () => {
    modal('<h2 id="dialog-title">重置学习记录？</h2><p>两道基础练习的步骤与答题记录将清除。</p>' +
      '<div class="option-row"><button id="cancel-reset">取消</button><button id="confirm-reset">确认重置</button></div>');
    $('cancel-reset').onclick = showRecords;
    $('confirm-reset').onclick = () => {
      saved = {};
      selectLesson(0);
      showRecords();
    };
  };
}

function exportDrawing() {
  const oldOverview = overview;
  const oldZoom = zoom;
  overview = true;
  zoom = 1;
  const content = drawingMarkup(current, true);
  overview = oldOverview;
  zoom = oldZoom;
  const lesson = lessons[current];
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + lesson.view + '" width="1000" height="640">' +
    '<title>' + lesson.name + '参考图</title><style>.geo{fill:none;stroke-linecap:round;stroke-linejoin:round}' +
    '.dim{fill:none;stroke:#5e706a;stroke-width:.35}.dim-text{fill:#435d55;font:3.5px sans-serif}</style>' +
    content + '</svg>';
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  const download = document.createElement('a');
  download.href = url;
  download.download = '知绘-' + lesson.name + '-参考图.svg';
  download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$('lesson-select').onchange = event => selectLesson(Number(event.target.value));
$('step-select').onchange = event => {
  if (event.target.value !== '') go(Number(event.target.value));
};
$('prev-step').onclick = () => go(step - 1);
$('next-step').onclick = () => {
  if (step < lessons[current].steps.length - 1) go(step + 1);
  else challenge();
};
$('mark-complete').onchange = event => {
  saved.completed ??= {};
  saved.completed[current + '-' + step] = event.target.checked;
  persist();
};
$('hint-button').onclick = () => {
  hintLevel++;
  updateHint();
};
$('helpers').onchange = updateDrawing;
$('overview-mode').onclick = () => {
  overview = !overview;
  updateDrawing();
};
function setZoom(value) {
  zoom = Math.min(1.8, Math.max(.6, value));
  updateDrawing();
}
$('zoom-in').onclick = () => setZoom(zoom + .2);
$('zoom-out').onclick = () => setZoom(zoom - .2);
$('zoom-reset').onclick = () => setZoom(1);
$('export-button').onclick = exportDrawing;
$('show-original').onclick = () => {
  const lesson = lessons[current];
  modal('<h2 id="dialog-title">原题</h2><p>' + lesson.name + ' · 比例 ' + lesson.scale +
    '</p><img src="' + lesson.image + '" alt="教材原题照片">');
};

$('open-tutorial').onclick = () => modal('<h2 id="dialog-title">怎样跟画</h2>' +
  '<ol><li>选一道练习，用「看原题」核对图形与比例。</li>' +
  '<li>看本步标蓝的线，按照纸上的毫米数动手。画完可勾选「记为已画」，再进入下一步。</li>' +
  '<li>卡住时展开提示。看完六步，可做一道变式题。</li></ol>');
$('show-records').onclick = showRecords;
$('close-modal').onclick = () => $('modal').close();
const linkedLesson = new URLSearchParams(location.search).get('lesson');
if (linkedLesson === '0' || linkedLesson === '1') current = Number(linkedLesson);
step = selectSavedStep(current);
render();
