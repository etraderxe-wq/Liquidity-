// Michael Burry reel — shared look: near-black documentary base, EMULLAX blue/cyan accents, silver type.
export const CY = '#93F9FF', ACC = '#57A1EF', ACC2 = '#3977D5', INK = '#FCFCFC', SIL = '#B8C1D1', MUT = '#7C8699';

export function bg(ctx, t, o = {}) { const { X, W, H } = ctx;
  let g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#000000'); g.addColorStop(.6, '#020409'); g.addColorStop(1, o.navy === false ? '#020409' : '#020818');
  X.fillStyle = g; X.fillRect(0, 0, W, H);
  const glow = o.glow ?? .5; if (glow > 0) { X.save(); X.translate(W * .1 + 30 * Math.sin(t * .15), H * 1.02); X.scale(W * .9, H * .32);
    g = X.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(87,161,239,${.22 * glow})`); g.addColorStop(.5, `rgba(57,119,213,${.08 * glow})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    X.fillStyle = g; X.fillRect(-1, -1, 2, 2); X.restore(); }
  if (o.spot) { const [sx, sy, r, a] = o.spot; X.save(); g = X.createRadialGradient(sx, sy, 0, sx, sy, r); g.addColorStop(0, `rgba(190,215,255,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore(); }
  // faint film dust lines
  X.save(); X.globalAlpha = .05; X.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { const x = (ctx.noise1(t * 2 + i * 9, 3) * .5 + .5) * W; X.fillRect(x, 0, 1, H); } X.restore();
}

// letter-tracked English reveal (Michroma)
export function en(ctx, s, x, y, o = {}) { ctx.text(ctx.X, s, x, y, Object.assign({ family: 'Michroma', size: 34, color: INK, dir: 'ltr', letterSpacing: 4 }, o)); }
export function enIn(ctx, t, s, x, y, t0, o = {}) {
  const { at } = ctx, k = at(t, t0, t0 + (o.d || .9), 'expoOut'), out = o.t1 ? 1 - at(t, o.t1, o.t1 + .4) : 1; if (k <= 0 || out <= 0) return;
  en(ctx, s, x, y, Object.assign({}, o, { alpha: k * out * (o.alpha ?? 1), letterSpacing: (o.ls ?? 4) + (1 - k) * 18,
    shadow: o.glow ? { blur: 30 * k, color: o.glow } : { blur: 18, color: 'rgba(0,0,0,.9)' } }));
}
// rich line: [['WORD ', color], ...] drawn centered, letter-tracked
export function enRich(ctx, t, parts, y, t0, o = {}) { const { X, at } = ctx, size = o.size || 52, ls = o.ls ?? 4, k = at(t, t0, t0 + .9, 'expoOut'), out = o.t1 ? 1 - at(t, o.t1, o.t1 + .4) : 1; if (k <= 0 || out <= 0) return;
  X.save(); X.font = `400 ${size}px Michroma`; const lsx = ls + (1 - k) * 14; const w = parts.map(([s]) => X.measureText(s).width + s.length * lsx); const tw = w.reduce((a, b) => a + b, 0);
  let x = 540 - tw / 2; parts.forEach(([s, c], i) => { en(ctx, s, x, y, { size, color: c || INK, align: 'left', letterSpacing: lsx, alpha: k * out, shadow: c && c !== INK ? { blur: 34, color: c + 'AA' } : { blur: 18, color: 'rgba(0,0,0,.9)' } }); x += w[i]; }); X.restore(); }

export function panel(ctx, x, y, w, h, a = 1, o = {}) { const X = ctx.X; if (a <= 0) return; X.save(); X.globalAlpha = a;
  X.fillStyle = o.fill || 'rgba(6,10,20,.88)'; X.strokeStyle = o.stroke || 'rgba(184,193,209,.22)'; X.lineWidth = 2;
  X.beginPath(); X.roundRect(x, y, w, h, o.r ?? 18); X.fill(); X.stroke(); X.restore(); }

export function logo(ctx, x, y, w, a) { if (a <= 0) return; const im = ctx.images.logo, h = w * im.height / im.width; ctx.X.save(); ctx.X.globalAlpha = a; ctx.X.drawImage(im, x - w / 2, y - h / 2, w, h); ctx.X.restore(); }

// polyline chart with progress k (0..1), glow
export function line(ctx, pts, k, o = {}) { const X = ctx.X; if (k <= 0) return null; const n = pts.length - 1, f = k * n, i = Math.floor(f), fr = f - i;
  X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.strokeStyle = o.color || CY; X.lineWidth = o.w || 5; X.shadowColor = o.glow || 'rgba(147,249,255,.7)'; X.shadowBlur = 24;
  X.beginPath(); X.moveTo(...pts[0]); for (let j = 1; j <= Math.min(i, n); j++) X.lineTo(...pts[j]);
  let tip = pts[Math.min(i, n)]; if (i < n) { tip = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * fr, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * fr]; X.lineTo(...tip); }
  X.stroke(); X.restore(); return tip; }

export function kicker(ctx, s, y, a) { if (a <= 0) return; en(ctx, s, 540, y, { size: 20, color: SIL, letterSpacing: 8, alpha: a }); }
