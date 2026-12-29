// S2 4–9: giant 3 — 3 أشهر مجاناً
import { bg, say, word, rays, bigNum, glow, CY } from './k.js';
MOTION.scene({ id: 's2', draw(t, lt, ctx) { const { X, at, E } = ctx;
  bg(ctx, t, { k: .8 });
  rays(ctx, X, 540, 900, t, .14 * at(lt, .1, 1.2));
  glow(X, 540, 860, 560, 560, '147,249,255', .22 * at(lt, 0, .8) * (1 + .15 * Math.sin(lt * 3)));
  // orbit ring drawing around the 3
  const rk = at(lt, .3, 1.6, 'expoOut'); X.save(); X.strokeStyle = 'rgba(147,249,255,.5)'; X.lineWidth = 3; X.beginPath(); X.arc(540, 860, 360, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rk); X.stroke();
  X.strokeStyle = 'rgba(87,161,239,.25)'; X.lineWidth = 1.5; X.beginPath(); X.arc(540, 860, 400, Math.PI / 2, Math.PI / 2 + Math.PI * 2 * rk * .8); X.stroke(); X.restore();
  const k = at(lt, 0, .9, 'expoOut'), sc = 1.7 - .7 * k + .015 * Math.sin(lt * 2);
  X.save(); X.translate(540, 860); X.scale(sc, sc); X.translate(-540, -860); bigNum(ctx, '3', 540, 1110, 760, k, { blur: 110 }); X.restore();
  say(ctx, 'أشهر مجاناً', 540, 1330, .9, lt, { size: 104, weight: 900, st: .16, hl: ['مجاناً'] });
  say(ctx, 'انضم الآن إلى LIQUIDITY VIP', 540, 1480, 2.1, lt, { size: 54, st: .1 });
  word(ctx, X, 'FREE ACCESS', 540, 380, .6, lt, { size: 30, ls: 16, color: CY, glow: 'rgba(147,249,255,.5)', alpha: .9 });
} });
