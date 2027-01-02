// S6 23.2–29.5 — clear CTA «اكتب كاش باك 👇» (drawn arrow), then the EMULLAX logo with FOREX SIMPLIFIED
import { bg, glow, say, logo, word, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's6', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .85 });
  const W = (l, i) => ctx.wordTime(l, i).s, L = ctx.lineSpan('l8'), lg = at(t, L.e + .15, L.e + .7, 'expoInOut'), y = 860 + 260 * lg;
  if (lg > .002) { glow(X, 540, 560, 460, 300, '87,161,239', .35 * lg); logo(ctx, X, 540, 560, 560, lg); word(ctx, X, 'TRADE WITH DISCIPLINE', 540, 820, L.e + .5, t, { size: 26, ls: 10, color: CY, glow: 'rgba(147,249,255,.5)' }); }
  glow(X, 540, y, 520, 200, '147,249,255', .22);
  say(ctx, 'اكتب كاش باك', 540, y, W('l8', 0) - .1, t, { size: 110, weight: 900, st: .12, hl: ['كاش', 'باك'] });
  const a = at(t, W('l8', 2), W('l8', 2) + .3, 'backOut'); if (a > .002) { const bob = 14 * Math.sin(t * 6); X.save(); X.globalAlpha = Math.min(1, a); X.translate(540, y + 120 + bob); X.strokeStyle = CY; X.lineWidth = 12; X.lineCap = 'round'; X.lineJoin = 'round'; X.shadowColor = 'rgba(147,249,255,.8)'; X.shadowBlur = 24;
    X.beginPath(); X.moveTo(0, -40); X.lineTo(0, 50); X.moveTo(-38, 14); X.lineTo(0, 52); X.lineTo(38, 14); X.stroke(); X.restore(); }
  ctx.text(X, 'بالكومنت… وأدزّ لك الطريقة', 540, y + 250, { family: 'Tajawal', weight: 700, size: 48, color: MUT, dir: 'rtl', alpha: at(t, W('l8', 3) - .05, W('l8', 3) + .3) });
  ctx.text(X, 'الكاش باك = 60% من عمولة الشريك (IB) · التداول ينطوي على مخاطر وقد تخسر رأس مالك', 540, 1520, { family: 'IBM Plex Sans Arabic', weight: 500, size: 25, color: 'rgba(154,168,192,.85)', dir: 'rtl', alpha: at(t, L.e + .6, L.e + 1) });
} });
