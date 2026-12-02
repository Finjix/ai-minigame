# 贴图和底图：build/icefish-tanghulu/bake -> minigame/assets
#  · 主角 UV 烘焙图：没烘到的地方（透明）按最近的已烘像素往外扩 16 圈，存 jpg（接缝采样不出黑边）
#  · 底图颜色 -> jpg；深度按 4 的步长量化（约 1.1 厘米，PNG 小很多），B 通道：河面 128、水帘 255
#  · 地贴、气泡：PNG 原样缩到需要的大小
import os, json, numpy as np
from PIL import Image, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(H); R = os.path.dirname(os.path.dirname(G))
B = os.path.join(R, 'build', os.path.basename(G), 'bake'); A = os.path.join(G, 'minigame', 'assets')
def dilate(im, n=16):
    a = np.array(im.convert('RGBA')).astype(np.float32); rgb = a[..., :3] * (a[..., 3:] > 0); m = (a[..., 3] > 0).astype(np.float32)
    for _ in range(n):
        s = np.zeros_like(rgb); c = np.zeros_like(m)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            s += np.roll(np.roll(rgb * m[..., None], dy, 0), dx, 1); c += np.roll(np.roll(m, dy, 0), dx, 1)
        add = (m == 0) & (c > 0); rgb[add] = s[add] / c[add][:, None]; m[add] = 1
    return Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
os.makedirs(os.path.join(A, 'tex'), exist_ok=True); os.makedirs(os.path.join(A, 'env'), exist_ok=True); os.makedirs(os.path.join(A, 'ui'), exist_ok=True)
dilate(Image.open(os.path.join(B, 'chars', 'hero_uv.png'))).resize((512, 512), Image.LANCZOS).save(os.path.join(A, 'tex', 'hero.jpg'), quality=88)
# 底图
col = Image.open(os.path.join(B, 'env', 'color.png')).convert('RGB')
# 分块接缝检查：env.js 每块 1080×1920、四边各留 96，接缝在 888 列 / 1728 行的整数倍上。接缝处整行（列）平均亮度跳 2 级以上就是后期里有按屏幕位置变的效果（源工程调色的下半屏提亮），烘焙参数要关掉
ca = np.array(col).astype(np.float32)
rm, cm = ca.mean(axis=(1, 2)), ca.mean(axis=(0, 2))
for k, m, step in (('行', rm, 1728), ('列', cm, 888)):
    for y in range(step, len(m), step):
        j = abs(m[y] - m[y - 1]) - 0.5 * (abs(m[y - 1] - m[y - 2]) + abs(m[y + 1] - m[y]))
        if j > 2: print('警告：底图第 %d %s有分块接缝（亮度跳 %.1f）' % (y, k, j))
col.save(os.path.join(A, 'env', 'color.jpg'), quality=86, optimize=True, progressive=False)
d = np.array(Image.open(os.path.join(B, 'env', 'depth.png')).convert('RGB')).astype(np.int32)
v = d[..., 0] * 256 + d[..., 1]; v = (v // 4) * 4
f = np.array(Image.open(os.path.join(B, 'env', 'fall.png')).convert('L'))
out = np.zeros(d.shape, np.uint8); out[..., 0] = v >> 8; out[..., 1] = v & 255
out[..., 2] = np.where(f > 128, 255, np.where(d[..., 2] > 100, 128, 0))
Image.fromarray(out).save(os.path.join(A, 'env', 'depth.png'), optimize=True)
meta = json.load(open(os.path.join(B, 'env', 'meta.json'), encoding='utf-8'))
json.dump(meta, open(os.path.join(A, 'env', 'meta.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
# 地贴、气泡
for k, s in (('hammer100', 256), ('hammer500', 256), ('helper200', 256), ('dam1000', 256), ('dam1000g', 256), ('upglow', 256), ('fish', 256), ('steak', 256), ('deliver', 0), ('deliverOff', 0)):
    im = Image.open(os.path.join(B, 'props', 'decal_%s.png' % k)).convert('RGBA')
    if s: im = im.resize((s, s), Image.LANCZOS)
    else: im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS)
    im.save(os.path.join(A, 'tex', 'decal_%s.png' % k), optimize=True)
json.dump(json.load(open(os.path.join(B, 'props', 'decals.json'), encoding='utf-8')), open(os.path.join(A, 'tex', 'decals.json'), 'w', encoding='utf-8'), indent=1)
bub = Image.open(os.path.join(B, 'props', 'bubble.png')).convert('RGBA'); print('bubble', bub.size)
bub.save(os.path.join(R, 'build', os.path.basename(G), 'bubble_full.png'))
for root, _, fs in os.walk(A):
    for fn in fs: print(os.path.relpath(os.path.join(root, fn), A), os.path.getsize(os.path.join(root, fn)))
