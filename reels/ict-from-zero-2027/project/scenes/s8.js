// S8 — clutter wiped clean → recap checklist synced to VO → closing line → EMULLAX / Trade With Discipline.
import { bg, say, word, card, glow, clutter, candles, tag, logo, sweep, W, LS, CY, LB, INK, MUT } from './k.js';
const R = [[0, 'أربع مفاهيم', 'CISD · FVG · LIQ · MS'], [2, 'سوق واحد', 'NQ'], [4, 'نموذج دخول واحد', 'CISD MODEL'], [7, 'صفقتين باليوم كحد أقصى', 'MAX 2'], [11, 'فرص عالية الجودة', 'A+ ONLY']];
MOTION.scene({ id: 's8', setup(ctx) { const r = ctx.rng(3); let p = 100; this.clean = []; for (let i = 0; i < 60; i++) { const o = p, c = p + r.gauss() * 1.4; this.clean.push([o, Math.max(o, c) + r() * 1, Math.min(o, c) - r() * 1, c]); p = c; } },
  draw(t, lt, ctx) { const { X, at } = ctx; const st = ctx.scene ? ctx.scene.start : 60.458;
  bg(ctx, t, { k: .8 });
  const l19 = LS(ctx, 'l19'), l20 = LS(ctx, 'l20'), T0 = t - lt;
  // 0 → 0.9s: cluttered chart, a cyan scan line wipes it to a clean chart, which then dims behind the recap
  const wipe = at(lt, .02, .5, 'cubicInOut'), bx = [130, 430, 820, 720], dimC = at(t, l19.s - .1, l19.s + .5);
  X.save(); X.globalAlpha = 1 - .85 * dimC;
  X.save(); X.beginPath(); X.rect(bx[0], bx[1], bx[2] * (1 - wipe), bx[3]); X.clip(); clutter(ctx, X, bx, 1, t); X.restore();
  X.save(); X.beginPath(); X.rect(bx[0] + bx[2] * (1 - wipe), bx[1], bx[2] * wipe + 1, bx[3]); X.clip(); candles(X, this.clean, bx, 60, { a: .9 }); X.restore();
  if (wipe > 0 && wipe < 1) { const sx = bx[0] + bx[2] * (1 - wipe); glow(X, sx, bx[1] + bx[3] / 2, 60, 420, '147,249,255', .5); X.fillStyle = CY; X.fillRect(sx - 2, bx[1] - 30, 4, bx[3] + 60); }
  X.restore();
  // recap checklist
  const out = at(t, l20.s - .2, l20.s + .3, 'expoInOut');
  if (out < 1) R.forEach(([wi, ar, en], i) => { const s0 = W(ctx, 'l19', wi) - .06, a = at(t, s0, s0 + .35, 'expoOut'); if (a <= .002) return; const y = 430 + i * 170;
    X.save(); X.globalAlpha = a * (1 - out); X.translate(60 * (1 - a), -80 * out);
    card(X, 110, y, 860, 140, 1, { stroke: 'rgba(147,249,255,.5)' });
    const ck = at(t, s0 + .15, s0 + .45, 'backOut'); X.save(); X.translate(880, y + 70); X.scale(Math.min(1.1, ck), Math.min(1.1, ck)); X.beginPath(); X.arc(0, 0, 34, 0, 7); X.fillStyle = 'rgba(147,249,255,.16)'; X.fill(); X.strokeStyle = CY; X.lineWidth = 3; X.stroke();
    X.beginPath(); X.moveTo(-14, 1); X.lineTo(-4, 12); X.lineTo(16, -11); X.lineWidth = 5; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.restore();
    ctx.text(X, ar, 815, y + 66, { family: 'Tajawal', weight: 800, size: 46, color: INK, dir: 'rtl', align: 'right' });
    ctx.text(X, en, 815, y + 110, { family: 'Michroma', size: 18, color: CY, dir: 'ltr', align: 'right', letterSpacing: 3 });
    ctx.text(X, '0' + (i + 1), 170, y + 86, { family: 'Michroma', size: 30, color: 'rgba(87,161,239,.55)', dir: 'ltr' });
    X.restore(); });
  // closing line, word by word on the VO
  if (out > .002) { const fin = at(t, l20.e + .25, l20.e + .7, 'expoInOut');
    X.save(); X.globalAlpha = 1 - fin; X.translate(0, -60 * fin);
    say(ctx, 'تذكّر…', 540, 560, W(ctx, 'l20', 0) - .05, t, { size: 64, weight: 700, color: LB });
    const lines = [[1, 'مو المهم جم مفهوم تعرفه،', 770, false], [6, 'المهم جم مفهوم تقدر تطبقه بانضباط.', 960, true]];
    lines.forEach(([w0, s, y, key]) => { const L = ctx.text.layout(X, s, { family: 'Tajawal', weight: 900, size: key ? 74 : 66, maxWidth: 900, lineHeight: 1.25 });
      const strike = !key ? at(t, W(ctx, 'l20', 6) - .1, W(ctx, 'l20', 6) + .3) : 0;
      ctx.text.drawLayout(X, L, 540, y, { align: 'center', color: INK, perWord: (i, wt) => { const ts = W(ctx, 'l20', w0 + i), k = at(t, ts - .08, ts + .25, 'expoOut'), hl = key && i >= 4;
        return { alpha: k * (key ? 1 : 1 - .55 * strike), dy: (1 - k) * 30, color: hl ? CY : undefined, shadow: hl ? { blur: 30, y: 0, color: 'rgba(147,249,255,.7)' } : { blur: 16, y: 0, color: 'rgba(0,0,0,.8)' } }; } });
      if (!key && strike > .002) { X.save(); X.globalAlpha = .8; X.strokeStyle = 'rgba(154,168,192,.9)'; X.lineWidth = 4; X.beginPath(); X.moveTo(540 + 330, y - 24); X.lineTo(540 + 330 - 660 * strike, y - 24); X.stroke(); X.restore(); } });
    X.restore();
    // brand sign-off
    if (fin > .002) { glow(X, 540, 860, 520, 360, '87,161,239', .35 * fin); logo(ctx, X, 540, 760, 560, fin);
      word(ctx, X, 'TRADE WITH DISCIPLINE', 540, 1040, l20.e + .8, t, { size: 30, ls: 12, color: CY, glow: 'rgba(147,249,255,.55)' });
      ctx.text(X, 'Educational content · not financial advice', 540, 1500, { family: 'Inter', weight: 400, size: 20, color: 'rgba(154,168,192,.7)', dir: 'ltr', alpha: at(t, l20.e + 1.2, l20.e + 1.6) }); } }
} });
