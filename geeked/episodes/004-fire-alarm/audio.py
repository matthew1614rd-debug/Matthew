from sfx import *
for i in range(1,len(L)): whoosh(st(i)-.08,.25,.15)
emphasis_thumps()
# fire alarm: loud beeps until you are outside, quieter once outside
t=0
while t<D:
    beep(t,.22,3100,.14 if t<st(9)-.1 else .04); t+=.5
steps(st(2),en(2)-st(2),.09,.12)
whoosh(st(3)+.3,.3,.3)
boing(st(5)+(en(5)-st(5))*.4); boom(st(5)+(en(5)-st(5))*.78,.7); sparkle(st(5)+(en(5)-st(5))*.8,10,.06)
for j in range(4): beep(st(8)+(en(8)-st(8))*.5+j*.3,.15,2400,.18)
ding([60,55],st(10)+.1,.12,.2)
wah(en(10)-.2,[62,61,60,58])
finish()
