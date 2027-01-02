// S2 3.9–9.9 — they traded with their own money; I shared my commission. The list scrolls, each paid cashback lights up in turn.
import { bg, glow, tag, CY, LB, INK, MUT } from './k.js';
import { shot, rowBox, ROWS } from './pay.js';
import { captions } from './cap.js';
MOTION.scene({ id: 's2', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .5 });
  const W = (l, i) => ctx.wordTime(l, i).s, sh = W('l3', 1);
  // slow scroll down the list; zoom in on status+cashback
  const sc = at(t, 3.9, 9.9, 'sineInOut'), fy = 330 + 420 * sc, z = 2.3;
  X.save(); X.beginPath(); X.roundRect(90, 420, 900, 880, 30); X.clip();
  shot(ctx, X, 312, fy, z, 540, 860, { dim: 1, box: X2 => { for (let r = 0; r < ROWS.length; r++) { const a = at(t, sh + r * .09, sh + r * .09 + .25) * (1 - at(t, sh + r * .09 + .5, sh + r * .09 + 1.1) * .6); rowBox(X2, r, a); } } });
  X.restore(); X.save(); X.strokeStyle = 'rgba(147,249,255,.45)'; X.lineWidth = 2; X.beginPath(); X.roundRect(90, 420, 900, 880, 30); X.stroke(); X.restore();
  // keyword tags, synced
  tag(ctx, X, 'THEY TRADED', 540, 300, at(t, W('l2', 1) - .05, W('l2', 1) + .25) * (1 - at(t, W('l2', 2) - .1, W('l2', 2) + .1)), { size: 26, col: INK, fill: 'rgba(3,11,36,.9)' });
  tag(ctx, X, 'RISK · THEIR OWN CAPITAL', 540, 300, at(t, W('l2', 2) - .05, W('l2', 2) + .25) * (1 - at(t, W('l3', 0) - .15, W('l3', 0) + .05)), { size: 26, col: '#FF8A96', fill: 'rgba(40,6,16,.6)' });
  const s3 = at(t, W('l3', 1) - .05, W('l3', 1) + .3, 'backOut'); if (s3 > .002) { glow(X, 540, 300, 380, 90, '147,249,255', .25 * Math.min(1, s3)); tag(ctx, X, 'SHARED · MY COMMISSION', 540, 300, Math.min(1, s3), { size: 28 }); }
  captions(ctx, t);
} });
