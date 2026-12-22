"""Synthesize a short, nonverbal game hurt sound and append it to the shared original clips."""
from pathlib import Path
import json
import math
import random
import struct
import subprocess
import wave

root = Path(__file__).resolve().parents[3]
src = root / 'games/fishing-orders/minigame/assets/audio'
out = root / 'games/bear-fishing/minigame/assets/audio'
stage = root / 'build/bear-fishing'
stage.mkdir(parents=True, exist_ok=True)
rate = 44100
rng = random.Random(19)


def curve(t, keys):
    for (a, u), (b, v) in zip(keys, keys[1:]):
        if t <= b:
            q = (t-a)/(b-a)
            return u+(v-u)*q*q*(3-2*q)
    return keys[-1][1]


def voice():
    # Short breathy attack, stressed open vowel, then pitch and jaw drop.
    pitch = [(0,143),(.045,271),(.092,245),(.155,167),(.24,117),(.33,101),(.39,94)]
    gain = [(0,0),(.024,.82),(.059,1),(.12,.88),(.189,.56),(.316,.22),(.4,0)]
    phase = 0
    prev = 0
    states = [[0,0] for _ in range(5)]
    for i in range(int(.4*rate)):
        t = i/rate
        freq = curve(t,pitch)*(1+.027*math.sin(t*132)+rng.uniform(-.026,.026))
        phase += freq/rate
        u = phase%1
        pulse = .5-.5*math.cos(math.pi*u/.42) if u<.42 else math.exp(-((u-.42)/.106)**2)
        noise = rng.gauss(0,.008+(.034 if t<.023 else .011*pulse))
        drive = pulse-prev+noise
        prev = pulse
        jaw = curve(t,[(0,.39),(.042,1),(.109,.94),(.228,.52),(.365,.05)])
        amp = curve(t,gain)*(1+.16*math.sin(phase*math.pi))
        value = 0
        for state,(f,width,g) in zip(states,[(475+jaw*330,110,1),(1020+jaw*241,135,.64),
                                               (2470+jaw*165,190,.27),(3400,295,.14),(4220,375,.062)]):
            a = math.exp(-math.pi*width/rate)
            v = drive + 2*a*math.cos(2*math.pi*f/rate)*state[0]-a*a*state[1]
            state[1],state[0] = state[0],v
            value += v*g*width*f
        yield amp*value


samples = list(voice())
peak = max(map(abs,samples))
with wave.open(str(stage/'hurt.wav'),'wb') as file:
    file.setparams((1,2,rate,0,'NONE','NONE'))
    file.writeframes(b''.join(struct.pack('<h',int(27900*math.tanh(1.85*x/peak))) for x in samples))

info = json.loads((src/'audio.json').read_text(encoding='utf8'))
start = 13.43
subprocess.run(['ffmpeg','-v','error','-y','-i',str(src/'sfx.mp3'),'-i',str(stage/'hurt.wav'),
                '-filter_complex',f'[0:a]apad=whole_dur={start},atrim=end={start}[base];[base][1:a]concat=n=2:v=0:a=1',
                '-b:a','96k',str(out/'sfx.mp3')],check=True)
info['clips']['hurt'] = [start,.4]
info['sfxLen'] = start+.4
(out/'audio.json').write_text(json.dumps(info,indent=1,ensure_ascii=False)+'\n',encoding='utf8')
