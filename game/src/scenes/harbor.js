// Level 1 — Harbor Dawn. A lighthouse, two boats and a row of shore houses
// at sunrise. The twin panel applies the difference ids it is handed.

import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line,
  cloud, bird, scatterDots, seeded,
} from '../draw-helpers.js';

export const harborLevel = {
  id: 'harbor',
  name: 'Harbor Dawn',
  seconds: 120,
  hints: 3,
  paint: paintHarbor,
  differences: [
    { id: 'flag', x: 118, y: 62, r: 30, label: 'The lighthouse flag changed colour' },
    { id: 'sail', x: 306, y: 238, r: 42, label: 'The big sail lost its red stripe' },
    { id: 'bird', x: 428, y: 66, r: 30, label: 'A gull flew away' },
    { id: 'window', x: 408, y: 252, r: 30, label: 'A cottage window went dark' },
    { id: 'buoy', x: 178, y: 356, r: 30, label: 'The buoy lost its white band' },
  ],
};

function paintHarbor(ctx, diffs) {
  skyGradient(ctx, [[0, '#7ec8e3'], [0.45, '#f9d976'], [0.72, '#f6a56b'], [1, '#e8836b']]);

  // Sun with soft rays, low over the water on the right.
  const sunX = 468;
  const sunY = 96;
  circle(ctx, sunX, sunY, 52, 'rgba(255,214,120,0.35)');
  circle(ctx, sunX, sunY, 38, '#ffd66e');
  circle(ctx, sunX, sunY, 31, '#ffe29a');

  cloud(ctx, 150, 58, 0.9, 'rgba(255,244,224,0.95)');
  cloud(ctx, 330, 42, 0.7, 'rgba(255,244,224,0.9)');
  cloud(ctx, 505, 150, 0.62, 'rgba(255,238,214,0.85)');
  cloud(ctx, 60, 128, 0.55, 'rgba(255,238,214,0.8)');

  bird(ctx, 240, 84, 1);
  bird(ctx, 282, 104, 0.8);
  bird(ctx, 372, 128, 0.9);
  if (!diffs.has('bird')) bird(ctx, 428, 66, 1.05);

  // Far headland behind the cottages.
  poly(ctx, [[210, 288], [300, 218], [392, 244], [470, 288]], '#7d9b76');
  poly(ctx, [[380, 288], [470, 230], [560, 262], [560, 288]], '#68855f');

  drawCottages(ctx, diffs);
  drawLighthouse(ctx, diffs);

  // Sea.
  const sea = ctx.createLinearGradient(0, 288, 0, 420);
  sea.addColorStop(0, '#3d8fa8');
  sea.addColorStop(1, '#1d5f7a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 288, 560, 132);

  // Sun glitter path on the water.
  const rnd = seeded(77);
  for (let i = 0; i < 46; i++) {
    const y = 296 + rnd() * 112;
    const spread = 14 + (y - 296) * 0.55;
    const x = sunX + (rnd() - 0.5) * 2 * spread;
    const w = 8 + rnd() * 22;
    roundRect(ctx, x - w / 2, y, w, 3, 1.5, 'rgba(255,214,120,0.55)');
  }
  // Gentle wave strokes everywhere else.
  const waves = seeded(31);
  for (let i = 0; i < 38; i++) {
    const x = 12 + waves() * 536;
    const y = 298 + waves() * 108;
    line(ctx, x, y, x + 16 + waves() * 14, y, 'rgba(255,255,255,0.35)', 2.4);
  }

  drawSailboat(ctx, diffs);
  drawFishingBoat(ctx);
  drawBuoy(ctx, diffs);

  // Foreground rocks under the lighthouse.
  poly(ctx, [[0, 420], [0, 352], [52, 330], [118, 344], [158, 378], [150, 420]], '#5b5f6e');
  poly(ctx, [[0, 420], [0, 378], [64, 362], [120, 384], [112, 420]], '#484c5a');
  scatterDots(ctx, 9, 26, { x: 6, y: 348, w: 140, h: 64 }, ['rgba(255,255,255,0.25)'], 1, 2.6);
}

function drawLighthouse(ctx, diffs) {
  const x = 96;
  // Tapered tower with red bands.
  poly(ctx, [[x - 26, 344], [x - 17, 150], [x + 17, 150], [x + 26, 344]], '#f7f3e8');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 26, 344);
  ctx.lineTo(x - 17, 150);
  ctx.lineTo(x + 17, 150);
  ctx.lineTo(x + 26, 344);
  ctx.closePath();
  ctx.clip();
  rect(ctx, x - 28, 186, 56, 34, '#d64541');
  rect(ctx, x - 28, 256, 56, 36, '#d64541');
  rect(ctx, x - 28, 322, 56, 24, '#d64541');
  ctx.restore();
  // Door and two windows.
  roundRect(ctx, x - 9, 306, 18, 38, 8, '#33415e');
  circle(ctx, x + 5, 326, 2.2, '#ffd166');
  roundRect(ctx, x - 7, 232, 14, 18, 5, '#ffd166');
  roundRect(ctx, x - 7, 166, 14, 16, 5, '#33415e');
  // Gallery, lamp room and roof.
  rect(ctx, x - 24, 140, 48, 10, '#33415e');
  rect(ctx, x - 15, 112, 30, 28, '#ffe9a8');
  rect(ctx, x - 15, 112, 6, 28, '#33415e');
  rect(ctx, x + 9, 112, 6, 28, '#33415e');
  circle(ctx, x, 126, 8, '#fff3c4');
  poly(ctx, [[x - 22, 112], [x, 84], [x + 22, 112]], '#b23d2e');
  // Flag on the roof pole — difference 1.
  line(ctx, x, 84, x, 52, '#33415e', 3);
  poly(
    ctx,
    [[x, 52], [x + 30, 60], [x, 70]],
    diffs.has('flag') ? '#1b998b' : '#e4572e',
  );
  // Light beam sweeping right.
  poly(ctx, [[x + 16, 118], [300, 84], [300, 150], [x + 16, 134]], 'rgba(255,240,180,0.20)');
}

function drawCottages(ctx, diffs) {
  const houses = [
    { x: 196, w: 58, wall: '#f4e3c1', roof: '#b23d2e' },
    { x: 262, w: 66, wall: '#f9efe0', roof: '#7a4a21' },
    { x: 336, w: 54, wall: '#e8f0e2', roof: '#3d6e8f' },
    { x: 398, w: 62, wall: '#f6dfc9', roof: '#94503a' },
    { x: 468, w: 56, wall: '#efe6f2', roof: '#5d4a7a' },
  ];
  for (const [i, h] of houses.entries()) {
    const top = 288 - 46;
    rect(ctx, h.x, top, h.w, 46, h.wall);
    poly(ctx, [[h.x - 6, top], [h.x + h.w / 2, top - 30], [h.x + h.w + 6, top]], h.roof);
    rect(ctx, h.x + h.w - 16, top - 24, 9, 18, '#8a8f9e');
    roundRect(ctx, h.x + h.w / 2 - 8, top + 22, 16, 24, 4, '#5d3a1a');
    // Two windows each; one of them is difference 4.
    const lit = !(i === 3 && diffs.has('window'));
    roundRect(ctx, h.x + 8, top + 12, 13, 15, 3, '#ffd166');
    roundRect(ctx, h.x + h.w - 21, top + 12, 13, 15, 3, lit ? '#ffd166' : '#33415e');
  }
  // Shore path and grass tufts.
  rect(ctx, 180, 284, 380, 8, '#c9b083');
}

function drawSailboat(ctx, diffs) {
  const x = 306;
  const deckY = 322;
  // Mast and rigging.
  line(ctx, x, deckY, x, 196, '#5d3a1a', 4);
  line(ctx, x, 200, x + 58, deckY - 4, 'rgba(51,65,94,0.6)', 1.6);
  line(ctx, x, 200, x - 52, deckY - 4, 'rgba(51,65,94,0.6)', 1.6);
  // Main sail — difference 2 is its red stripe.
  poly(ctx, [[x + 4, 204], [x + 4, deckY - 8], [x + 56, deckY - 8]], '#fffaf0');
  if (!diffs.has('sail')) {
    poly(ctx, [[x + 4, 252], [x + 30, 252], [x + 44, deckY - 8], [x + 4, deckY - 8]], '#e4572e');
  }
  // Jib sail.
  poly(ctx, [[x - 4, 214], [x - 4, deckY - 8], [x - 48, deckY - 8]], '#ffe9c9');
  // Pennant.
  poly(ctx, [[x, 196], [x + 22, 201], [x, 207]], '#1b998b');
  // Hull.
  poly(ctx, [[x - 58, deckY], [x + 62, deckY], [x + 44, deckY + 24], [x - 38, deckY + 24]], '#8a4b16');
  rect(ctx, x - 58, deckY, 120, 6, '#6e3a10');
  circle(ctx, x - 24, deckY + 13, 4.5, '#ffd166');
  circle(ctx, x + 2, deckY + 13, 4.5, '#ffd166');
  circle(ctx, x + 28, deckY + 13, 4.5, '#ffd166');
  ellipse(ctx, x + 2, deckY + 30, 62, 6, 'rgba(255,255,255,0.35)');
}

function drawFishingBoat(ctx) {
  const x = 472;
  const y = 356;
  poly(ctx, [[x - 42, y], [x + 46, y], [x + 32, y + 20], [x - 28, y + 20]], '#2e6f8e');
  rect(ctx, x - 42, y, 88, 6, '#1d4e63');
  roundRect(ctx, x - 14, y - 24, 34, 24, 4, '#f4e3c1');
  roundRect(ctx, x - 8, y - 19, 12, 11, 2, '#33415e');
  roundRect(ctx, x + 8, y - 19, 9, 11, 2, '#ffd166');
  line(ctx, x + 30, y, x + 30, y - 38, '#5d3a1a', 3);
  circle(ctx, x + 30, y - 42, 4, '#e4572e');
  ellipse(ctx, x + 2, y + 26, 48, 5, 'rgba(255,255,255,0.3)');
}

function drawBuoy(ctx, diffs) {
  const x = 178;
  const y = 356;
  ellipse(ctx, x, y + 16, 26, 5, 'rgba(255,255,255,0.4)');
  poly(ctx, [[x - 13, y + 14], [x - 8, y - 16], [x + 8, y - 16], [x + 13, y + 14]], '#d64541');
  // White band — difference 5 removes it.
  if (!diffs.has('buoy')) {
    poly(ctx, [[x - 11, y + 4], [x + 11, y + 4], [x + 12, y + 12], [x - 12, y + 12]], '#fffaf0');
  }
  rect(ctx, x - 3, y - 30, 6, 15, '#33415e');
  circle(ctx, x, y - 35, 6, '#ffd166');
}
