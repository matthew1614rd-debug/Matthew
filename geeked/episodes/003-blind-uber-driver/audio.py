from sfx import *
for i in range(1,len(L)): whoosh(st(i)-.08,.25,.18)
emphasis_thumps()
# engine hum while the car is on screen
t=tt(D); add(0,lp(no(D),150)*1.6*np.minimum(1,t*2),.12)
screech(.3,1.0,.18)
click(st(1)+.2,.6); sparkle(st(1)+(en(1)-st(1))*.7,8,.06)
ding([76],st(2),.1)
click(st(4)+.4,.5); boom(st(4)+.9,.3)
honk(st(5)+.1); screech(st(5)+.2,1.2,.25); crash(st(5)+(en(5)-st(5))*.75,.5)
crash(st(8)+.35,.9); for j in range(6): add(st(8)+.5+j*.12,bp(no(.08),1500,6000)*np.exp(-tt(.08)*40),.12)
beep(st(9)+.5,.12,1500,.12); beep(st(9)+.7,.12,1900,.12)
honk(en(10)-1.0,.5,.3); screech(en(10)-.8,.8,.2)
finish()
