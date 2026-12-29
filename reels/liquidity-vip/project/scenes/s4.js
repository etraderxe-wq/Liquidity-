// S4 15–22: 60% rising counter — CASHBACK — daily deposit
import { bg, say, word, card, glow, bigNum, rays, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's4', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .9 });
  // rising bars behind the number
  X.save(); for (let i = 0; i < 16; i++) { const h0 = 120 + 520 * (i / 15) ** 1.4 * (.75 + .25 * ctx.hash01(i, 3)), k = at(lt, .1 + i * .05, .9 + i * .05, 'expoOut'), x = 90 + i * 57, h = h0 * k;
    const g = X.createLinearGradient(0, 960 - h, 0, 960); g.addColorStop(0, 'rgba(147,249,255,.30)'); g.addColorStop(1, 'rgba(57,119,213,0)'); X.fillStyle = g; X.fillRect(x, 960 - h, 38, h); } X.restore();
  // rising trend line with glowing tip
  const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([90 + 900 * u, 900 - 560 * u ** 1.6 + 26 * Math.sin(u * 14)]); }
  ctx.drawPath(X, pts, at(lt, .1, 1.6, 'cubicInOut'), { width: 5, color: 'rgba(147,249,255,.85)', glow: 20, glowColor: 'rgba(147,249,255,.8)', tip: { r: 9, color: '#fff', glow: 30 } });
  glow(X, 540, 640, 520, 320, '147,249,255', .2 * at(lt, .3, 1.2));
  const v = Math.round(60 * at(lt, .2, 1.6, 'expoOut')), k = at(lt, .15, .5), pop = 1 + .06 * Math.exp(-Math.max(0, lt - 1.6) * 6) * (lt > 1.6 ? 1 : 0);
  X.save(); X.translate(540, 640); X.scale(pop, pop); X.translate(-540, -640); bigNum(ctx, v + '%', 540, 790, 400, k, { blur: 90 }); X.restore();
  word(ctx, X, 'CASHBACK', 540, 880, 1.0, lt, { size: 58, ls: 24, color: INK, glow: 'rgba(147,249,255,.45)' });
  say(ctx, 'بمجرد اعتماد حسابك تحت وكالتنا، يتم تفعيل الكاش باك تلقائياً بنسبة 60% من عمولة الشريك المؤهلة.', 540, 1040, 1.7, lt, { size: 50, st: .07, maxWidth: 840, lh: 1.5, hl: ['تلقائياً', '60%'] });
  // daily deposit strip
  const a = at(lt, 3.7, 4.1); card(X, 110, 1290, 860, 240, a);
  for (let i = 0; i < 7; i++) { const x = 860 - i * 107, on = at(lt, 4.2 + i * .22, 4.4 + i * .22); X.save(); X.globalAlpha = a;
    X.beginPath(); X.arc(x, 1350, 15, 0, 7); X.fillStyle = on > 0 ? `rgba(147,249,255,${.25 + .75 * on})` : 'rgba(147,249,255,.12)'; X.fill();
    if (on > 0) glow(X, x, 1350, 40, 40, '147,249,255', .6 * on); X.restore();
    if (i < 6) { X.save(); X.globalAlpha = a * .6; X.fillStyle = 'rgba(147,249,255,.3)'; X.fillRect(x - 92, 1349, 77, 2); X.restore(); } }
  say(ctx, 'إيداع الكاش باك يومياً في حساب التداول.', 540, 1462, 4.0, lt, { size: 44, st: .08, maxWidth: 840, hl: ['يومياً'] });
} });
