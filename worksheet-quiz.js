'use strict';

function normalizeWorksheetAnswer(value, caseSensitive = false) {
  let answer = String(value).normalize('NFKC')
    .replace(/[\s、,，。；;：:]/g, '').replace(/度$/, '°').replace(/毫米$|mm$/i, '');
  if (!caseSensitive) answer = answer.toLowerCase();
  if (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(answer)) return String(Number(answer));
  const fraction = answer.match(/^([+-]?\d+)\/(\d+)$/);
  if (fraction && Number(fraction[2])) return String(Number(fraction[1]) / Number(fraction[2]));
  return answer;
}

function renderWorksheetQuiz(item) {
  const quiz = item.quiz;
  const record = memory['exercise:' + item.id] ??= { note: '', done: false };
  const peers = worksheets.filter(other => other.quiz && other.chapter === item.chapter && other.page === item.page);
  const position = peers.indexOf(item);
  const next = peers[position + 1];
  const previous = peers[position - 1];
  const optionLabels = quiz.options?.map((option, index) => item.type === '单项选择题' && !/^[A-D]$/.test(option)
    ? String.fromCharCode(65 + index) + '．' + option : option);
  const choices = quiz.blanks ? quiz.blanks.map((_, index) =>
    '<label class="quiz-field">' + esc(quiz.fieldLabels?.[index] ?? ('第 ' + (index + 1) + ' 空')) +
    '<input type="text" autocomplete="off" name="blank-' + index +
    '" value="' + esc(record.answers?.[index] ?? '') + '"><span class="quiz-field-feedback"></span></label>')
    : optionLabels.map((option, index) =>
      '<label class="quiz-option"><input type="radio" name="option" value="' + index + '"' +
      (record.answers?.[0] === String(index) ? ' checked' : '') + '>' + esc(option) + '</label>');
  $('#home').hidden = true;
  $('#studio').hidden = false;
  $('#studio').innerHTML = '<a class="back" href="' + catalogHash() +
    '">返回作业题库</a><div class="worktop"><div>' +
    '<p class="muted">教材第 ' + item.page + ' 页</p><h2>' + esc(worksheetName(item)) + '</h2>' +
    (item.sourceRole ? '<p class="muted">' + esc(item.subject) + '</p>' : '') + '</div></div>' +
    '<section class="panel worksheet-quiz"><h3>' + esc(item.prompt) + '</h3>' +
    (item.image ? '<img class="sheet" alt="题图" id="worksheet-image" src="' + esc(item.image) + '">' +
      '<button type="button" id="enlarge-source">放大题图</button>' : '') +
    '<form id="worksheet-quiz"><fieldset><legend>' + (quiz.blanks ? '依题干顺序填写' : '选择一个答案') +
    '</legend>' + choices.join('') + '</fieldset><div class="actions">' +
    '<button class="primary" type="submit">核对答案</button>' +
    '<button type="button" id="reveal-quiz">查看解析</button></div></form>' +
    '<p id="quiz-feedback" role="status" hidden></p><section id="quiz-explanation" hidden><h4>参考答案与解析</h4>' +
    '<p><strong>' + esc(quiz.blanks ? quiz.blanks.map(blank => blank[0]).join(' / ') : optionLabels[quiz.correct]) +
    '</strong></p><p>' + esc(quiz.explanation) + '</p>' +
    (quiz.credit ? '<p class="muted">' + esc(quiz.credit) + '</p>' : '') +
    (item.model ? '<button type="button" id="observe-model">观察三维模型</button>' : '') + '</section>' +
    '<label for="quiz-note">笔记 <small>保存在此浏览器</small></label><textarea id="quiz-note"></textarea></section>' +
    '<nav class="quiz-navigation" aria-label="同节小题">' +
    (previous ? '<a class="button" href="' + worksheetHref(previous) + '">上一题</a>' : '') +
    (next ? '<a class="button" href="' + worksheetHref(next) + '">下一题</a>' : '') + '</nav>';

  const form = $('#worksheet-quiz');
  if (item.image) $('#enlarge-source').onclick = () => modal('<h3>' + esc(item.subject) +
    '</h3><div class="zoomed-photo"><img alt="本题原图" src="' + esc(item.image) + '"></div>', true);
  if (item.model) $('#observe-model').onclick = () => openModelViewer(item);
  const fields = [...form.querySelectorAll('.quiz-field-feedback')];
  const feedback = $('#quiz-feedback');
  const explanation = $('#quiz-explanation');
  form.addEventListener('input', () => {
    const data = new FormData(form);
    record.answers = quiz.blanks ? quiz.blanks.map((_, index) => data.get('blank-' + index)) : [data.get('option')];
    fields.forEach(field => field.textContent = '');
    feedback.hidden = true;
    explanation.hidden = true;
    save();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const answers = quiz.blanks ? quiz.blanks.map((_, index) => data.get('blank-' + index)) : [data.get('option')];
    const results = quiz.blanks ? quiz.blanks.map((accepted, index) =>
      accepted.some(value => normalizeWorksheetAnswer(value, quiz.caseSensitive) ===
        normalizeWorksheetAnswer(answers[index], quiz.caseSensitive)))
      : [answers[0] === String(quiz.correct)];
    fields.forEach((field, index) => {
      field.textContent = results[index] ? '正确' : answers[index]?.trim() ? '再想一想' : '未填写';
      field.dataset.correct = results[index];
    });
    const count = results.filter(Boolean).length;
    const attempted = answers.some(answer => answer?.trim());
    feedback.textContent = quiz.blanks ? '答对 ' + count + ' / ' + results.length + ' 空'
      : !attempted ? '请先选择一个答案。' : count ? '回答正确。' : '再试试，或查看解析。';
    feedback.hidden = false;
    record.answers = answers;
    record.done ||= results.every(Boolean);
    save();
  });
  $('#reveal-quiz').onclick = () => { explanation.hidden = !explanation.hidden; };
  $('#quiz-note').value = record.note ?? '';
  $('#quiz-note').oninput = event => { record.note = event.target.value; save(); };
  memory.last = { id: item.id, mode: 'paper' };
  save();
  window.scrollTo(0, 0);
}
