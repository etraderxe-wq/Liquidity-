// S1 HOOK — digital camera push through a candle field → title ICT / 2027 → "5 شغلات" → distraction burst
import { bg, say, word, glow, sweep, candles, grid, W, CY, LB, INK, MUT } from './k.js';
const TERMS = ['OB', 'BB', 'MB', 'SIBI', 'BISI', 'OTE', 'IPDA', 'SMT', 'PD ARRAY', 'JUDAS', 'SILVER BULLET', 'TURTLE SOUP', 'NWOG', 'KILLZONE', 'PO3', 'RB', 'VI', 'BPR'];
MOTION.scene({ id: 's1', setup(ctx) { const r = ctx.rng(1); let p = 100; this.data = [];
    for (let i = 0; i < 60; i++) { const o = p, c = p + r.gauss() * 1.6 + .12; this.data.push([o, Math.max(o, c) + r() * 1.2, Math.min(o, c) - r() * 1.2, c]); p = c; }
    this.pos = TERMS.map((s, i) => ({ s, x: r.range(120, 960), y: r.range(500, 1250), a: r.range(-.4, .4), sz: r.range(22, 40) })); },
  draw(t, lt, ctx) { const { X, at, E } = ctx;
    bg(ctx, t, { k: .9 });
    // camera: fast digital push-in + slight roll, settles
    const k = at(t, 0, 1.3, 'expoOut'), sc = 2.6 - 1.6 * k, rot = (1 - k) * -.08;
    X.save(); X.translate(540, 900); X.rotate(rot); X.scale(sc, sc); X.translate(-540, -900);
    grid(X, [40, 420, 1000, 900], .09); candles(X, this.data, [40, 480, 1000, 780], 60, { a: .22 }); X.restore();
    // glitch slices in the first 0.4s
    if (t < .45) { for (let i = 0; i < 6; i++) { const y = ctx.hash01(i, Math.floor(t * 30)) * 1920, h = 20 + 60 * ctx.hash01(i, 3); X.save(); X.globalAlpha = .5; X.fillStyle = i % 2 ? 'rgba(147,249,255,.25)' : 'rgba(57,119,213,.3)'; X.fillRect(0, y, 1080, h); X.restore(); } }
    const outA = at(t, W(ctx, 'l1', 8) - .2, W(ctx, 'l1', 8) + .2);          // title leaves when "في خمس" starts
    X.save(); X.globalAlpha = 1 - outA; X.translate(0, -140 * outA);
    word(ctx, X, 'IF I STARTED AGAIN', 540, 330, .25, t, { size: 24, ls: 10, color: CY, glow: 'rgba(147,249,255,.5)' });
    say(ctx, 'لو أرجع أتعلم', 540, 560, .12, t, { size: 84, weight: 900, st: .12 });
    const ki = at(t, W(ctx, 'l1', 5) - .05, W(ctx, 'l1', 5) + .45, 'expoOut');
    glow(X, 540, 730, 420, 160, '147,249,255', .3 * ki);
    X.save(); X.globalAlpha *= ki; X.translate(540, 730); X.scale(1.4 - .4 * ki, 1.4 - .4 * ki); X.font = '400 200px Michroma'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.direction = 'ltr';
    X.shadowColor = 'rgba(147,249,255,.7)'; X.shadowBlur = 40; X.fillStyle = CY; X.fillText('ICT', 0, 0); X.restore();
    say(ctx, 'من الصفر', 540, 930, W(ctx, 'l1', 6) - .05, t, { size: 78, weight: 900 });
    const yk = at(t, W(ctx, 'l1', 7), W(ctx, 'l1', 7) + .5, 'expoOut'); X.save(); X.globalAlpha *= yk; X.font = '400 120px Michroma'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.direction = 'ltr';
    X.lineWidth = 2.5; X.strokeStyle = 'rgba(147,249,255,.9)'; X.strokeText('2027', 540, 1090 + (1 - yk) * 40); X.restore();
    X.restore();
    // "5" rules
    const fk = at(t, W(ctx, 'l1', 9) - .05, W(ctx, 'l1', 9) + .35, 'backOut'), fo = at(t, W(ctx, 'l2', 0) - .1, W(ctx, 'l2', 0) + .3);
    const fgone = 1 - at(t, W(ctx, 'l2', 3), W(ctx, 'l2', 4) + .1); if (fk > .002 && fgone > .002) { const y = 760 - 330 * fo, s = (1.3 - .3 * Math.min(1, fk)) * (1 - .55 * fo); X.save(); X.globalAlpha = Math.min(1, fk) * fgone; X.translate(540, y); X.scale(s, s);
      glow(X, 0, -40, 300, 300, '147,249,255', .35); X.font = '900 480px Tajawal'; X.textAlign = 'center'; X.direction = 'ltr'; X.fillStyle = CY; X.shadowColor = 'rgba(147,249,255,.8)'; X.shadowBlur = 60; X.fillText('5', 0, 150); X.restore(); }
    say(ctx, 'خمس شغلات بس', 540, 1020 - 420 * fo, W(ctx, 'l1', 10) - .1, t, { size: 64, weight: 800, out: W(ctx, 'l2', 0) - .2 });
    // distraction: terms scatter around then collapse to the centre at "التشتت"
    const d0 = W(ctx, 'l2', 4), dz = W(ctx, 'l2', 6), col = at(t, dz + .1, dz + .8, 'expoIn');
    this.pos.forEach((p, i) => { const a = at(t, d0 + i * .05, d0 + i * .05 + .35) * (1 - col); if (a <= .002) return;
      const jx = Math.sin(t * 9 + i) * 6, x = p.x + (540 - p.x) * col + jx, y = p.y + (880 - p.y) * col;
      X.save(); X.globalAlpha = a * .75; X.translate(x, y); X.rotate(p.a * (1 - col)); X.font = `400 ${p.sz}px Michroma`; X.textAlign = 'center'; X.direction = 'ltr'; X.fillStyle = i % 3 ? MUT : LB; X.fillText(p.s, 0, 0); X.restore(); });
    say(ctx, 'شهور من التشتت', 540, 900, W(ctx, 'l2', 4) - .05, t, { size: 76, weight: 900, hl: ['التشتت'] });
} });
