// 1 — HOOK: a wall of BUY orders; one SHORT lights up; the line breaks down.
import { bg, enRich, line, CY, INK, SIL, MUT } from './k.js';
MOTION.scene({ id: 's1', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { glow: .35 * at(lt, .3, 2) });
  // crash flash at the very start
  const fl = 1 - at(lt, 0, .35); if (fl > 0) { X.fillStyle = `rgba(220,235,255,${.55 * fl})`; X.fillRect(0, 0, 1080, 1920); }
  // BUY wall
  const cols = 6, rows = 11, cw = 168, rh = 92, x0 = 540 - (cols - 1) * cw / 2, y0 = 330, sel = [3, 5];
  const dim = at(lt, 3.3, 4.1), zoom = 1 + .05 * at(lt, 3.3, 7.6, 'sineInOut');
  X.save(); X.translate(540, 900); X.scale(zoom, zoom); X.translate(-540, -900);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const d = .25 + ctx.hash01(r, c, 1) * 1.6, k = at(lt, d, d + .25); if (k <= 0) continue;
    const isSel = r === sel[1] && c === sel[0], x = x0 + c * cw, y = y0 + r * rh + 6 * Math.sin(t * .8 + c);
    const s = at(lt, 3.6, 4.2, 'expoOut');
    if (isSel && s > 0) {
      X.save(); X.globalAlpha = s; X.strokeStyle = CY; X.lineWidth = 3; X.shadowColor = CY; X.shadowBlur = 40 * s;
      X.beginPath(); X.roundRect(x - 74, y - 30, 148, 60, 10); X.stroke(); X.restore();
      ctx.text(X, 'SHORT', x, y + 12, { family: 'Michroma', size: 28, color: CY, dir: 'ltr', alpha: s, shadow: { blur: 30, color: CY } });
      continue; }
    const a = k * (.55 - .42 * dim) * (.6 + .4 * ctx.hash01(r, c, 2));
    X.save(); X.globalAlpha = a; X.strokeStyle = 'rgba(184,193,209,.5)'; X.lineWidth = 1.5; X.beginPath(); X.roundRect(x - 64, y - 26, 128, 52, 8); X.stroke(); X.restore();
    ctx.text(X, 'BUY', x, y + 10, { family: 'Michroma', size: 22, color: SIL, dir: 'ltr', alpha: a });
  }
  X.restore();
  // dark band behind headline
  const hb = at(lt, .7, 1.3); X.fillStyle = `rgba(0,0,0,${.75 * hb})`; X.fillRect(0, 150, 1080, 170);
  enRich(ctx, t - 0, [['EVERYONE WAS ', INK], ['BUYING.', INK]], 250, .8, { size: 44, t1: 3.2 });
  enRich(ctx, t, [['HE WAS BETTING', INK]], 220, 3.6, { size: 44 });
  enRich(ctx, t, [['AGAINST', CY], [' THEM.', INK]], 290, 4.0, { size: 44 });
  // breakdown line across lower third
  const k = at(lt, 5.2, 6.6, 'cubicIn'); if (k > 0) {
    const pts = [[60, 1060], [200, 1030], [320, 1040], [440, 1000], [560, 1012], [650, 985], [720, 1070], [800, 1140], [880, 1210], [1020, 1290]];
    X.fillStyle = `rgba(0,0,0,${.65 * k})`; X.fillRect(0, 930, 1080, 400);
    line(ctx, pts, k, { color: INK, glow: 'rgba(255,255,255,.5)', w: 4 }); }
} });
