// S4 — one entry model: clean CISD model (sweep → CISD → FVG entry → SL/TP) · strategy hopping crossed out · loss ≠ wrong strategy
import { bg, say, word, card, glow, candles, dline, tag, grid, header, W, LS, CY, LB, INK, MUT, UP, DN } from './k.js';
import { captions } from './cap.js';
const D = [[62, 63, 59, 60], [60, 61, 57, 58], [58, 60, 56, 59], [59, 59.5, 55, 56], [56, 57, 53, 54], [54, 55, 50.5, 51], [51, 53.5, 50, 53], [53, 54, 51.5, 52],
  [52, 52.5, 48, 48.6], [48.6, 50, 46.2, 49.5], [49.5, 57, 49, 56.5], [56.5, 60, 55.5, 59], [59, 59.5, 55.8, 56.4], [56.4, 61, 56, 60.5], [60.5, 64, 60, 63.5], [63.5, 66, 63, 65.5]];
MOTION.scene({ id: 's4', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .7 });
  header(ctx, X, '03 / 05', 'نموذج دخول واحد', W(ctx, 'l10', 4) - .3, t, { hl: ['واحد'] });
  const l11 = LS(ctx, 'l11'), l12 = LS(ctx, 'l12'), bx = [110, 470, 860, 700];
  const dimA = at(t, l11.s - .1, l11.s + .3) * (1 - at(t, l12.s - .1, l12.s + .3));
  X.save(); X.globalAlpha = 1 - .75 * dimA; card(X, bx[0] - 30, bx[1] - 30, bx[2] + 60, bx[3] + 60, 1); grid(X, bx, .07);
  ctx.text(X, 'NQ · 1M · CISD MODEL', bx[0] + bx[2] - 10, bx[1] + 10, { family: 'Michroma', size: 18, color: MUT, dir: 'ltr', align: 'right' });
  const p = at(t, W(ctx, 'l10', 0), W(ctx, 'l10', 6) + .4, 'linear') * D.length, box = [bx[0], bx[1] + 40, bx[2], bx[3] - 60];
  const { Y, Xc, cw } = candles(X, D, box, p, { lo: 44, hi: 68 });
  // sell-side liquidity → sweep
  dline(X, Xc(5) - cw / 2, Xc(12), Y(50), LB, at(p, 6, 7)); tag(ctx, X, 'SSL', Xc(6), Y(50) + 26, at(p, 6, 7), { size: 14, col: LB });
  const sw = at(p, 9, 10); if (sw > .002) { glow(X, Xc(9), Y(46.2), 46, 46, '147,249,255', .7 * sw * (1 - at(p, 11, 12))); tag(ctx, X, 'SWEEP', Xc(9), Y(46.2) + 34, sw, { size: 13, col: INK }); }
  // CISD level (open of the down-leg) broken by displacement
  const ci = at(p, 10.4, 11); dline(X, Xc(7) - cw / 2, Xc(15), Y(53), CY, ci); tag(ctx, X, 'CISD', Xc(7), Y(53) - 24, ci, { size: 14 });
  // FVG + entry + SL/TP
  const fv = at(p, 11.5, 12.2); X.save(); X.globalAlpha *= fv * .28; X.fillStyle = CY; X.fillRect(Xc(10), Y(55.5), Xc(15) - Xc(10), Y(50) - Y(55.5)); X.restore();
  tag(ctx, X, 'FVG', Xc(14) + 20, Y(52.7), fv, { size: 14 });
  const en = at(p, 12.6, 13.2); if (en > .002) { X.save(); X.globalAlpha *= en; X.fillStyle = 'rgba(255,90,106,.18)'; X.fillRect(Xc(12.6), Y(55.5), Xc(15.5) - Xc(12.6), Y(45.6) - Y(55.5));
      X.fillStyle = 'rgba(147,249,255,.14)'; X.fillRect(Xc(12.6), Y(65.5), Xc(15.5) - Xc(12.6), Y(55.5) - Y(65.5)); X.restore();
    dline(X, Xc(12.6), Xc(15.5), Y(55.8), INK, en, [4, 4], 2); tag(ctx, X, 'ENTRY', Xc(12.6) - 10, Y(55.8), en, { size: 13, col: INK, align: 'right' });
    tag(ctx, X, 'SL', Xc(12.6) - 10, Y(45.8), en, { size: 13, col: '#FF8A96', align: 'right' }); tag(ctx, X, 'TP', Xc(12.6) - 10, Y(65.3), en, { size: 13, align: 'right' }); }
  X.restore();
  // strategy hopping — cards flipping in and getting crossed out
  if (dimA > .002) { const S = ['STRATEGY A', 'STRATEGY B', 'STRATEGY C', 'STRATEGY D'], step = (l11.e - l11.s) / 4;
    S.forEach((s, i) => { const t0 = l11.s + i * step * .9, a = at(t, t0, t0 + .2, 'backOut') * (1 - at(t, t0 + step * .85, t0 + step)); if (a <= .002) return;
      const x = 540 + (i % 2 ? -1 : 1) * 30, y = 820 + i * 12; X.save(); X.globalAlpha = Math.min(1, a) * dimA; X.translate(x, y); X.rotate((i % 2 ? -1 : 1) * .05);
      card(X, -260, -90, 520, 180, 1, { stroke: 'rgba(154,168,192,.5)' }); ctx.text(X, s, 0, 12, { family: 'Michroma', size: 32, color: INK, dir: 'ltr' });
      const xk = at(t, t0 + step * .45, t0 + step * .6); X.strokeStyle = '#FF5A6A'; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); X.moveTo(-200, -50); X.lineTo(-200 + 400 * xk, -50 + 100 * xk); X.stroke(); X.restore(); }); }
  // a loss is not a broken strategy
  const a3 = at(t, l12.s - .05, l12.s + .3); if (a3 > .002) { const R = ['L', 'W', 'L', 'L', 'W', 'W', 'L', 'W'];
    R.forEach((r, i) => { const a = at(t, W(ctx, 'l12', 0) + i * .12, W(ctx, 'l12', 0) + i * .12 + .2, 'backOut'); if (a <= .002) return; const x = 540 + (3.5 - i) * 92, y = 1255;
      X.save(); X.globalAlpha = Math.min(1, a); X.beginPath(); X.arc(x, y, 34, 0, 7); X.fillStyle = r === 'W' ? 'rgba(147,249,255,.18)' : 'rgba(255,90,106,.16)'; X.fill(); X.lineWidth = 2; X.strokeStyle = r === 'W' ? CY : '#FF8A96'; X.stroke();
      ctx.text(X, r, x, y + 10, { family: 'Michroma', size: 26, color: r === 'W' ? CY : '#FF8A96', dir: 'ltr' }); X.restore(); });
    tag(ctx, X, 'SAME MODEL · SAME RULES', 540, 1185, at(t, W(ctx, 'l12', 3), W(ctx, 'l12', 3) + .3), { size: 16 }); }
  captions(ctx, t);
} });
