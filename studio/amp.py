"""Mouth-flap levels, 30 per second, from voice.wav."""
import json, numpy as np, soundfile as sf
v,sr=sf.read('voice.wav'); n=int(len(v)/sr*30)+3; o=[]
for i in range(n):
    c=int(i/30*sr); w=v[max(0,c-400):c+400]; o.append(round(min(1,float(np.sqrt((w**2).mean()))*5),3) if len(w) else 0)
json.dump(o,open('amp.json','w'))
