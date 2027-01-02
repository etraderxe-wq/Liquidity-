// S3 9.9–15.2 — the question, a held beat, then the total: fast counter that stops on 1,574 د.ك
import { bg, glow, say, rays, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's3', draw(t, lt, ctx) { const { X, at } = ctx;
  const W = (l, i) => ctx.wordTime(l, i).s, q = ctx.lineSpan('l4'), c0 = W('l5', 0) - .05, c1 = ctx.wordTime('l5', 3).e + .05;
  bg(ctx, t * .4, { k: .35 + .5 * at(t, c0, c0 + .4) });                       // world slows + darkens on the question
  const qa = 1 - at(t, c0 - .2, c0 + .05);
  if (qa > .002) { X.save(); X.globalAlpha = qa; X.translate(0, 8 * Math.sin(t * .8)); say(ctx, 'تدري جم رجّعت لهم؟', 540, 900, q.s - .1, t, { size: 96, weight: 900, st: .2, hl: ['رجّعت'] }); X.restore(); }
  const k = at(t, c0, c0 + .25, 'expoOut'); if (k <= .002) return;
  const p = at(t, c0, c1, 'quartOut'), v = Math.round(1574 * p), landed = t >= c1, pop = landed ? 1 + .08 * (1 - at(t, c1, c1 + .3, 'expoOut')) : 1;
  rays(ctx, X, 540, 860, t, .24 * k * (landed ? 1 : .5), 16, 1200); glow(X, 540, 860, 520, 360, '147,249,255', .32 * k);
  X.save(); X.globalAlpha = k; X.translate(540, 940); X.scale(pop, pop); X.font = '900 320px Tajawal'; X.textAlign = 'center'; X.direction = 'ltr';
  const g = X.createLinearGradient(0, -260, 0, 0); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.45, CY); g.addColorStop(1, LB); X.shadowColor = 'rgba(147,249,255,.75)'; X.shadowBlur = 90; X.fillStyle = g; X.fillText(v.toLocaleString('en-US'), 0, 0); X.shadowBlur = 0; X.fillText(v.toLocaleString('en-US'), 0, 0); X.restore();
  ctx.text(X, 'د.ك', 540, 1090, { family: 'Tajawal', weight: 900, size: 110, color: INK, dir: 'rtl', alpha: k, shadow: { blur: 30, y: 0, color: 'rgba(147,249,255,.5)' } });
  const la = at(t, c1, c1 + .4);
  ctx.text(X, 'كاش باك رجع لعملائي', 540, 1230, { family: 'Tajawal', weight: 800, size: 62, color: CY, dir: 'rtl', alpha: la, shadow: { blur: 26, y: 0, color: 'rgba(147,249,255,.55)' } });
  ctx.text(X, 'إجمالي تراكمي تقريبي — يشمل تحويلًا يدويًا', 540, 1320, { family: 'IBM Plex Sans Arabic', weight: 500, size: 32, color: 'rgba(252,252,252,.85)', dir: 'rtl', alpha: la });
} });
