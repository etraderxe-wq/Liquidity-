// S4 15.2–18.4 — "not just a number": the total shrinks, one person per paid row appears, each with a paid dot
import { bg, glow, say, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
MOTION.scene({ id: 's4', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .5 });
  const W = (l, i) => ctx.wordTime(l, i).s;
  ctx.text(X, '1,574 د.ك', 540, 330, { family: 'Tajawal', weight: 900, size: 64, color: CY, dir: 'ltr', alpha: 1 - at(t, W('l6', 4), W('l6', 4) + .3) });
  for (let i = 0; i < 15; i++) { const a = at(t, W('l6', 0) + i * .07, W('l6', 0) + i * .07 + .3, 'backOut'); if (a <= .002) continue; const col = i % 5, row = Math.floor(i / 5), x = 540 + (2 - col) * 180, y = 560 + row * 230;
    X.save(); X.globalAlpha = Math.min(1, a); X.translate(x, y); X.scale(Math.min(1, a), Math.min(1, a)); glow(X, 0, 0, 90, 90, '147,249,255', .12);
    X.fillStyle = 'rgba(87,161,239,.28)'; X.strokeStyle = LB; X.lineWidth = 2.5; X.beginPath(); X.arc(0, -30, 28, 0, 7); X.fill(); X.stroke(); X.beginPath(); X.ellipse(0, 44, 52, 36, 0, Math.PI, 0); X.fill(); X.stroke();
    const d = at(t, W('l6', 3) + i * .04, W('l6', 3) + i * .04 + .2); if (d > .002) { X.globalAlpha = d; X.fillStyle = '#3DDC84'; X.beginPath(); X.arc(36, -50, 11, 0, 7); X.fill(); } X.restore(); }
  ctx.text(X, 'NOT JUST A NUMBER', 540, 1300, { family: 'Michroma', size: 40, color: CY, dir: 'ltr', letterSpacing: 10, alpha: at(t, W('l6', 4) - .05, W('l6', 4) + .3), shadow: { blur: 24, y: 0, color: 'rgba(147,249,255,.6)' } });
  captions(ctx, t);
} });
