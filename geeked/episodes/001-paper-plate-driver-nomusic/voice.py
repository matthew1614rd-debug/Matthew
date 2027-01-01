import numpy as np, soundfile as sf, json, os
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['STUDIO']+'/models/k.onnx',os.environ['STUDIO']+'/models/v.bin')
from scipy.signal import resample
# Narrator: a 50/50 blend of am_puck (goofy) and am_onyx (deep), spoken slowly, stretched only 4% so words stay clean.
# The 'high' feel comes from slow speed, long pauses and the ... in the lines. The geeked channel's fixed narrator.
N=('NARR',.8)
STRETCH=1.04
try:
    NV=.5*k.get_voice_style('am_puck')+.5*k.get_voice_style('am_onyx')
except Exception as ex:
    print('voice blend unavailable, using am_puck:',ex); NV='am_puck'
F=('am_liam',1.1)     # friend in the back seat
MOM=('af_bella',1.08) # mom
L=[('hook',N,"You're geeked as fuck... and it's your first New Year's Eve... as the driver.",.45),
('hands',N,"Everybody's counting on you. Both hands... on the wheel.",.45),
('friend',F,"Bro, you're the best driver ever!",.4),
('mirror',N,"Mirrors... Blinker... Smooth...",.25),
('fw',N,"Fireworks everywhere... The road is so... pretty.",.5),
('sky',N,"Then a voice... comes from the sky.",.35),
('mom',MOM,"What are you doing?",.55),
('down',N,"You look down.",.5),
('plate',N,"It's a paper plate. You're in the living room... Your friends... are pillows.",.45),
('mom2',MOM,"New Year's was last night!",.5),
('again',N,"Wait... So it's New Year's... again?",.45),
('count',N,"Ten... Nine... Eight...",.7)]
sr=24000; out=[]; J=[]
z=int(.06*sr); out.append(np.zeros(z)); t=z/sr
for i,(sc,(v,s),tx,g) in enumerate(L):
    vv=NV if v=='NARR' else v
    def say(x):
        b,_=k.create(x,voice=vv,speed=s,lang='en-us'); idx=np.where(np.abs(b)>.012)[0]; return b[max(0,idx[0]-300):idx[-1]+1000]
    if sc in('count','mirror'): a=np.concatenate(sum([[say(w),np.zeros(int((.55 if sc=='count' else .4)*sr))] for w in tx.split()],[])[:-1])  # one word at a time, evenly spaced
    else: a=say(tx)
    if (v,s)==N: a=resample(a,int(len(a)*STRETCH))
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-300):idx[-1]+1000]; a=a/np.abs(a).max()*.87
    a*=np.minimum(1,np.arange(len(a))/150)*np.minimum(1,np.arange(len(a))[::-1]/600)
    J.append(dict(i=i,sc=sc,v=v,text=tx,t0=round(t,3),t1=round(t+len(a)/sr,3))); q=int(g*sr); out+=[a,np.zeros(q)]; t+=(len(a)+q)/sr
a=np.concatenate(out); sf.write('voice.wav',a,sr); json.dump(dict(lines=J,dur=len(a)/sr),open('t.json','w'))
for j in J: print(j['i'],j['sc'],j['t0'],j['t1'],j['text'])
print(len(a)/sr)
