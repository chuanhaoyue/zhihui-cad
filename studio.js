'use strict';
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let memory;try{memory=JSON.parse(localStorage.getItem('dw-studio-1'))||{}}catch{memory={}}
function save(){try{localStorage.setItem('dw-studio-1',JSON.stringify(memory))}catch{}}
function modal(html,wide=false){let d=$('#modal');$('#dialogbody').innerHTML=html;d.classList.toggle('wide',wide);if(!d.open)d.showModal()}
function how() {
  modal('<h2>用纸笔跟着画</h2><ol><li>先选习题册，再按章节、页码或题号找到练习。</li><li>在有动画的题目点「纸质手绘」，看每笔的起点和方向。可选完整播放或分步跟画。转到分步时，图板会停在当前笔。</li><li>完成后对照题图和解析核对线条。上次打开的练习保存在此浏览器。</li></ol><a class="button primary" href="' + sampleHref + '" id="trial">试做 5-2 第 1 题</a>');
  $('#trial').onclick = () => $('#modal').close();
}
$('#how').onclick=how;
// Keep the return position relative to the selected card, including after a resize.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const returnViews = new Map();
let catalogOrigin = '', revision = 0;
function rememberView(link) {
  const hash = location.hash || '#books';
  const card = link?.closest('a[href^="#"]');
  returnViews.set(hash, {
    y: window.scrollY, href: card?.hash, offset: card?.getBoundingClientRect().top,
    chapter: chapterPicker.value, type: typePicker.value,
    filter: worksheetFilter, search: worksheetSearch, page: worksheetPage, gallery: modelGallery
  });
  if (hash.startsWith('#catalog')) catalogOrigin = hash;
}
document.addEventListener('click', event => {
  if (event.target.closest('a[href^="#"],#begin')) rememberView(event.target);
}, true);
function navigate(event) {
  const hash = location.hash || '#books';
  const previous = event ? new URL(event.oldURL).hash || '#books' : '';
  const token = ++revision;
  if (previous.startsWith('#catalog')) catalogOrigin = previous;
  if (previous === '#book-mechanical' && hash.startsWith('#exercise-')) catalogOrigin = '';
  const returning = hash === '#books' || hash === '#book-mechanical' ||
    (hash.startsWith('#catalog') && previous.startsWith('#exercise-')) ||
    (previous === hash + '-cad');
  const saved = returning && returnViews.get(hash);
  route(saved);
  if (hash.startsWith('#exercise-') && catalogOrigin) {
    const back = $('#studio a.back');
    if (back) back.href = catalogOrigin;
  }
  if (!saved) return;
  function restore() {
    if (token !== revision) return;
    const anchor = saved.href && [...document.querySelectorAll('a[href^="#"]')]
      .find(a => a.hash === saved.href && a.getClientRects().length);
    const top = anchor ? window.scrollY + anchor.getBoundingClientRect().top - saved.offset : saved.y;
    window.scrollTo({top,behavior:'instant'});
  }
  restore();
  requestAnimationFrame(restore);
}
function route(saved) {
  const modelDialog = $('#modal[open]');
  if (modelDialog) modelDialog.close();
  activeLessonPlayer?.dispose();
  activeLessonPlayer = null;
  const hash = location.hash;
  const exercise = hash.match(/^#exercise-(\d+(?:-\d+){2,})(-cad)?$/);
  const item = worksheetById.get(exercise?.[1]);
  if (item) {
    if (item.quiz) renderWorksheetQuiz(item);
    else renderWorksheet(item, !!exercise[2] && item.method != null);
    return;
  }
  $('#home').hidden=false;$('#studio').hidden=true;
  const catalog=hash.startsWith('#catalog');
  const hub=hash==='#book-mechanical';
  $('#library').hidden=catalog||hub;
  $('#start').hidden=!hub;
  $('#catalog').hidden=!catalog;
  if(!catalog&&!hub){route.fromStart=true;showBooks();window.scrollTo(0,0);return}
  if(!catalog){route.fromStart=true;updateResume();initExhibit();window.scrollTo(0,0);return}
  const mode={'#catalog-ink':'手绘动画','#catalog-quiz':'在线作答','#catalog-models':'三维模型'}[hash];
  const chapter=hash.match(/^#catalog-chapter-(\d+)$/);
  if(mode||chapter||route.fromStart){
    worksheetSearch=$('#find-worksheet').value=typePicker.value='';
    chapterPicker.value=chapter?.[1]||'';
    worksheetFilter=mode||'';
  }
  route.fromStart=false;
  modelGallery = /^#catalog-models(?:-page-\d+)?$/.test(location.hash);
  if (modelGallery) worksheetFilter = '三维模型';
  else if (worksheetFilter === '三维模型') worksheetFilter = '';
  const pageRoute = Number(location.hash.match(/^#catalog(?:-models)?-page-(\d+)$/)?.[1]);
  worksheetPage = worksheetPages.includes(pageRoute) ? pageRoute : 0;
  if(worksheetPage)chapterPicker.value='';
  $('#worksheet-page').value = String(worksheetPage);
  $('#home').hidden = false;
  $('#studio').hidden = true;
  if (saved) {
    chapterPicker.value=saved.chapter;
    typePicker.value=saved.type;
    worksheetFilter=saved.filter;
    worksheetSearch=$('#find-worksheet').value=saved.search;
    worksheetPage=saved.page;
    $('#worksheet-page').value=String(saved.page);
    modelGallery=saved.gallery;
  }
  renderWorksheetCatalog();
  window.scrollTo(0,0);
}
$('#find-worksheet').oninput = event => {
  worksheetSearch = event.target.value;
  renderWorksheetCatalog();
};
const pageSelect = $('#worksheet-page');
pageSelect.insertAdjacentHTML('beforeend', worksheetPages.map(page =>
  '<option value="' + page + '">第 ' + page + ' 页</option>').join(''));
pageSelect.onchange = event => {
  const page = Number(event.target.value);
  worksheetPage=page;
  chapterPicker.value='';
  showCatalogFilters();
};
$('#begin').onclick=()=>location.hash=sampleHref;
window.addEventListener('hashchange',navigate);navigate();