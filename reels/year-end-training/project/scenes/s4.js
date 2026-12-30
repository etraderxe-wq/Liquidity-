// "training isn't just opening a chart every day" — the same chart window, day after day.
import { bg, ar, box, cross, candles, drawCandles, grid, INK, MUT, LB } from './lib.js';
MOTION.scene({ id: 's4', setup(ctx) { this.cs = [0, 1, 2, 3].map(s => candles(ctx, 20, 40 + s * 7, i => 50 + 16 * Math.sin(i * .5 + s) + 4 * Math.sin(i * 1.7), 5)); },
  draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t); const w = i => ctx.wordTime('l3', i).s, T = [15.4, w(3), w(4) + .02, w(5)], end = w(6) + .1;
    const dim = 1 - .55 * at(t, end, end + .3);
    T.forEach((t0, i) => { const k = at(t, t0, t0 + .32, 'expoOut'); if (k <= 0) return; const behind = T.slice(i + 1).reduce((s, q) => s + at(t, q, q + .32, 'expoOut'), 0);
      X.save(); X.globalAlpha = k; X.translate(540, 780 - behind * 84); const z = (.9 + .1 * k) * (1 - .05 * behind); X.scale(z, z); X.translate(-540, -780 + (1 - k) * 140);
      box(X, 90, 600, 900, 570, 1, { fill: 'rgb(3,11,36)', stroke: LB }); X.fillStyle = 'rgba(87,161,239,.16)'; X.beginPath(); X.roundRect(90, 600, 900, 92, [28, 28, 0, 0]); X.fill();
      [0, 1, 2].forEach(j => { X.fillStyle = 'rgba(252,252,252,.35)'; X.beginPath(); X.arc(136 + j * 36, 646, 10, 0, 7); X.fill(); }); ar(ctx, `اليوم ${i + 1}`, 950, 663, 46, { align: 'right', weight: 900 });
      const b = { x: 130, y: 715, w: 820, h: 410 }; grid(X, b); drawCandles(X, this.cs[i], b, 18, 82, j => at(t, t0 + .02 + j * .012, t0 + .2 + j * .012)); box(X, 90, 600, 900, 570, Math.min(.75, .28 * behind + (1 - dim)), { fill: '#00051A', stroke: null }); X.restore(); });
    const c = at(t, end, end + .4, 'expoOut'); cross(X, 540, 890, 120, c);
  } });
