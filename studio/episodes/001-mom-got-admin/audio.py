import numpy as np, soundfile as sf, json
from scipy.signal import resample_poly, butter, sosfilt
SR=44100; T=json.load(open('t.json')); L=T['lines']; D=T['dur']; n=int(D*SR)+SR; rng=np.random.default_rng(1)
M=np.zeros(n); F=np.zeros(n); st=lambda i:L[i]['t0']; en=lambda i:L[i]['t1']
def add(b,t,x,g=1):
    i=max(0,int(t*SR)); x=x[:n-i]; b[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
no=lambda d:rng.standard_normal(int(d*SR))
f=lambda m:440*2**((m-69)/12)
def horn(hz,d=.34,g=1):
    t=tt(d); fr=hz*(1+.05*np.exp(-t*60)-.10*(t/d)**3); ph=np.cumsum(fr)/SR; s=2*(ph%1)-1+.6*(2*((ph*1.5)%1)-1)
    s=bp(s,350,1500)*1.6+bp(s,1500,4200)*.5; e=np.minimum(1,t*90)*np.minimum(1,(d-t)*28); return np.tanh(s*2)*e*g
def kick(): t=tt(.22); return np.sin(2*np.pi*(48*t+3.2*(1-np.exp(-t*38))))*np.exp(-t*14)
def clap(): return bp(no(.12),1000,4500)*np.exp(-tt(.12)*38)
def hat(): return bp(no(.04),7000,15000)*np.exp(-tt(.04)*100)
def bass(m,d=.24): t=tt(d); return np.tanh(2.2*np.sin(2*np.pi*f(m)*t))*np.exp(-t*6)*np.minimum(1,t*200)
def pl(m,d=.22): t=tt(d); return (np.sin(2*np.pi*f(m)*t)+.4*np.sin(6*np.pi*f(m)*t)*np.exp(-t*25))*np.exp(-t*13)
def bell(m): t=tt(.35); return np.sign(np.sin(2*np.pi*f(m)*t))*np.exp(-t*14)*.5+np.sign(np.sin(2*np.pi*f(m)*1.5*t))*np.exp(-t*16)*.35
def whoosh(d=.22): t=tt(d); return bp(no(d),500,5000)*np.sin(np.pi*t/d)**2

b=60/140/4;i=0;t=0
# music drops out on punchlines
off=[(st(3)-.1,en(3)+.35),(en(7)-.1,st(8)-.05),(en(9)-.02,en(10)+.1),(en(17)-.1,st(19)-.05),(st(21)-.35,st(25)-.1),(en(25),en(26)+2)]
bs=[33,None,None,33,None,None,45,None,None,33,None,None,36,None,31,None]; mel=[69,None,None,72,None,None,68,None,69,None,64,None,None,None,63,None]
def b808(m,d=.42): t=tt(d); return np.tanh(2.6*np.sin(2*np.pi*np.cumsum(f(m)*(1+.6*np.exp(-t*45)))/SR))*np.exp(-t*4.2)*np.minimum(1,t*300)
def cow(m): t=tt(.2); return (np.sign(np.sin(2*np.pi*f(m)*t))+np.sign(np.sin(2*np.pi*f(m)*1.48*t)))*np.exp(-t*17)*.5
while t<D-.8:
    if not any(p<=t<q for p,q in off):
        k=i%16; r=[0,0,-2,-4][(i//16)%4]
        if bs[k]: add(M,t,b808(bs[k]+r),.5)
        if k in(0,3,8,11): add(M,t,kick(),.45)
        if k in(4,12): add(M,t,clap(),.45)
        if k%2==0 or k in(13,15): add(M,t,hat(),.08)
        if mel[k]: add(M,t,bp(cow(mel[k]+r),400,5000),.13)
    t+=b;i+=1
def key(): return bp(no(.03),1800,6000)*np.exp(-tt(.03)*160)
def ding(ms,g=.16,at=0,gap=.07):
    for j,m in enumerate(ms): t=tt(.5); add(F,at+j*gap,(np.sin(2*np.pi*f(m)*t)+.4*np.sin(4*np.pi*f(m)*t))*np.exp(-t*9),g)
def boom(at,g=1.1): t=tt(.8); add(F,at,np.sin(2*np.pi*(38*t+5*(1-np.exp(-t*22))))*np.exp(-t*5),g); add(F,at,bp(no(.3),200,2500)*np.exp(-tt(.3)*16),g*.55)
def zap(at,g=.2,up=1): t=tt(.3); add(F,at,np.sign(np.sin(2*np.pi*(300*t+up*1900*t*t)))*np.exp(-t*7)*.6,g)
def pop(at): zap(at,.14); ding([76,88],.12,at+.04,.05)
ding([69,73,76,81],.15,.28,.06); boom(.28,.7); boom(st(1)-.03,.7)
for k in(3,7,10,17,19,23,25):
    for j in range(7): add(F,st(k)-.1+j*.075,key(),.5)
    ding([84,91],.09,en(k)-.05,.05)
g=en(3)-.08; boom(g,.9)
for j in range(24): t=tt(.35); add(F,g+rng.random()*.25,np.sin(2*np.pi*rng.uniform(2500,7000)*t)*np.exp(-t*rng.uniform(14,40)),.06)
for j in range(12): add(F,st(4)+j*.11,key(),.35)
t=tt(.2); add(F,en(7)-.04,np.sin(2*np.pi*(700*t-1500*t*t))*np.exp(-t*8),.4)
ding([72,76],.08,st(8)-.05)
t=tt(.5); add(F,en(9)+.0,np.sin(2*np.pi*(900*t-1300*t*t+20*np.sin(2*np.pi*24*t)))*np.exp(-t*5)*.5+bp(no(.5),900,3500)*np.exp(-t*9)*.6,.35)
g=en(10)-.1; boom(g,1.5); t=tt(.95); add(F,g+.05,np.sin(2*np.pi*(1500*t-560*t*t))*np.minimum(1,t*8)*np.exp(-t*2),.16)
for j in range(14): add(F,g+rng.random()*.5,bp(no(.06),500,3000)*np.exp(-tt(.06)*50),.3)
d=en(11)-st(11)+.3; t=tt(d); add(F,st(11)-.12,bp(no(d),300,1400)*np.minimum(1,t*5)*np.minimum(1,(d-t)*5),.16)
ding([67,60],.18,st(11)+.0,.13)
zap(en(12)-.2,.2)
for k in(13,14,15): pop(st(k)-.04)
add(F,st(16)-.1,whoosh(),.25); add(F,st(16)+.45,bp(no(.3),2500,9000)*np.sin(np.pi*tt(.3)/.3)**2,.2)
for j in range(4): ding([79+j*3],.12,en(17)-.35+j*.07)
boom(st(18)-.06,.8); boom(st(19)+.95,1.2); ding([55,49],.2,st(19)+1.0,.12); boom(st(20)-.04,.6)
t=tt(1.2); add(F,st(21)+.3,np.sin(2*np.pi*np.cumsum(170+90*t+18*np.sin(2*np.pi*9*t))/SR)*np.sin(np.pi*t/1.2)*.6+bp(no(1.2),200,600)*np.sin(np.pi*t/1.2)*.3,.14)
for j in range(4): boom(st(22)-.05+j*.37,.45)
d=st(25)-st(22); t=tt(d); add(M,st(22)-.1,(np.sin(2*np.pi*f(33)*t)+.6*np.sin(2*np.pi*f(40)*t)+.3*np.sin(2*np.pi*f(45)*t))*np.minimum(1,t*3)*np.minimum(1,(d-t)*5),.2)
g=en(22)-.42; boom(g,1.2)
for m in(57,61,64,69,73,76): t=tt(1.5); add(F,g,(2*((f(m)*t)%1)-1)*np.exp(-t*2.2)*np.minimum(1,t*60),.05)
ding([81,85,88,93],.12,g+.05)
g=en(23)-.12; boom(g,1.5); t=tt(.5); add(F,g,np.sin(2*np.pi*(420*t-330*t*t))*np.exp(-t*4),.3)
g=en(24)-.35; ding([69,73,76,81,85],.16,g,.05); boom(g,.8)
g=en(25)-.04; t=tt(.36); add(F,g,np.sin(2*np.pi*(1500*t-1500*t*t))*np.minimum(1,t*20)*.8,.2); boom(g+.33,1.6)
boom(en(26)+.12,.9); add(F,en(26)+.12,sum(np.sign(np.sin(2*np.pi*q*tt(.7)))*np.exp(-tt(.7)*4) for q in(98,104)),.07)
v,_=sf.read('voice.wav'); v=resample_poly(v,147,80); V=np.zeros(n); V[:len(v)]=v[:n]
env=np.convolve(np.abs(V)[::20],np.ones(400)/400,'same'); env=np.minimum(1,np.interp(np.arange(n),np.arange(len(env))*20,env)/.06)
m=np.tanh(V*1.0+M*.42*(1-.4*env)+F*.72); m=m[:int(D*SR)]; m[-2000:]*=np.linspace(1,0,2000); sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,SR)
