# Same as 001-paper-plate-driver, but voice and sound effects only (no music).
import numpy as np, soundfile as sf, json
from scipy.signal import resample_poly, butter, sosfilt
SR=44100; T=json.load(open('t.json')); L=T['lines']; D=T['dur']; n=int(D*SR)+SR; rng=np.random.default_rng(3)
M=np.zeros(n); F=np.zeros(n); st=lambda i:L[i]['t0']; en=lambda i:L[i]['t1']
def add(b,t,x,g=1):
    i=max(0,int(t*SR)); x=x[:max(0,n-i)]; b[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
lp=lambda x,a:sosfilt(butter(2,a,'low',fs=SR,output='sos'),x)
no=lambda d:rng.standard_normal(int(d*SR))
f=lambda m:440*2**((m-69)/12)

# ---- original dreamy 80s synth-pop loop (D minor, 112 bpm): octave bass, soft pads, bell arpeggio, gated drums
BPM=112; e8=60/BPM/2
def kick(): t=tt(.25); return np.sin(2*np.pi*(50*t+3.4*(1-np.exp(-t*34))))*np.exp(-t*12)
def snare(): t=tt(.35); return bp(no(.35),900,6000)*np.exp(-t*9)*.8+np.sin(2*np.pi*190*t)*np.exp(-t*25)*.4
def hat(): return bp(no(.05),7000,15000)*np.exp(-tt(.05)*90)
def saw(hz,t,det=0): ph=np.cumsum(hz*(1+det)*np.ones_like(t))/SR; return 2*(ph%1)-1
def bass(m): t=tt(e8*.95); s=saw(f(m),t); return lp(s,900)*np.exp(-t*5)*np.minimum(1,t*400)
def pad(ms,d):
    t=tt(d); v=1+.004*np.sin(2*np.pi*4.8*t); s=np.zeros(len(t))
    for m in ms:
        for dt in(-.006,0,.006): s+=saw(f(m)*v,t,dt)
    s=lp(s/ (3*len(ms)),1400); return s*np.minimum(1,t*3)*np.minimum(1,(d-t)*6)
def bell(m): t=tt(.5); return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(2*np.pi*f(m)*3.01*t)*np.exp(-t*12))*np.exp(-t*6)
CH=[[50,53,57,62],[46,50,53,58],[53,57,60,65],[48,52,55,60]]  # Dm Bb F C
ARP=[0,2,1,3,2,1,3,2]
def music(t0,t1,g=1):
    i=0; t=t0
    while t<t1-.05:
        bar=(i//8)%4; k=i%8; c=CH[bar]
        if k==0 and t1-t>.2: add(M,t,pad([m+12 for m in c[1:]],min(8*e8,t1-t)),.55*g)
        add(M,t,bass(c[0]-24+(12 if k%2 else 0)),.42*g)
        if k in(0,4): add(M,t,kick(),.5*g)
        if k in(2,6): add(M,t,snare(),.32*g)
        add(M,t+e8/2,hat(),.07*g)
        add(M,t,bell(c[ARP[k]]+24),.09*g)
        t+=e8; i+=1
def echo(x,dt=.29,fb=.35):
    y=x.copy(); k=int(dt*SR)
    for j in range(1,4): y[k*j:]+=x[:-k*j]*fb**j
    return y

cut=st(6)-.12; back=st(11)-.12
# No music bed in this version: the owner adds a song in the YouTube app when posting.

# ---- sound effects
def boom(at,g=1): t=tt(.9); add(F,at,np.sin(2*np.pi*(36*t+4*(1-np.exp(-t*20))))*np.exp(-t*4),g); add(F,at,bp(no(.4),150,1800)*np.exp(-tt(.4)*10),g*.5)
def crackle(at,g=.12):
    for j in range(16): t=tt(.03); add(F,at+.25+rng.random()*.9,bp(no(.03),2500,9000)*np.exp(-t*120),g)
def whistle(at,g=.08): t=tt(.6); add(F,at,np.sin(2*np.pi*np.cumsum(900+1400*t/.6)/SR)*np.minimum(1,t*20)*np.exp(-t*2),g)
def tick(at,hz=1800,g=.35): t=tt(.03); add(F,at,np.sin(2*np.pi*hz*t)*np.exp(-t*160),g); add(F,at,bp(no(.02),2000,7000)*np.exp(-tt(.02)*220),g*.6)
def scratch(at): t=tt(.45); fr=600+500*np.sin(2*np.pi*3.2*t); add(F,at,bp(no(.45),300,3000)*np.abs(np.sin(2*np.pi*np.cumsum(fr)/SR*.02))*np.exp(-t*3),.8)
def whoosh(at,d=.4,g=.4): t=tt(d); add(F,at,bp(no(d),400,5000)*np.sin(np.pi*t/d)**2,g)
def wah(at,ms,g=.2):
    for j,m in enumerate(ms): t=tt(.42); s=np.sign(np.sin(2*np.pi*f(m)*(1-.03*t)*t)); add(F,at+j*.38,lp(s,1200)*np.minimum(1,t*30)*np.exp(-t*3),g)
def sparkle(at,k=12,g=.07):
    for j in range(k): t=tt(.35); add(F,at+j*.05,np.sin(2*np.pi*f(84+(j*5)%12)*t)*np.exp(-t*10),g)
def horn(at,d=.55,g=.4): t=tt(d); fr=520*(1+.04*np.sin(2*np.pi*7*t)); s=np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR)); add(F,at,bp(s,400,3500)*np.minimum(1,t*60)*np.minimum(1,(d-t)*20),g)

# car engine hum while driving (dream)
def hum(t0,t1): d=t1-t0; t=tt(d); s=lp(no(d),160)*2+.4*np.sin(2*np.pi*42*t); add(F,t0,s*np.minimum(1,t*3)*np.minimum(1,(d-t)*8),.18)
hum(0,cut); hum(back,D)
# fireworks, same times as main.js (every 0.8 s), only while in the dream
FI=.8; b=0
while b*FI<D:
    at=b*FI
    if at<cut-.3 or at>=back: boom(at+.05,.35); crackle(at,.06)
    b+=1
whistle(st(4)-.2); boom(st(4)+.4,.6); crackle(st(4)+.3,.1)
for j in range(7): tick(st(3)+j*.4,1800 if j%2==0 else 1400)
scratch(cut); boom(cut+.1,.9)
whoosh(st(8)+(en(8)-st(8))*.3,.35,.35); whoosh(st(8)+(en(8)-st(8))*.66,.35,.35)
wah(en(8)+.02,[62,61,60],.13)
sparkle(st(10)+(en(10)-st(10))*.8,12,.08)
horn(st(11)); horn(st(11)+.7); boom(st(11)+.2,.7); crackle(st(11)+.1,.12)

v,_=sf.read('voice.wav'); v=resample_poly(v,147,80); V=np.zeros(n); V[:len(v)]=v[:n]
env=np.convolve(np.abs(V)[::20],np.ones(400)/400,'same'); env=np.minimum(1,np.interp(np.arange(n),np.arange(len(env))*20,env)/.06)
M=echo(M)
m=np.tanh(V*1.0+M*.5*(1-.45*env)+F*.7*(1-.5*env)); m=m[:int(D*SR)]; m[-2000:]*=np.linspace(1,0,2000); sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,SR)
