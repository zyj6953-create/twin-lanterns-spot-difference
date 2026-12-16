// Small canvas drawing primitives shared by every scene painter.
// Scene space is always 560 x 420 units, whatever the CSS size is.

export const SCENE_W = 560;
export const SCENE_H = 420;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function arcStroke(ctx, x, y, r, from, to, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, from, to);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// A puffy cartoon cloud centred on (x, y), scaled by s.
export function cloud(ctx, x, y, s, fill = 'rgba(255,255,255,0.95)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, fill);
  ellipse(ctx, x - 24 * s, y + 4 * s, 22 * s, 12 * s, fill);
  ellipse(ctx, x + 25 * s, y + 4 * s, 24 * s, 12 * s, fill);
  ellipse(ctx, x - 4 * s, y - 10 * s, 22 * s, 14 * s, fill);
}

// A little distant bird: two curved wings.
export function bird(ctx, x, y, s, color = '#33415e') {
  arcStroke(ctx, x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95, color, 2.4 * s);
  arcStroke(ctx, x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85, color, 2.4 * s);
}

// Five-point star, used for night skies and sparkle details.
export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

// Deterministic pseudo-random generator so both panels scatter identically.
export function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

// Scatter n small dots (stars, plankton, confetti) inside a box.
export function scatterDots(ctx, seed, n, box, colors, rMin, rMax) {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = box.x + rnd() * box.w;
    const y = box.y + rnd() * box.h;
    const r = rMin + rnd() * (rMax - rMin);
    circle(ctx, x, y, r, colors[Math.floor(rnd() * colors.length)]);
  }
}

// A leafy round tree with a trunk, canopy centred on (x, y).
export function leafyTree(ctx, x, y, s, greens = ['#2e7d4f', '#3f9e63', '#57b877']) {
  rect(ctx, x - 4 * s, y + 18 * s, 8 * s, 34 * s, '#7a4a21');
  circle(ctx, x, y, 30 * s, greens[0]);
  circle(ctx, x - 22 * s, y + 12 * s, 21 * s, greens[1]);
  circle(ctx, x + 22 * s, y + 12 * s, 21 * s, greens[1]);
  circle(ctx, x - 8 * s, y - 14 * s, 18 * s, greens[2]);
  circle(ctx, x + 12 * s, y - 8 * s, 15 * s, greens[2]);
}

// A pine tree: stacked triangles on a short trunk, tip at (x, y).
export function pineTree(ctx, x, y, s, greens = ['#14532d', '#1c6b3c', '#26854c']) {
  rect(ctx, x - 3.5 * s, y + 62 * s, 7 * s, 16 * s, '#5d3a1a');
  poly(ctx, [[x, y], [x - 17 * s, y + 34 * s], [x + 17 * s, y + 34 * s]], greens[2]);
  poly(ctx, [[x, y + 18 * s], [x - 23 * s, y + 54 * s], [x + 23 * s, y + 54 * s]], greens[1]);
  poly(ctx, [[x, y + 38 * s], [x - 28 * s, y + 76 * s], [x + 28 * s, y + 76 * s]], greens[0]);
}

// A simple flower: petals around a centre, on a stem from (x, groundY).
export function flower(ctx, x, groundY, h, petal, centre = '#ffd166') {
  line(ctx, x, groundY, x, groundY - h, '#2e7d4f', 3);
  ellipse(ctx, x - 6, groundY - h * 0.45, 7, 3.5, '#3f9e63', -0.6);
  const cy = groundY - h;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ellipse(ctx, x + Math.cos(a) * 8, cy + Math.sin(a) * 8, 7, 5, petal, a);
  }
  circle(ctx, x, cy, 5.5, centre);
}
