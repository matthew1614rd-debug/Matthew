# Shared voice recording for geeked episodes. Copy into each episode folder next to voice.py.
# Narrator (owner's spec, Jan 2 2027): original young, casual American guy; slightly raspy and laid-back; fast conversational;
# pitch and emphasis change line to line; deadpan with bursts of excitement; natural pauses and breaths; one voice all video.
import numpy as np, soundfile as sf, json, os, re
from kokoro_onnx import Kokoro
from scipy.signal import resample, butter, sosfilt
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
try:
    NV=.75*k.get_voice_style('am_puck')+.25*k.get_voice_style('am_michael')
except Exception as ex:
    print('voice blend unavailable, using am_puck:',ex); NV='am_puck'
KEEP={'IRS','GPS','PM','I','TV','OK'}
rng=np.random.default_rng(11)
sr=24000
def spoken(tx):
    # all-caps words are shouted on screen, but the voice engine would spell them out, so say them in lower case
    return ' '.join(w if re.sub(r"[^A-Za-z]",'',w) in KEEP or not w.isupper() else w.lower() for w in tx.split())
def breath(d=.3):
    n=rng.standard_normal(int(d*sr)); n=sosfilt(butter(2,[500,2500],'band',fs=sr,output='sos'),n); t=np.arange(len(n))/sr
    return n*np.sin(np.pi*t/d)**2*.035
def rasp(a):
    # very light warmth only (the noise layer made a crackle, so it is gone): gentle saturation, then soften the top end
    a=a/max(1e-6,np.abs(a).max())
    y=.88*a+.12*np.tanh(a*1.4)/np.tanh(1.4)
    return sosfilt(butter(2,9000,'low',fs=sr,output='sos'),y)
def record(L,narr_speed=1.12,stretch=1.0):
    """L: list of (scene, voice, speed or None, text, gap_after[, 'words'])."""
    out=[np.zeros(int(.06*sr))]; t=.06; J=[]
    for i,e in enumerate(L):
        sc,v,s,tx,g=e[:5]; ex=e[5] if len(e)>5 and isinstance(e[5],dict) else {}; words=len(e)>5 and e[5]=='words'; narr=v=='NARR'  # ex: say=spoken text if the caption differs, echo=1, low=pitch-down factor
        caps=sum(c.isupper() for c in tx)>.6*sum(c.isalpha() for c in tx)
        short=len(tx.split())<=4
        vv=NV if narr else v
        # delivery: bursts of excitement on shouted lines, deadpan on short ones, fast and chatty otherwise
        sp=s or (narr_speed*(1.08 if caps else .94 if short else 1.0)*(1+rng.uniform(-.04,.04)) if narr else 1.0)
        def say(x):
            b,_=k.create(spoken(x),voice=vv,speed=sp,lang='en-us'); idx=np.where(np.abs(b)>.012)[0]; b=b[max(0,idx[0]-300):idx[-1]+1000]; return b*np.minimum(1,np.arange(len(b))/150)*np.minimum(1,np.arange(len(b))[::-1]/400)  # fades so word pieces never click
        a=np.concatenate(sum([[say(w),np.zeros(int(.35*sr))] for w in tx.split()],[])[:-1]) if words else say(ex.get('say',tx))
        if ex.get('low'): a=resample(a,int(len(a)*ex['low']))
        if ex.get('echo'):
            a=np.concatenate([a,np.zeros(int(.6*sr))]); y=a.copy()
            for dl,gn in ((.19,.42),(.38,.22),(.57,.1)): q=int(dl*sr); y[q:]+=a[:-q]*gn
            a=y
        if narr:
            p=(.955 if caps else 1.02 if short else 1.0)*(1+rng.uniform(-.015,.015))   # <1 = a bit higher and quicker, >1 = lower and lazier
            a=resample(a,int(len(a)*p*stretch)); a=rasp(a)
        idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*(.9 if caps else .84)
        a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
        if narr and i>0 and (i%3==0 or tx.endswith('...')) and g<.35:
            out.append(breath(.28)); t+=.28
        J.append(dict(i=i,sc=sc,v=v if isinstance(v,str) else 'NARR',text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3)))
        gg=g*(1+rng.uniform(-.25,.25)); q=int(gg*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
    a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
    for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
    print(len(a)/sr)
