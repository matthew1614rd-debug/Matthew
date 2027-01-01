# Shared voice recording for geeked episodes. Copy into each episode folder next to voice.py.
import numpy as np, soundfile as sf, json, os, re
from kokoro_onnx import Kokoro
from scipy.signal import resample
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
# Narrator: 50/50 blend of am_puck and am_onyx (deep, casual), fast delivery, tiny stretch so words stay clean.
try:
    NV=.5*k.get_voice_style('am_puck')+.5*k.get_voice_style('am_onyx')
except Exception as ex:
    print('voice blend unavailable, using am_puck:',ex); NV='am_puck'
KEEP={'IRS','GPS','PM','I','TV','OK'}
def spoken(tx):
    # all-caps words are shouted on screen, but the voice engine would spell them out, so say them in lower case
    return ' '.join(w if re.sub(r"[^A-Za-z]",'',w) in KEEP or not w.isupper() else w.lower() for w in tx.split())
def record(L,narr_speed=1.05,stretch=1.03):
    """L: list of (scene, voice, speed or None, text, gap_after[, 'words'])."""
    sr=24000; out=[np.zeros(int(.06*sr))]; t=.06; J=[]
    for i,e in enumerate(L):
        sc,v,s,tx,g=e[:5]; words=len(e)>5 and e[5]=='words'
        vv=NV if v=='NARR' else v; sp=s or (narr_speed if v=='NARR' else 1.0)
        def say(x):
            b,_=k.create(spoken(x),voice=vv,speed=sp,lang='en-us'); idx=np.where(np.abs(b)>.012)[0]; return b[max(0,idx[0]-300):idx[-1]+1000]
        a=np.concatenate(sum([[say(w),np.zeros(int(.35*sr))] for w in tx.split()],[])[:-1]) if words else say(tx)
        if v=='NARR': a=resample(a,int(len(a)*stretch))
        idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*.87
        a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
        J.append(dict(i=i,sc=sc,v=v if isinstance(v,str) else 'NARR',text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
    a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
    for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
    print(len(a)/sr)
