import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.34
N=('NARR',1.25)
PR=('am_onyx',1.05); RI=('bm_lewis',1.1); SU=('am_puck',1.15)
SLOW={}
L=[('hook',N,"My school just added a battle pass.",.12),('p1',N,"Tier one. A pencil.",.3),('p2',N,"Half a pencil.",.25),
('chair',N,"Chairs are tier ten.",.4),('rich',N,"This kid's dad bought all 100 tiers.",.15),('grad',N,"He graduated. On Tuesday.",.12),('bye',RI,"Good luck, guys.",.3),
('sub',N,"Our substitute was a limited time event.",.1),('hey',SU,"Hi class, my name is",.0),('gone',N,"Never seen again.",.25),
('quest',N,"Daily quest. Make the principal laugh.",.75),('ha',PR,"Ha.",.35),('xp',N,"5 XP.",.25),
('grind',N,"So I grinded. All year.",.12),('no',N,"No sleep. No skips. No chair.",.25),('hit',N,"And I finally hit tier 100!",.2),
('what',N,"The final reward?",.75),('ss',N,"Summer school.",.6),
('s2',PR,"Season two starts now!",.25),('t1',N,"Tier one.",.45),('half',N,"Half a pencil.",1.0)]
sr=24000; out=[]; t=0; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace('100','one hundred').replace('5 XP','Five X P'),voice='am_adam' if v=='NARR' else v,speed=s/RT if v=='NARR' else s,lang='en-us')
    if v=='NARR': a=resample(a,int(len(a)/RT))
    if i in SLOW: a=resample(a,int(len(a)*SLOW[i]))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*(.4 if tx=='honk.' else .87)
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
