// the real payouts screenshot (unaltered). Image coords: 995×1056. Rows ≈ every 73px; columns: status 195–270 · cashback 320–425 · commission 515–600 · volume 675–725
export const ROWS = [23, 88, 153, 218, 288, 360, 433, 506, 579, 652, 725, 798, 871, 944, 1017];
// draw the screenshot so that image point (fx, fy) sits at canvas (cx, cy) with zoom z (1 = 1 image px per canvas px). dim: 0..1 focus on status+cashback
export function shot(ctx, X, fx, fy, z, cx, cy, o = {}) { const im = ctx.images.payouts; X.save(); X.globalAlpha *= (o.a ?? 1); X.translate(cx, cy); X.scale(z, z); X.translate(-fx, -fy);
  if (o.frame) { X.save(); X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 60 / z; X.fillStyle = '#FFFFFF'; X.beginPath(); X.roundRect(-14, -14, 995 + 28, 1056 + 28, 28 / z); X.fill(); X.restore(); }
  X.drawImage(im, 0, 0);
  const d = o.dim ?? 0; if (d > .002) { X.fillStyle = `rgba(0,5,26,${.62 * d})`; X.fillRect(430, 0, 565, 1056); X.fillRect(0, 0, 185, 1056); }
  if (o.box) o.box(X); X.restore(); }
export function rowBox(X, r, a, col = '147,249,255') { if (a <= .002) return; const y = ROWS[r]; X.save(); X.globalAlpha *= a; X.strokeStyle = `rgba(${col},1)`; X.lineWidth = 4; X.shadowColor = `rgba(${col},.8)`; X.shadowBlur = 14;
  X.beginPath(); X.roundRect(188, y - 24, 245, 48, 12); X.stroke(); X.restore(); }
