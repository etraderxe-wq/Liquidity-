// TOPSTEP 50K — shared look (EMULLAX blue identity): black → navy, cyan glow, Tajawal / Michroma / Inter, English digits.
export const CY = '#93F9FF', ACC = '#57A1EF', ACC2 = '#3977D5', INK = '#FCFCFC', MUT = '#9AA4B8', RED = '#FF4D5E', GRN = '#2EE6A6';
export const money = v => '$' + Math.round(v).toLocaleString('en-US');
export function bg(ctx, t, glow = 1, grid = .5) { const { X, W, H } = ctx;
  let g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#010204'); g.addColorStop(.55, '#03060D'); g.addColorStop(1, '#00051A'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  if (grid > 0) { X.save(); X.strokeStyle = `rgba(87,161,239,${.05 * grid})`; X.lineWidth = 1; for (let x = 0; x <= W; x += 90) { X.beginPath(); X.moveTo(x + (t * 6) % 90, 0); X.lineTo(x + (t * 6) % 90, H); X.stroke(); }
    for (let y = 0; y <= H; y += 90) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); } X.restore(); }
  if (glow > 0) { X.save(); X.translate(20 * Math.sin(t * .2), H); X.scale(W * .8, H * .3); g = X.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(147,249,255,${.38 * glow})`); g.addColorStop(.45, `rgba(57,119,213,${.2 * glow})`); g.addColorStop(1, 'rgba(57,119,213,0)'); X.fillStyle = g; X.fillRect(-1, -1, 2, 2); X.restore(); } }
export function txt(ctx, t, str, y, t0, o = {}) { const { X, at } = ctx, size = o.size || 64, out = o.t1 ? 1 - at(t, o.t1, o.t1 + .3) : 1; if (out <= 0 || t < t0) return;
  const L = ctx.text.layout(X, str, { family: o.family || 'Tajawal', weight: o.weight || 900, size, maxWidth: o.maxWidth || 940, lineHeight: 1.3 });
  ctx.text.drawLayout(X, L, o.x || 540, y, { align: o.align || 'center', color: o.color || INK, perWord: (i, w) => { const q = at(t, t0 + i * (o.st ?? .07), t0 + .5 + i * (o.st ?? .07), 'expoOut');
    const hi = o.hi && o.hi.test(w); return { clipUp: 1, dy: (1 - q) * size * .8, alpha: q > 0 ? out * (o.alpha ?? 1) : 0, color: hi ? (o.hiColor || CY) : (o.color || INK), shadow: hi ? { blur: 22, color: (o.hiColor || CY) + '88' } : { blur: 14, color: 'rgba(0,0,0,.7)' } }; } }); }
export function en(ctx, s, x, y, o = {}) { ctx.text(ctx.X, s, x, y, Object.assign({ family: 'Michroma', size: 30, color: INK, dir: 'ltr', letterSpacing: 3 }, o)); }
export function num(ctx, s, x, y, o = {}) { ctx.text(ctx.X, s, x, y, Object.assign({ family: 'Inter', weight: 800, size: 60, color: INK, dir: 'ltr' }, o)); }
export function panel(ctx, x, y, w, h, a = 1, o = {}) { const X = ctx.X; if (a <= 0) return; X.save(); X.globalAlpha = a;
  const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(10,16,30,.92)'); g.addColorStop(1, 'rgba(4,8,18,.92)'); X.fillStyle = g;
  X.strokeStyle = o.stroke || 'rgba(147,249,255,.18)'; X.lineWidth = o.lw || 2; if (o.glow) { X.shadowColor = o.glow; X.shadowBlur = 40; }
  X.beginPath(); X.roundRect(x, y, w, h, o.r ?? 26); X.fill(); X.shadowBlur = 0; X.stroke(); X.restore(); }
export function note(ctx, str, a, y, o = {}) { if (a <= 0) return; const L = ctx.text.layout(ctx.X, str, { family: 'Tajawal', weight: 700, size: o.size || 28, maxWidth: o.maxWidth || 900, lineHeight: 1.4 });
  ctx.text.drawLayout(ctx.X, L, 540, y, { align: 'center', color: o.color || '#A3ACBE', perWord: () => ({ alpha: a }) }); }
export function logo(ctx, x, y, w, a) { if (a <= 0) return; const im = ctx.images.logo, h = w * im.height / im.width; ctx.X.save(); ctx.X.globalAlpha = a; ctx.X.drawImage(im, x - w / 2, y - h / 2, w, h); ctx.X.restore(); }
export function bgCandles(ctx, t, a, y0 = 1080, h = 300, seed = 5) { const X = ctx.X; let r = seed * 77 + 1, p = 50; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const cs = []; for (let i = 0; i < 44; i++) { const o = p, c = o + (rnd() - .46) * 6; cs.push([o, Math.max(o, c) + rnd() * 3, Math.min(o, c) - rnd() * 3, c]); p = c; }
  const lo = Math.min(...cs.map(c => c[2])), hi = Math.max(...cs.map(c => c[1])), Y = v => y0 + h - (v - lo) / (hi - lo) * h, n = Math.min(44, Math.floor(t * 4) + 14);
  X.save(); X.globalAlpha = a; for (let i = 0; i < n; i++) { const [o, hh, l, c] = cs[i], x = 26 + i * 24, up = c >= o; X.strokeStyle = X.fillStyle = up ? CY : ACC2;
    X.lineWidth = 2; X.beginPath(); X.moveTo(x, Y(hh)); X.lineTo(x, Y(l)); X.stroke(); X.fillRect(x - 7, Math.min(Y(o), Y(c)), 14, Math.max(2, Math.abs(Y(o) - Y(c)))); } X.restore(); }
