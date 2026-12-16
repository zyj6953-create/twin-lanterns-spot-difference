// Twin Lanterns — game flow, input, timer, scoring and overlays.
// The two canvases paint the same scene; the right one applies the level's
// differences. Found differences get a ring on both pictures.

import { LEVELS, SHOT_PRESETS } from './levels.js';
import { SCENE_W, SCENE_H } from './draw-helpers.js';
import {
  playFound, playWrong, playHint, playWin, playLose, playClick,
  setSoundEnabled, soundEnabled,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasL = $('canvas-left');
const canvasR = $('canvas-right');
const ctxL = canvasL.getContext('2d');
const ctxR = canvasR.getContext('2d');
const overlay = $('overlay');
const toast = $('toast');

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem('twin-lanterns:' + key);
      return v === null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('twin-lanterns:' + key, JSON.stringify(value)); } catch { /* offline play still works */ }
  },
};

const state = {
  levelIndex: 0,
  found: new Set(),
  score: 0,
  combo: 1,
  bestCombo: 1,
  mistakes: 0,
  hintsLeft: 3,
  timeLeft: 0,
  playing: false,
  paused: false,
  hintId: null,
  hintUntil: 0,
  particles: [],
  wrongMarks: [],
  unlocked: store.get('unlocked', 1),
  stars: store.get('stars', {}),
  best: store.get('best', 0),
  shotMode: false,
};

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().differences.length - state.found.size;

function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.combo = 1;
  state.bestCombo = 1;
  state.mistakes = 0;
  state.hintsLeft = level().hints;
  state.timeLeft = level().seconds;
  state.playing = true;
  state.paused = false;
  state.hintId = null;
  state.particles = [];
  state.wrongMarks = [];
  if (!keepScore) state.score = 0;
  hideOverlay();
  syncHud();
  showToast(`${level().name} — find ${level().differences.length} differences!`);
}

function syncHud() {
  $('level-number').textContent = `Level ${state.levelIndex + 1} of ${LEVELS.length}`;
  $('level-name').textContent = level().name;
  $('score').textContent = state.score.toLocaleString('en-US');
  $('combo').textContent = `×${state.combo}`;
  $('best').textContent = Math.max(state.best, state.score).toLocaleString('en-US');
  $('hint-count').textContent = state.hintsLeft;
  $('hint-btn').disabled = state.hintsLeft <= 0 || !state.playing;
  const total = level().differences.length;
  $('found-text').textContent =
    `Found ${state.found.size} of ${total} · ${remaining()} left`;
  $('found-dots').innerHTML = level().differences
    .map((d) => `<i class="${state.found.has(d.id) ? 'on' : ''}"></i>`)
    .join('');
  const secs = Math.max(0, Math.ceil(state.timeLeft));
  $('timer-label').textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const fill = $('timer-fill');
  fill.style.width = `${Math.max(0, (state.timeLeft / level().seconds) * 100)}%`;
  fill.classList.toggle('low', state.timeLeft <= 20);
  $('pause-btn').textContent = state.paused ? 'Resume' : 'Pause';
}

let toastTimer = 0;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// ---------- painting ----------

function paintPanel(ctx, isTwin, now) {
  const diffs = isTwin ? new Set(level().differences.map((d) => d.id)) : new Set();
  level().paint(ctx, diffs);

  // Rings on the differences already found, on both pictures.
  for (const d of level().differences) {
    if (!state.found.has(d.id)) continue;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.strokeStyle = '#e4572e';
    ctx.lineWidth = 4;
    ctx.stroke();
    // Little check badge at the ring's top right.
    const bx = d.x + d.r * 0.58;
    const by = d.y - d.r * 0.58;
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#1b998b';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.stroke();
  }

  // Pulsing hint ring.
  if (state.hintId && now < state.hintUntil) {
    const d = level().differences.find((item) => item.id === state.hintId);
    if (d) {
      const phase = (now % 900) / 900;
      const r = d.r * (0.75 + phase * 0.55);
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(242,179,61,${1 - phase * 0.75})`;
      ctx.lineWidth = 5;
      ctx.setLineDash([10, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Red X marks where a wrong click landed, fading out.
  for (const mark of state.wrongMarks) {
    if (mark.twin !== isTwin) continue;
    const age = (now - mark.at) / 900;
    if (age > 1) continue;
    ctx.strokeStyle = `rgba(217,4,41,${1 - age})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mark.x - 11, mark.y - 11);
    ctx.lineTo(mark.x + 11, mark.y + 11);
    ctx.moveTo(mark.x + 11, mark.y - 11);
    ctx.lineTo(mark.x - 11, mark.y + 11);
    ctx.stroke();
  }

  // Sparkle burst on a fresh find.
  for (const p of state.particles) {
    const age = (now - p.at) / 750;
    if (age > 1) continue;
    const x = p.x + p.vx * age * 46;
    const y = p.y + p.vy * age * 46 + age * age * 26;
    ctx.beginPath();
    ctx.arc(x, y, 3.4 * (1 - age) + 0.6, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,209,102,${1 - age})`;
    ctx.fill();
  }
}

let lastTick = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.playing && !state.paused && !state.shotMode) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      syncHud();
      failLevel();
    } else {
      syncHud();
    }
  }
  state.particles = state.particles.filter((p) => now - p.at < 800);
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 950);
  paintPanel(ctxL, false, now);
  paintPanel(ctxR, true, now);
  requestAnimationFrame(frame);
}

// ---------- input ----------

function scenePoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * SCENE_W,
    y: ((event.clientY - box.top) / box.height) * SCENE_H,
  };
}

function handleClick(canvas, isTwin, event) {
  if (!state.playing || state.paused) return;
  const p = scenePoint(canvas, event);
  const hit = level().differences.find((d) =>
    !state.found.has(d.id) && Math.hypot(p.x - d.x, p.y - d.y) <= d.r + 8);
  if (hit) {
    state.found.add(hit.id);
    const gained = 100 * state.combo;
    state.score += gained;
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    playFound(state.combo);
    burst(hit.x, hit.y);
    showToast(`${hit.label}  +${gained}`);
    if (remaining() === 0) {
      syncHud();
      completeLevel();
      return;
    }
  } else {
    state.mistakes += 1;
    state.combo = 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x: p.x, y: p.y, twin: isTwin, at: performance.now() });
    playWrong();
    const panel = canvas.closest('.panel');
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    showToast('Not there — minus 5 seconds');
    if (state.timeLeft <= 0) {
      syncHud();
      failLevel();
      return;
    }
  }
  syncHud();
}

function burst(x, y) {
  const now = performance.now();
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    state.particles.push({
      x, y, vx: Math.cos(a), vy: Math.sin(a) - 0.35, at: now,
    });
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const hidden = level().differences.filter((d) => !state.found.has(d.id));
  if (!hidden.length) return;
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 150);
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  playHint();
  showToast('Hint: look inside the golden ring (−150)');
  syncHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  playClick();
  if (state.paused) {
    showOverlay(`
      <h2>Paused</h2>
      <p>${level().name} — ${remaining()} differences still hiding,
      ${Math.ceil(state.timeLeft)} seconds on the clock.</p>
      <div class="row">
        <button class="primary" data-action="resume">Keep hunting</button>
        <button data-action="restart">Restart level</button>
        <button data-action="map">Levels</button>
      </div>`);
  } else {
    hideOverlay();
  }
  syncHud();
}

// ---------- level endings ----------

function completeLevel() {
  state.playing = false;
  const timeBonus = Math.round(state.timeLeft) * 10;
  state.score += timeBonus;
  const ratio = state.timeLeft / level().seconds;
  const stars = state.mistakes === 0 && ratio > 0.35 ? 3
    : state.mistakes <= 3 && ratio > 0.15 ? 2 : 1;
  const id = level().id;
  state.stars[id] = Math.max(state.stars[id] || 0, stars);
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, state.levelIndex + 2));
  if (state.score > state.best) state.best = state.score;
  store.set('stars', state.stars);
  store.set('unlocked', state.unlocked);
  store.set('best', state.best);
  playWin();
  syncHud();
  const last = state.levelIndex === LEVELS.length - 1;
  const starRow = [1, 2, 3]
    .map((n) => `<span class="${n <= stars ? '' : 'dim'}">★</span>`).join('');
  showOverlay(`
    <h2>${last ? 'Every lantern lit!' : 'Level complete!'}</h2>
    <div class="stars">${starRow}</div>
    <p>You found all ${level().differences.length} differences in ${level().name}
    with ${Math.ceil(state.timeLeft)} seconds to spare.<br>
    Time bonus +${timeBonus} · Best combo ×${state.bestCombo} ·
    Score <strong>${state.score.toLocaleString('en-US')}</strong></p>
    <div class="row">
      ${last
        ? '<button class="primary" data-action="again">Play the campaign again</button>'
        : '<button class="primary" data-action="next">Next level</button>'}
      <button data-action="restart">Replay</button>
      <button data-action="map">Levels</button>
    </div>`);
}

function failLevel() {
  if (!state.playing) return;
  state.playing = false;
  playLose();
  showOverlay(`
    <h2>Out of time</h2>
    <p>${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in
    ${level().name}. The lanterns are still lit — try again.</p>
    <div class="row">
      <button class="primary" data-action="restart">Try again</button>
      <button data-action="map">Levels</button>
    </div>`);
}

// ---------- overlays ----------

function showOverlay(html) {
  overlay.innerHTML = `<div class="card">${html}</div>`;
  overlay.classList.add('show');
}

function hideOverlay() {
  overlay.classList.remove('show');
  overlay.innerHTML = '';
}

function showStart() {
  state.playing = false;
  showOverlay(`
    <h2>Twin Lanterns</h2>
    <p>Two pictures, lit by the same lanterns — but the twin is never quite
    identical. Click every difference you can spot, on either picture,
    before the light runs out.</p>
    <p>Wrong clicks cost 5 seconds. Hints ring a hiding place for 150 points.
    Six scenes await, from a harbor at dawn to a reef full of treasure.</p>
    <div class="row">
      <button class="primary" data-action="start">Start hunting</button>
      <button data-action="map">Choose a level</button>
    </div>`);
}

function showMap() {
  state.playing = false;
  state.paused = false;
  const tiles = LEVELS.map((lv, i) => {
    const locked = i >= state.unlocked;
    const earned = state.stars[lv.id] || 0;
    const starRow = [1, 2, 3]
      .map((n) => (n <= earned ? '★' : '☆')).join('');
    return `
      <button class="level-tile ${locked ? 'locked' : ''}" data-level="${i}" ${locked ? 'disabled' : ''}>
        <div class="num">Level ${i + 1}</div>
        <div class="name">${lv.name}</div>
        <div class="meta">${lv.differences.length} differences · ${Math.floor(lv.seconds / 60)}:${String(lv.seconds % 60).padStart(2, '0')}</div>
        <div class="tile-stars">${locked ? '🔒' : starRow}</div>
      </button>`;
  }).join('');
  showOverlay(`
    <h2>Choose a scene</h2>
    <p>Score so far: <strong>${state.score.toLocaleString('en-US')}</strong></p>
    <div class="level-grid">${tiles}</div>`);
  overlay.querySelectorAll('[data-level]').forEach((tile) => {
    tile.addEventListener('click', () => {
      playClick();
      startLevel(Number(tile.dataset.level));
    });
  });
}

overlay.addEventListener('click', (event) => {
  const action = event.target.dataset && event.target.dataset.action;
  if (!action) return;
  playClick();
  if (action === 'start') startLevel(0, false);
  else if (action === 'again') startLevel(0, false);
  else if (action === 'next') startLevel(state.levelIndex + 1);
  else if (action === 'restart') startLevel(state.levelIndex);
  else if (action === 'resume') togglePause();
  else if (action === 'map') showMap();
});

// ---------- wiring ----------

canvasL.addEventListener('click', (e) => handleClick(canvasL, false, e));
canvasR.addEventListener('click', (e) => handleClick(canvasR, true, e));
$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('restart-btn').addEventListener('click', () => { playClick(); startLevel(state.levelIndex); });
$('map-btn').addEventListener('click', () => { playClick(); showMap(); });
$('sound-btn').addEventListener('click', (event) => {
  const on = !soundEnabled();
  setSoundEnabled(on);
  event.target.textContent = on ? 'Sound on' : 'Sound off';
  event.target.setAttribute('aria-pressed', String(on));
  if (on) playClick();
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'r') startLevel(state.levelIndex);
  else if (key === 'm') showMap();
});

// Screenshot presets (?shot=1..4) freeze a mid-game state for the entry's
// screenshots; normal play never uses them.
function applyShotPreset() {
  const params = new URLSearchParams(location.search);
  const preset = SHOT_PRESETS[params.get('shot')];
  if (!preset) return false;
  state.shotMode = true;
  state.levelIndex = preset.level;
  state.found = new Set(preset.found);
  state.score = preset.score;
  state.combo = preset.combo;
  state.bestCombo = preset.combo;
  state.timeLeft = preset.timeLeft;
  state.hintsLeft = level().hints - (preset.hintOn ? 1 : 0);
  state.playing = true;
  if (preset.hintOn) {
    state.hintId = preset.hintOn;
    state.hintUntil = performance.now() + 60_000;
  }
  hideOverlay();
  syncHud();
  return true;
}

if (!applyShotPreset()) {
  state.timeLeft = level().seconds;
  syncHud();
  showStart();
}
requestAnimationFrame(frame);
