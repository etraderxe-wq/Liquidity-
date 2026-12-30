// HOOK 0–2.65: the year digit starts rolling 6→7, then is stopped — "listen first".
import { bg, ar, box, pauseIcon, candles, drawCandles, CY, INK, LB, FD } from './lib.js';
MOTION.scene({ id: 's1', setup(ctx) { this.cs = candles(ctx, 34, 21, i => 50 + 14 * Math.sin(i * .33) + i * .3, 5); },
  draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t);
    X.save(); X.globalAlpha = .2; X.translate(-lt * 60, 0); drawCandles(X, this.cs, { x: 0, y: 330, w: 1300, h: 760 }, 25, 85, i => at(lt, -.6 + i * .05, -.2 + i * .05)); X.restore();
    // 2026 → (almost) 2027
    const roll = lt < 1.0 ? .62 * at(lt, .15, .95, 'cubicInOut') : .62 * (1 - at(lt, 1.0, 1.3, 'backOut')), sz = 330, y = 700, z = 1.05 - .05 * at(lt, 0, .8, 'expoOut');
    X.save(); X.translate(540, 600); X.scale(z, z); X.translate(-540, -600); X.font = `900 ${sz}px ${FD}`; X.direction = 'ltr'; X.textAlign = 'left'; X.textBaseline = 'alphabetic';
    const dw = X.measureText('0').width, x0 = 540 - dw * 2; const g = X.createLinearGradient(0, y - sz * .72, 0, y); g.addColorStop(0, INK); g.addColorStop(1, LB); X.fillStyle = g;
    '202'.split('').forEach((d, i) => X.fillText(d, x0 + i * dw + (dw - X.measureText(d).width) / 2, y));
    X.beginPath(); X.rect(x0 + 3 * dw - 6, y - sz * .8, dw + 40, sz * .88); X.clip(); X.fillStyle = CY; X.fillText('6', x0 + 3 * dw, y - roll * sz); X.fillText('7', x0 + 3 * dw, y + (1 - roll) * sz); X.restore();
    pauseIcon(X, x0 + 4 * dw + 8, y - sz * .74, 50, at(lt, 1.0, 1.2));
    const L = ctx.text.layout(X, 'قبل لا تبدأ سنة تداول يديدة…', { family: FD, weight: 900, size: 112, maxWidth: 860, lineHeight: 1.22 });
    ctx.text.drawLayout(X, L, 540, 900, { align: 'center', color: INK, perWord: i => { const k = at(lt, -.75 + i * .1, -.3 + i * .1, 'expoOut'); return { alpha: k, dy: (1 - k) * 40 }; } });
    const k = at(lt, 1.2, 1.55, 'expoOut'); box(X, 540 - 408 * k, 1118, 816 * k, 172, k, { fill: CY, stroke: null, r: 30 }); X.save(); X.beginPath(); X.rect(540 - 408 * k, 1118, 816 * k, 172); X.clip(); ar(ctx, 'اسمع هالنصيحة', 540, 1234, 98, { weight: 900, color: '#00051A', alpha: k }); X.restore();
  } });
