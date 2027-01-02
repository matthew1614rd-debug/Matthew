from voicekit import record
# The Midnight Snack Incident (owner's script, Jan 2 2027). He speaks every line himself; lines kept exactly as written.
# Line 0 is always the signature intro, same speed every episode.
N='NARR'
L=[('intro',N,.95,"YOU'RE GEEKED AS FUCK.",.55),
('hungry',N,.82,"Bro... I'm hungry as shit.",.7),
('wait',N,None,"WAIT. WE GOT CHEESE.",.5),
('life',N,.84,"This shit about to change my life.",1.3),
('omg',N,None,"OH MY FUCKING GOD.",.45),
('gold',N,.9,"THE GOLDEN TREASURE.",1.4),
('bro',N,.55,"BROOOOO.",.15,{'say':'Bro.'}),
('dim',N,None,"I'M IN THE CHEESE DIMENSION.",.7),
('beaut',N,.9,"YOU BEAUTIFUL SON OF A BITCH.",.7),
('take','am_onyx',.8,"Take the cheese.",.2,{'echo':1,'low':1.1}),
('who',N,None,"WHO THE FUCK IS TALKING?",1.0),
('mom1','af_sarah',1.0,"What are you doing?",.45),
('sand',N,.8,"...making a sandwich.",.45,{'say':'Making a sandwich.'}),
('mom2','af_sarah',1.0,"Why are you holding shredded cheese?",.45),
('mind',N,.85,"Mind your business.",.9),
('time',N,.78,"Time is a social construct.",1.2)]
record(L,narr_speed=.9)
