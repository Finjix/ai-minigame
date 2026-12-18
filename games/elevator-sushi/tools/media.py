"""从第 89 轮成片提取封面，复用试玩 05 的寿司音效和配乐。"""
import json
import os
import shutil
import subprocess
from pathlib import Path

GAME = Path(__file__).resolve().parents[1]
SRC = GAME.parent / 'waterfall-fishing-sushi/minigame/assets/audio'
OUT = GAME / 'minigame/assets/audio'
OUT.mkdir(exist_ok=True, parents=True)
FILM = Path(os.getenv('TW_ROOT', 'D:/电梯寿司V39_第89轮工程_1210')) / 'out/V39_89.mp4'


def ffmpeg(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], check=True)


# V39 工程中没有音轨，复用 05 的音效表，截去后段的煮汤、炉火等片段。
info = json.loads((SRC / 'audio.json').read_text(encoding='utf-8'))
clips = info['clips']
length = round(sum(clips['wet'][:2]) + .1, 5)
info['clips'] = {name: clip for name, clip in clips.items() if clip[0] < length}
info['sfxLen'] = length
info['bgmSrc'] = '试玩 05 寿司版 music_D，取 27.1 秒循环'
ffmpeg('-i', SRC / 'sfx.mp3', '-t', str(length), '-ac', '1', '-b:a', '48k', OUT / 'sfx.mp3')
ffmpeg('-i', SRC / 'bgm.mp3', '-ac', '1', '-b:a', '40k', OUT / 'bgm.mp3')
shutil.copyfile(SRC / 'endcard.mp3', OUT / 'endcard.mp3')
(OUT / 'audio.json').write_text(json.dumps(info, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
ffmpeg('-ss', '26', '-i', FILM, '-vf', 'scale=450:800,gblur=sigma=6',
       '-q:v', '6', '-frames:v', '1', OUT.parent / 'ui/cover.jpg')
