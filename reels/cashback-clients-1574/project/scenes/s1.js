// S1 0–3.9 — open straight on the real screenshot: fast cuts + punch zooms on cashback amounts, «المدفوع» and the green dot
import { glow, say, CY, INK } from './k.js';
import { shot, rowBox, ROWS } from './pay.js';
import { captions } from './cap.js';
// shots: [start, fx, fy, zoomFrom, zoomTo]
const S = [[0, 497, 470, 1.45, 1.15], [.62, 330, ROWS[1], 3.2, 3.5], [1.3, 370, ROWS[11], 3.4, 3.7], [1.95, 240, ROWS[0], 4.6, 5.0], [2.6, 312, 560, 1.85, 1.6]];
MOTION.scene({ id: 's1', draw(t, lt, ctx) { const { X, at } = ctx;
  X.fillStyle = '#00051A'; X.fillRect(0, 0, 1080, 1920); glow(X, 540, 1000, 700, 700, '57,161,239', .25);
  let i = 0; S.forEach((s, j) => { if (t >= s[0]) i = j; }); const [s0, fx, fy, z0, z1] = S[i], s1 = S[i + 1] ? S[i + 1][0] : 3.9, k = at(t, s0, s1, 'sineOut');
  const punch = 1 + .06 * (1 - at(t, s0, s0 + .18, 'expoOut')), z = (z0 + (z1 - z0) * k) * punch, dim = at(t, .4, .8);
  shot(ctx, X, fx, fy, z, 540, 1000, { frame: i === 0 || i === 4, dim, box: X2 => { if (i === 1) rowBox(X2, 1, 1); if (i === 2) rowBox(X2, 11, 1); if (i === 4) { X2.save(); X2.strokeStyle = 'rgba(147,249,255,.95)'; X2.lineWidth = 5; X2.shadowColor = 'rgba(147,249,255,.8)'; X2.shadowBlur = 16; X2.beginPath(); X2.roundRect(185, 0, 250, 1050, 18); X2.stroke(); X2.restore(); } } });
  if (i === 3) { const p = .5 + .5 * Math.sin(t * 18); glow(X, 540 + (263 - 240) * z, 1000 + (ROWS[0] - ROWS[0]) * z, 60, 60, '80,220,120', .5 * p); }
  // flash on each cut
  const f = 1 - at(t, s0, s0 + .1); if (i > 0 && f > .002) { X.save(); X.globalAlpha = .28 * f; X.fillStyle = '#FFFFFF'; X.fillRect(0, 0, 1080, 1920); X.restore(); }
  // top band for type
  const g = X.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, 'rgba(0,5,26,.98)'); g.addColorStop(.7, 'rgba(0,5,26,.85)'); g.addColorStop(1, 'rgba(0,5,26,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 620);
  say(ctx, 'هذيل مو مجرد أرقام\u200F…\u200F', 540, 300, .12, t, { size: 76, weight: 900, st: .14, hl: ['أرقام'] });
  say(ctx, 'هذيل عملائي', 540, 430, ctx.wordTime('l1', 6).s - .1, t, { size: 92, weight: 900, st: .14, hl: ['عملائي'] });
  // bottom band so captions read
  const g2 = X.createLinearGradient(0, 1300, 0, 1920); g2.addColorStop(0, 'rgba(0,5,26,0)'); g2.addColorStop(.35, 'rgba(0,5,26,.85)'); g2.addColorStop(1, 'rgba(0,5,26,.95)'); X.fillStyle = g2; X.fillRect(0, 1300, 1080, 620);
  captions(ctx, t);
  ctx.text(X, 'CASHBACK · PAID', 540, 1340, { family: 'Michroma', size: 22, color: CY, dir: 'ltr', letterSpacing: 8, alpha: at(t, .5, .8) });
} });
