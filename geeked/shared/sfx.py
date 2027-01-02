# Shared sound effects for geeked episodes (no music). Copy into each episode folder next to audio.py.
import numpy as np, soundfile as sf, json, re
from scipy.signal import resample_poly, butter, sosfilt
SR=44100; T=json.load(open('t.json')); L=T['lines']; D=T['dur']; n=int(D*SR)+SR; rng=np.random.default_rng(5)
F=np.zeros(n); st=lambda i:L[i]['t0']; en=lambda i:L[i]['t1']
def add(t,x,g=1):
    i=max(0,int(t*SR)); x=x[:max(0,n-i)]; F[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
lp=lambda x,a:sosfilt(butter(2,a,'low',fs=SR,output='sos'),x)
no=lambda d:rng.standard_normal(int(d*SR))
f=lambda m:440*2**((m-69)/12)
def boom(at,g=1): t=tt(.9); add(at,np.sin(2*np.pi*(36*t+4*(1-np.exp(-t*20))))*np.exp(-t*4),g); add(at,bp(no(.4),150,1800)*np.exp(-tt(.4)*10),g*.5)
def thump(at,g=.5): t=tt(.25); add(at,np.sin(2*np.pi*(55*t+2*(1-np.exp(-t*30))))*np.exp(-t*14),g)
def whoosh(at,d=.35,g=.35): t=tt(d); add(at,bp(no(d),400,5000)*np.sin(np.pi*t/d)**2,g)
def boing(at,g=.2): t=tt(.45); add(at,np.sin(2*np.pi*(200*t+280*np.sin(2*np.pi*6*t)*t))*np.exp(-t*6),g)
def ding(ms,at,g=.14,gap=.08):
    for j,m in enumerate(ms): t=tt(.5); add(at+j*gap,(np.sin(2*np.pi*f(m)*t)+.4*np.sin(4*np.pi*f(m)*t))*np.exp(-t*9),g)
def sparkle(at,k=12,g=.07):
    for j in range(k): t=tt(.35); add(at+j*.05,np.sin(2*np.pi*f(84+(j*5)%12)*t)*np.exp(-t*10),g)
def crash(at,g=1):
    boom(at,g)
    for j in range(14): t=tt(.3); add(at+rng.random()*.35,np.sin(2*np.pi*rng.uniform(2200,6500)*t)*np.exp(-t*rng.uniform(12,30)),.12*g)
    add(at,bp(no(.5),1500,9000)*np.exp(-tt(.5)*7),.45*g)
def steps(at,d,rate=.13,g=.14):
    k=0
    while k*rate<d: add(at+k*rate,bp(no(.04),200,1500)*np.exp(-tt(.04)*80),g); k+=1
def beep(at,d=.25,hz=3100,g=.22): t=tt(d); add(at,np.sign(np.sin(2*np.pi*hz*t))*np.minimum(1,t*300)*np.minimum(1,(d-t)*300),g)
def screech(at,d=.9,g=.25): t=tt(d); add(at,bp(no(d),1800,4200)*(1+.5*np.sin(2*np.pi*30*t))*np.minimum(1,t*20)*np.minimum(1,(d-t)*6),g)
def honk(at,d=.4,g=.3): t=tt(d); s=np.sign(np.sin(2*np.pi*410*t))+np.sign(np.sin(2*np.pi*515*t)); add(at,lp(s,2500)*np.minimum(1,t*80)*np.minimum(1,(d-t)*30),g)
def click(at,g=.5): add(at,bp(no(.02),2000,7000)*np.exp(-tt(.02)*200),g)
def puff(at,g=.45): t=tt(.6); add(at,lp(no(.6),900)*np.exp(-t*5)*3,g)
def wah(at,ms,g=.16):
    for j,m in enumerate(ms): t=tt(.42); s=np.sign(np.sin(2*np.pi*f(m)*(1-.03*t)*t)); add(at+j*.38,lp(s,1200)*np.minimum(1,t*30)*np.exp(-t*3),g)
def choir(at,d=2.6,g=.16,ms=(60,64,67,72,76)):
    # short original "aaah" sting (synth voices, not music from anywhere): a major chord with vibrato and a vowel filter
    t=tt(d); env=np.minimum(1,t/.35)*np.minimum(1,(d-t)/.9); x=np.zeros(len(t))
    for j,m in enumerate(ms):
        ph=2*np.pi*f(m)*t+.6*np.sin(2*np.pi*5.2*t+j)/5.2
        for h,a in ((1,1),(2,.5),(3,.3),(4,.15)): x+=a*np.sin(h*ph)
    x=bp(x,500,3200)+.35*bp(x,700,1100); add(at,x/np.abs(x).max()*env,g)
def scratch(at,g=.35):
    # record-scratch for a hard cut
    t=tt(.32); sweep=np.sin(2*np.pi*(900*t-1600*t*t)); add(at,bp(no(.32),600,3500)*np.abs(sweep)*np.exp(-t*6),g)
def magic(at,d=1.2,g=.22):
    t=tt(d); add(at,bp(no(d),300,6000)*np.sin(np.pi*t/d)**2,g*.7); sparkle(at+.2,16,.06)
# same word timing as the captions in base.js: a thump on each zoom word (BRO, NAH, WHAT, F*CK, WHY)
EMPH=re.compile(r"^(BRO|NAH|WHAT|FUCK|WHY|YEAH)\b")
def emphasis_thumps(g=.45):
    for l in L:
        ws=l['text'].split(); wt=[len(w)+1.6+(9 if w.endswith('...') else 3 if re.search(r'[.,!?]$',w) else 0) for w in ws]; wt[-1]=max(2,wt[-1]-3); s=sum(wt); t=l['t0']
        for w,x in zip(ws,wt):
            if EMPH.match(w.upper()) and (w.isupper() or w.lower().startswith('bro')): thump(t,g); whoosh(t-.05,.2,.18)
            t+=(l['t1']-l['t0'])*x/s
def finish():
    v,_=sf.read('voice.wav'); v=resample_poly(v,147,80); V=np.zeros(n); V[:len(v)]=v[:n]
    env=np.convolve(np.abs(V)[::20],np.ones(400)/400,'same'); env=np.minimum(1,np.interp(np.arange(n),np.arange(len(env))*20,env)/.06)
    # clean mix: no saturation on the voice (tanh on the whole mix added crackle); only a soft knee above .8
    m=V*.6+F*.45*(1-.5*env); a=np.abs(m); m=np.where(a>.8,np.sign(m)*(.8+.2*np.tanh((a-.8)/.2)),m); m=m[:int(D*SR)]; m[-2000:]*=np.linspace(1,0,2000); sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,SR)
