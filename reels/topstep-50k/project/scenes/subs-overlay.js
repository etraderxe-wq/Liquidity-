// subtitles overlay: Tajawal, key words in cyan, words rise in one by one
import { SEG } from './subs.js';
MOTION.scene({ id: 'subs', overlay: true, draw(t, lt, ctx) { const { X, at } = ctx;
  const j = SEG.findIndex((x, k) => t >= x.s - .05 && t < (SEG[k + 1] ? Math.min(SEG[k + 1].s - .05, x.e + .3) : x.e + .3)); if (j < 0) return; const s = SEG[j];
  const end = SEG[j + 1] ? Math.min(SEG[j + 1].s - .05, s.e + .3) : s.e + .3, out = 1 - at(t, end - .15, end);
  const L = ctx.text.layout(X, s.ar, { family: 'Tajawal', weight: 900, size: 54, maxWidth: 820, lineHeight: 1.35 }), n = L.lines.length, y0 = 1420 - (n - 1) * 36;
  const N = s.ar.split(' ').length, dur = Math.max(.25, (s.e - s.s) * .6);
  ctx.text.drawLayout(X, L, 520, y0, { align: 'center', color: '#FCFCFC', perWord: (i, w) => { const t0 = s.s + dur * i / N, q = at(t, t0, t0 + .25, 'expoOut');
    const hi = s.hi.some(h => String(w).includes(h)); return { alpha: q * out, dy: (1 - q) * 26, color: hi ? '#93F9FF' : '#FCFCFC', shadow: hi ? { blur: 22, color: 'rgba(147,249,255,.6)' } : { blur: 16, color: 'rgba(0,0,0,.9)' } }; } });
} });
