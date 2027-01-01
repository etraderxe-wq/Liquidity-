// S6 — A+ only: grade ladder → pre-marked zone before session open → price approaches but never reaches → NO TRADE
import { bg, say, word, card, glow, candles, dline, tag, grid, header, W, LS, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
const D = [[40, 41, 38.5, 39], [39, 40, 37, 37.5], [37.5, 39.5, 37, 39], [39, 42, 38.6, 41.5], [41.5, 44, 41, 43.6], [43.6, 45, 42.5, 44.6], [44.6, 47, 44, 46.5],
  [46.5, 48.5, 46, 48], [48, 49.8, 47.2, 49.4], [49.4, 50.6, 48.4, 48.9], [48.9, 50.2, 47.5, 47.9], [47.9, 48.5, 45.8, 46.2], [46.2, 47, 44.2, 44.8], [44.8, 46, 43.8, 45.4]];
MOTION.scene({ id: 's6', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .6 });
  header(ctx, X, '05 / 05', 'ما أدخل إلا \u2066A+\u2069', W(ctx, 'l15', 2) - .2, t, { hl: ['\u2066A+\u2069'] });
  const l16 = LS(ctx, 'l16'), sw = at(t, l16.s - .2, l16.s + .4, 'expoInOut');
  // grade ladder
  if (sw < 1) { const G = ['A+', 'A', 'B', 'C'], aP = at(t, W(ctx, 'l15', 8) - .05, W(ctx, 'l15', 8) + .35, 'backOut');
    X.save(); X.globalAlpha = 1 - sw; X.translate(0, -120 * sw);
    G.forEach((g, i) => { const a = at(t, W(ctx, 'l15', 5) + i * .1, W(ctx, 'l15', 5) + i * .1 + .3, 'backOut'); if (a <= .002) return; const y = 560 + i * 165, top = i === 0;
      X.save(); X.globalAlpha *= Math.min(1, a); card(X, 190, y, 700, 135, 1, { stroke: top && aP > 0 ? 'rgba(147,249,255,.95)' : 'rgba(147,249,255,.2)' });
      if (top && aP > .002) glow(X, 540, y + 68, 380, 110, '147,249,255', .25 * aP);
      ctx.text(X, g, 790, y + 92, { family: 'Michroma', size: 58, color: top ? CY : MUT, dir: 'ltr', align: 'center', shadow: top ? { blur: 30, y: 0, color: 'rgba(147,249,255,.7)' } : null });
      if (!top) { const xk = at(t, W(ctx, 'l15', 7) + i * .08, W(ctx, 'l15', 7) + i * .08 + .25); X.strokeStyle = 'rgba(255,90,106,.85)'; X.lineWidth = 5; X.beginPath(); X.moveTo(700, y + 68); X.lineTo(700 - 440 * xk, y + 68); X.stroke(); }
      ctx.text(X, top ? 'HIGH PROBABILITY · TAKE IT' : 'SKIP', 470, y + 80, { family: 'Michroma', size: top ? 20 : 22, color: top ? CY : 'rgba(154,168,192,.6)', dir: 'ltr', alpha: top ? aP : 1 }); X.restore(); });
    X.restore(); }
  if (sw > .002) { const bx = [100, 470, 880, 760]; X.save(); X.globalAlpha = sw; X.translate(0, 80 * (1 - sw)); card(X, bx[0] - 20, bx[1] - 20, bx[2] + 40, bx[3] + 40, 1); grid(X, bx, .07);
    const box = [bx[0] + 10, bx[1] + 90, bx[2] - 20, bx[3] - 130], lo = 34, hi = 60, Y = v => box[1] + box[3] - (v - lo) / (hi - lo) * box[3], cw = box[2] / 20, Xc = i => box[0] + cw * (i + .5);
    // pre-marked zone (drawn on "أحدد مناطقي")
    const z = at(t, W(ctx, 'l16', 0), W(ctx, 'l16', 1) + .4, 'expoOut'); X.save(); X.globalAlpha *= z * .3; X.fillStyle = CY; X.fillRect(box[0], Y(55.5), box[2] * z, Y(53) - Y(55.5)); X.restore();
    dline(X, box[0], box[0] + box[2] * z, Y(55.5), CY, z, [8, 6], 2); dline(X, box[0], box[0] + box[2] * z, Y(53), CY, z, [8, 6], 2); tag(ctx, X, 'MY ZONE', box[0] + 90, Y(54.25), at(t, W(ctx, 'l16', 1), W(ctx, 'l16', 1) + .3), { size: 15 });
    // session open
    const so = at(t, W(ctx, 'l16', 3) - .05, W(ctx, 'l16', 3) + .35), sx = Xc(2) - cw / 2; X.save(); X.globalAlpha *= so; X.strokeStyle = LB; X.lineWidth = 2; X.setLineDash([4, 6]); X.beginPath(); X.moveTo(sx, box[1] - 20); X.lineTo(sx, box[1] + box[3]); X.stroke(); X.restore();
    tag(ctx, X, 'SESSION OPEN', sx, bx[1] + 40, so, { size: 14, col: LB });
    // price walks toward the zone and fails
    const pr = at(t, W(ctx, 'l16', 5), W(ctx, 'l16', 9) + .5, 'linear') * D.length; X.save(); X.translate(Xc(2) - cw / 2 - box[0], 0); candles(X, D, [box[0], box[1], cw * D.length, box[3]], pr, { lo, hi }); X.restore();
    const near = at(pr, 7.5, 9) * (1 - at(pr, 11, 12)); if (near > .002) { dline(X, Xc(10), Xc(10), Y(50.6), MUT, 0); X.save(); X.globalAlpha *= near; X.strokeStyle = 'rgba(252,252,252,.5)'; X.lineWidth = 1.5; X.setLineDash([3, 5]); X.beginPath(); X.moveTo(Xc(11), Y(50.6) - 6); X.lineTo(Xc(11), Y(53) + 4); X.stroke(); X.restore(); tag(ctx, X, 'NOT REACHED', Xc(11) + 10, Y(51.8), near, { size: 13, col: INK, align: 'left' }); }
    X.restore();
    const nt = at(t, W(ctx, 'l16', 12) - .05, W(ctx, 'l16', 12) + .35, 'backOut'); if (nt > .002) { X.save(); X.globalAlpha = Math.min(1, nt); X.translate(540, 1290); X.scale(Math.min(1.1, .7 + .4 * nt), Math.min(1.1, .7 + .4 * nt)); glow(X, 0, 0, 300, 90, '147,249,255', .3);
      X.beginPath(); X.roundRect(-250, -52, 500, 104, 52); X.fillStyle = 'rgba(0,5,26,.92)'; X.fill(); X.strokeStyle = CY; X.lineWidth = 3; X.stroke(); X.font = '400 40px Michroma'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.direction = 'ltr'; X.fillStyle = CY; X.fillText('NO TRADE', 0, 2); X.restore(); } }
  captions(ctx, t);
} });
