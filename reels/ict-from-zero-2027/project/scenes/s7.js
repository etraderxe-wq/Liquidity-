// S7 — sarcastic: 10 mentors · 30 concepts · a chart that looks like a Picasso, framed in a museum label
import { bg, say, word, card, glow, clutter, tag, header, W, LS, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
const CON = ['OB', 'BREAKER', 'FVG', 'IFVG', 'SIBI', 'BISI', 'BPR', 'OTE', 'SMT', 'PO3', 'AMD', 'IPDA', 'NWOG', 'NDOG', 'MSS', 'BOS', 'CHoCH', 'CISD', 'RB', 'VI', 'LRLR', 'HRLR', 'SSL', 'BSL', 'EQH', 'EQL', 'KILLZONE', 'JUDAS', 'SILVER BULLET', 'UNICORN'];
MOTION.scene({ id: 's7', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .6 });
  const l18 = LS(ctx, 'l18'), ch = at(t, W(ctx, 'l18', 6) - .15, W(ctx, 'l18', 6) + .25, 'expoInOut');
  say(ctx, 'أغلب المتداولين يسوون العكس', 540, 330, W(ctx, 'l17', 2) - .1, t, { size: 66, weight: 900, hl: ['العكس'], out: W(ctx, 'l18', 6) - .2 });
  // 10 people
  const pa = at(t, W(ctx, 'l18', 0) - .05, W(ctx, 'l18', 0) + .2) * (1 - ch);
  if (pa > .002) { for (let i = 0; i < 10; i++) { const a = at(t, W(ctx, 'l18', 1) + i * .05, W(ctx, 'l18', 1) + i * .05 + .2, 'backOut'); if (a <= .002) continue; const cx = 540 + (2 - i % 5) * 170, cy = 560 + Math.floor(i / 5) * 190;
      X.save(); X.globalAlpha = Math.min(1, a) * pa; X.translate(cx, cy); X.scale(Math.min(1, a), Math.min(1, a)); X.fillStyle = 'rgba(87,161,239,.25)'; X.strokeStyle = LB; X.lineWidth = 2;
      X.beginPath(); X.arc(0, -32, 26, 0, 7); X.fill(); X.stroke(); X.beginPath(); X.ellipse(0, 40, 48, 34, 0, Math.PI, 0); X.fill(); X.stroke(); X.restore(); }
    const n = Math.min(10, Math.floor(at(t, W(ctx, 'l18', 1), W(ctx, 'l18', 2), 'linear') * 10)); ctx.text(X, String(n), 540, 990, { family: 'Michroma', size: 60, color: CY, dir: 'ltr', alpha: pa });
    ctx.text(X, 'MENTORS', 540, 1035, { family: 'Michroma', size: 18, color: MUT, dir: 'ltr', letterSpacing: 8, alpha: pa }); }
  // 30 concepts rain
  const ca = at(t, W(ctx, 'l18', 3) - .05, W(ctx, 'l18', 3) + .2) * (1 - ch);
  if (ca > .002) CON.forEach((s, i) => { const a = at(t, W(ctx, 'l18', 4) + i * .025, W(ctx, 'l18', 4) + i * .025 + .2); if (a <= .002) return; const r = ctx.hash01(i, 9), cx = 120 + r * 840, cy = 1100 + ctx.hash01(i, 4) * 180;
    X.save(); X.globalAlpha = a * ca; X.font = `400 ${15 + (i % 3) * 3}px Michroma`; X.textAlign = 'center'; X.direction = 'ltr'; X.fillStyle = i % 4 ? MUT : LB; X.fillText(s, cx, cy - (1 - a) * 40); X.restore(); });
  if (ca > .002) ctx.text(X, String(Math.min(30, Math.floor(at(t, W(ctx, 'l18', 4), W(ctx, 'l18', 5), 'linear') * 30))), 540, 1370, { family: 'Michroma', size: 44, color: CY, dir: 'ltr', alpha: ca });
  // Picasso chart in a gallery frame
  if (ch > .002) { const bx = [130, 430, 820, 720], zoom = 1.15 - .15 * ch, mk = at(t, W(ctx, 'l18', 7), W(ctx, 'l18', 11) + .2, 'sineOut');
    X.save(); X.globalAlpha = ch; X.translate(540, 790); X.scale(zoom, zoom); X.translate(-540, -790);
    X.save(); X.shadowColor = 'rgba(0,0,0,.7)'; X.shadowBlur = 40; X.fillStyle = '#030B24'; X.fillRect(bx[0] - 40, bx[1] - 40, bx[2] + 80, bx[3] + 80); X.restore();
    X.strokeStyle = 'rgba(147,249,255,.75)'; X.lineWidth = 6; X.strokeRect(bx[0] - 40, bx[1] - 40, bx[2] + 80, bx[3] + 80); X.strokeStyle = 'rgba(147,249,255,.3)'; X.lineWidth = 2; X.strokeRect(bx[0] - 20, bx[1] - 20, bx[2] + 40, bx[3] + 40);
    X.save(); X.beginPath(); X.rect(...bx); X.clip(); clutter(ctx, X, bx, .35 + .65 * mk, t); X.restore(); X.restore();
    const la = at(t, W(ctx, 'l18', 11) - .05, W(ctx, 'l18', 11) + .35, 'backOut'); if (la > .002) { X.save(); X.globalAlpha = Math.min(1, la); X.translate(540, 1300); X.rotate(-.02);
      X.fillStyle = '#FCFCFC'; X.fillRect(-250, -70, 500, 140); X.fillStyle = '#00051A'; X.textAlign = 'center'; X.direction = 'ltr'; X.font = '400 24px Michroma'; X.fillText('"MY CHART"', 0, -14);
      X.font = '500 18px "IBM Plex Sans Arabic"'; X.fillStyle = '#3977D5'; X.fillText('Mixed indicators on screen · 2027', 0, 26); X.restore(); } }
  captions(ctx, t);
} });
