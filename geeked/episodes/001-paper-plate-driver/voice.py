import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
# Narrator: am_puck, slow and spaced out, then stretched 7% (lower, drowsier). The geeked channel's fixed narrator.
N=('am_puck',.86)
STRETCH=1.07
F=('am_liam',1.1)     # friend in the back seat
MOM=('af_bella',1.08) # mom
L=[('hook',N,"You're geeked asf, and it's your first New Year's Eve as the driver.",.3),
('hands',N,"Everybody's counting on you. Both hands on the wheel.",.35),
('friend',F,"Bro, you're the best driver ever!",.35),
('mirror',N,"Mirrors. Blinker. Smooth.",.4),
('fw',N,"Fireworks everywhere. The road is so pretty.",.45),
('sky',N,"Then a voice comes from the sky.",.3),
('mom',MOM,"What are you doing?",.5),
('down',N,"You look down.",.45),
('plate',N,"It's a paper plate. You're in the living room. Your friends are pillows.",.4),
('mom2',MOM,"New Year's was last night!",.45),
('again',N,"Wait. So it's New Year's... again?",.35),
('count',N,"Ten! Nine! Eight!",.7)]
sr=24000; out=[]; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    a,_=k.create(tx.replace('asf','as eff'),voice=v,speed=s,lang='en-us')
    if (v,s)==N: a=resample(a,int(len(a)*STRETCH))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*.87
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*(1.35 if (v,s)==N else 1)*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
