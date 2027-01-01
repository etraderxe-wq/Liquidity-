// S7 20.4–23.4 — two ways in: register under my agency · or move your current agency
import { bg, glow, card, tag, say, W, LS, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
MOTION.scene({ id: 's7', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .6 });
  const C = [['NEW ACCOUNT', 'سجّل تحت وكالتي', W(ctx, 'l8', 0), 470, 0], ['PARTNER CHANGE', 'انقل وكالتك الحالية', W(ctx, 'l8', 4), 900, 1]];
  C.forEach(([en, ar, ts, y, ic]) => { const a = at(t, ts - .1, ts + .35, 'backOut'); if (a <= .002) return; const on = ic === 0 ? t < W(ctx, 'l8', 3) : true;
    X.save(); X.globalAlpha = Math.min(1, a) * (on ? 1 : .55); X.translate(0, 50 * (1 - Math.min(1, a))); card(X, 130, y, 820, 290, 1, { stroke: on ? 'rgba(147,249,255,.9)' : 'rgba(147,249,255,.3)' }); if (on) glow(X, 540, y + 145, 420, 170, '147,249,255', .14);
    X.save(); X.translate(840, y + 145); X.strokeStyle = CY; X.lineWidth = 4; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 52, 0, 7); X.stroke();
    if (ic === 0) { X.beginPath(); X.moveTo(-22, 0); X.lineTo(22, 0); X.moveTo(0, -22); X.lineTo(0, 22); X.stroke(); } else { X.beginPath(); X.moveTo(-24, -10); X.lineTo(22, -10); X.lineTo(10, -22); X.moveTo(24, 12); X.lineTo(-22, 12); X.lineTo(-10, 24); X.stroke(); }
    X.restore(); ctx.text(X, en, 740, y + 110, { family: 'Michroma', size: 24, color: CY, dir: 'ltr', align: 'right', letterSpacing: 4 });
    ctx.text(X, ar, 740, y + 190, { family: 'Tajawal', weight: 900, size: 58, color: INK, dir: 'rtl', align: 'right' }); X.restore(); });
  const o = at(t, W(ctx, 'l8', 3) - .05, W(ctx, 'l8', 3) + .25, 'backOut'); if (o > .002) { X.save(); X.globalAlpha = Math.min(1, o); X.beginPath(); X.arc(540, 830, 44, 0, 7); X.fillStyle = '#00051A'; X.fill(); X.strokeStyle = LB; X.lineWidth = 2; X.stroke();
    ctx.text(X, 'أو', 540, 846, { family: 'Tajawal', weight: 800, size: 40, color: LB, dir: 'rtl' }); X.restore(); }
  captions(ctx, t);
} });
