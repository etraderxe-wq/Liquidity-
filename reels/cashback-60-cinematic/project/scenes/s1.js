// S1 0–3.9 — HOOK, no logo. Split screen: trader = RISK (volatile, red pressure) | partner = COMMISSION (calm ticking income). Hard freeze on the question.
import { bg, glow, candles, grid, word, say, W, LS, CY, LB, INK, MUT } from './k.js';
const RED = '255,90,106';
MOTION.scene({ id: 's1', setup(ctx) { const r = ctx.rng(2); let p = 100; this.vol = []; for (let i = 0; i < 40; i++) { const o = p, c = p + r.gauss() * 3.2; this.vol.push([o, Math.max(o, c) + r() * 2.5, Math.min(o, c) - r() * 2.5, c]); p = c; } },
  draw(t, lt, ctx) { const { X, at } = ctx;
  const FZ = LS(ctx, 'l2').e - .05, tf = Math.min(t, FZ), frozen = t > FZ;          // hard stop on "العمولة؟"
  bg(ctx, tf, { k: .5 });
  // camera: starts tight on the trader half, pulls out to reveal the split when "وأنا" starts
  const sp = at(tf, W(ctx, 'l2', 0) - .25, W(ctx, 'l2', 0) + .35, 'expoInOut'), z = 1.55 - .55 * sp, cx = 810 - 270 * sp;
  X.save(); X.translate(540, 960); X.scale(z, z); X.translate(-cx, -960 + 40 * Math.sin(tf * 2) * (1 - sp));
  // RIGHT half — trader / RISK
  X.save(); X.beginPath(); X.rect(540, 0, 540, 1920); X.clip();
  glow(X, 810, 900, 520, 700, RED, .16 + .06 * Math.sin(tf * 9));
  const shake = frozen ? 0 : Math.sin(tf * 47) * 3 * (1 - sp * .6); X.save(); X.translate(shake, 0); grid(X, [570, 560, 480, 700], .06);
  candles(X, this.vol, [570, 580, 480, 660], Math.min(40, 8 + tf * 14), { col: (i, up) => up ? 'rgba(252,252,252,.75)' : `rgba(${RED},.95)` }); X.restore();
  word(ctx, X, 'RISK', 810, 1270, .05, t, { size: 92, ls: 20, color: `rgb(${RED})`, glow: `rgba(${RED},.7)`, stagger: .02 });
  ctx.text(X, 'TRADER', 810, 1350, { family: 'Michroma', size: 22, color: MUT, dir: 'ltr', letterSpacing: 10 });
  X.restore();
  // LEFT half — partner / COMMISSION
  X.save(); X.beginPath(); X.rect(0, 0, 540, 1920); X.clip();
  glow(X, 270, 900, 480, 640, '147,249,255', .16);
  const ticks = Math.floor(at(tf, W(ctx, 'l2', 0), FZ, 'linear') * 9);
  for (let i = 0; i < 9; i++) { const a = i < ticks ? 1 : 0; if (!a) continue; const y = 1120 - i * 58; X.save(); X.globalAlpha = .35 + .65 * (i === ticks - 1 ? 1 : .5);
    X.font = '400 30px Michroma'; X.textAlign = 'center'; X.direction = 'ltr'; X.fillStyle = CY; X.fillText('+$', 120 + ctx.hash01(i, 3) * 300, y - 40); X.restore(); }
  // calm line always up
  const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30; P.push([40 + u * 460, 1240 - u * 620 - Math.sin(u * 7) * 12]); }
  ctx.drawPath(X, P, at(tf, W(ctx, 'l2', 0) - .2, FZ, 'sineInOut'), { width: 5, color: CY, glow: 16, glowColor: 'rgba(147,249,255,.6)', tip: true });
  word(ctx, X, 'COMMISSION', 270, 1270, W(ctx, 'l2', 1) - .1, t, { size: 38, ls: 6, color: CY, glow: 'rgba(147,249,255,.6)', stagger: .02 });
  ctx.text(X, 'PARTNER', 270, 1350, { family: 'Michroma', size: 22, color: MUT, dir: 'ltr', letterSpacing: 10, alpha: sp });
  X.restore();
  // divider
  X.save(); X.globalAlpha = sp; const g = X.createLinearGradient(0, 300, 0, 1600); g.addColorStop(0, 'rgba(147,249,255,0)'); g.addColorStop(.5, 'rgba(147,249,255,.9)'); g.addColorStop(1, 'rgba(147,249,255,0)'); X.fillStyle = g; X.fillRect(538, 300, 4, 1300); X.restore();
  X.restore();
  // VO type
  say(ctx, 'إنت تتحمّل المخاطرة\u200F…\u200F', 540, 330, W(ctx, 'l1', 0) - .05, t, { size: 74, weight: 900, st: .22, hl: ['المخاطرة'] });
  say(ctx, 'وأنا آخذ العمولة\u200F؟\u200F', 540, 450, W(ctx, 'l2', 0) - .05, t, { size: 74, weight: 900, st: .22, hl: ['العمولة'] });
  if (frozen) { const k = at(t, FZ, FZ + .12); X.save(); X.globalAlpha = .35 * (1 - k); X.fillStyle = '#FCFCFC'; X.fillRect(0, 0, 1080, 1920); X.restore();
    X.save(); X.globalAlpha = .5; X.fillStyle = 'rgba(0,5,26,.5)'; X.fillRect(0, 0, 1080, 1920); X.restore();
    say(ctx, 'وأنا آخذ العمولة\u200F؟\u200F', 540, 450, -1, t, { size: 74, weight: 900, hl: ['العمولة'] }); say(ctx, 'إنت تتحمّل المخاطرة\u200F…\u200F', 540, 330, -1, t, { size: 74, weight: 900, hl: ['المخاطرة'] }); }
} });
