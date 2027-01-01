import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.0
N=('NARR',1.05)
G=('af_nicole',1.0)
SLOW={}
L=[('hook',N,"The doorbell camera caught something at 3 AM.",.35),('n1',N,"Night one. Biscuit sneaks out the dog door.",.3),('ck',N,"With one of Grandma's cookies.",.4),
('n2',N,"Night two. Two cookies.",.35),('n3',N,"Night three, he took the whole jar.",.45),('fol',N,"So Grandma followed him.",.4),
('pep',N,"Next door lives an old dog named Pepper.",.3),('walk',N,"Pepper can't walk very far anymore.",.35),('bring',N,"So Biscuit brings the cookies to him.",.45),
('oh',G,"Oh, Biscuit.",.5),('milk',N,"Tonight, Grandma brought the milk.",.8)]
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
