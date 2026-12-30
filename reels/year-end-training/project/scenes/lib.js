// EMULLAX look (brand/BRAND.md): navy top → blue bottom, cyan corner glow. Palette only — no red/green.
export const CY = '#93F9FF', LB = '#57A1EF', BL = '#3977D5', INK = '#FCFCFC', MUT = '#A9B6D3', FD = 'Tajawal', FE = 'Michroma';
export function bg(ctx, t) { const { X } = ctx, W = 1080, H = 1920;
  const a = 172 * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), h = (Math.abs(W * dx) + Math.abs(H * dy)) / 2;
  let g = X.createLinearGradient(540 - dx * h, 960 - dy * h, 540 + dx * h, 960 + dy * h);
  [[0, '#00051A'], [.34, '#00051A'], [.54, '#08163D'], [.77, '#1F4590'], [1, '#3D7EE1']].forEach(([p, c]) => g.addColorStop(p, c)); X.fillStyle = g; X.fillRect(0, 0, W, H);
  X.save(); X.translate(40 * Math.sin(t * .21), H + 40 + 24 * Math.cos(t * .17)); X.scale(W * .8, H * .32); g = X.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, '#93F9FF'); g.addColorStop(.38, 'rgba(87,161,239,.85)'); g.addColorStop(.75, 'rgba(61,126,225,.18)'); g.addColorStop(1, 'rgba(61,126,225,0)'); X.fillStyle = g; X.fillRect(-1, -1, 2, 2); X.restore();
  X.save(); X.globalCompositeOperation = 'lighter'; for (let i = 0; i < 24; i++) { const a1 = ctx.hash01(i, 3), b = ctx.hash01(i, 7), c = ctx.hash01(i, 11);
    X.fillStyle = `rgba(147,249,255,${.05 + .09 * c})`; X.beginPath(); X.arc((a1 * W + t * (8 + 14 * b)) % W, (b * 1500 - t * (10 + 18 * c) + 3000) % 1500, 1.5 + 2.2 * c, 0, 7); X.fill(); } X.restore(); }
export function box(X, x, y, w, h, a, o = {}) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.beginPath(); X.roundRect(x, y, w, h, o.r ?? 28); X.fillStyle = o.fill || 'rgba(0,5,26,.82)'; X.fill();
  if (o.stroke !== null) { X.lineWidth = o.lw || 2; X.strokeStyle = o.stroke || 'rgba(87,161,239,.38)'; X.stroke(); } X.restore(); }
export function ar(ctx, s, x, y, size, o = {}) { if ((o.alpha ?? 1) <= 0) return; ctx.text(ctx.X, s, x, y, { family: FD, weight: 700, size, color: INK, align: 'center', dir: 'rtl', ...o }); }
export function en(ctx, s, x, y, size, o = {}) { if ((o.alpha ?? 1) <= 0) return; ctx.text(ctx.X, s, x, y, { family: FE, weight: 400, size, color: INK, align: 'center', dir: 'ltr', ...o }); }
export function tag(ctx, s, x, y, a, o = {}) { if (a <= 0) return; const { X } = ctx, fs = o.size || 32; X.save(); X.font = `700 ${fs}px ${FD}`; const w = X.measureText(s).width + 44; X.restore();
  const x0 = o.align === 'left' ? x : o.align === 'right' ? x - w : x - w / 2; box(X, x0, y - fs * .85, w, fs * 1.7, a, { r: 14, stroke: o.col || LB, fill: o.fill || 'rgba(0,5,26,.92)' }); ar(ctx, s, x0 + w / 2, y + fs * .33, fs, { alpha: a, color: o.ink || INK }); return w; }
// deterministic OHLC from a target path (illustrative data, no real prices)
export function candles(ctx, n, seed, path, vol) { const out = []; let prev = path(0); for (let i = 0; i < n; i++) { const c = path(i + 1) + (ctx.hash01(i, seed) - .5) * vol * 2, o = prev;
    out.push([o, Math.max(o, c) + ctx.hash01(i, seed + 1) * vol, Math.min(o, c) - ctx.hash01(i, seed + 2) * vol, c]); prev = c; } return out; }
// rv(i) = reveal progress 0..1 of candle i; al(i) = alpha
export function drawCandles(X, cs, b, lo, hi, rv, al = () => 1, slots) { const st = b.w / (slots || cs.length), XI = i => b.x + st * (i + .5), Y = p => b.y + b.h - (p - lo) / (hi - lo) * b.h;
  cs.forEach(([o, h, l, c], i) => { const k = Math.min(1, Math.max(0, rv(i))); if (k <= 0) return; const up = c >= o, m = Y(o), x = XI(i); X.save(); X.globalAlpha *= al(i);
    X.strokeStyle = up ? CY : LB; X.lineWidth = Math.max(2, st * .09); X.beginPath(); X.moveTo(x, m + (Y(h) - m) * k); X.lineTo(x, m + (Y(l) - m) * k); X.stroke();
    const y2 = m + (Y(c) - m) * k; X.fillStyle = up ? CY : BL; X.fillRect(x - st * .32, Math.min(m, y2), st * .64, Math.max(3, Math.abs(y2 - m))); X.restore(); }); return { XI, Y, st }; }
export function grid(X, b, a = 1, n = 5) { X.save(); X.globalAlpha *= a; X.strokeStyle = 'rgba(147,170,220,.10)'; X.lineWidth = 1.5; for (let i = 0; i <= n; i++) { const y = b.y + b.h * i / n; X.beginPath(); X.moveTo(b.x, y); X.lineTo(b.x + b.w, y); X.stroke(); } X.restore(); }
export function hline(X, x0, x1, y, k, col, dash = [16, 12], w = 4) { if (k <= 0) return; X.save(); X.strokeStyle = col; X.lineWidth = w; X.setLineDash(dash); X.beginPath(); X.moveTo(x0, y); X.lineTo(x0 + (x1 - x0) * k, y); X.stroke(); X.restore(); }
export function check(X, x, y, r, k, o = {}) { if (k <= 0) return; X.save(); X.lineCap = X.lineJoin = 'round'; X.beginPath(); X.arc(x, y, r * (.7 + .3 * k), 0, 7); X.globalAlpha *= Math.min(1, k * 2); X.fillStyle = CY; X.fill();
  X.strokeStyle = '#00051A'; X.lineWidth = r * .24; X.beginPath(); X.moveTo(x - r * .42, y + r * .04); X.lineTo(x - r * .1, y + r * .36); if (k > .4) X.lineTo(x - r * .1 + r * .56 * (k - .4) / .6, y + r * .36 - r * .7 * (k - .4) / .6); X.stroke(); X.restore(); }
export function cross(X, x, y, r, k, o = {}) { if (k <= 0) return; X.save(); X.globalAlpha *= Math.min(1, k * 2); X.lineCap = 'round'; X.fillStyle = o.fill || 'rgba(0,5,26,.95)'; X.beginPath(); X.arc(x, y, r * (.7 + .3 * k), 0, 7); X.fill(); X.strokeStyle = INK; X.lineWidth = r * .12; X.stroke();
  X.lineWidth = r * .2; const q = r * .38, a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); X.beginPath(); X.moveTo(x - q, y - q); X.lineTo(x - q + 2 * q * a, y - q + 2 * q * a); if (b > 0) { X.moveTo(x + q, y - q); X.lineTo(x + q - 2 * q * b, y - q + 2 * q * b); } X.stroke(); X.restore(); }
export function pauseIcon(X, x, y, r, a) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.fillStyle = '#00051A'; X.strokeStyle = CY; X.lineWidth = r * .1; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.stroke(); X.fillStyle = CY; X.fillRect(x - r * .36, y - r * .4, r * .24, r * .8); X.fillRect(x + r * .12, y - r * .4, r * .24, r * .8); X.restore(); }
export function logo(ctx, x, y, w, a) { if (a <= 0) return; const im = ctx.images.logo, h = w * im.height / im.width; ctx.X.save(); ctx.X.globalAlpha *= a; ctx.X.drawImage(im, x - w / 2, y - h / 2, w, h); ctx.X.restore(); }
