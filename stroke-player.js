'use strict';

function paperViewLabels(lesson) {
  const labels = lesson.viewLabels ?? [
    [72, 26, '主视图'], [420, 26, '左视图'], [72, 276, '俯视图'], [420, 46, '左侧为后，右侧为前', true],
  ];
  const g=lesson.given;
  const given=g?`<defs><clipPath id="bracket-source"><rect x="34" y="34" width="866" height="1268"/></clipPath></defs><image href="${esc(g.file)}" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" clip-path="url(#bracket-source)"/>`:'';
  return given+'<g class="view-labels">' + labels.map(([x, y, name, small]) =>
    '<text x="' + x + '" y="' + y + '"' + (small ? ' class="direction-note"' : '') + '>' + esc(name) + '</text>'
  ).join('') + '</g>';
}

function paperStrokeAnnotations(shape) {
  let markup = '';
  if (shape.arrows) {
    function arrow(tip, toward) {
      const dx = toward[0] - tip[0];
      const dy = toward[1] - tip[1];
      const distance = Math.hypot(dx, dy);
      if (distance === 0) return '';
      const [vx, vy] = [dx / distance, dy / distance];
      const endX = tip[0] + vx * 5;
      const endY = tip[1] + vy * 5;
      return '<path class="dimension-arrow" d="M ' + tip.join(' ') + ' L ' +
        (endX + vy * 2) + ' ' + (endY - vx * 2) + ' L ' +
        (endX - vy * 2) + ' ' + (endY + vx * 2) + ' Z"/>';
    }
    markup = arrow(shape.a, shape.toward?.[0] ?? shape.b);
    if (shape.arrows === 'both') markup += arrow(shape.b, shape.toward?.[1] ?? shape.a);
  }
  if (shape.text) {
    const { point, label } = shape.text;
    markup += '<text class="dimension-text" x="' + point[0] + '" y="' + point[1] + '">' + esc(label) + '</text>';
  }
  return markup;
}

function paperStroke(shape) {
  return '<path class="drawn-' + shape.kind + '" d="' + shape.d + '"/>' + paperStrokeAnnotations(shape);
}

function lessonPlayer(lesson, record, persist) {
  const steps = lesson.steps;
  const stages = [];
  steps.forEach((step, index) => {
    const previous = stages.at(-1);
    if (previous?.name === step.group) previous.end = index;
    else stages.push({ name: step.group, start: index, end: index });
  });
  const title = lesson.title ?? '5-2 第 1 题三视图作图板';
  const [, , boardWidth, boardHeight] = lesson.viewBox.split(' ').map(Number);
  const last = steps.length - 1;
  const player = document.querySelector('#stroke-player');

  player.innerHTML = [
    (lesson.frame ? '<p class="diagram-note">' + esc(lesson.note) + '</p>' : ''),
    '<div class="player-heading"><h3>纸上跟画</h3><div class="pills" aria-label="观看方式">',
    '<button data-playmode="step" aria-pressed="true" class="active">分步跟画</button>',
    '<button data-playmode="all" aria-pressed="false">完整播放</button></div></div>',
    '<div class="player-stage"><label for="go-stage">作图阶段</label><select id="go-stage">',
    ...stages.map((stage, i) => '<option value="' + i + '">' + esc(stage.name) + '</option>'),
    '</select><button id="play-stage" aria-pressed="false">播放本段</button></div>',
    '<div class="progress-row"><span id="stroke-count"></span><progress id="stroke-progress" max="100" value="0" aria-label="本步进度"></progress></div>',
    '<div class="player-controls">'+(lesson.frame?'<button id="paper-initial">回到起点</button>':'')+'<button id="step-back">上一步</button>',
    '<button id="play-stroke" class="primary">播放本笔</button><button id="step-forward">下一步</button><label>速度 <select id="play-speed"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="2">2×</option><option value="4">4×</option></select></label></div>',
    '<div id="stroke-instructions-inline"></div><div class="player-body"><div class="board-tools"><span class="muted">放大后可拖动查看图板</span>',
    '<button id="zoom-smaller" aria-label="缩小图板">−</button><button id="zoom-reset" aria-label="恢复适合窗口">100%</button><button id="zoom-larger" aria-label="放大图板">＋</button></div>',
    '<div id="stroke-board" class="graph stroke-board" tabindex="0" aria-label="手绘作图板，放大时可滚动">',
    '<svg role="img" aria-label="' + esc(title) + '" id="stroke-svg" viewBox="' + lesson.viewBox + '">',
    '<defs><mask id="stroke-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="' + boardWidth + '" height="' + boardHeight + '">',
    '<path id="stroke-mask-path" pathLength="1" fill="none" stroke="white" stroke-width="8" stroke-dasharray="1 1"/></mask></defs>',
    paperViewLabels(lesson),
    '<g id="completed-strokes"></g><path id="active-stroke" mask="url(#stroke-reveal)" fill="none"/>',
    '<g id="active-dimension"></g><g id="focus-marks"></g></svg></div><div class="board-legend">',
    '<span><i class="legend-line active-line"'+(lesson.frame?' style="border-color:#bd531e"':'')+'></i>本笔</span><span><i class="legend-line helper-line"></i>辅助线</span>',
    '<span><i class="legend-line hidden-line"></i>不可见边</span><span><i class="legend-line center-line"></i>中心线</span></div></div>',
    '<details class="player-extras"><summary>跳步与重播</summary>',
    '<div class="player-jump"><label for="go-stroke">单步定位</label><select id="go-stroke">',
    ...stages.map(stage => '<optgroup label="' + esc(stage.name) + '">' +
      steps.slice(stage.start, stage.end + 1).map((step, i) =>
        '<option value="' + (stage.start + i) + '">' + (i + 1) + '. ' + esc(step.title) + '</option>'
      ).join('') + '</optgroup>'),
    '</select></div><div class="player-controls extra-controls">',
    '<button id="repeat-stroke">重播本步</button><button id="replay-all">从头重播</button>',
    '</div></details>',
    '<section class="stroke-copy" aria-live="polite"><span id="stroke-group" class="tag"></span><h4 id="stroke-title"></h4>',
    '<p><strong>工具</strong><span id="stroke-tool"></span></p><p><strong>怎么画</strong><span id="stroke-action"></span></p>',
    '<p><strong>为什么</strong><span id="stroke-reason"></span></p></section>',
    '<section id="finish-checks" hidden><h4>' + (lesson.partial ? '本阶段自检' : '对照成图自检') + '</h4><ul>',
    ...lesson.checks.map(check => '<li>' + esc(check) + '</li>'), '</ul></section>',
  ].join('');

  const stepper = $('#go-stroke');
  const stagePicker = $('#go-stage');
  const stagePlay = $('#play-stage');
  const doneLayer = $('#completed-strokes');
  const active = $('#active-stroke');
  const activeDimension = $('#active-dimension');
  const mask = $('#stroke-mask-path');
  const marks = $('#focus-marks');
  const svg = $('#stroke-svg');
  lesson.mount?.(svg);
  const play = $('#play-stroke');
  const copy = player.querySelector('.stroke-copy');
  const narrow = window.matchMedia('(max-width: 840px)');
  function positionInstructions() {
    $(narrow.matches ? '#stroke-instructions-inline' : '#stroke-instructions-side').append(copy);
  }
  positionInstructions();
  narrow.addEventListener('change', positionInstructions);
  const state = record.player ??= { index: 0, progress: 0 };
  if(lesson.frame && state.timeline!==30)Object.assign(state,{index:0,progress:0,timeline:30});
  const speed=$('#play-speed');
  if([...speed.options].some(o=>o.value===state.speed))speed.value=state.speed;
  speed.onchange=()=>{state.speed=speed.value;persist()};
  state.index = Math.min(last, Math.max(0, Math.trunc(state.index) || 0));
  state.progress = Math.min(1, Math.max(0, Number(state.progress) || 0));

  let mode = 'step';
  let running = false;
  let frame = 0;
  let previousTime = null;
  let zoom = 1;

  const currentStep = () => steps[state.index];
  const activeStage = () => stages.findIndex(stage => state.index <= stage.end);

  function updateControls() {
    const terminal = state.index === last && state.progress === 1;
    const hasStroke = !!rubber || currentStep().stroke !== undefined;
    const reachedStageEnd = state.index === stages[activeStage()].end && state.progress === 1;
    play.disabled = mode === 'step' && !hasStroke;
    play.textContent = running ? '暂停' : terminal && mode === 'all' ? '重新播放'
      : state.progress > 0 && state.progress < 1 ? '继续'
      : mode === 'all' ? '开始完整播放'
      : mode === 'stage' ? (reachedStageEnd ? '重播本段' : '继续本段')
      : state.progress === 1 ? '重播本步' : rubber ? '播放擦除' : hasStroke ? '播放本笔' : '阅读本步';
    $('#repeat-stroke').disabled = !hasStroke;
    $('#step-back').disabled = state.index === 0;
    $('#step-forward').disabled = state.index === last;
    stagePlay.classList.toggle('active', mode === 'stage');
    stagePlay.setAttribute('aria-pressed', String(mode === 'stage'));
    stagePlay.textContent = mode === 'stage' && running ? '暂停本段' : '播放本段';
    player.querySelectorAll('[data-playmode]').forEach(button => {
      const selected = button.dataset.playmode === mode;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', selected);
    });
  }

  let erasing=[],rubber;
  function setupEraser(){
    erasing=[];rubber=null;
    const step=currentStep();
    if(lesson.frame||!step.clean||steps[state.index-1]?.clean)return;
    let length=0;
    for(const path of [...doneLayer.querySelectorAll('.drawn-guide')].reverse()){
      const size=path.getTotalLength?.();
      if(!size)continue;
      const id='rub-'+erasing.length;
      const clip=document.createElementNS(path.namespaceURI,'mask');
      clip.id=id;clip.setAttribute('maskUnits','userSpaceOnUse');
      for(const key of ['x','y'])clip.setAttribute(key,-100);
      for(const key of ['width','height'])clip.setAttribute(key,5000);
      const trail=document.createElementNS(path.namespaceURI,'path');
      trail.setAttribute('d',path.getAttribute('d'));
      trail.setAttribute('stroke','white');trail.setAttribute('stroke-width',8);trail.setAttribute('fill','none');
      trail.setAttribute('stroke-dasharray',size+' '+size);
      clip.append(trail);doneLayer.append(clip);path.setAttribute('mask','url(#'+id+')');
      erasing.push({path,trail,start:length,size});length+=size;
    }
    if(!length)return;
    rubber=document.createElementNS(doneLayer.namespaceURI,'rect');
    for(const [k,v] of Object.entries({width:13,height:8,rx:2,fill:'#edb6a5',stroke:'#81483c'}))rubber.setAttribute(k,v);
    marks.append(rubber);
    step.ms=Math.max(1800,length*4);
  }
  function updateProgress() {
    if(rubber){
      const last=erasing.at(-1),distance=state.progress*(last.start+last.size);
      rubber.style.display='none';
      for(const {path,trail,start,size} of erasing){
        const cut=Math.max(0,Math.min(size,distance-start));
        path.style.display=cut===size?'none':'';
        trail.setAttribute('stroke-dashoffset',-cut);
        if(cut>0&&cut<size){
          const p=path.getPointAtLength(cut);
          rubber.style.display='';rubber.setAttribute('x',p.x-6.5);rubber.setAttribute('y',p.y-4);
        }
      }
    }
    lesson.frame?.(state.index, state.progress);
    mask.setAttribute('stroke-dashoffset', String(1 - state.progress));
    active.style.visibility = state.progress > 0 ? 'visible' : 'hidden';
    activeDimension.style.visibility = state.progress === 1 ? 'visible' : 'hidden';
    $('#stroke-progress').value = Math.round(state.progress * 100);
  }

  function showStep() {
    const step = currentStep();
    const visible = lesson.frame ? [] : steps.slice(0, state.index).filter(item => item.stroke !== undefined)
      .map(item => lesson.strokes[item.stroke]).filter(shape => !step.clean || !steps[state.index-1]?.clean || (shape.kind !== 'guide' && !(lesson.eraseDraft && shape.kind === 'pencil')));
    doneLayer.innerHTML = visible.map(paperStroke).join('');
    const shape = lesson.frame ? null : lesson.strokes[step.stroke];
    mask.setAttribute('d', shape?.d ?? '');
    active.setAttribute('d', shape?.d ?? '');
    active.setAttribute('class', shape ? 'active-stroke drawn-' + shape.kind : '');
    activeDimension.innerHTML = shape ? paperStrokeAnnotations(shape) : '';
    if (shape) {
      const [ax, ay] = shape.a;
      const [bx, by] = shape.b;
      const [labelX, labelY] = step.focus ?? shape.a;
      marks.innerHTML =
        '<circle class="stroke-start" cx="' + ax + '" cy="' + ay + '" r="4"/>' +
        (shape.a !== shape.b ? '<circle class="stroke-end" cx="' + bx + '" cy="' + by + '" r="3.5"/>' : '') +
        (step.focus ? '<circle class="stroke-focus" cx="' + labelX + '" cy="' + labelY + '" r="4"/>' : '') +
        (step.label ? '<text class="stroke-label" x="' + Math.min(labelX + 8, boardWidth - 109) +
          '" y="' + (labelY - 10) + '">' + esc(step.label) + '</text>' : '');
    } else {
      marks.innerHTML = '';
    }
    setupEraser();
    const stageIndex = activeStage();
    const stage = stages[stageIndex];
    stagePicker.value = stageIndex;
    $('#stroke-count').textContent = '本段第 ' + (state.index - stage.start + 1) + ' / ' + (stage.end - stage.start + 1) + ' 步';
    stepper.value = state.index;
    $('#stroke-group').textContent = step.group;
    $('#stroke-title').textContent = step.title;
    $('#stroke-tool').textContent = step.tool ?? '原题、纸、铅笔';
    $('#stroke-action').textContent = step.action;
    $('#stroke-reason').textContent = step.reason;
    $('#finish-checks').hidden = !step.finish;
    updateProgress();
    updateControls();
  }

  function pause() {
    running = false;
    cancelAnimationFrame(frame);
    previousTime = null;
    updateControls();
    persist();
  }

  function animate(now) {
    if (!running) return;
    const step = currentStep();
    const readingLength = step.action.length + step.reason.length;
    const milliseconds = step.ms || (step.stroke === undefined ? Math.max(1900, readingLength*62) : 1150);
    const elapsed = previousTime === null ? 0 : Math.max(0, now - previousTime);
    previousTime = now;
    state.progress = Math.min(1, state.progress + elapsed * Number($('#play-speed').value) / milliseconds);
    updateProgress();
    if (state.progress === 1) {
      if (mode === 'step' || state.index === last || mode === 'stage' && state.index === stages[activeStage()].end) {
        pause();
        return;
      }
      state.index++;
      state.progress = 0;
      persist();
      showStep();
    }
    frame = requestAnimationFrame(animate);
  }

  function start() {
    if (running) return;
    if (state.index === last && state.progress === 1 && mode === 'all') {
      state.index = 0;
      state.progress = 0;
    } else if (state.progress === 1) {
      if (mode === 'stage') {
        const stage = stages[activeStage()];
        state.index = state.index === stage.end ? stage.start : state.index + 1;
      } else if (mode === 'all') {
        state.index++;
      }
      state.progress = 0;
    }
    running = true;
    previousTime = performance.now();
    showStep();
    frame = requestAnimationFrame(animate);
  }

  const pauseHidden=()=>{if(document.hidden&&running)pause()};
  document.addEventListener('visibilitychange',pauseHidden);

  function goto(index, autoplay = false) {
    pause();
    state.index = Math.min(last, Math.max(0, index));
    state.progress = 0;
    persist();
    showStep();
    if (autoplay && (rubber || currentStep().stroke !== undefined)) start();
  }

  player.querySelectorAll('[data-playmode]').forEach(button => {
    button.onclick = () => {
      const target = button.dataset.playmode;
      if (mode === target && running) return;
      pause();
      mode = target;
      updateControls();
      if (mode === 'all') start();
    };
  });
  play.onclick = () => running ? pause() : start();
  if(lesson.frame)$('#paper-initial').onclick=()=>{mode='step';goto(0)};
  $('#step-back').onclick = () => goto(state.index - 1, mode === 'step');
  $('#step-forward').onclick = () => goto(state.index + 1, mode === 'step');
  $('#repeat-stroke').onclick = () => {
    // Replay one step, even when arriving from continuous playback.
    mode = 'step';
    goto(state.index);
    start();
  };
  $('#replay-all').onclick = () => {
    mode = 'all';
    goto(0);
    start();
  };
  stagePicker.onchange = () => {
    mode = 'step';
    goto(stages[Number(stagePicker.value)].start);
  };
  stagePlay.onclick = () => {
    if (mode === 'stage' && running) {
      pause();
      return;
    }
    pause();
    mode = 'stage';
    start();
  };
  stepper.onchange = () => goto(Number(stepper.value), mode === 'step');

  function adjustZoom(next) {
    zoom = Math.max(1, Math.min(3.5, next));
    svg.classList.toggle('zoomed',zoom>1);
    svg.style.width = zoom * 100 + '%';
    $('#zoom-reset').textContent = Math.round(zoom * 100) + '%';
    $('#zoom-smaller').disabled = zoom === 1;
    $('#zoom-larger').disabled = zoom === 3.5;
  }
  $('#zoom-larger').onclick = () => adjustZoom(zoom + 0.5);
  $('#zoom-smaller').onclick = () => adjustZoom(zoom - 0.5);
  $('#zoom-reset').onclick = () => adjustZoom(1);
  adjustZoom(1);
  showStep();

  return {
    playAll() {
      if (lesson.frame || state.index === last) goto(0);
      player.querySelector('[data-playmode=all]').click();
    },
    pause,
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange',pauseHidden);
      narrow.removeEventListener('change', positionInstructions);
      persist();
    }
  };
}

