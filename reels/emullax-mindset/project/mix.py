# EMULLAX MINDSET — epic trailer score, fully synthesized: sub drone, low "braam" brass, taiko hits on each panel, risers, clock ticks, logo sting.
import sys, numpy as np, soundfile as sf, subprocess
sys.path.insert(0, sys.argv[1]); from audio import SFX, filt, st, db, SR
DUR = 26.0; N = int(DUR * SR); T = np.arange(N) / SR; R = np.random.RandomState(3)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def tv(d): return np.arange(int(d * SR)) / SR
mus = np.zeros(N); fx = np.zeros((N, 2))
def addm(x, t, g=1.): a = int(t * SR); b = min(N, a + len(x)); mus[a:b] += x[:b - a] * g
def saw(f, q): return 2 * ((f * q) % 1) - 1
drone = sum(np.sin(2 * np.pi * hz(m) * T + m) * g for m, g in [(26, .7), (33, .3), (38, .15)])
lvl = np.interp(T, [0, .6, 7.3, 8.2, 8.4, 15.2, 16.1, 16.5, 21, 25, 26], [0, .45, .6, .2, .55, .75, .1, .4, .45, .35, 0]); mus += filt(drone, 'lowpass', 220, 2) * lvl
def braam(t, notes, d=3.2, g=.5):        # detuned saw brass, filter opens then closes
    q = tv(d); x = sum(saw(hz(m) * (1 + det), q) for m in notes for det in (-.004, 0, .005)); env = np.minimum(1, q / .08) * np.exp(-q * .9)
    x = filt(x * env, 'lowpass', 900, 2); addm(x * g / len(notes), t)
def taiko(t, g=1.):
    q = tv(.9); x = np.exp(-q * 7) * np.sin(2 * np.pi * (58 + 70 * np.exp(-q * 22)) * q) + np.exp(-q * 40) * filt(R.randn(len(q)), 'lowpass', 900, 2) * .4; addm(x * g, t)
for t0 in (0.6, 2.1, 3.6, 8.4, 9.9, 11.4): taiko(t0, .9); taiko(t0 + .42, .45)
braam(0.6, [38, 45, 50]); braam(8.4, [36, 43, 48], g=.6); braam(16.5, [38, 45, 50, 57], d=5, g=.7); braam(23.75, [38, 45, 50], d=2.4, g=.55)
# ostinato pulse building through act B (ticking tension)
t = 8.4
while t < 15.6: q = tv(.25); addm(np.exp(-q * 18) * np.sin(2 * np.pi * hz(50 + (7 if int((t - 8.4) / .4166) % 4 == 3 else 0)) * q) * .18 * np.interp(t, [8.4, 15.6], [.5, 1.2]), t); t += 60 / 144
# soft high pad under the statement
q = tv(6); addm(sum(np.sin(2 * np.pi * hz(m) * q) for m in (62, 69, 74)) * np.minimum(1, q / 1.5) * np.minimum(1, (6 - q) / 2) * .035, 19.8)
mus = filt(mus, 'lowpass', 6000, 2)
S = SFX(seed=33)
def put(kind, t, g=1., **kw):
    x, anc = S.make(kind, **kw); a = int((t - anc) * SR); a0 = max(0, a); b = min(N, a + len(x))
    if b > a0: fx[a0:b] += x[a0 - a:b - a] * g
put('boom', .6, .5)
for t0 in (.6, 2.1, 3.6, 8.4, 9.9, 11.4): put('swoosh-pass', t0 - .05, .25)
for i in range(8): put('tick', 2.4 + i * .5, .14)                     # patience: the clock
put('shimmer', 6.2, .35)                                               # liquidity sweep (3.6+2.6)
put('riser', 7.3, .45); put('reverse-whoosh', 7.9, .4); put('impact', 8.4, .55)
put('glitch', 9.3, .12); put('boom', 9.4, .3)                          # lightning
put('whoosh', 10.2, .35); put('impact', 10.4, .4)                      # execution burst
put('riser', 15.1, .5); put('reverse-whoosh', 15.9, .45); put('sub-drop', 16.45, .7); put('impact', 16.5, .6); put('shimmer', 17.2, .5)
put('impact', 23.8, .5); put('shimmer', 24.0, .3)
mix = st(mus) * db(-15) / (np.sqrt(np.mean(mus ** 2)) + 1e-9) * .25 + fx * db(-12)
mix *= np.clip((DUR - T) / 1.2, 0, 1)[:, None]
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok')
