import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.34
N=('NARR',1.25)
P=('am_onyx',1.0); PR=('am_michael',1.05)
SLOW={}
L=[('hook',N,"What if the Sun disappeared? Right now.",.2),('eight',N,"For 8 minutes, you wouldn't even know.",.15),
('light',N,"That's how long its light takes to get here.",.35),('out',N,"Then.",.75),
('moon',N,"The Moon's gone too. It was just reflecting.",.2),('orbit',N,"And with nothing to orbit, Earth flies off. In a straight line.",.12),('fast',N,"At 67,000 miles an hour.",.3),
('d1',N,"Day one. School's still open.",.15),('pr',PR,"Bring a flashlight!",.25),
('wk',N,"Week one. The whole planet's below freezing.",.25),
('yr',N,"Year one. A hundred below zero.",.25),
('sea',N,"The oceans freeze. But only on top.",.12),('blank',N,"The ice works like a blanket.",.2),
('vent',N,"So deep down, by the hot vents, life goes on.",.3),('up',N,"Meanwhile, up here?",.35),('dad',P,"Who touched the thermostat?!",1.0)]
sr=24000; out=[]; t=0; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace('8 min','eight min').replace('67,000','sixty seven thousand'),voice='am_adam' if v=='NARR' else v,speed=s/RT if v=='NARR' else s,lang='en-us')
    if v=='NARR': a=resample(a,int(len(a)/RT))
    if i in SLOW: a=resample(a,int(len(a)*SLOW[i]))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*(.4 if tx=='honk.' else .87)
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
