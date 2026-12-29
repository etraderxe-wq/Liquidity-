// S1 0–4: cinematic LIQUIDITY VIP reveal + paid-but-free hook
import { bg, say, word, logo, sweep, glow, CY, LB } from './k.js';
MOTION.scene({ id: 's1', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { k: .4 + .6 * at(lt, 0, 1.2) });
  const s = 1.08 - .08 * at(lt, 0, 4, 'sineOut'); X.save(); X.translate(540, 960); X.scale(s, s); X.translate(-540, -960);
  glow(X, 540, 640, 520, 300, '57,161,239', .35 * at(lt, .1, 1.2));
  const h = logo(ctx, X, 540, 640, 430, at(lt, .1, 1.0, 'sineOut'));
  sweep(X, -300 + 1700 * at(lt, .8, 1.9, 'sineInOut'), 640 - 140, 280, .4 * at(lt, .8, 1));
  word(ctx, X, 'LIQUIDITY VIP', 540, 860, .55, lt, { size: 50, ls: 14, color: CY, glow: 'rgba(147,249,255,.6)', stagger: .035 });
  const lw = 520 * at(lt, .9, 1.7, 'expoOut'); X.fillStyle = 'rgba(147,249,255,.55)'; X.fillRect(540 - lw / 2, 912, lw, 2);
  X.restore();
  say(ctx, 'عضوية مدفوعة…', 540, 1090, 1.25, lt, { size: 82, weight: 900, st: .12 });
  say(ctx, 'ولكن لفترة محدودة، الدخول مجاني.', 540, 1220, 2.1, lt, { size: 52, maxWidth: 820, st: .09, hl: ['مجاني'] });
} });
