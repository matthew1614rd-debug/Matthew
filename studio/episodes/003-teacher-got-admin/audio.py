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

b=60/144/4;i=0;t=0
# music drops out on punchlines
off=[(st(2)-.1,en(2)+.35),(st(5)-.1,en(5)),(st(8)-.1,st(10)-.1),(en(12)-.05,en(15)-.1),(st(17)-.05,st(18)+.1),(st(20)-.1,D)]
bs=[33,None,None,33,None,None,36,None,33,None,None,45,None,31,None,None]; mel=[69,None,69,None,None,72,None,None,68,None,64,None,None,67,None,None]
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

def pour_(d,lo,hi): t=tt(d); return bp(no(d),lo,hi)*np.minimum(1,t*6)*np.minimum(1,(d-t)*6)
def typ(k,n=7):
    for j in range(n): add(F,st(k)-.1+j*.075,key(),.5)
    ding([84,91],.09,en(k)-.05,.05)
def ring(d,rev=False):
    t=tt(d); x=(np.sin(2*np.pi*1900*t)+.7*np.sin(2*np.pi*2630*t)+.4*np.sin(2*np.pi*4100*t))*(.55+.45*np.sign(np.sin(2*np.pi*22*t))); return x*np.minimum(1,(d-t)*12)
def scratch(at): t=tt(.45); add(F,at,np.sin(2*np.pi*(900*t-1300*t*t+20*np.sin(2*np.pi*24*t)))*np.exp(-t*5)*.5+bp(no(.45),900,3500)*np.exp(-t*9)*.6,.32)
def cricket(at,n=2):
    for j in range(n): t=tt(.3); add(F,at+j*.45,np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*24*t)>0)*np.sin(np.pi*t/.3),.05)
def fan(at,g=.15): ding([69,73,76,81,85],g,at,.05)
def sad(at): 
    for j,m in enumerate((62,61,60,59)): t=tt(.34 if j<3 else .8); add(F,at+j*.3,bp((2*((f(m)*t*(1+.004*np.sin(2*np.pi*6*t)))%1)-1),200,1600)*np.minimum(1,t*30)*np.minimum(1,(t[-1]-t)*10),.2)
def crowd(at,d=.9): t=tt(d); add(F,at,sum(bp(no(d),a,a*1.5) for a in(500,900,1500))*np.minimum(1,t*8)*np.minimum(1,(d-t)*3)*(.8+.2*np.sin(2*np.pi*7*t)),.13)

fan(.22,.12); boom(.25,.7)
for k in(2,5,8,10,15,20): typ(k)
g=en(2)+.40; pop(g); boom(g,.8)
for j in range(3): t=tt(.22); add(F,st(4)+.5+j*.4,np.sin(2*np.pi*155*t)*np.sign(np.sin(2*np.pi*27*t))*np.minimum(1,(.22-t)*30),.22)
add(F,en(5)-.06,whoosh(.4),.45); add(F,st(6)-.1,pour_(.95,600,5000),.2)
for j in range(16): add(F,st(6)+.8+j*.045,bp(no(.05),900,4500)*np.exp(-tt(.05)*70),.4)
add(F,st(7)-.3,ring(.85),.12); crowd(st(7)+.35,.9)
g=en(8)-.05; r=ring(.8)[::-1]; add(F,g,r*np.linspace(0,1,len(r)),.12); t=tt(2.2); add(F,g,bp(no(2.2),400,2600)*(.5+.5*np.sin(2*np.pi*(4*t+3*t*t)))*np.minimum(1,(2.2-t)*4),.16); add(F,g,np.sin(2*np.pi*(300*t+160*t*t))*np.minimum(1,(2.2-t)*4),.05)
pop(st(11)+.45); pop(st(12)+.5); boom(en(12)-.05,.6); add(F,en(12)-.05,pour_(1.0,1500,8000),.22)
for j in range(4): boom(st(13)+.2+j*.42,.4)
d=st(15)-st(13); t=tt(d); add(M,st(13)-.1,(np.sin(2*np.pi*f(33)*t)+.5*np.sin(2*np.pi*f(40)*t))*np.minimum(1,t*2)*np.minimum(1,(d-t)*5),.2)
g=en(15)-.06; boom(g,1.5); fan(g,.17); crowd(g,1.2); fan(g+.3,.1)
g=en(16)-.42; ding([88,93,100],.14,g,.05); boom(g,1.1); boom(en(16)-.75,.4)
scratch(st(17)-.08); boom(st(18)-.05,.6)
t=tt(.5); add(F,en(18)+.02,np.sin(2*np.pi*(900*t-800*t*t))*np.exp(-t*3),.18); boom(en(18)+.3,.6)
for j in range(9): add(F,st(19)-.05+j*.185,kick(),.3)
g=en(20)-.04; pop(g); boom(g,.9); cricket(g+.35,1); boom(st(21)-.05,.7); sad(en(21)-.02)

v,_=sf.read('voice.wav'); v=resample_poly(v,147,80); V=np.zeros(n); V[:len(v)]=v[:n]
env=np.convolve(np.abs(V)[::20],np.ones(400)/400,'same'); env=np.minimum(1,np.interp(np.arange(n),np.arange(len(env))*20,env)/.06)
m=np.tanh(V*1.0+M*.42*(1-.4*env)+F*.72); m=m[:int(D*SR)]; m[-2000:]*=np.linspace(1,0,2000); sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,SR)
