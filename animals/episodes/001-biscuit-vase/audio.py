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

b=60/138/4;i=0;t=0
# music drops out on punchlines
off=[(st(6)-.15,st(7)-.1),(st(10)-.15,D)]
bs=[36,None,None,36,None,36,None,None,41,None,None,41,None,43,None,None]; mel=[76,None,79,None,81,None,79,None,76,None,74,None,72,None,74,None]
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
def crash(at):
    boom(at,1.0)
    for j in range(14): t=tt(.3); add(F,at+rng.random()*.35,np.sin(2*np.pi*rng.uniform(2200,6500)*t)*np.exp(-t*rng.uniform(12,30)),.14)
    add(F,at,bp(no(.5),1500,9000)*np.exp(-tt(.5)*7),.5)
def sparkle(at,n=12,g=.08):
    for j in range(n): t=tt(.35); add(F,at+j*.06,np.sin(2*np.pi*f(84+(j*5)%12)*t)*np.exp(-t*10),g)
def patter(at,d,g=.12):
    k=0
    while k*.11<d: add(F,at+k*.11,bp(no(.04),300,1800)*np.exp(-tt(.04)*80),g); k+=1
def click(at): add(F,at,bp(no(.02),2000,7000)*np.exp(-tt(.02)*200),.8); t=tt(.12); add(F,at+.05,np.sin(2*np.pi*900*t)*np.exp(-t*40),.3)
def whoosh2(at,g=.5): add(F,at,whoosh(.35),g)
def boing(at,g=.18): t=tt(.4); add(F,at,np.sin(2*np.pi*(220*t+300*np.sin(2*np.pi*6*t)*t))*np.exp(-t*6),g)

crash(.42)
t=tt(1.2); add(F,st(1),bp(no(1.2),80,500)*np.minimum(1,t*4)*np.minimum(1,(1.2-t)*3),.25)
for j in range(8): add(F,st(1)+.2+j*.25,key(),.35)
patter(st(2),2.2,.14); whoosh2(st(2)+.6,.3); whoosh2(st(2)+1.4,.3)
ding([72,79],.12,st(3)+.1,.1)
boing(st(4)+.3); ding([76,84],.14,st(4)+1.15,.08)
for j in range(10): add(F,st(5)+j*.16,whoosh(.12),.25)
sparkle(st(6)-.05,16,.1)
click(st(7)+.05)
ding([72,76,79,84],.1,st(8)+.1,.12)
sparkle(st(9)+.2,8,.05)
ding([79,74],.14,st(10)+1.2,.18)

v,_=sf.read('voice.wav'); v=resample_poly(v,147,80); V=np.zeros(n); V[:len(v)]=v[:n]
env=np.convolve(np.abs(V)[::20],np.ones(400)/400,'same'); env=np.minimum(1,np.interp(np.arange(n),np.arange(len(env))*20,env)/.06)
m=np.tanh(V*1.0+M*.42*(1-.4*env)+F*.72*(1-.55*env)); m=m[:int(D*SR)]; m[-2000:]*=np.linspace(1,0,2000); sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,SR)
