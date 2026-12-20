// 3 — THE BIG BET: housing prices climb (feels safe) → scan the numbers → 2005 CDS card → the market breaks.
import { bg, en, enIn, enRich, panel, line, CY, INK, SIL, MUT } from './k.js';
// approx. S&P CoreLogic Case-Shiller U.S. National Home Price Index, 2000 = 100 (yearly, rounded)
const YRS = [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009], V = [100, 107, 116, 127, 143, 163, 184, 178, 158, 145];
MOTION.scene({ id: 's3', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { glow: .45 });
  // headlines (swap)
  enRich(ctx, lt, [['THE MARKET FELT ', INK], ['SAFE.', SIL]], 260, .5, { size: 40, t1: 4.4 });
  enRich(ctx, lt, [['HE READ THE ', INK], ['NUMBERS', CY]], 230, 4.8, { size: 40, t1: 11.9 });
  enRich(ctx, lt, [['DIFFERENTLY.', INK]], 295, 5.0, { size: 40, t1: 11.9 });
  enRich(ctx, lt, [['HE SAW WHAT', INK]], 230, 12.4, { size: 42 });
  enRich(ctx, lt, [['OTHERS ', INK], ['IGNORED.', CY]], 295, 12.6, { size: 42 });
  // chart panel
  const cx = 90, cy = 380, cw = 900, ch = 560, pa = at(lt, .1, .8);
  panel(ctx, cx, cy, cw, ch, pa);
  en(ctx, 'U.S. HOME PRICES · 2000 = 100 · APPROX.', cx + 30, cy + 46, { size: 16, color: MUT, align: 'left', alpha: pa, letterSpacing: 3 });
  const lo = 90, hi = 195, PX = i => cx + 60 + i * (cw - 120) / 9, PY = v => cy + ch - 70 - (v - lo) / (hi - lo) * (ch - 150);
  X.save(); X.globalAlpha = pa; X.strokeStyle = 'rgba(184,193,209,.10)'; X.lineWidth = 1; for (let v = 100; v <= 180; v += 40) { X.beginPath(); X.moveTo(cx + 40, PY(v)); X.lineTo(cx + cw - 40, PY(v)); X.stroke(); } X.restore();
  YRS.forEach((y, i) => { if (i % 3 === 0) en(ctx, String(y), PX(i), cy + ch - 26, { size: 16, color: MUT, alpha: pa, letterSpacing: 2 }); });
  const pts = V.map((v, i) => [PX(i), PY(v)]);
  // rise 2000–2006 drawn 0.4–4.2s, fall 2006–2009 drawn 12.0–13.4s
  const k1 = at(lt, .4, 4.2, 'sineInOut'), k2 = at(lt, 12.0, 13.4, 'cubicIn');
  const tip1 = line(ctx, pts.slice(0, 7), k1, { color: SIL, glow: 'rgba(220,230,255,.5)' });
  if (k2 > 0) line(ctx, pts.slice(6), k2, { color: CY, w: 6 });
  if (tip1 && k2 <= 0) { X.save(); X.fillStyle = INK; X.shadowColor = INK; X.shadowBlur = 20; X.beginPath(); X.arc(tip1[0], tip1[1], 7, 0, 7); X.fill(); X.restore(); }
  const pk = at(lt, 4.2, 4.8); if (pk > 0) en(ctx, 'PEAK · 2006', PX(6), PY(184) - 30, { size: 18, color: SIL, alpha: pk * (1 - at(lt, 12, 12.4)) });
  // scanning the numbers (4.8–7.6)
  const sc = at(lt, 4.8, 5.1) * (1 - at(lt, 7.4, 7.7)); if (sc > 0) { const sx = cx + 40 + ((lt - 4.8) / 2.8) * (cw - 80);
    X.save(); X.globalAlpha = sc; const g = X.createLinearGradient(sx - 120, 0, sx, 0); g.addColorStop(0, 'rgba(147,249,255,0)'); g.addColorStop(1, 'rgba(147,249,255,.25)'); X.fillStyle = g; X.fillRect(sx - 120, cy + 70, 120, ch - 120);
    X.fillStyle = CY; X.fillRect(sx, cy + 70, 2, ch - 120); X.restore();
    V.slice(0, 7).forEach((v, i) => { if (PX(i) < sx) en(ctx, String(v), PX(i), PY(v) - 24, { size: 15, color: CY, alpha: sc }); }); }
  // 2005 card (7.7–11.6)
  const c = at(lt, 7.7, 8.3, 'expoOut') * (1 - at(lt, 11.4, 11.9)); if (c > 0) {
    X.save(); X.translate(0, (1 - c) * 40); panel(ctx, 110, 990, 860, 250, c, { stroke: 'rgba(147,249,255,.45)' });
    en(ctx, '2005', 160, 1060, { size: 26, color: CY, align: 'left', alpha: c, letterSpacing: 4 });
    en(ctx, 'CREDIT DEFAULT SWAPS', 160, 1120, { size: 34, color: INK, align: 'left', alpha: c, letterSpacing: 3 });
    en(ctx, 'A BET AGAINST SUBPRIME MORTGAGE BONDS', 160, 1180, { size: 19, color: SIL, align: 'left', alpha: c, letterSpacing: 2 }); X.restore(); }
  // investor pressure (11.3–13.0)
  const ip = at(lt, 11.3, 11.6) * (1 - at(lt, 12.8, 13.2)); if (ip > 0) { for (let i = 0; i < 5; i++) { const a = ip * at(lt, 11.3 + i * .12, 11.5 + i * .12) * .8;
      en(ctx, 'REDEEM?', 200 + (i % 3) * 330 + 40 * Math.sin(i), 1040 + Math.floor(i / 3) * 110, { size: 24, color: SIL, alpha: a, letterSpacing: 4 }); }
    en(ctx, 'INVESTOR PRESSURE', 540, 1260, { size: 22, color: INK, alpha: ip, letterSpacing: 6 }); }
  const cr = at(lt, 13.4, 14.0); if (cr > 0) en(ctx, '2007 — 2009 · HOUSING BUBBLE BURSTS', 540, 1060, { size: 22, color: CY, alpha: cr, letterSpacing: 4 });
} });
