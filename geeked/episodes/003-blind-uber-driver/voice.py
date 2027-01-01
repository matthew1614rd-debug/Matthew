from voicekit import record
N='NARR'
L=[('hook',N,None,"You're geeked as FUCK and your Uber driver just pulled up.",.25),
('shades',N,None,"You open the door and realize this motherfucker is wearing sunglasses.",.25),
('pm',N,None,"It's 11 PM.",.2),
('nosun',N,None,"There's no sun.",.25),
('late',N,None,"You get in anyway because you're already 20 minutes late.",.25),
('curb',N,None,"Bro starts driving and immediately gets on the sidewalk.",.2),
('wtf',N,None,"You're like WHAT THE FUCK?",.25),
('relax','am_michael',.95,"Relax, I've been driving for 30 years.",.25),
('mailbox',N,None,"BRO YOU'VE BEEN DRIVING INTO A FUCKING MAILBOX FOR 30 YEARS.",.3),
('gps',N,None,"Then he asks you to read the GPS.",.2),
('pilot',N,None,"NAH BRO YOU'RE THE DRIVER. WHY AM I THE FUCKING PILOT?",.6)]
record(L)
