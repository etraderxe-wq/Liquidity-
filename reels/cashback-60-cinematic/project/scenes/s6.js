// S6 17.8–20.4 — three lines on the beat: same account · same strategy · 60% of my commission (not of your P/L)
import { bg, glow, say, bigNum, W, LS, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's6', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .7 });
  const l = [['نفس حسابك', W(ctx, 'l7', 0), 560], ['نفس استراتيجيتك', W(ctx, 'l7', 2), 740]];
  l.forEach(([s, ts, y]) => { const a = at(t, ts - .05, ts + .3); X.save(); X.globalAlpha = .55 + .45 * (t < ts + .9 ? 1 : 0.6);
    say(ctx, s, 540, y, ts - .05, t, { size: 92, weight: 900, st: .12, hl: ['حسابك', 'استراتيجيتك'] }); X.restore();
    if (a > .002) { X.save(); X.globalAlpha = a * .8; X.strokeStyle = CY; X.lineWidth = 3; X.beginPath(); X.moveTo(540 - 60 * a, y + 40); X.lineTo(540 + 60 * a, y + 40); X.stroke(); X.restore(); } });
  const t3 = LS(ctx, 'l7').e - .35, k = at(t, t3, t3 + .4, 'backOut');
  if (k > .002) { glow(X, 540, 960, 420, 220, '147,249,255', .3 * Math.min(1, k)); X.save(); X.translate(540, 1060); const s = Math.min(1.05, .6 + .4 * k); X.scale(s, s); bigNum(ctx, '60%', 0, 0, 185, Math.min(1, k), { blur: 60 }); X.restore();
    ctx.text(X, 'من عمولتي', 540, 1170, { family: 'Tajawal', weight: 900, size: 76, color: INK, dir: 'rtl', align: 'center', alpha: Math.min(1, k) });
    ctx.text(X, 'من عمولتي كشريك — مو من أرباحك ولا من خسايرك', 540, 1260, { family: 'IBM Plex Sans Arabic', weight: 500, size: 30, color: MUT, dir: 'rtl', alpha: at(t, t3 + .25, t3 + .6) }); }
} });
