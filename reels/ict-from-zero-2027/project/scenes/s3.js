// S3 — one market: 9 market tiles → all fade except NQ → NQ chart with a repeating behaviour → chaos when hopping between markets
import { bg, say, word, card, glow, candles, dline, tag, grid, header, W, LS, CY, LB, INK, MUT, UP, DN } from './k.js';
import { captions } from './cap.js';
const M = ['NQ', 'XAUUSD', 'EURUSD', 'USOIL', 'GBPJPY', 'BTCUSD', 'ES', 'DXY', 'US30'];
function series(r, n, drift, vol) { let p = 100; const out = []; for (let i = 0; i < n; i++) { const o = p, c = p + r.gauss() * vol + drift; out.push([o, Math.max(o, c) + r() * vol * .6, Math.min(o, c) - r() * vol * .6, c]); p = c; } return out; }
MOTION.scene({ id: 's3', setup(ctx) { this.sp = M.map((m, i) => series(ctx.rng(10 + i), 24, (i % 3 - 1) * .2, 1.2));
    // NQ: the same 6-candle motif (sweep low → expansion) repeated 3 times
    const motif = [[0, 1, -1.5, -1], [-1, -.5, -3.2, -2.8], [-2.8, -.2, -3, -.4], [-.4, 2.4, -.6, 2.2], [2.2, 3.2, 1.6, 2.9], [2.9, 3.4, 2.2, 2.6]]; let base = 100; this.nq = [];
    for (let rep = 0; rep < 3; rep++) { motif.forEach(([o, h, l, c]) => this.nq.push([base + o, base + h, base + l, base + c])); base += 2.6; this.nq.push([base, base + .6, base - .9, base - .5]); base -= .5; } },
  draw(t, lt, ctx) { const { X, at } = ctx;
    bg(ctx, t, { k: .7 });
    header(ctx, X, '02 / 05', 'سوق واحد فقط', W(ctx, 'l7', 4) - .3, t, { hl: ['واحد'] });
    const focus = at(t, W(ctx, 'l8', 2) - .1, W(ctx, 'l8', 2) + .7, 'expoInOut');
    const l9 = LS(ctx, 'l9'), chaos = at(t, l9.s - .1, l9.s + .3), hop = [W(ctx, 'l9', 6), W(ctx, 'l9', 7), W(ctx, 'l9', 8), W(ctx, 'l9', 9)];
    // tiles
    M.forEach((m, i) => { const a0 = at(t, W(ctx, 'l7', 3) + i * .06, W(ctx, 'l7', 3) + i * .06 + .3, 'backOut'); if (a0 <= .002) return;
      const col = i % 3, row = Math.floor(i / 3), tw = 290, th = 200, x = 870 - col * 330 - tw / 2 + 0, y = 470 + row * 230;
      const isNQ = i === 0, fa = isNQ ? 1 : 1 - focus, back = chaos * (isNQ ? 1 : 1); let alpha = Math.min(1, a0) * (isNQ ? 1 - focus * .999 : fa); if (chaos > .002) alpha = 0;
      if (alpha <= .002) return; X.save(); X.globalAlpha = alpha; card(X, x, y, tw, th, 1, { stroke: isNQ ? 'rgba(147,249,255,.8)' : 'rgba(147,249,255,.25)' });
      ctx.text(X, m, x + tw / 2, y + 48, { family: 'Michroma', size: 24, color: isNQ ? CY : INK, dir: 'ltr' }); candles(X, this.sp[i], [x + 20, y + 70, tw - 40, th - 90], 24, { a: .85 }); X.restore(); });
    // NQ grows into a full chart
    if (focus > 0 && chaos < 1) { const bx = [90, 450, 900, 760], a = focus * (1 - chaos); X.save(); X.globalAlpha = a; card(X, bx[0] - 20, bx[1] - 20, bx[2] + 40, bx[3] + 40, 1, { stroke: 'rgba(147,249,255,.55)' }); grid(X, bx, .08);
      ctx.text(X, 'NQ · NASDAQ 100', bx[0] + bx[2] - 20, bx[1] + 30, { family: 'Michroma', size: 22, color: CY, dir: 'ltr', align: 'right' });
      const prog = at(t, W(ctx, 'l8', 2), W(ctx, 'l8', 14), 'linear') * this.nq.length; const { Y, Xc, cw } = candles(X, this.nq, [bx[0] + 20, bx[1] + 80, bx[2] - 40, bx[3] - 110], prog, {});
      // highlight the repeating motif each time it completes
      for (let rep = 0; rep < 3; rep++) { const i0 = rep * 7, ha = at(prog, i0 + 4, i0 + 5) * (1 - at(t, l9.s - .3, l9.s)); if (ha <= .002) continue; X.save(); X.globalAlpha *= ha; X.strokeStyle = CY; X.lineWidth = 2.5; X.setLineDash([8, 6]);
        const xa = Xc(i0) - cw * .5, xb = Xc(i0 + 5) + cw * .5; X.strokeRect(xa, bx[1] + 90, xb - xa, bx[3] - 130); X.restore(); tag(ctx, X, 'PATTERN ' + (rep + 1), (xa + xb) / 2, bx[1] + bx[3] - 20, ha, { size: 14 }); }
      X.restore(); }
    // chaos: flicker between markets, the chart never settles
    if (chaos > .002) { const bx = [90, 450, 900, 760]; let k = 0; hop.forEach((h, j) => { if (t >= h - .05) k = j; }); const names = ['XAUUSD', 'NQ', 'EURUSD', 'USOIL'], flick = Math.floor(t * 14) % 4;
      const idx = t < hop[0] - .05 ? flick : k, m = names[idx], jit = Math.sin(t * 60) * 4 * (t < l9.e - .4 ? 1 : 0);
      X.save(); X.globalAlpha = chaos; X.translate(jit, 0); card(X, bx[0] - 20, bx[1] - 20, bx[2] + 40, bx[3] + 40, 1, { stroke: 'rgba(255,90,106,.55)' }); grid(X, bx, .08);
      ctx.text(X, m, bx[0] + bx[2] - 20, bx[1] + 30, { family: 'Michroma', size: 26, color: '#FF8A96', dir: 'ltr', align: 'right' });
      candles(X, this.sp[[1, 0, 2, 3][idx]].concat(this.sp[[1, 0, 2, 3][idx]]), [bx[0] + 20, bx[1] + 80, bx[2] - 40, bx[3] - 110], 48, { a: .9 }); X.restore();
      const q = at(t, W(ctx, 'l9', 14) - .05, W(ctx, 'l9', 14) + .4, 'backOut'); if (q > .002) { X.save(); X.globalAlpha = Math.min(1, q); X.font = '900 360px Tajawal'; X.textAlign = 'center'; X.fillStyle = CY; X.shadowColor = 'rgba(147,249,255,.8)'; X.shadowBlur = 60; X.translate(540, 1000); X.scale(Math.min(1.2, q), Math.min(1.2, q)); X.fillText('؟', 0, 120); X.restore(); } }
  captions(ctx, t);
} });
