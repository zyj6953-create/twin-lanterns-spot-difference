// Level 2 — The Cozy Bakery. Shelves of jars, a glass cake case, a sleeping
// cat and bunting over the counter.

import {
  circle, ellipse, rect, roundRect, poly, line, arcStroke, cloud,
} from '../draw-helpers.js';

export const bakeryLevel = {
  id: 'bakery',
  name: 'The Cozy Bakery',
  seconds: 130,
  hints: 3,
  paint: paintBakery,
  differences: [
    { id: 'clock', x: 486, y: 74, r: 32, label: 'The clock tells a different time' },
    { id: 'cherry', x: 292, y: 234, r: 30, label: 'A cherry vanished from the cake' },
    { id: 'croissant', x: 408, y: 300, r: 34, label: 'One croissant is missing' },
    { id: 'bow', x: 118, y: 290, r: 32, label: 'The cat lost its bow' },
    { id: 'lamp', x: 282, y: 66, r: 34, label: 'A hanging lamp went out' },
    { id: 'jam', x: 470, y: 168, r: 30, label: 'The jam jar changed flavour' },
  ],
};

function paintBakery(ctx, diffs) {
  rect(ctx, 0, 0, 560, 420, '#f7e8cf');
  // Wall stripes.
  for (let x = 0; x < 560; x += 56) rect(ctx, x, 0, 26, 330, 'rgba(232,197,145,0.35)');
  drawFloor(ctx);
  drawBunting(ctx);
  drawWindow(ctx);
  drawShelves(ctx, diffs);
  drawClock(ctx, diffs);
  drawLamps(ctx, diffs);
  drawCounter(ctx, diffs);
  drawCat(ctx, diffs);
}

function drawFloor(ctx) {
  rect(ctx, 0, 330, 560, 90, '#c98d5f');
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      if ((row + col) % 2 === 0) {
        rect(ctx, col * 56 + (row % 2) * 28 - 28, 330 + row * 30, 56, 30, '#e8c39a');
      }
    }
  }
  rect(ctx, 0, 330, 560, 5, '#a9713f');
}

function drawBunting(ctx) {
  const colors = ['#e4572e', '#f2b33d', '#1b998b', '#e88ca0', '#5b8e7d'];
  for (let strand = 0; strand < 2; strand++) {
    const y0 = 8 + strand * 6;
    ctx.beginPath();
    ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(280, y0 + 64, 566, y0);
    ctx.strokeStyle = 'rgba(93,58,26,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < 13; i++) {
      const t = (i + 0.5) / 13;
      const x = -6 + t * 572;
      const y = y0 + 2 * 64 * t * (1 - t) * 0.98;
      poly(ctx, [[x - 13, y], [x + 13, y], [x, y + 26]], colors[(i + strand * 2) % colors.length]);
    }
  }
}

function drawWindow(ctx) {
  const x = 36;
  const y = 96;
  const w = 150;
  const h = 168;
  roundRect(ctx, x - 8, y - 8, w + 16, h + 16, 14, '#8a4b16');
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#aee3f5');
  sky.addColorStop(1, '#e8f7d9');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  circle(ctx, x + 118, y + 34, 17, '#ffd66e');
  cloud(ctx, x + 44, y + 36, 0.55);
  poly(ctx, [[x, y + h], [x + 52, y + 104], [x + 104, y + h]], '#8fbf7f');
  poly(ctx, [[x + 62, y + h], [x + 116, y + 118], [x + w, y + h]], '#6fae63');
  // Window cross bars and sill with a plant.
  rect(ctx, x + w / 2 - 3, y, 6, h, '#8a4b16');
  rect(ctx, x, y + h / 2 - 3, w, 6, '#8a4b16');
  rect(ctx, x - 14, y + h + 6, w + 28, 10, '#a9713f');
  poly(ctx, [[x + 96, y + h + 6], [x + 104, y + h - 18], [x + 130, y + h - 18], [x + 138, y + h + 6]], '#c65b39');
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.42;
    ellipse(ctx, x + 117 + Math.cos(a) * 15, y + h - 26 + Math.sin(a) * 13, 11, 5, '#3f9e63', a);
  }
  circle(ctx, x + 104, y + h - 38, 6, '#e88ca0');
  circle(ctx, x + 130, y + h - 40, 6, '#e4572e');
  circle(ctx, x + 117, y + h - 48, 6, '#f2b33d');
  // Striped awning over the window.
  for (let i = 0; i < 7; i++) {
    const ax = x - 14 + i * 26;
    poly(ctx, [[ax, y - 34], [ax + 26, y - 34], [ax + 30, y - 8], [ax - 4, y - 8]],
      i % 2 === 0 ? '#d64541' : '#fff4e0');
  }
}

function drawShelves(ctx, diffs) {
  const shelfYs = [128, 196];
  for (const y of shelfYs) {
    rect(ctx, 356, y + 34, 188, 9, '#8a4b16');
    rect(ctx, 366, y + 43, 8, 14, '#6e3a10');
    rect(ctx, 526, y + 43, 8, 14, '#6e3a10');
  }
  // Top shelf: flour sacks and bread loaves.
  loaf(ctx, 384, 128, '#e0a458');
  loaf(ctx, 436, 128, '#c98d5f');
  roundRect(ctx, 478, 92, 34, 42, 6, '#f1e2c4');
  rect(ctx, 478, 104, 34, 7, '#d64541');
  roundRect(ctx, 516, 98, 28, 36, 6, '#e8d3ac');
  rect(ctx, 516, 109, 28, 6, '#1b998b');
  // Bottom shelf: jam jars — one jar is difference 6.
  jar(ctx, 380, 196, '#d64541');
  jar(ctx, 414, 196, '#f2b33d');
  jar(ctx, 448, 196, '#7d4a8f');
  jar(ctx, 470, 196, diffs.has('jam') ? '#57b877' : '#d64541');
  jar(ctx, 504, 196, '#e88ca0');
  jar(ctx, 532, 196, '#f28c38');
}

function loaf(ctx, x, baseY, color) {
  ellipse(ctx, x, baseY + 20, 24, 15, color);
  for (let i = -1; i <= 1; i++) {
    arcStroke(ctx, x + i * 11, baseY + 12, 6, Math.PI * 1.1, Math.PI * 1.7, 'rgba(255,244,224,0.8)', 2.6);
  }
}

function jar(ctx, x, baseY, fill) {
  roundRect(ctx, x - 11, baseY + 2, 22, 32, 6, 'rgba(255,255,255,0.55)');
  roundRect(ctx, x - 9, baseY + 12, 18, 20, 5, fill);
  rect(ctx, x - 12, baseY - 4, 24, 8, '#8a4b16');
}

function drawClock(ctx, diffs) {
  const x = 486;
  const y = 74;
  circle(ctx, x, y, 31, '#8a4b16');
  circle(ctx, x, y, 26, '#fffaf0');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, x + Math.cos(a) * 21, y + Math.sin(a) * 21, i % 3 === 0 ? 2.4 : 1.4, '#33415e');
  }
  // Hands: ten past ten, or twenty to four in the twin — difference 1.
  const hourA = diffs.has('clock') ? (3.66 / 12) * Math.PI * 2 - Math.PI / 2
    : (10.17 / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = diffs.has('clock') ? (40 / 60) * Math.PI * 2 - Math.PI / 2
    : (10 / 60) * Math.PI * 2 - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(hourA) * 13, y + Math.sin(hourA) * 13, '#33415e', 4);
  line(ctx, x, y, x + Math.cos(minA) * 19, y + Math.sin(minA) * 19, '#33415e', 3);
  circle(ctx, x, y, 3.4, '#e4572e');
}

function drawLamps(ctx, diffs) {
  for (const [i, x] of [216, 282, 348].entries()) {
    line(ctx, x, 0, x, 44, '#5d3a1a', 2.6);
    const lit = !(i === 1 && diffs.has('lamp'));
    if (lit) circle(ctx, x, 66, 30, 'rgba(255,214,120,0.35)');
    poly(ctx, [[x - 22, 68], [x - 9, 42], [x + 9, 42], [x + 22, 68]], '#1b998b');
    circle(ctx, x, 70, 8, lit ? '#ffe29a' : '#9aa3b2');
  }
}

function drawCounter(ctx, diffs) {
  // Counter body and top.
  rect(ctx, 196, 322, 344, 74, '#a9713f');
  for (let x = 214; x < 540; x += 42) rect(ctx, x, 334, 30, 50, 'rgba(93,58,26,0.35)');
  roundRect(ctx, 188, 308, 360, 16, 6, '#7a4a21');
  // Glass display case.
  roundRect(ctx, 232, 238, 196, 72, 10, 'rgba(200,235,245,0.45)');
  ctx.strokeStyle = 'rgba(120,160,175,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(232, 238, 196, 72, 10);
  ctx.stroke();
  line(ctx, 248, 302, 292, 246, 'rgba(255,255,255,0.65)', 7);
  rect(ctx, 232, 292, 196, 6, '#8a4b16');
  drawCake(ctx, 292, 292, diffs);
  drawCupcakes(ctx, 368, 292);
  // Croissant tray on the counter — difference 3 removes one.
  ellipse(ctx, 408, 310, 52, 9, '#d9d9d9');
  croissant(ctx, 378, 300);
  croissant(ctx, 408, 296);
  if (!diffs.has('croissant')) croissant(ctx, 438, 300);
  // Till and a paper bag.
  roundRect(ctx, 486, 272, 46, 38, 6, '#33415e');
  roundRect(ctx, 494, 258, 30, 20, 4, '#bfe6dd');
  circle(ctx, 498, 292, 3.4, '#ffd166');
  circle(ctx, 510, 292, 3.4, '#e88ca0');
  circle(ctx, 522, 292, 3.4, '#57b877');
}

function drawCake(ctx, x, baseY, diffs) {
  ellipse(ctx, x, baseY, 44, 8, '#d9d9d9');
  roundRect(ctx, x - 34, baseY - 30, 68, 30, 6, '#f7c8d8');
  rect(ctx, x - 34, baseY - 30, 68, 9, '#fff4f8');
  for (let i = 0; i < 6; i++) {
    circle(ctx, x - 28 + i * 11.5, baseY - 19, 4.6, '#fff4f8');
  }
  roundRect(ctx, x - 24, baseY - 52, 48, 24, 6, '#f2a7c3');
  rect(ctx, x - 24, baseY - 52, 48, 8, '#fff4f8');
  // Cherries on top — difference 2 removes the middle one.
  cherry(ctx, x - 16, baseY - 58);
  if (!diffs.has('cherry')) cherry(ctx, x, baseY - 62);
  cherry(ctx, x + 16, baseY - 58);
}

function cherry(ctx, x, y) {
  arcStroke(ctx, x + 3, y - 6, 7, Math.PI * 1.2, Math.PI * 1.9, '#2e7d4f', 2);
  circle(ctx, x, y, 6.5, '#d90429');
  circle(ctx, x - 2, y - 2, 2, 'rgba(255,255,255,0.75)');
}

function drawCupcakes(ctx, x, baseY) {
  const frostings = ['#8ecae6', '#ffd166', '#b8e0a8'];
  frostings.forEach((color, i) => {
    const cx = x + (i - 1) * 34;
    poly(ctx, [[cx - 12, baseY - 16], [cx + 12, baseY - 16], [cx + 8, baseY], [cx - 8, baseY]], '#e8b04b');
    circle(ctx, cx, baseY - 20, 11, color);
    circle(ctx, cx, baseY - 29, 7.5, color);
    circle(ctx, cx, baseY - 37, 4, '#d90429');
  });
}

function croissant(ctx, x, y) {
  ellipse(ctx, x, y, 17, 10, '#e0a458', -0.25);
  ellipse(ctx, x - 12, y + 3, 9, 7, '#c98d5f', -0.6);
  ellipse(ctx, x + 12, y - 3, 9, 7, '#c98d5f', 0.35);
  arcStroke(ctx, x, y - 2, 9, Math.PI * 1.05, Math.PI * 1.75, 'rgba(122,74,33,0.7)', 2.4);
}

function drawCat(ctx, diffs) {
  const x = 128;
  const y = 318;
  // Rug the cat sleeps on.
  ellipse(ctx, x, y + 14, 74, 15, '#b23d2e');
  ellipse(ctx, x, y + 14, 58, 11, '#e4572e');
  // Curled body.
  ellipse(ctx, x, y, 46, 24, '#f2a65a');
  ellipse(ctx, x - 30, y - 8, 22, 19, '#f7b877');
  // Ears.
  poly(ctx, [[x - 48, y - 18], [x - 44, y - 34], [x - 32, y - 24]], '#f2a65a');
  poly(ctx, [[x - 26, y - 26], [x - 18, y - 40], [x - 10, y - 24]], '#f2a65a');
  poly(ctx, [[x - 44, y - 21], [x - 42, y - 30], [x - 35, y - 24]], '#e88ca0');
  // Closed happy eyes and nose.
  arcStroke(ctx, x - 40, y - 10, 5, Math.PI * 0.15, Math.PI * 0.85, '#5d3a1a', 2.4);
  arcStroke(ctx, x - 22, y - 10, 5, Math.PI * 0.15, Math.PI * 0.85, '#5d3a1a', 2.4);
  poly(ctx, [[x - 34, y - 2], [x - 28, y - 2], [x - 31, y + 2]], '#d96c85');
  // Stripes on the back.
  for (let i = 0; i < 4; i++) {
    arcStroke(ctx, x + 2 + i * 13, y - 16, 9, Math.PI * 1.15, Math.PI * 1.7, 'rgba(180,100,40,0.75)', 4);
  }
  // Tail curling around the front.
  arcStroke(ctx, x + 34, y + 8, 20, Math.PI * 0.1, Math.PI * 1.05, '#f2a65a', 11);
  arcStroke(ctx, x + 34, y + 8, 20, Math.PI * 0.75, Math.PI * 0.95, 'rgba(180,100,40,0.8)', 11);
  // Bow by the ear — difference 4.
  if (!diffs.has('bow')) {
    poly(ctx, [[x - 14, y - 34], [x - 30, y - 44], [x - 28, y - 26]], '#d90429');
    poly(ctx, [[x - 14, y - 34], [x + 1, y - 45], [x + 2, y - 27]], '#d90429');
    circle(ctx, x - 14, y - 35, 5, '#a60324');
  }
  // Sleepy Zzz.
  ctx.fillStyle = 'rgba(51,65,94,0.75)';
  ctx.font = 'bold 17px Trebuchet MS, sans-serif';
  ctx.fillText('z', x - 66, y - 34);
  ctx.font = 'bold 23px Trebuchet MS, sans-serif';
  ctx.fillText('Z', x - 82, y - 52);
}
