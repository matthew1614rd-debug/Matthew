import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.34
N=('NARR',1.25)
M=('af_kore',1.12); S=('af_sky',1.25); DD=('am_onyx',1.0); GR=('bf_emma',.95)
L=[('adm',N,"My mom just got admin commands.",.04),('adm2',N,"In real life.",.14),
('five',N,"I said, five more minutes.",.1),('frz',M,"/freeze!",.4),('frz2',N,"Bro. I was frozen for two days.",.18),
('sis',N,"My sister said,",.03),('sis',S,"Mom, that's so unfair, you can't just",.0),('mute',M,"/mute.",.85),('best',N,"Best update ever.",.2),
('dad',N,"Then Dad said the chicken was a little dry.",.5),('kick',M,"/kick!",.7),('reason',N,"Reason: disrespecting the chicken.",.22),
('tp',N,"Then she discovered teleport.",.1),('tp1',N,"She's in my class!",.06),('tp2',N,"She's in my closet!",.06),('tp3',N,"She's in my game!",.2),
('math',N,"So I hid my math test.",.1),('insp',M,"/inspect.",.45),('cook',N,"I'm cooked.",.2),
('ban',M,"/ban wifi. Forever!",.08),('noo',N,"NOOO!",.4),
('door',N,"Then the front door opened.",.3),('own',N,"It was Grandma. And her tag said, owner.",.3),
('dem',GR,"/ground Mom.",.75),('give',N,"Then Grandma gave ME admin.",.22),
('bring',N,"/bring Dad.",.85),('dry',DD,"Still dry.",1.0)]
sr=24000; out=[]; t=0; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace('/','Slash ').replace('NOOO','Noooo').replace(' ME ',' me '),voice='am_adam' if v=='NARR' else v,speed=s/RT if v=='NARR' else s,lang='en-us')
    if v=='NARR': a=resample(a,int(len(a)/RT))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*(.4 if tx=='honk.' else .87)
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
