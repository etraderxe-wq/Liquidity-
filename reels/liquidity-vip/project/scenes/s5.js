// S5 22–28: free period ends → paid subscription
import { bg, say, word, card, glow, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's5', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .55 });
  word(ctx, X, 'LIMITED TIME', 540, 300, .1, lt, { size: 28, ls: 16, color: CY, glow: 'rgba(147,249,255,.5)' });
  say(ctx, 'الفترة المجانية ليست دائمة.', 540, 470, .25, lt, { size: 66, weight: 900, st: .12, hl: ['دائمة'] });
  // 3-month bar filling right→left, ends at a lock
  const a = at(lt, .7, 1.0), f = at(lt, 1.0, 2.6, 'sineInOut'); card(X, 90, 580, 900, 300, a);
  const x0 = 880, x1 = 260, y = 700, W = x0 - x1;
  X.save(); X.globalAlpha = a; X.fillStyle = 'rgba(147,249,255,.12)'; X.beginPath(); X.roundRect(x1, y - 12, W, 24, 12); X.fill();
  const g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, LB); g.addColorStop(1, CY); X.fillStyle = g; X.beginPath(); X.roundRect(x0 - W * f, y - 12, Math.max(24, W * f), 24, 12); X.fill();
  if (f > 0 && f < 1) glow(X, x0 - W * f, y, 50, 50, '147,249,255', .9); X.restore();
  for (let i = 0; i < 3; i++) { const xc = x0 - W * (i + .5) / 3; ctx.text(X, `الشهر ${i + 1}`, xc, 790, { family: 'Tajawal', weight: 700, size: 32, color: f > (i + .5) / 3 ? INK : MUT, alpha: a });
    if (i) { X.save(); X.globalAlpha = a; X.fillStyle = '#00051A'; X.fillRect(x0 - W * i / 3 - 3, y - 14, 6, 28); X.restore(); } }
  ctx.text(X, 'FREE', x0 - W / 2, 650, { family: 'Michroma', size: 22, color: CY, alpha: a * (1 - at(lt, 2.6, 2.9)), dir: 'ltr', letterSpacing: 8 });
  // lock
  const lk = at(lt, 2.6, 3.0, 'backOut'); if (lk > 0) { X.save(); X.globalAlpha = clamp01(lk); X.translate(175, 700); X.scale(lk, lk); glow(X, 0, 0, 80, 80, '147,249,255', .35);
    X.strokeStyle = CY; X.lineWidth = 5; X.beginPath(); X.arc(0, -12, 18, Math.PI, 0); X.stroke(); X.fillStyle = CY; X.beginPath(); X.roundRect(-26, -12, 52, 40, 8); X.fill(); X.restore();
    ctx.text(X, 'PAID', 175, 790, { family: 'Michroma', size: 22, color: CY, alpha: clamp01(lk), dir: 'ltr', letterSpacing: 6 }); }
  say(ctx, 'بعد انتهاء الثلاثة أشهر، تتحول المجموعة إلى نظام الاشتراك المدفوع.', 540, 1040, 2.4, lt, { size: 56, st: .08, maxWidth: 840, lh: 1.5, hl: ['المدفوع.'] });
  const a3 = at(lt, 3.9, 4.3); X.save(); X.globalAlpha = a3; X.strokeStyle = 'rgba(147,249,255,.3)'; X.lineWidth = 2; X.beginPath(); X.moveTo(340, 1250); X.lineTo(740, 1250); X.stroke(); X.restore();
  say(ctx, 'سيتم الإعلان عن رسوم الاشتراك لاحقاً.', 540, 1340, 4.0, lt, { size: 46, weight: 500, family: 'IBM Plex Sans Arabic', color: '#C9D4E6', st: .08, maxWidth: 820 });
} });
function clamp01(v) { return Math.max(0, Math.min(1, v)); }
