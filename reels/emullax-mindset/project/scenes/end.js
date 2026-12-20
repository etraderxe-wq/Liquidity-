// End card: EMULLAX — TRADE WITH DISCIPLINE. → THE MARKET REWARDS DISCIPLINE. NOT DESPERATION.
import { word } from './panels.js';
import { INK, SIL, CY, glow } from './k.js';
MOTION.scene({ id: 'end', draw(t, lt, ctx) { const { X, at } = ctx;
  X.fillStyle = '#000'; X.fillRect(0, 0, 1080, 1920);
  const a1 = at(lt, .2, 1.6) * (1 - at(lt, 4.6, 5.2));
  glow(X, 540, 960, 700, 420, '57,119,213', .16 * Math.max(a1, .5 * at(lt, 5.2, 6.5)));
  // light sweep across the logo
  if (a1 > 0) { const im = ctx.images.logo, w = 560, h = w * im.height / im.width, s = 1.04 - .04 * at(lt, .2, 4.6, 'sineOut');
    X.save(); X.globalAlpha = a1; X.translate(540, 820); X.scale(s, s); X.drawImage(im, -w / 2, -h / 2, w, h); X.restore();
    const sx = -300 + 1700 * at(lt, 1.0, 2.4, 'sineInOut'); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createLinearGradient(sx - 120, 0, sx + 120, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, `rgba(220,245,255,${.35 * a1})`); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(0, 820 - h / 2, 1080, h); X.restore(); }
  word(ctx, X, 'TRADE WITH DISCIPLINE.', 540, 1120, 1.8, lt, { size: 30, ls: 12, alpha: 1 - at(lt, 4.6, 5.2), stagger: .03 });
  // the statement
  const o2 = 1 - at(lt, 9.4, 9.9);
  word(ctx, X, 'THE MARKET REWARDS', 540, 900, 5.6, lt, { size: 36, ls: 12, alpha: o2, stagger: .03 });
  word(ctx, X, 'DISCIPLINE.', 540, 975, 6.2, lt, { size: 36, ls: 12, alpha: o2, stagger: .03 });
  word(ctx, X, 'NOT DESPERATION.', 540, 1090, 7.4, lt, { size: 36, ls: 12, alpha: o2, color: CY, glow: 'rgba(147,249,255,.55)', stagger: .03 });
  const h = at(lt, 7.9, 8.6) * o2; if (h > 0) ctx.text(X, '@emullax', 540, 1250, { family: 'Michroma', size: 20, color: SIL, dir: 'ltr', alpha: h * .8, letterSpacing: 4 });
} });
