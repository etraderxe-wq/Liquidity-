# VO edit (pause cap + tempo) -> word-synced timeline.json for the motion engine
import json, soundfile as sf, subprocess
TEMPO = 1.14
subprocess.run(['ffmpeg','-v','error','-y','-i','vo/trim.wav','-af',f'atempo={TEMPO}','-ar','48000','vo/vo_full.wav'],check=True)
cuts = json.load(open('vo/cuts.json'))
def m(t):
    for s0, s1, p in cuts:
        if t <= s1: return (p + max(0, t - s0)) / TEMPO
    s0, s1, p = cuts[-1]; return (p + s1 - s0) / TEMPO
W = [l.rsplit(' ', 2) for l in open('vo/words_raw.txt').read().strip().split('\n')]
W = [(w, float(s), float(e)) for w, s, e in W if not w.startswith('[')]
ends = ['فيها.','التشتت.','فقط:','Structure.','ICT.','أساسي.','واحد.','جدامي.','السوق؟','واحد.','يديدة.','غلط.','أقصى.','الشارت.','A+.','أتداول.','العكس.','بيكاسو!','الجودة.','بانضباط.']
lines = []; cur = []; k = 0
for w, s, e in W:
    cur.append({'w': w, 's': round(m(s), 3), 'e': round(m(e), 3)})
    if k < len(ends) and w == ends[k]: lines.append(cur); cur = []; k += 1
assert not cur and len(lines) == 20
vo = [{'id': f'l{i+1}', 'text': ' '.join(x['w'] for x in L), 'start': L[0]['s'], 'end': L[-1]['e'], 'words': L} for i, L in enumerate(lines)]
dur_vo = sf.info('vo/vo_full.wav').duration
groups = [('s1',[1,2]),('s2',[3,4,5,6]),('s3',[7,8,9]),('s4',[10,11,12]),('s5',[13,14]),('s6',[15,16]),('s7',[17,18]),('s8',[19,20])]
starts = [0.0] + [round(vo[g[1][0]-1]['start'] - .25, 3) for g in groups[1:]]
starts[5] = round(vo[14]['words'][2]['s'] - .35, 3)   # hold TRADING SESSION CLOSED a bit longer
END = round(dur_vo + 2.8, 2)
tr = {'s2':{'type':'push','dur':.5,'dir':'up','ease':'expoInOut'},'s3':{'type':'wipe','dur':.5,'dir':'rtl'},'s4':{'type':'zoom','dur':.5},'s5':{'type':'push','dur':.5,'dir':'left','ease':'expoInOut'},
      's6':{'type':'crossfade','dur':.5},'s7':{'type':'glitch','dur':.4},'s8':{'type':'cut','dur':0}}
scenes = []
for i, (sid, ls) in enumerate(groups):
    sc = {'id': sid, 'file': f'scenes/{sid}.js', 'start': starts[i], 'end': starts[i+1] if i+1 < len(starts) else END, 'lines': [f'l{j}' for j in ls]}
    if sid in tr: sc['transition'] = tr[sid]
    scenes.append(sc)
bpm = 90; beats = [round(i*60/bpm, 4) for i in range(int(END*bpm/60)+1)]
json.dump({'fps':60,'width':1080,'height':1920,'duration':END,'bpm':bpm,'beatsPerBar':4,'beatOffset':0,'beats':beats,'bars':beats[::4],'sections':[],'scenes':scenes,'vo':vo},
          open('timeline.json','w'), ensure_ascii=False, indent=1)
print('vo', round(dur_vo, 2), 'END', END); [print(s['id'], s['start'], s['end']) for s in scenes]
for L in vo: print(L['id'], L['start'], L['end'], L['text'][:40])
