// closing question, word-synced, with a comment field.
import { bg, box, ar, CY, INK, MUT, LB, FD } from './lib.js';
MOTION.scene({ id: 's8', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t); const W = ctx.timeline.vo[6].words;
    const L = ctx.text.layout(X, W.map(w => w.w).join(' '), { family: FD, weight: 900, size: 102, maxWidth: 900, lineHeight: 1.32 });
    ctx.text.drawLayout(X, L, 540, 640, { align: 'center', color: INK, perWord: i => { const k = at(t, W[i].s - .08, W[i].s + .22, 'expoOut'); return { alpha: k, dy: (1 - k) * 34, color: i === 3 || i === 4 || i >= 6 ? CY : INK }; } });
    const y = 1130, k = at(t, W[5].s, W[5].s + .4, 'expoOut'); box(X, 110, y, 830, 124, k, { r: 62, stroke: LB, lw: 3 }); X.save(); X.globalAlpha = k; X.drawImage(ctx.images.mark, 840, y + 28, 68, 68); X.restore(); const a = at(t, W[7].s, W[7].s + .3); ar(ctx, 'اكتب جوابك بالتعليقات', 805, y + 78, 46, { align: 'right', color: MUT, alpha: a }); if (Math.floor(t * 2.5) % 2 === 0) { X.fillStyle = CY; X.globalAlpha = a; X.fillRect(812, y + 36, 4, 54); }
  } });
