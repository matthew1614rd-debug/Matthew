from voicekit import record
# The Midnight Snack Incident (owner's script, Jan 2 2027). He speaks every line himself; lines kept exactly as written.
# Line 0 is always the signature intro, same speed every episode.
N='NARR'
L=[('intro',N,.95,"YOU'RE GEEKED AS FUCK.",.9),
('hungry',N,.76,"Bro... I'm hungry as shit.",1.0),
('wait',N,None,"WAIT. WE GOT CHEESE.",.7),
('life',N,.78,"This shit about to change my life.",2.4),
('omg',N,None,"OH MY FUCKING GOD.",.9),
('gold',N,.84,"THE GOLDEN TREASURE.",2.7),
('bro',N,.55,"BROOOOO.",.15,{'say':'Bro.'}),
('dim',N,None,"I'M IN THE CHEESE DIMENSION.",1.2),
('beaut',N,.86,"YOU BEAUTIFUL SON OF A BITCH.",1.2),
('take','am_onyx',.8,"Take the cheese.",.5,{'echo':1,'low':1.1}),
('who',N,None,"WHO THE FUCK IS TALKING?",1.6),
('mom1','af_sarah',1.0,"What are you doing?",.8),
('sand',N,.75,"...making a sandwich.",.9,{'say':'Making a sandwich.'}),
('mom2','af_sarah',1.0,"Why are you holding shredded cheese?",.8),
('mind',N,.78,"Mind your business.",1.6),
('time',N,.74,"Time is a social construct.",1.6)]
record(L,narr_speed=.84)
