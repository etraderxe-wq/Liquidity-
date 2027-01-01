// S3 5.8–10.4 — the reveal: IB · EXNESS → commission → 60% CASHBACK → 60 / 40 split
import { bg, glow, say, word, rays, sweep, bigNum, tag, card, W, LS, CY, LB, INK, MUT } from './k.js';
import { captions } from './cap.js';
MOTION.scene({ id: 's3', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .9 });
  const a1 = at(t, W(ctx, 'l4', 0) - .05, W(ctx, 'l4', 0) + .4, 'expoOut'), n60 = W(ctx, 'l4', 6), rev = at(t, n60 - .06, n60 + .45, 'backOut'), split = at(t, W(ctx, 'l4', 7), W(ctx, 'l4', 8) + .6, 'expoInOut');
  // IB · EXNESS big in the centre, then they dock to the top as chips when "قررت" starts
  const dock = at(t, W(ctx, 'l4', 4) - .15, W(ctx, 'l4', 4) + .35, 'expoInOut'), up = at(t, n60 - .3, n60 + .1);
  const ib = at(t, W(ctx, 'l4', 1) - .06, W(ctx, 'l4', 1) + .4, 'backOut'), ex = at(t, W(ctx, 'l4', 3) - .06, W(ctx, 'l4', 3) + .4, 'backOut');
  if (dock < 1) { X.save(); X.globalAlpha = 1 - dock; X.translate(0, -200 * dock);
    if (ib > .002) { X.save(); X.globalAlpha *= Math.min(1, ib); glow(X, 540, 760, 320, 200, '147,249,255', .25); X.translate(540, 800); X.scale(Math.min(1.1, .7 + .3 * ib), Math.min(1.1, .7 + .3 * ib)); X.font = '400 190px Michroma'; X.textAlign = 'center'; X.direction = 'ltr'; X.fillStyle = CY; X.shadowColor = 'rgba(147,249,255,.7)'; X.shadowBlur = 40; X.fillText('IB', 0, 0); X.restore();
      ctx.text(X, 'INTRODUCING BROKER', 540, 880, { family: 'Michroma', size: 24, color: MUT, dir: 'ltr', letterSpacing: 8, alpha: Math.min(1, ib) }); }
    if (ex > .002) { ctx.text(X, '×', 540, 970, { family: 'Inter', weight: 300, size: 40, color: LB, dir: 'ltr', alpha: Math.min(1, ex) }); word(ctx, X, 'EXNESS', 540, 1060, W(ctx, 'l4', 3) - .06, t, { size: 64, ls: 18, color: INK, stagger: .02 }); }
    X.restore(); }
  tag(ctx, X, 'INTRODUCING BROKER', 540, 330 - 40 * up, dock, { size: 22 });
  tag(ctx, X, 'EXNESS', 540, 410 - 40 * up, dock, { size: 30, col: INK, fill: 'rgba(3,11,36,.9)' });
  // commission coin before the reveal
  const cc = at(t, W(ctx, 'l4', 4) + .1, W(ctx, 'l4', 4) + .5, 'expoOut') * (1 - rev * 1);
  if (cc > .002) { X.save(); X.globalAlpha = Math.min(1, cc); X.translate(540, 860); X.rotate(t * .6); X.strokeStyle = CY; X.lineWidth = 3; X.setLineDash([14, 10]); X.beginPath(); X.arc(0, 0, 220, 0, 7); X.stroke(); X.restore();
    ctx.text(X, 'MY COMMISSION', 540, 870, { family: 'Michroma', size: 30, color: INK, dir: 'ltr', alpha: cc, letterSpacing: 4 }); ctx.text(X, '100%', 540, 930, { family: 'Michroma', size: 26, color: MUT, dir: 'ltr', alpha: cc }); }
  // 60%
  if (rev > .002) { const s = Math.min(1.15, .6 + .4 * rev) * (1 - .32 * split), y = 980 - 190 * split;
    rays(ctx, X, 540, y - 150, t, .28 * Math.min(1, rev) * (1 - .6 * split), 16, 1200); glow(X, 540, y - 160, 460, 300, '147,249,255', .35 * Math.min(1, rev));
    X.save(); X.translate(540, y); X.scale(s, s); bigNum(ctx, '60%', 0, 0, 380, Math.min(1, rev), { blur: 90 }); X.restore();
    word(ctx, X, 'CASHBACK', 540, y + 90 - 30 * split, n60 + .12, t, { size: 56, ls: 22, color: INK, glow: 'rgba(147,249,255,.55)' }); }
  // split bar 60 / 40 (RTL: trader on the right)
  if (split > .002) { const bx = 110, by = 1060, bw = 860, bh = 96; X.save(); X.globalAlpha = split; X.beginPath(); X.roundRect(bx, by, bw, bh, 48); X.fillStyle = 'rgba(3,11,36,.9)'; X.fill(); X.save(); X.clip();
      const w60 = bw * .6 * split; const g = X.createLinearGradient(bx + bw - w60, 0, bx + bw, 0); g.addColorStop(0, '#57A1EF'); g.addColorStop(1, '#93F9FF'); X.fillStyle = g; X.fillRect(bx + bw - w60, by, w60, bh);
      X.fillStyle = 'rgba(57,119,213,.55)'; X.fillRect(bx, by, bw * .4 * split, bh); X.restore(); X.strokeStyle = 'rgba(147,249,255,.55)'; X.lineWidth = 2; X.beginPath(); X.roundRect(bx, by, bw, bh, 48); X.stroke();
      ctx.text(X, '60%', bx + bw - 40, by + 64, { family: 'Michroma', size: 36, color: '#00051A', dir: 'ltr', align: 'right' }); ctx.text(X, '40%', bx + 36, by + 64, { family: 'Michroma', size: 30, color: INK, dir: 'ltr', align: 'left' }); X.restore();
    ctx.text(X, 'للمتداول', bx + bw - 10, by + 160, { family: 'Tajawal', weight: 800, size: 44, color: CY, dir: 'rtl', align: 'right', alpha: split });
    ctx.text(X, 'للشريك', bx + 10, by + 160, { family: 'Tajawal', weight: 700, size: 40, color: MUT, dir: 'rtl', align: 'left', alpha: split });
    ctx.text(X, 'من عمولتي كشريك IB', 540, by + 240, { family: 'IBM Plex Sans Arabic', weight: 500, size: 30, color: INK, dir: 'rtl', alpha: at(t, W(ctx, 'l4', 8), W(ctx, 'l4', 8) + .4) }); }
  captions(ctx, t);
} });
