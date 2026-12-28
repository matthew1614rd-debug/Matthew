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

b=60/132/4;i=0;t=0
# music drops out on punchlines
off=[(en(2)-.02,en(3)+.1),(en(5)-.05,st(6)-.05),(st(7)-.1,en(7)+.25),(st(9)+.6,en(10)+.1),(st(13)+.85,st(15)-.1),(st(17)-.1,st(20)+.55),(en(21)+.05,D)]
bs=[36,None,None,36,None,None,43,None,41,None,None,41,None,None,43,None]; mel=[72,None,76,None,79,None,None,76,None,77,None,81,None,79,None,None]
def b808(m,d=.36): t=tt(d); return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f(m)*(1+.5*np.exp(-t*45)))/SR))*np.exp(-t*5)*np.minimum(1,t*300)
while t<D-.8:
    if not any(p<=t<q for p,q in off):
        k=i%16; r=[0,0,-3,-5][(i//16)%4]
        if bs[k]: add(M,t,b808(bs[k]+r),.5)
        if k in(0,6,8): add(M,t,kick(),.45)
        if k in(4,12): add(M,t,clap(),.45)
        if k%2==0: add(M,t,hat(),.08)
        if mel[k]: add(M,t,pl(mel[k]+r),.17)
    t+=b;i+=1
def ding(ms,g=.16,at=0,gap=.07):
    for j,m in enumerate(ms): t=tt(.5); add(F,at+j*gap,(np.sin(2*np.pi*f(m)*t)+.4*np.sin(4*np.pi*f(m)*t))*np.exp(-t*9),g)
def boom(at,g=1.1): t=tt(.8); add(F,at,np.sin(2*np.pi*(38*t+5*(1-np.exp(-t*22))))*np.exp(-t*5),g); add(F,at,bp(no(.3),200,2500)*np.exp(-tt(.3)*16),g*.55)
def thud(at,g=.8): t=tt(.3); add(F,at,np.sin(2*np.pi*(60*t+3*(1-np.exp(-t*30))))*np.exp(-t*13),g); add(F,at,bp(no(.1),300,1800)*np.exp(-tt(.1)*45),g*.5)
def down(at,d=.6,g=.3,h=620): t=tt(d); fr=h*np.exp(-t*3.2/d*.8); ph=2*np.pi*np.cumsum(fr)/SR; add(F,at,(np.sin(ph)+.35*np.sin(2*ph))*np.minimum(1,t*60)*np.minimum(1,(d-t)*12),g)
def up(at,d=.5,g=.25,h=260): t=tt(d); fr=h*np.exp(t*1.5/d); ph=2*np.pi*np.cumsum(fr)/SR; add(F,at,(np.sin(ph)+.3*np.sin(2*ph))*np.minimum(1,t*30)*np.minimum(1,(d-t)*12),g)
def low(at,g=.15): ding([69,64],g,at,.12)
def tick(at,n=9,gap=.036,g=.12):
    for j in range(n): t=tt(.05); add(F,at+j*gap,np.sin(2*np.pi*f(88-j*1.5)*t)*np.exp(-t*60),g)
ding([72,79],.2,.02,.07); boom(.32,.7)
for j,d in enumerate((.98,1.11,1.24)): ding([79+j*4],.17,d)
ding([76,79,84,88],.14,st(1)+.3,.05)
add(F,st(2)-.12,whoosh(),.25); tick(en(2)+.05,10,.034,.2); down(en(2)+.04,.5,.28); boom(en(2)+.38,.6)
for j in range(3): low(st(4)+.1+j*.5,.07)
boom(st(5)-.06,.7)
for j in range(5): down(en(5)+j*.13,.35,.16,560-j*45); thud(en(5)+.16+j*.13,.8)
ding([76,72],.16,st(6)+.3); down(st(6)+.93,.9,.32,500)
for j in range(5): thud(st(7)-.05+j*.2,.16)
for j in range(2): t=tt(.55); add(F,st(8)+.15+j*.75,bp(no(.55),90,420)*np.sin(np.pi*t/.55)**2*(1+.8*np.sin(2*np.pi*27*t)),.5)
up(st(9)+.62,.22,.3,500); boom(st(9)+.66,1.2); ding([88,95],.16,st(9)+.7,.05)
for j in range(12): add(F,st(11)+j*.1,hat(),.3 if j%2 else .5)
ding([72,74],.2,st(12)+.25,.09)
low(st(13)+.4,.14); low(st(13)+.72,.14); down(st(13)+.9,.75,.4,560); thud(st(13)+1.2,.7)
up(en(14)+.02,.42,.25); ding([72,76,79,84],.16,en(14)+.32,.05)
for j in range(7): add(F,st(15)-.1+j*.17,whoosh(.16),.3)
boom(st(16)-.05,1.0); up(st(16)-.05,.9,.2,420)
for j in range(10): ding([84+(j*5)%12],.07,st(16)+j*.09)
d=st(19)-st(17)-.1; t=tt(d); add(M,st(17)-.1,(np.sin(2*np.pi*f(33)*t)+.5*np.sin(2*np.pi*f(39)*t)+.25*np.sin(2*np.pi*f(45)*t)*(1+np.sin(2*np.pi*7*t)))*np.minimum(1,t*3)*np.minimum(1,(d-t)*5),.22)
boom(st(18)-.12,1.3)
for m in(57,60,63,69): t=tt(1.2); add(F,st(18)-.1,(2*((f(m)*t)%1)-1)*np.exp(-t*2.6)*np.minimum(1,t*60),.05)
d=en(19)-st(19)+.2; t=tt(d); add(M,st(19)-.1,np.sin(2*np.pi*120*t+2*np.sin(2*np.pi*60*t))*np.minimum(1,t*5)*np.minimum(1,(d-t)*8),.09)
g=st(20)+.54; add(F,g,bp(no(.12),800,6000)*np.exp(-tt(.12)*35),.9); boom(g,1.1); down(g+.05,.45,.35,900); thud(g+.76,1.5)
for j in range(3): up(st(21)-.05+j*.08,.45,.13,300+j*70)
ding([72,76,79,84,88],.14,st(21)+.45,.05); boom(st(21)+.45,.6)
for k,h in((22,620),(23,470),(24,350)): add(F,st(k)-.14,whoosh(.18),.3); tick(st(k)+.2,9,.036,.14); down(st(k)+.2,.42,.26,h); boom(st(k)+.5,.35+.2*(k-22))
down(en(25)-.02,.4,.3,420); boom(en(25)+.38,1.7); t=tt(.12); add(F,en(25)+.68,np.sin(2*np.pi*(1800*t-6000*t*t))*np.exp(-t*20),.2)
v,_=sf.read('voice.wav'); v=resample_poly(v,147,80); V=np.zeros(n); V[:len(v)]=v[:n]
env=np.convolve(np.abs(V)[::20],np.ones(400)/400,'same'); env=np.minimum(1,np.interp(np.arange(n),np.arange(len(env))*20,env)/.06)
m=np.tanh(V*1.0+M*.42*(1-.4*env)+F*.72); m=m[:int(D*SR)]; m[-2000:]*=np.linspace(1,0,2000); sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,SR)
