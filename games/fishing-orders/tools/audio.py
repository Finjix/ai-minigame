"""从 V72b 工程制作可随玩家操作触发的音效、循环配乐及加载封面。"""
import json
import os
import shutil
import subprocess
from array import array
from pathlib import Path

GAME = Path(__file__).resolve().parents[1]
SRC = Path(os.getenv('TW_ROOT', 'D:/20261112_自动捞鱼订单对抗版_V72b_工程包_20261210')) / 'audio'
OUT = GAME / 'minigame/assets/audio'
OUT.mkdir(exist_ok=True, parents=True)
SR = 44100

# events70c.csv 中不同动作的首个样本，长度以秒为单位。
EVENTS = {
    'pay': ('pay_bill', .32), 'coin': ('coin_get', .34), 'unlock': ('unlock', .95),
    'ice': ('ice_break_daipo', .73), 'pop': ('pop_bubble', .18), 'pickup': ('collect', .35),
    'drop': ('fish_wet', .23), 'cut': ('chop_meat', .45), 'sell': ('pop_variety', .15),
    'served': ('reward_up', .8), 'step': ('run_snow_c', .23),
    'warn': ('warn1', .36), 'steal': ('laugh_hehe', .84), 'hit': ('mob_hit', .37),
    'whoosh': ('sword_swing', .42), 'arrow': ('xbow_shot', .39),
    'fish': ('fish_flop', .5), 'splash': ('fish_splash', .52), 'conv': ('machine_start', .8),
    'bell': ('ui_up', .64), 'truck': ('truck_horn', .85), 'wood': ('wood_collapse', .7),
    'thud': ('force4', .36),
}


def ffmpeg(*args, raw=None):
    return subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], input=raw,
                          stdout=subprocess.PIPE, check=True).stdout


bank = array('h', [0]) * round(.09 * SR)
clips = {}
for key, (name, length) in EVENTS.items():
    buf = array('h', ffmpeg('-i', SRC / 'prep69' / (name + '.wav'), '-t', str(length),
                            '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'))
    clips[key] = [round(len(bank) / SR, 6), round(len(buf) / SR, 6)]
    # 统一峰值至 -4 dBFS，末尾淡出 35 毫秒，两声之间留出 MP3 编码余量。
    gain = 32767 * 10 ** (-4 / 20) / max(map(abs, buf))
    bank.extend(round(v * gain * min(1, (len(buf) - i) / (.035 * SR))) for i, v in enumerate(buf))
    bank.extend(array('h', [0]) * round(.075 * SR))
clips['up'] = clips['unlock']
clips['chop'] = clips['cut']
ffmpeg('-f', 's16le', '-ac', '1', '-ar', str(SR), '-i', '-', '-b:a', '48k', OUT / 'sfx.mp3',
       raw=bank.tobytes())

# 配乐只使用原曲，防止混音中的固定事件与玩家操作重叠。
ffmpeg('-i', SRC / 'music_V69_ref.wav', '-t', '26', '-af',
       'volume=-5dB,afade=t=in:d=0.12,afade=t=out:st=25.5:d=0.5',
       '-ac', '1', '-ar', str(SR), '-b:a', '40k', OUT / 'bgm.mp3')
shutil.copyfile(GAME.parent / 'waterfall-fishing-sushi/minigame/assets/audio/endcard.mp3',
                OUT / 'endcard.mp3')
data = dict(sr=SR, clips=clips, sfxLen=round(len(bank) / SR, 6), loop=[.01, 25.99],
            bgmLen=26, endLen=2.75, bgmSrc='V72b audio/music_V69_ref.wav 前 26 秒，降 5 dB')
(OUT / 'audio.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')

frame = SRC.parent / 'out/seq_hq_V72b/f_01500.png'
film = SRC.parent / 'out/gameplay_ours_hq_V72b.mp4'
source = ['-i', frame] if frame.exists() else ['-ss', '25', '-i', film]
ffmpeg(*source, '-vf', 'crop=900:1600:90:246,scale=450:800,gblur=sigma=6',
       '-q:v', '6', '-frames:v', '1', OUT.parent / 'ui/cover.jpg')
