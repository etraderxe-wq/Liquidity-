// 2 — WHO IS HE: name reveal under a spotlight → M.D. → INVESTOR → housing file with SUBPRIME stamp → THE BIG SHORT.
import { bg, en, enIn, enRich, panel, kicker, CY, INK, SIL, MUT } from './k.js';
MOTION.scene({ id: 's2', draw(t, lt, ctx) { const { X, at } = ctx;
  const up = at(lt, 5.4, 6.4, 'expoInOut');                       // name moves up when the housing file arrives (t=13.0)
  bg(ctx, t, { glow: .4, spot: [540, 200, 900, .10 * (1 - up * .5)] });
  kicker(ctx, 'EMULLAX · MARKET STORIES', 200, at(lt, .3, 1) * (1 - up));
  // name
  const nameY = 640 - 330 * up, sz = 118 - 46 * up, z = 1 + .03 * at(lt, .4, 5.4);
  X.save(); X.translate(540, nameY); X.scale(z, z); X.translate(-540, -nameY);
  enIn(ctx, lt, 'MICHAEL', 540, nameY - sz * .62, .4, { size: sz, ls: 6, glow: 'rgba(190,215,255,.35)' });
  enIn(ctx, lt, 'BURRY', 540, nameY + sz * .62, .8, { size: sz, ls: 6, color: INK, glow: 'rgba(147,249,255,.45)' });
  X.restore();
  const rule = at(lt, 1.2, 2.2, 'expoOut') * (1 - up); X.fillStyle = `rgba(147,249,255,${.7 * rule})`; X.fillRect(540 - 260 * rule, nameY + 130, 520 * rule, 2);
  // facts
  const f = 1 - at(lt, 5.2, 5.6);
  enRich(ctx, lt, [['M.D.', SIL], ['  →  ', CY], ['INVESTOR', INK]], 900, 2.6, { size: 38, t1: 5.2 });
  enIn(ctx, lt, 'FOUNDED SCION CAPITAL · 2000', 540, 990, 3.8, { size: 24, color: SIL, ls: 5, t1: 5.2 });
  // housing file (mortgage document)
  const d = at(lt, 5.8, 6.6, 'expoOut'); if (d > 0) {
    const x = 150, y = 470 + (1 - d) * 60, w = 780, h = 560;
    X.save(); X.translate(540, y + h / 2); X.rotate(-.025 * d); X.translate(-540, -(y + h / 2));
    panel(ctx, x, y, w, h, d, { fill: 'rgba(214,222,236,.07)', stroke: 'rgba(184,193,209,.35)', r: 8 });
    en(ctx, 'MORTGAGE LOAN FILE', x + 40, y + 70, { size: 26, color: SIL, align: 'left', alpha: d, letterSpacing: 5 });
    en(ctx, 'U.S. HOUSING MARKET', x + 40, y + 120, { size: 20, color: MUT, align: 'left', alpha: d, letterSpacing: 4 });
    X.globalAlpha = d * .5; X.fillStyle = SIL;
    for (let i = 0; i < 9; i++) { const ww = 200 + ctx.hash01(i, 4) * 480, rk = at(lt, 6.0 + i * .12, 6.4 + i * .12); X.fillRect(x + 40, y + 180 + i * 38, ww * rk, 8); }
    X.globalAlpha = 1;
    // stamp at VO "خللاً خطيراً"
    const s = at(lt, 6.9, 7.15, 'backOut'); if (s > 0) {
      X.save(); X.translate(700, y + 400); X.rotate(-.18); X.scale(1.6 - .6 * s, 1.6 - .6 * s); X.globalAlpha = s;
      X.strokeStyle = CY; X.lineWidth = 5; X.shadowColor = CY; X.shadowBlur = 30; X.strokeRect(-170, -48, 340, 96);
      ctx.text(X, 'SUBPRIME', 0, 16, { family: 'Michroma', size: 44, color: CY, dir: 'ltr', letterSpacing: 4 }); X.restore(); }
    X.restore(); }
  enRich(ctx, lt, [['THE BIG ', INK], ['SHORT.', CY]], 1200, 10.6, { size: 54 });
} });
