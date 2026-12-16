// Level 5 — Rainy City Street. Buses, umbrellas, neon signs and puddles
// that mirror the lights.

import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, arcStroke, seeded,
} from '../draw-helpers.js';

export const cityLevel = {
  id: 'city',
  name: 'Rainy City Street',
  seconds: 160,
  hints: 3,
  paint: paintCity,
  differences: [
    { id: 'traffic', x: 516, y: 168, r: 32, label: 'The traffic light changed' },
    { id: 'umbrella', x: 152, y: 198, r: 44, label: 'An umbrella changed colour' },
    { id: 'passenger', x: 330, y: 262, r: 32, label: 'A bus passenger got off' },
    { id: 'duck', x: 238, y: 382, r: 32, label: 'The puddle duck swam away' },
    { id: 'cat', x: 84, y: 128, r: 32, label: 'The window cat left' },
    { id: 'neon', x: 416, y: 108, r: 36, label: 'The neon sign lost a letter' },
    { id: 'boots', x: 452, y: 356, r: 30, label: 'The child got new boots' },
    { id: 'taxi', x: 100, y: 264, r: 32, label: 'The taxi sign went dark' },
  ],
};

function paintCity(ctx, diffs) {
  skyGradient(ctx, [[0, '#5a6b8c'], [0.6, '#8494b3'], [1, '#a8b4c9']]);
  drawBuildings(ctx, diffs);
  drawShopfronts(ctx, diffs);
  drawStreet(ctx);
  drawBus(ctx, diffs);
  drawTaxi(ctx, diffs);
  drawPedestrians(ctx, diffs);
  drawTrafficLight(ctx, diffs);
  drawRain(ctx);
  drawPuddles(ctx, diffs);
}

function drawBuildings(ctx, diffs) {
  const blocks = [
    { x: 0, w: 118, h: 252, color: '#7d6a8f' },
    { x: 122, w: 104, h: 300, color: '#5f7a99' },
    { x: 230, w: 128, h: 232, color: '#8f6a6a' },
    { x: 362, w: 110, h: 286, color: '#647d6e' },
    { x: 476, w: 84, h: 244, color: '#77688c' },
  ];
  const rnd = seeded(314);
  for (const b of blocks) {
    rect(ctx, b.x, 300 - b.h, b.w, b.h, b.color);
    rect(ctx, b.x, 300 - b.h, b.w, 8, 'rgba(0,0,0,0.25)');
    for (let wy = 300 - b.h + 22; wy < 262; wy += 38) {
      for (let wx = b.x + 14; wx < b.x + b.w - 20; wx += 32) {
        const lit = rnd() > 0.42;
        roundRect(ctx, wx, wy, 19, 25, 3, lit ? '#ffd98a' : '#3c4a63');
        rect(ctx, wx + 8, wy, 3, 25, 'rgba(0,0,0,0.25)');
      }
    }
  }
  // The cat sits in one lit window — difference 5.
  const cx = 84;
  const cy = 128;
  roundRect(ctx, cx - 20, cy - 26, 40, 52, 4, '#ffe9b0');
  rect(ctx, cx - 2, cy - 26, 4, 52, 'rgba(0,0,0,0.25)');
  if (!diffs.has('cat')) {
    ellipse(ctx, cx, cy + 12, 13, 15, '#33415e');
    circle(ctx, cx, cy - 6, 10, '#33415e');
    poly(ctx, [[cx - 9, cy - 12], [cx - 7, cy - 22], [cx - 2, cy - 14]], '#33415e');
    poly(ctx, [[cx + 9, cy - 12], [cx + 7, cy - 22], [cx + 2, cy - 14]], '#33415e');
    arcStroke(ctx, cx + 13, cy + 16, 10, Math.PI * 1.2, Math.PI * 2.05, '#33415e', 5);
    circle(ctx, cx - 4, cy - 7, 1.8, '#ffd166');
    circle(ctx, cx + 4, cy - 7, 1.8, '#ffd166');
  }
  rect(ctx, cx - 24, cy + 26, 48, 6, '#4a3a5c');
}

function drawShopfronts(ctx, diffs) {
  // Cafe with striped awning on the left.
  rect(ctx, 8, 238, 150, 64, '#4a3a5c');
  roundRect(ctx, 20, 252, 56, 42, 4, '#ffe9b0');
  roundRect(ctx, 88, 252, 34, 50, 4, '#6b4a7a');
  circle(ctx, 116, 278, 3, '#ffd166');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[6 + i * 26, 238], [32 + i * 26, 238], [36 + i * 26, 220], [2 + i * 26, 220]],
      i % 2 ? '#fff4e0' : '#d64541');
  }
  // Neon sign over the right shop — difference 6 drops a letter.
  rect(ctx, 356, 238, 150, 64, '#3c4a63');
  roundRect(ctx, 368, 254, 58, 40, 4, '#bfe6f2');
  roundRect(ctx, 438, 254, 34, 48, 4, '#54678a');
  roundRect(ctx, 362, 84, 108, 48, 12, 'rgba(20,24,48,0.85)');
  ctx.font = 'bold 30px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = '#ff5d8f';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#ffd3e2';
  ctx.fillText(diffs.has('neon') ? 'CAF' : 'CAFE', 416, 119);
  ctx.shadowBlur = 0;
  ctx.textAlign = 'left';
}

function drawStreet(ctx) {
  rect(ctx, 0, 300, 560, 26, '#9aa3b2');
  rect(ctx, 0, 300, 560, 5, '#c3cad6');
  const road = ctx.createLinearGradient(0, 326, 0, 420);
  road.addColorStop(0, '#4a5468');
  road.addColorStop(1, '#333d52');
  ctx.fillStyle = road;
  ctx.fillRect(0, 326, 560, 94);
  // Dashed centre line, smeared by the wet road.
  for (let x = 6; x < 560; x += 56) {
    roundRect(ctx, x, 368, 34, 7, 3, 'rgba(255,217,138,0.75)');
  }
}

function drawBus(ctx, diffs) {
  const x = 252;
  const y = 232;
  roundRect(ctx, x, y, 190, 88, 16, '#e8a13a');
  rect(ctx, x, y + 58, 190, 10, '#c47f24');
  // Windows with passengers; one seat empties in the twin — difference 3.
  const skins = ['#f7c8a0', '#c98d5f', '#8a5a33', '#f7c8a0'];
  const hairs = ['#33415e', '#5d3a1a', '#101828', '#b23d2e'];
  for (let i = 0; i < 4; i++) {
    const wx = x + 14 + i * 44;
    roundRect(ctx, wx, y + 14, 36, 38, 6, '#cfeaf5');
    if (!(i === 1 && diffs.has('passenger'))) {
      circle(ctx, wx + 18, y + 34, 10, skins[i]);
      arcStroke(ctx, wx + 18, y + 31, 10, Math.PI, Math.PI * 2, hairs[i], 7);
      ellipse(ctx, wx + 18, y + 52, 13, 8, ['#1b998b', '#d64541', '#5b8e7d', '#7d4a8f'][i]);
    }
  }
  // Route sign, wheels, lights.
  roundRect(ctx, x + 62, y - 16, 66, 20, 6, '#22304a');
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.fillStyle = '#ffd98a';
  ctx.textAlign = 'center';
  ctx.fillText('12 · HARBOR', x + 95, y - 1);
  ctx.textAlign = 'left';
  circle(ctx, x + 38, y + 90, 17, '#22304a');
  circle(ctx, x + 38, y + 90, 8, '#9aa3b2');
  circle(ctx, x + 152, y + 90, 17, '#22304a');
  circle(ctx, x + 152, y + 90, 8, '#9aa3b2');
  circle(ctx, x + 182, y + 66, 7, '#fff3c4');
  ellipse(ctx, x + 196, y + 70, 16, 9, 'rgba(255,240,180,0.35)');
}

function drawTaxi(ctx, diffs) {
  const x = 36;
  const y = 282;
  // Body and cabin.
  roundRect(ctx, x, y + 18, 128, 34, 12, '#f2b33d');
  poly(ctx, [[x + 22, y + 20], [x + 40, y - 8], [x + 92, y - 8], [x + 110, y + 20]], '#f2b33d');
  poly(ctx, [[x + 30, y + 16], [x + 44, y - 4], [x + 62, y - 4], [x + 62, y + 16]], '#cfeaf5');
  poly(ctx, [[x + 68, y + 16], [x + 68, y - 4], [x + 88, y - 4], [x + 102, y + 16]], '#cfeaf5');
  // Checker stripe.
  for (let i = 0; i < 8; i++) {
    if (i % 2 === 0) rect(ctx, x + 8 + i * 14, y + 36, 14, 8, '#22304a');
  }
  circle(ctx, x + 28, y + 54, 14, '#22304a');
  circle(ctx, x + 28, y + 54, 6.5, '#9aa3b2');
  circle(ctx, x + 100, y + 54, 14, '#22304a');
  circle(ctx, x + 100, y + 54, 6.5, '#9aa3b2');
  circle(ctx, x + 122, y + 34, 6, '#fff3c4');
  // Roof sign — difference 8 switches it off.
  const lit = !diffs.has('taxi');
  if (lit) ellipse(ctx, x + 64, y - 18, 30, 13, 'rgba(255,214,120,0.4)');
  roundRect(ctx, x + 46, y - 26, 36, 17, 5, lit ? '#ffe29a' : '#8a8f9e');
  ctx.font = 'bold 11px Trebuchet MS, sans-serif';
  ctx.fillStyle = '#22304a';
  ctx.textAlign = 'center';
  ctx.fillText('TAXI', x + 64, y - 13);
  ctx.textAlign = 'left';
}

function drawPedestrians(ctx, diffs) {
  person(ctx, 150, 322, {
    coat: '#d64541',
    umbrella: diffs.has('umbrella') ? '#1b998b' : '#f2b33d',
    skin: '#f7c8a0', hair: '#5d3a1a', scale: 1,
  });
  person(ctx, 206, 330, {
    coat: '#3d6e8f', umbrella: '#7d4a8f', skin: '#8a5a33', hair: '#101828', scale: 0.92,
  });
  // Child in rain boots — difference 7 recolors the boots.
  const cx = 452;
  const cy = 330;
  circle(ctx, cx, cy - 44, 13, '#c98d5f');
  arcStroke(ctx, cx, cy - 47, 13, Math.PI, Math.PI * 2, '#101828', 8);
  roundRect(ctx, cx - 14, cy - 32, 28, 36, 9, '#f2b33d');
  rect(ctx, cx - 12, cy + 4, 9, 18, '#3d6e8f');
  rect(ctx, cx + 4, cy + 4, 9, 18, '#3d6e8f');
  const boot = diffs.has('boots') ? '#1b998b' : '#d64541';
  roundRect(ctx, cx - 15, cy + 18, 13, 14, 4, boot);
  roundRect(ctx, cx + 2, cy + 18, 13, 14, 4, boot);
  // Small umbrella held over the child.
  line(ctx, cx + 16, cy - 6, cx + 4, cy - 66, '#33415e', 3.4);
  ctx.beginPath();
  ctx.arc(cx + 2, cy - 62, 40, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = '#e88ca0';
  ctx.fill();
}

function person(ctx, x, groundY, opts) {
  const s = opts.scale;
  // Legs and shoes.
  line(ctx, x - 6 * s, groundY - 34 * s, x - 10 * s, groundY, '#33415e', 8 * s);
  line(ctx, x + 6 * s, groundY - 34 * s, x + 13 * s, groundY, '#33415e', 8 * s);
  ellipse(ctx, x - 12 * s, groundY + 2, 9 * s, 4 * s, '#22304a');
  ellipse(ctx, x + 16 * s, groundY + 2, 9 * s, 4 * s, '#22304a');
  // Coat.
  poly(ctx, [
    [x - 17 * s, groundY - 30 * s], [x - 13 * s, groundY - 78 * s],
    [x + 13 * s, groundY - 78 * s], [x + 17 * s, groundY - 30 * s],
  ], opts.coat);
  rect(ctx, x - 14 * s, groundY - 52 * s, 28 * s, 6 * s, 'rgba(0,0,0,0.2)');
  // Head and hair.
  circle(ctx, x, groundY - 92 * s, 14 * s, opts.skin);
  arcStroke(ctx, x, groundY - 95 * s, 14 * s, Math.PI * 0.95, Math.PI * 2.05, opts.hair, 9 * s);
  // Arm up to the umbrella handle.
  line(ctx, x + 10 * s, groundY - 70 * s, x + 22 * s, groundY - 52 * s, opts.coat, 8 * s);
  line(ctx, x + 22 * s, groundY - 52 * s, x + 6 * s, groundY - 118 * s, '#33415e', 3.4);
  // Umbrella canopy with scalloped edge — difference 2 for one walker.
  ctx.beginPath();
  ctx.arc(x + 4 * s, groundY - 112 * s, 52 * s, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = opts.umbrella;
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + (i / 4) * Math.PI;
    circle(ctx, x + 4 * s + Math.cos(a) * 52 * s, groundY - 112 * s + Math.sin(a) * 52 * s,
      7 * s, opts.umbrella);
  }
  line(ctx, x + 4 * s, groundY - 164 * s, x + 4 * s, groundY - 112 * s, 'rgba(0,0,0,0.18)', 3);
  circle(ctx, x + 4 * s, groundY - 166 * s, 4 * s, '#33415e');
}

function drawTrafficLight(ctx, diffs) {
  const x = 516;
  line(ctx, x, 326, x, 196, '#33415e', 7);
  roundRect(ctx, x - 17, 122, 34, 92, 10, '#22304a');
  const green = diffs.has('traffic');
  circle(ctx, x, 142, 11, green ? '#5a2a2a' : '#ff4d4d');
  circle(ctx, x, 168, 11, '#6b5a2a');
  circle(ctx, x, 194, 11, green ? '#3ddc84' : '#274a38');
  if (!green) circle(ctx, x, 142, 19, 'rgba(255,77,77,0.28)');
  else circle(ctx, x, 194, 19, 'rgba(61,220,132,0.28)');
  // Pedestrian signal box lower down.
  roundRect(ctx, x - 13, 232, 26, 34, 6, '#22304a');
  circle(ctx, x, 244, 5, green ? '#3ddc84' : '#ff8c42');
  line(ctx, x, 249, x, 258, green ? '#3ddc84' : '#ff8c42', 3.4);
}

function drawRain(ctx) {
  const rnd = seeded(999);
  ctx.strokeStyle = 'rgba(210,230,250,0.5)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const x = rnd() * 570;
    const y = rnd() * 420;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y + 13);
    ctx.stroke();
  }
}

function drawPuddles(ctx, diffs) {
  const puddles = [
    [110, 396, 58], [238, 386, 66], [392, 402, 74], [508, 384, 44],
  ];
  for (const [x, y, rx] of puddles) {
    ellipse(ctx, x, y, rx, 11, 'rgba(150,190,225,0.5)');
    ellipse(ctx, x - rx * 0.3, y - 2, rx * 0.4, 5, 'rgba(255,217,138,0.45)');
    arcStroke(ctx, x + rx * 0.35, y, 9, 0, Math.PI * 2, 'rgba(255,255,255,0.5)', 1.8);
    arcStroke(ctx, x - rx * 0.55, y + 2, 6, 0, Math.PI * 2, 'rgba(255,255,255,0.4)', 1.6);
  }
  // A rubber duck enjoying the biggest puddle — difference 4.
  if (!diffs.has('duck')) {
    const x = 238;
    const y = 378;
    ellipse(ctx, x, y, 17, 12, '#ffd93d');
    circle(ctx, x + 13, y - 11, 9.5, '#ffd93d');
    poly(ctx, [[x + 20, y - 13], [x + 31, y - 9], [x + 20, y - 6]], '#f28c38');
    circle(ctx, x + 15, y - 13, 2, '#22304a');
    ellipse(ctx, x - 4, y - 3, 10, 6, '#f2c230', -0.3);
    poly(ctx, [[x - 16, y - 4], [x - 24, y - 12], [x - 12, y + 2]], '#ffd93d');
  }
}
