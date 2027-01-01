// Reel cover — content kept inside the 4:5 grid crop (y 285–1635)
import { bg, glow, rays, bigNum, word, logo, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 'cover', draw(t, lt, ctx) { const { X } = ctx;
  bg(ctx, 2, { k: 1 });
  rays(ctx, X, 540, 900, 3, .22, 16, 1200); glow(X, 540, 880, 520, 360, '147,249,255', .38);
  logo(ctx, X, 540, 400, 250, .95);
  ctx.text(X, 'إنت تخاطر\u200F…\u200F وأنا أربح\u200F؟\u200F', 540, 620, { family: 'Tajawal', weight: 900, size: 92, color: INK, dir: 'rtl', shadow: { blur: 30, y: 0, color: 'rgba(0,0,0,.9)' } });
  X.save(); X.translate(540, 1120); bigNum(ctx, '60%', 0, 0, 420, 1, { blur: 110 }); X.restore();
  ctx.text(X, 'CASHBACK', 540, 1230, { family: 'Michroma', size: 54, color: INK, dir: 'ltr', letterSpacing: 22, shadow: { blur: 24, y: 0, color: 'rgba(147,249,255,.55)' } });
  X.save(); X.fillStyle = 'rgba(147,249,255,.6)'; X.fillRect(390, 1300, 300, 2); X.restore();
  ctx.text(X, "LET'S CHANGE THE EQUATION", 540, 1380, { family: 'Michroma', size: 30, color: CY, dir: 'ltr', letterSpacing: 8, shadow: { blur: 22, y: 0, color: 'rgba(147,249,255,.6)' } });
  ctx.text(X, 'من عمولتي كشريك IB', 540, 1470, { family: 'IBM Plex Sans Arabic', weight: 500, size: 32, color: MUT, dir: 'rtl' });
} });
