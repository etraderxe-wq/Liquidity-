# TOPSTEP 50K reel audio: deep cinematic score + subtle SFX (logo sting, counters, panel whooshes, chart ticks, target hit). All synthesized.
import sys, numpy as np, soundfile as sf, subprocess
sys.path.insert(0, sys.argv[1]); from audio import SFX, filt, st, db, SR
DUR = 40.0; N = int(DUR * SR); T = np.arange(N) / SR; R = np.random.RandomState(5)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def tv(d): return np.arange(int(d * SR)) / SR
mus = np.zeros(N); fx = np.zeros((N, 2))
def addm(x, t, g=1.): a = int(t * SR); b = min(N, a + len(x)); mus[a:b] += x[:b - a] * g
drone = sum(np.sin(2 * np.pi * hz(m) * T + m) * g for m, g in [(31, .6), (38, .3), (43, .18)])
lvl = np.interp(T, [0, 1.5, 7.5, 14.5, 22, 32.5, 36, 40], [.3, .45, .5, .55, .65, .6, .5, 0]); mus += filt(drone, 'lowpass', 280, 2) * lvl
spb = 60 / 90; t = 1.6
while t < 38.5:
    k = np.interp(t, [1.6, 7.5, 22, 32.5, 38.5], [.5, .65, .85, .55, .4]); q = tv(.35)
    addm(np.exp(-q * 13) * np.sin(2 * np.pi * (50 + 40 * np.exp(-q * 30)) * q) * .9 * k, t)
    if int(round((t - 1.6) / spb)) % 2: addm(np.exp(-q * 32) * filt(R.randn(len(q)), 'highpass', 6500, 2) * .06 * k, t)
    t += spb
for s, d, chord in [(1.6, 6.2, [55, 58, 62]), (7.5, 7.2, [51, 55, 58]), (14.5, 7.6, [53, 56, 60]), (22, 10.6, [55, 58, 62]), (32.5, 7.5, [51, 55, 58, 62])]:
    q = tv(d); e = np.minimum(1, q / 1.2) * np.minimum(1, (d - q) / 1.5); addm(sum(np.sin(2 * np.pi * hz(m) * q) for m in chord) * e * .05, s)
mus = filt(mus, 'lowpass', 5000, 2)
S = SFX(seed=11)
def put(kind, t, g=1., **kw):
    x, anc = S.make(kind, **kw); a = int((t - anc) * SR); a0 = max(0, a); b = min(N, a + len(x))
    if b > a0: fx[a0:b] += x[a0 - a:b - a] * g
put('reverse-whoosh', .1, .5); put('shimmer', .4, .5); put('impact', .55, .6)     # logo sting
put('swoosh-pass', 1.5, .4); put('impact', 1.9, .4)                                # title + balance
for i in range(14): put('tick', 1.9 + i * .09, .14)                                # balance counter
put('pop', 3.4, .4); put('pop', 4.2, .4)                                           # target / loss cards
put('swoosh-pass', 7.5, .35)
for i in range(6): put('tick', 8.4 + i * .62, .3)                                  # day rows
put('shimmer', 12.4, .45)                                                          # total reaches $3,000
put('swoosh-pass', 14.5, .35)
for i in range(4): put('tick', 15.0 + i * .35, .25)
put('pop', 16.7, .35); put('pop', 17.3, .35); put('pop', 18.5, .35)                # calculator lines
put('swoosh-pass', 22.0, .35)
for i in range(20): put('tick', 22.5 + i * .4, .09)                                # candles print
put('impact', 26.6, .45); put('whoosh', 27.4, .35); put('pop', 28.7, .35); put('pop', 29.0, .3); put('pop', 29.3, .3)
put('shimmer', 30.2, .5)                                                           # target hit
put('swoosh-pass', 32.5, .35); put('shimmer', 34.4, .4); put('impact', 35.6, .45); put('impact', 36.3, .45); put('reverse-whoosh', 37.0, .4); put('impact', 37.25, .55)
mix = st(mus) * db(-16) / (np.sqrt(np.mean(mus ** 2)) + 1e-9) * .25 + fx * db(-11)
mix *= np.clip((DUR - T) / 1.0, 0, 1)[:, None]
sf.write('renders/mix_raw.wav', (mix / (np.abs(mix).max() + 1e-9) * .9).astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'renders/mix_raw.wav', '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', '48000', 'renders/mix.wav'], check=True); print('ok')
