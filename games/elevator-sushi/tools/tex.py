"""源工程烘焙图、深度、贴图和订单图标压缩。"""
import json
import os
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
game = Path(__file__).resolve().parents[1]
src = game.parents[1] / 'build' / game.name / 'bake'
dest = game / 'minigame/assets'
for sub in ['tex','ui','env']:
    (dest/sub).mkdir(parents=True, exist_ok=True)

def read(file):
    return json.loads(file.read_text(encoding='utf8'))

def write(file, data):
    file.write_text(json.dumps(data, separators=(',', ':')), encoding='utf8')

meta = read(src/'env/meta.json')
data = read(src/'models/data.json')
info = {k:v for k,v in data.items() if k != 'pads'}
write(dest/'env/meta.json', {**meta,**info})
im = Image.open(src/'env/color.png').convert('RGB')
ppm = int(os.getenv('PPM','94'))
im = im.resize((32*ppm,35*ppm), Image.Resampling.LANCZOS)
im = im.filter(ImageFilter.UnsharpMask(radius=1, percent=35, threshold=3))
im.save(dest/'env/color.jpg', quality=int(os.getenv('QUALITY','84')), optimize=True)
dep = Image.open(src/'env/depth.png').convert('RGB')
dppm = int(os.getenv('DPPM','62'))
dep = np.asarray(dep.resize((32*dppm,35*dppm), Image.Resampling.NEAREST)).copy()
dep[:,:,1] &= 240
Image.fromarray(dep).save(dest/'env/depth.png', optimize=True)
sizes = {'hero':512,'hero1':1024,'hero2':192,'tuna':384,'packer':384,'packer1':128,'wheel':128,'wheel1':96,'sushi':256, 'cash':256}
for name in data['files']:
    im = Image.open(src/f'tex/{name}.png').convert('RGB')
    im.thumbnail((sizes.get(name,128),)*2,Image.Resampling.LANCZOS)
    im.save(dest/f'tex/{name}.jpg',quality=86 if name.startswith('hero') else 82,optimize=True)
for file in (src/'ui').glob('*.png'):
    im = Image.open(file).convert('RGBA')
    if file.stem in ('pad0','pad1','pad2','pad5'):
        # 价格实时更新，保留原白框、图标和钞票。
        clear = im.crop((880,540,881,541)).resize((497,250))
        im.paste(clear,(410,595))
    im.thumbnail((192,192),Image.Resampling.LANCZOS)
    im.quantize(128,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(dest/'ui'/file.name,optimize=True)
for sub in ['models','env','tex','ui','audio']:
    print(sub, sum(p.stat().st_size for p in (dest/sub).glob('*') if p.is_file()))
