import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.34
N=('NARR',1.25)
T=('bf_isabella',1.08); Q=('bm_george',.95)
SLOW={15:1.12,18:1.12}
L=[('hook',N,"My teacher just got admin commands.",.12),('ask',N,"I asked to go to the bathroom.",.1),('deny',T,"/deny.",.5),('gone',N,"The door. Is gone.",.22),
('buzz',N,"Then somebody's phone buzzed.",.35),('conf',T,"/confiscate all!",.35),('city',N,"Not just ours. The whole city's.",.35),
('bell',N,"The bell rang!",.5),('unr',T,"/unring bell.",.95),('back',N,"We walked back in. Backwards.",.25),
('dup',T,"/duplicate homework.",.3),('baby',N,"My homework had a baby.",.3),('baby2',N,"Then the baby had homework.",.45),
('quiet',N,"Then the quiet kid stood up.",.3),('never',N,"He hasn't talked since third grade.",.4),('wk',Q,"/weekend.",.8),
('dev',N,"His tag said, developer.",.35),('tue',T,"But it's Tuesday!",.15),('not',Q,"Not anymore.",.35),
('home',N,"So I ran home. Straight to the bathroom.",.25),('deny2',T,"/deny.",.75),('bro',N,"Bro.",.9)]
sr=24000; out=[]; t=0; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace('/','Slash ').replace('unring','un-ring'),voice='am_adam' if v=='NARR' else v,speed=s/RT if v=='NARR' else s,lang='en-us')
    if v=='NARR': a=resample(a,int(len(a)/RT))
    if i in SLOW: a=resample(a,int(len(a)*SLOW[i]))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*(.4 if tx=='honk.' else .87)
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
