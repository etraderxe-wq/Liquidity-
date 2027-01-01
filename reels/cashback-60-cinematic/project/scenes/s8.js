// S8 23.4–30 — CTA: a comment typed in a brand-styled Instagram-like comment box → reply notification → logo, tagline, risk note
import { bg, glow, say, word, card, logo, W, LS, CY, LB, INK, MUT } from './k.js';
MOTION.scene({ id: 's8', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .8 });
  const L9 = LS(ctx, 'l9'), outro = at(t, L9.e + .2, L9.e + .7, 'expoInOut');
  X.save(); X.globalAlpha = 1 - outro; X.translate(0, -80 * outro);
  say(ctx, 'اكتب «كاش باك» بالتعليقات', 540, 360, W(ctx, 'l9', 0) - .05, t, { size: 74, weight: 900, st: .15, hl: ['«كاش', 'باك»'] });
  // comment panel
  const pa = at(t, W(ctx, 'l9', 0) - .2, W(ctx, 'l9', 0) + .25, 'expoOut'); card(X, 110, 560, 860, 620, pa, { stroke: 'rgba(147,249,255,.4)' });
  if (pa > .002) { X.save(); X.globalAlpha *= pa; ctx.text(X, 'COMMENTS', 540, 620, { family: 'Michroma', size: 20, color: MUT, dir: 'ltr', letterSpacing: 8 }); X.fillStyle = 'rgba(147,249,255,.18)'; X.fillRect(150, 650, 780, 2);
    // posted comment
    const sent = W(ctx, 'l9', 3), pk = at(t, sent, sent + .35, 'backOut');
    if (pk > .002) { X.save(); X.globalAlpha *= Math.min(1, pk); X.translate(0, 30 * (1 - Math.min(1, pk))); X.beginPath(); X.arc(870, 740, 38, 0, 7); X.fillStyle = 'rgba(87,161,239,.35)'; X.fill();
      ctx.text(X, 'trader_kw', 810, 728, { family: 'Inter', weight: 700, size: 24, color: INK, dir: 'ltr', align: 'right' }); ctx.text(X, 'كاش باك', 810, 776, { family: 'Tajawal', weight: 700, size: 38, color: CY, dir: 'rtl', align: 'right' });
      const hk = at(t, sent + .5, sent + .8, 'backOut'); if (hk > .002) { X.save(); X.translate(190, 750); X.scale(hk, hk); X.fillStyle = CY; X.beginPath(); X.moveTo(0, 12); X.bezierCurveTo(-30, -8, -14, -30, 0, -14); X.bezierCurveTo(14, -30, 30, -8, 0, 12); X.fill(); X.restore(); } X.restore(); }
    // reply notification
    const nk = at(t, W(ctx, 'l9', 5) - .1, W(ctx, 'l9', 5) + .3, 'backOut'); if (nk > .002) { X.save(); X.globalAlpha *= Math.min(1, nk); X.translate(0, 20 * (1 - Math.min(1, nk))); X.beginPath(); X.roundRect(170, 850, 740, 110, 30); X.fillStyle = 'rgba(147,249,255,.1)'; X.fill(); X.strokeStyle = 'rgba(147,249,255,.5)'; X.lineWidth = 2; X.stroke();
      const im = ctx.images.mark, w = 56, h = w * im.height / im.width; X.drawImage(im, 840 - w / 2, 905 - h / 2, w, h);
      ctx.text(X, 'emullax', 790, 893, { family: 'Inter', weight: 700, size: 24, color: INK, dir: 'ltr', align: 'right' }); ctx.text(X, 'وصلتك التفاصيل بالخاص ✓', 790, 935, { family: 'Tajawal', weight: 700, size: 30, color: MUT, dir: 'rtl', align: 'right' }); X.restore(); }
    // input box with typing
    X.beginPath(); X.roundRect(150, 1060, 780, 88, 44); X.fillStyle = 'rgba(3,11,36,.95)'; X.fill(); X.strokeStyle = 'rgba(147,249,255,.45)'; X.lineWidth = 2; X.stroke();
    const full = 'كاش باك', ty0 = W(ctx, 'l9', 1) - .05, ty1 = W(ctx, 'l9', 2) + .15, n = Math.round(at(t, ty0, ty1, 'linear') * full.length), typed = t < sent ? full.slice(0, n) : '';
    if (typed) ctx.text(X, typed, 880, 1117, { family: 'Tajawal', weight: 700, size: 38, color: INK, dir: 'rtl', align: 'right' }); else ctx.text(X, 'أضف تعليق…', 880, 1117, { family: 'Tajawal', weight: 500, size: 34, color: 'rgba(154,168,192,.6)', dir: 'rtl', align: 'right' });
    if (t < sent && Math.floor(t * 3) % 2 === 0) { X.save(); X.font = '700 38px Tajawal'; const cw = typed ? X.measureText(typed).width + 10 : 0; X.restore(); X.fillStyle = CY; X.fillRect(880 - cw - 4, 1092, 3, 48); }
    const sb = t >= ty1 && t < sent + .3 ? 1 : .45; X.beginPath(); X.arc(205, 1104, 30, 0, 7); X.fillStyle = `rgba(147,249,255,${.9 * sb})`; X.fill(); X.fillStyle = '#00051A'; X.beginPath(); X.moveTo(193, 1090); X.lineTo(221, 1104); X.lineTo(193, 1118); X.lineTo(198, 1104); X.fill();
    X.restore(); }
  X.restore();
  // outro
  if (outro > .002) { glow(X, 540, 830, 520, 380, '87,161,239', .4 * outro); logo(ctx, X, 540, 760, 580, outro);
    word(ctx, X, 'TRADE WITH DISCIPLINE', 540, 1040, L9.e + .6, t, { size: 30, ls: 12, color: CY, glow: 'rgba(147,249,255,.55)' });
    const d = at(t, L9.e + 1.0, L9.e + 1.4);
    ctx.text(X, 'الكاش باك = 60% من عمولة الشريك (IB)، وليس من أرباحك أو خسائرك.', 540, 1320, { family: 'IBM Plex Sans Arabic', weight: 500, size: 26, color: 'rgba(252,252,252,.8)', dir: 'rtl', alpha: d });
    ctx.text(X, 'تنبيه: التداول ينطوي على مخاطر عالية وقد تخسر رأس مالك.', 540, 1370, { family: 'IBM Plex Sans Arabic', weight: 500, size: 26, color: 'rgba(154,168,192,.9)', dir: 'rtl', alpha: d }); }
} });
