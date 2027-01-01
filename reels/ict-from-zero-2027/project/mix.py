# ICT 2027 reel mix: his cloned voice (lead) + ONLY brand/sfx originals cued to the word timings + a quiet synth bed ducked under the voice.
import sys, json, numpy as np, soundfile as sf, subprocess, pathlib
sys.path.insert(0, sys.argv[1]); from audio import filt, st, db, SR
TL = json.load(open('timeline.json')); DUR = TL['duration']; N = int(DUR * SR); T = np.arange(N) / SR
VO = {L['id']: L for L in TL['vo']}; SC = {s['id']: s for s in TL['scenes']}
def W(l, i): return VO[l]['words'][i]['s']
def S(l): return VO[l]['start']
def E(l): return VO[l]['end']
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def tv(d): return np.arange(int(d * SR)) / SR
# ── voice
vo, r = sf.read('vo/vo_full.wav'); assert r == SR
vo = vo if vo.ndim == 1 else vo.mean(1); vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
vo = filt(vo, 'highpass', 70, 2); vo = vo / (np.sqrt(np.mean(vo[np.abs(vo) > 1e-3] ** 2)) + 1e-9) * db(-18)
# ducking envelope from the voice (fast attack, slow release)
env = np.abs(vo); k = int(.03 * SR); env = np.convolve(env, np.ones(k) / k, 'same'); env = env / (env.max() + 1e-9)
duck = 1 - .55 * np.clip(env * 6, 0, 1); duck = np.convolve(duck, np.ones(int(.25 * SR)) / int(.25 * SR), 'same')
# ── bed: sub drone + soft 90bpm pluck pulse from s2, rests under the sarcastic beat, warm pad for the ending
mus = np.zeros(N)
def addm(x, t, g=1.): a = int(t * SR); b = min(N, a + len(x)); mus[a:b] += x[:b - a] * g
drone = sum(np.sin(2 * np.pi * hz(m) * T + m) * g for m, g in [(26, .7), (33, .3), (38, .15)])
mus += filt(drone, 'lowpass', 220, 2) * np.interp(T, [0, 1.2, SC['s7']['start'], SC['s7']['start'] + .5, SC['s8']['start'], DUR - 2, DUR], [0, .5, .55, .35, .6, .5, 0])
spb = 60 / 90; t = SC['s2']['start']
while t < E('l20'):
    if not (SC['s7']['start'] < t < SC['s8']['start']):
        q = tv(.25); note = [50, 57, 53, 57][int(round((t - SC['s2']['start']) / (spb / 2))) % 4]
        addm(np.exp(-q * 18) * np.sin(2 * np.pi * hz(note) * q) * .09, t)
    t += spb / 2
q = tv(DUR - SC['s8']['start']); addm(sum(np.sin(2 * np.pi * hz(m) * q) for m in (62, 65, 69, 74)) * np.minimum(1, q / 2) * .02, SC['s8']['start'])
mus = filt(mus, 'lowpass', 6000, 2) * duck
# ── SFX: only the isolated originals in brand/sfx
LIB = pathlib.Path(__file__).resolve().parents[3] / 'brand' / 'sfx'; fx = np.zeros((N, 2)); _c = {}
def put(name, t, g=1.):
    if name not in _c:
        x, r = sf.read(LIB / f'{name}.wav', always_2d=True); assert r == 44100
        idx = np.arange(0, len(x) - 1, 44100 / SR); _c[name] = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in range(2)], 1)
    x = _c[name]; a = max(0, int(t * SR)); b = min(N, a + len(x))
    if b > a: fx[a:b] += x[:b - a] * g
# S1 hook: digital push-in, ICT, 2027, the 5, distraction burst
put('whoosh-low', 0.0, .9); put('thud', .28, .8); put('send-pop', .15, .5)
put('pop-a', W('l1', 5) - .03, .8); put('tick', W('l1', 7), .55); put('thud', W('l1', 9), .95); put('alert', W('l1', 9) + .02, .55); put('send-pop', W('l1', 10), .5)
for i, n in enumerate(['click-b', 'click-c', 'click-d', 'click-b', 'click-c', 'click-d']): put(n, W('l2', 4) + i * .14, .45)
put('swoosh', W('l2', 6) + .05, .55)
# S2 four concepts
put('whoosh-low', SC['s2']['start'] - .15, .8); put('send-pop', W('l3', 0), .55)
for i, n in enumerate(['pop-a', 'pop-b', 'pop-c', 'pop-a']): put(n, W('l4', i) - .1, .8); put('check', W('l4', i) + .9 if i < 3 else W('l4', 3) + 1.2, .45)
for i in range(5): put('tick', W('l5', 4) + i * .16, .35)
put('tap', W('l6', 3), .6)
# S3 one market
put('swoosh', SC['s3']['start'] - .1, .6); put('send-pop', W('l7', 4) - .3, .5)
for i in range(3): put(['pop-a', 'pop-b', 'pop-c'][i], W('l7', 3) + i * .18, .6)
put('whoosh-low', W('l8', 2) - .05, .7); put('check', W('l8', 2) + .65, .6)
span = W('l8', 14) - W('l8', 2)
for rep in range(3): put('tap', W('l8', 2) + (rep * 7 + 4.5) / 21 * span, .6)
put('swoosh', S('l9') - .1, .5)
for i in range(6, 10): put('click-c', W('l9', i), .55)
put('thud', W('l9', 14), .9); put('alert', W('l9', 14) + .02, .5)
# S4 one entry model
put('whoosh-low', SC['s4']['start'] - .1, .75); put('send-pop', W('l10', 4) - .3, .5)
ps = W('l10', 0); pspan = W('l10', 6) + .4 - ps; P = lambda p: ps + p / 16 * pspan
put('tap', P(9), .6); put('pop-a', P(10.4), .7); put('pop-b', P(11.5), .6); put('check', P(12.6), .75)
step = (E('l11') - S('l11')) / 4
for i in range(4): t0 = S('l11') + i * step * .9; put('swoosh' if i == 0 else 'tap', t0, .45); put('click-c', t0 + step * .45, .55)
for i in range(8): put(['pop-b', 'pop-c'][i % 2], W('l12', 0) + i * .12, .5)
put('check', W('l12', 3), .6)
# S5 two trades max
put('swoosh', SC['s5']['start'] - .1, .6); put('send-pop', W('l13', 2) - .2, .5)
put('pop-a', W('l13', 3), .7); put('pop-b', W('l13', 3) + .15, .65); put('tap', W('l13', 4), .5)
put('number-change', W('l14', 0), .8); put('number-change', W('l14', 5), .85)
tc = W('l14', 6); put('lock', tc + .2, .95); put('thud', tc + .4, .8); put('send-pop', tc + .6, .5)
# S6 A+ only
put('whoosh-low', SC['s6']['start'] - .2, .7); put('send-pop', W('l15', 2) - .2, .5)
for i in range(4): put(['pop-a', 'pop-b', 'pop-c', 'pop-b'][i], W('l15', 5) + i * .1, .55)
for i in range(3): put('click-d', W('l15', 7) + (i + 1) * .08, .5)
put('thud', W('l15', 8), .8); put('check', W('l15', 8) + .1, .7)
put('swoosh', S('l16') - .2, .55); put('tap', W('l16', 0), .6); put('tick', W('l16', 3), .6); put('roll', W('l16', 5), .35); put('roll', W('l16', 8), .3)
put('thud', W('l16', 12), .95); put('alert', W('l16', 12) + .02, .6)
# S7 the Picasso chart
put('whoosh-low', SC['s7']['start'] - .1, .8); put('send-pop', W('l17', 2) - .1, .5)
put('roll', W('l18', 1), .5); put('number-change', W('l18', 1) + .25, .55)
for i in range(0, 10, 2): put('tick', W('l18', 1) + i * .05, .3)
put('roll', W('l18', 4), .55); put('number-change', W('l18', 4) + .3, .5)
put('swoosh', W('l18', 6) - .15, .7)
for i in range(5): put(['click-b', 'click-c', 'click-d'][i % 3], W('l18', 7) + i * .22, .35)
put('pop-c', W('l18', 11), .8); put('thud', W('l18', 11) + .05, .7)
# S8 wipe to clean → recap → closing → sign-off
put('swoosh', SC['s8']['start'], .75)
for wi in (0, 2, 4, 7, 11): put('pop-a', W('l19', wi) - .06, .65); put('check', W('l19', wi) + .18, .75)
put('whoosh-low', S('l20') - .2, .6); put('tap', W('l20', 0), .5); put('click-d', W('l20', 6) - .1, .5); put('thud', W('l20', 11), .75)
put('whoosh-low', E('l20') + .2, .85); put('thud', E('l20') + .45, .9); put('send-pop', E('l20') + .85, .55); put('tap', E('l20') + 1.25, .35)
# ── mix: voice on top, bed ~ -22 dB under, SFX ~ -12 dB under voice peaks (and ducked a little while he talks)
fxd = fx * (1 - .35 * np.clip(env * 6, 0, 1))[:, None]
mix = st(vo) + st(mus) * db(-27) / (np.sqrt(np.mean(mus ** 2)) + 1e-9) * db(-18) + fxd * db(-11)
mix *= np.clip((DUR - T) / 1.2, 0, 1)[:, None]
vpk = np.percentile(np.abs(vo), 99.9); fpk = np.abs(fxd * db(-11)).max(); print('voice p99.9', round(20*np.log10(vpk),1), 'sfx peak', round(20*np.log10(fpk+1e-9),1))
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok', DUR)
