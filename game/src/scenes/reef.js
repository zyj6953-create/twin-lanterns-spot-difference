// Level 6 — Coral Reef Treasure. A turtle, a chest of gold, a clam with a
// pearl, and nine small things that are not quite the same.

import {
  circle, ellipse, rect, roundRect, poly, line, arcStroke, star, seeded, scatterDots,
} from '../draw-helpers.js';

export const reefLevel = {
  id: 'reef',
  name: 'Coral Reef Treasure',
  seconds: 170,
  hints: 3,
  paint: paintReef,
  differences: [
    { id: 'turtle', x: 150, y: 118, r: 40, label: 'The turtle lost a shell spot' },
    { id: 'clownfish', x: 428, y: 150, r: 34, label: 'A clownfish lost a stripe' },
    { id: 'pearl', x: 478, y: 352, r: 36, label: 'The clam closed on its pearl' },
    { id: 'jelly', x: 330, y: 84, r: 34, label: 'A jellyfish drifted away' },
    { id: 'seahorse', x: 84, y: 262, r: 34, label: 'The seahorse changed colour' },
    { id: 'gem', x: 282, y: 330, r: 36, label: 'The big gem changed colour' },
    { id: 'starfish', x: 168, y: 380, r: 32, label: 'The starfish turned purple' },
    { id: 'octopus', x: 398, y: 300, r: 38, label: 'The octopus lost its spots' },
    { id: 'bubbles', x: 226, y: 196, r: 32, label: 'The bubble trail shrank' },
  ],
};

function paintReef(ctx, diffs) {
  const water = ctx.createLinearGradient(0, 0, 0, 420);
  water.addColorStop(0, '#2a9dbe');
  water.addColorStop(0.55, '#17708f');
  water.addColorStop(1, '#0d4a66');
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, 560, 420);
  // Sun rays slanting through the water.
  for (let i = 0; i < 5; i++) {
    const x = 40 + i * 118;
    poly(ctx, [[x, 0], [x + 44, 0], [x + 118, 420], [x + 52, 420]], 'rgba(255,255,220,0.07)');
  }
  scatterDots(ctx, 4711, 70, { x: 4, y: 4, w: 552, h: 330 }, ['rgba(255,255,255,0.35)'], 0.8, 2.2);

  drawSandAndRocks(ctx);
  drawCorals(ctx);
  drawSeaweed(ctx);
  drawTurtle(ctx, diffs);
  drawFishSchool(ctx, diffs);
  if (!diffs.has('jelly')) drawJellyfish(ctx, 330, 84, '#f2a7c3');
  drawJellyfish(ctx, 492, 66, '#b388eb');
  drawSeahorse(ctx, diffs);
  drawChest(ctx, diffs);
  drawOctopus(ctx, diffs);
  drawClam(ctx, diffs);
  drawStarfish(ctx, diffs);
  drawBubbleTrail(ctx, diffs);
}

function drawSandAndRocks(ctx) {
  ellipse(ctx, 280, 452, 400, 96, '#e8d29a');
  ellipse(ctx, 120, 438, 190, 66, '#f0dcab');
  ellipse(ctx, 470, 442, 170, 60, '#e2c98e');
  const rnd = seeded(88);
  for (let i = 0; i < 40; i++) {
    circle(ctx, rnd() * 560, 378 + rnd() * 38, 1.6 + rnd() * 2.4, 'rgba(160,125,70,0.5)');
  }
  // Rocks.
  for (const [x, y, rx, ry] of [[52, 356, 58, 34], [512, 330, 66, 44], [356, 368, 46, 26]]) {
    ellipse(ctx, x, y, rx, ry, '#5d7a86');
    ellipse(ctx, x - rx * 0.25, y - ry * 0.35, rx * 0.55, ry * 0.5, '#7496a3');
  }
}

function drawCorals(ctx) {
  branchingCoral(ctx, 66, 372, '#ff7b6b', 1);
  branchingCoral(ctx, 512, 356, '#f28c38', 1.15);
  branchingCoral(ctx, 196, 392, '#e88ca0', 0.8);
  // Brain coral domes.
  for (const [x, y, r, color] of [[128, 392, 30, '#57b877'], [448, 396, 26, '#f2b33d']]) {
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      arcStroke(ctx, x, y, r - 6 - i * 6, Math.PI * 1.08, Math.PI * 1.92, 'rgba(0,0,0,0.18)', 2.6);
    }
  }
  // Anemone with waving tentacles.
  const ax = 330;
  const ay = 392;
  ellipse(ctx, ax, ay, 30, 12, '#8e6cc8');
  const rnd = seeded(17);
  for (let i = 0; i < 26; i++) {
    const x = ax - 26 + rnd() * 52;
    const h = 16 + rnd() * 16;
    arcStroke(ctx, x, ay - h * 0.4, h * 0.55, Math.PI * 1.15, Math.PI * 1.85, '#b388eb', 4.4);
    circle(ctx, x, ay - h, 3.4, '#d9c2f5');
  }
}

function branchingCoral(ctx, x, baseY, color, s) {
  const branches = [
    [0, 0, -6, -52], [-4, -30, -26, -66], [2, -36, 22, -74],
    [-18, -52, -36, -84], [14, -58, 34, -88], [-2, -48, -4, -92],
  ];
  for (const [x1, y1, x2, y2] of branches) {
    line(ctx, x + x1 * s, baseY + y1 * s, x + x2 * s, baseY + y2 * s, color, 9 * s);
    circle(ctx, x + x2 * s, baseY + y2 * s, 6 * s, color);
  }
}

function drawSeaweed(ctx) {
  for (const [x, h, color] of [[24, 150, '#2e8b6e'], [44, 110, '#37a37e'], [536, 140, '#2e8b6e'], [516, 96, '#37a37e'], [250, 74, '#2e8b6e']]) {
    ctx.beginPath();
    ctx.moveTo(x, 420);
    for (let i = 1; i <= 4; i++) {
      const y = 420 - (h / 4) * i;
      ctx.quadraticCurveTo(x + (i % 2 ? 16 : -16), y + h / 8, x + (i % 2 ? 6 : -6), y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function drawTurtle(ctx, diffs) {
  const x = 150;
  const y = 118;
  // Flippers.
  ellipse(ctx, x - 44, y + 22, 24, 11, '#57a773', 0.7);
  ellipse(ctx, x + 38, y + 26, 24, 11, '#57a773', -0.6);
  ellipse(ctx, x - 40, y - 24, 20, 10, '#6fbf8a', -0.7);
  // Shell.
  ellipse(ctx, x, y, 58, 40, '#3d8b5f');
  ellipse(ctx, x, y - 4, 48, 32, '#4da36e');
  // Shell plates; one spot is difference 1.
  const plates = [[-28, -14, 13], [0, -20, 15], [28, -13, 13], [-30, 10, 12], [30, 11, 12]];
  for (const [dx, dy, r] of plates) {
    circle(ctx, x + dx, y + dy, r, 'rgba(24,80,50,0.55)');
    circle(ctx, x + dx, y + dy, r - 4, 'rgba(120,200,150,0.5)');
  }
  if (!diffs.has('turtle')) {
    circle(ctx, x, y + 12, 14, 'rgba(24,80,50,0.55)');
    circle(ctx, x, y + 12, 10, 'rgba(120,200,150,0.5)');
  }
  // Head with a friendly eye.
  circle(ctx, x + 66, y - 8, 17, '#6fbf8a');
  circle(ctx, x + 72, y - 13, 3.6, '#123524');
  circle(ctx, x + 73.5, y - 14.5, 1.4, '#ffffff');
  arcStroke(ctx, x + 72, y + 1, 7, Math.PI * 0.15, Math.PI * 0.75, '#2c5f43', 2.6);
  ellipse(ctx, x + 62, y + 3, 6, 4, 'rgba(232,140,160,0.75)');
}

function drawFishSchool(ctx, diffs) {
  // Clownfish pair by the anemone; one stripe is difference 2.
  clownfish(ctx, 428, 150, 1, diffs.has('clownfish'));
  clownfish(ctx, 472, 188, 0.78, false);
  // Blue tangs cruising left.
  tang(ctx, 356, 232, 1);
  tang(ctx, 300, 262, 0.8);
  // Small silver fish.
  const rnd = seeded(606);
  for (let i = 0; i < 7; i++) {
    const x = 60 + rnd() * 180;
    const y = 206 + rnd() * 60;
    ellipse(ctx, x, y, 11, 5, 'rgba(220,240,250,0.9)');
    poly(ctx, [[x - 10, y], [x - 18, y - 6], [x - 18, y + 6]], 'rgba(180,220,240,0.9)');
    circle(ctx, x + 6, y - 1, 1.7, '#123524');
  }
}

function clownfish(ctx, x, y, s, missingStripe) {
  poly(ctx, [[x - 26 * s, y], [x - 42 * s, y - 14 * s], [x - 42 * s, y + 14 * s]], '#f28c38');
  ellipse(ctx, x, y, 30 * s, 19 * s, '#ff8c42');
  ellipse(ctx, x + 16 * s, y, 7 * s, 17 * s, '#ffffff');
  if (!missingStripe) ellipse(ctx, x - 4 * s, y, 6 * s, 18 * s, '#ffffff');
  ellipse(ctx, x - 20 * s, y, 5 * s, 13 * s, '#ffffff');
  ellipse(ctx, x - 2 * s, y + 8 * s, 10 * s, 6 * s, '#f28c38', 0.6);
  circle(ctx, x + 20 * s, y - 5 * s, 3.6 * s, '#123524');
  circle(ctx, x + 21.5 * s, y - 6.5 * s, 1.4 * s, '#ffffff');
}

function tang(ctx, x, y, s) {
  poly(ctx, [[x + 24 * s, y], [x + 40 * s, y - 13 * s], [x + 40 * s, y + 13 * s]], '#ffd93d');
  ellipse(ctx, x, y, 29 * s, 18 * s, '#2a6fd6');
  ellipse(ctx, x + 4 * s, y - 4 * s, 20 * s, 9 * s, '#173a6e', -0.25);
  circle(ctx, x - 18 * s, y - 4 * s, 3.6 * s, '#0d2447');
  circle(ctx, x - 19.5 * s, y - 5.5 * s, 1.4 * s, '#ffffff');
}

function drawJellyfish(ctx, x, y, color) {
  ctx.beginPath();
  ctx.arc(x, y, 26, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(x + 14, y + 10, x, y + 6);
  ctx.quadraticCurveTo(x - 14, y + 10, x - 26, y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.fill();
  ctx.globalAlpha = 1;
  ellipse(ctx, x - 8, y - 14, 9, 6, 'rgba(255,255,255,0.55)', -0.5);
  circle(ctx, x - 8, y - 4, 2.6, '#5c3a6e');
  circle(ctx, x + 8, y - 4, 2.6, '#5c3a6e');
  arcStroke(ctx, x, y + 2, 6, Math.PI * 0.2, Math.PI * 0.8, '#5c3a6e', 2.4);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 10, y + 8);
    ctx.quadraticCurveTo(x + i * 10 + 8, y + 30, x + i * 10 - 4, y + 52);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function drawSeahorse(ctx, diffs) {
  const x = 84;
  const y = 262;
  const body = diffs.has('seahorse') ? '#57b877' : '#f2b33d';
  const dark = diffs.has('seahorse') ? '#3d8b5f' : '#d99a26';
  // Curled tail.
  arcStroke(ctx, x + 2, y + 44, 15, Math.PI * 0.4, Math.PI * 2.15, body, 11);
  // Belly and back.
  ellipse(ctx, x, y + 6, 17, 30, body, 0.25);
  ellipse(ctx, x + 6, y + 10, 11, 22, 'rgba(255,255,255,0.35)', 0.25);
  for (let i = 0; i < 4; i++) {
    arcStroke(ctx, x + 2, y - 12 + i * 13, 14, Math.PI * 0.15, Math.PI * 0.85, dark, 3);
  }
  // Head with snout and coronet.
  circle(ctx, x + 4, y - 34, 14, body);
  roundRect(ctx, x + 14, y - 38, 24, 10, 5, body);
  circle(ctx, x + 8, y - 38, 3.4, '#123524');
  circle(ctx, x + 9.5, y - 39.5, 1.3, '#ffffff');
  for (let i = 0; i < 3; i++) {
    poly(ctx, [[x - 8 + i * 8, y - 44], [x - 4 + i * 8, y - 58], [x + i * 8, y - 44]], dark);
  }
  // Dorsal fin fluttering.
  ellipse(ctx, x - 18, y - 6, 13, 8, 'rgba(255,255,255,0.55)', -0.7);
  ellipse(ctx, x - 16, y + 8, 11, 7, 'rgba(255,255,255,0.4)', 0.5);
}

function drawChest(ctx, diffs) {
  const x = 282;
  const y = 356;
  ellipse(ctx, x, y + 34, 74, 10, 'rgba(0,0,0,0.18)');
  // Open lid leaning back.
  ctx.save();
  ctx.translate(x - 52, y - 18);
  ctx.rotate(-0.62);
  roundRect(ctx, -6, -34, 112, 38, 14, '#7a4a21');
  rect(ctx, -6, -34, 112, 10, '#5d3a1a');
  rect(ctx, 44, -34, 14, 38, '#c9a227');
  ctx.restore();
  // Gold mound spilling out.
  ellipse(ctx, x, y - 20, 52, 20, '#ffd93d');
  const rnd = seeded(1212);
  for (let i = 0; i < 26; i++) {
    circle(ctx, x - 46 + rnd() * 92, y - 34 + rnd() * 22, 4.5 + rnd() * 3, i % 3 ? '#f2c230' : '#ffe98a');
  }
  // The big gem on top — difference 6.
  const gem = diffs.has('gem') ? '#3ddc84' : '#e53888';
  poly(ctx, [[x, y - 58], [x + 15, y - 40], [x + 8, y - 24], [x - 8, y - 24], [x - 15, y - 40]], gem);
  poly(ctx, [[x, y - 58], [x + 15, y - 40], [x - 15, y - 40]], 'rgba(255,255,255,0.45)');
  star(ctx, x + 22, y - 54, 7, 'rgba(255,255,255,0.9)');
  // Chest body with iron bands and a lock.
  roundRect(ctx, x - 56, y - 18, 112, 52, 8, '#8a5a33');
  rect(ctx, x - 56, y - 18, 112, 9, '#6e4525');
  rect(ctx, x - 40, y - 18, 12, 52, '#4a5468');
  rect(ctx, x + 28, y - 18, 12, 52, '#4a5468');
  roundRect(ctx, x - 11, y - 12, 22, 26, 5, '#c9a227');
  circle(ctx, x, y - 2, 5, '#5d3a1a');
  rect(ctx, x - 2.5, y - 2, 5, 9, '#5d3a1a');
  // Coins scattered on the sand.
  for (const [dx, dy] of [[-78, 30], [-64, 38], [70, 34], [84, 26], [58, 42]]) {
    ellipse(ctx, x + dx, y + dy, 9, 4.5, '#ffd93d');
  }
}

function drawOctopus(ctx, diffs) {
  const x = 398;
  const y = 292;
  // Tentacles curling out.
  for (let i = 0; i < 6; i++) {
    const dx = -38 + i * 15;
    arcStroke(ctx, x + dx, y + 34, 14, Math.PI * 1.05, Math.PI * 2.0, '#e88ca0', 11);
  }
  // Head dome.
  ctx.beginPath();
  ctx.arc(x, y + 16, 40, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(x + 40, y + 30, x, y + 30);
  ctx.quadraticCurveTo(x - 40, y + 30, x - 40, y + 16);
  ctx.closePath();
  ctx.fillStyle = '#f2a7c3';
  ctx.fill();
  // Spots — difference 8 removes them.
  if (!diffs.has('octopus')) {
    for (const [dx, dy, r] of [[-22, -8, 6], [16, -16, 7], [28, 2, 5], [-6, -24, 5]]) {
      circle(ctx, x + dx, y + dy, r, 'rgba(190,80,130,0.55)');
    }
  }
  // Eyes, lashes, blush and a small smile.
  circle(ctx, x - 15, y + 6, 6, '#5c2440');
  circle(ctx, x + 15, y + 6, 6, '#5c2440');
  circle(ctx, x - 17, y + 4, 2, '#ffffff');
  circle(ctx, x + 13, y + 4, 2, '#ffffff');
  arcStroke(ctx, x, y + 14, 8, Math.PI * 0.2, Math.PI * 0.8, '#5c2440', 2.8);
  ellipse(ctx, x - 27, y + 15, 7, 4.5, 'rgba(232,100,150,0.7)');
  ellipse(ctx, x + 27, y + 15, 7, 4.5, 'rgba(232,100,150,0.7)');
  // A tiny shell bow.
  poly(ctx, [[x + 24, y - 26], [x + 40, y - 34], [x + 38, y - 18]], '#ffd166');
  poly(ctx, [[x + 24, y - 26], [x + 12, y - 36], [x + 10, y - 20]], '#ffd166');
  circle(ctx, x + 24, y - 26, 4.5, '#f28c38');
}

function drawClam(ctx, diffs) {
  const x = 478;
  const y = 362;
  const open = !diffs.has('pearl');
  // Bottom shell.
  ctx.beginPath();
  ctx.arc(x, y, 38, 0, Math.PI);
  ctx.closePath();
  ctx.fillStyle = '#b388eb';
  ctx.fill();
  for (let i = -2; i <= 2; i++) {
    line(ctx, x, y, x + i * 16, y + 32, 'rgba(90,60,140,0.5)', 3.4);
  }
  if (open) {
    // Top shell tipped back, pearl glowing inside — difference 3.
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.85);
    ctx.beginPath();
    ctx.arc(0, 0, 38, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = '#c9a7f5';
    ctx.fill();
    ctx.restore();
    ellipse(ctx, x, y - 2, 30, 12, '#f3e8ff');
    circle(ctx, x, y - 12, 15, 'rgba(255,240,250,0.5)');
    circle(ctx, x, y - 10, 10.5, '#fff7fb');
    circle(ctx, x - 3.5, y - 14, 3.4, '#ffffff');
    star(ctx, x + 16, y - 24, 6, 'rgba(255,255,255,0.95)');
  } else {
    ctx.beginPath();
    ctx.arc(x, y, 38, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = '#c9a7f5';
    ctx.fill();
    for (let i = -2; i <= 2; i++) {
      line(ctx, x, y, x + i * 16, y - 32, 'rgba(90,60,140,0.5)', 3.4);
    }
  }
}

function drawStarfish(ctx, diffs) {
  const x = 168;
  const y = 382;
  // Difference 7: orange turns purple.
  star(ctx, x, y, 30, diffs.has('starfish') ? '#8e6cc8' : '#f28c38', -Math.PI / 2 + 0.3);
  star(ctx, x, y, 19, diffs.has('starfish') ? '#a582dd' : '#f7a65a', -Math.PI / 2 + 0.3);
  circle(ctx, x, y, 4, 'rgba(255,255,255,0.8)');
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + 0.3 + (i * Math.PI * 2) / 5;
    circle(ctx, x + Math.cos(a) * 16, y + Math.sin(a) * 16, 2.6, 'rgba(255,255,255,0.75)');
  }
  // A small shell beside it.
  ctx.beginPath();
  ctx.arc(x + 52, y + 12, 15, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = '#f7c8d8';
  ctx.fill();
  for (let i = -1; i <= 1; i++) line(ctx, x + 52, y + 12, x + 52 + i * 10, y - 1, 'rgba(190,100,140,0.6)', 2.6);
}

function drawBubbleTrail(ctx, diffs) {
  // Bubbles rising from the chest; the twin has fewer — difference 9.
  const count = diffs.has('bubbles') ? 3 : 7;
  for (let i = 0; i < count; i++) {
    const x = 226 + Math.sin(i * 1.7) * 16;
    const y = 252 - i * 24;
    const r = 5 + (i % 3) * 2.6;
    circle(ctx, x, y, r, 'rgba(220,245,255,0.28)');
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.9)');
  }
}
