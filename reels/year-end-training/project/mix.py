# usage: python3 mix.py <engine motion dir>   → renders/mix_sfx.wav (voice + SFX) and renders/mix_music.wav (voice + SFX + bed)
# Voice: Ebrahim's own cloned voice (ElevenLabs voice "emullax"). SFX: ONLY the isolated originals in brand/sfx (CLAUDE.md).
import sys, json, subprocess, pathlib, numpy as np, soundfile as sf
sys.path.insert(0, sys.argv[1]); from audio import st, db, SR, vo_envelope
H = pathlib.Path(__file__).resolve().parent; LIB = H.parents[2] / 'brand' / 'sfx'; TL = json.load(open(H / 'timeline.json')); DUR = TL['duration']; N = int(DUR * SR); V0 = 2.7; (H / 'renders').mkdir(exist_ok=True)
W = lambda l, i: TL['vo'][l - 1]['words'][i]['s']
def dec(src, af, out, ch):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', af, '-ar', str(SR), '-ac', str(ch), str(H / 'renders' / out)], check=True); return sf.read(H / 'renders' / out, always_2d=True)[0]
v = dec(H / 'vo/voice_emullax.mp3', 'highpass=f=75,equalizer=f=250:t=q:w=1.2:g=-1.5,equalizer=f=3200:t=q:w=1.4:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140,loudnorm=I=-16:TP=-2:LRA=9', '_vo.wav', 1)[:, 0]
vo = np.zeros(N); a = int(V0 * SR); vo[a:a + len(v)] = v[:N - a]
fx = np.zeros((N, 2)); CUES = []
def put(name, t, g):   # g in dB (peak level, files are −1 dBFS)
    x, r = sf.read(LIB / f'{name}.wav', always_2d=True); idx = np.arange(0, len(x) - 1, r / SR); x = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in range(2)], 1)
    i = int(t * SR); e = min(N, i + len(x)); fx[i:e] += x[:e - i] * db(g); CUES.append((round(t, 2), name))
put('roll', .2, -13); put('lock', 1.0, -11); put('send-pop', 1.22, -11)          # hook: digit rolls, gets locked, advice line
put('whoosh-low', 2.5, -14); put('tap', W(1, 7), -17)                            # year chart in · level line
put('whoosh-low', 8.2, -15); put('lock', W(2, 7), -15)                           # rush to 2027 · paused
for i in range(5): put('tick', W(2, 12) + i * .16, -23)                          # training days light up
for n, t in (('pop-a', 15.42), ('pop-b', W(3, 3)), ('pop-c', W(3, 4)), ('pop-b', W(3, 5))): put(n, t, -18)   # chart day 1-4
put('thud', W(3, 6) + .1, -13)                                                   # ✕
put('swoosh', 18.1, -16); put('tap', W(4, 5), -16); put('tap', W(4, 7), -16)     # test → log → review
for i in range(2): put('check', W(4, 9) + i * .2, -16)
put('thud', W(4, 12), -13)                                                       # the slip
put('click-b', W(5, 6) + .1, -14); put('check', W(5, 10), -16); put('check', W(5, 13), -16)   # demo switch · two checks
for n, t in (('pop-a', W(6, 5)), ('pop-b', W(6, 6)), ('pop-c', W(6, 7))): put(n, t, -16)      # three steps
put('tap', W(7, 5), -17); put('whoosh-low', 43.0, -12); put('thud', 43.3, -13)   # comment field · logo
env = np.asarray(vo_envelope(vo)); env = np.clip(env / (env.max() + 1e-9), 0, 1)
m = dec(H / 'vo/music_bed.mp3', 'highpass=f=45,equalizer=f=2200:t=q:w=0.8:g=-4', '_mu.wav', 2)[:N]; m = np.pad(m, ((0, N - len(m)), (0, 0)))
T = np.arange(N) / SR; mus = m * (db(-5) * (1 - env) + db(-11) * env)[:, None] * (np.clip(T / 1.0, 0, 1) * np.clip((DUR - T) / 2.2, 0, 1))[:, None]
base = np.stack([vo, vo], 1) + fx
def rms(x, k): return 20 * np.log10(np.sqrt((x[k] ** 2).mean()) + 1e-9)
k = np.abs(vo) > .02; print('voice RMS %.1f · music under voice %.1f dB · sfx peak %.1f dBFS · %d cues' % (rms(vo, k), rms(mus, k), 20 * np.log10(np.abs(fx).max()), len(CUES)))
for name, x in (('sfx', base), ('music', base + mus)):
    x = x * np.clip((DUR - T) / .4, 0, 1)[:, None]; sf.write(H / 'renders/_x.wav', x.astype(np.float32), SR, subtype='FLOAT')
    p = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(H / 'renders/_x.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; j = json.loads(p[p.rindex('{'):])
    gain = -14 - float(j['input_i'])   # one static gain + transparent limiter → no pumping
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(H / 'renders/_x.wav'), '-af', f'volume={gain}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=60:level=0,aresample=48000', '-c:a', 'pcm_s24le', str(H / f'renders/mix_{name}.wav')], check=True)
