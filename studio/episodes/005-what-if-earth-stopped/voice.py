import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.34
N=('NARR',1.25)
P=('bm_george',.95)
SLOW={}
L=[('hook',N,"What if Earth stopped for 5 seconds?",.2),('spd',N,"Right now, you could be moving 1,000 miles an hour.",.12),
('feel',N,"You don't feel it. Everything's moving with you.",.2),('stop',N,"Then, Earth stops.",.75),('dont',N,"You don't.",.3),
('s1',N,"Second one. Everything not bolted down flies east.",.1),('cow',N,"Cars. Cows. Your math teacher.",.25),
('s2',N,"Second two. The air's still moving. Faster than any hurricane, ever.",.2),
('s3',N,"Second three. So is the ocean.",.45),
('s4',N,"Second four. You've gone a mile. Sideways.",.25),
('plane',N,"On a plane? You're fine! Until you have to land.",.25),
('s5',N,"Second five. Earth starts again.",.3),('west',N,"Everything that stopped? Gets thrown the other way.",.35),
('pole',N,"But at the South Pole, the ground barely moves.",.35),('peng',P,"Did something happen?",1.0)]
sr=24000; out=[]; t=0; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace('1,000','a thousand').replace('for 5 sec','for five sec'),voice='am_adam' if v=='NARR' else v,speed=s/RT if v=='NARR' else s,lang='en-us')
    if v=='NARR': a=resample(a,int(len(a)/RT))
    if i in SLOW: a=resample(a,int(len(a)*SLOW[i]))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*(.4 if tx=='honk.' else .87)
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
