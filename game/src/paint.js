// Canvas painting primitives shared by every scene. All scenes are drawn
// in a fixed 600x450 logical space; the UI scales the canvas to fit.

export const W = 600;
export const H = 450;

// Deterministic pseudo-random stream so both panels (and every reload)
// scatter stars, bubbles and books in exactly the same places.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function rrect(c, x, y, w, h, r, fill) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}

export function circ(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.stroke();
}

export function poly(c, points, fill) {
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function ringStroke(c, x, y, r, stroke, width = 3) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.stroke();
}

// Four-point sparkle star, the observatory's house motif.
export function sparkle(c, x, y, r, fill) {
  poly(c, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y],
           [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28],
           [x - r, y], [x - r * 0.28, y - r * 0.28]], fill);
}

export function starField(c, seed, count, x0, y0, x1, y1, colour = '#ffe9b8') {
  const rand = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0);
    const y = y0 + rand() * (y1 - y0);
    const r = 0.8 + rand() * 1.7;
    c.globalAlpha = 0.45 + rand() * 0.55;
    circ(c, x, y, r, colour);
  }
  c.globalAlpha = 1;
}

export function label(c, text, x, y, size, fill, align = 'center', weight = 700) {
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = fill;
  c.fillText(text, x, y);
}

export function gradient(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

// A hanging lantern: cord, cap, glowing body, tassel.
export function lantern(c, x, y, body, glow = true) {
  line(c, x, y - 34, x, y - 12, 'rgba(20,16,40,0.65)', 2);
  if (glow) {
    const g = c.createRadialGradient(x, y, 2, x, y, 42);
    g.addColorStop(0, 'rgba(255,205,110,0.5)');
    g.addColorStop(1, 'rgba(255,205,110,0)');
    c.fillStyle = g;
    c.fillRect(x - 42, y - 42, 84, 84);
  }
  ell(c, x, y, 13, 16, body);
  ell(c, x, y, 7, 15, 'rgba(255,255,255,0.28)');
  rect(c, x - 6, y - 18, 12, 5, '#3a2c50');
  rect(c, x - 6, y + 13, 12, 5, '#3a2c50');
  line(c, x, y + 18, x, y + 27, '#e8b34b', 3);
}

// A potted plant with a fan of leaves.
export function plant(c, x, y, pot, leaf, scale = 1) {
  const s = scale;
  for (let i = -2; i <= 2; i++) {
    ell(c, x + i * 9 * s, y - 26 * s - (2 - Math.abs(i)) * 7 * s, 7 * s, 17 * s, leaf, i * 0.42);
  }
  poly(c, [[x - 15 * s, y], [x + 15 * s, y], [x + 11 * s, y + 24 * s], [x - 11 * s, y + 24 * s]], pot);
  rect(c, x - 16 * s, y - 5 * s, 32 * s, 7 * s, pot);
}

// A simple seated cat silhouette with tail, ears and a collar dot.
export function cat(c, x, y, body, collar = null, flip = 1) {
  ell(c, x, y, 20, 15, body);
  circ(c, x + 14 * flip, y - 16, 11, body);
  poly(c, [[x + 6 * flip, y - 24], [x + 10 * flip, y - 34], [x + 14 * flip, y - 25]], body);
  poly(c, [[x + 16 * flip, y - 25], [x + 22 * flip, y - 34], [x + 24 * flip, y - 23]], body);
  c.beginPath();
  c.arc(x - 18 * flip, y - 4, 13, flip > 0 ? 2.4 : -0.6, flip > 0 ? 4.4 : 1.4, flip < 0);
  c.strokeStyle = body;
  c.lineWidth = 6;
  c.lineCap = 'round';
  c.stroke();
  circ(c, x + 18 * flip, y - 17, 1.8, '#ffe9b8');
  if (collar) {
    line(c, x + 6 * flip, y - 8, x + 20 * flip, y - 6, collar, 4);
    circ(c, x + 14 * flip, y - 3, 3, '#ffd76a');
  }
}

// A wooden crate with cross braces.
export function crate(c, x, y, w, h, wood = '#9a6a3f', dark = '#7c5330') {
  rect(c, x, y, w, h, wood);
  line(c, x, y, x + w, y + h, dark, 4);
  line(c, x + w, y, x, y + h, dark, 4);
  c.strokeStyle = dark;
  c.lineWidth = 4;
  c.strokeRect(x + 2, y + 2, w - 4, h - 4);
}

// A row of book spines with varied heights and colours.
export function bookRow(c, x, y, count, seed, palette) {
  const rand = rng(seed);
  let cx = x;
  for (let i = 0; i < count; i++) {
    const w = 9 + rand() * 7;
    const h = 34 + rand() * 16;
    rect(c, cx, y - h, w, h, palette[Math.floor(rand() * palette.length)]);
    rect(c, cx + 2, y - h + 5, w - 4, 3, 'rgba(255,240,200,0.75)');
    cx += w + 2;
  }
  return cx;
}
