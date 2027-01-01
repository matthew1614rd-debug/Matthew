import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.0
N=('NARR',1.05)
G=('af_nicole',1.0)
SLOW={}
L=[('hook',N,"Grandma lost her glasses. Again.",.35),('gma',G,"I can't see a thing, Biscuit!",.35),('job',N,"Biscuit had one job. Find them. Fast.",.35),
('couch',N,"Under the couch? Just a sock.",.35),('kit',N,"In the kitchen? Just a very old cookie.",.25),('ate',N,"He ate it anyway.",.4),
('gard',N,"In the garden? Just a bone he forgot about.",.4),('sad',N,"Biscuit gave up. He sat down, sad.",.45),('gma2',G,"Biscuit! There they are!",.3),
('head',N,"They were on his head. The whole time.",.8)]
sr=24000; out=[]; t=0; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace('3 AM','three A M').replace('8 min','eight min').replace('67,000','sixty seven thousand'),voice='af_heart' if v=='NARR' else v,speed=s/RT if v=='NARR' else s,lang='en-us')
    if v=='NARR': a=resample(a,int(len(a)/RT))
    if i in SLOW: a=resample(a,int(len(a)*SLOW[i]))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*(.4 if tx=='honk.' else .87)
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
