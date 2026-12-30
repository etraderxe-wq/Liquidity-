// A) rushing into 2027 gets paused. B) a year as 365 dots: how many were training days?
import { bg, ar, en, box, pauseIcon, CY, INK, LB, BL, MUT, FD } from './lib.js';
MOTION.scene({ id: 's3', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t); const w = i => ctx.wordTime('l2', i);
    const cut = w(9).s - .3, A = 1 - at(t, cut, cut + .25), Bk = at(t, cut + .1, cut + .4);
    if (A > 0) { X.save(); X.globalAlpha = A; const stop = w(7).s, sh = t > stop && t < stop + .3 ? 10 * Math.sin((t - stop) * 70) * (1 - (t - stop) / .3) : 0; X.translate(sh, 0);
      X.font = `900 320px ${FD}`; X.direction = 'ltr'; X.textAlign = 'center'; X.lineWidth = 4; X.strokeStyle = 'rgba(147,249,255,.55)'; X.strokeText('2027', 540, 770);
      const p = .8 * at(t, w(1).s, stop, 'cubicIn') + .04 * at(lt, 0, .5); X.save(); X.beginPath(); X.rect(150, 480, 780 * p, 330); X.clip(); const g = X.createLinearGradient(150, 0, 930, 0); g.addColorStop(0, BL); g.addColorStop(1, CY); X.fillStyle = g; X.fillText('2027', 540, 770); X.restore();
      box(X, 150, 880, 780, 34, 1, { r: 17 }); box(X, 150, 880, Math.max(34, 780 * p), 34, 1, { r: 17, fill: CY, stroke: null });
      const s = at(t, stop - .02, stop + .2, 'backOut'); if (s > 0) { X.save(); X.translate(540, 700); X.scale(s, s); pauseIcon(X, 0, 0, 130, 1); X.restore(); } X.restore(); }
    if (Bk > 0) { X.save(); X.globalAlpha = Bk; box(X, 60, 340, 960, 880, 1); ar(ctx, 'كم يوم تدرّبت هالسنة؟', 540, 432, 58, { weight: 900 });
      const cols = 24, pitch = 37, x0 = 540 - (cols - 1) * pitch / 2, y0 = 500; const t0 = cut + .15;
      for (let i = 0; i < 365; i++) { const c = i % cols, r = Math.floor(i / cols), k = at(t, t0 + (c + r) * .012, t0 + (c + r) * .012 + .2); if (k <= 0) continue; const x = x0 + c * pitch, y = y0 + r * pitch + 8;
        const on = ctx.hash01(i, 77) < .09, kk = on ? at(t, w(12).s + ctx.hash01(i, 5) * .7, w(12).s + .15 + ctx.hash01(i, 5) * .7, 'backOut') : 0;
        X.globalAlpha = Bk * k; X.fillStyle = kk > 0 ? CY : 'rgba(87,161,239,.28)'; X.beginPath(); X.arc(x, y, 9 + 5 * kk, 0, 7); X.fill(); }
      X.globalAlpha = Bk; const a = at(t, w(12).s, w(12).s + .3); X.fillStyle = CY; X.globalAlpha = Bk * a; X.beginPath(); X.arc(700, 1165, 13, 0, 7); X.fill(); X.globalAlpha = Bk; ar(ctx, 'يوم تدريب', 676, 1177, 36, { align: 'right', alpha: a, color: INK }); X.globalAlpha = Bk * .9; X.fillStyle = 'rgba(87,161,239,.45)'; X.beginPath(); X.arc(430, 1165, 11, 0, 7); X.fill(); X.globalAlpha = Bk; ar(ctx, 'باجي السنة', 408, 1177, 36, { align: 'right', color: MUT, alpha: a });
      X.restore(); }
  } });
