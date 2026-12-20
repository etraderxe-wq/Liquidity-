# Michael Burry reel audio: dark minor drone + slow pulse + subtle SFX, Kuwaiti VO on top (ducked score). All music/SFX synthesized.
import sys, json, numpy as np, soundfile as sf, subprocess
sys.path.insert(0, sys.argv[1]); from audio import SFX, filt, st, db, SR
DUR = 60.0; N = int(DUR * SR); T = np.arange(N) / SR; R = np.random.RandomState(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def tv(d): return np.arange(int(d * SR)) / SR
mus = np.zeros(N); fx = np.zeros((N, 2)); vo = np.zeros(N)
def addm(x, t, g=1.): a = int(t * SR); b = min(N, a + len(x)); mus[a:b] += x[:b - a] * g
# drone (D minor) — swells into the crash (scene 3), lifts for the lesson, resolves at the logo
drone = sum(np.sin(2 * np.pi * hz(m) * T + m) * g for m, g in [(26, .6), (33, .3), (38, .2), (41, .08)])
lvl = np.interp(T, [0, 1, 7.6, 20, 31.5, 33, 35.4, 47, 56, 60], [.5, .4, .45, .55, .75, .5, .45, .5, .55, 0]); mus += filt(drone, 'lowpass', 260, 2) * lvl
# slow heartbeat pulse 60 bpm (tension), stops at the crash, softer later
t = 1.0
while t < 55:
    k = np.interp(t, [1, 7.6, 20, 31.5, 32, 35.4, 47, 55], [.45, .5, .65, .9, 0, .35, .45, .3]); q = tv(.4)
    addm(np.exp(-q * 11) * np.sin(2 * np.pi * (46 + 30 * np.exp(-q * 28)) * q) * k, t); t += 1.0
for s, d, chord in [(7.6, 12.4, [50, 53, 57]), (20, 11.5, [46, 50, 53]), (35.4, 11.6, [48, 52, 55]), (47, 9.5, [50, 53, 57, 62])]:
    q = tv(d); e = np.minimum(1, q / 1.5) * np.minimum(1, (d - q) / 1.8); addm(sum(np.sin(2 * np.pi * hz(m) * q) for m in chord) * e * .045, s)
mus = filt(mus, 'lowpass', 4500, 2)
S = SFX(seed=21)
def put(kind, t, g=1., **kw):
    x, anc = S.make(kind, **kw); a = int((t - anc) * SR); a0 = max(0, a); b = min(N, a + len(x))
    if b > a0: fx[a0:b] += x[a0 - a:b - a] * g
put('boom', .02, .6); put('glitch', .05, .3)                        # opening flash
for i in range(8): put('tick', .3 + i * .19, .12)                   # BUY tags appear
put('reverse-whoosh', 3.3, .4); put('impact', 3.62, .55)            # SHORT lights up
put('riser', 4.6, .3); put('sub-drop', 5.3, .5)                     # line breaks down
put('swoosh-pass', 7.6, .35); put('shimmer', 8.1, .35)              # name reveal
put('whoosh', 13.4, .3); put('impact', 14.5, .5)                    # SUBPRIME stamp
put('swoosh-pass', 18.2, .3); put('impact', 18.25, .35)             # THE BIG SHORT
put('swoosh-pass', 20.0, .3)
for i in range(10): put('tick', 20.6 + i * .38, .1)                 # chart rises
put('glitch', 24.8, .25)                                            # scan
put('pop', 27.7, .35); put('pop', 28.1, .3)                         # CDS card
put('typing', 31.3, .18)                                            # redeem?
put('riser', 30.4, .35); put('sub-drop', 32.0, .7); put('boom', 32.05, .4)   # bubble bursts
put('swoosh-pass', 35.4, .3); put('pop', 38.5, .3); put('pop', 41.6, .3); put('pop', 43.7, .3)   # lesson lines
put('swoosh-pass', 47.0, .3); put('impact', 50.4, .35); put('impact', 54.0, .35)
put('reverse-whoosh', 56.3, .4); put('shimmer', 56.8, .55); put('impact', 56.95, .5)            # logo
# VO
for L in json.load(open('vo/vo.json')):
    x, sr = sf.read(L['file']); x = x if x.ndim == 1 else x.mean(1); a = int(L['start'] * SR); vo[a:a + len(x)] += x[:N - a]
env = np.convolve((np.abs(vo) > .02).astype(float), np.ones(int(.25 * SR)) / int(.25 * SR), 'same'); duck = 1 - .45 * np.clip(env * 3, 0, 1)
mus_n = mus * db(-16) / (np.sqrt(np.mean(mus ** 2)) + 1e-9) * .25
vo_n = vo * db(-6) / (np.sqrt(np.mean(vo[np.abs(vo) > .01] ** 2)) + 1e-9) * .25
mix = st(mus_n * duck) + fx * db(-13) * duck[:, None] + st(vo_n)
mix *= np.clip((DUR - T) / 1.0, 0, 1)[:, None]
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok')
