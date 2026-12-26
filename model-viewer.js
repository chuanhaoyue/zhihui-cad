'use strict';

function prepareModel({ positions, triangles, camera, featureEdges = [] }) {
  if (!positions.length || positions.length % 3 || !triangles.length || triangles.length % 3 ||
      camera.length !== 3 || !camera.every(Number.isFinite) || !positions.every(Number.isFinite) ||
      !triangles.every(index => Number.isInteger(index) && index >= 0 && index < positions.length / 3)) {
    throw new Error('Invalid model geometry');
  }
  const minimum = [Infinity, Infinity, Infinity];
  const maximum = [-Infinity, -Infinity, -Infinity];
  positions.forEach((value, index) => {
    const axis = index % 3;
    minimum[axis] = Math.min(minimum[axis], value);
    maximum[axis] = Math.max(maximum[axis], value);
  });
  const center = minimum.map((value, axis) => (value + maximum[axis]) / 2);
  const vertices = Float32Array.from(positions, (value, index) => value - center[index % 3]);
  let radius = 0;
  for (let index = 0; index < vertices.length; index += 3) {
    radius = Math.max(radius, Math.hypot(vertices[index], vertices[index + 1], vertices[index + 2]));
  }
  if (!radius) throw new Error('Empty model');
  const normals = new Float32Array(triangles.length);
  // Preserve smooth-looking intersections only on declared, depth-tested mesh edges.
  const features = new Set();
  if (!Array.isArray(featureEdges) || featureEdges.length > triangles.length) throw new Error('Invalid feature edges');
  for (const pair of featureEdges) {
    if (!Array.isArray(pair) || pair.length !== 2 || pair[0] === pair[1] ||
        !pair.every(v => Number.isInteger(v) && v >= 0 && v < positions.length / 3)) throw new Error('Invalid feature edge');
    features.add(Math.min(...pair) * 3 + ':' + Math.max(...pair) * 3);
  }
  const adjacency = new Map();
  const edges = [];
  for (let index = 0; index < triangles.length; index += 3) {
    const a = triangles[index] * 3;
    const b = triangles[index + 1] * 3;
    const c = triangles[index + 2] * 3;
    const ux = vertices[b] - vertices[a];
    const uy = vertices[b + 1] - vertices[a + 1];
    const uz = vertices[b + 2] - vertices[a + 2];
    const vx = vertices[c] - vertices[a];
    const vy = vertices[c + 1] - vertices[a + 1];
    const vz = vertices[c + 2] - vertices[a + 2];
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    const length = Math.hypot(nx, ny, nz) || 1;
    normals[index] = nx / length;
    normals[index + 1] = ny / length;
    normals[index + 2] = nz / length;
    for (const [start, end] of [[a, b], [b, c], [c, a]]) {
      const key = start < end ? start + ':' + end : end + ':' + start;
      const neighbor = adjacency.get(key);
      if (neighbor === undefined) {
        adjacency.set(key, index);
        continue;
      }
      const dot = normals[index] * normals[neighbor] +
        normals[index + 1] * normals[neighbor + 1] + normals[index + 2] * normals[neighbor + 2];
      edges.push({ start, end, first: neighbor, second: index, crease: dot < .88 || features.has(key) });
    }
  }
  for (const key of features) if (!adjacency.has(key)) throw new Error('Missing feature edge');
  return {
    vertices, triangles, normals, radius, edges,
    yaw: Math.atan2(camera[0], camera[1]),
    pitch: Math.atan2(camera[2], Math.hypot(camera[0], camera[1])),
    facing: new Float32Array(triangles.length),
    projected: new Float32Array(vertices.length)
  };
}

// Carry the dash phase through tessellated arcs. Deduplicate edges that
// coincide in orthographic views, even when their depths differ.
function hiddenStrokes(model, pixels, depth, width, height, scale, density) {
  const { projected: p, facing } = model;
  const nodes = new Map(), segments = new Map();
  function node(i) {
    const x = p[i], y = p[i + 1];
    const key = Math.round(x * 100) + ',' + Math.round(y * 100);
    if (!nodes.has(key)) nodes.set(key, { key, x, y, links: [] });
    return nodes.get(key);
  }
  for (const {start, end, first, second, crease} of model.edges) {
    if (!crease && (facing[first] > .000001) === (facing[second] > .000001)) continue;
    const a = node(start), b = node(end);
    if (a === b) continue;
    const key = a.key < b.key ? a.key + '/' + b.key : b.key + '/' + a.key;
    let edge = segments.get(key);
    if (!edge) {
      edge = {a, b, za: Infinity, zb: Infinity};
      segments.set(key, edge);
      a.links.push(edge);
      b.links.push(edge);
    }
    edge.za = Math.min(edge.za, p[(edge.a === a ? start : end) + 2]);
    edge.zb = Math.min(edge.zb, p[(edge.b === b ? end : start) + 2]);
  }
  function trace(a, edge) {
    let phase = 0;
    while (edge && !edge.used) {
      edge.used = true;
      const forward = edge.a === a;
      const b = forward ? edge.b : edge.a;
      const dx = b.x - a.x, dy = b.y - a.y;
      const length = Math.hypot(dx, dy);
      const steps = Math.ceil(length * 1.5);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        if ((phase + t * length) % (11 * density) >= 6 * density) continue;
        const x = Math.floor(a.x + t * dx), y = Math.floor(a.y + t * dy);
        if (x < 0 || x >= width || y < 0 || y >= height) continue;
        const k = y * width + x;
        const z = edge.za + (edge.zb - edge.za) * (forward ? t : 1-t);
        if (z < depth[k] - 1.3 / scale && pixels[k] !== 0xff476351) pixels[k] = 0xff50311a;
      }
      phase += length;
      a = b;
      edge = a.links.length === 2 ? a.links.find(e => !e.used) : null;
    }
  }
  for (const a of nodes.values()) if (a.links.length !== 2) for (const e of a.links) trace(a, e);
  for (const e of segments.values()) if (!e.used) trace(e.a, e);
}

function paintModel(model, image, depth, yaw, pitch, zoom, showHidden = false, density = 1) {
  const { vertices, triangles, normals, radius, projected, facing } = model;
  const { width, height } = image;
  // Use a depth buffer so the rear surfaces of holes are correctly occluded.
  image.data.fill(0);
  depth.fill(-Infinity);
  const pixels = new Uint32Array(image.data.buffer);
  const scale = Math.min(width, height) * .44 * zoom / radius;
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);
  const eyeX = sinYaw * cosPitch;
  const eyeY = cosYaw * cosPitch;
  const upX = -sinYaw * sinPitch;
  const upY = -cosYaw * sinPitch;
  for (let index = 0; index < vertices.length; index += 3) {
    const x = vertices[index];
    const y = vertices[index + 1];
    const z = vertices[index + 2];
    projected[index] = width / 2 + scale * (x * cosYaw - y * sinYaw);
    projected[index + 1] = height / 2 - scale * (x * upX + y * upY + z * cosPitch);
    projected[index + 2] = x * eyeX + y * eyeY + z * sinPitch;
  }
  for (let index = 0; index < triangles.length; index += 3) {
    const a = triangles[index] * 3;
    const b = triangles[index + 1] * 3;
    const c = triangles[index + 2] * 3;
    const ax = projected[a];
    const ay = projected[a + 1];
    const bx = projected[b];
    const by = projected[b + 1];
    const cx = projected[c];
    const cy = projected[c + 1];
    const ux = bx - ax;
    const uy = by - ay;
    const vx = cx - ax;
    const vy = cy - ay;
    const area = ux * vy - uy * vx;
    const nx = normals[index];
    const ny = normals[index + 1];
    const nz = normals[index + 2];
    const viewDot = nx * eyeX + ny * eyeY + nz * sinPitch;
    facing[index] = viewDot;
    if (area <= .00001 || viewDot < .000001) continue;
    const left = Math.max(0, Math.floor(Math.min(ax, bx, cx)));
    const right = Math.min(width - 1, Math.ceil(Math.max(ax, bx, cx)));
    const top = Math.max(0, Math.floor(Math.min(ay, by, cy)));
    const bottom = Math.min(height - 1, Math.ceil(Math.max(ay, by, cy)));
    const za = projected[a + 2];
    const dzU = projected[b + 2] - za;
    const dzV = projected[c + 2] - za;
    // Combine fixed overhead light and a soft fill from the viewer.
    const sun = Math.max(0, -.39 * nx + .22 * ny + .89 * nz);
    const light = .42 + .39 * sun + .19 * viewDot;
    const red = Math.round(27 + 128 * light);
    const green = Math.round(54 + 151 * light);
    const blue = Math.round(51 + 139 * light);
    const color = (255 << 24) | (blue << 16) | (green << 8) | red;
    const du = vy / area;
    const dv = -uy / area;
    for (let y = top; y <= bottom; y++) {
      const dy = y + .5 - ay;
      const dx = left + .5 - ax;
      let u = (dx * vy - dy * vx) / area;
      let v = (ux * dy - uy * dx) / area;
      let pixel = y * width + left;
      for (let x = left; x <= right; x++, pixel++, u += du, v += dv) {
        if (u < -.000001 || v < -.000001 || u + v > 1.000001) continue;
        const z = za + u * dzU + v * dzV;
        if (z <= depth[pixel]) continue;
        depth[pixel] = z;
        pixels[pixel] = color;
      }
    }
  }
  // Draw creases and silhouettes that are visible from the current angle.
  for (const { start, end, first, second, crease } of model.edges) {
    const firstVisible = facing[first] > .000001;
    const secondVisible = facing[second] > .000001;
    if ((!firstVisible && !secondVisible) || (!crease && firstVisible === secondVisible)) continue;
    const ax = projected[start];
    const ay = projected[start + 1];
    const az = projected[start + 2];
    const dx = projected[end] - ax;
    const dy = projected[end + 1] - ay;
    const dz = projected[end + 2] - az;
    const samples = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) * 1.5));
    for (let sample = 0; sample <= samples; sample++) {
      const t = sample / samples;
      const x = Math.floor(ax + t * dx);
      const y = Math.floor(ay + t * dy);
      if (x < 0 || x >= width || y < 0 || y >= height) continue;
      const pixel = y * width + x;
      if (az + t * dz >= depth[pixel] - 1.3 / scale) pixels[pixel] = 0xff476351;
    }
  }
  if (showHidden) hiddenStrokes(model, pixels, depth, width, height, scale, density);
}

function openModelViewer(item) {
  const note = item.modelNote ?? (item.id === '5-7-1' ? '外形预览，内腔细节待核对。'
    : /^(4-3|5-3)-/.test(item.id) ? '按教材题图比例重建。' : '');
  showModelViewer(worksheetName(item), note, signal => loadModelGeometry(item, signal));
}

const modelSource = item => item.model ?? 'assets/models/' + item.id + '.mesh.json';
const modelCover = item => modelSource(item).replace(/^assets\//, 'assets/covers/').replace(/(?:\.mesh)?\.json$/, '.webp');

async function loadModelGeometry(item, signal) {
  const response = await fetch(modelSource(item), { signal });
  if (!response.ok) throw new Error('Model unavailable');
  return response.json();
}

function showModelViewer(title, note, readGeometry) {
  modal('<div class="model-heading"><h2 id="model-title">观察三维模型</h2><p class="muted">' +
    esc(title) + '</p>' + (note ? '<p class="muted">' + esc(note) + '</p>' : '') + '</div>' +
    '<div class="model-stage"><canvas id="model-canvas" tabindex="0" aria-label="可旋转的三维模型" ' +
    'aria-describedby="model-help"></canvas><p id="model-status" role="status">正在加载模型…</p></div>' +
    '<div class="model-controls"><div class="pills" role="group" aria-label="观察方向">' +
    '<button type="button" data-view="front" aria-pressed="false" disabled>主视</button>' +
    '<button type="button" data-view="top" aria-pressed="false" disabled>俯视</button>' +
    '<button type="button" data-view="left" aria-pressed="false" disabled>左视</button>' +
    '<button type="button" data-view="reset" aria-pressed="true" disabled>初始视角</button></div>' +
    '<button type="button" id="model-hidden" aria-pressed="false" disabled>虚线显示不可见边</button>' +
    '<div class="pills" role="group" aria-label="缩放">' +
    '<button type="button" data-zoom="out" aria-label="缩小模型" disabled>−</button>' +
    '<output id="model-zoom" aria-label="缩放比例">100%</output>' +
    '<button type="button" data-zoom="in" aria-label="放大模型" disabled>＋</button></div></div>' +
    '<p id="model-help" class="muted">拖动或用方向键旋转，滚轮或双指捏合缩放。</p>', true);

  const dialog = $('#modal');
  dialog.classList.add('model-dialog');
  dialog.setAttribute('aria-labelledby', 'model-title');
  const canvas = $('#model-canvas');
  const status = $('#model-status');
  const zoomLabel = $('#model-zoom');
  const hiddenButton = $('#model-hidden');
  let showHidden = false;
  hiddenButton.onclick = () => {
    showHidden = !showHidden;
    hiddenButton.setAttribute('aria-pressed', String(showHidden));
    schedule();
  };
  const viewButtons = dialog.querySelectorAll('[data-view]');
  const zoomOut = dialog.querySelector('[data-zoom="out"]');
  const zoomIn = dialog.querySelector('[data-zoom="in"]');
  const request = new AbortController();
  const context = canvas.getContext('2d');
  const pointers = new Map();
  const minZoom = .55;
  const maxZoom = 3;
  let model, image, depth, yaw, pitch;
  let zoom = 1;
  let frame = null;
  const observer = new ResizeObserver(schedule);
  dialog.addEventListener('close', () => {
    request.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    dialog.classList.remove('model-dialog');
    dialog.removeAttribute('aria-labelledby');
  }, { once: true });

  function draw() {
    frame = null;
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    const density = Math.min(window.devicePixelRatio || 1, 840 / clientWidth, 660 / clientHeight);
    const width = Math.max(1, Math.round(clientWidth * density));
    const height = Math.max(1, Math.round(clientHeight * density));
    if (image?.width !== width || image?.height !== height) {
      canvas.width = width;
      canvas.height = height;
      image = context.createImageData(width, height);
      depth = new Float32Array(width * height);
    }
    paintModel(model, image, depth, yaw, pitch, zoom, showHidden, density);
    context.putImageData(image, 0, 0);
  }

  function schedule() {
    if (model && frame === null) frame = requestAnimationFrame(draw);
  }

  function setZoom(value) {
    zoom = Math.max(minZoom, Math.min(maxZoom, value));
    zoomLabel.textContent = Math.round(zoom * 100) + '%';
    zoomOut.disabled = zoom <= minZoom;
    zoomIn.disabled = zoom >= maxZoom;
    schedule();
  }

  function selectView(name) {
    viewButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.view === name));
    });
  }

  const pole = Math.PI / 2;
  const views = { front: [0, 0], top: [0, pole], left: [-pole, 0] };
  function preset(name) {
    [yaw, pitch] = views[name] ?? [model.yaw, model.pitch];
    selectView(name);
    setZoom(1);
  }

  function rotate(horizontal, vertical) {
    yaw = (yaw + horizontal) % (2 * Math.PI);
    pitch = Math.max(-pole, Math.min(pole, pitch + vertical));
    selectView('');
    schedule();
  }

  viewButtons.forEach(button => { button.onclick = () => preset(button.dataset.view); });
  zoomOut.onclick = () => setZoom(zoom / 1.2);
  zoomIn.onclick = () => setZoom(zoom * 1.2);
  canvas.addEventListener('wheel', event => {
    if (!model) return;
    event.preventDefault();
    const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 200 : 1;
    const delta = Math.max(-180, Math.min(180, units * event.deltaY));
    setZoom(zoom * Math.exp(-delta * .0025));
  }, { passive: false });
  canvas.addEventListener('keydown', event => {
    if (!model || event.altKey || event.ctrlKey || event.metaKey) return;
    const arrows = { ArrowLeft: [-.14, 0], ArrowRight: [.14, 0], ArrowUp: [0, .14], ArrowDown: [0, -.14] };
    if (arrows[event.key]) rotate(...arrows[event.key]);
    else if (event.key === '+' || event.key === '=') setZoom(zoom * 1.2);
    else if (event.key === '-') setZoom(zoom / 1.2);
    else if (event.key === 'Home') preset('reset');
    else return;
    event.preventDefault();
  });
  canvas.addEventListener('pointerdown', event => {
    if (!model || event.button !== 0 || pointers.size >= 2) return;
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    canvas.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove', event => {
    const before = pointers.get(event.pointerId);
    if (!before) return;
    const after = [event.clientX, event.clientY];
    pointers.set(event.pointerId, after);
    if (pointers.size === 1) {
      const sensitivity = Math.PI / Math.max(240, Math.min(canvas.clientWidth, canvas.clientHeight));
      rotate((after[0] - before[0]) * sensitivity, (after[1] - before[1]) * sensitivity);
      return;
    }
    const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)[1];
    const previousDistance = Math.hypot(before[0] - other[0], before[1] - other[1]);
    const nextDistance = Math.hypot(after[0] - other[0], after[1] - other[1]);
    if (previousDistance > 1 && nextDistance > 1) setZoom(zoom * nextDistance / previousDistance);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(name, event => {
      pointers.delete(event.pointerId);
      if (!pointers.size) canvas.classList.remove('is-dragging');
    });
  }

  async function load() {
    try {
      if (!context) throw new Error('Canvas unavailable');
      const geometry = await readGeometry(request.signal);
      if (request.signal.aborted || !dialog.open) return;
      model = prepareModel(geometry);
      hiddenButton.disabled = false;
      viewButtons.forEach(button => { button.disabled = false; });
      status.hidden = true;
      observer.observe(canvas);
      preset('reset');
    } catch {
      if (request.signal.aborted || !dialog.open) return;
      status.textContent = '模型加载失败，重新打开可重试。';
    }
  }
  void load();
}
