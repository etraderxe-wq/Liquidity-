// EMULLAX MINDSET — shared cinematic toolkit (blue brand identity: black/charcoal + cold steel light + cyan/blue accents)
export const CY = '#93F9FF', ACC = '#57A1EF', ACC2 = '#3977D5', INK = '#F4F6FA', SIL = '#B8C1D1', MUT = '#7C8699', SIL_RGB = '200,214,235';
export const PW = 1080, PH = 450;                     // one cinematic panel (2.4:1)
export const SLOT_Y = [273, 735, 1197];                // three stacked panels, 12px black gutters

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// vertical gradient fill of the whole panel
export function grade(X, stops) { const g = X.createLinearGradient(0, 0, 0, PH); stops.forEach(([p, c]) => g.addColorStop(p, c)); X.fillStyle = g; X.fillRect(0, 0, PW, PH); }
export function glow(X, x, y, rx, ry, rgb, a) { if (a <= 0) return; X.save(); X.translate(x, y); X.scale(rx, ry); const g = X.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(.45, `rgba(${rgb},${a * .35})`); g.addColorStop(1, `rgba(${rgb},0)`); X.fillStyle = g; X.fillRect(-1, -1, 2, 2); X.restore(); }
// drifting volumetric fog (deterministic)
export function fog(ctx, X, t, rgb, a, seed = 1, n = 9, yb = [60, 420]) { for (let i = 0; i < n; i++) { const h = ctx.hash01(i, seed), h2 = ctx.hash01(i, seed + 7);
  const x = ((h * 1400 + t * (12 + 18 * h2)) % 1400) - 160, y = yb[0] + (yb[1] - yb[0]) * h2 + 14 * Math.sin(t * .3 + i);
  glow(X, x, y, 220 + 200 * h, 70 + 60 * h2, rgb, a * (.5 + .5 * ctx.hash01(i, seed + 3))); } }
// light cone from a point
export function beam(X, x, y, wTop, wBot, len, rgb, a, ang = 0) { if (a <= 0) return; X.save(); X.translate(x, y); X.rotate(ang);
  const g = X.createLinearGradient(0, 0, 0, len); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  X.fillStyle = g; X.globalCompositeOperation = 'screen'; X.beginPath(); X.moveTo(-wTop / 2, 0); X.lineTo(wTop / 2, 0); X.lineTo(wBot / 2, len); X.lineTo(-wBot / 2, len); X.closePath(); X.fill(); X.restore(); }
// particles: dust / embers / rain
export function dust(ctx, X, t, n, seed, o = {}) { const { vx = 6, vy = -8, size = 2, rgb = SIL_RGB, a = .5, box = [0, 0, PW, PH] } = o;
  X.save(); X.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const h = ctx.hash01(i, seed), h2 = ctx.hash01(i, seed + 1), h3 = ctx.hash01(i, seed + 2);
    const W = box[2] - box[0], H = box[3] - box[1]; const x = box[0] + (((h * W + t * vx * (.5 + h3)) % W) + W) % W, y = box[1] + (((h2 * H + t * vy * (.5 + h3)) % H) + H) % H;
    const tw = .5 + .5 * Math.sin(t * (1 + 3 * h3) + i); X.fillStyle = `rgba(${rgb},${a * tw * (.3 + .7 * h3)})`; X.beginPath(); X.arc(x, y, size * (.4 + h3), 0, 7); X.fill(); } X.restore(); }
export function rain(ctx, X, t, n, seed, a = .18, ang = .18, speed = 1400) { X.save(); X.strokeStyle = `rgba(190,210,235,${a})`; X.lineWidth = 1.2;
  for (let i = 0; i < n; i++) { const h = ctx.hash01(i, seed), h2 = ctx.hash01(i, seed + 5); const y = ((h2 * 600 + t * speed * (.7 + .3 * h)) % 600) - 80, x = h * 1250 - 100 + y * ang;
    X.beginPath(); X.moveTo(x, y); X.lineTo(x + 26 * ang, y + 26 + 20 * h); X.stroke(); } X.restore(); }
// candles: data = [[o,h,l,c],...] in price units; maps to box
export function candles(X, data, box, o = {}) { const [x0, y0, w, h] = box, lo = o.lo ?? Math.min(...data.map(d => d[2])), hi = o.hi ?? Math.max(...data.map(d => d[1]));
  const Y = v => y0 + h - (v - lo) / (hi - lo) * h, cw = w / data.length; X.save(); X.globalAlpha = o.a ?? 1;
  data.forEach((d, i) => { const k = o.prog == null ? 1 : clamp(o.prog * data.length - i); if (k <= 0) return; const [op, hh, ll, cl] = d, up = cl >= op, cx = x0 + cw * (i + .5);
    const c = up ? (o.up || 'rgba(147,249,255,.9)') : (o.dn || 'rgba(150,160,178,.75)'); X.strokeStyle = c; X.fillStyle = c; X.lineWidth = Math.max(1, cw * .1);
    const cc = op + (cl - op) * k; X.beginPath(); X.moveTo(cx, Y(Math.max(op, cc) + (hh - Math.max(op, cl)) * k)); X.lineTo(cx, Y(Math.min(op, cc) - (Math.min(op, cl) - ll) * k)); X.stroke();
    const yA = Y(Math.max(op, cc)), yB = Y(Math.min(op, cc)); if (up) X.fillRect(cx - cw * .32, yA, cw * .64, Math.max(1.5, yB - yA)); else { X.fillRect(cx - cw * .32, yA, cw * .64, Math.max(1.5, yB - yA)); } });
  X.restore(); return Y; }
export function series(ctx, n, seed, drift = 0, vol = 1, start = 100) { const out = []; let p = start; for (let i = 0; i < n; i++) { const r = (ctx.hash01(i, seed) - .5) * 2 * vol + drift; const o = p, c = p + r;
  out.push([o, Math.max(o, c) + ctx.hash01(i, seed + 1) * vol * .8, Math.min(o, c) - ctx.hash01(i, seed + 2) * vol * .8, c]); p = c; } return out; }

// silhouette — long-coat figure. pose: 'stand' | 'walk' | 'seat' (seen from behind, head+shoulders)
export function figure(X, cx, fy, H, o = {}) { const { pose = 'stand', t = 0, rim = null, rimA = .8, coat = 0, step = 0 } = o; X.save(); X.translate(cx, fy);
  const u = H, sw = Math.sin(t * 1.2) * .004 * u; X.fillStyle = o.fill || '#020305';
  if (rim) { X.shadowColor = `rgba(${rim},${rimA})`; X.shadowBlur = o.rimBlur ?? 26; }
  X.beginPath();
  if (pose === 'seat') { // head & shoulders from behind
    X.ellipse(0, -u * .78, u * .11, u * .135, 0, 0, 7); X.moveTo(-u * .06, -u * .66); X.lineTo(u * .06, -u * .66);
    X.moveTo(-u * .42, 0); X.bezierCurveTo(-u * .42, -u * .42, -u * .30, -u * .58, -u * .06, -u * .62); X.lineTo(u * .06, -u * .62);
    X.bezierCurveTo(u * .30, -u * .58, u * .42, -u * .42, u * .42, 0); X.closePath(); X.fill(); X.restore(); return; }
  const hr = u * .062, hy = -u + hr, sh = -u * .83, ww = u * .135;
  X.ellipse(sw, hy, hr * .9, hr, 0, 0, 7); X.fill(); X.beginPath();
  X.moveTo(-u * .035 + sw, hy + hr * .8); X.lineTo(u * .035 + sw, hy + hr * .8); X.lineTo(u * .04, sh); // neck
  X.bezierCurveTo(ww * .9, sh, ww * 1.05, sh + u * .02, ww * 1.06, sh + u * .07);            // right shoulder
  const hem = -u * .27, fl = coat * u * .05 * Math.sin(t * 6.5), fl2 = coat * u * .04 * Math.sin(t * 5.1 + 1);
  X.lineTo(ww * 1.02 + (pose === 'walk' ? u * .01 : 0), -u * .52); X.lineTo(ww * 1.15 + fl, hem + fl2);                    // coat right edge
  // legs
  const s = pose === 'walk' ? Math.sin(step) * u * .09 : 0;
  X.lineTo(u * .055 + s, hem); X.lineTo(u * .07 + s, 0); X.lineTo(u * .012 + s * .4, 0); X.lineTo(0, hem + u * .05);
  X.lineTo(-u * .012 - s * .4, 0); X.lineTo(-u * .07 - s, 0); X.lineTo(-u * .055 - s, hem);
  X.lineTo(-ww * 1.15 - fl * .7, hem + fl2 * .6); X.lineTo(-ww * 1.02, -u * .52); X.lineTo(-ww * 1.06, sh + u * .07);
  X.bezierCurveTo(-ww * 1.05, sh + u * .02, -ww * .9, sh, -u * .04, sh); X.closePath(); X.fill();
  X.restore(); }

// wide-tracked word, letters bloom in from the centre outward. returns nothing.
export function word(ctx, X, s, cx, cy, t0, t, o = {}) { const size = o.size || 40, ls = o.ls ?? size * .62, at = ctx.at;
  X.save(); X.font = `400 ${size}px Michroma`; X.textBaseline = 'middle'; const ch = [...s], ws = ch.map(c => X.measureText(c).width);
  const tot = ws.reduce((a, b) => a + b, 0) + ls * (ch.length - 1); let x = cx - tot / 2; const mid = (ch.length - 1) / 2;
  ch.forEach((c, i) => { const d = Math.abs(i - mid) * (o.stagger ?? .06), k = at(t, t0 + d, t0 + d + .9, 'expoOut') * (o.alpha ?? 1);
    if (k > 0 && c !== ' ') { X.globalAlpha = k; X.fillStyle = o.color || INK; X.shadowColor = o.glow || 'rgba(0,0,0,.85)'; X.shadowBlur = o.glow ? 24 : 16;
      X.fillText(c, x + (1 - k) * (i - mid) * -6, cy); } x += ws[i] + ls; }); X.restore(); }
