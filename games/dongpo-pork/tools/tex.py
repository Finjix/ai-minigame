# 底图和贴图：build/dongpo-pork/bake -> minigame/assets（python tex.py 14 → 有食堂版 games/dongpo-pork，15 → 无食堂版 games/dongpo-pork-nohall）
#  · 底图：开场那一帧（a14 / a15，128 像素/米）缩到 80 像素/米存 jpg；深度最近邻缩到 64 像素/米、按 32 的步长（约 6 厘米）量化存 png；镜头到不了的地方抹平
#  · 解锁补丁：后期那一帧（b14 / b15：8 个灶全点着、砍树机升级过、传送带架好）和开场逐像素比，变了的像素按世界坐标分给
#    g1（4–7 号灶）、g2（0–3 号灶）、mill（砍树机）、conv（传送带），每块裁出来拼进一张补丁图集（颜色 jpg + 深度 png，深度图 B 通道是羽化过的遮罩），
#    游戏里买下对应地块时底图那一块淡入换成后期的样子
#  · 主角 / 顾客 UV 烘焙图：没烘到的地方往外扩 16 圈存 jpg；地块贴图：深色圆角底 + 白框 + 源工程的图标 + 价格
import os, sys, json, numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageFont
V = sys.argv[1] if len(sys.argv) > 1 else '14'
H = os.path.dirname(os.path.abspath(__file__)); G0 = os.path.dirname(H); R = os.path.dirname(os.path.dirname(G0))
B = os.path.join(R, 'build', 'dongpo-pork', 'bake')
GAME = os.path.join(R, 'games', 'dongpo-pork' if V == '14' else 'dongpo-pork-nohall'); A = os.path.join(GAME, 'minigame', 'assets')
for d in ('env', 'tex', 'ui'): os.makedirs(os.path.join(A, d), exist_ok=True)
PPM = 112   # 颜色图每米像素（手机 1080 宽、镜头横 7.6 米约 142 像素/米：80 时放大 1.8 倍发糊，112 接近 1:1.3）
PPM_PATCH = 80   # 解锁补丁图集每米像素（着色器按 uv 取，和颜色图不用一样）
meta = json.load(open(os.path.join(B, 'a' + V, 'meta.json'), encoding='utf-8'))
W0, H0 = meta['fullW'], meta['fullH']; k = PPM / meta['ppm']; W1, H1 = round(W0 * k), round(H0 * k)
def dep16(p): d = np.array(Image.open(p).convert('RGB')).astype(np.int32); return d[..., 0] * 256 + d[..., 1]
ca = Image.open(os.path.join(B, 'a' + V, 'color.png')).convert('RGB'); cb = Image.open(os.path.join(B, 'b' + V, 'color.png')).convert('RGB')
da = dep16(os.path.join(B, 'a' + V, 'depth.png')); db = dep16(os.path.join(B, 'b' + V, 'depth.png'))
# 镜头到不了的地方抹平（省包）：主角只在可走区域里，镜头窗口（横 VIEW_M 米，竖按最高 9:21 的屏）跟着他，
# 窗口能扫到的范围 = 可走区域四角投到大图上的菱形 ⊕ 窗口矩形（凸包），外面颜色填平、深度填最远，jpg / png 压下来几乎不占地方
VIEW_M, ASPECT, WALK, MARG = 7.6, 2.34, (-3.75, 5.3, -8.85, 0.02), 48   # VIEW_M 同 src/world.js，WALK 同 config.js 的 L.walk
_L, _F, _R, _U = (np.array(meta[x]) for x in ('L', 'F', 'R', 'U')); _cam = _L - _F * meta['D']
def bigPx(x, y, z):
    r = np.array([x, y, z]) - _cam; vz = r @ _F; qx = (r @ _R) * meta['D'] / vz; qy = (r @ _U) * meta['D'] / vz
    return ((qx / meta['Wm'] + 0.5) * W1, (0.5 - qy / meta['Hm']) * H1)
ww = VIEW_M * PPM / 2 + MARG; hh = VIEW_M * PPM * ASPECT * 0.52 + MARG
pts = [bigPx(x, 0.8, z) for x in WALK[:2] for z in WALK[2:]]
hull = []
for (px, py) in pts:
    for sx in (-1, 1):
        for sy in (-1, 1): hull.append((px + sx * ww, py + sy * hh))
def convex(ps):
    ps = sorted(set(ps)); cr = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); lo, up = [], []
    for q in ps:
        while len(lo) > 1 and cr(lo[-2], lo[-1], q) <= 0: lo.pop()
        lo.append(q)
    for q in reversed(ps):
        while len(up) > 1 and cr(up[-2], up[-1], q) <= 0: up.pop()
        up.append(q)
    return lo[:-1] + up[:-1]
mk = Image.new('L', (W1, H1), 0); ImageDraw.Draw(mk).polygon(convex(hull), fill=255); SEEN = np.array(mk) > 0
print('镜头扫得到', round(SEEN.mean() * 100), '%')
c1 = np.array(ca.resize((W1, H1), Image.LANCZOS)); c1[~SEEN] = (176, 178, 182)
Image.fromarray(c1).save(os.path.join(A, 'env', 'color.jpg'), quality=76, optimize=True)
def depPng(v, path, alpha=None):   # 步长 32 ≈ 6 厘米（远相机 D 3000，近远 120 米分 65536 级）
    v = (v // 32) * 32; out = np.zeros(v.shape + (3,), np.uint8); out[..., 0] = v >> 8; out[..., 1] = v & 255
    if alpha is not None: out[..., 2] = alpha
    Image.fromarray(out).save(path, optimize=True)
iy = (np.arange(H1) * H0 / H1 + 0.5 * H0 / H1).astype(int); ix = (np.arange(W1) * W0 / W1 + 0.5 * W0 / W1).astype(int)
d1 = da[iy][:, ix].copy(); d1[~SEEN] = 65535
# 深度图比颜色图再小一档（64 像素/米）：着色器按 uv 取，分辨率不用和颜色图一样；省 280 KB
DPPM = 64; W2, H2 = round(W0 * DPPM / meta['ppm']), round(H0 * DPPM / meta['ppm'])
jy = (np.arange(H2) * H1 / H2 + 0.5 * H1 / H2).astype(int); jx = (np.arange(W2) * W1 / W2 + 0.5 * W1 / W2).astype(int)
depPng(d1[jy][:, jx], os.path.join(A, 'env', 'depth.png'))
# ---- 每个像素的世界坐标（烘焙相机的射线 + 视深）
Lk, F, Rv, U = (np.array(meta[x]) for x in ('L', 'F', 'R', 'U')); D, near, far = meta['D'], meta['near'], meta['far']
cam = Lk - F * D
yy, xx = np.mgrid[0:H0, 0:W0].astype(np.float32)
vz = near + (da / 65535.0) * (far - near)
qx = ((xx + 0.5) / W0 - 0.5) * meta['Wm']; qy = (0.5 - (yy + 0.5) / H0) * meta['Hm']
P = [cam[i] + (Rv[i] * qx + U[i] * qy) * (vz / D) + F[i] * vz for i in range(3)]
X, Y, Z = P
diff = (np.abs(np.array(ca).astype(int) - np.array(cb).astype(int)).sum(2) > 30) | (np.abs(da - db) > 150)
tray = np.hypot(X + 3.2, Z + 6.7) < 2.05
GROUPS = {
    'g1': (Z < -8.35) & (X > -1.9) & (X < 2.6),
    'g2': (Z < -8.35) & (X > -6.2) & (X <= -1.9),
    'mill': (X > 1.3) & (X < 5.4) & (Z > -7.2) & (Z < -3.0),
    'conv': (X > -3.6) & (X < -2.0) & (Z > -5.9) & (Z < -3.0) & ~tray,
}
atlas_c, atlas_d, rects = [], [], {}
for g, m in GROUPS.items():
    mm = diff & m & (da < 65000)
    if mm.sum() < 50: print('补丁', g, '没有变化'); continue
    ys, xs = np.nonzero(mm); pad = 14
    x0, x1, y0, y1 = max(0, xs.min() - pad), min(W0, xs.max() + pad + 1), max(0, ys.min() - pad), min(H0, ys.max() + pad + 1)
    # 遮罩：变了的像素膨胀几圈再羽化（边上和开场那张渐变过去）
    mi = Image.fromarray((mm[y0:y1, x0:x1] * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4))
    kp = PPM_PATCH / meta['ppm']; w, h = round((x1 - x0) * kp), round((y1 - y0) * kp)
    c = cb.crop((x0, y0, x1, y1)).resize((w, h), Image.LANCZOS)
    sy = (np.arange(h) * (y1 - y0) / h).astype(int) + y0; sx = (np.arange(w) * (x1 - x0) / w).astype(int) + x0
    d = db[sy][:, sx]; a = np.array(mi.resize((w, h), Image.LANCZOS))
    rects[g] = {'big': [x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k]}; atlas_c.append((g, c, d, a))
    print('补丁', g, (x0, y0, x1, y1), '→', (w, h), '变化像素', int(mm.sum()))
# 横着排成一行（几块都不大）
AW = sum(c.width for _, c, _, _ in atlas_c) + 4 * len(atlas_c); AH = max(c.height for _, c, _, _ in atlas_c)
ac = Image.new('RGB', (AW, AH)); ad = np.zeros((AH, AW), np.int32); aa = np.zeros((AH, AW), np.uint8); x = 0
for g, c, d, a in atlas_c:
    ac.paste(c, (x, 0)); ad[:c.height, x:x + c.width] = d; aa[:c.height, x:x + c.width] = a
    rects[g]['atlas'] = [x, 0, c.width, c.height]; x += c.width + 4
ac.save(os.path.join(A, 'env', 'patch.jpg'), quality=80, optimize=True)
# 补丁的深度 + 遮罩缩到一半（着色器按 uv 取，遮罩本来就羽化过；137 → 约 50 KB，给人群新种类腾地方）
aa2 = np.array(Image.fromarray(aa).resize((AW // 2, AH // 2), Image.BILINEAR))
depPng(ad[0:AH // 2 * 2:2, 0:AW // 2 * 2:2], os.path.join(A, 'env', 'patch.png'), aa2)
meta1 = dict(meta); meta1.update(fullW=W1, fullH=H1, ppm=PPM, patch={'size': [AW, AH], 'rects': rects})
json.dump(meta1, open(os.path.join(A, 'env', 'meta.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
# ---- 人物贴图
def dilate(im, n=16):
    a = np.array(im.convert('RGBA')).astype(np.float32); rgb = a[..., :3] * (a[..., 3:] > 0); m = (a[..., 3] > 0).astype(np.float32)
    for _ in range(n):
        s = np.zeros_like(rgb); c = np.zeros_like(m)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            s += np.roll(np.roll(rgb * m[..., None], dy, 0), dx, 1); c += np.roll(np.roll(m, dy, 0), dx, 1)
        add = (m == 0) & (c > 0); rgb[add] = s[add] / c[add][:, None]; m[add] = 1
    return Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
# 人群另外四种（针织帽男、皮衣男、兜帽女、棉服男 2；只有人群用、离得远）：256 就够
for n, s in (('hero', 1024), ('hood_m', 512), ('res_f', 512), ('knit_m', 256), ('bare_m', 256), ('hood_f', 256), ('res_m2', 256)):
    dilate(Image.open(os.path.join(B, 'chars', n + '_uv.png'))).resize((s, s), Image.LANCZOS).save(os.path.join(A, 'tex', n + '.jpg'), quality=84 if s > 256 else 80)
# ---- 地块贴图（源工程 ui.js 的四层：底板 ui0 染 #10161e × 0.74、白色圆角框 ui1、图标 ui2 / ui6 / ui10、价格字）。价格自己写（同一张字图在源工程里会重画）
UI = os.path.join(B, 'ui')
font = ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf', 142)
def layer(n, S=500): return Image.open(os.path.join(UI, n + '.png')).convert('RGBA').resize((S, S), Image.LANCZOS)
def tile(base, frame, icon, price, out, art=None, tint=(16, 22, 30)):
    S = 500; im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    ba = np.array(layer(base)); ba[..., :3] = tint; ba[..., 3] = (ba[..., 3] * 0.74).astype(np.uint8); im.alpha_composite(Image.fromarray(ba))
    im.alpha_composite(layer(frame))
    if art: im.alpha_composite(layer(art))
    else:
        im.alpha_composite(layer(icon))
        d = ImageDraw.Draw(im); d.text((340, 292), str(price), font=font, fill=(255, 255, 255, 255), anchor='mm', stroke_width=5, stroke_fill=(16, 12, 10, 255))
    im.resize((384, 384), Image.LANCZOS).quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(os.path.join(A, 'tex', out), optimize=True)   # 256 色调色板 + 透明：看不出差别，五张 192 → 40 KB
tile('ui0', 'ui1', 'ui2', 36, 'tile_g1.png')
tile('ui0', 'ui1', 'ui2', 84, 'tile_g2.png')
tile('ui4', 'ui5', 'ui6', 58, 'tile_conv.png')
tile('ui8', 'ui9', 'ui10', 44, 'tile_mill.png')
tile('ui15', 'ui16', None, 126, 'tile_hire.png', art='ui17')
PT = os.path.join(R, 'build', 'dongpo-pork', 'proptex')
for fn in (os.listdir(PT) if os.path.isdir(PT) else []):
    im = Image.open(os.path.join(PT, fn)).convert('RGB'); im.thumbnail((256, 256), Image.LANCZOS); im.save(os.path.join(A, 'tex', 'prop_' + fn[:-4] + '.jpg'), quality=86)
# 头顶表情（源工程 ui.js 的怒标、笑脸）、灶后横幅（源工程画布贴图被缩成了 1024 方，拉回 1536:320）
for n, f in (('ui12', 'emo_ang.png'), ('ui13', 'emo_smile.png')):
    im = Image.open(os.path.join(UI, n + '.png')).convert('RGBA'); im.crop(im.getbbox()).resize((128, 128), Image.LANCZOS).save(os.path.join(A, 'ui', f), optimize=True)
# 灶后红底「砂锅东坡肉」横幅：照源工程 world.js（2215 行起，第四版 BN1）的画布画法用 PIL 重画（原来从页面导出的那张拿错成了人物贴图）。
# 1536 × 320：红底 #9c271c、2.5 个波的布褶明暗、700 个斑、白字 #efe9df 加深色描边、划痕、上沿积雪、下沿脏
def _hash(x): return (np.sin(x * 12.9898) * 43758.5453) % 1.0
def banner():
    w, h = 1536, 320
    im = Image.new('RGBA', (w, h), (0x9c, 0x27, 0x1c, 255)); ov = Image.new('RGBA', (w, h)); g = ImageDraw.Draw(ov)
    for x in range(0, w, 4):
        u = x / w; f = 0.5 + 0.5 * np.sin(6.283 * 2.5 * u + 0.7 + 1.571)
        g.rectangle([x, 0, x + 3, h], fill=(20, 4, 3, int(255 * (0.1 * f + 0.05 * (1 - np.sin(np.pi * u))))))
    im = Image.alpha_composite(im, ov); ov = Image.new('RGBA', (w, h)); g = ImageDraw.Draw(ov)
    for i in range(700):
        r = 8 + _hash(i * 3.1) * 46; c = (38, 12, 10) if _hash(i * 4.3) < 0.55 else (150, 62, 48)
        cx, cy = _hash(i * 1.3) * w, _hash(i * 2.7) * h; g.ellipse([cx - r, cy - r, cx + r, cy + r], fill=c + (int(255 * (0.04 + _hash(i * 5.9) * 0.08) * 0.5),))
    im = Image.alpha_composite(im, ov); g = ImageDraw.Draw(im)
    font = ImageFont.truetype('C:/Windows/Fonts/msyhbd.ttc', round(h * 0.7))
    for k, ch in enumerate('砂锅东坡肉'):
        xy = (w * (0.14 + 0.18 * k), h * 0.54 + (_hash(k * 7.1) - 0.5) * 10)
        g.text(xy, ch, font=font, anchor='mm', fill=(0xef, 0xe9, 0xdf), stroke_width=round(h * 0.035), stroke_fill=(0x2a, 0x0b, 0x08))
    ov = Image.new('RGBA', (w, h)); g = ImageDraw.Draw(ov)
    for i in range(160):
        x, y = _hash(i * 8.3) * w, _hash(i * 9.1) * h; g.rectangle([x, y, x + 2 + _hash(i * 1.9) * 26, y + 1 + _hash(i * 2.3) * 4], fill=(30, 10, 8, int(255 * (0.05 + _hash(i * 6.7) * 0.1))))
    for y in range(round(h * 0.16)): g.line([(0, y), (w, y)], fill=(236, 240, 244, int(255 * 0.92 * (1 - y / (h * 0.16)))))
    for y in range(round(h * 0.86), h): g.line([(0, y), (w, y)], fill=(25, 8, 6, int(255 * 0.55 * (y - h * 0.86) / (h * 0.14))))
    return Image.alpha_composite(im, ov).convert('RGB')
banner().resize((1024, 214), Image.LANCZOS).save(os.path.join(A, 'tex', 'banner.jpg'), quality=80)
for root, _, fs in os.walk(A):
    for fn in fs: print(os.path.relpath(os.path.join(root, fn), A), os.path.getsize(os.path.join(root, fn)))
