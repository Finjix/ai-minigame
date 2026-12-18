"""压缩 V72b 烘出的贴图、两块营地补丁与两条带子的局部深度。"""
from pathlib import Path
import os
import json
import cv2
import numpy as np
from PIL import Image

base = Path(__file__).resolve().parents[1]
bake = base.parents[1] / 'build' / base.name / 'bake'
source = Path(os.environ['TW_ROOT'])
out = base / 'minigame' / 'assets'
for d in ['tex','tiles','env']:
    (out/d).mkdir(parents=True,exist_ok=True)

def jpg(im,p,size,q=84):
    im.convert("RGB").resize(size,Image.Resampling.LANCZOS).save(p,quality=q,optimize=True)
    print(p.name,p.stat().st_size)

def material(name, paths, size, quality=84):
    im = Image.open(bake/(paths[0]+'.png')).convert('RGBA')
    for part in paths[1:]:
        im.alpha_composite(Image.open(bake/(part+'.png')).convert('RGBA'))
    raw=np.asarray(im)
    # UV 岛扩色，避免双线性过滤在边沿读到透明黑。
    a=(raw[:,:,3:4]>128).astype(np.float32)
    px=raw[:,:,:3].astype(np.float32)*a
    mean=px.sum((0,1))/np.maximum(a.sum(),1)
    for _ in range(10):
        cnt=cv2.blur(a,(3,3))[:,:,None]
        px=np.where(a>0,px,cv2.blur(px,(3,3))/np.maximum(cnt,.001))
        a=(cnt>0).astype(np.float32)
    rgb=np.clip(np.where(a>0,px,mean),0,255).astype(np.uint8)
    jpg(Image.fromarray(rgb),out/'tex'/(name+'.jpg'),(size,size),quality)

def terrain():
    env=bake/'env'
    meta=json.loads((env/'meta.json').read_text())
    details=json.loads((bake/'info.json').read_text())
    # 取动态货流所需的源工程轨迹，移除烘焙诊断统计。
    for k in ['road','belt','col','layer','size']:
        meta[k]=details[k]
    meta['actors']={k:[v['cm'],v['minY']] for k,v in details['dims'].items() if k in ['hero','chef','red']}
    meta['patches']={}
    # 坐标相对于 31 × 44 米的烘焙窗口（这里按每米 20 像素标示）。
    patches={'snow':(0,0,620,880,88,56),'yard':(70,208,518,598,76,48),
             'belt1':(163,361,262,432,96,64),'belt2':(228,457,340,542,96,64),
             'port':(0,209,620,880,56,36)}
    for name,(x,y,r,b,ppm,dppm) in patches.items():
        path='production' if name.startswith('belt') else name
        box=tuple(round(k*4.8) for k in (x,y,r,b))
        color=Image.open(env/(path+'.png')).convert('RGB').crop(box)
        dep=Image.open(env/(path+'_d.png')).convert('RGB').crop(box)
        if name=='yard':
            # 57 秒槽边正在闪红，底层使用未报警的水池。红光在运行时由库存决定。
            for layer,img in [('',color),('_d',dep)]:
                pix=np.array(img)
                old=np.array(Image.open(env/('snow'+layer+'.png')).convert('RGB').crop(box))
                mask=np.zeros(pix.shape[:2],np.uint8)
                pts=np.array([[80,363],[245,244],[304,283],[298,316],[211,389],[151,431],[86,416]],dtype=float)
                cv2.fillConvexPoly(mask,np.rint((pts-(x,y))*4.8).astype(np.int32),255)
                img.paste(Image.fromarray(old),(0,0),Image.fromarray(mask))
        def dims(scale):return (round((r-x)/20*scale),round((b-y)/20*scale))
        jpg(color,out/'env'/(name+'.jpg'),dims(ppm),82)
        data=np.array(dep.resize(dims(dppm),Image.Resampling.NEAREST))
        z=data[:,:,0].astype(np.int32)*256+data[:,:,1]
        z=np.clip(z//32*32+30,0,65535)
        data[:,:,0]=(z>>8).astype(np.uint8)
        data[:,:,1]=(z&255).astype(np.uint8)
        data[:,:,2]=0
        dst=out/'env'/(name+'.png')
        Image.fromarray(data).save(dst,optimize=True)
        print(dst.name,dst.stat().st_size)
        meta['patches'][name]=[x/620,1-b/880,(r-x)/620,(b-y)/880]
    (out/'env'/'meta.json').write_text(json.dumps(meta,separators=(',',':')),encoding='utf8')

if not os.environ.get('ENV_ONLY'):
    material('hero_body',['chars/hero_body','chars/hero_eye'],1024)
    material('hero_lan',['chars/hero_lan'],1280)
    material('chef',['chars/chef_body'],256)
    for i in (0,3):material('red_'+str(i),['chars/red_'+str(i)],384)
    for key,n in [('pack_food',256),('cash_bill',128),('fish_body',384)]:
        material(key,['props/'+key],n)
    for i,key in enumerate(('wood','steel','blue')):
        jpg(Image.open(source/'assets'/'wheel'/'tex'/(key+'.png')),out/'tex'/('rotor_'+str(i)+'.jpg'),(160,160))
    jpg(Image.open(source/'assets/dk/fight/jian_bc.png'),out/'tex/jian.jpg',(256,256))
    for p in [*(bake/'ui').glob('*.png'),bake/'env'/'food.png']:
        if p.stem=='belt2':continue
        edge=112 if p.stem in ['devil','food'] else 208
        tile=Image.open(p).convert('RGBA')
        tile.thumbnail((edge,edge),Image.Resampling.LANCZOS)
        tile.quantize(colors=128).save(out/'tiles'/p.name,optimize=True)
terrain()
