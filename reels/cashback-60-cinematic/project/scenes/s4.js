// S4 10.4–13.9 — trust: you ↔ EMULLAX. An account number fades; a bond draws between the two.
import { bg, glow, say, word, W, LS, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
MOTION.scene({ id: 's4', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .45 });
  const A = [760, 820], B = [320, 820], bond = at(t, W(ctx, 'l5', 1) - .1, W(ctx, 'l5', 2) + .4, 'sineInOut'), strong = at(t, W(ctx, 'l5', 6), W(ctx, 'l5', 7) + .5, 'expoOut');
  const nodeA = at(t, W(ctx, 'l5', 0) - .3, W(ctx, 'l5', 0) + .3, 'expoOut');
  [[A, 'YOU', 'TRADER'], [B, 'EMULLAX', 'PARTNER']].forEach(([p, n, s], i) => { const a = i ? at(t, W(ctx, 'l5', 1) + .2, W(ctx, 'l5', 1) + .6, 'expoOut') : nodeA; if (a <= .002) return;
    X.save(); X.globalAlpha = a; glow(X, p[0], p[1], 170, 170, '147,249,255', .22 + .2 * strong); X.beginPath(); X.arc(p[0], p[1], 92, 0, 7); X.fillStyle = 'rgba(3,11,36,.95)'; X.fill(); X.strokeStyle = i ? LB : CY; X.lineWidth = 3; X.stroke();
    if (i) { const im = ctx.images.mark, w = 110, h = w * im.height / im.width; X.drawImage(im, p[0] - w / 2, p[1] - h / 2, w, h); } else { X.fillStyle = CY; X.beginPath(); X.arc(p[0], p[1] - 22, 24, 0, 7); X.fill(); X.beginPath(); X.ellipse(p[0], p[1] + 38, 44, 30, 0, Math.PI, 0); X.fill(); }
    ctx.text(X, n, p[0], p[1] + 160, { family: 'Michroma', size: 24, color: INK, dir: 'ltr', letterSpacing: 4 }); ctx.text(X, s, p[0], p[1] + 196, { family: 'Michroma', size: 16, color: MUT, dir: 'ltr', letterSpacing: 6 }); X.restore(); });
  if (bond > .002) { const x0 = A[0] - 92, x1 = B[0] + 92, xm = x0 + (x1 - x0) * bond; X.save(); X.strokeStyle = `rgba(147,249,255,${.35 + .6 * strong})`; X.lineWidth = 2 + 5 * strong; X.shadowColor = 'rgba(147,249,255,.8)'; X.shadowBlur = 10 + 30 * strong;
    X.setLineDash(strong > .5 ? [] : [10, 10]); X.beginPath(); X.moveTo(x0, A[1]); X.lineTo(xm, A[1]); X.stroke(); X.restore(); }
  // "just a number" — account id that gets struck out
  const na = at(t, W(ctx, 'l5', 3) - .1, W(ctx, 'l5', 3) + .25), strike = at(t, W(ctx, 'l5', 5), W(ctx, 'l5', 5) + .35), gone = at(t, W(ctx, 'l5', 7), W(ctx, 'l5', 7) + .4);
  if (na > .002 && gone < 1) { X.save(); X.globalAlpha = na * (1 - gone); ctx.text(X, 'CLIENT #00104726', 540, 560, { family: 'Michroma', size: 34, color: MUT, dir: 'ltr', letterSpacing: 4 });
    X.strokeStyle = 'rgba(255,90,106,.9)'; X.lineWidth = 5; X.beginPath(); X.moveTo(250, 548); X.lineTo(250 + 580 * strike, 548); X.stroke(); X.restore(); }
  word(ctx, X, 'PARTNERSHIP', 540, 560, W(ctx, 'l5', 7) + .1, t, { size: 44, ls: 16, color: CY, glow: 'rgba(147,249,255,.6)' });
  say(ctx, 'مو مجرد رقم', 540, 380, W(ctx, 'l5', 3) - .05, t, { size: 80, weight: 900, st: .2, hl: ['رقم'] });
  captions(ctx, t);
} });
