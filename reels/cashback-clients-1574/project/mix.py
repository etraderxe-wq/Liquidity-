# Cashback-paid reel: his cloned voice + light SFX only (brand/sfx originals). NO music, per the brief.
import sys, json, numpy as np, soundfile as sf, subprocess, pathlib
sys.path.insert(0, sys.argv[1]); from audio import filt, st, db, SR
TL = json.load(open('timeline.json')); DUR = TL['duration']; N = int(DUR * SR); T = np.arange(N) / SR
VO = {L['id']: L for L in TL['vo']}; SC = {s['id']: s for s in TL['scenes']}
def W(l, i): return VO[l]['words'][i]['s']
def We(l, i): return VO[l]['words'][i]['e']
def S(l): return VO[l]['start']
def E(l): return VO[l]['end']
vo, r = sf.read('vo/vo_full.wav'); assert r == SR
vo = vo if vo.ndim == 1 else vo.mean(1); vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
vo = filt(vo, 'highpass', 70, 2); vo = vo / (np.sqrt(np.mean(vo[np.abs(vo) > 1e-3] ** 2)) + 1e-9) * db(-18)
env = np.abs(vo); k = int(.03 * SR); env = np.convolve(env, np.ones(k) / k, 'same'); env = env / (env.max() + 1e-9)
LIB = pathlib.Path(__file__).resolve().parents[3] / 'brand' / 'sfx'; fx = np.zeros((N, 2)); _c = {}
def put(name, t, g=1.):
    if name not in _c:
        x, r = sf.read(LIB / f'{name}.wav', always_2d=True); assert r == 44100
        idx = np.arange(0, len(x) - 1, 44100 / SR); _c[name] = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in range(2)], 1)
    x = _c[name]; a = max(0, int(t * SR)); b = min(N, a + len(x))
    if b > a: fx[a:b] += x[:b - a] * g
# S1 — fast cuts on the real screenshot
put('whoosh-low', 0.0, .7); put('thud', .02, .8); put('send-pop', .12, .45)
for c in (.62, 1.3): put('tap', c, .6); put('swoosh', c - .08, .25)
put('check', 1.95, .65); put('tap', 1.95, .4); put('pop-a', 2.6, .6); put('send-pop', W('l1', 6) - .1, .55)
# S2 — they traded / risk was theirs / I shared
put('whoosh-low', SC['s2']['start'] - .15, .55); put('tap', W('l2', 1) - .05, .5); put('alert', W('l2', 2) - .05, .3); put('pop-b', W('l3', 1) - .05, .6)
for r in range(15): put('tick', W('l3', 1) + r * .09, .22)
# S3 — the question, held beat, counter → 1,574
put('whoosh-low', SC['s3']['start'] - .2, .4); put('send-pop', S('l4') - .1, .45)
c0, c1 = W('l5', 0) - .05, We('l5', 3) + .05
for i in range(3): put('roll', c0 + i * .5, .45)
put('number-change', c0, .5); put('thud', c1, .95); put('check', c1 + .05, .55); put('tap', c1 + .25, .35)
# S4 — not just a number
put('swoosh', SC['s4']['start'] - .2, .45)
for i in range(5): put(['pop-a', 'pop-b', 'pop-c'][i % 3], W('l6', 0) + i * .21, .4)
for i in range(0, 15, 3): put('tick', W('l6', 3) + i * .04, .3)
put('tap', W('l6', 4) - .05, .5)
# S5 — 60% of my commission
put('whoosh-low', SC['s5']['start'] - .2, .5); put('send-pop', W('l7', 0) - .05, .45); put('thud', W('l7', 4) - .05, .85); put('pop-a', W('l7', 4), .5)
put('tap', W('l7', 6) - .05, .4); put('swoosh', W('l7', 9) - .1, .4); put('number-change', W('l7', 9) + .1, .45); put('tap', W('l7', 10), .3)
# S6 — CTA + logo
put('whoosh-low', SC['s6']['start'] - .2, .55); put('send-pop', W('l8', 0) - .1, .6); put('pop-c', W('l8', 2), .55); put('tap', W('l8', 3) - .05, .4)
put('whoosh-low', E('l8') + .1, .6); put('thud', E('l8') + .35, .8); put('send-pop', E('l8') + .55, .45); put('tap', E('l8') + .9, .3)
fxd = fx * (1 - .35 * np.clip(env * 6, 0, 1))[:, None]
mix = st(vo) + fxd * db(-12)
mix *= np.clip((DUR - T) / 1.0, 0, 1)[:, None]
print('voice p99.9', round(20 * np.log10(np.percentile(np.abs(vo), 99.9)), 1), 'sfx peak', round(20 * np.log10(np.abs(fxd * db(-12)).max() + 1e-9), 1))
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok', DUR)
