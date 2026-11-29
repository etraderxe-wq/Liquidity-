# validates the ICT entry-model candles used in scene 4 and the plan math
c=[(21100,21115,21094,21098),(21098,21105,21085,21088),(21088,21115,21086,21110),(21110,21112,21090,21093),(21093,21096,21070,21074),(21074,21080,21055,21058),(21058,21061,21030,21036),(21036,21058,21034,21054),(21054,21060,21044,21047),(21047,21050,21032,21034),(21034,21036,21018,21024),(21024,21030,21019,21027),(21027,21068,21025,21065),(21065,21078,21046,21074),(21074,21076,21056,21060),(21060,21062,21039,21045),(21045,21070,21043,21066),(21066,21090,21062,21086),(21086,21112,21082,21108),(21108,21117,21100,21114)]
for i,(o,h,l,cl) in enumerate(c): assert h>=max(o,cl) and l<=min(o,cl),i
SSL=21030;assert c[6][2]==SSL and all(x[2]>SSL for x in c[7:10]) and c[10][2]<SSL          # SSL swept by c10
assert c[10][3]>c[10][2]+3                                                                    # wick below, rejected
MSS=max(x[1] for x in c[7:10]);assert MSS==21060 and c[12][3]>MSS                             # displacement body-close above swing high
f0,f1=c[11][1],c[13][2];assert f1>f0                                                          # bullish FVG 21030–21046
E,SL,TP=21040,21015,21115;assert f0<=E<=f1 and SL<c[10][2] and E-SL==25 and TP-E==75
assert c[15][2]<=E and all(x[2]>SL for x in c[15:]) and c[19][1]>=TP and all(x[1]<TP for x in c[15:19])
assert max(c[0][1],c[2][1])==TP==c[0][1]==c[2][1]                                             # EQH = BSL target
D=[300,400,500,600,600,600];assert sum(D)==3000
ok={a+b for a in (-100,200,300) for b in (-100,200,300,0)}|{200,300,-100};assert all(d in ok for d in D)  # reachable with ≤2 trades
assert 25*2*2==100 and 75*2*2==300 and max(D)/3000<.5
print('ok')
