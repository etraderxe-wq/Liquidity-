// S2 3.9–5.8 — silence beat, then impact: the 100% commission bar cracks and starts to tilt toward the trader
import { bg, glow, say, word, rays, W, LS, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's2', draw(t, lt, ctx) { const { X, at } = ctx;
  const t0 = W(ctx, 'l3', 0), imp = at(t, t0 - .04, t0 + .25, 'expoOut');
  X.fillStyle = '#00030F'; X.fillRect(0, 0, 1080, 1920);
  if (imp > .002) { X.save(); X.globalAlpha = imp; bg(ctx, t, { k: .8 }); X.restore(); }
  const shake = t < t0 + .35 && t > t0 ? Math.sin(t * 90) * 10 * (1 - at(t, t0, t0 + .35)) : 0; X.save(); X.translate(shake, 0);
  rays(ctx, X, 540, 1000, t, .22 * imp * (1 - at(t, t0 + .3, t0 + 1.2)));
  // the bar: 100% partner → cracks at "المعادلة"
  const bx = 140, by = 960, bw = 800, bh = 90, crack = at(t, W(ctx, 'l3', 2) - .05, W(ctx, 'l3', 2) + .5, 'expoOut');
  X.save(); X.globalAlpha = imp; X.beginPath(); X.roundRect(bx, by, bw, bh, 45); X.fillStyle = 'rgba(3,11,36,.9)'; X.fill(); X.strokeStyle = 'rgba(147,249,255,.5)'; X.lineWidth = 2; X.stroke();
  const fillW = bw * (1 - .6 * crack); X.save(); X.beginPath(); X.roundRect(bx, by, bw, bh, 45); X.clip(); const g = X.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, '#3977D5'); g.addColorStop(1, '#57A1EF');
  X.fillStyle = g; X.fillRect(bx, by, fillW, bh); X.fillStyle = 'rgba(147,249,255,.95)'; X.fillRect(bx + fillW, by, bw - fillW, bh); X.restore();
  if (crack > .002) { X.strokeStyle = '#FCFCFC'; X.lineWidth = 4; X.beginPath(); const cxk = bx + fillW; X.moveTo(cxk, by - 30); X.lineTo(cxk - 14, by + 30); X.lineTo(cxk + 10, by + 60); X.lineTo(cxk - 6, by + bh + 30); X.stroke(); glow(X, cxk, by + bh / 2, 90, 160, '147,249,255', .6 * (1 - crack * .6)); }
  ctx.text(X, crack > .5 ? '40%' : '100%', bx + 40, by + 60, { family: 'Michroma', size: 30, color: INK, dir: 'ltr', align: 'left' });
  ctx.text(X, 'PARTNER', bx, by - 30, { family: 'Michroma', size: 18, color: MUT, dir: 'ltr', align: 'left', letterSpacing: 6 });
  ctx.text(X, 'YOU', bx + bw, by - 30, { family: 'Michroma', size: 18, color: CY, dir: 'ltr', align: 'right', letterSpacing: 6, alpha: crack });
  ctx.text(X, '?', bx + bw - 50, by + 62, { family: 'Michroma', size: 34, color: '#00051A', dir: 'ltr', alpha: crack });
  X.restore();
  say(ctx, 'خل نغيّر المعادلة', 540, 640, t0 - .05, t, { size: 96, weight: 900, st: .16, hl: ['المعادلة'] });
  word(ctx, X, "LET'S CHANGE THE EQUATION", 540, 1250, W(ctx, 'l3', 2), t, { size: 26, ls: 8, color: LB, stagger: .015 });
  X.restore();
} });
