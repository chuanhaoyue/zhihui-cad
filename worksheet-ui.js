'use strict';

const worksheetById = new Map(worksheets.map(worksheet => [worksheet.id, worksheet]));
const paperLessons = { ...paperExamples, '5-2-1': sampleLesson, '5-2-2': saddleLesson, '5-7-1': housingLesson, '5-7-2': counterboreLesson };
const hasAnimation = item => !item.measurement && !item.quiz && !!(paperLessons[item.id] || item.answer?.image?.endsWith('.svg'));
const legacyModelIds = new Set([
  '5-2-1', '5-2-2', '5-7-1', '5-7-2',
  '5-3-1', '5-3-2', '5-3-3', '5-3-4', '5-3-5', '5-3-6',
  '4-3-1', '4-3-2', '4-3-3', '4-3-4',
]);
const hasWorksheetModel = item => !!item.model || legacyModelIds.has(item.id);
const sampleHref = '#exercise-' + sampleId;
const types = [...new Set(worksheets.map(item => item.type))];
let modelGallery = false;
let worksheetFilter = '';
let worksheetSearch = '';
let worksheetPage = 0;
const worksheetPages = [...new Set(worksheets.map(item => item.page))];
let activeLessonPlayer = null;

function worksheetName(item) {
  const number = item.printedNumber ?? (item.quiz ? item.type + '第 ' + item.number + ' 题'
    : item.page === 1 ? '第 1 题（' + item.number + '）' : '第 ' + item.number + ' 题');
  return item.chapter + ' ' + number + '｜' + item.task;
}

function worksheetHref(item, cad = false) {
  return '#exercise-' + item.id + (cad ? '-cad' : '');
}

function worksheetStatus(item) {
  if (item.measurement) return '自主测量';
  if (item.sourceRole === 'resource') return '配套图纸';
  if (item.quiz) return '可作答 · 有解析';
  if (hasAnimation(item)) return paperLessons[item.id] ? '逐笔动画' : '分步动画';
  if (item.answer) return '有参考答案';

  if (item.sourceRole === 'transcribed') return '解析待校核';
  return item.review ? '有核对要点' : '作图练习';
}

function worksheetCard(item) {
  const ready = hasAnimation(item);
  const model = hasWorksheetModel(item);
  const completed = memory['exercise:' + item.id]?.done;
  return '<a class="card worksheet-card" href="' + worksheetHref(item) + '">' +
    (model ? '<div class="card-photo model-cover"><img src="' + esc(modelCover(item)) + '" alt="' +
      esc(item.subject) + '的三维重建" width="680" height="392" loading="lazy">' +
      (item.id === '5-7-1' && !item.model ? '<span class="model-note">外形预览</span>' :
        ['4-3','5-3'].includes(item.chapter) ? '<span class="model-note">按题图比例重建</span>' : '') + '</div>' : '') +
    '<div class="card-text"><div class="card-meta">' +
    '<span class="tag">第 ' + item.page + ' 页</span><span class="card-status' + (ready ? ' ready' : '') + '">' +
    esc(completed ? '已完成' : worksheetStatus(item)) + (hasWorksheetModel(item) ? ' · 三维' : '') + '</span></div><h3>' + esc(worksheetName(item)) +
    '</h3><p class="muted">' + esc(item.subject) + '</p></div></a>';
}

const chapterPicker=document.querySelector('#worksheet-chapter'), typePicker=document.querySelector('#worksheet-type');
const chapterNames=['制图基础','点、线、面的投影','立体的投影','轴测投影','组合体','机件的表达方法','标准件与常用件','零件图','装配图','AutoCAD 作图','三维建模'];
chapterNames.forEach((name,i)=>chapterPicker.add(new Option('第 '+(i+1)+' 章 · '+name,String(i+1))));
types.forEach(name=>typePicker.add(new Option(name,name)));
function catalogHash(){
  return '#catalog'+(modelGallery?'-models':'')+(worksheetPage?'-page-'+worksheetPage:'');
}
function showCatalogFilters(){
  const hash=catalogHash();
  if(location.hash!==hash)history.replaceState(null,'',hash);
  renderWorksheetCatalog();
}
chapterPicker.onchange=()=>{
  $('#worksheet-page').value='0';worksheetPage=0;
  showCatalogFilters();
};
typePicker.onchange=showCatalogFilters;
document.querySelector('#filters').onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  worksheetFilter=button.dataset.kind||'';
  modelGallery=worksheetFilter==='三维模型';
  if(button.id==='clear-filters'){
    worksheetPage=0;$('#worksheet-page').value='0';
    worksheetSearch=$('#find-worksheet').value=chapterPicker.value=typePicker.value='';
  }
  showCatalogFilters();
};
function renderWorksheetCatalog() {
  for(const button of document.querySelectorAll('#filters [data-kind]')){
    const selected=button.dataset.kind===worksheetFilter;
    button.classList.toggle('active',selected);
    button.setAttribute('aria-pressed',String(selected));
  }
  $('#clear-filters').hidden=!(worksheetFilter||chapterPicker.value||typePicker.value||worksheetSearch||worksheetPage);
  const normalize = s => s.normalize('NFKC').replace(/[—–－]/g, '-').replace(/\s+/g, '').toLowerCase();
  const matches = worksheets.filter(item => {
    if(chapterPicker.value&&item.chapter.split('-')[0]!==chapterPicker.value)return false;
    if(typePicker.value&&item.type!==typePicker.value)return false;
    if(worksheetFilter==='手绘动画'&&!hasAnimation(item))return false;
    if(worksheetFilter==='在线作答'&&!item.quiz)return false;
    if (worksheetPage && item.page !== worksheetPage) return false;
    const haystack = normalize([worksheetName(item), item.id, '第' + item.chapter.split('-')[0] + '章',
      item.type, item.subject, '第' + item.page + '页', ...(item.aliases ?? [])].join(' '));
    return (!modelGallery||hasWorksheetModel(item)) && haystack.includes(normalize(worksheetSearch));
  });
  const resources = matches.filter(item => item.sourceRole === 'resource').length;
  $('#card-count').textContent = (matches.length - resources) + ' 道原题' +
    (resources ? ' · ' + resources + ' 份配套图纸' : '');
  const chapters = new Map();
  for (const item of matches) {
    const chapter = item.chapter.split('-')[0];
    if (!chapters.has(chapter)) chapters.set(chapter, []);
    chapters.get(chapter).push(item);
  }
  $('#cards').innerHTML = Array.from(chapters, ([chapter, items]) =>
    '<section aria-labelledby="worksheet-chapter-' + chapter + '"><h3 class="catalog-subheading" id="worksheet-chapter-' +
    chapter + '">第 ' + chapter + ' 章 · '+esc(chapterNames[chapter-1])+'</h3><div class="card-grid">' + items.map(worksheetCard).join('') + '</div></section>'
  ).join('');
  $('#catalog-empty').hidden = matches.length > 0;
  updateResume();
}
function updateResume(){
  const last = memory.last;
  const item = worksheetById.get(last?.id);
  $('#resume').innerHTML = item ? '<div class="banner">继续上次的练习 · <a href="' +
    worksheetHref(item,last.mode==='cad') + '">' + esc(worksheetName(item)) + '</a></div>' : '';
}

function sourcePanel(item) {
  const related = item.related?.map(id => worksheetById.get(id)).filter(Boolean) ?? [];
  const resource = item.sourceRole === 'resource';
  return '<section class="panel worksheet-source"><div class="tools"><h3>' + (resource ? '配套图纸' : '原题') +
    '</h3><button id="enlarge-source">放大题图</button></div>' +
    '<p class="assignment">' + esc(item.prompt) + '</p>' +
    (item.drawingPage ? '<p class="muted">图纸见教材第 ' + item.drawingPage + ' 页</p>' : '') +
    '<img class="sheet" id="worksheet-image" src="' + item.image +
    '" alt="' + esc(worksheetName(item) + '，' + item.subject) + '">' +
    supportingFigures(item) +
    (item.companion ? '<img class="sheet" src="' + esc(item.companion) + '" alt="本页八个轴测图选项">' : '') +
    (related.length ? '<nav class="actions" aria-label="关联练习">' + related.map(other =>
      '<a href="' + worksheetHref(other) + '">' + esc(other.subject) + '</a>').join('') + '</nav>' : '') +
    '</section>';
}

function supportingFigures(item) {
  return (item.supportingFigures ?? []).map(figure =>
    '<figure class="worksheet-support"><figcaption>第 ' + figure.page + ' 页配套图纸</figcaption>' +
    '<img class="sheet" loading="lazy" src="' + esc(figure.image) + '" alt="第 ' + figure.page + ' 页零件图"></figure>'
  ).join('');
}

function worksheetAnswer(item, lesson) {
  if (item.measurement) return '';
  const answer = item.answer;
  if (answer) {
    const diagram = answer.image
      ? '<img class="sheet" loading="lazy" src="' + esc(answer.image+'?v=30') + '" alt="' + esc(answer.label) + '">' +
        '<button type="button" id="enlarge-answer">放大' + esc(answer.label) + '</button>'
      : '';
    return '<details class="panel worksheet-answer"><summary>查看参考答案与解析</summary><p class="muted">' +
      esc(answer.credit) + '</p>' + diagram + '<ol>' +
      answer.checks.map(check => '<li>' + esc(check) + '</li>').join('') + '</ol></details>';
  }
  if (lesson && !lesson.partial) {
    const shapes = lesson.strokes.filter(shape => ['center', 'hidden', 'final', 'dimension'].includes(shape.kind));
    return '<details class="panel worksheet-answer"><summary>查看参考答案与解析</summary>' +
      '<div class="graph"><svg viewBox="' + esc(lesson.viewBox) + '" role="img" aria-label="教程完成图">' +
      paperViewLabels(lesson) + shapes.map(paperStroke).join('') + '</svg></div><ul>' +
      (lesson.checks ?? []).map(check => '<li>' + esc(check) + '</li>').join('') + '</ul></details>';
  }
  return item.review ? '<details class="panel worksheet-answer"><summary>查看作图核对要点</summary><p>' +
    esc(item.review) + '</p></details>' : '';
}

function worksheetPractice(record, withPlayer, partial) {
  const done = record.done ? '已完成' : partial ? '标记本阶段完成' : '标记练习完成';
  return '<section class="panel practice-panel"><h3>作图记录</h3><div class="actions">' +
    '<button id="compare-photo">' + (withPlayer ? '对照我的草图' : '查看我的草图') + '</button>' +
    '<button id="mark-done" aria-pressed="' + !!record.done + '">' + done + '</button></div>' +
    '<label for="worksheet-note">作图笔记 <small>仅保存在此浏览器</small></label>' +
    '<textarea id="worksheet-note" placeholder="记下需要核对的线条或尺寸"></textarea></section>';
}

function compareWorksheetPhoto(item, record) {
  const lesson = paperLessons[item.id];
  const atFinish = lesson && !lesson.partial && record.player?.index === lesson.steps.length - 1;
  modal('<h3>对照草图</h3><p>选一张纸上作图的照片，检查同一根边在三个视图里的位置。</p>' +
    '<input id="draft" type="file" accept="image/*"><div class="duo"><div><b>' +
    (atFinish ? '教程成图' : '题图') + '</b>' + (atFinish ?
      '<svg viewBox="' + lesson.viewBox + '" role="img" aria-label="三视图成图">' + paperViewLabels(lesson) +
      lesson.strokes.filter(shape => ['center','hidden','final','dimension'].includes(shape.kind)).map(paperStroke).join('') + '</svg>'
      : '<img alt="本题原图" src="' + item.image + '">') +
    '</div><div><b>我的草图</b><p id="draftarea">请先选择草图照片。</p></div></div>', true);
  const dialog = $('#modal');
  let picture;
  $('#draft').onchange = event => {
    const file = event.target.files[0];
    if (!file) return;
    if (picture) URL.revokeObjectURL(picture);
    picture = URL.createObjectURL(file);
    $('#draftarea').innerHTML = '<img alt="我的手绘草图" src="' + picture + '">';
  };
  dialog.addEventListener('close', () => {
    if (picture) URL.revokeObjectURL(picture);
  }, { once: true });
}

function renderWorksheet(item, cad, playNow = false) {
  const key = 'exercise:' + item.id;
  const old = memory['r:' + item.method + ':paper:' + item.number];
  const record = memory[key] ??= { note: old?.note || '', done: !!old?.done };
  const lesson = paperLessons[item.id];
  const ready = !cad && (!!lesson || playNow);
  const resource = item.sourceRole === 'resource';
  const cadHref = item.basic !== undefined ? 'basics.html?lesson=' + item.basic
    : item.method != null ? worksheetHref(item, true) : null;
  const reference = item.basic !== undefined && !ready ? '<div class="panel"><h3>基础作图讲解</h3><p>原有课程包含六个步骤、作图提示和练习。</p>' +
    '<a class="button primary" href="basics.html?lesson=' + item.basic + '">打开基础作图讲解</a></div>'
    : cad ? '<div class="panel cad-panel"><h3>AutoCAD 命令提示</h3>' +
    '<p>按原题的视图任务和标注尺寸作图。这组命令可用于此类题的定位、绘制和检查。</p>' +
    '<ol>' + lessons[item.method].cad.map(command => '<li>' + esc(command) + '</li>').join('') + '</ol></div>'
    : ready ? (lesson?.partial ? '<p class="note">逐笔练习覆盖底板、长圆口和孔组定位。完整结构可对照下方参考图和三维模型。</p>' : '') +
      '<div id="stroke-player" class="panel"></div>'
    : item.measurement ? '<section class="panel measurement-practice"><h3>自主测量</h3><p>请在纸本原图上量取尺寸，按题意取整并标注。屏幕缩放会改变图样大小，请勿直接量屏。可将测量结果记在下方。</p></section>'
    : item.answer || item.review || resource ? ''
    : item.sourceRole === 'transcribed' ? '<section class="panel pending-lesson"><h3>参考解析待校核</h3></section>'
    : '<div class="panel pending-lesson"><h3>逐笔教程待制作</h3><p>' +
      '可先放大原题，按题干在纸上练习。' + '</p></div>';
  const source = ready ? '<aside class="lesson-side"><div id="stroke-instructions-side"></div><details class="paper-source"' +
    (window.matchMedia('(min-width: 841px)').matches ? ' open' : '') + '><summary>查看教材原题</summary>' +
    sourcePanel(item) + '</details></aside>'
    : sourcePanel(item);

  $('#home').hidden = true;
  $('#studio').hidden = false;
  $('#studio').innerHTML = '<a class="back" href="' + catalogHash() +
    '">返回作业题库</a><div class="worktop"><div>' +
    '<p class="muted">教材第 ' + item.page + ' 页 · ' + esc(item.type) + '</p>' +
    '<h2>' + esc(worksheetName(item)) + '</h2>' +
    (item.sourceRole ? '<p class="muted">' + esc(item.subject) + '</p>' : '') +
    '</div><div class="pills work-modes">' +
    (hasAnimation(item) ? '<button type="button" class="primary" id="paper-practice">纸质手绘</button>' : '') +
    (cad ? '<a class="button" href="' + worksheetHref(item) + '">返回原题</a>' : '') +
    (cadHref ? '<a class="button ' + (cad ? 'active' : '') + '" href="' + cadHref + '" ' +
    (cad ? 'aria-current="page"' : '') + '>' + (item.basic !== undefined ? '基础作图讲解' : 'AutoCAD 辅导') + '</a>' : '') + (hasWorksheetModel(item)
      ? '<button type="button" id="observe-model">观察三维模型</button>' : '') +
    '</div></div><div class="worksheet-layout' + (ready ? ' lesson-layout' : '') + '">' +
    source + '<div>' + reference + worksheetAnswer(item, lesson) +
    (resource ? '' : worksheetPractice(record, ready, lesson?.partial)) + '</div></div>';

  $('#enlarge-source').onclick = () => modal('<h3>' + esc(worksheetName(item)) + '</h3><p>' +
    esc(item.prompt) + '</p><div class="zoomed-photo"><img alt="本题原图" src="' + item.image + '">' +
    (item.companion ? '<img alt="本页八个轴测图选项" src="' + esc(item.companion) + '">' : '') +
    supportingFigures(item) + '</div>', true);
  if (resource) {
    window.scrollTo(0, 0);
    return;
  }
  const paperButton = $('#paper-practice');
  function startPaper() {
    $('#stroke-player').scrollIntoView({block:'start'});
    activeLessonPlayer.playAll();
  }
  if (paperButton) paperButton.onclick = () => {
    if (cad) history.replaceState(null,'',worksheetHref(item));
    if (activeLessonPlayer) startPaper();
    else renderWorksheet(item, false, true);
  };
  const answerButton = $('#enlarge-answer');
  if (answerButton) answerButton.onclick = () => modal('<h3>' + esc(item.answer.label) +
    '</h3><div class="zoomed-photo"><img alt="' + esc(item.answer.label) + '" src="' +
    esc(item.answer.image+'?v=30') + '"></div>', true);
  $('#compare-photo').onclick = () => compareWorksheetPhoto(item, record);
  $('#mark-done').onclick = event => {
    record.done = !record.done;
    event.currentTarget.textContent = record.done ? '已完成' : lesson?.partial ? '标记本阶段完成' : '标记练习完成';
    event.currentTarget.setAttribute('aria-pressed', record.done);
    save();
  };
  $('#worksheet-note').value = record.note;
  $('#worksheet-note').oninput = event => {
    record.note = event.target.value;
    save();
  };
  if (ready && lesson) activeLessonPlayer = lessonPlayer(lesson, record, save);
  const modelButton = $('#observe-model');
  if (modelButton) modelButton.onclick = () => {
    activeLessonPlayer?.pause();
    openModelViewer(item);
  };
  memory.last = { id: item.id, mode: cad ? 'cad' : 'paper' };
  save();
  window.scrollTo(0, 0);
  if (playNow && lesson) startPaper();
  if (playNow && !lesson) {
    const mount = $('#stroke-player');
    mount.textContent = '正在准备本题手绘动画…';
    paperButton.disabled = true;
    loadDiagramLesson(item).then(diagram => {
      if (!mount.isConnected) return;
      activeLessonPlayer = lessonPlayer(diagram, record, save);
      paperButton.disabled = false;
      startPaper();
    }).catch(error => {
      if (!mount.isConnected) return;
      console.error('手绘动画载入失败', item.id, error);
      mount.textContent = '题图暂时未能载入，请点「纸质手绘」重试。';
      paperButton.disabled = false;
    });
  }
}

