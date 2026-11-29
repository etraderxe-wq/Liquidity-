// 1 — THE CHALLENGE: logo sting → $50,000 balance counts up → PROFIT TARGET $3,000 / MAX LOSS LIMIT $2,000
import { bg, en, num, panel, logo, bgCandles, money, CY, RED, INK, MUT } from './k.js';
MOTION.scene({ id: 's1', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t, .8);
  // logo sting 0–1.4
  const la = at(lt, 0, .5) * (1 - at(lt, 1.3, 1.7)); logo(ctx, 540, 860, 560 * (1 + .04 * lt), la);
  if (lt < 1.4) return;
  bgCandles(ctx, lt, .1 * at(lt, 1.4, 2.4), 1040, 260);
  const a1 = at(lt, 1.5, 2.1, 'expoOut'); X.save(); X.globalAlpha = a1; X.translate(0, (1 - a1) * 30);
  en(ctx, 'TOPSTEP 50K CHALLENGE', 540, 370, { size: 46, color: INK, shadow: { blur: 30, color: 'rgba(147,249,255,.4)' } });
  X.fillStyle = 'rgba(147,249,255,.6)'; X.fillRect(540 - 220 * a1, 400, 440 * a1, 2); X.restore();
  // balance counter
  const c = at(lt, 1.8, 3.2, 'expoOut'); if (c > 0) {
    en(ctx, 'ACCOUNT BALANCE', 540, 500, { size: 22, color: MUT, letterSpacing: 6, alpha: c });
    num(ctx, money(50000 * c), 540, 640, { size: 150, weight: 900, color: INK, alpha: c, shadow: { blur: 60 * c, color: 'rgba(147,249,255,.55)' } }); }
  // target / loss cards
  const cards = [['PROFIT TARGET', 3000, CY, 3.4], ['MAX LOSS LIMIT', 2000, RED, 4.2]];
  cards.forEach(([lab, v, col, t0], i) => { const k = at(lt, t0, t0 + .6, 'expoOut'); if (k <= 0) return; const y = 760 + i * 190;
    X.save(); X.translate((1 - k) * (i ? -80 : 80), 0); panel(ctx, 120, y, 840, 160, k, { stroke: col + '66' });
    X.globalAlpha = k; X.fillStyle = col; X.fillRect(120, y + 30, 6, 100);
    en(ctx, lab, 160, y + 92, { size: 30, color: INK, align: 'left' });
    num(ctx, money(v * at(lt, t0 + .1, t0 + .9, 'expoOut')), 920, y + 102, { size: 70, color: col, align: 'right', shadow: { blur: 30, color: col + '66' } }); X.restore(); });
} });
