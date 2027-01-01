# Cashback 60% cinematic reel mix: his cloned voice (lead) + ONLY brand/sfx originals cued to the word timings + a quiet synth bed ducked under the voice.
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
# ── bed: tension drone into a hard stop on the question, silence, impact braam, then a calm luxury pulse
mus = np.zeros(N)
def addm(x, t, g=1.): a = int(t * SR); b = min(N, a + len(x)); mus[a:b] += x[:b - a] * g
def saw(f, q): return 2 * ((f * q) % 1) - 1
FZ = E('l2') - .05; IMP = W('l3', 0)
drone = sum(np.sin(2 * np.pi * hz(m) * T + m) * g for m, g in [(26, .7), (33, .3), (38, .15)])
gate = np.interp(T, [0, .3, FZ - .02, FZ, IMP - .02, IMP, DUR - 3, DUR], [.3, .55, .8, 0, 0, .9, .6, 0])
mus += filt(drone, 'lowpass', 220, 2) * gate
q = tv(FZ); addm(filt(saw(hz(50), q) + saw(hz(50) * 1.005, q), 'lowpass', 600, 2) * (q / FZ) ** 2 * .05, 0)     # rising tension
def braam(t, notes, d=3.2, g=.5):
    q = tv(d); x = sum(saw(hz(m) * (1 + det), q) for m in notes for det in (-.004, 0, .005)); env = np.minimum(1, q / .05) * np.exp(-q * 1.1)
    addm(filt(x * env, 'lowpass', 900, 2) * g / len(notes), t)
braam(IMP, [38, 45, 50], g=.7); braam(W('l4', 6), [41, 48, 53, 57], g=.6); braam(E('l9') + .3, [38, 45, 50, 57], d=4, g=.45)
spb = 60 / 80; t = SC['s3']['start']
while t < E('l9'):
    q = tv(.3); note = [50, 57, 53, 57][int(round((t - SC['s3']['start']) / (spb / 2))) % 4]; addm(np.exp(-q * 16) * np.sin(2 * np.pi * hz(note) * q) * .08, t); t += spb / 2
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
# S1 hook — deep hit, RISK, split reveal, commission ticks, hard stop
put('whoosh-low', 0.0, .9); put('thud', .05, 1.); put('alert', W('l1', 2), .45); put('thud', W('l1', 2) + .05, .6)
put('swoosh', W('l2', 0) - .3, .6)
for i in range(9): put('tick', W('l2', 0) + (FZ - W('l2', 0)) * i / 9, .35)
put('thud', FZ, 1.); put('click-c', FZ, .6)
# S2 silence → cinematic impact → the bar cracks
put('whoosh-low', IMP - .25, .9); put('thud', IMP, 1.); put('alert', IMP + .02, .7); put('swoosh', W('l3', 2) - .05, .6); put('number-change', W('l3', 2) + .1, .6)
# S3 reveal
put('pop-a', W('l4', 1) - .06, .8); put('pop-b', W('l4', 3) - .06, .75); put('whoosh-low', W('l4', 4) - .15, .5); put('tap', W('l4', 4) + .1, .5)
put('thud', W('l4', 6) - .04, 1.); put('alert', W('l4', 6) - .02, .6); put('roll', W('l4', 6), .4); put('send-pop', W('l4', 6) + .12, .5)
put('swoosh', W('l4', 7), .55); put('number-change', W('l4', 7) + .2, .65); put('tap', W('l4', 8), .45)
# S4 partnership (kept sparse)
put('whoosh-low', SC['s4']['start'] - .2, .5); put('pop-b', W('l5', 0) - .3, .55); put('pop-c', W('l5', 1) + .2, .5)
put('tick', W('l5', 3) - .1, .45); put('click-c', W('l5', 5), .5); put('check', W('l5', 7) + .1, .65)
# S5 mechanism
put('swoosh', SC['s5']['start'] - .2, .55)
for w, n in ((0, 'pop-a'), (4, 'pop-b'), (6, 'pop-c')): put(n, W('l6', w) - .08, .7)
put('tick', W('l6', 4) - .35, .35); put('tick', W('l6', 6) - .35, .35); put('check', W('l6', 8), .8); put('number-change', W('l6', 8) + .1, .5)
# S6 three lines
put('whoosh-low', SC['s6']['start'] - .2, .55); put('send-pop', W('l7', 0) - .05, .6); put('send-pop', W('l7', 2) - .05, .6)
put('thud', E('l7') - .35, .9); put('pop-a', E('l7') - .3, .6)
# S7 two ways in
put('swoosh', SC['s7']['start'] - .2, .55); put('pop-a', W('l8', 0) - .1, .7); put('tap', W('l8', 3) - .05, .55); put('pop-b', W('l8', 4) - .1, .7)
# S8 CTA — typing, send, like, reply, sign-off
put('whoosh-low', SC['s8']['start'] - .2, .6); put('tap', W('l9', 0) - .2, .45)
ty0, ty1 = W('l9', 1) - .05, W('l9', 2) + .15
for i in range(7): put(['click', 'click-b', 'click-d'][i % 3], ty0 + (ty1 - ty0) * i / 7, .5)
put('send-pop', W('l9', 3), .8); put('pop-c', W('l9', 3) + .5, .5); put('pop-a', W('l9', 5) - .1, .6); put('check', W('l9', 5) + .2, .6)
put('whoosh-low', E('l9') + .15, .8); put('thud', E('l9') + .35, .9); put('send-pop', E('l9') + .7, .5); put('tap', E('l9') + 1.1, .35)
# ── mix: voice on top, bed ~ -22 dB under, SFX ~ -12 dB under voice peaks (and ducked a little while he talks)
fxd = fx * (1 - .35 * np.clip(env * 6, 0, 1))[:, None]
mix = st(vo) + st(mus) * db(-27) / (np.sqrt(np.mean(mus ** 2)) + 1e-9) * db(-18) + fxd * db(-11)
mix *= np.clip((DUR - T) / 1.2, 0, 1)[:, None]
vpk = np.percentile(np.abs(vo), 99.9); fpk = np.abs(fxd * db(-11)).max(); print('voice p99.9', round(20*np.log10(vpk),1), 'sfx peak', round(20*np.log10(fpk+1e-9),1))
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok', DUR)
