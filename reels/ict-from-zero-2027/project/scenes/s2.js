// S2 — 4 concepts only: CISD · FVG · Liquidity · Market Structure, each with a live mini price example; then the rest of ICT fades to "extra confirmation"
import { bg, say, word, card, glow, candles, dline, tag, grid, header, W, LS, CY, LB, INK, MUT, UP, DN } from './k.js';
import { captions } from './cap.js';
const EXTRA = ['OB', 'BREAKER', 'MITIGATION', 'SIBI', 'BISI', 'OTE', 'IPDA', 'SMT', 'PO3', 'NWOG', 'JUDAS SWING', 'SILVER BULLET', 'TURTLE SOUP', 'KILLZONES', 'BPR'];
const D = {
  cisd: [[60, 61, 55, 56], [56, 57, 51, 52], [52, 53, 47, 48], [48, 49, 43, 44], [44, 46, 41, 45], [45, 58, 44, 57], [57, 61, 55, 60]],
  fvg: [[40, 43, 38, 42], [42, 45, 41, 44], [44, 58, 43, 57], [57, 62, 52, 60], [60, 63, 57, 58], [58, 60, 53, 54]],
  liq: [[40, 50, 39, 49], [49, 50, 44, 45], [45, 50, 44, 49], [49, 50, 43, 44], [44, 49.9, 43, 48], [48, 55, 47, 49], [49, 50, 40, 41]],
};
function cardChart(ctx, X, id, bx, k, t) { // bx = chart box inside the card
  const [x0, y0, w, h] = bx; grid(X, bx, .07);
  if (id === 'ms') { const P = [[0, .85], [.16, .5], [.3, .68], [.48, .3], [.62, .5], [.82, .1], [1, .3]].map(([u, v]) => [x0 + u * w, y0 + v * h]);
    const tip = ctx.drawPath(X, P, k, { width: 4, color: UP, cap: 'round', glow: 12, glowColor: 'rgba(147,249,255,.6)' });
    [['HL', 2, 1], ['HH', 3, -1], ['HL', 4, 1], ['HH', 5, -1]].forEach(([s, i, d]) => tag(ctx, X, s, P[i][0], P[i][1] + d * 30, ctx.at(k, i / 6, i / 6 + .12), { size: 14 }));
    dline(X, P[3][0], x0 + w, P[3][1], LB, ctx.at(k, .72, .8)); tag(ctx, X, 'BOS', P[3][0] + 120, P[3][1] - 24, ctx.at(k, .75, .85), { size: 14, col: LB }); return; }
  const data = D[id], lo = Math.min(...data.map(d => d[2])) - 2, hi = Math.max(...data.map(d => d[1])) + 2, n = data.length;
  const { Y, Xc, cw } = candles(X, data, bx, k * n, { lo, hi });
  if (id === 'cisd') { const a = ctx.at(k, 5.6 / n, 6.2 / n); dline(X, Xc(3) - cw * .4, x0 + w, Y(48), CY, a); tag(ctx, X, 'CISD', Xc(1), Y(48) - 4, a, { size: 15 }); }
  if (id === 'fvg') { const a = ctx.at(k, 3.4 / n, 4 / n); X.save(); X.globalAlpha = a * .35; X.fillStyle = CY; X.fillRect(Xc(1) - cw * .3, Y(52), w - (Xc(1) - x0) - 10, Y(45) - Y(52)); X.restore();
    dline(X, Xc(1) - cw * .3, x0 + w - 10, Y(52), CY, a, [6, 6], 1.5); dline(X, Xc(1) - cw * .3, x0 + w - 10, Y(45), CY, a, [6, 6], 1.5); tag(ctx, X, 'FVG', x0 + w - 60, (Y(52) + Y(45)) / 2, a, { size: 15 }); }
  if (id === 'liq') { const a = ctx.at(k, .1, .6), sw = ctx.at(k, 5.3 / n, 5.9 / n); dline(X, Xc(0), x0 + w, Y(50), sw > .5 ? '#FF5A6A' : CY, a * (1 - .5 * sw)); tag(ctx, X, '$$$', Xc(1) + 10, Y(50) - 24, a, { size: 15 });
    if (sw > .002) { glow(X, Xc(5), Y(55), 50, 50, '147,249,255', .7 * sw * (1 - ctx.at(k, .95, 1))); tag(ctx, X, 'SWEEP', Xc(5), Y(55) - 30, sw, { size: 13, col: INK }); } }
}
MOTION.scene({ id: 's2', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .7 });
  const l5 = LS(ctx, 'l5'), shrink = at(t, l5.s - .2, l5.s + .5, 'expoInOut');
  header(ctx, X, '01 / 05', 'أربع مفاهيم فقط', W(ctx, 'l3', 0) - .1, t, { hl: ['أربع'] });
  const C = [['cisd', 'CISD', 'Change in State of Delivery'], ['fvg', 'FVG', 'Fair Value Gap'], ['liq', 'LIQUIDITY', 'Buy / Sell-side'], ['ms', 'MARKET STRUCTURE', 'HH · HL · BOS']];
  C.forEach(([id, name, sub], i) => { const col = i % 2, row = i >> 1, cw = 440, ch = 380, gx = 40, gy = 36;
    const x = 540 + (col === 0 ? gx / 2 : -gx / 2 - cw), y = 450 + row * (ch + gy);             // RTL order: first card on the right
    const s0 = W(ctx, 'l4', i === 3 ? 3 : i) - .12, a = at(t, s0, s0 + .35, 'backOut'); if (a <= .002) return;
    const next = i < 3 ? W(ctx, 'l4', i + 1 === 3 ? 3 : i + 1) : LS(ctx, 'l4').e + .2, live = t < next + .05, sc = 1 - .12 * shrink, ty = -60 * shrink;
    X.save(); X.translate(540, 450 + ty); X.scale(sc, sc); X.translate(-540, -450);
    X.save(); X.globalAlpha = Math.min(1, a); X.translate(x + cw / 2, y + ch / 2); X.scale(.9 + .1 * Math.min(1, a), .9 + .1 * Math.min(1, a)); X.translate(-x - cw / 2, -y - ch / 2);
    card(X, x, y, cw, ch, 1, { stroke: live ? 'rgba(147,249,255,.9)' : 'rgba(147,249,255,.3)' }); if (live) glow(X, x + cw / 2, y + ch / 2, 300, 230, '147,249,255', .12);
    ctx.text(X, name, x + cw / 2, y + 60, { family: 'Michroma', size: name.length > 10 ? 22 : 34, color: CY, dir: 'ltr', shadow: { blur: 18, y: 0, color: 'rgba(147,249,255,.6)' } });
    ctx.text(X, sub, x + cw / 2, y + 96, { family: 'IBM Plex Sans Arabic', weight: 500, size: 18, color: MUT, dir: 'ltr' });
    cardChart(ctx, X, id, [x + 30, y + 125, cw - 60, ch - 160], at(t, s0 + .1, s0 + 2.2, 'sineInOut'), t);
    X.restore(); X.restore(); });
  // the rest of ICT: drifting chips → dimmed "extra confirmation"
  const e0 = W(ctx, 'l5', 4), dim = at(t, W(ctx, 'l6', 3) - .1, W(ctx, 'l6', 3) + .5);
  EXTRA.forEach((s, i) => { const a = at(t, e0 + i * .05, e0 + i * .05 + .3); if (a <= .002) return; const row = Math.floor(i / 5), cx = 136 + (i % 5) * 202, cy = 1168 + row * 56 + Math.sin(t * 1.3 + i) * 4;
    X.save(); X.globalAlpha = a * (1 - .6 * dim); X.font = '400 15px Michroma'; const w = X.measureText(s).width + 24; X.beginPath(); X.roundRect(cx - w / 2, cy - 19, w, 38, 19);
    X.fillStyle = 'rgba(3,11,36,.85)'; X.fill(); X.strokeStyle = 'rgba(154,168,192,.4)'; X.lineWidth = 1.2; X.stroke(); X.fillStyle = MUT; X.textAlign = 'center'; X.textBaseline = 'middle'; X.direction = 'ltr'; X.fillText(s, cx, cy + 1); X.restore(); });
  const ta = at(t, W(ctx, 'l6', 3) - .05, W(ctx, 'l6', 3) + .35); if (ta > .002) { tag(ctx, X, 'OPTIONAL · CONFIRMATION', 540, 1108, ta, { size: 16, col: MUT, fill: 'rgba(3,11,36,.9)' }); }
  captions(ctx, t);
} });
