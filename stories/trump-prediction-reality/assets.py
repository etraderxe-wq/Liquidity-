import sys
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter, ImageChops
src, out = sys.argv[1], sys.argv[2]
# --- map: crop away caption & bottom bar, desaturate, red-tint
m = Image.open(src).convert('RGB').crop((0,0,1320,1360))
g = ImageOps.grayscale(m); g = ImageOps.autocontrast(g, cutoff=2); g = ImageOps.invert(g)  # lines/labels bright on dark
g = g.resize((1080, int(1360*1080/1320)), Image.LANCZOS)
red = Image.merge('RGB', (g.point(lambda v: min(255,int(v*1.0))), g.point(lambda v:int(v*.18)), g.point(lambda v:int(v*.22))))
# glitch slices
import random; random.seed(4)
gl = red.copy()
for _ in range(14):
    y = random.randint(0, red.height-40); h = random.randint(6, 38); dx = random.randint(-60, 60)
    band = red.crop((0,y,1080,y+h)); gl.paste(band, (dx,y))
gl.save(f'{out}/map_bg.png')

# --- pixel flags: draw at small grid then upscale nearest
def pix(img, scale): return img.resize((img.width*scale, img.height*scale), Image.NEAREST)
W,H = 60,36
# Iran
ir = Image.new('RGB',(W,H)); d = ImageDraw.Draw(ir)
d.rectangle((0,0,W,11),fill=(35,159,64)); d.rectangle((0,12,W,23),fill=(245,245,245)); d.rectangle((0,24,W,H),fill=(218,0,0))
for x in range(1,W,3):  # takbir bands as pixel ticks
    d.point((x,11),fill=(245,245,245)); d.point((x,24),fill=(245,245,245))
# emblem (stylised, pixel)
c=(218,0,0); cx=30
for y in range(13,23): d.point((cx,y),fill=c)
for dx,ys in [(1,range(14,22)),(2,range(15,21)),(3,range(14,22)),(4,range(15,21))]:
    for y in ys:
        d.point((cx-dx,y),fill=c) if dx!=1 else None
        d.point((cx+dx,y),fill=c) if dx!=1 else None
d.point((cx-1,14),fill=c);d.point((cx+1,14),fill=c);d.point((cx-1,21),fill=c);d.point((cx+1,21),fill=c)
d.point((cx,12),fill=c)
pix(ir,7).save(f'{out}/flag_iran.png')
# Iraq
iq = Image.new('RGB',(W,H)); d = ImageDraw.Draw(iq)
d.rectangle((0,0,W,11),fill=(206,17,38)); d.rectangle((0,12,W,23),fill=(245,245,245)); d.rectangle((0,24,W,H),fill=(0,0,0))
# takbir in green: render text then pixelate
t = Image.new('L',(W*20,12*20),0); td = ImageDraw.Draw(t)
f = ImageFont.truetype('/home/user/Liquidity-/.claude/skills/emullax-carousel/assets/fonts/Tajawal-Black.ttf', 120)
from PIL import features
txt = 'الله أكبر'
kw = {'direction':'rtl','language':'ar'} if features.check('raqm') else {}
bb = td.textbbox((0,0),txt,font=f,**kw); tw,th = bb[2]-bb[0], bb[3]-bb[1]
td.text(((t.width-tw)/2-bb[0],(t.height-th)/2-bb[1]),txt,font=f,fill=255,**kw)
ts = t.resize((W,12),Image.BOX).point(lambda v:255 if v>60 else 0)
green = Image.new('RGB',(W,12),(0,122,61)); iq.paste(green,(0,12),ts)
pix(iq,7).save(f'{out}/flag_iraq.png')
print('raqm',features.check('raqm'))
