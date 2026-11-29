// 3 — RISK MANAGEMENT: MNQ calculator. MNQ = $2 per point per contract → 2 × 25 pts × $2 = $100 risk; 1:3 → 75 pts = $300
import { bg, en, num, panel, note, money, CY, ACC, INK, MUT, RED } from './k.js';
const ROWS = [['RISK PER TRADE', '$100'], ['DAILY PERSONAL STOP', '$300'], ['MAX TRADES / DAY', '2'], ['RISK : REWARD', '1:2 – 1:3']];
MOTION.scene({ id: 's3', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t, .6);
  en(ctx, 'RISK MANAGEMENT', 540, 330, { size: 40, alpha: at(lt, .1, .5), shadow: { blur: 24, color: 'rgba(147,249,255,.35)' } });
  panel(ctx, 90, 390, 900, 400, at(lt, .2, .7));
  ROWS.forEach(([k, v], i) => { const a = at(lt, .5 + i * .35, .9 + i * .35, 'expoOut'); if (a <= 0) return; const y = 470 + i * 88; X.save(); X.globalAlpha = a; X.translate((1 - a) * 40, 0);
    en(ctx, k, 140, y, { size: 24, color: MUT, align: 'left', letterSpacing: 2 }); num(ctx, v, 940, y + 4, { size: 44, color: i === 1 ? RED : INK, align: 'right' });
    if (i < 3) { X.fillStyle = 'rgba(255,255,255,.06)'; X.fillRect(140, y + 36, 800, 1); } X.restore(); });
  // calculator
  const c = at(lt, 2.2, 2.8, 'expoOut'); panel(ctx, 90, 830, 900, 400, c, { stroke: 'rgba(147,249,255,.45)', glow: 'rgba(57,119,213,.35)' });
  if (c > 0) { X.save(); X.globalAlpha = c; en(ctx, 'MNQ CALCULATOR', 140, 890, { size: 22, color: CY, align: 'left', letterSpacing: 5 });
    const l1 = at(lt, 2.8, 3.3), l2 = at(lt, 4.0, 4.5);
    num(ctx, '2 MNQ × 25 pts × $2', 140, 990, { size: 46, weight: 700, color: INK, align: 'left', alpha: l1 });
    num(ctx, '= ' + money(100 * at(lt, 3.2, 3.8, 'expoOut')), 940, 990, { size: 52, color: RED, align: 'right', alpha: l1 });
    en(ctx, 'RISK', 940, 1030, { size: 18, color: MUT, align: 'right', alpha: l1 });
    num(ctx, 'Target 1:3 → 75 pts', 140, 1120, { size: 46, weight: 700, color: INK, align: 'left', alpha: l2 });
    num(ctx, '= ' + money(300 * at(lt, 4.4, 5.0, 'expoOut')), 940, 1120, { size: 52, color: CY, align: 'right', alpha: l2 });
    en(ctx, 'REWARD', 940, 1160, { size: 18, color: MUT, align: 'right', alpha: l2 }); X.restore(); }
  note(ctx, 'MNQ = $2 لكل نقطة لكل عقد · الأرقام بدون العمولات والانزلاق السعري', at(lt, 5.0, 5.5), 1290, { size: 27 });
} });
