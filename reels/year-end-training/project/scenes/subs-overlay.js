// synced captions (max 2 lines, key words cyan) + small official logo on top during the body.
import { SUBS } from './subs.js'; import { box, logo, CY, INK, FD } from './lib.js';
MOTION.scene({ id: 'subs', overlay: true, draw(t, lt, ctx) { const { X, at } = ctx;
    logo(ctx, 540, 234, 290, at(t, 2.75, 3.1) * (1 - at(t, 42.95, 43.15)));
    const i = SUBS.findIndex((s, j) => t >= s.s - .1 && t < (SUBS[j + 1] ? Math.min(SUBS[j + 1].s - .1, s.e + .5) : s.e + .5)); if (i < 0) return; const s = SUBS[i]; if (s.line === 7) return;
    const n = SUBS[i + 1], end = Math.min(n.s - .1, s.e + .5), a = at(t, s.s - .1, s.s + .04) * (1 - at(t, end - .08, end)); if (a <= 0) return;
    const L = ctx.text.layout(X, s.words.map(w => w.w).join(' '), { family: FD, weight: 900, size: 66, maxWidth: 780, lineHeight: 1.36 }), m = L.lines.length, y0 = 1370 - (m - 1) * 45;
    box(X, 540 - L.width / 2 - 36, y0 - 76, L.width + 72, 112 + (m - 1) * 90, a, { r: 26, fill: 'rgba(0,5,26,.86)' });
    ctx.text.drawLayout(X, L, 540, y0, { align: 'center', perWord: k => { const w = s.words[k], q = at(t, w.s - .06, w.s + .08); return { alpha: (.4 + .6 * q) * a, color: w.hot && q > .3 ? CY : INK }; } });
  } });
