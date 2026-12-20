# Michael Burry — THE MAN WHO BET AGAINST THE MARKET (Reel)

- **Final:** `MichaelBurry-Reel.mp4` — 1080×1920, 30fps, 60s, AAC 48k, loudness ≈ -14 LUFS.
- **Look:** EMULLAX blue identity (near-black → navy, cyan/blue accents, silver text). Michroma for English, Tajawal for Arabic.
- **Voice:** Kuwaiti male TTS (ar-KW-FahedNeural, slowed & lowered). Swap in a human voice recording by replacing `project/vo/lXX.wav` and re-running `mix.py`.
- **Music/SFX:** fully synthesized (no licensed tracks).

## Scenes
| # | Time | On screen |
|---|------|-----------|
| 1 Hook | 0–7.6 | Wall of BUY orders → one SHORT lights up → line breaks down. "EVERYONE WAS BUYING. / HE WAS BETTING AGAINST THEM." |
| 2 Who | 7.6–20 | MICHAEL BURRY · M.D. → INVESTOR · FOUNDED SCION CAPITAL · 2000 · mortgage file + SUBPRIME stamp · THE BIG SHORT. |
| 3 The bet | 20–35.4 | Approx. U.S. home-price index 2000–2009 (rise, peak 2006, fall). 2005 CDS card, investor pressure, "HE SAW WHAT OTHERS IGNORED." |
| 4 Lesson | 35.4–47 | Silhouette at monitors. THINK INDEPENDENTLY / RESEARCH DEEPLY / WAIT PATIENTLY. |
| 5 Close | 47–60 | NOT EVERY CONTRARIAN IS A GENIUS · KNOW WHY YOU'RE IN · KNOW WHAT YOU'RE RISKING · DISCIPLINE OVER EMOTION · EMULLAX logo · TRADE WITH DISCIPLINE. · @emullax · disclaimer |

## Facts used (no invented quotes)
- Burry trained as a physician, left medicine, founded Scion Capital (2000).
- From 2005 he bought credit default swaps referencing subprime mortgage bonds.
- Investors pushed back / sought withdrawals before the trade paid off.
- U.S. home prices peaked ~2006; the bust ran 2007–2009 (chart is an approximate Case-Shiller national index, labeled APPROX.).
- No quotation attributed to Burry. No real photo (name as typography, generic silhouette).
- Ending explicitly says not every contrarian is right + "educational content, not financial advice".

## Rebuild
```
node <engine>/render.js project all --fresh
python3 project/mix.py <engine>
ffmpeg -i project/renders/video.mp4 -i project/renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest MichaelBurry-Reel.mp4
```
