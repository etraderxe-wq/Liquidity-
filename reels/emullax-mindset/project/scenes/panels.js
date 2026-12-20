// Six cinematic panels. Each draw(ctx, X, lt, t) paints a 1080x450 shot in local coords; lt = time since the panel opened.
import { CY, ACC, INK, SIL, SIL_RGB, PW, PH, clamp, grade, glow, fog, beam, dust, rain, candles, series, figure, word } from './k.js';

// 1 · DISCIPLINE — lone figure, institutional hall, hard overhead light
function discipline(ctx, X, lt, t) {
  grade(X, [[0, '#07090d'], [.55, '#121823'], [1, '#05070a']]);
  // columns of the hall
  for (let i = 0; i < 8; i++) { const side = i < 4 ? -1 : 1, k = i % 4, x = 540 + side * (170 + k * 120), w = 46 - k * 6, a = .55 - k * .1;
    const g = X.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, `rgba(20,26,36,${a})`); g.addColorStop(.5, `rgba(48,58,76,${a})`); g.addColorStop(1, `rgba(10,13,18,${a})`);
    X.fillStyle = g; X.fillRect(x - w / 2, 0, w, 400); }
  // ghost market wall
  candles(X, series(ctx, 42, 11, .05, 1.4), [140, 70, 800, 170], { a: .08, up: 'rgba(200,214,235,1)', dn: 'rgba(120,130,150,1)' });
  beam(X, 540, -20, 60, 360, 470, SIL_RGB, .26 + .03 * Math.sin(t * 2.1));
  glow(X, 540, 400, 280, 40, SIL_RGB, .28);                                   // pool of light on the floor
  X.fillStyle = 'rgba(0,0,0,.55)'; X.fillRect(0, 402, PW, 48);                  // floor
  fog(ctx, X, t, '160,176,200', .10, 3, 7, [260, 420]);
  dust(ctx, X, t, 60, 4, { box: [400, 0, 680, 400], vy: 6, vx: 3, size: 1.6, a: .7 });
}
function disciplineFG(ctx, X, lt, t) { const p = 1 + .02 * clamp(lt / 6); X.save(); X.translate(540, 404); X.scale(p, p);
  figure(X, 0, 0, 290, { t, rim: SIL_RGB, rimA: .55 }); X.restore();
  X.save(); X.scale(1, -.25); X.globalAlpha = .25; figure(X, 540, -1616, 290, { t, fill: '#0b0e14' }); X.restore(); }

// 2 · PATIENCE — night, rain on glass, one screen, one candle forming
function patience(ctx, X, lt, t) {
  grade(X, [[0, '#03070c'], [1, '#08111b']]);
  // city lights through window, out of focus
  for (let i = 0; i < 26; i++) glow(X, ctx.hash01(i, 21) * PW, 60 + ctx.hash01(i, 22) * 200, 18 + 26 * ctx.hash01(i, 23), 18 + 26 * ctx.hash01(i, 23), i % 3 ? '87,161,239' : '200,214,235', .22 * (.5 + .5 * Math.sin(t * .7 + i)));
  rain(ctx, X, t, 90, 24, .14, .06, 900);
  // the screen
  const sx = 330, sy = 40, sw = 420, sh = 200; X.fillStyle = '#050a12'; X.fillRect(sx - 8, sy - 8, sw + 16, sh + 16);
  X.fillStyle = '#07111d'; X.fillRect(sx, sy, sw, sh); glow(X, 540, 185, 420, 200, '87,161,239', .22);
  const d = series(ctx, 30, 5, 0, .9); const last = d[d.length - 1], form = clamp((lt - 1.5) / 6);   // last candle builds slowly
  candles(X, d.slice(0, -1), [sx + 20, sy + 30, sw - 70, sh - 60], { lo: 95, hi: 105, a: .85 });
  candles(X, [[last[0], last[0] + 2.8 * form, last[0] - .3, last[0] + 2.4 * form]], [sx + sw - 50, sy + 30, 14, sh - 60], { lo: 95, hi: 105, up: CY });
  X.strokeStyle = 'rgba(147,249,255,.35)'; X.setLineDash([6, 8]); X.beginPath(); X.moveTo(sx + 20, sy + 70); X.lineTo(sx + sw - 20, sy + 70); X.stroke(); X.setLineDash([]);
  X.fillStyle = 'rgba(0,0,0,.6)'; X.fillRect(0, 330, PW, 120);  // desk
}
function patienceFG(ctx, X, lt, t) { figure(X, 540, 540, 300, { pose: 'seat', rim: '87,161,239', rimA: .7, rimBlur: 30 }); }

// 3 · LIQUIDITY — a wall of price; equal highs; the sweep
function liquidity(ctx, X, lt, t) {
  grade(X, [[0, '#02060c'], [.7, '#061322'], [1, '#02050a']]);
  const d = series(ctx, 46, 31, 0, 1.6); // shape the equal highs
  d.forEach((c, i) => { if (i % 9 === 4) { c[1] = 108; c[3] = Math.min(c[3], 106); } });
  const sweep = clamp((lt - 2.6) / .5), Yf = candles(X, d, [60, 40, 960, 270], { lo: 88, hi: 112, a: .5, up: 'rgba(87,161,239,.9)', dn: 'rgba(110,122,145,.8)' });
  const ly = Yf(108); X.save(); X.strokeStyle = `rgba(147,249,255,${.5 + .4 * Math.sin(t * 3)})`; X.lineWidth = 2; X.setLineDash([10, 10]); X.lineDashOffset = -t * 30;
  X.shadowColor = CY; X.shadowBlur = 14; X.beginPath(); X.moveTo(60, ly); X.lineTo(1020, ly); X.stroke(); X.restore();
  if (sweep > 0) { const x = 975, top = ly - 70 * sweep; X.save(); X.strokeStyle = CY; X.lineWidth = 3; X.shadowColor = CY; X.shadowBlur = 30; X.beginPath(); X.moveTo(x, Yf(104)); X.lineTo(x, top); X.stroke(); X.restore();
    const f = clamp(1 - (lt - 3.1) / 1.2); glow(X, x, ly, 260 * (1.2 - f * .2), 80, '147,249,255', .5 * f * (lt > 3.1 ? 1 : sweep)); }
  // water floor + reflections
  X.fillStyle = 'rgba(0,0,0,.7)'; X.fillRect(0, 352, PW, 98);
  for (let i = 0; i < 14; i++) { const y = 360 + i * 6.5, a = .14 * (1 - i / 14); X.fillStyle = `rgba(87,161,239,${a})`; X.fillRect(140 + 30 * Math.sin(t * 1.3 + i), y, 800 - 40 * Math.sin(t + i * .7), 1.5); }
  fog(ctx, X, t, '87,161,239', .06, 32, 6, [280, 360]);
}
function liquidityFG(ctx, X, lt, t) { figure(X, 540, 356, 200, { t, rim: '147,249,255', rimA: .5 });
  X.save(); X.globalAlpha = .22; X.translate(0, 712); X.scale(1, -1); figure(X, 540, 356, 200, { fill: '#06101c' }); X.restore(); }

// 4 · RISK MANAGEMENT — the storm, and the line he will not cross
function risk(ctx, X, lt, t) {
  const L = [0.9, 2.7, 3.0, 5.6].reduce((m, s) => Math.max(m, Math.exp(-Math.max(0, lt - s) * 9) * (lt >= s ? 1 : 0)), 0);   // lightning
  grade(X, [[0, `rgb(${10 + 60 * L},${12 + 66 * L},${16 + 76 * L})`], [1, '#040506']]);
  fog(ctx, X, t * 1.6, '40,46,58', .55, 41, 10, [20, 200]);
  if (L > .2) { X.save(); X.strokeStyle = `rgba(230,240,255,${L})`; X.lineWidth = 2.2; X.shadowColor = '#cfe3ff'; X.shadowBlur = 24; X.beginPath(); let x = 820, y = 0; X.moveTo(x, y);
    for (let i = 0; i < 9; i++) { x += (ctx.hash01(i, 43) - .55) * 60; y += 26; X.lineTo(x, y); } X.stroke(); X.restore(); }
  // collapsing market behind
  candles(X, series(ctx, 34, 44, -.55, 1.5), [80, 90, 920, 230], { a: .32, up: 'rgba(150,170,200,1)', dn: 'rgba(110,118,134,1)' });
  rain(ctx, X, t, 170, 45, .22 + .2 * L, .24, 1700);
  X.fillStyle = 'rgba(0,0,0,.7)'; X.fillRect(0, 360, PW, 90);
  // the protective line (stop)
  const k = clamp((lt - 1.4) / 1.1); if (k > 0) { X.save(); X.strokeStyle = CY; X.lineWidth = 3; X.shadowColor = CY; X.shadowBlur = 26; X.globalAlpha = .9;
    X.beginPath(); X.moveTo(540 - 470 * k, 338); X.lineTo(540 + 470 * k, 338); X.stroke(); X.restore(); glow(X, 540, 338, 520 * k, 26, '147,249,255', .25 * k); }
}
function riskFG(ctx, X, lt, t) { figure(X, 540, 362, 280, { t, coat: 1, rim: '150,180,220', rimA: .45 }); }

// 5 · EXECUTION — the burst; he walks out of it
function execution(ctx, X, lt, t) {
  grade(X, [[0, '#020409'], [1, '#03060c']]);
  const b = clamp((lt - .3) / .6), pulse = 1 + .06 * Math.sin(t * 2.4);
  glow(X, 560, 250, 520 * pulse, 260, '57,119,213', .55 * b); glow(X, 560, 250, 230, 140, '147,249,255', .7 * b); glow(X, 560, 250, 90, 70, '235,250,255', .9 * b);
  // anamorphic streak
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createLinearGradient(0, 0, PW, 0); g.addColorStop(0, 'rgba(147,249,255,0)'); g.addColorStop(.5, `rgba(190,250,255,${.8 * b})`); g.addColorStop(1, 'rgba(147,249,255,0)');
  X.fillStyle = g; X.fillRect(0, 247, PW, 5); X.restore();
  // breakout line behind
  const pts = [[60, 330], [180, 322], [300, 334], [420, 318], [520, 326], [600, 300], [700, 210], [800, 150], [900, 90], [1030, 30]], k = clamp((lt - .8) / 1.4);
  X.save(); X.strokeStyle = 'rgba(147,249,255,.85)'; X.lineWidth = 3; X.shadowColor = CY; X.shadowBlur = 20; X.beginPath(); const n = pts.length - 1, f = k * n, i0 = Math.floor(f);
  X.moveTo(...pts[0]); for (let j = 1; j <= Math.min(i0, n); j++) X.lineTo(...pts[j]); if (i0 < n) X.lineTo(pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * (f - i0), pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * (f - i0)); X.stroke(); X.restore();
  dust(ctx, X, t, 110, 51, { vx: 30, vy: -60, size: 2.4, rgb: '170,235,255', a: .8 });
  X.fillStyle = 'rgba(0,0,0,.55)'; X.fillRect(0, 380, PW, 70); glow(X, 560, 382, 420, 22, '147,249,255', .35 * b);
}
function executionFG(ctx, X, lt, t) { const s = 1 + .07 * clamp(lt / 6); X.save(); X.translate(540, 410); X.scale(s, s);
  figure(X, 0, 0, 320, { pose: 'walk', step: lt * 2.2, t, coat: .6, rim: '147,249,255', rimA: .9, rimBlur: 40 }); X.restore(); }

// 6 · CONSISTENCY — dawn; steps of equal height
function consistency(ctx, X, lt, t) {
  grade(X, [[0, '#02050b'], [.55, '#0b1a33'], [.72, '#3b6aa8'], [.78, '#0d1a2e'], [1, '#03060c']]);
  glow(X, 620, 330, 600, 90, '147,249,255', .35 + .05 * Math.sin(t)); dust(ctx, X, t, 40, 61, { box: [0, 0, PW, 200], vx: 1, vy: 0, size: 1.2, rgb: '220,235,255', a: .6 });
  // the staircase: identical steps rising left → right
  X.fillStyle = '#020407'; X.beginPath(); X.moveTo(0, PH); const N = 11, sw = 90, sh = 24, b0 = 430; let x = 40, y = b0;
  X.lineTo(0, b0); for (let i = 0; i < N; i++) { X.lineTo(x, y); y -= sh; X.lineTo(x, y); x += sw; } X.lineTo(PW, y); X.lineTo(PW, PH); X.closePath(); X.fill();
  // rim light on step edges, appearing one by one
  for (let i = 0; i < N; i++) { const a = clamp((lt - .5 - i * .18) / .4); if (a <= 0) continue; const ex = 40 + i * sw, ey = b0 - (i + 1) * sh;
    X.fillStyle = `rgba(147,249,255,${.55 * a})`; X.shadowColor = CY; X.shadowBlur = 12; X.fillRect(ex, ey - 1, sw, 2); X.shadowBlur = 0; }
}
function consistencyFG(ctx, X, lt, t) { const N = 11, sw = 90, sh = 24, prog = 3.6 + clamp(lt / 7) * 2.4, i = Math.floor(prog), f = prog - i;
  const x = 40 + (i + f) * sw + 30, y = 430 - (i + 1) * sh - (f > .7 ? (f - .7) / .3 * sh : 0);
  figure(X, x, y, 230, { pose: 'walk', step: prog * Math.PI, t, rim: '147,249,255', rimA: .6 }); }

export const PANELS = [
  { word: 'DISCIPLINE', ar: 'الانضباط هو الفرق بين المحترف والمقامر.', bg: discipline, fg: disciplineFG },
  { word: 'PATIENCE', ar: 'انتظر الفرصة… لا تطاردها.', bg: patience, fg: patienceFG },
  { word: 'LIQUIDITY', ar: 'السوق لا يتحرك عشوائياً. افهم أين السيولة.', bg: liquidity, fg: liquidityFG },
  { word: 'RISK MANAGEMENT', ar: 'احمِ رأس مالك قبل أن تطارد الربح.', bg: risk, fg: riskFG, size: 34 },
  { word: 'EXECUTION', ar: 'اكتملت الشروط؟ نفّذ بلا تردد.', bg: execution, fg: executionFG },
  { word: 'CONSISTENCY', ar: 'النجاح ليس صفقة… بل نتائج تتكرر.', bg: consistency, fg: consistencyFG },
];
export { word };
