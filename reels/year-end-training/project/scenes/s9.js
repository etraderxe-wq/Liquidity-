// end card: official logo with FOREX SIMPLIFIED, handle, risk note.
import { bg, ar, en, logo, CY, INK, MUT } from './lib.js';
MOTION.scene({ id: 's9', draw(t, lt, ctx) { const { X, at } = ctx; bg(ctx, t); const k = at(lt, 0, .7, 'expoOut'), g = X.createRadialGradient(540, 760, 0, 540, 760, 620); g.addColorStop(0, `rgba(57,119,213,${.3 * k})`); g.addColorStop(1, 'rgba(57,119,213,0)'); X.fillStyle = g; X.fillRect(0, 100, 1080, 1300);
    logo(ctx, 540, 760, 740 * (.94 + .06 * k), k);
    en(ctx, '@emullax', 540, 1130, 44, { color: CY, alpha: at(lt, .5, .9) });
    ['محتوى تعليمي وليس توصية.', 'التداول ينطوي على مخاطر عالية.'].forEach((s, i) => ar(ctx, s, 540, 1340 + i * 58, 38, { family: 'IBM Plex Sans Arabic', weight: 400, alpha: at(lt, .8, 1.2) }));
  } });
