// S6 28–35: end card — 3 months free + 60% cashback, CTA, brand, risk note
import { bg, say, word, card, glow, bigNum, logo, sweep, rays, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's6', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: 1 });
  rays(ctx, X, 540, 640, t, .08 * at(lt, 0, 1));
  glow(X, 540, 520, 480, 300, '147,249,255', .2 * at(lt, 0, .8));
  const k1 = at(lt, .05, .7, 'expoOut'); X.save(); X.translate(540, 400); X.scale(1.3 - .3 * k1, 1.3 - .3 * k1); X.translate(-540, -400); bigNum(ctx, '3', 540, 500, 320, k1, { blur: 70 }); X.restore();
  say(ctx, 'أشهر مجاناً', 540, 600, .35, lt, { size: 66, weight: 900, st: .12, hl: ['مجاناً'] });
  const kp = at(lt, .8, 1.2, 'backOut'); ctx.text(X, '+', 540, 715, { family: 'Inter', weight: 300, size: 110, color: CY, alpha: Math.min(1, kp), dir: 'ltr', shadow: { blur: 30, y: 0, color: 'rgba(147,249,255,.7)' } });
  const k2 = at(lt, 1.1, 1.7, 'expoOut'); X.save(); X.translate(540, 800); X.scale(1.3 - .3 * k2, 1.3 - .3 * k2); X.translate(-540, -800); bigNum(ctx, '60%', 540, 880, 230, k2, { blur: 70 }); X.restore();
  word(ctx, X, 'CASHBACK', 540, 940, 1.5, lt, { size: 40, ls: 18, color: INK, glow: 'rgba(147,249,255,.4)' });
  // CTA
  const ac = at(lt, 2.1, 2.5); card(X, 80, 1005, 920, 150, ac, { stroke: `rgba(147,249,255,${.4 + .3 * Math.sin(lt * 4)})` });
  say(ctx, 'للانضمام، اكتب كلمة «VIP» في التعليقات.', 540, 1098, 2.2, lt, { size: 44, weight: 800, st: .08, maxWidth: 880, hl: ['«VIP»', 'VIP'] });
  // brand
  const al = at(lt, 3.2, 3.9, 'sineOut'); logo(ctx, X, 540, 1300, 300, al); sweep(X, -300 + 1700 * at(lt, 3.6, 4.6, 'sineInOut'), 1230, 140, .35 * al);
  word(ctx, X, 'LIQUIDITY GROUP', 540, 1410, 3.7, lt, { size: 24, ls: 10, color: INK });
  word(ctx, X, 'TRADE WITH DISCIPLINE', 540, 1460, 4.0, lt, { size: 20, ls: 8, color: CY, glow: 'rgba(147,249,255,.5)' });
  ctx.text(X, 'تنبيه: التداول ينطوي على مخاطر عالية وقد تخسر رأس مالك.', 540, 1540, { family: 'IBM Plex Sans Arabic', weight: 400, size: 27, color: MUT, alpha: at(lt, 4.3, 4.8) });
} });
