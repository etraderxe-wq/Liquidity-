// Triptych acts: A = DISCIPLINE / PATIENCE / LIQUIDITY, B = RISK MANAGEMENT / EXECUTION / CONSISTENCY
import { PANELS, word } from './panels.js';
import { PW, PH, SLOT_Y, INK, SIL, clamp } from './k.js';
export const OPEN = [[0.6, 2.1, 3.6], [8.4, 9.9, 11.4]], CLOSE = [[7.3, 7.5, 7.7], [15.2, 15.4, 15.6]];
MOTION.scene({ id: 'main', draw(t, lt, ctx) { const { X, at } = ctx;
  X.fillStyle = '#000'; X.fillRect(0, 0, 1080, 1920);
  const act = t < 8.2 ? 0 : 1;
  for (let j = 0; j < 3; j++) { const o = OPEN[act][j], c = CLOSE[act][j], P = PANELS[act * 3 + j], plt = t - o;
    const k = at(t, o, o + .9, 'expoOut') * (1 - at(t, c, c + .5, 'expoIn')); if (k <= 0) continue;
    const y0 = SLOT_Y[j], hh = PH * k;
    X.save(); X.translate(0, y0); X.beginPath(); X.rect(0, PH / 2 - hh / 2, PW, hh); X.clip();
    const push = 1.06 - .06 * clamp(plt / 7);                       // slow settle (push-out → rest)
    X.save(); X.translate(PW / 2, PH / 2); X.scale(push, push); X.translate(-PW / 2, -PH / 2);
    P.bg(ctx, X, plt, t);
    const wy = PH / 2, wt0 = o + .55, wo = { size: P.size || 40 };
    if (P.behind) { word(ctx, X, P.word, 540, wy, wt0, t, wo); P.fg(ctx, X, plt, t); } else { P.fg(ctx, X, plt, t); word(ctx, X, P.word, 540, wy, wt0, t, wo); }
    X.restore();
    // subtle bottom shade + Arabic principle
    const g = X.createLinearGradient(0, PH - 90, 0, PH); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.75)'); X.fillStyle = g; X.fillRect(0, PH - 90, PW, 90);
    const ka = at(t, o + 1.3, o + 2.0, 'sineOut');
    if (ka > 0) ctx.text(X, P.ar, 540, PH - 30, { family: 'Tajawal', weight: 500, size: 26, color: SIL, alpha: ka * .92, shadow: { blur: 14, color: 'rgba(0,0,0,.95)' } });
    X.restore();
    // light seams at the panel edges while opening / closing
    const seam = Math.max(1 - at(t, o + .1, o + .9), at(t, c, c + .45)) * (k > .02 ? 1 : 0);
    if (seam > 0) { X.save(); X.fillStyle = `rgba(190,240,255,${.7 * seam})`; X.shadowColor = '#93F9FF'; X.shadowBlur = 18; X.fillRect(0, y0 + PH / 2 - hh / 2 - 1, PW, 2); X.fillRect(0, y0 + PH / 2 + hh / 2 - 1, PW, 2); X.restore(); }
  }
  // final collapse → one horizontal line of light that hands over to the end card
  const L = at(t, 15.9, 16.2) * (1 - at(t, 16.4, 16.9)); if (L > 0) { X.save(); X.fillStyle = `rgba(200,245,255,${L})`; X.shadowColor = '#93F9FF'; X.shadowBlur = 30; X.fillRect(540 - 540 * L, 959, 1080 * L, 2); X.restore(); }
} });
