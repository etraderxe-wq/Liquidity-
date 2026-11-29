// 5 — FINAL MESSAGE: plan target reached (illustrative) → DISCIPLINE OVER EMOTION / PROCESS OVER PROFIT / EMULLAX + disclaimer
import { bg, en, num, panel, note, logo, money, CY, INK, MUT } from './k.js';
MOTION.scene({ id: 's5', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t, 1);
  const p = at(lt, .3, 2.0, 'expoOut'), out = 1 - at(lt, 2.8, 3.2);
  if (out > 0) { X.save(); X.globalAlpha = out; panel(ctx, 120, 470, 840, 330, at(lt, 0, .4), { stroke: 'rgba(147,249,255,.5)', glow: p > .99 ? 'rgba(147,249,255,.5)' : null });
    en(ctx, 'PROFIT TARGET', 540, 545, { size: 26, color: MUT, letterSpacing: 6 });
    num(ctx, money(3000 * p), 540, 670, { size: 110, weight: 900, color: p > .99 ? CY : INK, shadow: { blur: 50 * p, color: 'rgba(147,249,255,.5)' } });
    X.fillStyle = 'rgba(255,255,255,.08)'; X.beginPath(); X.roundRect(180, 720, 720, 22, 11); X.fill();
    const g = X.createLinearGradient(180, 0, 900, 0); g.addColorStop(0, '#3977D5'); g.addColorStop(1, CY); X.fillStyle = g; X.beginPath(); X.roundRect(180, 720, 720 * p, 22, 11); X.fill(); X.restore(); }
  const L1 = at(lt, 3.1, 3.7, 'expoOut'), L2 = at(lt, 3.8, 4.4, 'expoOut'), Lg = at(lt, 4.7, 5.5, 'expoOut');
  en(ctx, 'DISCIPLINE OVER EMOTION.', 540, 520 + (1 - L1) * 30, { size: 40, alpha: L1 });
  en(ctx, 'PROCESS OVER PROFIT.', 540, 610 + (1 - L2) * 30, { size: 40, alpha: L2, color: CY, shadow: { blur: 26, color: 'rgba(147,249,255,.45)' } });
  logo(ctx, 540, 840, 520 * (.94 + .06 * Lg), Lg);
  en(ctx, 'TRADE WITH DISCIPLINE.', 540, 1010, { size: 24, color: '#C9D4EC', letterSpacing: 6, alpha: at(lt, 5.4, 5.9) });
  note(ctx, 'مثال توضيحي، ولا يضمن اجتياز التقييم. أرقام المخاطرة بدون العمولات والانزلاق السعري. تأكد من قواعد Topstep الحالية (الـ Drawdown والـ Consistency) قبل التداول. EMULLAX غير تابع لـ Topstep.', at(lt, 5.6, 6.1), 1110, { size: 27, maxWidth: 880 });
  X.fillStyle = `rgba(0,0,0,${at(lt, ctx.scene.dur - .5, ctx.scene.dur)})`; X.fillRect(0, 0, 1080, 1920);
} });
