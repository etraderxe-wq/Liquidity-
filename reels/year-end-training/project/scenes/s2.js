// "the year ended, you may still feel you're not at the level you want" — a year of candles, the wanted level above, a gap between.
import { bg, ar, en, box, tag, candles, drawCandles, grid, hline, CY, INK, LB, MUT } from './lib.js';
const B = { x: 110, y: 430, w: 860, h: 640 };
MOTION.scene({ id: 's2', setup(ctx) { this.cs = candles(ctx, 36, 5, i => 28 + 10 * Math.sin(i * .42) + 5 * Math.sin(i * 1.1) + i * .28, 3.2); },
  draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t); const w = i => ctx.wordTime('l1', i).s;
    box(X, 60, 340, 960, 850, at(lt, -.2, .2)); grid(X, B);
    const { XI, Y } = drawCandles(X, this.cs, B, 8, 92, i => at(t, 2.6 + i * .045, 2.85 + i * .045));
    ['JAN', 'APR', 'JUL', 'OCT', 'DEC'].forEach((m, i) => en(ctx, m, B.x + 30 + i * 192, 1140, 22, { color: MUT, alpha: at(lt, .1 + i * .3, .4 + i * .3) }));
    const yL = Y(82), kl = at(t, w(7) - .05, w(7) + .5, 'expoOut'); hline(X, B.x, B.x + B.w, yL, kl, CY, [18, 12], 5); tag(ctx, 'المستوى اللي تبيه', B.x, yL - 2, at(t, w(7) + .15, w(7) + .45), { align: 'left', col: CY, size: 38 });
    const c = this.cs[35][3], x = XI(35), y = Y(c), kd = at(t, 4.3, 4.6); if (kd > 0) { X.save(); X.fillStyle = INK; X.globalAlpha = kd; X.beginPath(); X.arc(x, y, 13, 0, 7); X.fill(); X.strokeStyle = INK; X.lineWidth = 3; const p = (t * .9) % 1; X.globalAlpha = kd * (1 - p); X.beginPath(); X.arc(x, y, 13 + 40 * p, 0, 7); X.stroke(); X.restore(); tag(ctx, 'مستواك الحين', x - 34, y - 92, at(t, w(4), w(4) + .3), { align: 'right', size: 38 }); }
    const kg = at(t, w(9), w(9) + .5, 'expoOut'); if (kg > 0) { X.save(); X.strokeStyle = CY; X.lineWidth = 5; X.lineCap = 'round'; const ya = y - 34, yb = ya + (yL + 22 - ya) * kg; X.beginPath(); X.moveTo(x, ya); X.lineTo(x, yb); X.moveTo(x - 16, yb + 20); X.lineTo(x, yb); X.lineTo(x + 16, yb + 20); X.stroke(); X.restore(); }
  } });
