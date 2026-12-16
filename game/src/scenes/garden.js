// Level 4 — Garden Tea Party. A striped parasol, a laden tea table, a dog
// hoping for cake, and flowers everywhere.

import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, arcStroke,
  cloud, bird, flower, leafyTree, seeded,
} from '../draw-helpers.js';

export const gardenLevel = {
  id: 'garden',
  name: 'Garden Tea Party',
  seconds: 150,
  hints: 3,
  paint: paintGarden,
  differences: [
    { id: 'butterfly', x: 448, y: 108, r: 32, label: 'A butterfly fluttered off' },
    { id: 'dogspot', x: 116, y: 330, r: 34, label: 'The dog lost a spot' },
    { id: 'teapot', x: 300, y: 262, r: 36, label: 'The teapot changed colour' },
    { id: 'gnome', x: 502, y: 284, r: 34, label: 'The gnome got a new hat' },
    { id: 'cups', x: 392, y: 282, r: 30, label: 'A teacup is missing' },
    { id: 'sunflower', x: 64, y: 168, r: 36, label: 'The sunflower lost petals' },
    { id: 'parasol', x: 282, y: 116, r: 40, label: 'A parasol stripe changed colour' },
  ],
};

function paintGarden(ctx, diffs) {
  skyGradient(ctx, [[0, '#8fd8f2'], [0.6, '#cdeffd'], [1, '#eafbe7']]);
  circle(ctx, 70, 56, 40, 'rgba(255,214,120,0.4)');
  circle(ctx, 70, 56, 28, '#ffd66e');
  cloud(ctx, 210, 52, 0.8);
  cloud(ctx, 420, 40, 0.65);
  bird(ctx, 330, 78, 0.9, '#4a6b8a');
  bird(ctx, 368, 98, 0.7, '#4a6b8a');

  // Hedge and lawn.
  rect(ctx, 0, 226, 560, 58, '#3f9e63');
  for (let x = 8; x < 560; x += 34) circle(ctx, x, 232, 19, x % 68 === 8 ? '#357f52' : '#47aa6d');
  const lawn = ctx.createLinearGradient(0, 280, 0, 420);
  lawn.addColorStop(0, '#6fbf73');
  lawn.addColorStop(1, '#4c9a52');
  ctx.fillStyle = lawn;
  ctx.fillRect(0, 280, 560, 140);
  // Stepping stones.
  for (const [x, y, rx] of [[120, 398, 34], [196, 408, 40], [286, 400, 36], [380, 410, 42], [472, 400, 34]]) {
    ellipse(ctx, x, y, rx, 10, '#d8cfb8');
    ellipse(ctx, x, y - 2, rx - 6, 7, '#e8dfc9');
  }

  leafyTree(ctx, 516, 168, 1.25);
  leafyTree(ctx, 34, 196, 0.95);
  drawSunflower(ctx, 64, 300, diffs);
  drawSunflower(ctx, 512, 306, null);
  drawParasol(ctx, diffs);
  drawTable(ctx, diffs);
  drawDog(ctx, diffs);
  drawGnome(ctx, diffs);
  if (!diffs.has('butterfly')) drawButterfly(ctx, 448, 108, '#8e6cc8');
  drawButterfly(ctx, 150, 120, '#f28c38');

  // Flower beds along the front.
  const rnd = seeded(2024);
  const petals = ['#e88ca0', '#f2b33d', '#ffffff', '#e4572e', '#b388eb'];
  for (let i = 0; i < 16; i++) {
    const x = 18 + rnd() * 524;
    if (x > 180 && x < 440) continue;
    flower(ctx, x, 416, 26 + rnd() * 22, petals[Math.floor(rnd() * petals.length)]);
  }
}

function drawSunflower(ctx, x, groundY, diffs) {
  line(ctx, x, groundY, x + 4, groundY - 118, '#2e7d4f', 6);
  ellipse(ctx, x - 14, groundY - 56, 16, 7, '#3f9e63', -0.6);
  ellipse(ctx, x + 18, groundY - 82, 16, 7, '#47aa6d', 0.5);
  const cy = groundY - 132;
  const petals = diffs && diffs.has('sunflower') ? 9 : 14;
  for (let i = 0; i < petals; i++) {
    const a = (i / 14) * Math.PI * 2;
    ellipse(ctx, x + 4 + Math.cos(a) * 27, cy + Math.sin(a) * 27, 15, 7, '#f7b731', a);
  }
  circle(ctx, x + 4, cy, 21, '#7a4a21');
  circle(ctx, x + 4, cy, 15, '#8a5a33');
  const seeds = seeded(64);
  for (let i = 0; i < 22; i++) {
    const a = seeds() * Math.PI * 2;
    const r = seeds() * 12;
    circle(ctx, x + 4 + Math.cos(a) * r, cy + Math.sin(a) * r, 1.8, '#5d3a1a');
  }
}

function drawParasol(ctx, diffs) {
  const x = 282;
  const cy = 142;
  const radius = 130;
  line(ctx, x, 300, x, cy, '#8a4b16', 6);
  // Striped canopy wedges; one wedge is difference 7.
  const wedges = 8;
  for (let i = 0; i < wedges; i++) {
    const a1 = Math.PI + (i / wedges) * Math.PI;
    const a2 = Math.PI + ((i + 1) / wedges) * Math.PI;
    let color = i % 2 === 0 ? '#e4572e' : '#fff4e0';
    if (i === 5 && diffs.has('parasol')) color = '#1b998b';
    ctx.beginPath();
    ctx.moveTo(x, cy);
    ctx.arc(x, cy, radius, a1, a2);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  // Scalloped rim and finial.
  for (let i = 0; i <= wedges; i++) {
    const a = Math.PI + (i / wedges) * Math.PI;
    circle(ctx, x + Math.cos(a) * radius, cy + Math.sin(a) * radius, 9, i % 2 ? '#fff4e0' : '#e4572e');
  }
  line(ctx, x, cy - radius + 4, x, cy - radius - 12, '#8a4b16', 4);
  circle(ctx, x, cy - radius - 16, 8, '#f2b33d');
}

function drawTable(ctx, diffs) {
  const x = 282;
  // Tablecloth and legs.
  poly(ctx, [[x - 118, 292], [x + 118, 292], [x + 100, 356], [x - 100, 356]], '#fffaf0');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[x - 118 + i * 40, 292], [x - 98 + i * 40, 292], [x - 104 + i * 38, 356], [x - 118 + i * 38, 356]],
      i % 2 ? 'rgba(232,140,160,0.35)' : 'rgba(232,140,160,0.12)');
  }
  rect(ctx, x - 104, 356, 10, 40, '#8a4b16');
  rect(ctx, x + 94, 356, 10, 40, '#8a4b16');
  ellipse(ctx, x, 398, 128, 9, 'rgba(0,0,0,0.14)');
  // Lace edge.
  for (let i = 0; i < 12; i++) circle(ctx, x - 104 + i * 19, 354, 8, '#fffaf0');

  drawTeapot(ctx, x + 18, 292, diffs);
  // Cake stand with a layered cake.
  line(ctx, x - 72, 292, x - 72, 268, '#9aa3b2', 5);
  ellipse(ctx, x - 72, 268, 42, 7, '#d9d9d9');
  roundRect(ctx, x - 104, 238, 64, 30, 7, '#f7c8d8');
  rect(ctx, x - 104, 238, 64, 9, '#fff4f8');
  roundRect(ctx, x - 94, 216, 44, 24, 7, '#f2a7c3');
  rect(ctx, x - 94, 216, 44, 8, '#fff4f8');
  circle(ctx, x - 72, 210, 7, '#d90429');
  circle(ctx, x - 74, 208, 2.2, 'rgba(255,255,255,0.8)');
  // Teacups — difference 5 removes one of three.
  teacup(ctx, x + 78, 292, '#8ecae6');
  teacup(ctx, x + 110, 292, '#e88ca0');
  if (!diffs.has('cups')) teacup(ctx, x + 94, 268, '#ffd166');
  // Sandwich plate and jam pot.
  ellipse(ctx, x - 18, 292, 34, 7, '#d9d9d9');
  poly(ctx, [[x - 42, 290], [x - 18, 272], [x - 4, 290]], '#f7e3b8');
  poly(ctx, [[x - 24, 290], [x - 2, 274], [x + 12, 290]], '#f2d49b');
  roundRect(ctx, x + 44, 268, 20, 24, 5, '#d64541');
  rect(ctx, x + 42, 262, 24, 8, '#8a4b16');
}

function drawTeapot(ctx, x, baseY, diffs) {
  const body = diffs.has('teapot') ? '#1b998b' : '#e4572e';
  const dark = diffs.has('teapot') ? '#14756a' : '#b23d1a';
  ellipse(ctx, x, baseY - 22, 34, 26, body);
  ellipse(ctx, x - 8, baseY - 32, 14, 10, 'rgba(255,255,255,0.35)', -0.5);
  // Spout and handle.
  poly(ctx, [[x - 30, baseY - 34], [x - 52, baseY - 52], [x - 44, baseY - 58], [x - 24, baseY - 22]], body);
  arcStroke(ctx, x + 36, baseY - 26, 16, -Math.PI * 0.55, Math.PI * 0.55, dark, 7);
  // Lid and knob.
  ellipse(ctx, x, baseY - 47, 17, 7, dark);
  circle(ctx, x, baseY - 55, 6, '#ffd166');
  // Polka dots.
  for (const [dx, dy] of [[-16, -14], [4, -8], [18, -22], [-4, -30]]) {
    circle(ctx, x + dx, baseY + dy, 4, 'rgba(255,255,255,0.85)');
  }
  // Steam curls.
  arcStroke(ctx, x - 48, baseY - 68, 7, Math.PI * 1.05, Math.PI * 1.95, 'rgba(120,140,160,0.65)', 3);
  arcStroke(ctx, x - 40, baseY - 84, 6, Math.PI * 1.05, Math.PI * 1.95, 'rgba(120,140,160,0.45)', 3);
}

function teacup(ctx, x, baseY, color) {
  ellipse(ctx, x, baseY, 17, 4.5, '#d9d9d9');
  poly(ctx, [[x - 13, baseY - 16], [x + 13, baseY - 16], [x + 9, baseY - 2], [x - 9, baseY - 2]], color);
  ellipse(ctx, x, baseY - 16, 13, 4, '#8a5a33');
  arcStroke(ctx, x + 15, baseY - 9, 6, -Math.PI / 2, Math.PI / 2, color, 3.4);
}

function drawDog(ctx, diffs) {
  const x = 116;
  const y = 344;
  ellipse(ctx, x, y + 34, 56, 8, 'rgba(0,0,0,0.15)');
  // Tail wagging up.
  arcStroke(ctx, x - 42, y - 6, 26, Math.PI * 0.9, Math.PI * 1.55, '#f4ead8', 11);
  // Body and legs.
  ellipse(ctx, x, y, 48, 27, '#fbf4e4');
  rect(ctx, x - 34, y + 16, 13, 22, '#fbf4e4');
  rect(ctx, x + 22, y + 16, 13, 22, '#fbf4e4');
  ellipse(ctx, x - 28, y + 38, 11, 5, '#fbf4e4');
  ellipse(ctx, x + 30, y + 38, 11, 5, '#fbf4e4');
  // Brown patches — difference 2 removes the big one.
  if (!diffs.has('dogspot')) ellipse(ctx, x - 8, y - 6, 19, 14, '#b07a45', -0.3);
  ellipse(ctx, x + 26, y + 8, 11, 8, '#b07a45', 0.4);
  // Head, ear, snout.
  circle(ctx, x + 46, y - 22, 24, '#fbf4e4');
  ellipse(ctx, x + 34, y - 30, 10, 19, '#b07a45', 0.35);
  ellipse(ctx, x + 64, y - 14, 14, 10, '#fbf4e4');
  circle(ctx, x + 76, y - 17, 5.5, '#33415e');
  circle(ctx, x + 52, y - 28, 4.2, '#22304a');
  circle(ctx, x + 53.5, y - 29.5, 1.5, '#ffffff');
  arcStroke(ctx, x + 62, y - 6, 8, Math.PI * 0.1, Math.PI * 0.7, '#8a5a33', 2.6);
  // Tongue and collar.
  ellipse(ctx, x + 66, y + 1, 6, 9, '#e88ca0', 0.3);
  arcStroke(ctx, x + 40, y - 4, 17, Math.PI * 0.25, Math.PI * 0.95, '#d64541', 7);
  circle(ctx, x + 44, y + 12, 5, '#ffd166');
}

function drawGnome(ctx, diffs) {
  const x = 502;
  const y = 356;
  ellipse(ctx, x, y + 26, 30, 6, 'rgba(0,0,0,0.15)');
  // Boots and tunic.
  ellipse(ctx, x - 13, y + 24, 11, 6, '#33415e');
  ellipse(ctx, x + 13, y + 24, 11, 6, '#33415e');
  poly(ctx, [[x - 24, y + 22], [x - 16, y - 22], [x + 16, y - 22], [x + 24, y + 22]], '#3d6e8f');
  rect(ctx, x - 19, y + 2, 38, 8, '#5d3a1a');
  roundRect(ctx, x - 7, y + 1, 14, 10, 3, '#ffd166');
  // Beard and face.
  poly(ctx, [[x - 17, y - 34], [x + 17, y - 34], [x, y + 14]], '#f4f4f4');
  circle(ctx, x, y - 38, 15, '#f7c8a0');
  circle(ctx, x - 6, y - 40, 2.6, '#22304a');
  circle(ctx, x + 6, y - 40, 2.6, '#22304a');
  circle(ctx, x, y - 33, 5, '#f0a868');
  ellipse(ctx, x - 11, y - 33, 5, 3.4, 'rgba(232,140,160,0.8)');
  ellipse(ctx, x + 11, y - 33, 5, 3.4, 'rgba(232,140,160,0.8)');
  // Pointy hat — difference 4 recolors it.
  const hat = diffs.has('gnome') ? '#7d4a8f' : '#d64541';
  poly(ctx, [[x - 20, y - 48], [x + 6, y - 104], [x + 20, y - 48]], hat);
  ellipse(ctx, x, y - 48, 21, 6, hat);
  circle(ctx, x + 7, y - 102, 6, '#ffd166');
}

function drawButterfly(ctx, x, y, color) {
  ellipse(ctx, x - 13, y - 8, 15, 10, color, -0.6);
  ellipse(ctx, x + 13, y - 8, 15, 10, color, 0.6);
  ellipse(ctx, x - 11, y + 9, 11, 8, color, 0.5);
  ellipse(ctx, x + 11, y + 9, 11, 8, color, -0.5);
  circle(ctx, x - 14, y - 9, 4, 'rgba(255,255,255,0.75)');
  circle(ctx, x + 14, y - 9, 4, 'rgba(255,255,255,0.75)');
  ellipse(ctx, x, y, 4, 15, '#33415e');
  arcStroke(ctx, x - 6, y - 18, 7, Math.PI * 1.1, Math.PI * 1.8, '#33415e', 2);
  arcStroke(ctx, x + 6, y - 18, 7, Math.PI * 1.2, Math.PI * 1.9, '#33415e', 2);
}
