// 4 — ICT ENTRY MODEL on NQ (data validated in ../check.py): HTF bias → SSL sweep → displacement → MSS/CISD → FVG → entry / SL / TP at BSL (EQH)
import { bg, en, num, CY, ACC, ACC2, INK, MUT, RED, GRN } from './k.js';
const C = [[21100,21115,21094,21098],[21098,21105,21085,21088],[21088,21115,21086,21110],[21110,21112,21090,21093],[21093,21096,21070,21074],[21074,21080,21055,21058],[21058,21061,21030,21036],[21036,21058,21034,21054],[21054,21060,21044,21047],[21047,21050,21032,21034],[21034,21036,21018,21024],[21024,21030,21019,21027],[21027,21068,21025,21065],[21065,21078,21046,21074],[21074,21076,21056,21060],[21060,21062,21039,21045],[21045,21070,21043,21066],[21066,21090,21062,21086],[21086,21112,21082,21108],[21108,21117,21100,21114]];
const L = 120, R = 965, TOP = 430, BOT = 1180, LO = 21005, HI = 21128, X0 = i => L + 18 + i * 30, Y = p => BOT - (p - LO) / (HI - LO) * (BOT - TOP), CT = i => .5 + .4 * i;
const STEPS = [[.3, 'HTF BIAS', 'الاتجاه الأكبر صاعد'], [4.6, 'LIQUIDITY SWEEP', 'سحب سيولة تحت القاع'], [5.4, 'DISPLACEMENT', 'اندفاع قوي'], [5.7, 'MSS / CISD', 'تغيّر الهيكل'],
  [6.0, 'FAIR VALUE GAP', 'منطقة الدخول'], [6.7, 'ENTRY', 'الدخول من الـ FVG'], [7.0, 'STOP LOSS', 'تحت قاع السحب'], [7.3, 'TAKE PROFIT', 'سيولة القمم المتساوية']];
MOTION.scene({ id: 's4', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t, .5, .3);
  // frame
  const fa = at(lt, 0, .4); X.save(); X.globalAlpha = fa; X.fillStyle = 'rgba(5,9,18,.9)'; X.strokeStyle = 'rgba(87,161,239,.3)'; X.lineWidth = 2;
  X.beginPath(); X.roundRect(70, 380, 940, 840, 22); X.fill(); X.stroke();
  for (let p = 21020; p <= 21120; p += 20) { X.strokeStyle = 'rgba(255,255,255,.05)'; X.beginPath(); X.moveTo(L, Y(p)); X.lineTo(R + 20, Y(p)); X.stroke();
  }
  en(ctx, 'NQ · 5m', 100, 418, { size: 18, color: MUT, align: 'left', letterSpacing: 2 }); X.restore();
  const seen = i => lt >= CT(i), ln = (p, i0, i1, col, dash, a, w = 2) => { if (a <= 0) return; X.save(); X.globalAlpha = a; X.strokeStyle = col; X.lineWidth = w; X.setLineDash(dash ? [10, 8] : []);
    X.beginPath(); X.moveTo(X0(i0), Y(p)); X.lineTo(X0(i1), Y(p)); X.stroke(); X.restore(); }, tag = (s, x, y, col, a, al = 'left') => ctx.text(X, s, x, y, { family: 'Inter', weight: 800, size: 21, color: col, align: al, alpha: a, dir: 'ltr', letterSpacing: 1 });
  // EQH (buy-side liquidity) and SSL reference levels
  if (seen(2)) { ln(21115, 0, 28.2, 'rgba(147,249,255,.55)', 1, at(lt, CT(2), CT(2) + .4)); tag('EQH · BSL', X0(3), Y(21115) - 12, CY, at(lt, CT(2), CT(2) + .4)); }
  if (seen(6)) { const k = at(lt, 4.6, 5.0); ln(21030, 6, 10.6, 'rgba(255,77,94,.7)', 1, at(lt, CT(7), CT(7) + .4)); tag('SSL', X0(6) - 6, Y(21030) + 26, RED, at(lt, CT(7), CT(7) + .4));
    if (k > 0) { X.save(); X.globalAlpha = k; X.strokeStyle = CY; X.lineWidth = 3; X.beginPath(); X.arc(X0(10), Y(21018), 22 + 6 * Math.sin(lt * 6), 0, 6.283); X.stroke(); X.restore(); tag('SWEPT', X0(10), Y(21018) + 52, CY, k, 'center'); } }
  // MSS level
  if (lt > 5.7) { const k = at(lt, 5.7, 6.1); ln(21060, 8, 12.6, ACC, 0, k, 3); tag('MSS', X0(9.4), Y(21060) - 12, ACC, k); }
  // FVG zone 21030–21046 from c11 to the right
  if (lt > 6.0) { const k = at(lt, 6.0, 6.4); X.save(); X.globalAlpha = k * .9; X.fillStyle = 'rgba(57,119,213,.22)'; X.strokeStyle = 'rgba(87,161,239,.8)'; X.lineWidth = 1.5;
    const w = (X0(19) + 12 - X0(11) + 12) * k; X.fillRect(X0(11) - 14, Y(21046), w, Y(21030) - Y(21046)); X.strokeRect(X0(11) - 14, Y(21046), w, Y(21030) - Y(21046)); X.restore(); tag('FVG', X0(13.6), Y(21036) + 6, '#BFD6FF', k); }
  // position tool: entry 21040, SL 21015, TP 21115 (1:3)
  if (lt > 6.7) { const ke = at(lt, 6.7, 7.0), ks = at(lt, 7.0, 7.3), kt = at(lt, 7.3, 7.6), xa = X0(15) - 12, xb = R + 20; X.save();
    X.globalAlpha = .2 * kt; X.fillStyle = GRN; X.fillRect(xa, Y(21115), xb - xa, Y(21040) - Y(21115));
    X.globalAlpha = .2 * ks; X.fillStyle = RED; X.fillRect(xa, Y(21040), xb - xa, Y(21015) - Y(21040)); X.restore();
    ln(21040, 15 - .4, 28.2, INK, 0, ke, 2); ln(21015, 15 - .4, 28.2, RED, 0, ks, 2); ln(21115, 15 - .4, 28.2, GRN, 0, kt, 3);
    tag('ENTRY 21,040', xb - 6, Y(21040) - 10, INK, ke, 'right'); tag('SL 21,015 · -25 pts', xb - 6, Y(21015) + 26, RED, ks, 'right'); tag('TP 21,115 · +75 pts', xb - 6, Y(21115) + 28, GRN, kt, 'right'); }
  // candles
  C.forEach(([o, h, l, c], i) => { if (!seen(i)) return; const k = at(lt, CT(i), CT(i) + .25, 'expoOut'), x = X0(i), up = c >= o, col = up ? CY : ACC2;
    const disp = i === 12 && lt > 5.4; X.save(); if (disp) { X.shadowColor = CY; X.shadowBlur = 30 + 10 * Math.sin(lt * 8); }
    X.strokeStyle = X.fillStyle = col; X.lineWidth = 2.5; const yo = Y(o), yc = yo + (Y(c) - yo) * k;
    X.beginPath(); X.moveTo(x, Y(o) + (Y(h) - Y(o)) * k); X.lineTo(x, Y(o) + (Y(l) - Y(o)) * k); X.stroke(); X.fillRect(x - 10, Math.min(yo, yc), 24, Math.max(2, Math.abs(yc - yo))); X.restore(); });
  if (lt > 8.2) { const k = at(lt, 8.2, 8.6, 'backOut'); X.save(); X.translate(X0(19), Y(21117) - 40); X.scale(k, k); X.fillStyle = GRN; X.beginPath(); X.roundRect(-70, -26, 140, 44, 22); X.fill();
    en(ctx, 'TARGET', 0, 4, { size: 18, color: '#00140C' }); X.restore(); }
  // step chip (current concept)
  let si = -1; STEPS.forEach((s, i) => { if (lt >= s[0]) si = i; }); if (si >= 0) { const s = STEPS[si], k = at(lt, s[0], s[0] + .3, 'expoOut');
    X.save(); X.globalAlpha = k; X.fillStyle = 'rgba(147,249,255,.12)'; X.strokeStyle = 'rgba(147,249,255,.5)'; X.lineWidth = 2; X.beginPath(); X.roundRect(70, 255, 940, 96, 48); X.fill(); X.stroke();
    X.fillStyle = CY; X.beginPath(); X.arc(124, 303, 30, 0, 6.283); X.fill(); num(ctx, String(si + 1), 124, 316, { size: 34, color: '#00051A' });
    en(ctx, s[1], 175, 314, { size: 28, color: INK, align: 'left', letterSpacing: 2 });
    ctx.text(X, s[2], 980, 316, { family: 'Tajawal', weight: 800, size: 32, color: '#C9D4EC', align: 'right' }); X.restore(); }
  // step progress dots
  STEPS.forEach((s, i) => { X.fillStyle = i <= si ? CY : 'rgba(255,255,255,.15)'; X.beginPath(); X.arc(540 - 7 * 26 / 2 + i * 26, 1250, 7, 0, 6.283); X.fill(); });
} });
