// 4 — THE LESSON: a lone trader in a dark room in front of three screens; three rules appear.
import { bg, en, enRich, kicker, CY, INK, SIL, MUT } from './k.js';
function screen(ctx, x, y, w, h, t, seed, a) { const X = ctx.X; X.save(); X.globalAlpha = a;
  const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0B1A33'); g.addColorStop(1, '#050C1A'); X.fillStyle = g; X.shadowColor = 'rgba(87,161,239,.55)'; X.shadowBlur = 60;
  X.fillRect(x, y, w, h); X.shadowBlur = 0; X.strokeStyle = 'rgba(184,193,209,.35)'; X.lineWidth = 3; X.strokeRect(x, y, w, h);
  // candles
  let p = .5; const n = 18; for (let i = 0; i < n; i++) { const o = p, c = Math.min(.9, Math.max(.1, o + (ctx.hash01(i, seed) - .48) * .16)); p = c;
    const cx = x + 16 + i * (w - 32) / n, Y = v => y + h - 14 - v * (h - 28), up = c >= o; X.strokeStyle = X.fillStyle = up ? '#93F9FF' : '#3977D5';
    const vis = ctx.at(t, i * .05, i * .05 + .2); if (vis <= 0) continue; X.globalAlpha = a * vis * .85;
    X.beginPath(); X.moveTo(cx, Y(Math.max(o, c) + .05)); X.lineTo(cx, Y(Math.min(o, c) - .05)); X.lineWidth = 1.5; X.stroke(); X.fillRect(cx - 4, Y(Math.max(o, c)), 8, Math.max(2, Math.abs(Y(o) - Y(c)))); }
  X.restore(); }
MOTION.scene({ id: 's4', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { glow: .25, navy: false });
  const push = 1 + .04 * at(lt, 0, 11.6, 'sineInOut'); X.save(); X.translate(540, 900); X.scale(push, push); X.translate(-540, -900);
  const a = at(lt, .2, 1.2);
  screen(ctx, 70, 700, 300, 200, lt, 3, a * .9); screen(ctx, 390, 670, 300, 230, lt - .3, 7, a); screen(ctx, 710, 700, 300, 200, lt - .6, 11, a * .9);
  // desk glow + silhouette (head & shoulders, seen from behind)
  X.save(); X.globalAlpha = a; const g = X.createRadialGradient(540, 920, 0, 540, 920, 520); g.addColorStop(0, 'rgba(87,161,239,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(0, 600, 1080, 700);
  X.fillStyle = '#000'; X.beginPath(); X.ellipse(540, 1000, 70, 86, 0, 0, 7); X.fill();
  X.beginPath(); X.moveTo(330, 1300); X.bezierCurveTo(350, 1120, 430, 1085, 540, 1080); X.bezierCurveTo(650, 1085, 730, 1120, 750, 1300); X.closePath(); X.fill();
  X.strokeStyle = 'rgba(147,249,255,.25)'; X.lineWidth = 2; X.beginPath(); X.ellipse(540, 1000, 70, 86, 0, Math.PI * 1.05, Math.PI * 1.95); X.stroke(); X.restore();
  X.fillStyle = '#000'; X.fillRect(0, 1300, 1080, 400); X.restore();
  kicker(ctx, 'THE LESSON', 230, at(lt, .5, 1.2) * (1 - at(lt, 2.8, 3.2)));
  enRich(ctx, lt, [['THINK ', INK], ['INDEPENDENTLY.', CY]], 300, 3.1, { size: 36 });
  enRich(ctx, lt, [['RESEARCH ', INK], ['DEEPLY.', CY]], 400, 6.2, { size: 36 });
  enRich(ctx, lt, [['WAIT ', INK], ['PATIENTLY.', CY]], 500, 8.3, { size: 36 });
} });
