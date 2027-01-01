from voicekit import record
N='NARR'
L=[('hook',N,None,"You're geeked as FUCK and your grandma just challenged you to a race.",.25),
('laugh',N,None,"You laugh because this old lady can barely get off the fucking couch.",.25),
('slip',N,None,"She takes off her slippers.",.2),
('bro',N,None,"BRO.",.25),
('stretch',N,None,"She starts stretching.",.2),
('why',N,None,"WHY IS GRANDMA WARMING UP?",.3),
('line',N,None,"You get to the starting line and she says...",.15),
('ready','af_nicole',.95,"You ready, sweetheart?",.25),
('yeah',N,None,"You say yeah.",.2),
('gone',N,None,"She counts to three and immediately disappears.",.25),
('finish',N,None,"YOU TURN AROUND AND THIS BITCH IS ALREADY AT THE FINISH LINE.",.25),
('irs',N,None,"She's 78 YEARS OLD AND RUNNING LIKE SHE OWES THE FUCKING IRS MONEY.",.3),
('looks',N,None,"Then she looks at you and says...",.15),
('next','af_nicole',.95,"Maybe next time, sweetheart.",.3),
('sonned',N,None,"BRO I JUST GOT FUCKING SONNED BY MY GRANDMA.",.6)]
record(L)
