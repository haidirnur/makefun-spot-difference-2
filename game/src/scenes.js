// The five hand-painted scenes of The Twin Observatory. Every scene paints
// itself twice: once as the original (twin=false) and once as its near-twin
// (twin=true), where exactly the coded differences below are applied — a
// recoloured band, a hidden cat, a flipped flag. Nothing else moves, so a
// difference a player spots is always one of the listed, clickable spots.
import {
  W, H, rng, rect, rrect, circ, ell, line, poly, ringStroke, sparkle,
  starField, label, gradient, lantern, plant, cat, crate, bookRow,
} from './paint.js';

// ---------------------------------------------------------------- scene 1
function paintObservatory(c, twin) {
  rect(c, 0, 0, W, H, gradient(c, 0, 0, 0, H, [[0, '#23204d'], [0.7, '#2e2a5e'], [1, '#3a3268']]));
  // Dome ribs and hanging star bunting.
  for (let i = 0; i < 7; i++) {
    c.beginPath();
    c.arc(300, 470, 190 + i * 52, Math.PI * 1.08, Math.PI * 1.92);
    c.strokeStyle = 'rgba(150,140,220,0.16)';
    c.lineWidth = 10;
    c.stroke();
  }
  starField(c, 11, 70, 8, 8, 592, 200);
  for (let i = 0; i < 9; i++) {
    const x = 40 + i * 65;
    const y = 26 + Math.sin(i * 1.1) * 8;
    line(c, x - 32, y - 12, x + 32, y - 12, 'rgba(232,179,75,0.5)', 1.5);
    sparkle(c, x, y, 7, i % 2 ? '#ffd76a' : '#9fd8e8');
  }
  // Floorboards and rug.
  rect(c, 0, 398, W, 52, '#4a3560');
  for (let x = 0; x < W; x += 46) line(c, x, 398, x - 14, 450, 'rgba(0,0,0,0.25)', 3);
  ell(c, 300, 424, 215, 24, '#6d3b63');
  ell(c, 300, 424, 175, 17, '#7d4670');
  ell(c, 300, 424, 120, 11, '#8d527c');
  // Arched window with the moon.
  rrect(c, 408, 34, 158, 196, 70, '#141238');
  starField(c, 23, 46, 420, 44, 554, 218);
  circ(c, 492, 92, 30, '#f6ead0');
  circ(c, 482, 84, 6, '#e2d2ae');
  circ(c, 502, 102, 4.5, '#e2d2ae');
  circ(c, 496, 78, 3.5, '#e2d2ae');
  if (twin) circ(c, 508, 84, 26, '#141238'); // difference: crescent moon
  poly(c, [[408, 214], [466, 168], [512, 196], [566, 160], [566, 230], [408, 230]], '#1d1a45');
  c.beginPath(); c.roundRect(408, 34, 158, 196, 70);
  c.strokeStyle = '#c9a45c'; c.lineWidth = 7; c.stroke();
  line(c, 487, 38, 487, 228, '#c9a45c', 5);
  line(c, 412, 140, 562, 140, '#c9a45c', 5);
  rect(c, 398, 228, 178, 10, '#8a6a3a');
  plant(c, 430, 214, '#b0563f', '#4f9e6e', 0.8);
  plant(c, 548, 214, '#4f7fa8', '#5fb27e', 0.7);
  // Star chart pinned to the wall.
  rrect(c, 196, 52, 128, 104, 4, '#efe3c2');
  rrect(c, 196, 52, 128, 104, 4, 'rgba(0,0,0,0)');
  c.strokeStyle = '#b39b62'; c.lineWidth = 3; c.strokeRect(200, 56, 120, 96);
  const chartStars = [[222, 84], [248, 70], [272, 92], [262, 122], [232, 128], [296, 118]];
  for (let i = 0; i < chartStars.length - 1; i++) {
    line(c, chartStars[i][0], chartStars[i][1], chartStars[i + 1][0], chartStars[i + 1][1], '#7a6aa8', 2);
  }
  for (const [x, y] of chartStars) sparkle(c, x, y, 6, '#4a3f7d');
  if (twin) { // difference: an extra charted star joins the constellation
    line(c, 296, 118, 306, 82, '#7a6aa8', 2);
    sparkle(c, 306, 82, 7, '#c0392b');
  }
  circ(c, 206, 60, 4, '#c0392b');
  circ(c, 314, 60, 4, '#c0392b');
  label(c, 'LYRA', 260, 144, 13, '#6a5a34');
  // Wall clock.
  circ(c, 104, 104, 40, '#8a6a3a');
  circ(c, 104, 104, 34, '#f4ead2');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, 104 + Math.cos(a) * 28, 104 + Math.sin(a) * 28,
            104 + Math.cos(a) * 32, 104 + Math.sin(a) * 32, '#5a4a2a', 2.5);
  }
  const hourA = twin ? 2.2 : -0.9; // difference: the clock tells another time
  const minA = twin ? -2.4 : 0.7;
  line(c, 104, 104, 104 + Math.cos(hourA) * 18, 104 + Math.sin(hourA) * 18, '#33305e', 5);
  line(c, 104, 104, 104 + Math.cos(minA) * 27, 104 + Math.sin(minA) * 27, '#33305e', 3.5);
  circ(c, 104, 104, 4, '#c0392b');
  // Bookshelf with three rows, jars and a ladder.
  rect(c, 26, 196, 168, 196, '#5a4028');
  rect(c, 34, 204, 152, 180, '#3d2c1c');
  const palette = ['#a8443a', '#3f7d8c', '#c9a45c', '#5d7a4a', '#7a4a8c', '#b06a3a', '#46609e'];
  bookRow(c, 40, 262, 11, 31, palette);
  bookRow(c, 40, 326, 11, 47, palette);
  bookRow(c, 40, 384, 8, 59, palette);
  rect(c, 34, 264, 152, 7, '#5a4028');
  rect(c, 34, 328, 152, 7, '#5a4028');
  // One tall atlas whose spine changes colour on the twin.
  rect(c, 148, 214, 17, 48, twin ? '#2e8c7a' : '#c0392b');
  rect(c, 150, 220, 13, 4, '#ffe9b8');
  rect(c, 150, 248, 13, 4, '#ffe9b8');
  circ(c, 168, 372, 12, '#9fd8e8');
  rect(c, 160, 382, 16, 4, '#c9a45c');
  for (let i = 0; i < 5; i++) line(c, 214, 210 + i * 40, 240, 210 + i * 40, '#8a6a3a', 5);
  line(c, 212, 196, 212, 398, '#8a6a3a', 6);
  line(c, 242, 196, 242, 398, '#8a6a3a', 6);
  // The great telescope on its tripod.
  line(c, 318, 300, 272, 402, '#6a5a8c', 9);
  line(c, 318, 300, 366, 402, '#6a5a8c', 9);
  line(c, 318, 300, 318, 404, '#574a78', 9);
  circ(c, 318, 296, 17, '#c9a45c');
  c.save();
  c.translate(318, 292);
  c.rotate(-0.62);
  rrect(c, -96, -17, 196, 34, 15, '#3f6d8c');
  rrect(c, -96, -17, 196, 12, 6, 'rgba(255,255,255,0.22)');
  rect(c, 58, -19, 26, 38, twin ? '#8c4a9e' : '#e8b34b'); // difference: brass band turns violet
  rect(c, -70, -19, 16, 38, '#c9a45c');
  ell(c, 102, 0, 9, 19, '#2c4a63');
  ell(c, 102, 0, 5, 13, '#9fd8e8');
  rrect(c, -118, -9, 24, 18, 6, '#2c4a63');
  c.restore();
  sparkle(c, 412, 196, 9, '#fff3c8');
  // Desk with papers, mugs, orrery and the lamp.
  rect(c, 392, 352, 188, 14, '#6a4a2e');
  rect(c, 402, 366, 14, 36, '#54391f');
  rect(c, 556, 366, 14, 36, '#54391f');
  rrect(c, 420, 332, 62, 22, 2, '#efe3c2');
  line(c, 428, 340, 472, 340, '#9a8a68', 2);
  line(c, 428, 347, 462, 347, '#9a8a68', 2);
  rrect(c, 492, 330, 20, 22, 3, '#c0392b');
  c.beginPath(); c.arc(516, 341, 7, -1.2, 1.2); c.strokeStyle = '#c0392b'; c.lineWidth = 4; c.stroke();
  circ(c, 446, 306, 11, '#e8b34b');
  ell(c, 446, 306, 30, 9, 'rgba(0,0,0,0)');
  c.beginPath(); c.ellipse(446, 306, 32, 10, -0.25, 0, Math.PI * 2);
  c.strokeStyle = '#c9a45c'; c.lineWidth = 2.5; c.stroke();
  circ(c, 474, 298, 6, '#7ab8d8');
  circ(c, 420, 314, 5, '#d88a6a');
  line(c, 446, 318, 446, 352, '#8a6a3a', 5);
  // Desk lamp: lit here, dark on the twin.
  line(c, 548, 352, 532, 306, '#33305e', 7);
  poly(c, [[512, 306], [552, 290], [562, 318], [524, 330]], twin ? '#5a5a72' : '#e8b34b');
  if (!twin) {
    const g = c.createRadialGradient(528, 322, 4, 528, 322, 74);
    g.addColorStop(0, 'rgba(255,214,120,0.55)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g;
    c.fillRect(454, 248, 148, 148);
    circ(c, 530, 320, 8, '#ffe9a8');
  }
  // Globe on a stand; its continent changes colour on the twin.
  line(c, 330, 404, 330, 372, '#8a6a3a', 6);
  ell(c, 330, 406, 26, 6, '#6a4a2e');
  circ(c, 330, 338, 34, '#3f7fa8');
  ell(c, 318, 326, 15, 10, twin ? '#c96a8c' : '#5da86e', -0.5);
  ell(c, 344, 352, 11, 8, '#5da86e', 0.4);
  ell(c, 338, 320, 7, 5, '#7ab87e', 0.2);
  c.beginPath(); c.arc(330, 338, 38, 0.5, 2.6);
  c.strokeStyle = '#c9a45c'; c.lineWidth = 4; c.stroke();
  // Scrolls, a stool, hanging lanterns — and the observatory cat.
  rrect(c, 252, 378, 58, 13, 6, '#efe3c2');
  rrect(c, 262, 364, 48, 13, 6, '#e2d2ae');
  line(c, 282, 364, 282, 391, '#c0392b', 4);
  ell(c, 372, 386, 24, 8, '#7a4a8c');
  line(c, 356, 392, 350, 410, '#5a4028', 6);
  line(c, 388, 392, 394, 410, '#5a4028', 6);
  lantern(c, 356, 92, '#d86a4a');
  lantern(c, 64, 168, '#4a9e8c');
  if (!twin) cat(c, 150, 408, '#2c2a4a', '#e8b34b'); // difference: the cat has wandered off
  label(c, 'THE TWIN OBSERVATORY', 300, 436, 15, 'rgba(255,233,184,0.85)');
}

// ---------------------------------------------------------------- scene 2
function paintNightTrain(c, twin) {
  rect(c, 0, 0, W, H, gradient(c, 0, 0, 0, H, [[0, '#4a2f3a'], [1, '#5e3a42']]));
  rect(c, 0, 356, W, 94, '#3a2430');
  for (let x = 0; x < W; x += 60) line(c, x, 356, x + 30, 450, 'rgba(0,0,0,0.3)', 3);
  ell(c, 300, 416, 250, 22, '#7a3a4a');
  ell(c, 300, 416, 205, 16, '#8c4656');
  // Three windows onto the passing night.
  const windows = [52, 226, 400];
  windows.forEach((wx, wi) => {
    rrect(c, wx, 44, 148, 150, 18, '#191436');
    starField(c, 71 + wi * 13, 26, wx + 8, 52, wx + 140, 140);
    poly(c, [[wx, 168], [wx + 44, 122], [wx + 86, 152], [wx + 118, 118], [wx + 148, 146], [wx + 148, 194], [wx, 194]], '#241d4d');
    const trees = twin && wi === 2 ? 3 : 4; // difference: one pine fewer outside
    for (let i = 0; i < trees; i++) {
      const tx = wx + 22 + i * 34;
      poly(c, [[tx, 138], [tx + 11, 168], [tx - 11, 168]], '#12352c');
      rect(c, tx - 2, 168, 4, 10, '#0d2a22');
    }
    if (wi === 0) { circ(c, wx + 112, 78, 17, '#f6ead0'); circ(c, wx + 106, 72, 4, '#e2d2ae'); }
    c.beginPath(); c.roundRect(wx, 44, 148, 150, 18);
    c.strokeStyle = '#c9a45c'; c.lineWidth = 6; c.stroke();
    line(c, wx + 74, 46, wx + 74, 192, '#c9a45c', 4);
    // Curtains; the middle pair changes colour on the twin.
    const curtain = wi === 1 && twin ? '#3f7d8c' : '#a83a4a';
    poly(c, [[wx + 2, 46], [wx + 48, 46], [wx + 32, 152], [wx + 2, 172]], curtain);
    poly(c, [[wx + 146, 46], [wx + 100, 46], [wx + 116, 152], [wx + 146, 172]], curtain);
    rect(c, wx - 4, 38, 156, 8, '#8a6a3a');
  });
  // Luggage rack with suitcases; one strap changes on the twin.
  rect(c, 30, 216, 540, 8, '#8a6a3a');
  const cases = [[52, '#7a4a8c'], [150, '#3f7d8c'], [330, '#b06a3a'], [428, '#5d7a4a']];
  for (const [x, col] of cases) {
    rrect(c, x, 178, 82, 38, 7, col);
    rect(c, x + 12, 178, 8, 38, 'rgba(0,0,0,0.3)');
    rect(c, x + 62, 178, 8, 38, 'rgba(0,0,0,0.3)');
    rrect(c, x + 28, 168, 26, 12, 5, 'rgba(0,0,0,0.35)');
  }
  rect(c, 244, 182, 66, 34, '#a8443a');
  rect(c, 272, 182, twin ? 0 : 9, 34, '#ffd76a'); // difference: the gold strap is gone
  rrect(c, 262, 172, 30, 12, 5, 'rgba(0,0,0,0.35)');
  // Poster on the wall: sun here, moon on the twin.
  rrect(c, 520, 232, 62, 84, 3, '#efe3c2');
  rect(c, 526, 238, 50, 46, twin ? '#23204d' : '#f2c14e');
  if (twin) { circ(c, 556, 258, 13, '#f6ead0'); circ(c, 563, 253, 11, '#23204d'); }
  else { circ(c, 551, 261, 14, '#e8763a'); }
  poly(c, [[526, 284], [544, 266], [560, 278], [576, 264], [576, 284]], '#4a6a8c');
  label(c, 'SEASIDE', 551, 298, 11, '#6a4a2e');
  label(c, 'EXPRESS', 551, 310, 11, '#6a4a2e');
  // Menu board; a dish vanishes from the twin's board.
  rrect(c, 6, 232, 66, 92, 4, '#2c2a3a');
  c.strokeStyle = '#c9a45c'; c.lineWidth = 3; c.strokeRect(9, 235, 60, 86);
  label(c, 'MENU', 39, 250, 13, '#ffd76a');
  const dishes = ['SOUP', 'TROUT', 'PLUM PIE', 'COCOA'];
  dishes.forEach((dish, i) => {
    if (twin && i === 2) return; // difference: plum pie is off the menu
    label(c, dish, 39, 270 + i * 15, 9.5, '#efe3c2');
  });
  // Two dining tables with benches, lamps and passengers.
  for (const tx of [128, 356]) {
    rrect(c, tx - 86, 300, 66, 74, 10, '#6d3b4a');
    rrect(c, tx + 22, 300, 66, 74, 10, '#6d3b4a');
    rect(c, tx - 34, 316, 70, 10, '#efe3c2');
    poly(c, [[tx - 34, 326], [tx + 36, 326], [tx + 28, 356], [tx - 26, 356]], '#e2d2ae');
    line(c, tx + 1, 356, tx + 1, 392, '#54391f', 8);
    ell(c, tx + 1, 394, 26, 6, '#54391f');
    // The right-hand table lamp burns teal on the twin.
    lantern(c, tx + 1, 272, tx > 200 && twin ? '#4a9e8c' : '#e8b34b');
  }
  // Passenger with a hat (left table); the hat changes colour on the twin.
  circ(c, 84, 282, 17, '#e8b48c');
  ell(c, 84, 268, 24, 7, twin ? '#3f7d8c' : '#c0392b');
  rrect(c, 70, 244, 28, 24, 6, twin ? '#3f7d8c' : '#c0392b');
  rrect(c, 62, 298, 46, 52, 12, '#46609e');
  circ(c, 176, 284, 16, '#c98a5e');
  ell(c, 176, 268, 18, 12, '#33305e');
  rrect(c, 154, 300, 44, 50, 12, '#5d7a4a');
  // Right-table passenger reading, plus a cat under the table.
  circ(c, 312, 284, 16, '#e8b48c');
  ell(c, 312, 268, 17, 11, '#7a4a3a');
  rrect(c, 290, 300, 44, 50, 12, '#8c4a9e');
  poly(c, [[330, 306], [356, 296], [356, 326], [330, 334]], '#efe3c2');
  poly(c, [[330, 306], [306, 298], [306, 328], [330, 334]], '#e8dcc0');
  circ(c, 442, 284, 16, '#8a5a3a');
  ell(c, 442, 267, 18, 10, '#191436');
  rrect(c, 420, 300, 44, 50, 12, '#b06a3a');
  cat(c, 300, 404, '#191436', null, -1);
  // Tableware: teapot and cups; one cup is missing on the twin.
  ell(c, 128, 306, 17, 12, '#9fd8e8');
  poly(c, [[143, 302], [158, 294], [146, 310]], '#9fd8e8');
  circ(c, 128, 292, 5, '#7ab8d8');
  rrect(c, 96, 306, 15, 11, 3, '#efe3c2');
  if (!twin) rrect(c, 150, 306, 15, 11, 3, '#efe3c2'); // difference: a cup fewer
  ell(c, 356, 308, 20, 7, '#efe3c2');
  circ(c, 348, 302, 7, '#e8763a');
  circ(c, 362, 301, 7, '#c0392b');
  rrect(c, 386, 304, 15, 12, 3, '#a83a4a');
  // Wall sconces, coat hooks, a scarf and the conductor's bell.
  lantern(c, 212, 252, '#d86a4a');
  lantern(c, 492, 252, '#4a9e8c');
  for (let i = 0; i < 4; i++) circ(c, 118 + i * 26, 238, 4, '#c9a45c');
  poly(c, [[196, 240], [208, 240], [204, 286], [192, 282]], '#3f7d8c');
  circ(c, 486, 344, 13, '#e8b34b');
  rect(c, 480, 328, 12, 8, '#8a6a3a');
  plant(c, 556, 386, '#b0563f', '#4f9e6e', 0.9);
  plant(c, 40, 386, '#4f7fa8', '#5fb27e', 0.9);
  label(c, 'THE NIGHT TRAIN DINER', 300, 436, 15, 'rgba(255,233,184,0.85)');
}

// ---------------------------------------------------------------- scene 3
function fish(c, x, y, body, flip = 1, s = 1) {
  ell(c, x, y, 20 * s, 11 * s, body);
  poly(c, [[x - 18 * s * flip, y], [x - 32 * s * flip, y - 11 * s], [x - 32 * s * flip, y + 11 * s]], body);
  poly(c, [[x - 2 * s, y - 9 * s], [x + 8 * s, y - 16 * s], [x + 10 * s, y - 7 * s]], 'rgba(255,255,255,0.35)');
  circ(c, x + 12 * s * flip, y - 2 * s, 2.6 * s, '#12303e');
  line(c, x + 4 * s * flip, y - 8 * s, x + 4 * s * flip, y + 8 * s, 'rgba(255,255,255,0.5)', 3 * s);
}

function paintPostOffice(c, twin) {
  rect(c, 0, 0, W, H, gradient(c, 0, 0, 0, H, [[0, '#7fc8d8'], [0.55, '#3f8ca8'], [1, '#256a8c']]));
  // Light rays from the surface.
  for (let i = 0; i < 5; i++) {
    poly(c, [[60 + i * 120, 0], [110 + i * 120, 0], [70 + i * 120, 300], [10 + i * 120, 300]],
      'rgba(255,255,230,0.10)');
  }
  // Sandy floor, shells and pebbles.
  poly(c, [[0, 392], [150, 376], [330, 390], [470, 374], [600, 388], [600, 450], [0, 450]], '#e8d8a8');
  const rand = rng(97);
  for (let i = 0; i < 40; i++) {
    ell(c, rand() * 600, 392 + rand() * 50, 3 + rand() * 6, 2 + rand() * 3,
      ['#d8c48c', '#f2e4bc', '#c9b078'][i % 3]);
  }
  for (const [x, y] of [[70, 420], [520, 428], [300, 434], [430, 414]]) {
    c.beginPath(); c.arc(x, y, 11, Math.PI, 0);
    c.fillStyle = '#f2c8c8'; c.fill();
    for (let i = -2; i <= 2; i++) line(c, x, y, x + i * 5, y - 10, '#d89aa8', 2);
  }
  // Coral towers and seaweed forests at the edges.
  for (const baseX of [26, 566]) {
    for (let i = 0; i < 6; i++) {
      const x = baseX + (i % 3 - 1) * 16;
      const hgt = 60 + (i * 37) % 90;
      line(c, x, 404, x + (i % 2 ? 10 : -10), 404 - hgt, i % 2 ? '#e87a8c' : '#d85a6a', 9);
      circ(c, x + (i % 2 ? 10 : -10), 404 - hgt, 8, '#f2a0ae');
    }
  }
  for (let i = 0; i < 12; i++) {
    const x = 66 + i * 42;
    if (x > 150 && x < 450) continue;
    c.beginPath();
    c.moveTo(x, 408);
    c.quadraticCurveTo(x + 14, 350, x - 4, 296 - (i % 3) * 22);
    c.strokeStyle = i % 2 ? '#2e8c6a' : '#3fa87a';
    c.lineWidth = 8;
    c.lineCap = 'round';
    c.stroke();
  }
  // The post office itself: a shell-roofed cottage.
  rrect(c, 168, 196, 264, 196, 14, '#f2e4c8');
  rect(c, 168, 196, 264, 18, '#e2d0a8');
  for (let x = 182; x < 424; x += 30) line(c, x, 220, x, 388, 'rgba(160,130,80,0.25)', 3);
  poly(c, [[148, 204], [300, 108], [452, 204]], '#c95a6a');
  poly(c, [[176, 196], [300, 124], [424, 196]], '#d86a7a');
  for (let i = 0; i < 7; i++) {
    c.beginPath();
    c.arc(196 + i * 35, 196 - Math.abs(i - 3) * -6, 17, Math.PI, 0);
    c.fillStyle = i % 2 ? '#e87a8c' : '#d85a6a';
    c.fill();
  }
  // Sign over the door; its stamp emblem changes shape on the twin.
  rrect(c, 216, 158, 168, 40, 8, '#256a8c');
  c.strokeStyle = '#ffd76a'; c.lineWidth = 3; c.strokeRect(220, 162, 160, 32);
  label(c, 'REEF POST', 306, 179, 21, '#ffe9b8');
  if (twin) sparkle(c, 238, 178, 10, '#ffd76a'); // difference: star stamp, not a shell
  else {
    c.beginPath(); c.arc(238, 184, 10, Math.PI, 0);
    c.fillStyle = '#ffd76a'; c.fill();
    for (let i = -2; i <= 2; i++) line(c, 238, 184, 238 + i * 4.5, 176, '#c9a45c', 2);
  }
  // Door, round window, lanterns.
  rrect(c, 272, 292, 56, 100, 24, '#7a4a3a');
  rrect(c, 280, 302, 40, 82, 18, '#8c5a44');
  circ(c, 318, 346, 5, '#ffd76a');
  circ(c, 300, 258, 27, '#bfe8f2');
  ringStroke(c, 300, 258, 27, '#c9a45c', 6);
  line(c, 273, 258, 327, 258, '#c9a45c', 4);
  line(c, 300, 231, 300, 285, '#c9a45c', 4);
  lantern(c, 196, 246, '#e8b34b');
  lantern(c, 404, 246, twin ? '#7ab8e8' : '#e86a8c'); // difference: lantern colour
  // Octopus clerk at the counter window; its hat changes on the twin.
  rrect(c, 186, 288, 66, 62, 8, '#bfe8f2');
  c.strokeStyle = '#8a6a3a'; c.lineWidth = 5; c.strokeRect(186, 288, 66, 62);
  circ(c, 219, 316, 21, '#b06ab8');
  for (let i = -2; i <= 2; i++) {
    c.beginPath();
    c.moveTo(219 + i * 9, 334);
    c.quadraticCurveTo(219 + i * 13, 348, 219 + i * 10, 356);
    c.strokeStyle = '#b06ab8'; c.lineWidth = 7; c.lineCap = 'round'; c.stroke();
  }
  circ(c, 211, 312, 3.4, '#241436');
  circ(c, 227, 312, 3.4, '#241436');
  c.beginPath(); c.arc(219, 322, 7, 0.3, Math.PI - 0.3);
  c.strokeStyle = '#241436'; c.lineWidth = 2.5; c.stroke();
  if (twin) { // difference: a captain's cap instead of the post cap
    ell(c, 219, 296, 22, 8, '#f4ead2');
    rrect(c, 202, 280, 34, 17, 7, '#f4ead2');
    rect(c, 202, 291, 34, 6, '#256a8c');
  } else {
    ell(c, 219, 297, 21, 7, '#256a8c');
    rrect(c, 204, 282, 30, 16, 6, '#2e7ca8');
    circ(c, 219, 290, 5, '#ffd76a');
  }
  rect(c, 180, 350, 78, 10, '#8a6a3a');
  // Parcels stacked by the door; one ribbon changes colour on the twin.
  const parcels = [[352, 356, 52, 36, '#d8b078'], [358, 324, 42, 32, '#c9a468'], [410, 364, 44, 28, '#e2c088']];
  parcels.forEach(([x, y, w, h, col], i) => {
    rect(c, x, y, w, h, col);
    const ribbon = i === 1 && twin ? '#3fa87a' : '#c0392b';
    rect(c, x + w / 2 - 4, y, 8, h, ribbon);
    rect(c, x, y + h / 2 - 4, w, 8, ribbon);
    rrect(c, x + 6, y + 5, 16, 11, 2, '#f8f2e0');
  });
  // The big red mailbox; its flag flips down on the twin.
  rect(c, 486, 330, 10, 62, '#5a4a3a');
  rrect(c, 458, 282, 66, 52, 22, '#c0392b');
  rect(c, 458, 306, 66, 6, '#96281b');
  rrect(c, 472, 292, 38, 8, 4, '#7a1f16');
  label(c, 'MAIL', 491, 322, 13, '#ffe9b8');
  if (twin) { rect(c, 520, 300, 7, 34, '#e8b34b'); rect(c, 520, 300, 20, 13, '#e8b34b'); }
  else { rect(c, 520, 262, 7, 36, '#e8b34b'); rect(c, 520, 262, 20, 13, '#e8b34b'); }
  // Turtle postman swimming in; its shell pattern changes on the twin.
  ell(c, 96, 128, 42, 27, '#4a8c6a');
  ell(c, 96, 122, 34, 21, '#5da87e');
  circ(c, 142, 122, 13, '#7ab87e');
  circ(c, 146, 118, 2.6, '#12303e');
  ell(c, 66, 152, 16, 8, '#7ab87e', 0.7);
  ell(c, 122, 154, 16, 8, '#7ab87e', -0.6);
  if (twin) { // difference: spots instead of shell plates
    for (const [x, y] of [[82, 114], [104, 108], [116, 126], [88, 132], [100, 122]]) {
      circ(c, x, y, 6, '#2e6a4a');
    }
  } else {
    for (const [x, y] of [[82, 116], [104, 112], [112, 130], [86, 132]]) {
      poly(c, [[x, y - 9], [x + 9, y - 4], [x + 9, y + 6], [x, y + 10], [x - 9, y + 6], [x - 9, y - 4]], '#3f7a58');
    }
  }
  rrect(c, 78, 84, 38, 26, 4, '#f8f2e0');
  poly(c, [[78, 84], [97, 98], [116, 84]], '#e2d2ae');
  rect(c, 104, 88, 8, 10, '#e87a8c');
  // Fish traffic; the lead fish changes colour on the twin.
  fish(c, 470, 92, twin ? '#b06ab8' : '#e8a03a', -1, 1.05);
  fish(c, 524, 132, '#e86a8c', -1, 0.85);
  fish(c, 438, 140, '#7ab8e8', -1, 0.75);
  fish(c, 92, 226, '#e8c84a', 1, 0.9);
  fish(c, 140, 262, '#7ad8c8', 1, 0.7);
  fish(c, 516, 216, '#f28c5a', -1, 0.8);
  // Bubble trails; the twin has a longer trail by the mailbox.
  const bubbleTrail = (x, y, n, seed) => {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const bx = x + (r() - 0.5) * 22;
      const by = y - i * 17;
      ringStroke(c, bx, by, 3.5 + r() * 4.5, 'rgba(255,255,255,0.75)', 1.8);
      circ(c, bx - 2, by - 2, 1.4, 'rgba(255,255,255,0.9)');
    }
  };
  bubbleTrail(150, 330, 6, 5);
  bubbleTrail(446, 300, 5, 9);
  bubbleTrail(540, 262, twin ? 9 : 5, 13); // difference: more bubbles rise
  bubbleTrail(70, 180, 4, 17);
  // Starfish and a treasure of stamps on the sand.
  for (const [x, y, col] of [[150, 422, '#e88a5a'], [468, 424, '#e86a8c']]) {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      ell(c, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 11, 5.5, col, a);
    }
    circ(c, x, y, 6, col);
  }
  label(c, 'THE REEF POST OFFICE', 300, 436, 15, 'rgba(255,248,220,0.92)');
}

// ---------------------------------------------------------------- scene 4
function paintGreenhouse(c, twin) {
  rect(c, 0, 0, W, H, gradient(c, 0, 0, 0, H, [[0, '#f6d9a8'], [0.6, '#f2c48c'], [1, '#e8a878']]));
  // City skyline beyond the glass.
  const skyline = [[0, 150, 64], [58, 110, 52], [104, 170, 70], [430, 128, 58], [482, 168, 66], [542, 116, 58]];
  for (const [x, y, w] of skyline) {
    rect(c, x, y, w, 300 - y, 'rgba(122,90,110,0.55)');
    const r = rng(x + 3);
    for (let i = 0; i < 14; i++) {
      rect(c, x + 6 + r() * (w - 14), y + 10 + r() * (280 - y), 6, 8,
        r() > 0.5 ? 'rgba(255,220,150,0.85)' : 'rgba(90,64,84,0.6)');
    }
  }
  circ(c, 516, 66, 30, '#fff0c0');
  circ(c, 516, 66, 22, '#ffd76a');
  // Glasshouse frame and panes.
  poly(c, [[70, 150], [300, 44], [530, 150], [530, 402], [70, 402]], 'rgba(210,240,235,0.34)');
  for (let i = 0; i <= 6; i++) {
    const x = 70 + i * 76.6;
    line(c, x, 150 - Math.abs(i - 3) * -0 + (i === 3 ? -106 : Math.abs(i - 3) === 1 ? -70 : Math.abs(i - 3) === 2 ? -35 : 0), x, 402, '#4a6a5e', 5);
  }
  line(c, 70, 150, 300, 44, '#4a6a5e', 7);
  line(c, 300, 44, 530, 150, '#4a6a5e', 7);
  line(c, 70, 150, 530, 150, '#4a6a5e', 5);
  line(c, 70, 268, 530, 268, 'rgba(74,106,94,0.7)', 4);
  line(c, 70, 402, 530, 402, '#4a6a5e', 7);
  line(c, 70, 150, 70, 402, '#4a6a5e', 6);
  line(c, 530, 150, 530, 402, '#4a6a5e', 6);
  circ(c, 300, 44, 9, '#c9a45c');
  // One cracked pane on the twin.
  if (twin) {
    line(c, 448, 196, 472, 224, 'rgba(255,255,255,0.95)', 2.5);
    line(c, 472, 224, 492, 208, 'rgba(255,255,255,0.95)', 2.5);
    line(c, 472, 224, 466, 252, 'rgba(255,255,255,0.95)', 2.5);
    line(c, 472, 224, 446, 238, 'rgba(255,255,255,0.95)', 2);
    circ(c, 472, 224, 3.5, 'rgba(255,255,255,0.95)');
  }
  // Terracotta floor tiles.
  rect(c, 0, 402, W, 48, '#b06a4a');
  for (let x = 0; x < W; x += 50) line(c, x, 402, x - 12, 450, 'rgba(90,44,26,0.5)', 3);
  line(c, 0, 426, W, 426, 'rgba(90,44,26,0.5)', 3);
  // String lights; one bulb changes colour on the twin.
  for (let i = 0; i < 11; i++) {
    const x = 92 + i * 42;
    const y = 168 + Math.sin(i * 0.9) * 12;
    if (i > 0) line(c, x - 42, 168 + Math.sin((i - 1) * 0.9) * 12, x, y, 'rgba(60,44,40,0.7)', 2);
    const bulb = i === 5 && twin ? '#7ab8e8' : ['#ffd76a', '#f28c5a', '#f2a0ae'][i % 3];
    circ(c, x, y + 9, 6.5, bulb);
    circ(c, x - 2, y + 7, 2, 'rgba(255,255,255,0.85)');
  }
  // Potting bench with tools, seed packets and a teapot.
  rect(c, 96, 330, 196, 12, '#8a6a3a');
  rect(c, 106, 342, 12, 58, '#6a4a2e');
  rect(c, 268, 342, 12, 58, '#6a4a2e');
  rect(c, 96, 372, 196, 8, '#7a5a34');
  plant(c, 130, 312, '#b0563f', '#4f9e6e', 0.85);
  plant(c, 176, 316, twin ? '#7a4a8c' : '#4f7fa8', '#5fb27e', 0.75); // difference: pot colour
  plant(c, 252, 310, '#c9a45c', '#3f8c5a', 0.9);
  for (let i = 0; i < 4; i++) {
    rrect(c, 196 + i * 17, 300, 14, 24, 2, ['#e8c84a', '#e87a8c', '#7ad8c8', '#f28c5a'][i]);
    circ(c, 203 + i * 17, 310, 4, 'rgba(255,255,255,0.8)');
  }
  ell(c, 140, 362, 17, 12, '#9fd8e8');
  poly(c, [[155, 358], [170, 350], [157, 366]], '#9fd8e8');
  circ(c, 140, 348, 5, '#7ab8d8');
  crate(c, 196, 352, 52, 44);
  crate(c, 120, 386, 44, 34, '#a87a4a', '#8a6238');
  // Sunflowers; the twin grows one fewer head.
  const sunflowers = twin ? [[356, 196], [404, 168]] : [[356, 196], [404, 168], [448, 204]];
  for (const [x, y] of sunflowers) {
    line(c, x, 402, x, y + 16, '#3f7a44', 6);
    ell(c, x - 16, y + 74, 17, 8, '#4f9e5e', -0.6);
    ell(c, x + 16, y + 104, 17, 8, '#4f9e5e', 0.6);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ell(c, x + Math.cos(a) * 21, y + Math.sin(a) * 21, 12, 6, '#f2c14e', a);
    }
    circ(c, x, y, 16, '#6a4a2e');
    const r = rng(x);
    for (let i = 0; i < 16; i++) circ(c, x - 11 + r() * 22, y - 11 + r() * 22, 1.8, '#4a3018');
  }
  if (twin) line(c, 448, 402, 448, 300, '#3f7a44', 6); // the headless stalk remains
  // Tomato vine on a trellis; one tomato is still green on the twin.
  for (let i = 0; i < 4; i++) line(c, 470 + i * 16, 250, 470 + i * 16, 402, '#8a6a3a', 4);
  for (let i = 0; i < 5; i++) line(c, 464, 262 + i * 34, 524, 262 + i * 34, '#8a6a3a', 4);
  const vineRand = rng(41);
  for (let i = 0; i < 26; i++) {
    ell(c, 466 + vineRand() * 58, 252 + vineRand() * 140, 11, 7,
      i % 2 ? '#4f9e5e' : '#3f8c4e', vineRand() * 2);
  }
  const tomatoes = [[482, 292], [508, 322], [488, 356], [514, 276]];
  tomatoes.forEach(([x, y], i) => {
    circ(c, x, y, 10, i === 1 && twin ? '#8cc86a' : '#d84a3a'); // difference: unripe tomato
    poly(c, [[x - 6, y - 8], [x + 6, y - 8], [x, y - 14]], '#3f7a44');
    circ(c, x - 3, y - 3, 2.6, 'rgba(255,255,255,0.7)');
  });
  // Watering can, flipped on the twin.
  const canFlip = twin ? -1 : 1;
  rrect(c, 306, 362, 46, 34, 8, '#3f8c7a');
  poly(c, [[306 + (canFlip > 0 ? 0 : 46), 368],
           [306 + (canFlip > 0 ? -30 : 76), 348],
           [306 + (canFlip > 0 ? -24 : 70), 340],
           [306 + (canFlip > 0 ? 4 : 42), 358]], '#357a68');
  circ(c, 306 + (canFlip > 0 ? -27 : 73), 344, 8, '#2e6a5a');
  c.beginPath();
  c.arc(329, 362, 17, Math.PI, 0);
  c.strokeStyle = '#357a68'; c.lineWidth = 6; c.stroke();
  // Beehive with bees; the twin has two extra bees.
  for (let i = 0; i < 4; i++) rrect(c, 84 + i * 3, 238 + i * 17, 62 - i * 6, 16, 7, ['#e8b34b', '#dda03a'][i % 2]);
  ell(c, 115, 292, 10, 7, '#6a4a2e');
  rect(c, 92, 306, 8, 26, '#8a6a3a');
  rect(c, 130, 306, 8, 26, '#8a6a3a');
  const beeCount = twin ? 6 : 4; // difference: more bees about
  const beeSpots = [[160, 232], [176, 262], [146, 286], [188, 238], [164, 306], [198, 282]];
  for (let i = 0; i < beeCount; i++) {
    const [x, y] = beeSpots[i];
    ell(c, x, y, 8, 6, '#f2c14e');
    line(c, x - 2, y - 5, x - 2, y + 5, '#33305e', 3);
    line(c, x + 3, y - 5, x + 3, y + 5, '#33305e', 3);
    ell(c, x, y - 8, 7, 3.5, 'rgba(255,255,255,0.75)', -0.4);
  }
  // Bench, cushion, hanging baskets and the greenhouse cat.
  rect(c, 368, 356, 104, 10, '#8a6a3a');
  rect(c, 376, 366, 10, 34, '#6a4a2e');
  rect(c, 454, 366, 10, 34, '#6a4a2e');
  rrect(c, 384, 338, 52, 18, 8, '#a83a4a');
  rrect(c, 392, 342, 36, 6, 3, 'rgba(255,255,255,0.35)');
  for (const hx of [150, 452]) {
    line(c, hx, 150, hx, 196, '#4a6a5e', 3);
    plant(c, hx, 214, '#b0563f', '#5fb27e', 0.8);
  }
  cat(c, 410, 392, '#e88a4a', twin ? '#3f7d8c' : '#c0392b', -1); // difference: collar colour
  plant(c, 540, 384, '#b0563f', '#4f9e6e', 1.0);
  plant(c, 48, 384, '#4f7fa8', '#5fb27e', 1.0);
  label(c, 'THE ROOFTOP GREENHOUSE', 300, 436, 15, 'rgba(90,44,26,0.9)');
}

// ---------------------------------------------------------------- scene 5
function paintHarbour(c, twin) {
  rect(c, 0, 0, W, H, gradient(c, 0, 0, 0, H, [[0, '#1d2450'], [0.62, '#2c3568'], [1, '#3a4478']]));
  starField(c, 131, 90, 6, 6, 594, 190);
  circ(c, 74, 62, 24, '#f6ead0');
  circ(c, 66, 55, 5, '#e2d2ae');
  circ(c, 84, 70, 4, '#e2d2ae');
  // Lighthouse on the point; its beam sweeps the other way on the twin.
  poly(c, [[0, 300], [120, 268], [168, 300], [168, 340], [0, 340]], '#232048');
  poly(c, [[66, 272], [78, 150], [102, 150], [114, 272]], '#f2e4c8');
  poly(c, [[72, 232], [108, 232], [111, 262], [69, 262]], '#c0392b');
  poly(c, [[76, 186], [104, 186], [106, 210], [74, 210]], '#c0392b');
  rrect(c, 74, 126, 32, 26, 4, '#33305e');
  circ(c, 90, 139, 10, '#ffe9a8');
  poly(c, [[68, 128], [90, 106], [112, 128]], '#c0392b');
  if (twin) poly(c, [[98, 132], [330, 196], [330, 246], [98, 148]], 'rgba(255,233,168,0.20)');
  else poly(c, [[82, 132], [330, 66], [330, 116], [82, 148]], 'rgba(255,233,168,0.20)');
  // Sea with moon glitter and a fishing boat; its sail changes on the twin.
  rect(c, 0, 300, W, 62, '#1d3a63');
  const seaRand = rng(151);
  for (let i = 0; i < 46; i++) {
    const gx = seaRand() * 570;
    const gy = 306 + seaRand() * 50;
    line(c, gx, gy, gx + 14 + seaRand() * 26, gy, 'rgba(159,216,232,0.35)', 2.5);
  }
  for (let i = 0; i < 20; i++) {
    const y = 306 + i * 2.8;
    line(c, 56 + seaRand() * 36, y, 66 + seaRand() * 36, y, 'rgba(246,234,208,0.55)', 2.5);
  }
  poly(c, [[408, 330], [500, 330], [482, 352], [424, 352]], '#7a4a3a');
  rect(c, 450, 258, 6, 74, '#5a4028');
  poly(c, [[458, 262], [458, 326], [496, 326]], twin ? '#7ab8e8' : '#f2e4c8');
  poly(c, [[448, 270], [448, 326], [420, 326]], '#e2d2ae');
  lantern(c, 453, 250, '#e8b34b');
  circ(c, 438, 340, 5, '#ffe9b8');
  circ(c, 462, 340, 5, '#ffe9b8');
  // Gulls; one fewer wheels over the harbour on the twin.
  const gulls = twin ? [[210, 84], [262, 62], [330, 96]] : [[210, 84], [262, 62], [330, 96], [382, 70]];
  for (const [x, y] of gulls) {
    c.beginPath(); c.arc(x - 11, y, 11, Math.PI * 1.15, Math.PI * 1.95);
    c.strokeStyle = '#e8ecf4'; c.lineWidth = 3.5; c.lineCap = 'round'; c.stroke();
    c.beginPath(); c.arc(x + 11, y, 11, Math.PI * 1.05, Math.PI * 1.85);
    c.strokeStyle = '#e8ecf4'; c.lineWidth = 3.5; c.stroke();
  }
  // Quay.
  rect(c, 0, 362, W, 88, '#4a3a52');
  for (let x = 0; x < W; x += 54) line(c, x, 362, x - 16, 450, 'rgba(0,0,0,0.3)', 3);
  line(c, 0, 404, W, 404, 'rgba(0,0,0,0.3)', 3);
  // Two market stalls with striped awnings; one stripe colour swaps.
  const stall = (x, stripeA, stripeB, sign) => {
    rect(c, x, 292, 8, 104, '#6a4a2e');
    rect(c, x + 150, 292, 8, 104, '#6a4a2e');
    rect(c, x - 6, 344, 170, 12, '#8a6a3a');
    rect(c, x - 6, 356, 170, 40, '#5a4028');
    for (let i = 0; i < 8; i++) {
      poly(c, [[x - 12 + i * 23, 252], [x + 11 + i * 23, 252],
               [x + 5 + i * 23, 292], [x - 18 + i * 23, 292]], i % 2 ? stripeA : stripeB);
      circ(c, x - 6 + i * 23, 294, 10, i % 2 ? stripeA : stripeB);
    }
    rrect(c, x + 34, 306, 90, 26, 5, '#2c2a4a');
    label(c, sign, x + 79, 320, 15, '#ffd76a');
  };
  stall(56, '#c0392b', '#f2e4c8', 'ORANGES');
  stall(356, twin ? '#3f7d8c' : '#7a4a8c', '#f2e4c8', 'LANTERNS'); // difference: awning stripes
  // Orange crates; the top crate holds fewer oranges on the twin.
  crate(c, 76, 356, 56, 42);
  crate(c, 140, 362, 50, 36, '#a87a4a', '#8a6238');
  const oranges = twin ? 5 : 7;
  const orangeSpots = [[88, 352], [106, 348], [124, 352], [97, 338], [115, 336], [88, 336], [124, 338]];
  for (let i = 0; i < oranges; i++) {
    circ(c, orangeSpots[i][0], orangeSpots[i][1], 10, '#e88a3a');
    circ(c, orangeSpots[i][0] - 3, orangeSpots[i][1] - 3, 3, 'rgba(255,255,255,0.55)');
    ell(c, orangeSpots[i][0] + 3, orangeSpots[i][1] - 10, 6, 3, '#4f9e5e', -0.5);
  }
  for (let i = 0; i < 5; i++) {
    circ(c, 152 + (i % 3) * 17, 356 - Math.floor(i / 3) * 15, 9, '#f2a03a');
  }
  // Lantern stall goods; one lantern shape changes on the twin.
  const goods = [[384, '#e86a8c'], [420, '#e8b34b'], [456, '#4a9e8c'], [492, '#7ab8e8']];
  goods.forEach(([x, col], i) => {
    if (i === 2 && twin) {
      poly(c, [[x, 330], [x + 14, 352], [x, 374], [x - 14, 352]], col); // diamond lantern
      line(c, x, 318, x, 330, 'rgba(20,16,40,0.65)', 2);
    } else {
      lantern(c, x, 352, col);
    }
  });
  // Barrels; one barrel band is missing on the twin.
  for (const bx of [238, 282]) {
    rrect(c, bx, 352, 40, 52, 12, '#8a6238');
    ell(c, bx + 20, 354, 20, 6, '#a87a4a');
    line(c, bx + 2, 368, bx + 38, 368, '#5a4028', 5);
    if (!(twin && bx === 282)) line(c, bx + 2, 390, bx + 38, 390, '#5a4028', 5);
  }
  // Bunting between the stalls; its flag pattern changes on the twin.
  for (let i = 0; i < 9; i++) {
    const x = 226 + i * 21;
    const y = 238 + Math.sin(i * 0.75) * 10;
    if (i > 0) line(c, x - 21, 238 + Math.sin((i - 1) * 0.75) * 10, x, y, 'rgba(240,230,200,0.6)', 2);
    const flag = twin ? (i % 2 ? '#ffd76a' : '#e86a8c') : ['#e86a8c', '#ffd76a', '#7ad8c8'][i % 3];
    poly(c, [[x - 8, y], [x + 8, y], [x, y + 20]], flag);
  }
  // String lights, a sleeping harbour cat and stacked fish boxes.
  lantern(c, 120, 150, '#e86a8c');
  lantern(c, 300, 168, '#e8b34b');
  lantern(c, 492, 150, '#4a9e8c');
  crate(c, 516, 386, 58, 40, '#7a8ca8', '#5a6a84');
  crate(c, 524, 350, 48, 36, '#8ca0bc', '#6a7c96');
  for (let i = 0; i < 3; i++) fish(c, 540, 342 - i * 4, '#b8d8e8', i % 2 ? -1 : 1, 0.62);
  cat(c, 330, 414, '#2c2a4a', '#e86a8c');
  plant(c, 36, 398, '#b0563f', '#4f9e6e', 0.9);
  label(c, 'THE HARBOUR NIGHT MARKET', 300, 436, 15, 'rgba(255,233,184,0.88)');
}

// ---------------------------------------------------------------- registry
// Click centres sit on the changed prop itself; radii are generous enough
// for a fair click but small enough that neighbouring props stay distinct.
export const SCENES = [
  {
    id: 'observatory',
    title: 'The Twin Observatory',
    subtitle: 'Two domes, one moonlit night',
    paint: paintObservatory,
    diffs: [
      { id: 'moon', x: 492, y: 92, r: 36, label: 'the moon turned crescent' },
      { id: 'chart-star', x: 306, y: 82, r: 28, label: 'a new star joined the chart' },
      { id: 'clock', x: 104, y: 104, r: 38, label: 'the clock tells another time' },
      { id: 'atlas', x: 156, y: 238, r: 30, label: 'the red atlas turned teal' },
      { id: 'telescope-band', x: 372, y: 256, r: 34, label: 'the telescope band turned violet' },
      { id: 'lamp', x: 536, y: 308, r: 36, label: 'the desk lamp went dark' },
      { id: 'globe', x: 318, y: 326, r: 32, label: 'a continent changed colour' },
      { id: 'cat', x: 150, y: 404, r: 36, label: 'the observatory cat wandered off' },
    ],
  },
  {
    id: 'night-train',
    title: 'The Night Train Diner',
    subtitle: 'Supper service, somewhere past midnight',
    paint: paintNightTrain,
    diffs: [
      { id: 'pines', x: 524, y: 152, r: 34, label: 'a pine tree is missing outside' },
      { id: 'curtains', x: 300, y: 110, r: 46, label: 'the middle curtains changed colour' },
      { id: 'suitcase-strap', x: 277, y: 199, r: 30, label: 'the gold suitcase strap is gone' },
      { id: 'poster', x: 551, y: 261, r: 32, label: 'the poster sun became a moon' },
      { id: 'menu', x: 39, y: 300, r: 30, label: 'plum pie left the menu' },
      { id: 'hat', x: 84, y: 258, r: 32, label: 'her hat changed colour' },
      { id: 'cup', x: 158, y: 312, r: 28, label: 'a teacup is missing' },
      { id: 'lamp-shade', x: 357, y: 272, r: 30, label: 'the table lamp burns teal now' },
    ],
  },
  {
    id: 'reef-post',
    title: 'The Reef Post Office',
    subtitle: 'Letters delivered by turtle, daily',
    paint: paintPostOffice,
    diffs: [
      { id: 'stamp', x: 238, y: 178, r: 28, label: 'the sign stamp changed shape' },
      { id: 'lantern', x: 404, y: 246, r: 32, label: 'a lantern changed colour' },
      { id: 'clerk-hat', x: 219, y: 292, r: 32, label: 'the clerk swapped hats' },
      { id: 'ribbon', x: 379, y: 340, r: 32, label: 'a parcel ribbon changed colour' },
      { id: 'mailbox-flag', x: 530, y: 296, r: 42, label: 'the mailbox flag dropped' },
      { id: 'turtle-shell', x: 96, y: 120, r: 40, label: 'the turtle shell pattern changed' },
      { id: 'lead-fish', x: 470, y: 92, r: 36, label: 'the lead fish changed colour' },
      { id: 'bubbles', x: 540, y: 196, r: 34, label: 'extra bubbles are rising' },
    ],
  },
  {
    id: 'greenhouse',
    title: 'The Rooftop Greenhouse',
    subtitle: 'Sunset over the tomato vines',
    paint: paintGreenhouse,
    diffs: [
      { id: 'cracked-pane', x: 470, y: 226, r: 28, label: 'a glass pane cracked' },
      { id: 'string-bulb', x: 302, y: 168, r: 30, label: 'one string bulb changed colour' },
      { id: 'pot', x: 176, y: 322, r: 26, label: 'a plant pot changed colour' },
      { id: 'sunflower', x: 448, y: 204, r: 34, label: 'a sunflower head is missing' },
      { id: 'tomato', x: 508, y: 322, r: 30, label: 'one tomato is still green' },
      { id: 'watering-can', x: 329, y: 356, r: 54, label: 'the watering can flipped round' },
      { id: 'bees', x: 180, y: 294, r: 30, label: 'extra bees are about' },
      { id: 'cat-collar', x: 410, y: 390, r: 36, label: 'the cat collar changed colour' },
    ],
  },
  {
    id: 'harbour',
    title: 'The Harbour Night Market',
    subtitle: 'Oranges, lanterns and lighthouse light',
    paint: paintHarbour,
    diffs: [
      { id: 'beam', x: 240, y: 150, r: 52, label: 'the lighthouse beam swept down' },
      { id: 'sail', x: 478, y: 296, r: 38, label: 'the boat sail changed colour' },
      { id: 'gull', x: 382, y: 70, r: 32, label: 'a gull flew away' },
      { id: 'awning', x: 440, y: 272, r: 44, label: 'the lantern stall awning changed' },
      { id: 'oranges', x: 106, y: 340, r: 36, label: 'oranges are missing from the crate' },
      { id: 'lantern-shape', x: 456, y: 352, r: 34, label: 'a lantern changed shape' },
      { id: 'barrel-band', x: 302, y: 390, r: 32, label: 'a barrel band is missing' },
      { id: 'bunting', x: 310, y: 248, r: 40, label: 'the bunting pattern changed' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);
