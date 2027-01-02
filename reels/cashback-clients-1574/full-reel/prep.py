# Assets + 28.5 s mix. Screenshot is physically cropped to status + paid amount only (no other columns enter the project).
import sys, pathlib, subprocess, numpy as np, soundfile as sf
from PIL import Image, ImageFilter
from scipy.signal import butter, sosfiltfilt
R = pathlib.Path(__file__).resolve().parents[3]; SR = 48000; DUR = 28.5; N = int(DUR * SR)
im = Image.open(sys.argv[1]).convert('RGB'); print('src', im.size)
c = im.crop((186, 2, 440, 1062)); c = c.resize((c.width * 4, c.height * 4), Image.LANCZOS).filter(ImageFilter.UnsharpMask(4, 90, 2)); c.save('assets/payouts_crop.png'); print('crop', c.size)
# brand background (BRAND.md)
y, x = np.mgrid[0:1920, 0:1080].astype(float); H = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], float)
stops = [(0, '#00051A'), (.30, '#00051A'), (.50, '#08163D'), (.72, '#1F4590'), (1, '#3D7EE1')]; p = y / 1919
bg = np.stack([np.interp(p, [s[0] for s in stops], [H(s[1])[k] for s in stops]) for k in range(3)], -1)
r = np.sqrt((x / (1080 * .8)) ** 2 + ((y - 1920) / (1920 * .38)) ** 2); a = (np.clip(1 - r / 1.05, 0, 1) ** 1.6)[..., None]
f = np.clip(r / .38, 0, 1)[..., None]; col = H('#93F9FF') * (1 - f) + H('#57A1EF') * f; bg = bg * (1 - a) + col * a
bg += np.random.default_rng(1).uniform(-1.2, 1.2, bg.shape)
Image.fromarray(np.clip(bg, 0, 255).astype('uint8')).save('assets/bg.png')
Image.open(R / 'brand/logo-gradient.png').save('assets/logo.png')
# voice: 3 phrases moved onto the storyboard; phrase 3 is 6% faster (pitch kept) so it ends before 8 s
subprocess.run('ffmpeg -v error -y -i assets/vo_take2.mp3 -ac 1 -ar 48000 renders/vo.wav', shell=True, check=True); v, _ = sf.read('renders/vo.wav')
def seg(a, b): s = v[int(a * SR):int(b * SR)].copy(); k = int(.012 * SR); s[:k] *= np.linspace(0, 1, k); s[-k:] *= np.linspace(1, 0, k); return s
sf.write('renders/l3.wav', seg(3.70, 7.43), SR); subprocess.run('ffmpeg -v error -y -i renders/l3.wav -af atempo=1.06 -ar 48000 renders/l3f.wav', shell=True, check=True)
vo = np.zeros(N)
def add(s, t): i = int(t * SR); n = min(len(s), N - i); vo[i:i + n] += s[:n]
add(seg(.02, 1.75), .57); add(seg(2.08, 3.45), 2.96); add(sf.read('renders/l3f.wav')[0], 4.30)
def lv(s): return s * 10 ** (-18 / 20) / np.sqrt(np.mean(s[np.abs(s) > .01] ** 2))
for a, b in ((.5, 2.5), (2.9, 4.29), (4.3, 8)): i, k = int(a * SR), int(b * SR); vo[i:k] = lv(vo[i:k])   # level each phrase
subprocess.run('ffmpeg -v error -y -i assets/vo_rest.mp3 -ac 1 -ar 48000 renders/rest.wav', shell=True, check=True); v, _ = sf.read('renders/rest.wav')
for a, b, off in ((4.02, 9.60, 4.92), (15.28, 18.40, -.66), (18.48, 23.30, -.66), (23.30, 26.30, -.32)): add(lv(seg(a, b)), a + off)
vo = sosfiltfilt(butter(2, 70, 'high', fs=SR, output='sos'), vo); vo *= 10 ** (-18 / 20) / np.sqrt(np.mean(vo[np.abs(vo) > 1e-3] ** 2))
fx = np.zeros((N, 2))
def put(n, t, g):
    d, r = sf.read(R / f'brand/sfx/{n}.wav', always_2d=True); ix = np.arange(0, len(d) - 1, r / SR); d = np.stack([np.interp(ix, np.arange(len(d)), d[:, k % d.shape[1]]) for k in range(2)], 1)
    i = int(t * SR); m = min(len(d), N - i); fx[i:i + m] += d[:m] * g
put('whoosh-low', 0, .7); put('pop-a', .08, .5)
for t in (.63, 1.59): put('send-pop', t, .4)
put('check', 1.30, .5); put('tap', 2.20, .5)
put('swoosh', 2.72, .5); put('thud', 3.04, .8); put('pop-b', 3.20, .4)
put('whoosh-low', 4.78, .7); put('roll', 5.02, .5); put('roll', 5.44, .5); put('thud', 6.0, 1); put('number-change', 6.0, .5); put('send-pop', 6.25, .5)
put('whoosh-low', 8.72, .6); put('tap', 9.32, .5); put('alert', 10.20, .35); put('send-pop', 11.32, .4)
put('swoosh', 12.25, .4); put('pop-a', 13.0, .5); put('check', 13.64, .6)
put('whoosh-low', 14.42, .5)
for i in range(15): put(['pop-a', 'pop-b', 'pop-c'][i % 3], 14.75 + i * .09, .25)
put('thud', 17.10, .7)
put('swoosh', 17.62, .45); put('send-pop', 17.90, .4); put('thud', 19.26, 1); put('number-change', 19.26, .5); put('tap', 20.22, .4); put('tap', 20.58, .3); put('roll', 21.10, .45); put('check', 21.74, .6)
put('whoosh-low', 22.72, .55); put('send-pop', 23.0, .4); put('pop-c', 23.36, .6); put('tap', 23.84, .4); put('swoosh', 25.75, .35); put('thud', 26.1, .7)
env = np.convolve(np.abs(vo), np.ones(1440) / 1440, 'same'); env /= env.max(); fx *= (1 - .35 * np.clip(env * 6, 0, 1))[:, None] * 10 ** (-11 / 20)
mix = vo[:, None] + fx; mix[-int(.15 * SR):] *= np.linspace(1, 0, int(.15 * SR))[:, None]; sf.write('renders/raw.wav', mix / np.abs(mix).max() * .9, SR)
subprocess.run('ffmpeg -v error -y -i renders/raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -t 28.5 assets/mix.wav', shell=True, check=True)
