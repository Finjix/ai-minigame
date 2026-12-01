# 声音：从源工程的音效库（声音/音效源，成片混音用的原文件）按它自己的处理参数（声音/音效对照表.csv：起点 ss、截长 cap、淡入 fi、淡出 fo、高通 hp、低通 lp、增益 g）
# 剪成一个个片段，拼成 minigame/assets/audio/sfx.mp3 + audio.json；配乐取糖葫芦版进片的 tgA（成片片秒 t 放原曲 t + 6.03 秒），结束音沿用已交付游戏的 endcard.mp3。
# 用法：python -I games/icefish-tanghulu/tools/sfx.py   （要 ffmpeg）
import csv, json, os, re, subprocess, tempfile, shutil
H = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(H); R = os.path.dirname(os.path.dirname(G))
SRC = os.environ.get('SRC_ROOT', 'D:/GOF3D9435_瀑布捕鱼_工程包_1130')
OUT = os.path.join(G, 'minigame', 'assets', 'audio'); os.makedirs(OUT, exist_ok=True)
rows = {}
for x in csv.DictReader(open(os.path.join(SRC, '声音', '音效对照表.csv'), encoding='utf-8-sig')):
    rows.setdefault(x['类别'], x)
# 游戏里的名字 → 源工程的类别（第一条变体）；extra：额外增益（dB）
CLIPS = {
    'hit': ('hit', 0), 'hitG': ('hit_g', 0), 'crack': ('burst_s', 0), 'crackG': ('burst_g', 0),
    'ding': ('reward', 0), 'dingG': ('reward_g', 0), 'back': ('item_back', 2), 'whoosh': ('fly', 4),
    'drop': ('tg_in', 0), 'tick': ('tg_stab', 0), 'brewA': ('tg_out', 0), 'pop': ('tg_pick', 2), 'box': ('serve', 4),
    'coin': ('bill_drop', 0), 'coinPick': ('bill_pick', 0), 'pay': ('coin_in', 0), 'bell': ('upgrade', 0), 'full': ('reward_g', -2),
    'served': ('v_cheer_m', 0), 'served2': ('v_cheer_f', 0), 'crowd': ('v_crowd', 0),
    'wet': ('splash_mid', -3), 'wood': ('stake', 0), 'warn': ('clank', -2), 'swing': ('@spin/axe_spin_loop_1.wav', 0), 'fall': ('fall_whoosh', 0),
}
def params(s):
    d = {}
    for k, v in re.findall(r'\b(ss|cap|fi|fo|hp|lp|st)\s*=\s*(-?[\d.]+)', s): d[k] = float(v)
    return d
def gain(note):
    m = re.search(r'\bg\s*=\s*(-?[\d.]+)', note); return float(m.group(1)) if m else 0.0
tmp = tempfile.mkdtemp()
segs, clips, t = [], {}, 0.1
for name, (cat, extra) in CLIPS.items():
    # 「锤圈呼」那条的类别名在对照表里是坏字符，按文件取（参数照表：hp=250, lp=9000）
    r = {'源文件': '音效源/' + cat[1:], '处理参数': 'hp=250, lp=9000', '备注': 'g=-6'} if cat.startswith('@') else rows[cat]
    src = os.path.join(SRC, '声音', r['源文件'].replace('/', os.sep)); p = params(r['处理参数'])
    g = gain(r['备注']) + extra
    m = re.search(r'整体再\s*(-?[\d.]+)\s*dB', r['处理参数'])
    if m: g += float(m.group(1))
    if name == 'swing': p['cap'] = 0.38; p['fo'] = 0.08; g = -6
    af = []
    if 'hp' in p: af.append('highpass=f=%g' % p['hp'])
    if 'lp' in p: af.append('lowpass=f=%g' % p['lp'])
    if 'st' in p: af.append('asetrate=44100*%g,aresample=44100' % (2 ** (p['st'] / 1200)))
    af.append('volume=%gdB' % g)
    cap = p.get('cap', 1.2)
    if 'fi' in p: af.append('afade=t=in:d=%g' % p['fi'])
    af.append('afade=t=out:st=%g:d=%g' % (max(0, cap - p.get('fo', 0.05)), p.get('fo', 0.05)))
    o = os.path.join(tmp, name + '.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(p.get('ss', 0)), '-t', str(cap), '-i', src, '-af', ','.join(af), '-ac', '1', '-ar', '44100', o], check=True)
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o], capture_output=True, text=True).stdout)
    clips[name] = [round(t, 5), round(dur, 5), 0]; segs.append(o); t += dur + 0.12
# 拼起来：每段之间垫 0.12 秒静音
lst = os.path.join(tmp, 'list.txt'); sil = os.path.join(tmp, 'sil.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.12', sil], check=True)
sil0 = os.path.join(tmp, 'sil0.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.1', sil0], check=True)
with open(lst, 'w', encoding='utf-8') as f:
    f.write("file '%s'\n" % sil0.replace('\\', '/'))
    for s in segs: f.write("file '%s'\nfile '%s'\n" % (s.replace('\\', '/'), sil.replace('\\', '/')))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ac', '1', '-ar', '44100', '-b:a', '96k', os.path.join(OUT, 'sfx.mp3')], check=True)
# 配乐：tgA 原曲 6.03 秒起（成片第 0 秒）取 32 秒，最后 0.6 秒淡出，循环 0.05–31.3
BGM_LEN = 32.0
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '6.03', '-t', str(BGM_LEN), '-i', os.path.join(SRC, '声音', '配乐', '糖葫芦版_进片_tgA.wav'), '-af', 'volume=-4dB,afade=t=out:st=%g:d=0.6' % (BGM_LEN - 0.6), '-ac', '1', '-ar', '44100', '-b:a', '80k', os.path.join(OUT, 'bgm.mp3')], check=True)
shutil.copy(os.path.join(R, 'games', 'waterfall-fishing-sushi', 'minigame', 'assets', 'audio', 'endcard.mp3'), os.path.join(OUT, 'endcard.mp3'))
info = {'sr': 44100, 'clips': clips, 'sfxLen': round(t, 5), 'loop': [0.05, BGM_LEN - 0.7], 'bgmLen': BGM_LEN, 'endLen': 2.75,
        'bgmSrc': '糖葫芦版成片配乐 tgA（源工程 声音/配乐/糖葫芦版_进片_tgA.wav，成片第 0 秒 = 原曲 6.03 秒，取 32 秒、降 4 dB）'}
json.dump(info, open(os.path.join(OUT, 'audio.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
shutil.rmtree(tmp)
for f in os.listdir(OUT): print(f, os.path.getsize(os.path.join(OUT, f)))
