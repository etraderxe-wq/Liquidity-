# LIQUIDITY VIP — synthesized cinematic score: sub drone, braam hits on each scene, 96bpm pulse build, SFX = isolated originals from brand/sfx only, cued to each reveal.
import sys, numpy as np, soundfile as sf, subprocess
sys.path.insert(0, sys.argv[1]); from audio import filt, st, db, SR
DUR = 35.0; N = int(DUR * SR); T = np.arange(N) / SR; R = np.random.RandomState(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def tv(d): return np.arange(int(d * SR)) / SR
mus = np.zeros(N); fx = np.zeros((N, 2))
def addm(x, t, g=1.): a = int(t * SR); b = min(N, a + len(x)); mus[a:b] += x[:b - a] * g
def saw(f, q): return 2 * ((f * q) % 1) - 1
drone = sum(np.sin(2 * np.pi * hz(m) * T + m) * g for m, g in [(26, .7), (33, .3), (38, .15)])
mus += filt(drone, 'lowpass', 240, 2) * np.interp(T, [0, 1, 14, 15, 21.6, 22, 27.5, 28, 33, 35], [0, .45, .55, .65, .7, .4, .5, .75, .6, 0])
def braam(t, notes, d=3.0, g=.5):
    q = tv(d); x = sum(saw(hz(m) * (1 + det), q) for m in notes for det in (-.004, 0, .005)); env = np.minimum(1, q / .06) * np.exp(-q * 1.0)
    addm(filt(x * env, 'lowpass', 1000, 2) * g / len(notes), t)
for t0, n in [(0.1, [38, 45, 50]), (4.0, [36, 43, 48]), (9.0, [38, 45, 50]), (15.0, [41, 48, 53]), (22.0, [36, 43, 48]), (28.0, [38, 45, 50, 57])]: braam(t0, n, g=.6)
# 8th-note pulse (96 bpm) building scene by scene
spb = 60 / 96; t = 4.0
while t < 33.5:
    if not (21.7 < t < 22.6):
        q = tv(.2); lvl = np.interp(t, [4, 15, 21.6, 22.6, 28, 33.5], [.08, .16, .22, .1, .22, .12]); note = 50 + (7 if int((t - 4) / (spb / 2)) % 8 in (3, 7) else 0)
        addm(np.exp(-q * 20) * np.sin(2 * np.pi * hz(note) * q) * lvl, t)
    t += spb / 2
# kick on beats from scene 4
t = 15.0
while t < 33.5:
    if not (21.7 < t < 22.6): q = tv(.4); addm(np.exp(-q * 9) * np.sin(2 * np.pi * (48 + 90 * np.exp(-q * 30)) * q) * .5, t)
    t += spb
# high pad under the end card
q = tv(7); addm(sum(np.sin(2 * np.pi * hz(m) * q) for m in (62, 69, 74, 78)) * np.minimum(1, q / 1.5) * np.minimum(1, (7 - q) / 2) * .03, 28.0)
mus = filt(mus, 'lowpass', 7000, 2)
# SFX: ONLY the isolated originals in brand/sfx (extracted from the user's reference video). No synthesized SFX.
LIB = __import__('pathlib').Path(__file__).resolve().parents[3] / 'brand' / 'sfx'
_cache = {}
def put(name, t, g=1.):
    if name not in _cache:
        x, r = sf.read(LIB / f'{name}.wav', always_2d=True); assert r == 44100
        idx = np.arange(0, len(x) - 1, 44100 / SR); _cache[name] = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in range(2)], 1)
    x = _cache[name]; a = int(t * SR); b = min(N, a + len(x))
    if b > a: fx[a:b] += x[:b - a] * g
# S1 — logo + hook
put('whoosh-low', .05, .8); put('tick', .55, .5); put('tick', .75, .35); put('send-pop', 1.25, .7); put('send-pop', 2.1, .6); put('tap', 2.45, .6)
# S2 — the 3
put('whoosh-low', 3.8, .8); put('thud', 4.0, 1.); put('alert', 4.05, .7); put('roll', 4.4, .4); put('pop-a', 4.9, .8); put('send-pop', 6.1, .6)
# S3 — conditions, cards, flows
put('swoosh', 8.7, .7); put('tap', 9.2, .7); put('tap', 9.55, .5)
for t0, k in ((9.7, 'pop-a'), (10.05, 'pop-b'), (10.45, 'pop-c')): put(k, t0, .75)
put('send-pop', 10.3, .55); put('check', 10.8, .8); put('thud', 11.3, .7); put('tap', 11.7, .6); put('pop-a', 11.85, .7); put('pop-b', 12.0, .65)
put('swoosh', 12.3, .55); put('send-pop', 12.6, .55); put('check', 13.25, .8)
# S4 — 60% counter
put('whoosh-low', 14.8, .8); put('number-change', 15.25, .8)
for t0 in (15.2, 15.6, 16.0): put('roll', t0, .55)
put('thud', 16.6, .9); put('alert', 16.62, .5); put('tap', 16.0, .5); put('send-pop', 16.7, .55); put('tap', 18.7, .6); put('send-pop', 19.0, .5)
for i in range(7): put(('click-b', 'click-c', 'click-d', 'tick')[i % 4], 19.2 + i * .22, .55)
# S5 — limited time
put('swoosh', 21.75, .7); put('tap', 22.1, .6); put('send-pop', 22.25, .6); put('tap', 22.7, .5)
for t0 in (23.0, 23.53, 24.06): put('tick', t0, .6)
put('lock', 24.6, .9); put('send-pop', 24.4, .55); put('click-d', 25.9, .5); put('send-pop', 26.0, .5)
# S6 — end card
put('whoosh-low', 27.65, .85); put('thud', 28.05, 1.); put('alert', 28.08, .6); put('pop-a', 28.35, .75); put('pop-b', 28.8, .7)
put('number-change', 29.1, .8); put('thud', 29.12, .8); put('tap', 29.5, .6); put('tap', 30.1, .6); put('send-pop', 30.2, .6); put('check', 30.6, .75)
put('swoosh', 31.2, .6); put('tick', 31.7, .5); put('tick', 32.0, .5); put('click-d', 32.3, .4)
mix = st(mus) * db(-15) / (np.sqrt(np.mean(mus ** 2)) + 1e-9) * .25 + fx * db(-9)
mix *= np.clip((DUR - T) / 1.5, 0, 1)[:, None]
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok')
