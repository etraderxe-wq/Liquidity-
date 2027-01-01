// LIQUIDITY VIP — shared toolkit (EMULLAX blue identity: navy #00051A → blue, cyan #93F9FF highlights)
export const CY = '#93F9FF', LB = '#57A1EF', BL = '#3977D5', INK = '#FCFCFC', MUT = '#9AA8C0';
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export function glow(X, x, y, rx, ry, rgb, a) { if (a <= 0) return; X.save(); X.translate(x, y); X.scale(rx, ry); const g = X.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.45, `rgba(${rgb},${a * .35})`); g.addColorStop(1, `rgba(${rgb},0)`); X.fillStyle = g; X.fillRect(-1, -1, 2, 2); X.restore(); }
// brand background: navy top → blue bottom + cyan aura bottom-left, slow drift, dust, faint grid
export function bg(ctx, t, o = {}) { const { X } = ctx, k = o.k ?? 1;
  const g = X.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#00051A'); g.addColorStop(.42, '#00051A'); g.addColorStop(.66, '#06143A'); g.addColorStop(.86, '#123072'); g.addColorStop(1, '#2A5DB8');
  X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
  glow(X, 40 + 80 * Math.sin(t * .17), 1960, 980, 640, '147,249,255', .30 * k);
  glow(X, 1000 + 60 * Math.cos(t * .13), 120, 760, 520, '57,161,239', .10 * k);
  // perspective floor grid
  X.save(); X.globalAlpha = .10 * k; X.strokeStyle = '#57A1EF'; X.lineWidth = 1.2; const hz = 1240;
  for (let i = -12; i <= 12; i++) { X.beginPath(); X.moveTo(540 + i * 30, hz); X.lineTo(540 + i * 260, 1920); X.stroke(); }
  for (let j = 0; j < 9; j++) { const f = ((j + (t * .35) % 1) / 9), y = hz + (1920 - hz) * f * f; X.globalAlpha = .10 * k * f; X.beginPath(); X.moveTo(0, y); X.lineTo(1080, y); X.stroke(); }
  X.restore();
  dust(ctx, X, t, 70, 11, { a: .55 * k }); }
export function dust(ctx, X, t, n, seed, o = {}) { const { vx = 5, vy = -14, size = 2.2, rgb = '170,230,255', a = .5 } = o;
  X.save(); X.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const h = ctx.hash01(i, seed), h2 = ctx.hash01(i, seed + 1), h3 = ctx.hash01(i, seed + 2);
    const x = (((h * 1080 + t * vx * (.5 + h3)) % 1080) + 1080) % 1080, y = (((h2 * 1920 + t * vy * (.5 + h3)) % 1920) + 1920) % 1920;
    const tw = .5 + .5 * Math.sin(t * (1 + 3 * h3) + i); X.fillStyle = `rgba(${rgb},${a * tw * (.25 + .75 * h3)})`; X.beginPath(); X.arc(x, y, size * (.4 + h3), 0, 7); X.fill(); } X.restore(); }
// diagonal light sweep across a band
export function sweep(X, x, y0, h, a) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'screen'; const g = X.createLinearGradient(x - 160, 0, x + 160, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, `rgba(210,250,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(0, y0, 1080, h); X.restore(); }
// god rays from a point
export function rays(ctx, X, cx, cy, t, a, n = 14, len = 1100) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'screen'; X.translate(cx, cy); X.rotate(t * .05);
  for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2, w = .05 + .06 * ctx.hash01(i, 4); X.rotate(Math.PI * 2 / n);
    const g = X.createLinearGradient(0, 0, len, 0); g.addColorStop(0, `rgba(147,249,255,${a * (.4 + .6 * ctx.hash01(i, 9))})`); g.addColorStop(1, 'rgba(147,249,255,0)');
    X.fillStyle = g; X.beginPath(); X.moveTo(0, 0); X.lineTo(len, -len * w); X.lineTo(len, len * w); X.closePath(); X.fill(); } X.restore(); }
// Arabic line, words rise in one by one (RTL order). hl = words drawn in cyan with glow
export function say(ctx, s, x, y, t0, t, o = {}) { const { X, at } = ctx; const st = o.st ?? .09, out = o.out ?? 1e9, fo = 1 - at(t, out, out + .35);
  const L = ctx.text.layout(X, s, { family: o.family || 'Tajawal', weight: o.weight || 700, size: o.size || 62, maxWidth: o.maxWidth || 900, lineHeight: o.lh || 1.4 });
  ctx.text.drawLayout(X, L, x, y, { align: o.align || 'center', color: o.color || INK, perWord: (i, w) => { const k = at(t, t0 + i * st, t0 + i * st + .6, 'expoOut'); const hl = o.hl && o.hl.some(h => w.includes(h));
    return { alpha: k * fo, dy: (1 - k) * 36, clipUp: o.clip ? 1 : undefined, color: hl ? CY : undefined, shadow: { blur: hl ? 34 : 20, y: 0, color: hl ? 'rgba(147,249,255,.7)' : 'rgba(0,0,0,.85)' } }; } });
  return L; }
// wide-tracked latin word, letters bloom from centre
export function word(ctx, X, s, cx, cy, t0, t, o = {}) { const size = o.size || 40, ls = o.ls ?? size * .5, at = ctx.at;
  X.save(); X.font = `400 ${size}px Michroma`; X.textBaseline = 'middle'; X.direction = 'ltr'; const ch = [...s], ws = ch.map(c => X.measureText(c).width);
  const tot = ws.reduce((a, b) => a + b, 0) + ls * (ch.length - 1); let x = cx - tot / 2; const mid = (ch.length - 1) / 2;
  ch.forEach((c, i) => { const d = Math.abs(i - mid) * (o.stagger ?? .04), k = at(t, t0 + d, t0 + d + .8, 'expoOut') * (o.alpha ?? 1);
    if (k > 0 && c !== ' ') { X.globalAlpha = k; X.fillStyle = o.color || INK; X.shadowColor = o.glow || 'rgba(0,0,0,.85)'; X.shadowBlur = o.glow ? 28 : 16;
      X.fillText(c, x + (1 - k) * (i - mid) * -8, cy); } x += ws[i] + ls; }); X.restore(); }
// glass card
export function card(X, x, y, w, h, a, o = {}) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.beginPath(); X.roundRect(x, y, w, h, o.r ?? 34);
  X.fillStyle = o.fill || 'rgba(0,5,26,.78)'; X.fill(); X.lineWidth = 2; X.strokeStyle = o.stroke || 'rgba(147,249,255,.32)'; X.stroke(); X.restore(); }
// huge glowing number (LTR)
export function bigNum(ctx, s, x, y, size, a, o = {}) { if (a <= 0) return; const { X } = ctx; X.save(); X.globalAlpha = a; X.font = `900 ${size}px Tajawal`; X.textAlign = 'center'; X.textBaseline = 'alphabetic'; X.direction = 'ltr';
  const g = X.createLinearGradient(0, y - size * .8, 0, y); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.45, CY); g.addColorStop(1, LB);
  X.shadowColor = 'rgba(147,249,255,.75)'; X.shadowBlur = o.blur ?? 80; X.fillStyle = g; X.fillText(s, x, y); X.shadowBlur = 0; X.fillText(s, x, y);
  if (o.stroke) { X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.5)'; X.strokeText(s, x, y); } X.restore(); }
export function logo(ctx, X, cx, cy, w, a) { if (a <= 0) return; const im = ctx.images.logo, h = w * im.height / im.width; X.save(); X.globalAlpha = a; X.drawImage(im, cx - w / 2, cy - h / 2, w, h); X.restore(); return h; }

// ── chart kit ──────────────────────────────────────────────
export const UP = '#93F9FF', DN = '#3977D5';
export const W = (ctx, l, i) => ctx.wordTime(l, i).s;             // word start (s)
export const LS = (ctx, l) => ctx.lineSpan(l);
// candles in a box. data [[o,h,l,c]], prog 0..n (candles revealed, fractional grows the last)
export function candles(X, data, box, prog, o = {}) { const [x0, y0, w, h] = box, lo = o.lo ?? Math.min(...data.map(d => d[2])), hi = o.hi ?? Math.max(...data.map(d => d[1]));
  const Y = v => y0 + h - (v - lo) / (hi - lo) * h, cw = w / data.length, Xc = i => x0 + cw * (i + .5);
  X.save(); X.globalAlpha *= (o.a ?? 1);
  data.forEach((d, i) => { const k = clamp(prog - i); if (k <= 0) return; const [op, hh, ll, cl] = d, up = cl >= op, cx = Xc(i), c = (o.col && o.col(i, up)) || (up ? UP : DN);
    const cc = op + (cl - op) * k, top = Math.max(op, cc), bot = Math.min(op, cc);
    X.strokeStyle = c; X.fillStyle = c; X.lineWidth = Math.max(1.5, cw * .09);
    X.beginPath(); X.moveTo(cx, Y(top + (hh - Math.max(op, cl)) * k)); X.lineTo(cx, Y(bot - (Math.min(op, cl) - ll) * k)); X.stroke();
    const bw = cw * (o.bw ?? .62); if (up) { X.fillRect(cx - bw / 2, Y(top), bw, Math.max(2, Y(bot) - Y(top))); } else { X.fillRect(cx - bw / 2, Y(top), bw, Math.max(2, Y(bot) - Y(top))); } });
  X.restore(); return { Y, Xc, cw }; }
export function dline(X, x0, x1, y, col, a = 1, dash = [10, 8], lw = 2) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.strokeStyle = col; X.lineWidth = lw; X.setLineDash(dash); X.beginPath(); X.moveTo(x0, y); X.lineTo(x1, y); X.stroke(); X.restore(); }
export function tag(ctx, X, s, x, y, a, o = {}) { if (a <= 0) return; X.save(); X.globalAlpha *= a; X.font = `400 ${o.size || 20}px Michroma`; const w = X.measureText(s).width + 28, h = (o.size || 20) + 20;
  X.beginPath(); X.roundRect(x - (o.align === 'left' ? 0 : o.align === 'right' ? w : w / 2), y - h / 2, w, h, 8); X.fillStyle = o.fill || 'rgba(147,249,255,.14)'; X.fill(); X.strokeStyle = o.col || CY; X.lineWidth = 1.5; X.stroke();
  X.fillStyle = o.col || CY; X.textAlign = 'center'; X.textBaseline = 'middle'; X.direction = 'ltr'; X.fillText(s, x + (o.align === 'left' ? w / 2 : o.align === 'right' ? -w / 2 : 0), y + 1); X.restore(); }
// grid backdrop for chart panels
export function grid(X, box, a = .08) { const [x0, y0, w, h] = box; X.save(); X.strokeStyle = `rgba(87,161,239,${a})`; X.lineWidth = 1;
  for (let i = 0; i <= 8; i++) { X.beginPath(); X.moveTo(x0 + w * i / 8, y0); X.lineTo(x0 + w * i / 8, y0 + h); X.stroke(); }
  for (let j = 0; j <= 6; j++) { X.beginPath(); X.moveTo(x0, y0 + h * j / 6); X.lineTo(x0 + w, y0 + h * j / 6); X.stroke(); } X.restore(); }
// section header: eyebrow "0N / 05" + Arabic heading, top of frame
export function header(ctx, X, n, title, t0, lt, o = {}) { const at = ctx.at, out = o.out ?? 1e9;
  word(ctx, X, n, 540, 250, t0, lt, { size: 24, ls: 10, color: CY, glow: 'rgba(147,249,255,.5)', alpha: 1 - at(lt, out, out + .3) });
  say(ctx, title, 540, 350, t0 + .1, lt, { size: o.size || 76, weight: 900, st: .1, hl: o.hl, out }); }
// "Picasso" chart: candles buried under indicators, trendlines, fibs, labels. k 0..1 builds the mess up.
export function clutter(ctx, X, box, k, t) { const [x0, y0, w, h] = box, r = ctx.seeded(77), at = ctx.at; if (k <= 0) return;
  const cols = ['#93F9FF', '#57A1EF', '#3977D5', '#FF5A6A', '#FCFCFC', '#B48CFF', '#FFD36E', '#5AFFA0'];
  const n = 60; let p = 100; const d = []; const rr = ctx.seeded(5); for (let i = 0; i < n; i++) { const o = p, c = p + rr.gauss() * 1.4; d.push([o, Math.max(o, c) + rr() * 1, Math.min(o, c) - rr() * 1, c]); p = c; }
  candles(X, d, box, n, { a: .9 });
  const items = 46; for (let i = 0; i < items; i++) { const a = at(k, i / items * .9, i / items * .9 + .08); if (a <= 0) continue; const c = cols[i % cols.length], kind = i % 6;
    X.save(); X.globalAlpha = a * .85; X.strokeStyle = c; X.fillStyle = c; X.lineWidth = 2 + r() * 2;
    if (kind === 0) { X.beginPath(); for (let j = 0; j <= 40; j++) { const xx = x0 + w * j / 40, yy = y0 + h * (.5 + .3 * Math.sin(j * .3 + i) * r.range(.4, 1)); j ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); }
    else if (kind === 1) { X.beginPath(); X.moveTo(x0 + r() * w, y0 + r() * h); X.lineTo(x0 + r() * w, y0 + r() * h); X.stroke(); }
    else if (kind === 2) { const yy = y0 + r() * h; X.setLineDash([6, 6]); X.beginPath(); X.moveTo(x0, yy); X.lineTo(x0 + w, yy); X.stroke(); X.font = '400 13px Michroma'; X.fillText(['0.618', '0.5', 'OTE', '0.786', 'EQ', 'PDH'][i % 6], x0 + 8, yy - 6); }
    else if (kind === 3) { X.globalAlpha *= .22; X.fillRect(x0 + r() * w * .8, y0 + r() * h * .8, 60 + r() * 200, 30 + r() * 90); }
    else if (kind === 4) { X.font = `400 ${14 + r() * 10 | 0}px Michroma`; X.fillText(['OB', 'BB', 'FVG', 'SIBI', 'BISI', 'MSS', 'BOS', 'CHoCH', 'SMT', 'RSI', 'MACD', 'VWAP', 'EMA 200', 'PO3', 'IPDA', 'NWOG'][i % 16], x0 + r() * (w - 80), y0 + r() * h); }
    else { X.beginPath(); X.arc(x0 + r() * w, y0 + r() * h, 10 + r() * 50, 0, 7); X.stroke(); }
    X.restore(); } }
