# 冰材质贴图：四个通道（R 雾面、G 边缘遮罩、B 裂纹、A 白边）拆成 ice.png（RGB，没有透明通道）+ ice_a.png（灰度，白边）。
# 为什么拆：真机试玩环境解图片时把 RGB 预乘了透明度，ice.png 96% 的像素 A = 0，裂纹（B）、雾面（R）全成了 0，手机上冰挨锤不出裂纹（2026-12-02 用户指出）。
# 数据别放在透明通道里；带透明的贴图在着色器里只当透明度用。
# 用法：python -I games/icefish-tanghulu/tools/icetex.py <四通道 ice.png> （默认读 build/icefish-tanghulu/ice_rgba.png）
import os, sys
from PIL import Image
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(G, '..', '..', 'build', 'icefish-tanghulu', 'ice_rgba.png')
im = Image.open(src)
assert im.mode == 'RGBA', im.mode
r, g, b, a = im.split()
out = os.path.join(G, 'minigame', 'assets', 'tex')
Image.merge('RGB', (r, g, b)).save(os.path.join(out, 'ice.png'), optimize=True)
a.save(os.path.join(out, 'ice_a.png'), optimize=True)
for n in ('ice.png', 'ice_a.png'): print(n, os.path.getsize(os.path.join(out, n)))
