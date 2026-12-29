# LIQUIDITY VIP — synthesized cinematic score: sub drone, braam hits on each scene, 96bpm pulse build, synced SFX on every text/number reveal.
import sys, numpy as np, soundfile as sf, subprocess
sys.path.insert(0, sys.argv[1]); from audio import SFX, filt, st, db, SR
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
S = SFX(seed=21)
def put(kind, t, g=1., **kw):
    x, anc = S.make(kind, **kw); a = int((t - anc) * SR); a0 = max(0, a); b = min(N, a + len(x))
    if b > a0: fx[a0:b] += x[a0 - a:b - a] * g
# S1
put('boom', .1, .55); put('shimmer', .6, .35); put('swoosh-pass', 1.25, .3); put('swoosh-pass', 2.1, .25); put('pop', 3.0, .25)
# S2 — the 3
put('riser', 3.4, .45); put('sub-drop', 4.0, .7); put('impact', 4.0, .6); put('shimmer', 4.4, .3); put('whoosh', 4.9, .35); put('swoosh-pass', 6.1, .3)
# S3 — conditions + flows
put('reverse-whoosh', 8.75, .4); put('impact', 9.0, .45); put('slide', 9.55, .3)
for t0 in (9.7, 10.05, 10.45): put('pop', t0, .3)
put('tick', 10.3, .2); put('swoosh-pass', 10.4, .25); put('pop', 11.3, .35); put('slide', 11.7, .3); put('whoosh', 12.3, .35); put('shimmer', 13.2, .3); put('swoosh-pass', 12.6, .25)
# S4 — 60% counter
put('riser', 14.3, .5); put('impact', 15.0, .6); put('sub-drop', 15.0, .5)
for i in range(14): put('tick', 15.2 + i * .1, .12)
put('impact', 16.6, .45); put('shimmer', 16.7, .4); put('swoosh-pass', 16.7, .25); put('slide', 18.7, .3)
for i in range(7): put('pop', 19.2 + i * .22, .22)
# S5 — limited time
put('reverse-whoosh', 21.7, .4); put('boom', 22.0, .5); put('slide', 23.0, .35)
for i in range(8): put('tick', 23.0 + i * .2, .12)
put('impact', 24.6, .5); put('glitch', 24.6, .12); put('swoosh-pass', 24.4, .25); put('swoosh-pass', 26.0, .2)
# S6 — end card
put('riser', 27.2, .5); put('sub-drop', 28.0, .7); put('impact', 28.0, .6); put('pop', 28.9, .3); put('impact', 29.1, .55); put('shimmer', 29.3, .35)
put('whoosh', 30.1, .3); put('impact', 31.2, .45); put('shimmer', 31.5, .45)
mix = st(mus) * db(-15) / (np.sqrt(np.mean(mus ** 2)) + 1e-9) * .25 + fx * db(-12)
mix *= np.clip((DUR - T) / 1.5, 0, 1)[:, None]
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok')
