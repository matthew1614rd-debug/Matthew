from voicekit import record
N='NARR'
L=[('hook',N,None,"You're cooked as FUCK and suddenly the fire alarm starts going off.",.25),
('still',N,None,"You're sitting there completely still.",.25),
('ceiling',N,None,"Everyone's running outside and you're just staring at the ceiling like it's giving you instructions.",.25),
('grab',N,None,"Your friend grabs your arm and screams...",.1),
('go','am_liam',1.15,"BRO WE GOTTA GO!",.25),
('wall',N,None,"You stand up, grab your backpack, put it on backwards, and walk directly into a fucking wall.",.25),
('prof',N,None,"Then the professor starts yelling...",.1),
('calm','am_eric',1.05,"EVERYBODY STAY CALM!",.25),
('micro',N,None,"BITCH THE BUILDING IS BEEPING LIKE A FUCKING MICROWAVE.",.3),
('outside',N,None,"You finally make it outside and realize...",.2),
('shoes',N,None,"YOU FORGOT YOUR FUCKING SHOES.",.6)]
record(L)
