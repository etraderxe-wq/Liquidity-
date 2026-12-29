// S3 9–15: شروط الانضمام — register under agency / transfer agency (animated flows)
import { bg, say, word, card, glow, CY, LB, INK, MUT } from './k.js';
function node(ctx, X, x, y, a, kind, lab, o = {}) { if (a <= 0) return; X.save(); X.globalAlpha = a * (o.dim ?? 1);
  glow(X, x, y, 110, 110, '147,249,255', .25 * (o.hot ?? 0)); X.beginPath(); X.arc(x, y, 56, 0, 7); X.fillStyle = '#030B24'; X.fill(); X.lineWidth = 3; X.strokeStyle = o.hot ? CY : 'rgba(147,249,255,.45)'; X.stroke();
  X.strokeStyle = INK; X.fillStyle = INK; X.lineWidth = 4; X.lineCap = 'round';
  if (kind === 'user') { X.beginPath(); X.arc(x, y - 12, 13, 0, 7); X.stroke(); X.beginPath(); X.arc(x, y + 26, 24, Math.PI * 1.1, Math.PI * 1.9); X.stroke(); }
  if (kind === 'chart') { X.beginPath(); X.moveTo(x - 24, y + 16); X.lineTo(x - 8, y - 2); X.lineTo(x + 4, y + 8); X.lineTo(x + 24, y - 18); X.stroke(); }
  if (kind === 'old') { X.beginPath(); X.roundRect(x - 20, y - 24, 40, 48, 6); X.stroke(); X.beginPath(); X.moveTo(x - 10, y - 8); X.lineTo(x + 10, y - 8); X.moveTo(x - 10, y + 4); X.lineTo(x + 10, y + 4); X.stroke(); }
  if (kind === 'mark') { const im = ctx.images.mark, w = 74, h = w * im.height / im.width; X.drawImage(im, x - w / 2, y - h / 2, w, h); }
  X.restore(); ctx.text(X, lab, x, y + 100, { family: lab.match(/[A-Z]/) ? 'Michroma' : 'Tajawal', weight: 700, size: lab.match(/[A-Z]/) ? 22 : 28, color: o.hot ? CY : MUT, alpha: a * (o.dim ?? 1) }); }
function flow(ctx, X, pts, k, t, a) { if (a <= 0 || k <= 0) return; X.save(); X.globalAlpha = a; X.setLineDash([10, 12]); X.lineDashOffset = -t * 40;
  const tip = ctx.drawPath(X, pts, k, { width: 3, color: 'rgba(147,249,255,.75)', cap: 'round' }); X.setLineDash([]);
  if (k < 1 && tip) { glow(X, tip[0], tip[1], 40, 40, '147,249,255', .9); X.fillStyle = '#fff'; X.beginPath(); X.arc(tip[0], tip[1], 7, 0, 7); X.fill(); } X.restore(); }
MOTION.scene({ id: 's3', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .7 });
  word(ctx, X, 'HOW TO JOIN', 540, 250, .15, lt, { size: 26, ls: 14, color: CY, glow: 'rgba(147,249,255,.5)' });
  say(ctx, 'شروط الانضمام', 540, 370, .2, lt, { size: 92, weight: 900, st: .14 });
  // card 1 — register
  const a1 = at(lt, .55, 1.0); card(X, 90, 450, 900, 460, a1);
  ctx.text(X, '01', 920, 510, { family: 'Michroma', size: 26, color: CY, alpha: a1, dir: 'ltr', align: 'right' });
  node(ctx, X, 820, 620, at(lt, .7, 1.0), 'user', 'أنت', { hot: at(lt, .7, 1) });
  node(ctx, X, 540, 620, at(lt, 1.05, 1.35), 'chart', 'Exness', { hot: at(lt, 1.3, 1.5) });
  node(ctx, X, 260, 620, at(lt, 1.45, 1.75), 'mark', 'EMULLAX', { hot: at(lt, 1.8, 2.0) });
  flow(ctx, X, [[760, 620], [600, 620]], at(lt, .95, 1.3, 'sineInOut'), t, a1); flow(ctx, X, [[480, 620], [320, 620]], at(lt, 1.4, 1.8, 'sineInOut'), t, a1);
  say(ctx, 'التسجيل في Exness تحت وكالتنا.', 540, 850, 1.3, lt, { size: 54, st: .09, hl: ['وكالتنا'] });
  // or
  const ao = at(lt, 2.3, 2.7); X.save(); X.globalAlpha = ao; X.strokeStyle = 'rgba(147,249,255,.35)'; X.lineWidth = 2; X.beginPath(); X.moveTo(160, 985); X.lineTo(440, 985); X.moveTo(640, 985); X.lineTo(920, 985); X.stroke(); X.restore();
  say(ctx, 'أو', 540, 1005, 2.3, lt, { size: 60, weight: 900, color: CY });
  // card 2 — transfer
  const a2 = at(lt, 2.7, 3.1); card(X, 90, 1060, 900, 460, a2);
  ctx.text(X, '02', 920, 1120, { family: 'Michroma', size: 26, color: CY, alpha: a2, dir: 'ltr', align: 'right' });
  const tk = at(lt, 3.3, 4.3, 'sineInOut');
  node(ctx, X, 800, 1230, at(lt, 2.85, 3.15), 'old', 'وكالتك الحالية', { dim: 1 - .55 * tk });
  node(ctx, X, 280, 1230, at(lt, 3.0, 3.3), 'mark', 'EMULLAX', { hot: at(lt, 4.2, 4.5) });
  // arc transfer with a travelling token
  if (a2 > 0) { const P = []; for (let i = 0; i <= 24; i++) { const u = i / 24; P.push([730 - 380 * u, 1230 - 120 * Math.sin(Math.PI * u)]); } flow(ctx, X, P, tk, t, a2); }
  say(ctx, 'نقل وكالتك الحالية إلى وكالتنا.', 540, 1460, 3.6, lt, { size: 54, st: .09, hl: ['وكالتنا'] });
} });
