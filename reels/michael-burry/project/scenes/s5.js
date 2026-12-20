// 5 — ENDING: three statements on black → DISCIPLINE OVER EMOTION → logo, TRADE WITH DISCIPLINE, @emullax.
import { bg, en, enRich, logo, CY, INK, SIL, MUT } from './k.js';
MOTION.scene({ id: 's5', draw(t, lt, ctx) { const { X, at } = ctx;
  bg(ctx, t, { glow: .2 + .5 * at(lt, 9.4, 11.5), navy: true });
  enRich(ctx, lt, [['NOT EVERY ', INK], ['CONTRARIAN', SIL]], 820, .6, { size: 40, t1: 3.1 });
  enRich(ctx, lt, [['IS A ', INK], ['GENIUS.', INK]], 890, .8, { size: 40, t1: 3.1 });
  enRich(ctx, lt, [['KNOW ', INK], ['WHY', CY], [" YOU'RE IN.", INK]], 860, 3.4, { size: 40, t1: 6.7 });
  enRich(ctx, lt, [['KNOW ', INK], ['WHAT', CY], [" YOU'RE RISKING.", INK]], 860, 7.0, { size: 36, t1: 8.6 });
  // final card
  enRich(ctx, lt, [['DISCIPLINE ', INK], ['OVER', CY], [' EMOTION.', INK]], 560, 8.9, { size: 40 });
  const L = at(lt, 9.8, 11.8, 'sineInOut'); logo(ctx, 540, 860, 520 * (1.04 - .04 * L), L);
  en(ctx, 'TRADE WITH DISCIPLINE.', 540, 1110, { size: 30, color: CY, letterSpacing: 8, alpha: at(lt, 10.8, 11.8), shadow: { blur: 30, color: 'rgba(147,249,255,.5)' } });
  en(ctx, '@emullax', 540, 1190, { size: 26, color: INK, letterSpacing: 4, alpha: at(lt, 11.2, 12) });
  const d = at(lt, 11.4, 12.2); if (d > 0) { const Lt = ctx.text.layout(X, 'محتوى تعليمي — ليس توصية مالية. الأداء السابق لا يضمن النتائج.', { family: 'Tajawal', weight: 700, size: 24, maxWidth: 860 });
    ctx.text.drawLayout(X, Lt, 540, 1290, { align: 'center', color: MUT, perWord: () => ({ alpha: d }) }); }
  const out = at(lt, 12.5, 13); if (out > 0) { X.fillStyle = `rgba(0,0,0,${out})`; X.fillRect(0, 0, 1080, 1920); }
} });
