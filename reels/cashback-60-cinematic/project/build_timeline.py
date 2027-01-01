# word timings (ElevenLabs alignment of his cloned voice) -> timeline.json
import json, soundfile as sf
W = [l.rsplit(' ', 2) for l in open('vo/words_raw.txt').read().strip().split('\n')]
W = [{'w': w, 's': float(s), 'e': float(e)} for w, s, e in W]
ends = ['المخاطرة…', 'العمولة؟', 'المعادلة.', 'عمولتي.', 'وكالتي.', 'بحسابك.', 'استراتيجيتك.', 'الحالية.', 'التفاصيل.']
lines = []; cur = []; k = 0
for w in W:
    cur.append(w)
    if k < len(ends) and w['w'] == ends[k]: lines.append(cur); cur = []; k += 1
assert not cur and len(lines) == 9
vo = [{'id': f'l{i+1}', 'text': ' '.join(x['w'] for x in L), 'start': L[0]['s'], 'end': L[-1]['e'], 'words': L} for i, L in enumerate(lines)]
END = 30.0
cuts = [('s1', 0), ('s2', 3.86), ('s3', 5.8), ('s4', 10.42), ('s5', 13.86), ('s6', 17.8), ('s7', 20.36), ('s8', 23.38)]
tr = {'s2': {'type': 'cut', 'dur': 0}, 's3': {'type': 'flash', 'dur': .35}, 's4': {'type': 'crossfade', 'dur': .5}, 's5': {'type': 'push', 'dur': .45, 'dir': 'left', 'ease': 'expoInOut'},
      's6': {'type': 'zoom', 'dur': .4}, 's7': {'type': 'push', 'dur': .45, 'dir': 'up', 'ease': 'expoInOut'}, 's8': {'type': 'wipe', 'dur': .45, 'dir': 'rtl'}}
sc = []
for i, (sid, st) in enumerate(cuts):
    s = {'id': sid, 'file': f'scenes/{sid}.js', 'start': st, 'end': cuts[i+1][1] if i + 1 < len(cuts) else END, 'lines': []}
    if sid in tr: s['transition'] = tr[sid]
    sc.append(s)
bpm = 80; beats = [round(i * 60 / bpm, 4) for i in range(int(END * bpm / 60) + 1)]
json.dump({'fps': 30, 'width': 1080, 'height': 1920, 'duration': END, 'bpm': bpm, 'beatsPerBar': 4, 'beatOffset': 0, 'beats': beats, 'bars': beats[::4], 'sections': [], 'scenes': sc, 'vo': vo},
          open('timeline.json', 'w'), ensure_ascii=False, indent=1)
for L in vo: print(L['id'], L['start'], L['end'], L['text'])
