// S5 13.9–17.8 — mechanism: TODAY → CASHBACK → TOMORROW MORNING → your account
import { bg, glow, say, word, card, tag, W, LS, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
MOTION.scene({ id: 's5', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .6 });
  const N = [['TODAY', 'تتداول اليوم', W(ctx, 'l6', 0)], ['CASHBACK', 'الكاش باك', W(ctx, 'l6', 4)], ['TOMORROW MORNING', 'باجر الصبح', W(ctx, 'l6', 6)]];
  const y0 = 470, gap = 250;
  N.forEach(([en, ar, ts], i) => { const a = at(t, ts - .08, ts + .35, 'backOut'); if (a <= .002) return; const y = y0 + i * gap, on = i === N.findLastIndex(n => t >= n[2] - .08);
    X.save(); X.globalAlpha = Math.min(1, a); X.translate(80 * (1 - Math.min(1, a)), 0); card(X, 150, y, 780, 170, 1, { stroke: on ? 'rgba(147,249,255,.95)' : 'rgba(147,249,255,.3)' }); if (on) glow(X, 540, y + 85, 420, 120, '147,249,255', .16);
    // icon
    X.save(); X.translate(850, y + 85); X.strokeStyle = CY; X.fillStyle = CY; X.lineWidth = 3;
    if (i === 0) { [[-22, 10, 30], [0, -12, 46], [22, 0, 36]].forEach(([dx, dy, h]) => { X.fillRect(dx - 7, dy - h / 2, 14, h); X.fillRect(dx - 1, dy - h / 2 - 10, 2, h + 20); }); }
    else if (i === 1) { X.beginPath(); X.arc(0, 0, 34, 0, 7); X.stroke(); X.font = '400 30px Michroma'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('$', 0, 2); }
    else { X.beginPath(); X.arc(0, 14, 32, Math.PI, 0); X.stroke(); X.beginPath(); X.moveTo(-50, 14); X.lineTo(50, 14); X.stroke(); for (let k = 0; k < 5; k++) { const ang = Math.PI + (k + .5) / 5 * Math.PI; X.beginPath(); X.moveTo(Math.cos(ang) * 42, 14 + Math.sin(ang) * 42); X.lineTo(Math.cos(ang) * 54, 14 + Math.sin(ang) * 54); X.stroke(); } }
    X.restore();
    ctx.text(X, en, 750, y + 75, { family: 'Michroma', size: en.length > 10 ? 26 : 34, color: on ? CY : INK, dir: 'ltr', align: 'right' });
    ctx.text(X, ar, 750, y + 128, { family: 'Tajawal', weight: 700, size: 34, color: MUT, dir: 'rtl', align: 'right' });
    X.restore();
    if (i < 2) { const ca = at(t, N[i + 1][2] - .35, N[i + 1][2]); if (ca > .002) { X.save(); X.globalAlpha = ca; X.strokeStyle = CY; X.lineWidth = 3; X.beginPath(); X.moveTo(540, y + 178); X.lineTo(540, y + 178 + 64 * ca); X.stroke();
        X.beginPath(); X.moveTo(528, y + 230); X.lineTo(540, y + 244); X.lineTo(552, y + 230); X.stroke(); X.restore(); } } });
  // credited to your account
  const cr = at(t, W(ctx, 'l6', 8) - .05, W(ctx, 'l6', 8) + .35, 'backOut'); if (cr > .002) { X.save(); X.globalAlpha = Math.min(1, cr); X.translate(540, 1270); X.scale(Math.min(1.05, .8 + .2 * cr), Math.min(1.05, .8 + .2 * cr));
    X.beginPath(); X.roundRect(-330, -56, 660, 112, 56); X.fillStyle = 'rgba(147,249,255,.14)'; X.fill(); X.strokeStyle = CY; X.lineWidth = 3; X.stroke();
    X.beginPath(); X.arc(-260, 0, 26, 0, 7); X.fillStyle = CY; X.fill(); X.strokeStyle = '#00051A'; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(-272, 1); X.lineTo(-263, 11); X.lineTo(-247, -9); X.stroke();
    X.font = '400 28px Michroma'; X.fillStyle = INK; X.textAlign = 'center'; X.textBaseline = 'middle'; X.direction = 'ltr'; X.fillText('YOUR ACCOUNT', 30, 2); X.restore();
    ctx.text(X, '* وفق آلية الدفع المعتمدة', 540, 1370, { family: 'IBM Plex Sans Arabic', weight: 400, size: 22, color: 'rgba(154,168,192,.8)', dir: 'rtl', alpha: Math.min(1, cr) }); }
  captions(ctx, t);
} });
