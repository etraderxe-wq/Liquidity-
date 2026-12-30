// demo account until you know your method and can stick to it.
import { bg, ar, box, tag, check, candles, drawCandles, grid, hline, CY, INK, LB, BL, MUT } from './lib.js';
const B = { x: 110, y: 540, w: 860, h: 350 };
MOTION.scene({ id: 's6', setup(ctx) { this.cs = candles(ctx, 40, 91, i => 46 + 9 * Math.sin(i * .4) * Math.max(.35, 1 - i / 50) + 4 * Math.sin(i * .95), 2.6); },
  draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t); const w = i => ctx.wordTime('l5', i).s; box(X, 60, 340, 960, 800, at(lt, -.2, .2));
    // account switch
    const s = at(t, w(6), w(7) + .1, 'expoInOut'); box(X, 240, 380, 600, 104, 1, { r: 52 }); box(X, 548 - 300 * s, 388, 284, 88, 1, { r: 44, fill: s > .5 ? CY : 'rgba(57,119,213,.7)', stroke: null });
    ar(ctx, 'حساب حقيقي', 690, 446, 42, { weight: 900, color: INK, alpha: 1 - .5 * s }); ar(ctx, 'حساب تجريبي', 390, 446, 42, { weight: 900, color: s > .5 ? '#00051A' : INK });
    grid(X, B); const n = 12 + (t - 25.85) * 3.9; const { Y } = drawCandles(X, this.cs, B, 18, 74, i => Math.min(1, Math.max(0, n - i)), () => 1, 47);
    const e = w(9); hline(X, B.x, B.x + B.w, Y(46), at(t, e, e + .35), INK, [14, 10]); tag(ctx, 'دخول', B.x + B.w, Y(46), at(t, e + .1, e + .3), { align: 'right', size: 32, col: INK });
    hline(X, B.x, B.x + B.w, Y(24), at(t, e + .2, e + .55), LB, [14, 10]); tag(ctx, 'وقف', B.x + B.w, Y(24), at(t, e + .3, e + .5), { align: 'right', size: 32 }); hline(X, B.x, B.x + B.w, Y(69), at(t, e + .4, e + .75), CY, [14, 10]); tag(ctx, 'هدف', B.x + B.w, Y(69), at(t, e + .5, e + .7), { align: 'right', size: 32, col: CY });
    [['فاهم طريقتك', w(10)], ['ملتزم فيها', w(13)]].forEach(([str, t0], i) => { const x = i ? 90 : 550, k = at(t, t0 - .05, t0 + .25, 'expoOut'); box(X, x, 935, 440, 160, 1, { r: 24, fill: `rgba(57,119,213,${.12 + .22 * k})`, stroke: `rgba(147,249,255,${.2 + .6 * k})` }); ar(ctx, str, x + 325, 1033, 47, { align: 'right', weight: 900, alpha: .45 + .55 * k }); X.strokeStyle = 'rgba(147,249,255,.5)'; X.lineWidth = 4; X.beginPath(); X.arc(x + 385, 1015, 32, 0, 7); X.stroke(); check(X, x + 385, 1015, 34, k); });
  } });
