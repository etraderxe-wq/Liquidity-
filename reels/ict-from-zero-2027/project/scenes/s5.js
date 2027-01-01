// S5 — two trades a day max: 01 → 02 → TRADING SESSION CLOSED
import { bg, say, word, card, glow, tag, header, W, LS, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
MOTION.scene({ id: 's5', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .6 });
  header(ctx, X, '04 / 05', 'صفقتين باليوم كحد أقصى', W(ctx, 'l13', 2) - .2, t, { size: 68, hl: ['صفقتين'] });
  const t1 = W(ctx, 'l14', 0), t2 = W(ctx, 'l14', 5), tc = W(ctx, 'l14', 6);
  // two slots
  [0, 1].forEach(i => { const x = i === 0 ? 700 : 380, y = 760, a = at(t, W(ctx, 'l13', 3) + i * .15, W(ctx, 'l13', 3) + i * .15 + .35, 'backOut'); if (a <= .002) return;
    const on = t >= (i === 0 ? t1 : t2), cz = at(t, tc - .05, tc + .35); X.save(); X.globalAlpha = Math.min(1, a) * (1 - .88 * cz); card(X, x - 140, y - 170, 280, 340, 1, { stroke: on ? 'rgba(147,249,255,.95)' : 'rgba(147,249,255,.25)' });
    if (on) glow(X, x, y, 200, 200, '147,249,255', .22 * (1 - .5 * at(t, tc, tc + .5)));
    const k = at(t, i === 0 ? t1 : t2, (i === 0 ? t1 : t2) + .4, 'expoOut'); ctx.text(X, 'TRADE', x, y - 90, { family: 'Michroma', size: 22, color: MUT, dir: 'ltr', letterSpacing: 6 });
    ctx.text(X, on ? '0' + (i + 1) : '--', x, y + 60, { family: 'Michroma', size: 130, color: on ? CY : 'rgba(154,168,192,.4)', dir: 'ltr', alpha: on ? .4 + .6 * k : 1, shadow: on ? { blur: 40, y: 0, color: 'rgba(147,249,255,.7)' } : null });
    X.restore(); });
  ctx.text(X, 'MAX 2', 540, 1010, { family: 'Michroma', size: 26, color: LB, dir: 'ltr', letterSpacing: 10, alpha: at(t, W(ctx, 'l13', 4), W(ctx, 'l13', 4) + .3) * (1 - at(t, tc - .05, tc + .2)) });
  // shutter + lock
  const c = at(t, tc - .05, tc + .45, 'expoInOut'); if (c > .002) {
    const lk = at(t, tc + .25, tc + .6, 'backOut'); if (lk > .002) { X.save(); X.globalAlpha = Math.min(1, lk); X.translate(540, 700); X.scale(lk, lk); glow(X, 0, 0, 160, 160, '147,249,255', .4);
        X.strokeStyle = CY; X.lineWidth = 12; X.beginPath(); X.arc(0, -40, 48, Math.PI, 0); X.stroke(); X.fillStyle = CY; X.beginPath(); X.roundRect(-72, -40, 144, 112, 18); X.fill();
        X.fillStyle = '#00051A'; X.beginPath(); X.arc(0, 8, 12, 0, 7); X.fill(); X.fillRect(-5, 8, 10, 30); X.restore(); }
    word(ctx, X, 'TRADING SESSION', 540, 900, tc + .4, t, { size: 40, ls: 10, color: INK }); word(ctx, X, 'CLOSED', 540, 985, tc + .6, t, { size: 56, ls: 18, color: CY, glow: 'rgba(147,249,255,.6)' }); }
  captions(ctx, t);
} });
