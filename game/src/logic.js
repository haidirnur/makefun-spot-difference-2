// Pure game rules for The Twin Observatory. No DOM, no canvas: the same
// functions drive the browser UI and the headless playthrough tests.

export const DIFFICULTIES = {
  cozy:    { id: 'cozy',    label: 'Cozy',    seconds: 240, hearts: 5, hints: 3, blurb: '4:00 · 5 hearts · 3 hints' },
  classic: { id: 'classic', label: 'Classic', seconds: 180, hearts: 3, hints: 2, blurb: '3:00 · 3 hearts · 2 hints' },
  expert:  { id: 'expert',  label: 'Expert',  seconds: 120, hearts: 2, hints: 1, blurb: '2:00 · 2 hearts · 1 hint' },
};

export const FIND_POINTS = 100;
export const STREAK_STEP = 15;
export const MISS_PENALTY = 25;
export const HINT_COST = 50;
export const TIME_BONUS_PER_SECOND = 5;

// A fresh run through one scene. `scene` only needs its diffs list here.
export function createGame(scene, difficultyId = 'classic') {
  const diff = DIFFICULTIES[difficultyId] ?? DIFFICULTIES.classic;
  return {
    sceneId: scene.id,
    difficulty: diff.id,
    status: 'playing', // playing | paused | won | lost
    found: [],
    total: scene.diffs.length,
    hearts: diff.hearts,
    maxHearts: diff.hearts,
    hintsLeft: diff.hints,
    mistakes: 0,
    streak: 0,
    bestStreak: 0,
    score: 0,
    timeLeft: diff.seconds,
    timeTotal: diff.seconds,
    elapsed: 0,
    hintId: null,
    lastEvent: null,
  };
}

export function remaining(game) {
  return game.total - game.found.length;
}

// Nearest unfound difference whose fair-click radius covers (x, y), or null.
export function diffAt(scene, game, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of scene.diffs) {
    if (game.found.includes(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

// One click on either panel, in scene coordinates. Mutates `game` and
// returns a small event describing what happened, for sound + narration.
export function applyClick(scene, game, x, y) {
  if (game.status !== 'playing') return { type: 'ignored' };
  const hit = diffAt(scene, game, x, y);
  if (hit) {
    game.found.push(hit.id);
    if (game.hintId === hit.id) game.hintId = null;
    const points = FIND_POINTS + game.streak * STREAK_STEP;
    game.score += points;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const event = { type: 'found', diff: hit, points, left: remaining(game) };
    if (remaining(game) === 0) {
      const bonus = Math.ceil(game.timeLeft) * TIME_BONUS_PER_SECOND;
      game.score += bonus;
      game.status = 'won';
      event.type = 'won';
      event.bonus = bonus;
    }
    game.lastEvent = event;
    return event;
  }
  game.mistakes += 1;
  game.hearts -= 1;
  game.streak = 0;
  game.score = Math.max(0, game.score - MISS_PENALTY);
  const event = { type: 'miss', x, y, heartsLeft: game.hearts };
  if (game.hearts <= 0) {
    game.status = 'lost';
    event.type = 'lost';
    event.reason = 'hearts';
  }
  game.lastEvent = event;
  return event;
}

// Spend a hint: rings the first still-hidden difference, at a score cost.
export function useHint(scene, game) {
  if (game.status !== 'playing') return { type: 'ignored' };
  if (game.hintsLeft <= 0) return { type: 'no-hints' };
  const target = scene.diffs.find((d) => !game.found.includes(d.id));
  if (!target) return { type: 'ignored' };
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintId = target.id;
  const event = { type: 'hint', diff: target, hintsLeft: game.hintsLeft };
  game.lastEvent = event;
  return event;
}

// Advance the clock. Returns a timeout event once, when time runs out.
export function tick(game, dtSeconds) {
  if (game.status !== 'playing' || dtSeconds <= 0) return null;
  game.elapsed += dtSeconds;
  game.timeLeft = Math.max(0, game.timeLeft - dtSeconds);
  if (game.timeLeft <= 0) {
    game.status = 'lost';
    const event = { type: 'lost', reason: 'time' };
    game.lastEvent = event;
    return event;
  }
  return null;
}

export function setPaused(game, paused) {
  if (paused && game.status === 'playing') game.status = 'paused';
  if (!paused && game.status === 'paused') game.status = 'playing';
  return game.status;
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Star rating for the victory sheet: speed, accuracy and hints all count.
export function starRating(game) {
  if (game.status !== 'won') return 0;
  let stars = 1;
  if (game.mistakes <= 1 && game.hearts === game.maxHearts) stars += 1;
  if (game.timeLeft >= game.timeTotal * 0.35) stars += 1;
  return stars;
}
