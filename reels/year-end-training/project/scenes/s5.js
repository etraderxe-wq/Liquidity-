// test on past data → log trades → review: where you kept the plan / where you slipped.
import { bg, ar, en, box, tag, check, cross, candles, drawCandles, grid, CY, INK, LB, BL, MUT } from './lib.js';
const B = { x: 110, y: 570, w: 860, h: 440 };
const ROWS = [['EURUSD', 'كسر وإعادة اختبار'], ['XAUUSD', 'رجعة لمنطقة طلب'], ['GBPUSD', 'دخول قبل التأكيد']];
MOTION.scene({ id: 's5', setup(ctx) { this.cs = candles(ctx, 34, 63, i => 48 + 13 * Math.sin(i * .36) + 6 * Math.sin(i * .9) + i * .25, 4); },
  draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t); const w = i => ctx.wordTime('l4', i).s, tb = w(5) - .12, tc = w(7) - .05;
    // step rail
    const st = [w(0) - .05, tb, tc], cur = t >= tc ? 2 : t >= tb ? 1 : 0; ['اختبر', 'سجّل', 'راجع'].forEach((s, i) => { const x = 850 - i * 310, on = at(t, st[i], st[i] + .25), act = i === cur ? 1 : .6; if (i < 2) { X.fillStyle = 'rgba(87,161,239,.35)'; X.fillRect(x - 200, 403, 70, 4); X.fillStyle = CY; const q = at(t, st[i + 1] - .1, st[i + 1] + .15); X.fillRect(x - 130 - 70 * q, 403, 70 * q, 4); }
      box(X, x - 120, 360, 240, 90, 1, { r: 45, fill: on > .5 ? (i === cur ? CY : 'rgba(57,119,213,.75)') : 'rgba(0,5,26,.75)', stroke: on > .5 ? CY : 'rgba(87,161,239,.4)' }); ar(ctx, `${i + 1}  ${s}`, x, 421, 48, { weight: 900, color: on > .5 && i === cur ? '#00051A' : INK, alpha: on > .5 ? 1 : .6 }); });
    // A backtest replay
    const a = at(lt, -.1, .2) * (1 - at(t, tb - .1, tb + .15)); if (a > 0) { X.save(); X.globalAlpha = a; X.translate(-120 * at(t, tb - .1, tb + .2), 0); box(X, 60, 490, 960, 690, 1); grid(X, B); const p0 = w(0), p = 12 + 22 * at(t, p0 + .25, tb - .1, 'sineInOut');
      const { XI, st: s } = drawCandles(X, this.cs, B, 22, 82, i => Math.min(1, Math.max(0, (p - i) * 1.4)), i => i < p - 9 ? .55 : 1); const x = B.x + p * s; X.strokeStyle = INK; X.lineWidth = 4; X.beginPath(); X.moveTo(x, 545); X.lineTo(x, 1030); X.stroke(); X.fillStyle = INK; X.beginPath(); X.moveTo(x - 16, 535); X.lineTo(x + 16, 535); X.lineTo(x, 560); X.fill();
      tag(ctx, 'بيانات سابقة', B.x, 560, at(t, w(3) - .05, w(3) + .2), { align: 'left', col: CY, size: 38 });
      X.fillStyle = CY; X.beginPath(); X.moveTo(120, 1082); X.lineTo(120, 1138); X.lineTo(166, 1110); X.fill(); box(X, 200, 1102, 770, 16, 1, { r: 8, stroke: null, fill: 'rgba(87,161,239,.35)' }); box(X, 200, 1102, 770 * p / 34, 16, 1, { r: 8, stroke: null, fill: CY }); X.beginPath(); X.fillStyle = INK; X.arc(200 + 770 * p / 34, 1110, 18, 0, 7); X.fill(); X.restore(); }
    // B/C journal
    const j = at(t, tb, tb + .35, 'expoOut'); if (j > 0) { X.save(); X.globalAlpha = j; X.translate(140 * (1 - j), 0); box(X, 60, 490, 960, 690, 1); ar(ctx, 'سجل الصفقات', 960, 575, 50, { align: 'right', weight: 900 }); const kh = at(t, tc, tc + .3); ar(ctx, 'الخطة', 165, 575, 42, { color: CY, alpha: kh });
      X.fillStyle = 'rgba(87,161,239,.4)'; X.fillRect(100, 612, 880, 2);
      ROWS.forEach(([p, r], i) => { const y = 640 + i * 172, k = at(t, tb + .2 + i * .24, tb + .5 + i * .24, 'expoOut'), bad = i === 2, hot = bad ? at(t, w(11), w(11) + .25) : at(t, w(9), w(9) + .25) * (1 - .5 * at(t, w(11), w(11) + .25));
        box(X, 100, y, 880, 148, k, { r: 22, fill: `rgba(${bad ? '57,119,213' : '87,161,239'},${.10 + .22 * hot})`, stroke: bad && hot > 0 ? `rgba(252,252,252,${.3 + .7 * hot})` : `rgba(147,249,255,${.15 + .5 * hot})` }); en(ctx, p, 950, y + 62, 32, { align: 'right', alpha: k }); ar(ctx, r, 950, y + 118, 40, { align: 'right', color: MUT, alpha: k });
        if (bad) cross(X, 165, y + 74, 40, at(t, w(12) - .05, w(12) + .25)); else check(X, 165, y + 74, 40, at(t, w(9) + i * .2, w(9) + .25 + i * .2)); }); X.restore(); }
  } });
