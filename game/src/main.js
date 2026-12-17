// UI wiring for The Twin Observatory: panels, HUD, overlays, keyboard
// reticle, timer loop and the screenshot staging used for the entry shots.
// All rules live in logic.js; all painting lives in scenes.js.
import { SCENES, TOTAL_DIFFS } from './scenes.js';
import {
  DIFFICULTIES, createGame, applyClick, useHint, tick, setPaused,
  remaining, formatClock, starRating,
} from './logic.js';
import { W, H } from './paint.js';
import {
  setMuted, isMuted, playFound, playMiss, playHint, playWin, playLose, playClick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const panelA = $('panelA');
const panelB = $('panelB');
const ctxA = panelA.getContext('2d');
const ctxB = panelB.getContext('2d');

const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

let sceneIndex = 0;
let difficultyId = 'classic';
let game = null;
let campaignScore = 0;
let scenesCleared = 0;
let missMark = null;      // {x, y, until}
let foundFlash = null;    // {id, until}
let reticle = { panel: 'A', x: W / 2, y: H / 2, visible: false };
let lastFrame = performance.now();
let dirty = true;

const scene = () => SCENES[sceneIndex];

// ------------------------------------------------------------ best score
function bestScore() {
  try { return Number(localStorage.getItem('twin-observatory-best')) || 0; }
  catch { return 0; }
}
function saveBest(score) {
  try {
    if (score > bestScore()) localStorage.setItem('twin-observatory-best', String(score));
  } catch { /* private mode: the hunt goes on without a record */ }
}

// ------------------------------------------------------------ rendering
function drawPanel(ctx, twin, now) {
  scene().paint(ctx, twin);
  if (!game) return;
  // Hint ring: a slow breathing circle on both panels.
  if (game.hintId && game.status === 'playing') {
    const d = scene().diffs.find((x) => x.id === game.hintId);
    if (d) {
      const pulse = shotMode ? 6 : Math.sin(now / 260) * 6;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r + 8 + pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(122,216,200,0.95)';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // Found differences: gold double ring + tick badge, on both panels.
  for (const id of game.found) {
    const d = scene().diffs.find((x) => x.id === id);
    if (!d) continue;
    const pop = foundFlash && foundFlash.id === id && !shotMode
      ? Math.max(0, (foundFlash.until - now) / 450) * 10 : 0;
    const r = Math.max(21, d.r * 0.78) + pop;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(60,40,10,0.75)'; ctx.lineWidth = 2; ctx.stroke();
    const bx = d.x + r * 0.72;
    const by = d.y - r * 0.72;
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#3fa87a'; ctx.fill();
    ctx.strokeStyle = '#fff8e0'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
  }
  // Wrong-click marker.
  if (missMark && now < missMark.until) {
    const a = shotMode ? 1 : (missMark.until - now) / 800;
    ctx.strokeStyle = `rgba(255,90,80,${a})`;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(missMark.x - 14, missMark.y - 14);
    ctx.lineTo(missMark.x + 14, missMark.y + 14);
    ctx.moveTo(missMark.x + 14, missMark.y - 14);
    ctx.lineTo(missMark.x - 14, missMark.y + 14);
    ctx.stroke();
  }
  // Keyboard reticle.
  const isReticlePanel = (twin && reticle.panel === 'B') || (!twin && reticle.panel === 'A');
  if (reticle.visible && isReticlePanel && game.status === 'playing') {
    ctx.beginPath(); ctx.arc(reticle.x, reticle.y, 24, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(reticle.x, reticle.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd76a'; ctx.fill();
    for (const [dx, dy] of [[0, -32], [0, 32], [-32, 0], [32, 0]]) {
      ctx.beginPath();
      ctx.moveTo(reticle.x + dx * 0.75, reticle.y + dy * 0.75);
      ctx.lineTo(reticle.x + dx, reticle.y + dy);
      ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 3.5; ctx.stroke();
    }
  }
}

function render(now = performance.now()) {
  drawPanel(ctxA, false, now);
  drawPanel(ctxB, true, now);
  dirty = false;
}

// The tour strip under the panels: all five scenes, current one lit,
// cleared ones ticked — the campaign at a glance.
const clearedScenes = new Set();
function updateTourStrip() {
  const strip = $('tourStrip');
  strip.innerHTML = '';
  SCENES.forEach((s, i) => {
    const chip = document.createElement('span');
    chip.className = 'tourChip' +
      (i === sceneIndex ? ' current' : clearedScenes.has(i) ? ' cleared' : '');
    chip.textContent = `${clearedScenes.has(i) ? '✓ ' : ''}${i + 1} · ${s.title.replace(/^The /, '')}`;
    strip.appendChild(chip);
  });
}

function say(message) {
  $('status').textContent = message;
  $('liveRegion').textContent = message;
}

function updateHud() {
  if (!game) return;
  $('remainNum').textContent = String(remaining(game));
  $('scoreVal').textContent = String(game.score);
  $('hearts').innerHTML =
    '&#10084;'.repeat(game.hearts) +
    '<span class="off">' + '&#10084;'.repeat(Math.max(0, game.maxHearts - game.hearts)) + '</span>';
  const clock = $('clockVal');
  clock.textContent = formatClock(game.timeLeft);
  clock.classList.toggle('low', game.timeLeft <= 30 && game.status === 'playing');
  const bar = $('timerBar');
  bar.style.width = `${Math.max(0, (game.timeLeft / game.timeTotal) * 100)}%`;
  bar.classList.toggle('low', game.timeLeft <= 30);
  $('hintBtn').textContent = `Hint (${game.hintsLeft})`;
  $('hintBtn').disabled = game.hintsLeft <= 0 || game.status !== 'playing';
  $('pauseBtn').textContent = game.status === 'paused' ? 'Resume' : 'Pause';
  const dots = $('dots');
  dots.innerHTML = '';
  scene().diffs.forEach((d, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (game.found.includes(d.id) ? ' found' : '');
    dot.textContent = game.found.includes(d.id) ? '✓' : String(i + 1);
    dots.appendChild(dot);
  });
}

// ------------------------------------------------------------ game flow
function startScene(index, keepCampaign = true) {
  sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  if (!keepCampaign) { campaignScore = 0; scenesCleared = 0; }
  game = createGame(scene(), difficultyId);
  missMark = null;
  foundFlash = null;
  reticle.visible = false;
  $('sceneSub').textContent = `${scene().title} — ${scene().subtitle}`;
  $('sceneNameA').textContent = `Scene ${sceneIndex + 1} of ${SCENES.length}`;
  $('sceneNameB').textContent = `${scene().diffs.length} differences hidden`;
  $('cover').hidden = true;
  $('endSheet').hidden = true;
  $('pauseSheet').hidden = true;
  updateTourStrip();
  say(`Find ${scene().diffs.length} differences in ${scene().title}. Click either picture.`);
  updateHud();
  dirty = true;
  render();
}

function showEnd() {
  const won = game.status === 'won';
  if (won) {
    campaignScore += game.score;
    scenesCleared += 1;
    clearedScenes.add(sceneIndex);
    updateTourStrip();
    saveBest(game.score);
  }
  $('endTitle').textContent = won
    ? (scenesCleared >= SCENES.length ? 'All five twins solved!' : 'Scene complete!')
    : 'Out of luck this time';
  const stars = starRating(game);
  $('endStars').innerHTML =
    '&#9733;'.repeat(stars) + '<span class="off">' + '&#9733;'.repeat(3 - stars) + '</span>';
  const left = remaining(game);
  $('endStats').innerHTML = won
    ? `All ${game.total} differences found in ${scene().title}.<br>` +
      `Score <b>${game.score}</b> · time left ${formatClock(game.timeLeft)} · ` +
      `best streak ${game.bestStreak} · mistakes ${game.mistakes}<br>` +
      `Campaign: ${scenesCleared} of ${SCENES.length} scenes · ${campaignScore} points · ` +
      `best scene ${bestScore()}`
    : `${left} difference${left === 1 ? '' : 's'} stayed hidden in ${scene().title}.<br>` +
      `Score <b>${game.score}</b> · found ${game.found.length} of ${game.total} · ` +
      `best streak ${game.bestStreak}`;
  $('nextBtn').textContent = won
    ? (sceneIndex + 1 < SCENES.length ? `Next: ${SCENES[sceneIndex + 1].title}` : 'Play the tour again')
    : 'Try this scene again';
  $('endSheet').hidden = false;
  updateHud();
  dirty = true;
  render();
}

// The one click path: mouse, keyboard Enter and screenshot staging all
// arrive here, so a staged shot is a genuinely played position.
function handlePanelClick(x, y) {
  if (!game || game.status !== 'playing') return null;
  const event = applyClick(scene(), game, x, y);
  const now = performance.now();
  if (event.type === 'found' || event.type === 'won') {
    foundFlash = { id: event.diff.id, until: now + 450 };
    if (event.type === 'won') {
      playWin();
      say(`Found it — ${event.diff.label}. That was the last one!`);
      showEnd();
    } else {
      playFound(game.streak);
      say(`Found: ${event.diff.label}. +${event.points} points — ${event.left} to go.`);
    }
  } else if (event.type === 'miss' || event.type === 'lost') {
    missMark = { x, y, until: now + 800 };
    if (event.type === 'lost') {
      playLose();
      say('No hearts left. The twins keep their secrets — this time.');
      showEnd();
    } else {
      playMiss();
      say(`Not there — that costs a heart. ${game.hearts} left.`);
    }
  }
  updateHud();
  dirty = true;
  render();
  return event;
}

function requestHint() {
  if (!game) return;
  const event = useHint(scene(), game);
  if (event.type === 'hint') {
    playHint();
    say(`Hint: something near the dashed ring changed. ${game.hintsLeft} hints left.`);
  } else if (event.type === 'no-hints') {
    say('No hints left — trust your eyes.');
  }
  updateHud();
  dirty = true;
  render();
}

function togglePause(force) {
  if (!game) return;
  const wantPause = force !== undefined ? force : game.status === 'playing';
  setPaused(game, wantPause);
  $('pauseSheet').hidden = game.status !== 'paused';
  if (game.status === 'paused') say('Paused. The clock is holding its breath.');
  updateHud();
  dirty = true;
  render();
}

// ------------------------------------------------------------ input
function panelCoords(canvas, clientX, clientY) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((clientX - box.left) / box.width) * W,
    y: ((clientY - box.top) / box.height) * H,
  };
}
for (const [canvas, which] of [[panelA, 'A'], [panelB, 'B']]) {
  canvas.addEventListener('pointerdown', (ev) => {
    reticle.visible = false;
    reticle.panel = which;
    const { x, y } = panelCoords(canvas, ev.clientX, ev.clientY);
    handlePanelClick(x, y);
  });
}

document.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (!$('cover').hidden || !$('helpSheet').hidden) {
    if (key === 'escape') $('helpSheet').hidden = true;
    return;
  }
  if (!game) return;
  const step = ev.shiftKey ? 42 : 16;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  if (moves[key]) {
    ev.preventDefault();
    reticle.visible = true;
    reticle.x = Math.min(W - 8, Math.max(8, reticle.x + moves[key][0]));
    reticle.y = Math.min(H - 8, Math.max(8, reticle.y + moves[key][1]));
    dirty = true;
    render();
  } else if (key === 'enter' || key === ' ') {
    if (document.activeElement === panelA || document.activeElement === panelB) {
      ev.preventDefault();
      reticle.visible = true;
      handlePanelClick(reticle.x, reticle.y);
    }
  } else if (key === 'tab') {
    reticle.panel = reticle.panel === 'A' ? 'B' : 'A';
    reticle.visible = true;
    dirty = true;
    render();
  } else if (key === 'h') requestHint();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'm') toggleMute();
  else if (key === 'r') startScene(sceneIndex);
});
panelA.addEventListener('focus', () => { reticle.panel = 'A'; });
panelB.addEventListener('focus', () => { reticle.panel = 'B'; });

function toggleMute() {
  const nowMuted = setMuted(!isMuted());
  $('muteBtn').textContent = nowMuted ? 'Sound off' : 'Sound on';
  $('muteBtn').setAttribute('aria-pressed', String(nowMuted));
  if (!nowMuted) playClick();
}

// ------------------------------------------------------------ menus
function buildMenus() {
  const grid = $('sceneGrid');
  SCENES.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sceneBtn' + (i === sceneIndex ? ' active' : '');
    btn.textContent = `${i + 1}. ${s.title.replace(/^The /, '')}`;
    btn.addEventListener('click', () => {
      sceneIndex = i;
      playClick();
      buildMenus();
      previewScene();
    });
    grid.appendChild(btn);
  });
  const row = $('diffRow');
  row.innerHTML = '';
  for (const diff of Object.values(DIFFICULTIES)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'diffBtn' + (diff.id === difficultyId ? ' active' : '');
    btn.innerHTML = `${diff.label}<small>${diff.blurb}</small>`;
    btn.addEventListener('click', () => {
      difficultyId = diff.id;
      playClick();
      buildMenus();
      previewScene();
    });
    row.appendChild(btn);
  }
  $('bestVal').textContent = bestScore() > 0 ? String(bestScore()) : '—';
}

// Behind the cover sheet, the chosen scene waits in both panels.
function previewScene() {
  game = createGame(scene(), difficultyId);
  $('sceneSub').textContent = `${scene().title} — ${scene().subtitle}`;
  $('sceneNameA').textContent = `Scene ${sceneIndex + 1} of ${SCENES.length}`;
  $('sceneNameB').textContent = `${scene().diffs.length} differences hidden`;
  updateTourStrip();
  updateHud();
  render();
}

$('playBtn').addEventListener('click', () => { playClick(); startScene(sceneIndex, false); });
$('hintBtn').addEventListener('click', requestHint);
$('pauseBtn').addEventListener('click', () => togglePause());
$('restartBtn').addEventListener('click', () => { playClick(); startScene(sceneIndex); });
$('muteBtn').addEventListener('click', toggleMute);
$('helpBtn').addEventListener('click', () => { $('helpSheet').hidden = false; });
$('helpCloseBtn').addEventListener('click', () => { $('helpSheet').hidden = true; });
$('resumeBtn').addEventListener('click', () => togglePause(false));
$('pauseMenuBtn').addEventListener('click', () => {
  $('pauseSheet').hidden = true;
  $('cover').hidden = false;
  buildMenus();
  previewScene();
});
$('nextBtn').addEventListener('click', () => {
  playClick();
  if (game && game.status === 'won') startScene(sceneIndex + 1);
  else startScene(sceneIndex);
});
$('againBtn').addEventListener('click', () => { playClick(); startScene(sceneIndex); });
$('menuBtn').addEventListener('click', () => {
  $('endSheet').hidden = true;
  $('cover').hidden = false;
  buildMenus();
  previewScene();
});

// ------------------------------------------------------------ clock loop
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (game && !shotMode) {
    const event = tick(game, dt);
    if (event && event.type === 'lost') {
      playLose();
      say('Time! The remaining differences stay hidden.');
      showEnd();
    } else if (game.status === 'playing') {
      updateHud();
    }
  }
  const animating = game && (game.hintId || (missMark && now < missMark.until) ||
    (foundFlash && now < foundFlash.until));
  if (dirty || animating) render(now);
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------ screenshot staging
// ?shot=mid|reef|hint|victory plays real moves through handlePanelClick,
// then freezes the clock so the render is a plausible mid-game position.
function stageShot(kind) {
  const plans = {
    mid:     { scene: 0, finds: [0, 2, 4], miss: [356, 150], hint: false, seconds: 96 },
    reef:    { scene: 2, finds: [5, 6, 2, 4], miss: null, hint: false, seconds: 121 },
    hint:    { scene: 4, finds: [3, 4], miss: [150, 120], hint: true, seconds: 74 },
    victory: { scene: 3, finds: [0, 1, 2, 3, 4, 5, 6, 7], miss: null, hint: false, seconds: 88 },
    train:   { scene: 1, finds: [5, 3, 1], miss: null, hint: false, seconds: 102 },
  };
  const plan = plans[kind] ?? plans.mid;
  difficultyId = 'classic';
  startScene(plan.scene, false);
  game.timeLeft = plan.seconds;
  for (const i of plan.finds) {
    const d = scene().diffs[i];
    handlePanelClick(d.x, d.y);
  }
  if (plan.miss) handlePanelClick(plan.miss[0], plan.miss[1]);
  if (plan.hint) requestHint();
  game.timeLeft = plan.seconds;
  updateHud();
  render();
  document.title = `shot:${kind}`;
}

// ------------------------------------------------------------ boot
buildMenus();
if (shotMode) {
  stageShot(shotMode);
} else {
  previewScene();
  say(`Five twin scenes, ${TOTAL_DIFFS} differences in all. Pick a scene and press Play.`);
}
requestAnimationFrame(frame);
