import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
RT=1.34
N=('NARR',1.25)
M=('af_kore',1.1); S=('af_sky',1.2); DD=('am_onyx',1.0); TE=('am_michael',1.05); FR=('am_puck',1.0)
SLOW={7:1.5}  # line number -> how much to slow and deepen it
L=[('hook',N,"Everyone woke up with a battery over their head.",.1),('full',N,"I was at 100%.",.1),
('gm',M,"Good morning!",.32),('62',N,"62%.",.2),
('cls',N,"First period. Whole class, 3%.",.1),('quiz',TE,"Pop quiz!",1.15),
('lpm',N,"My best friend switched to low power mode.",.1),('hey',FR,"Hey, bro.",.3),
('dad',N,"Dad was charging on the couch.",.08),('rem',N,"Mom touched the remote.",.35),('was',DD,"I was watching that.",.25),
('nap',N,"I took a four hour nap.",.3),('two',N,"Gained 2%.",.18),
('dish',M,"Can you do the dishes?",1.05),('saw',M,"I saw that.",.5),
('sis',N,"But my little sister?",.12),('900',N,"900%!",.3),
('cab',N,"Then I saw the cable.",.4),('all',N,"She was plugged into ALL of us!",.3),('tired',S,"You guys seem so tired lately.",.25),
('unp',N,"So I unplugged her.",.75),('back',N,"Everybody, back to 100%!",.2),
('g1',M,"Good morning!",.12),('g2',DD,"Good morning!",.12),('g3',S,"Good morning!",.4),('gn',N,"Goodnight.",1.0)]
sr=24000; out=[]; t=0; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace(' ALL ',' all ').replace('%',' percent').replace('62','sixty two').replace('100','a hundred').replace('900','nine hundred'),voice='am_adam' if v=='NARR' else v,speed=s/RT if v=='NARR' else s,lang='en-us')
    if v=='NARR': a=resample(a,int(len(a)/RT))
    if i in SLOW: a=resample(a,int(len(a)*SLOW[i]))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*.87
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
