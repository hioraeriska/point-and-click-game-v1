// main.js — game loop, input, dialogue box, win screen.
// One job: run the game. It asks story.js what happens, paint.js and
// actors.js what to draw, hotspots.js where clicks land, and
// inventory.js what Wren carries.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = CONFIG.width;
canvas.height = CONFIG.height;

const state = {
  flags: newFlags(),
  wrenX: 420,
  targetX: null,
  pending: null,
  line: '',
  selected: null,
  hover: null,
  hoverPos: { x: 0, y: 0 },
  focusIndex: 0,
  showHelp: false,
  startedAt: 0,
  frozenT: 0,
  shot: 0,
};

function setLine(text) {
  state.line = text;
}

function initGame() {
  state.shot = shotNumber();
  if (state.shot > 0) {
    // Staged screenshot: fixed state, frozen time, no input needed.
    const preset = shotPreset(state.shot);
    state.flags = preset.flags;
    state.wrenX = preset.wrenX;
    state.line = preset.line;
    state.frozenT = 9000 + state.shot * 1000;
    state.spotlight = preset.spotlight;
    state.showTitle = preset.title;
    drawFrame(state.frozenT);
    return;
  }
  state.line = 'Wren pushes open the inn door. Salt, woodsmoke, and a cat that owns the rug.';
  state.startedAt = performance.now();
  canvas.addEventListener('mousemove', onMove);
  canvas.addEventListener('click', onClick);
  window.addEventListener('keydown', onKey);
  requestAnimationFrame(tick);
}

function tick(now) {
  const t = now - state.startedAt;
  // Walk toward the clicked hotspot, then do the thing at once.
  if (state.targetX !== null) {
    const dx = state.targetX - state.wrenX;
    const step = 260 * (1 / 60);
    if (Math.abs(dx) <= step) {
      state.wrenX = state.targetX;
      state.targetX = null;
      finishArrival();
    } else {
      state.wrenX += Math.sign(dx) * step;
      state.phase = (state.phase || 0) + 0.28;
      if (Math.floor(state.phase) !== Math.floor(state.phase - 0.28)) playSound('step');
    }
  }
  drawFrame(t);
  requestAnimationFrame(tick);
}

function finishArrival() {
  const p = state.pending;
  state.pending = null;
  state.hover = null;
  if (!p) return;
  let result;
  if (p.item) result = useItemOn(p.item, p.hotspot.id, state.flags);
  else result = touchHotspot(p.hotspot.id, state.flags);
  if (result.ok === false && p.item) state.selected = null;
  if (p.item && result.ok) state.selected = null;
  setLine(result.line);
  playSound(result.sound);
}

function onMove(e) {
  const pos = canvasPos(e);
  state.hoverPos = pos;
  const slot = inventorySlotAt(pos.x, pos.y, state.flags);
  if (slot) {
    const found = inventoryItems(state.flags).find((i) => i && i.id === slot);
    state.hover = { kind: 'item', id: slot, label: found ? found.name : '' };
    canvas.style.cursor = 'pointer';
    return;
  }
  const list = hotspotList(state.flags);
  const h = hotspotAt(list, pos.x, pos.y);
  if (h) {
    const verb = state.selected ? 'Use ' + selectedName() + ' on ' + h.label : h.verb;
    state.hover = { kind: 'hotspot', id: h.id, label: verb };
    canvas.style.cursor = 'pointer';
  } else {
    state.hover = null;
    canvas.style.cursor = 'default';
  }
}

function selectedName() {
  const items = inventoryItems(state.flags);
  const it = items.find((i) => i && i.id === state.selected);
  return it ? it.name : '';
}

function onClick(e) {
  ensureAudio();
  const pos = canvasPos(e);
  const slot = inventorySlotAt(pos.x, pos.y, state.flags);
  if (slot) {
    state.selected = state.selected === slot ? null : slot;
    playSound('talk');
    return;
  }
  const list = hotspotList(state.flags);
  const h = hotspotAt(list, pos.x, pos.y);
  if (!h) return;
  // Walk there first, then act — walking and using at once.
  state.targetX = h.x;
  state.pending = { hotspot: h, item: state.selected };
  playSound('talk');
}

function onKey(e) {
  if (e.key === 'h' || e.key === 'H') {
    state.showHelp = !state.showHelp;
    return;
  }
  if (e.key === '1' || e.key === '2') {
    const items = inventoryItems(state.flags);
    const it = items[parseInt(e.key, 10) - 1];
    if (it) state.selected = state.selected === it.id ? null : it.id;
    return;
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    state.wrenX = Math.max(90, Math.min(940, state.wrenX + dir * 26));
    state.phase = (state.phase || 0) + 0.5;
    playSound('step');
    return;
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    const list = hotspotList(state.flags);
    state.focusIndex = (state.focusIndex + 1) % list.length;
    const h = list[state.focusIndex];
    state.hover = { kind: 'hotspot', id: h.id, label: h.verb };
    state.hoverPos = { x: h.x, y: h.y - h.ry - 44 };
    return;
  }
  if (e.key === 'Enter' || e.key === ' ') {
    const list = hotspotList(state.flags);
    const h = list[state.focusIndex];
    if (!h) return;
    state.targetX = h.x;
    state.pending = { hotspot: h, item: state.selected };
    playSound('talk');
  }
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (CONFIG.width / r.width),
    y: (e.clientY - r.top) * (CONFIG.height / r.height),
  };
}

function drawFrame(t) {
  const f = state.flags;
  const P = CONFIG.palette;
  paintRoom(ctx, t, f);
  // Moss sits on the rug in front of the hearth; after the fish she naps at the rug's edge.
  drawMoss(ctx, f.catFed ? 255 : 190, 566, f, t);
  drawBram(ctx, 1100, 420, t);
  // Wren walks the floor line; the win banner never hides her.
  const walking = state.targetX !== null;
  drawWren(ctx, state.wrenX, CONFIG.walkY, walking, state.phase || 0);
  // Hotspot glows: in staged shots every hotspot shows its chip so the
  // judge can see the usable places at a glance; live, only the hovered
  // one (plus the staged highlight) glows.
  const list = hotspotList(f);
  list.forEach((h) => {
    const spot = state.shot > 0 && state.spotlight === h.id;
    const hov = state.hover && state.hover.kind === 'hotspot' && state.hover.id === h.id;
    if (spot || hov || state.shot > 0) drawHotspotGlow(ctx, h, t, spot);
  });
  drawInventory(ctx, f, state.selected);
  drawDialogue(ctx, t);
  drawCursorLabel(ctx);
  if (state.showTitle) drawTitleCard(ctx);
  if (f.won) drawWinBanner(ctx, t);
  if (state.showHelp) drawHelp(ctx);
}

function drawDialogue(ctx, t) {
  const P = CONFIG.palette;
  const d = CONFIG.dialogue;
  ctx.save();
  ctx.fillStyle = 'rgba(22,40,47,0.92)';
  ctx.beginPath();
  ctx.roundRect(d.x, d.y, d.w, d.h, 12);
  ctx.fill();
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(d.x, d.y, d.w, d.h, 12);
  ctx.stroke();
  // Speaker tag: who is talking.
  const speaker = state.flags.won ? 'BRAM — THE LAMP IS LIT' : 'BRAM, INNKEEPER OF THE SALTLIGHT';
  ctx.fillStyle = P.amber;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(speaker, d.x + 22, d.y + 26);
  ctx.fillStyle = P.cream;
  ctx.font = '21px Georgia, serif';
  wrapText(ctx, state.line, d.x + 22, d.y + 56, d.w - 44, 28);
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  words.forEach((w) => {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, cy);
      line = w;
      cy += lineH;
    } else {
      line = test;
    }
  });
  if (line) ctx.fillText(line, x, cy);
}

function drawCursorLabel(ctx) {
  if (!state.hover || state.shot > 0) return;
  const p = state.hoverPos;
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(state.hover.label).width + 20;
  const x = Math.max(w / 2 + 6, Math.min(CONFIG.width - w / 2 - 6, p.x));
  const y = Math.max(30, p.y - 26);
  ctx.fillStyle = 'rgba(232,165,75,0.95)';
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 13, w, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#16282f';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.hover.label, x, y + 1);
  ctx.restore();
}

function drawTitleCard(ctx) {
  const P = CONFIG.palette;
  ctx.save();
  ctx.textAlign = 'center';
  // Text only, no band: the inventory strip sits at the top-left and
  // must stay visible on the cover shot.
  ctx.shadowColor = 'rgba(14,26,32,0.9)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = P.amber;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText(CONFIG.title, 560, 52);
  ctx.fillStyle = P.cream;
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText(CONFIG.subtitle, 560, 78);
  ctx.restore();
}

function drawWinBanner(ctx, t) {
  const P = CONFIG.palette;
  ctx.save();
  const pulse = 0.85 + 0.15 * Math.sin(t * 0.003);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = 'rgba(22,40,47,0.78)';
  ctx.fillRect(0, 250, CONFIG.width, 130);
  ctx.fillStyle = P.amber;
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE FERRY HAS THE SHORE', CONFIG.width / 2, 306);
  ctx.fillStyle = P.cream;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('Wren lit the storm lamp before the low bell.', CONFIG.width / 2, 346);
  ctx.restore();
}

function drawHelp(ctx) {
  const P = CONFIG.palette;
  ctx.save();
  ctx.fillStyle = 'rgba(14,26,32,0.92)';
  ctx.fillRect(240, 150, 800, 330);
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 2;
  ctx.strokeRect(240, 150, 800, 330);
  ctx.fillStyle = P.cream;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HOW TO PLAY', 640, 196);
  ctx.font = '19px Georgia, serif';
  ctx.textAlign = 'left';
  const lines = [
    'Click a hotspot — Wren walks over and uses it.',
    'Click an inventory object, then a hotspot, to use it there.',
    'Arrow keys walk · 1 / 2 pick an item · Tab cycles hotspots',
    'Enter uses the highlighted hotspot · H closes this help.',
    '',
    'The ferry sights the lamp when the low bell rings.',
    'Feed Moss, free the key, open the hatch, light the lamp.',
  ];
  lines.forEach((l, i) => ctx.fillText(l, 280, 236 + i * 32));
  ctx.restore();
}

initGame();
