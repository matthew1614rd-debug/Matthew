from sfx import *
emphasis_thumps()
boing(st(2)-.05,.18)                                  # looks up: WAIT
steps(st(3)+.2,en(3)-st(3)+.6,.42,.12)                # slow walk into the kitchen
click(en(3)+.35,.5); whoosh(en(3)+.35,.5,.3)          # fridge opens
choir(en(3)+.45,2.6,.17)                              # heavenly sting
sparkle(st(5)+.2)
magic(en(5)+.15,1.3,.3); boom(en(5)+.9,.35)           # into the cheese dimension
for j in range(3): whoosh(st(8)+j*.5,.4,.12)          # flying food
sparkle(st(9)+.1,10,.05)
for j in range(4): whoosh(st(10)+j*.28,.2,.16)        # looking around
scratch(st(11)-.35,.4)                                # hard cut back to the kitchen
thump(st(14)+.05,.25)
whoosh(st(15),.9,.15)                                 # slow zoom
finish()
