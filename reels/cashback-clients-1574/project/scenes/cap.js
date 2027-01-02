// Word-synced kinetic captions (RTL). Chunks of ≤4 words; each word rises on its spoken time; the active word is cyan; English terms glow cyan.
import { CY, INK } from './k.js';
const SHOW = ['l1', 'l2', 'l3', 'l6', 'l7'];   // other lines are typeset full-size in their scenes
let CH = null;
function build(ctx) { const chunks = [];
    for (const L of Object.values(ctx.vo).sort((a, b) => a.start - b.start)) { if (!SHOW.includes(L.id)) continue; let cur = [];
      L.words.forEach((w, i) => { cur.push(w); const brk = /[،,:.؟!…]$/.test(w.w) || cur.length >= 4 || i === L.words.length - 1; if (brk) { chunks.push(cur); cur = []; } }); }
  chunks.forEach((c, i) => { c.s = c[0].s - .08; c.e = (chunks[i + 1] && chunks[i + 1][0].s - c[c.length - 1].e < .6) ? chunks[i + 1][0].s - .08 : c[c.length - 1].e + .35; });
  return chunks; }
export function captions(ctx, t) { const { X, at } = ctx; CH = CH || build(ctx); const c = CH.find(c => t >= c.s && t < c.e); if (!c) return;
    const txt = c.map(w => { const s = w.w.replace(/[،,:.؟!…]+$/, ''); return /[A-Za-z0-9]/.test(s) ? '\u2066' + s + '\u2069' : s; }).join(' ');
    const L = ctx.text.layout(X, txt, { family: 'Tajawal', weight: 800, size: 58, maxWidth: 860, lineHeight: 1.3 });
    const y = 1478 - (L.lines.length - 1) * 38, fo = 1 - at(t, c.e - .12, c.e);
    // soft plate for legibility
    X.save(); X.globalAlpha = .55 * fo; const g = X.createLinearGradient(0, y - 110, 0, y + 90 + (L.lines.length - 1) * 75); g.addColorStop(0, 'rgba(0,5,26,0)'); g.addColorStop(.5, 'rgba(0,5,26,.9)'); g.addColorStop(1, 'rgba(0,5,26,0)');
    X.fillStyle = g; X.fillRect(0, y - 110, 1080, 200 + (L.lines.length - 1) * 75); X.restore();
    ctx.text.drawLayout(X, L, 540, y, { align: 'center', color: INK, perWord: (i, w) => { const wd = c[i], k = at(t, wd.s - .06, wd.s + .2, 'expoOut'), on = t >= wd.s && t < wd.e + .12, en = /[A-Za-z0-9%+]|عملائي|شاركتهم/.test(w);
      return { alpha: (k > 0 ? .35 + .65 * k : 0) * fo, dy: (1 - k) * 24, scale: on ? 1.06 : 1, color: (on || en) ? CY : undefined,
        shadow: { blur: (on || en) ? 26 : 14, y: 0, color: (on || en) ? 'rgba(147,249,255,.65)' : 'rgba(0,0,0,.9)' } }; } });
}
