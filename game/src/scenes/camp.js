// Level 3 — Moonlight Camp. A tent, a campfire, an owl and a sky full of
// stars and fireflies.

import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, arcStroke,
  star, scatterDots, pineTree, seeded,
} from '../draw-helpers.js';

export const campLevel = {
  id: 'camp',
  name: 'Moonlight Camp',
  seconds: 140,
  hints: 3,
  paint: paintCamp,
  differences: [
    { id: 'moon', x: 474, y: 70, r: 38, label: 'The moon changed its phase' },
    { id: 'owl', x: 84, y: 128, r: 34, label: 'The owl closed its eyes' },
    { id: 'tentlight', x: 150, y: 292, r: 36, label: 'The tent lamp went out' },
    { id: 'mallow', x: 330, y: 306, r: 34, label: 'A marshmallow was eaten' },
    { id: 'mug', x: 424, y: 348, r: 30, label: 'The mug changed colour' },
    { id: 'star', x: 268, y: 62, r: 30, label: 'The brightest star faded' },
    { id: 'pocket', x: 496, y: 318, r: 32, label: 'The backpack lost its pocket' },
  ],
};

function paintCamp(ctx, diffs) {
  skyGradient(ctx, [[0, '#101d42'], [0.55, '#1d3468'], [1, '#2c4a7c']]);
  scatterDots(ctx, 1234, 130, { x: 4, y: 4, w: 552, h: 210 }, ['#ffffff', '#cfe4ff', '#ffe9a8'], 0.8, 2.1);
  // A little constellation.
  const cons = [[196, 92], [228, 70], [268, 62], [304, 82], [330, 112]];
  for (let i = 0; i < cons.length - 1; i++) {
    line(ctx, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(180,210,255,0.45)', 1.6);
  }
  for (const [i, [x, y]] of cons.entries()) {
    if (i === 2) {
      if (!diffs.has('star')) star(ctx, x, y, 11, '#ffe9a8');
      else circle(ctx, x, y, 2, 'rgba(255,255,255,0.5)');
    } else {
      star(ctx, x, y, 6, '#ffffff');
    }
  }
  drawMoon(ctx, diffs);

  // Distant ridge and pine forest silhouette.
  poly(ctx, [[0, 268], [90, 214], [190, 248], [300, 206], [420, 244], [560, 218], [560, 420], [0, 420]], '#16294d');
  const rnd = seeded(55);
  for (let i = 0; i < 16; i++) {
    const x = 8 + rnd() * 544;
    const s = 0.55 + rnd() * 0.5;
    pineTree(ctx, x, 252 - rnd() * 26, s, ['#0e2a1e', '#123626', '#17452f']);
  }

  // Clearing ground.
  ellipse(ctx, 280, 448, 380, 118, '#1e4630');
  ellipse(ctx, 280, 440, 300, 92, '#26573c');

  pineTree(ctx, 40, 150, 1.7);
  pineTree(ctx, 524, 138, 1.85);
  pineTree(ctx, 470, 196, 1.15);

  drawOwl(ctx, diffs);
  drawTent(ctx, diffs);
  drawCampfire(ctx, diffs);
  drawLogsAndGear(ctx, diffs);

  // Fireflies drifting over the grass.
  const flies = seeded(808);
  for (let i = 0; i < 22; i++) {
    const x = 30 + flies() * 500;
    const y = 292 + flies() * 104;
    circle(ctx, x, y, 5.5, 'rgba(255,240,160,0.22)');
    circle(ctx, x, y, 2, '#fff3a0');
  }
}

function drawMoon(ctx, diffs) {
  const x = 474;
  const y = 70;
  circle(ctx, x, y, 46, 'rgba(255,243,196,0.16)');
  circle(ctx, x, y, 33, '#f7ead0');
  circle(ctx, x - 11, y - 8, 6, '#e3d3ae');
  circle(ctx, x + 9, y + 12, 8, '#e3d3ae');
  circle(ctx, x + 14, y - 14, 4.5, '#e3d3ae');
  // Difference 1: a shadow bites the moon into a crescent.
  if (diffs.has('moon')) circle(ctx, x + 20, y - 8, 29, '#16294d');
}

function drawOwl(ctx, diffs) {
  const x = 84;
  const y = 128;
  // Branch.
  line(ctx, 18, y + 34, 150, y + 26, '#4a2f16', 8);
  ellipse(ctx, 132, y + 20, 13, 6, '#2e7d4f', -0.5);
  ellipse(ctx, 30, y + 28, 12, 5.5, '#2e7d4f', 0.4);
  // Body and belly.
  ellipse(ctx, x, y, 27, 34, '#8a5a33');
  ellipse(ctx, x, y + 12, 18, 22, '#e8cfa8');
  for (let i = 0; i < 3; i++) {
    arcStroke(ctx, x, y + 2 + i * 11, 11 - i * 2, Math.PI * 0.2, Math.PI * 0.8, 'rgba(138,90,51,0.65)', 2.4);
  }
  // Ear tufts and wings.
  poly(ctx, [[x - 24, y - 24], [x - 28, y - 42], [x - 10, y - 32]], '#8a5a33');
  poly(ctx, [[x + 24, y - 24], [x + 28, y - 42], [x + 10, y - 32]], '#8a5a33');
  ellipse(ctx, x - 27, y + 4, 9, 22, '#74491f', 0.25);
  ellipse(ctx, x + 27, y + 4, 9, 22, '#74491f', -0.25);
  // Face discs and eyes — difference 2 closes them.
  circle(ctx, x - 11, y - 16, 12, '#f4e3c1');
  circle(ctx, x + 11, y - 16, 12, '#f4e3c1');
  if (diffs.has('owl')) {
    arcStroke(ctx, x - 11, y - 18, 6, Math.PI * 0.15, Math.PI * 0.85, '#33415e', 3);
    arcStroke(ctx, x + 11, y - 18, 6, Math.PI * 0.15, Math.PI * 0.85, '#33415e', 3);
  } else {
    circle(ctx, x - 11, y - 16, 6.5, '#22304a');
    circle(ctx, x + 11, y - 16, 6.5, '#22304a');
    circle(ctx, x - 13, y - 19, 2.2, '#ffffff');
    circle(ctx, x + 9, y - 19, 2.2, '#ffffff');
  }
  poly(ctx, [[x - 5, y - 6], [x + 5, y - 6], [x, y + 1]], '#f28c38');
  // Feet gripping the branch.
  line(ctx, x - 12, y + 32, x - 12, y + 40, '#f28c38', 3.4);
  line(ctx, x + 12, y + 32, x + 12, y + 38, '#f28c38', 3.4);
}

function drawTent(ctx, diffs) {
  const x = 150;
  const baseY = 362;
  // Guy ropes and pegs.
  line(ctx, x - 88, baseY, x - 34, baseY - 62, 'rgba(255,255,255,0.55)', 2);
  line(ctx, x + 92, baseY, x + 40, baseY - 62, 'rgba(255,255,255,0.55)', 2);
  // Tent body: two sloped sides.
  poly(ctx, [[x - 86, baseY], [x, baseY - 118], [x, baseY]], '#e8833a');
  poly(ctx, [[x, baseY - 118], [x + 88, baseY], [x, baseY]], '#d96f27');
  poly(ctx, [[x - 86, baseY], [x, baseY - 118], [x - 30, baseY]], 'rgba(255,255,255,0.14)');
  // Door flap, glowing when the lamp is on — difference 3.
  const lit = !diffs.has('tentlight');
  poly(ctx, [[x - 30, baseY], [x, baseY - 76], [x + 30, baseY]], lit ? '#ffd66e' : '#7a3c14');
  poly(ctx, [[x, baseY - 76], [x + 30, baseY], [x + 8, baseY]], lit ? '#f2b33d' : '#63300f');
  if (lit) {
    ellipse(ctx, x, baseY - 26, 52, 30, 'rgba(255,214,120,0.28)');
    circle(ctx, x, baseY - 34, 7, '#fff3c4');
  }
  // Flag on the tent pole.
  line(ctx, x, baseY - 118, x, baseY - 140, '#5d3a1a', 3);
  poly(ctx, [[x, baseY - 140], [x + 24, baseY - 134], [x, baseY - 127]], '#1b998b');
  // Sleeping mat rolled beside the tent.
  roundRect(ctx, x - 118, baseY - 14, 44, 16, 8, '#5b8e7d');
  ellipse(ctx, x - 118, baseY - 6, 7, 8, '#47735f');
}

function drawCampfire(ctx, diffs) {
  const x = 322;
  const y = 356;
  circle(ctx, x, y - 26, 86, 'rgba(255,150,60,0.16)');
  // Stone ring.
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 52, y + 12 + Math.sin(a) * 13, 11, 8, i % 2 ? '#6b7280' : '#8a8f9e');
  }
  // Logs.
  line(ctx, x - 34, y + 12, x + 30, y - 6, '#5d3a1a', 11);
  line(ctx, x + 36, y + 12, x - 28, y - 8, '#74491f', 11);
  circle(ctx, x - 36, y + 13, 6, '#c98d5f');
  circle(ctx, x + 38, y + 13, 6, '#c98d5f');
  // Flames, layered teardrops.
  flame(ctx, x, y - 4, 62, '#e4572e');
  flame(ctx, x - 14, y - 2, 44, '#f28c38');
  flame(ctx, x + 15, y - 2, 48, '#f28c38');
  flame(ctx, x, y - 2, 38, '#ffd166');
  flame(ctx, x, y, 20, '#fff3c4');
  // Sparks.
  const sparks = seeded(42);
  for (let i = 0; i < 14; i++) {
    circle(ctx, x - 30 + sparks() * 60, y - 56 - sparks() * 52, 1.6 + sparks() * 1.6, '#ffcf6e');
  }
  // Marshmallow sticks leaning in — difference 4 eats one.
  line(ctx, x + 74, y + 26, x + 18, y - 34, '#8a5a33', 3.4);
  roundRect(ctx, x + 8, y - 48, 17, 15, 6, '#fffaf0');
  line(ctx, x - 78, y + 24, x - 20, y - 30, '#8a5a33', 3.4);
  if (!diffs.has('mallow')) roundRect(ctx, x - 32, y - 44, 17, 15, 6, '#ffe9c9');
}

function flame(ctx, x, baseY, h, color) {
  ctx.beginPath();
  ctx.moveTo(x - h * 0.34, baseY);
  ctx.quadraticCurveTo(x - h * 0.4, baseY - h * 0.55, x, baseY - h);
  ctx.quadraticCurveTo(x + h * 0.42, baseY - h * 0.5, x + h * 0.34, baseY);
  ctx.quadraticCurveTo(x, baseY + h * 0.12, x - h * 0.34, baseY);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawLogsAndGear(ctx, diffs) {
  // Sitting log with a mug on it — difference 5 recolors the mug.
  roundRect(ctx, 398, 356, 92, 24, 12, '#74491f');
  ellipse(ctx, 398, 368, 10, 12, '#c98d5f');
  ellipse(ctx, 398, 368, 5.5, 7, '#a9713f');
  const mug = diffs.has('mug') ? '#1b998b' : '#d64541';
  roundRect(ctx, 416, 334, 20, 22, 4, mug);
  arcStroke(ctx, 440, 345, 7, -Math.PI / 2, Math.PI / 2, mug, 4);
  arcStroke(ctx, 422, 326, 5, Math.PI * 1.1, Math.PI * 1.9, 'rgba(255,255,255,0.7)', 2.4);
  arcStroke(ctx, 431, 322, 5, Math.PI * 1.1, Math.PI * 1.9, 'rgba(255,255,255,0.55)', 2.4);
  // Guitar leaning on the log.
  ctx.save();
  ctx.translate(468, 338);
  ctx.rotate(0.5);
  ellipse(ctx, 0, 16, 19, 23, '#c98d5f');
  ellipse(ctx, 0, -2, 15, 16, '#e0a458');
  circle(ctx, 0, 8, 7.5, '#4a2f16');
  rect(ctx, -3.5, -52, 7, 40, '#74491f');
  rect(ctx, -5, -62, 10, 12, '#5d3a1a');
  ctx.restore();
  // Backpack — difference 7 removes its front pocket.
  const bx = 496;
  const by = 318;
  roundRect(ctx, bx - 24, by - 34, 48, 66, 16, '#3d6e8f');
  roundRect(ctx, bx - 24, by - 34, 48, 20, 10, '#2e5670');
  arcStroke(ctx, bx, by - 36, 13, Math.PI, Math.PI * 2, '#2e5670', 6);
  if (!diffs.has('pocket')) {
    roundRect(ctx, bx - 15, by + 2, 30, 24, 7, '#f2b33d');
    rect(ctx, bx - 15, by + 2, 30, 6, '#d99a26');
  }
  rect(ctx, bx - 24, by - 8, 48, 6, 'rgba(0,0,0,0.22)');
}
