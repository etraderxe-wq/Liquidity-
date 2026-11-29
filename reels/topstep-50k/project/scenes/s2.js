// 2 — THE DAILY PLAN: six sessions accumulate toward the $3,000 target (plan targets, not results)
import { bg, en, num, panel, txt, note, money, CY, ACC, ACC2, INK, MUT } from './k.js';
const D = [300, 400, 500, 600, 600, 600];
MOTION.scene({ id: 's2', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t, .7); const s0 = ctx.scene.start;
  en(ctx, 'THE DAILY PLAN', 540, 330, { size: 40, alpha: at(lt, .1, .5), shadow: { blur: 24, color: 'rgba(147,249,255,.35)' } });
  txt(ctx, t, 'خطة 6 جلسات تداول', 410, s0 + .3, { size: 48, weight: 800, color: '#C9D4EC', hi: /6/ });
  panel(ctx, 90, 470, 900, 740, at(lt, .2, .7));
  let cum = 0; D.forEach((v, i) => { const t0 = .9 + i * .62, k = at(lt, t0, t0 + .45, 'expoOut'); if (k <= 0) return; const y = 540 + i * 92;
    cum += v * k; X.save(); X.globalAlpha = k;
    en(ctx, 'DAY ' + (i + 1), 140, y + 36, { size: 26, color: MUT, align: 'left', letterSpacing: 2 });
    X.fillStyle = 'rgba(255,255,255,.06)'; X.beginPath(); X.roundRect(330, y + 12, 420, 30, 15); X.fill();
    const g = X.createLinearGradient(330, 0, 750, 0); g.addColorStop(0, ACC2); g.addColorStop(1, CY); X.fillStyle = g;
    X.beginPath(); X.roundRect(330, y + 12, 420 * (v / 600) * k, 30, 15); X.fill();
    num(ctx, '+' + money(v * k), 940, y + 40, { size: 40, color: CY, align: 'right' }); X.restore(); });
  // cumulative total vs target
  const tk = at(lt, 1.0, 5.0); X.fillStyle = 'rgba(147,249,255,.15)'; X.fillRect(140, 1110, 800, 1);
  en(ctx, 'TOTAL', 140, 1170, { size: 30, color: INK, align: 'left', alpha: tk > 0 ? 1 : 0 });
  num(ctx, money(cum) + ' / $3,000', 940, 1175, { size: 52, color: cum >= 2999 ? CY : INK, align: 'right', shadow: cum >= 2999 ? { blur: 30, color: 'rgba(147,249,255,.6)' } : undefined });
  note(ctx, 'أهداف خطة توضيحية، مو نتائج مضمونة', at(lt, 5.0, 5.5), 1290, { size: 28 });
} });
