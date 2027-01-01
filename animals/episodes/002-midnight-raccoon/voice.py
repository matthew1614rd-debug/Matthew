import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.0
N=('NARR',1.05)
G=('af_sarah',1.0)
SLOW={}
L=[('hook',N,"A tiny raccoon knocked on our door at midnight.",.35),('cold',N,"It was shivering. And it looked really hungry.",.4),
('blank',N,"So I gave it my blanket.",.25),('cookie',N,"And my last cookie.",.4),('bow',N,"It bowed. Then it ran off into the dark.",.5),
('morn',N,"Next morning, Mom screamed.",.3),('mom',G,"Who left all this on our porch?!",.35),('items',N,"Keys. Spoons. Dad's lost wallet.",.35),
('stole',N,"It brought back everything it ever stole from us.",.45),('end',N,"Now it visits every night. With more stuff.",.8)]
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
