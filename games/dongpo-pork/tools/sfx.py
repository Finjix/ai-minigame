# 声音：素材包 音频/D14_有食堂（或 D15_无食堂）/sfx 里成片混音用的原文件，按 events.csv 的用途挑出来，每条峰值归一到 -4 dBFS（游戏里用 play 的 vol 配比），
# 拼成 minigame/assets/audio/sfx.mp3 + audio.json；配乐 = 成片配乐 music.wav 前 30 秒 + 人群嘈杂底 + 风雪底；结束音沿用已交付游戏的 endcard.mp3。
# 用法：python -I games/dongpo-pork/tools/sfx.py 14|15   （要 ffmpeg）
import json, os, re, subprocess, tempfile, shutil, sys
V = sys.argv[1] if len(sys.argv) > 1 else '14'
H = os.path.dirname(os.path.abspath(__file__)); G0 = os.path.dirname(H); R = os.path.dirname(os.path.dirname(G0))
PK = os.environ.get('PACK_ROOT', 'D:/砂锅东坡肉_试玩素材包_有食堂D14v7_无食堂D15v7')
SRC = os.path.join(PK, '音频', 'D14_有食堂' if V == '14' else 'D15_无食堂')
G = os.path.join(R, 'games', 'dongpo-pork' if V == '14' else 'dongpo-pork-nohall')
OUT = os.path.join(G, 'minigame', 'assets', 'audio'); os.makedirs(OUT, exist_ok=True)
# 游戏里的名字 → 素材包 sfx 下的文件、截多长（秒）
CLIPS = {
    'logIn': ('d7v8/v03_logclack_1_0.wav', 0.3),      # 木柴进炉门（投柴付地块）
    'woodPick': ('d7v8/v03_wood_2_0.wav', 0.3),       # 主角捡木柴
    'logDrop': ('d7v8/v03_logclack_1_2.wav', 0.3),    # 柴落柴堆
    'chute': ('d7v8/v17_chute_1_0.wav', 0.1),         # 出柴口吐柴
    'goldPick': ('d7v8/v17_gold_pick_1_0.wav', 0.45), # 主角捡金块
    'goldDrop': ('d7v8/v17_gold_drop_1_0.wav', 0.5),  # 顾客扔金块
    'goldIn': ('d7v8/v17_gold_in_1_0.wav', 0.45),     # 金块投进砍树机
    'meatPick': ('d7v8/v17c_box_a_0.wav', 0.34),      # 肉叠进怀里
    'meatPlop': ('d7v8/v17c_splash_a_1.wav', 0.5),    # 肉落盘
    'dump': ('d7v8/v17c_splash_b_0.wav', 0.6),        # 倒进料斗
    'rope': ('d7v8/v17c_rope_0.wav', 0.7),            # 打包机勒绳
    'boxOut': ('d7v8/put_wood_1_2.wav', 0.18),        # 推车出成品
    'put': ('d7v8/put_wood_1_0.wav', 0.18),           # 放上柜台
    'take': ('d7v8/v17c_box_a_2.wav', 0.33),          # 顾客拿走
    'slap': ('d7v8/v03_slap_1_0.wav', 0.22),          # 拍柜台（等急了）
    'sat': ('hk_sat_01.wav', 1.25) if V == '14' else ('nh3_sat/chime_0.wav', 1.0),   # 顾客满足（无食堂版成片用的是一声叮）
    'up': ('a_axe_up_2_dk.wav', 1.0),                 # 地块归零
    'thud': ('d5_thud_lo.wav', 0.45),                 # 升级重音
    'flash': ('a_flash_2.wav', 1.25),                 # 传送带建成
    'fire': ('cut/a_stove_loop_1_ign_d9.wav', 1.6),   # 点火（炉火底开头鼓起的那一下）
}
def peak(p):
    r = subprocess.run(['ffmpeg', '-v', 'info', '-i', p, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.search(r'max_volume:\s*(-?[\d.]+) dB', r); return float(m.group(1)) if m else 0.0
tmp = tempfile.mkdtemp()
segs, clips, t = [], {}, 0.1
for name, (f, cap) in CLIPS.items():
    src = os.path.join(SRC, 'sfx', f.replace('/', os.sep))
    o0 = os.path.join(tmp, name + '0.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-t', str(cap), '-i', src, '-af', 'afade=t=out:st=%g:d=0.05' % max(0, cap - 0.05), '-ac', '1', '-ar', '44100', o0], check=True)
    g = -4 - peak(o0); o = os.path.join(tmp, name + '.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', o0, '-af', 'volume=%gdB' % g, o], check=True)
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o], capture_output=True, text=True).stdout)
    clips[name] = [round(t, 5), round(dur, 5), 0]; segs.append(o); t += dur + 0.12
lst = os.path.join(tmp, 'list.txt'); sil = os.path.join(tmp, 'sil.wav'); sil0 = os.path.join(tmp, 'sil0.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.12', sil], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.1', sil0], check=True)
with open(lst, 'w', encoding='utf-8') as fh:
    fh.write("file '%s'\n" % sil0.replace('\\', '/'))
    for s in segs: fh.write("file '%s'\nfile '%s'\n" % (s.replace('\\', '/'), sil.replace('\\', '/')))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ac', '1', '-ar', '44100', '-b:a', '64k', os.path.join(OUT, 'sfx.mp3')], check=True)
# 配乐：成片配乐前 30 秒（包大小：原来 40 秒 320 KB），垫上人群嘈杂底（-8 dB）和风雪底（成片 -12.5 dB），最后 0.6 秒淡出，循环 0.05–29.3
BGM_LEN = 30.0
crowd = 'd10_murmur_env.wav' if V == '14' else 'nh3_crowd_env.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-t', str(BGM_LEN), '-i', os.path.join(SRC, 'music.wav'), '-t', str(BGM_LEN), '-i', os.path.join(SRC, 'sfx', crowd), '-t', str(BGM_LEN), '-i', os.path.join(SRC, 'sfx', 'v17_blizzard_bed_d9.wav'),
                '-filter_complex', '[0]volume=-3dB[a];[1]volume=-9dB[b];[2]volume=-13dB[c];[a][b][c]amix=inputs=3:normalize=0,afade=t=out:st=%g:d=0.6' % (BGM_LEN - 0.6), '-ac', '1', '-ar', '44100', '-b:a', '40k', os.path.join(OUT, 'bgm.mp3')], check=True)
shutil.copy(os.path.join(R, 'games', 'icefish-tanghulu', 'minigame', 'assets', 'audio', 'endcard.mp3'), os.path.join(OUT, 'endcard.mp3'))
info = {'sr': 44100, 'clips': clips, 'sfxLen': round(t, 5), 'loop': [0.05, BGM_LEN - 0.7], 'bgmLen': BGM_LEN, 'endLen': 2.75,
        'bgmSrc': '成片配乐 music.wav 前 30 秒 + 人群嘈杂底 + 风雪底（素材包 音频/%s）' % os.path.basename(SRC)}
json.dump(info, open(os.path.join(OUT, 'audio.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
shutil.rmtree(tmp)
for f in os.listdir(OUT): print(f, os.path.getsize(os.path.join(OUT, f)))
