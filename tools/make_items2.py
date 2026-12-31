# second part of make_items.py: medicine, paper, tools, bags, salvage; then build, unwrap, bake
def tray(w,d,h,r_,z0,m,wall=.0010,inner=True): # a pressed tin box, open on top
    Q=rr(w,d,r_,5); q=[(x*(1-.0045/w*2),y*(1-.0045/d*2)) for x,y in Q]; i_=[(x*(1-wall*2/w),y*(1-wall*2/d)) for x,y in Q]; L_=[(q,z0),(Q,z0+.0035),(Q,z0+h),(i_,z0+h)]+([(i_,z0+.004),([(x*.0,y*.0) for x,y in Q],z0+.004)] if inner else []); L_=[([(0,0) for _ in Q],z0)]+L_; n=len(Q); return grid(lambda u,v:(lambda l:(*l[0][round(u*n)%n],l[1]))(L_[round(v*(len(L_)-1))]),n,len(L_)-1,m,cu=True,smooth=35)
def hinge(y,z,m=None): [sweep([(x-.014,y,z),(x+.014,y,z)],.0042,.0042,m or steelm,2,8,None,50) for x in (-.05,.05)]
def lidtop(z,flip=1,h=.012): # the lid, its rim and the raised plate with the print
    W,Dp=.1712,.1162; Q=rr(W,Dp,.0125,5); n=len(Q); s=lambda k:[(x*(1-2*k/W),y*(1-2*k/Dp)) for x,y in Q]; L_=[(s(.0012),0),(Q,0),(Q,h-.0035),(s(.0012),h-.0010),(s(.0040),h),(s(.0100),h),(s(.0115),h-.0009),(s(.0135),h-.0009),(s(.0150),h),([(0,0)]*n,h)]; grid(lambda u,v:(lambda l:(*l[0][round(u*n)%n],l[1]+z))(L_[round(v*9)]),n,9,enam,cu=True,smooth=35); plane(.142,.088,(0,0,z+h+.0003),label('aid',.42,.12,(120,84,52)),(-90,0,0))
def latch(y,z): box(.026,.0030,.017,(0,y-.0014,z),chromem,.0011); box(.018,.0032,.0045,(0,y-.0034,z-.0052),chromem,.0011); sweep([(-.0105,y-.0018,z+.0086),(.0105,y-.0018,z+.0086)],.0032,.0032,chromem,2,8)
@D('aid',512)
def _(): tray(.170,.115,.0330,.012,-.0225,enam,inner=False); box(.1660,.111,.001,(0,0,.0102),darkm,0); lidtop(.0108); latch(-.0580,.0060); hinge(.0588,.0105)
def tape_(at,rot,R0,w,m,core=.0095,n=28): grid(lambda u,v:(lambda p,a:(p[0]*math.cos(a),p[1],p[0]*math.sin(a)))([(core,-w/2),(R0-.0008,-w/2),(R0,-w/2+.0008),(R0,w/2-.0008),(R0-.0008,w/2),(core,w/2),(core,-w/2)][round(v*6)],6.28319*u),n,6,m,cu=True,at=at,rot=rot,smooth=35)
adhes=M('adhes',lambda k:(k.mix(k.noise(60),(206,186,152),(226,208,176)),.8,[(k.wave(150,'X'),.35,.0005)])); packp=M('packp',lambda k:(k.mix(k.ramp(k.wave(16.,'X'),.80,.84),(222,220,206),(168,40,34)),.7,[(k.noise(60,5),.5,.0016)]))
def groll(at,rot,R0=.0195,w=.044): # rolled gauze: the turns show at its ends
    N=72; T_=4.5; grid(lambda u,v:(lambda a,r_:(r_*math.cos(a),(v-.5)*w*(1+.012*math.sin(a*7)),r_*math.sin(a)))(6.28319*T_*u,.0035+(R0-.0035)*u),N,4,gauzm,at=at,rot=rot,smooth=60); cyl(R0*.96,w*.965,at,gauzm,(rot[0]+90,rot[1],rot[2]),20,.0004)
@D('open_aid',512)
def _():
    tray(.170,.115,.0330,.012,-.0225,enam); latch(-.0580,-.004); hinge(.0588,.0105); groll((-.054,-.022,.0030),(0,0,4)); groll((-.052,.026,.0030),(0,0,-6),.0185); tape_((.0,-.030,.0005),(90,0,0),.0200,.016,adhes); box(.050,.036,.0045,(.052,-.030,-.0120),packp,.0014,(0,0,3)); box(.050,.036,.0045,(.054,-.028,-.0070),packp,.0014,(2,0,-5)); box(.046,.040,.012,(.004,.030,-.0110),gauzm,.003,(0,0,2)); [sweep(curve([(.036,.020,-.010),(.055,.0225+s*.004,-.0085),(.078,.0215+s*.0008,-.009)],4),[.007]*5+[.005]*3+[.0022],[.0013]*9,chromem,6,6,(0,1,0)) for s in (-1,1)]; push(box(.060,.024,.0032,(.052,.040,-.0110),gauzm,.001,(0,0,-8)),lambda p,n:Vector((0,0,0)))
@D('aid_lid',256)
def _(): lidtop(0.); [setattr(q,'location',(q.location.x,q.location.y-.0575,q.location.z-.0060)) for q in PARTS]; Q=rr(.169,.114,.0118,5); extr(Q,.0010,enam,0,(0,-.0575,.0040))
@D('gauze',256)
def _(): groll((0,0,0),(0,0,0),.0215,.045); grid(lambda u,v:(-.002+.030*u,(v-.5)*.044,-.0215+.0014*math.sin(u*5)+.0016*u),6,3,gauzm,two=.0004); [sweep(curve([(.028,(q-.5)*.040,-.0205),(.032,(q-.5)*.041,-.0200+.001*(i%3)),(.0355,(q-.5)*.038,-.0212)],2),.0005,.0005,gauzm,2,3,cap=False) for i,q in enumerate(np.linspace(.05,.95,8))]
# ================================================================ paper
clothk=M('clothk',lambda k:(worn(k,k.mix(k.noise(60),(24,24,24),(44,43,40)),(110,104,92),.4,.0014,.8)[0],.85,[(k.m('MAXIMUM',k.wave(160,'X'),k.wave(160,'Y')),.4,.0005)]))
@D('notebook',512)
def _():
    m=label('notebook',.55,.15,(176,168,146),wearw=.0026,spots=.74); Q=[(x,y) for x,y in rr(.157,.212,.007,5)]; Q=[(max(x,-.0785) if x>-.07 else -.0785,y if x>-.07 else math.copysign(.106,y)) for x,y in Q]; seen=[]; [seen.append(q) for q in Q if q not in seen]
    for s in (-1,1): o=extr(seen,.0015,m,.0003,(0,0,s*.0068),lab=front('z')); cuts(o,0) if False else None
    grid(lambda u,v:(.0755*sg(math.cos(6.28319*u),.12)-.0010,.1035*sg(math.sin(6.28319*u),.12),-.0060+.0120*v),40,2,pages,cu=True,smooth=30); sweep([(-.0775,-.1062,0),(-.0775,0,0),(-.0775,.1062,0)],.0165,.0050,clothk,5,14,(0,0,1)); [box(.0190,.2122,.0004,(-.0690,0,s*.00772),clothk,0) for s in (-1,1)]
    grid(lambda u,v:(.030+.045*u,-.1035-.006*v+.0004*math.sin(u*40),-.0012+.0003*math.sin(u*9)),12,1,pages)
@D('pencil',256)
def _():
    py=M('py2',lambda k:(worn(k,k.img('pencil'),(196,150,98),.3,.0006,.76)[0],.30,[(k.noise(160),.10,.0003)])); cone=grain('conew','X',(214,176,122),(186,140,88),0.); grid(lambda u,v:(-.0600+.1255*v+(.0030*(round(u*12)%2) if v>.99 else 0),.0037*(1 if round(u*12)%2==0 else .8660)*math.cos(6.28319*u),.0037*(1 if round(u*12)%2==0 else .8660)*math.sin(6.28319*u)),12,3,py,cu=True,lab=lambda u,v,p:(v,(u*6)%1.*.9+.05),smooth=20)
    lathe([(.0035,.0645),(.0013,.0790)],cone,n=12,rot=(0,90,0)); lathe([(.00135,.0788),(.0009,.0835),(.0003,.0858),(0,.0860)],solid('lead_',(52,52,54),.35),n=8,rot=(0,90,0)); lathe([(.0039,-.0735),(.0041,-.0728),(.0039,-.0720),(.0039,-.0700),(.0036,-.0693),(.0041,-.0686),(.0036,-.0679),(.0041,-.0672),(.0036,-.0665),(.0039,-.0655),(.0039,-.0605),(.0037,-.0598)],brassm,n=14,rot=(0,90,0)); push(lathe([(0,-.0858),(.0022,-.0856),(.0034,-.0842),(.0037,-.0815),(.0036,-.0725)],solid('eras',(206,122,116),.85,0,None,.001,.5,220,.14,.6),n=12,rot=(0,90,0)),lambda p,n:Vector((0,0,0)))
@D('chalk',256)
def _(): push(lathe([(0,-.0360),(.0030,-.0362),(.0046,-.0350),(.0050,-.0320),(.0051,-.012),(.0052,.010),(.0053,.0300),(.0051,.0345),(.0040,.0372),(.0018,.0380),(0,.0380)],M('chk',lambda k:(k.mix(k.ramp(k.noise(80,5),.4,.7),(216,212,200),(242,239,230)),1.,[(k.noise(240,5),.6,.0008),(k.vor(300),.3,.0006)])),n=16,rot=(0,90,0),smooth=55),lambda p,n:n*.0004*fbm(p,160,2,3)-n*max(0,p.x-.024)*.12*max(0,p.y/.005))
@D('note',384)
def _(): e=np.random.default_rng(3).random(40)*.0022; grid(lambda u,v:((u-.5)*.140+(e[int(v*20)] if u<.01 else 0),(v-.5)*.180,.0030*abs(math.sin((v*3)*pi))*(-1)**int(v*3.001)+.0022*abs(math.sin(u*2*pi))+.0030*math.sin(u*4+v*3)-.004*u*u),14,18,label('notep',.92,.45),smooth=20,two=.0003)
@D('map',512)
def _():
    g=np.random.default_rng(8); e=g.random((4,60))*.0026; tri=lambda t:abs((t%2)-1)
    def f(u,v): i,j=int(u*24),int(v*24); return ((u-.5)*.210+(e[0][j] if i==0 else 0)-(e[1][j] if i==24 else 0),(v-.5)*.210+(e[2][i] if j==0 else 0)-(e[3][i] if j==24 else 0),.0068*tri(u*4)+.0052*tri(v*3)+.0008*nz((u*5,v*5,1),1)-.004)
    grid(f,24,24,label('map2',.92,.4),smooth=14,two=.0003)
@D('coin',256)
def _():
    nk=M('nk',lambda k:(k.mix(k.ramp(k.noise(60),.3,.7),(140,138,130),(182,180,170)),k.ramp(k.noise(80),.3,.7,.24,.42),[(k.noise(300),.10,.0002)]),1)
    gear([(0,-.0007),(.0112,-.0007),(.0114,-.0009),(.0121,-.0009),(.0121,.0009),(.0114,.0009),(.0112,.0007),(0,.0007)],nk,48,.00022,z=(-.00095,.00095),smooth=25)
    def face(n): return M('face_'+n,lambda k:(k.mix(k.ramp(k.img(n),.25,.75),k.mix(k.noise(70),(98,94,84),(124,120,108)),(190,188,178)),.33,[(k.img(n),1.,.0009)]),1)
    for n,s in (('coin_a',1),('coin_b',-1)): grid(lambda u,v:(.0112*v*math.cos(6.28319*u),s*.0112*v*math.sin(6.28319*u),s*.00078),40,2,face(n),cu=True,lab=lambda u,v,p,s=s:(p.x/.0232+.5,s*p.y/.0232+.5))
# ================================================================ instruments
@D('compass',512)
def _():
    gear([(0,-.0092),(.0255,-.0092),(.0280,-.0086),(.0300,-.0072),(.0308,-.0050),(.0312,-.0030),(.0312,.0040),(.0306,.0058),(.0296,.0070)],brassm,46,.0008,z=(-.0035,.0045)); lathe([(.0296,.0070),(.0304,.0078),(.0304,.0092),(.0292,.0098),(.0270,.0094),(.0262,.0080),(.0262,.0032)],brassm,n=46); grid(lambda u,v:(.0262*v*math.cos(6.28319*u),.0262*v*math.sin(6.28319*u),.0032),40,2,label('compass',.5,.08),cu=True,lab=lambda u,v,p:(p.x/.0524+.5,p.y/.0524+.5))
    [box(.0008,.0022 if i%3 else .0038,.0006,(.0282*math.sin(i*pi/18),.0282*math.cos(i*pi/18),.0097),darkm if i else crowm,0,(0,0,-i*10)) for i in range(36)]; sweep([(0,.030,0),(0,.0350,0)],.0085,.0065,brassm,3,10); lathe([(0,0),(.0042,0),(.0046,.0008),(.0046,.0032),(.0038,.0040),(0,.0040)],brassm,(0,.0345,0),(-90,0,0),14); sweep([(p[0],p[1],0) for p in [(.0088*math.cos(a),.0420+.0082*math.sin(a)) for a in np.linspace(-1.9,4.99,22)]],.0021,.0021,brassm,2,7); lathe([(0,0),(.0016,.0004),(.0018,.0018),(.0008,.0030),(0,.0032)],brassm,(0,0,.0032),n=10)
@D('watch',512)
def _():
    pl=solid('wpl',(40,40,38),.48,0,(92,88,80),.0010,.10,200); Q=rr(.0372,.0400,.0085,4); extr(Q,.0072,pl,.0016,(0,0,-.0004),seg=2); extr(rr(.0318,.0290,.0040,4),.0022,pl,.0007,(0,.0008,.0040)); box(.0270,.0200,.0010,(0,.0018,.0052),M('wlcd2',lambda k:((126,138,110),.12,[])),.0004); [box(.0032,.0052,.0028,(s*.0192,y,0),chromem,.0008) for s in (-1,1) for y in (-.0095,.0095)]; [lathe([(0,0),(.0014,0),(.0014,.0004),(0,.0005)],steelm,(x,y,.0036),n=8) for x in (-.0150,.0150) for y in (-.0165,.0165)]; plane(.018,.0032,(0,-.0112,.0052),label('torch',.4,.05),(-90,0,0))
    P=curve([(0,.034*math.cos(a)*.82,-.026+.0275*math.sin(a)) for a in np.linspace(math.radians(120),math.radians(420),9)],3); sweep(P,[.0215]*3+[.0190]*(len(P)-6)+[.0215]*3,.0030,rubbr,7,10,(1,0,0),40)
    for i in range(3,len(P)-3,2): d=(P[i+1]-P[i-1]).normalized(); q=P[i]-Vector((0,0,-.026)); o=q.normalized()*.0017; box(.0165,.0012,.0009,tuple(P[i]+Vector((0,o.y,o.z))),rubbr,0,(math.degrees(math.atan2(d.z,d.y)),0,0))
    buckle((0,0,-.0546),.0240,.0130,chromem,(90,0,0),.0010)
# ================================================================ bags
def pouch(sx,sy,sz,at,m,e=3.4,amp=.004,seed=0,nu=28,nv=14,sag=.0,rot=(0,0,0),crown=.10): # a filled bag, round corners, folds that hang
    def f(u,v):
        a=6.28319*u; t=v*2-1; z=sz/2*sg(math.sin(t*pi/2),2/e*1.6); k=abs(math.cos(t*pi/2))**(2/e*.62); b=1+sag*(-t); x,y=sx/2*sg(math.cos(a),2/e)*k*b,sy/2*sg(math.sin(a),2/e)*k*b; w=fbm((x*8,y*8,z*5),1.4,seed,4); fold=math.sin(x*70+seed+3*nz((x*6,y*6,z*6),1,seed))*.35*k; return (x+amp*w*sg(math.cos(a),1.),y+amp*(w+fold)*sg(math.sin(a),1.),z+amp*.8*w)
    return grid(f,nu,nv,m,cu=True,at=at,rot=rot,smooth=80)
@D('pack',1024)
def _():
    pouch(.325,.165,.420,(0,.005,-.005),canv,4.2,.0060,11,34,18,.05); pouch(.225,.075,.185,(0,-.098,-.090),canv,4.0,.0048,12,26,12,.06); [pouch(.055,.110,.180,(s*.178,.0,-.085),canv,3.4,.0040,20+s,18,10,.08) for s in (-1,1)]
    def flap(u,v): # the lid: from the back over the top and down the front
        P=[(.088,.175),(.075,.212),(.030,.232),(-.030,.230),(-.082,.206),(-.100,.165),(-.106,.110),(-.108,.062)]; t=v*7; i=min(6,int(t)); f_=t-i; y,z=[a+(b-a)*f_ for a,b in zip(P[i],P[i+1])]; x=(u-.5)*.350*(1-.05*max(0,v-.75)*4); e=max(0,abs(u-.5)-.42)/.08; return (x,y,z-.030*e*e*(v<.62)-.004*e+.0045*fbm((x,y,z),16,5,3)+(.012*abs(math.sin(u*pi))**.6*(v>.99))*-1)
    grid(flap,24,21,canv,smooth=80); q=[Vector(flap(i/24,1.)) for i in range(25)]; sweep([p+Vector((0,-.0015,0)) for p in q],.0062,.0062,lead,2,7,None,70); [sweep([Vector(flap(u,i/21))+Vector((0,-.0005,.001)) for i in range(0,22)],.0055,.0055,lead,2,6,None,70) for u in (0,1)]
    def pf(u,v): return ((u-.5)*.235,-.130-.0080*math.sin(min(1,v*2.2)*pi/2)-.0035*v,.012-.072*v-.010*abs(math.sin(u*pi))**.6*(v>.99)+.002*fbm((u*3,v*3,1),1.5,2,2))
    grid(pf,18,8,canv,smooth=80); sweep([Vector(pf(i/18,1.)) for i in range(19)],.0048,.0048,lead,2,6,None,70)
    for x in (-.088,.088): # leather straps with buckles, over lid and pocket
        P=[Vector(flap(x/.350+.5,i/21))+Vector((0,-.0030,.0030 if i<10 else 0)) for i in range(6,22)]; P+=[Vector((x,-.121,.036)),Vector((x,-.141,.006)),Vector((x,-.1455,-.030)),Vector((x,-.1480,-.066)),Vector((x,-.1475,-.092))]; sweep(P,.0240,.0034,lead,6,8,(1,0,0),50); buckle((x,-.1500,-.052),.036,.030,brassm,(-4,0,0),.0017); [lathe([(0,0),(.0014,.0),(.0014,.0003),(0,.0003)],darkm,(x,-.1497,-.072-i*.010),(90,0,0),6) for i in range(2)]; box(.030,.0030,.0085,(x,-.1500,-.0745),lead,.001)
    for s in (-1,1):
        P=curve([(s*.045,.070,.195),(s*.070,.128,.168),(s*.098,.158,.085),(s*.106,.152,-.020),(s*.112,.118,-.115),(s*.122,.082,-.165)],5); k=len(P); sweep(P,[.030+.020*math.sin(min(1,i/k*1.6)*pi)**.7 for i in range(k)],[.006+.009*math.sin(min(1,i/k*1.6)*pi)**.6 for i in range(k)],webb,4,10,(1,0,0),60); buckle((s*.110,.1295,-.085),.036,.026,steelm,(18,0,0),.0016)
    sweep(curve([(-.034,.066,.205),(-.030,.066,.243),(0,.066,.254),(.030,.066,.243),(.034,.066,.205)],4),.016,.0068,lead,3,8,(0,1,0),60)
    grid(lambda u,v:(-.170+.340*v,-.010+(.046+.0020*math.sin(v*40))*math.cos(6.28319*u)*(1-.10*(abs(v-.5)>.49)),-.252+(.046+.0020*math.sin(v*40))*math.sin(6.28319*u)*(1-.10*(abs(v-.5)>.49))),20,16,wooly,cu=True,smooth=70); [grid(lambda u,v:(lambda r_:(s*.1695,-.010+r_*math.cos(6.28319*3.5*u),-.252+r_*math.sin(6.28319*3.5*u)+0*v))(.004+.041*u+.0062*v*(u<.86)),64,1,wooly,smooth=20) for s in (-1,1)]; [grid(lambda u,v:(s*.1690,-.010+.044*v*math.cos(6.28319*u),-.252+.044*v*math.sin(6.28319*u)),18,1,canvd,cu=True) for s in (-1,1)]
    [grid(lambda u,v:(x+(v-.5)*.024,-.010+.0492*math.cos(6.28319*u),-.252+.0492*math.sin(6.28319*u)),22,1,lead,cu=True,smooth=70) for x in (-.095,.095)]; grid(lambda u,v:((u-.5)*.066,-.1355-.0055*math.sin(v*2),-.105-.038*v),4,3,leam) if False else None
    seam([Vector(flap(i/24,.965))+Vector((0,-.0008,0)) for i in range(1,24)],thread,.0060,.0040,.0014,(0,-1,.1)); seam([Vector(pf(i/18,.90))+Vector((0,-.0008,0)) for i in range(1,18)],thread,.0060,.0040,.0014,(0,-1,.1))
@D('satchel',768)
def _():
    pouch(.300,.092,.215,(0,.004,-.004),leam,5.2,.0036,14,34,16,.03)
    def flap(u,v):
        P=[(.050,.078),(.046,.103),(.018,.112),(-.020,.110),(-.048,.096),(-.056,.060),(-.0585,.010),(-.0595,-.040),(-.0590,-.072)]; t=v*8; i=min(7,int(t)); f_=t-i; y,z=[a+(b-a)*f_ for a,b in zip(P[i],P[i+1])]; w=.312*(1-.0*v); x=(u-.5)*w; c=max(0,abs(u-.5)-.36)/.14; up=.030*(1-math.sqrt(max(0,1-c*c)))*max(0,(v-.72)/.28); return (x,y+.0016*fbm((x,y,z),22,5,3)-.0010,z+up+.0016*fbm((x,y,z),20,9,2))
    grid(flap,26,24,leam,smooth=80); e=[Vector(flap(0,i/24)) for i in range(0,25)]+[Vector(flap(i/26,1.)) for i in range(1,26)]+[Vector(flap(1.,i/24)) for i in range(24,-1,-1)]; sweep([p+Vector((0,-.0008,.0004)) for p in e],.0046,.0046,lead,2,6,None,70)
    seam([Vector(flap(.030,i/24))+Vector((0,-.0010,.0004)) for i in range(11,23)]+[Vector(flap(.03+.94*i/24,.965))+Vector((0,-.0010,.0002)) for i in range(0,25)]+[Vector(flap(.970,i/24))+Vector((0,-.0010,.0004)) for i in range(22,10,-1)],thread,.0050,.0034,.0013,(0,-1,.05))
    for x in (-.085,.085):
        P=[Vector(flap(x/.312+.5,i/24))+Vector((0,-.0034,.0014)) for i in range(9,25)]+[Vector((x,-.0590,-.084)),Vector((x,-.0555,-.098))]; sweep(P,.0230,.0032,lead,6,8,(1,0,0),50); buckle((x,-.0650,-.050),.034,.028,brassm,(0,0,0),.0017); box(.029,.0030,.0078,(x,-.0650,-.0705),lead,.001); [lathe([(0,0),(.0013,0),(.0013,.0003),(0,.0003)],darkm,(x,-.0642,-.012+i*.011),(90,0,0),6) for i in range(3)]
    for s in (-1,1): sweep([(s*.1535,.004,.045),(s*.1560,.004,.075),(s*.1555,.004,.092)],.024,.0040,lead,6,8,(0,1,0)); sweep([(s*.1555,.004+.0130*math.cos(a),.1030+.0110*math.sin(a)) for a in np.linspace(-.6,2*pi-.61,18)],.0034,.0034,brassm,2,7)
    P=curve([(-.1555,.004,.110),(-.146,.006,.165),(-.105,.010,.250),(-.045,.012,.302),(0,.012,.315),(.045,.012,.302),(.105,.010,.250),(.146,.006,.165),(.1555,.004,.110)],5); k=len(P); sweep(P,[.022+.018*max(0,1-abs(i/k-.5)/.14)**.5 for i in range(k)],[.0036+.0040*max(0,1-abs(i/k-.5)/.14)**.5 for i in range(k)],lead,6,8,(0,1,0),60); buckle((.128,.0080,.205),.032,.026,brassm,(0,24,90),.0016); box(.080,.0016,.030,(0,.0520,.030),lead,.0006)
# ================================================================ salvage
def board(w,h,t,sd,at=(0,0,0),rot=(0,0,0),n=30): # broken plasterboard: the paper tears further in than the core
    Q=torn(w,h,sd,n,.13); g=np.random.default_rng(sd); k1,k2=1-.09*g.random(n)**1.6,1-.13*g.random(n)**1.4; tr=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4()
    L_=[(0,-t/2+.0004,None),(1,-t/2+.0004,None),(1.012,-t*.18,None),(.992,t*.10,None),(1.006,t*.30,None),(1,t/2-.0004,None),(0,t/2-.0004,None)]; o=grid(lambda u,v:(lambda q,l:(q[0]*l[0]+.0011*g.normal()*(l[0]>0),q[1]*l[0]+.0011*g.normal()*(l[0]>0),l[1]))(Q[round(u*n)%n],L_[round(v*6)]),n,6,gypm,cu=True,smooth=28); o.matrix_world=tr@o.matrix_world
    for z,k,m in ((t/2,k1,wallp),(-t/2,k2,backp)): o=extr([(x*q,y*q) for (x,y),q in zip(Q,k)],.0009,m,0,smooth=1); o.matrix_world=tr@Matrix.Translation((0,0,z))
@D('drywall',512)
def _(): board(.250,.195,.0127,4); board(.115,.090,.0127,9,(.072,-.045,.0150),(7,5,38),22); [blob((x,y,.0085),(s,s*.8,s*.6),gypm,i,0,1) for i,(x,y,s) in enumerate(((-.03,-.05,.0045),(-.012,-.062,.003),(.012,.02,.0035),(-.055,.012,.0028)))]
D('drywall_x',64)(lambda:box(.01,.01,.01,(0,0,0),gypm)) if False else None
@D('stud',512)
def _():
    n=18; g=np.random.default_rng(4); jag=[(.0,0)]+[(g.random()*.030+.004,0) for _ in range(40)]
    def f(u,v): # a sawn end at -x, a broken one at +x
        a=6.28319*u; X=[-.3100,-.3085,-.29,-.16,0,.14,.22,.262,.280][round(v*8)]; y,z=.0190*sg(math.cos(a),.16),.0445*sg(math.sin(a),.16); x=X+(.034*fbm((y*40,z*60,1.),1.6,3,3)+.012*math.sin(z*150) if v>.99 else 0)+(.008*fbm((y*40,z*50,2.),1.6,5,2) if .85<v<.99 else 0); return (x,y+.0008*math.sin(X*9),z)
    grid(f,n*2,8,woodst,cu=True,lab=lambda u,v,p:(p.x/.62+.5,(p.z/.089+.5) if abs(abs(p.y)-.019)<.004 else .02),smooth=30)
    grid(lambda u,v:(-.3100+.0004*math.sin(u*9),.0186*(u*2-1),.0441*(v*2-1)),2,4,frayw)
    for i in range(34): # the splinters of the break
        y,z=(g.random()-.5)*.034,(g.random()-.5)*.083; x0=.262+.034*fbm((y*40,z*60,1.),1.6,3,3); l=.012+.040*g.random()**2; sweep([(x0-.018,y,z),(x0+l*.4,y*1.02,z*1.01),(x0+l,y*1.05+.002*g.normal(),z*1.03+.002*g.normal())],[.0062,.0046,.0004],[.0042,.0030,.0003],frayw if i%3 else woodx,4,5,None,30)
    grid(lambda u,v:(.274+.030*fbm((.017*(u*2-1)*40,.0425*(v*2-1)*60,1.),1.6,3,3),.0182*(u*2-1),.0440*(v*2-1)),5,12,frayw,smooth=20); nail((-.262,.002,.052),(14,-9,0),.060,.0016); nail((-.225,-.006,.049),(-6,22,30),.060,.0016,None,1.); nail((.120,.004,.050),(8,16,0),.060,.0016)
def rustscrew(at,rot,l=.022): lathe([(0,-l),(.0018,-l*.86),(.0021,0),(.0042,.0010),(.0046,.0022),(.0040,.0034),(.0014,.0038),(.0014,.0024),(0,.0024)],nailm,at,rot,10)
@D('scrap',512)
def _():
    t=.0014; X,Y,Z=.096,.054,.044; tr=Matrix.Translation((-.020,.0,-.004))@Euler((.10,.16,.35)).to_matrix().to_4x4(); k0=len(PARTS) # an electrical box, its knockouts half open
    box(X,Y,t,(0,0,-Z/2),galvm,.0004); [box(X,t,Z,(0,s*Y/2,0),galvm,.0004) for s in (-1,1)]; [box(t,Y,Z,(s*X/2,0,0),galvm,.0004) for s in (-1,1)]
    for s in (-1,1):
        for x in (-.028,.0,.028): cyl(.0100,.0010,(x,s*(Y/2+.0009),-.002),galvm if x else darkm,(90,0,0),18,.0003)
        lathe([(0,0),(.0035,.0),(.0040,.0007),(.0,.0012)],steelm,(s*.040,0,-Z/2+.0008),n=8); box(.012,.012,t,(s*(X/2-.007),0,Z/2-.001),galvm,.0003); cyl(.0022,.0020,(s*(X/2-.006),0,Z/2),darkm,(0,0,0),8,0)
    cyl(.0095,.0009,(X/2+.004,.004,.004),galvm,(0,72,0),16,.0002)
    for o in PARTS[k0:]: o.matrix_world=tr@o.matrix_world
    C=[(-.016,.012),(-.0145,.012),(-.0145,-.0005),(.0145,-.0005),(.0145,.012),(.016,.012),(.016,-.002),(-.016,-.002)] # a length of track, bent
    N=9; pts=[(-.098+.196*i/N,.026+.004*math.sin(i),.034+(.0 if i<5 else (i-5)*.0095)-.002*i) for i in range(N+1)]; grid(lambda u,v:(lambda p,c:(p[0]+c[0]*.35,p[1]+c[0]*.94,p[2]+c[1]))(pts[round(v*N)],C[round(u*8)%8]),8,N,galvm,cu=True,smooth=20)
    P=[(-.070,-.052,-.014),(-.030,-.048,-.004),(.020,-.050,.004),(.062,-.058,.020),(.088,-.070,.046)]; sweep(curve(P,3),.0165,[.0165]*6+[.0095]*2+[.0140]*5,galvm,2,14,(0,1,0),60,False); sweep(curve(P,3),.0145,[.0145]*6+[.0075]*2+[.0120]*5,darkm,2,12,(0,1,0),60,False); rustscrew((.050,.002,-.020),(76,0,40)); rustscrew((.066,.014,-.021),(84,0,-50)); rustscrew((.036,-.026,-.021),(80,20,10))
@D('wire',512)
def _():
    g=np.random.default_rng(9)
    for q,(m,r0,z0,n) in enumerate(((clb,.0540,-.008,3.3),(clw,.0505,.002,2.3),(copm,.0575,.004,1.2))): P=[(r0*(1+.045*math.sin(a*2.1+q)+.03*math.sin(a*.7))*math.cos(a+q),r0*(1+.045*math.cos(a*1.7+q*2))*math.sin(a+q),z0+.0062*math.sin(a*1.3+q*2)+.0010*a) for a in np.linspace(0,6.283*n,int(20*n))]; e=Vector(P[-1]); d=(Vector(P[-1])-Vector(P[-2])).normalized(); P+=[tuple(e+d*.020+Vector((.004,.0,.004))),tuple(e+d*.042+Vector((.012*(q+1)*.6,.004*q,.002)))]; w=.0066 if m is not copm else .0026; sweep(P,w,w,m,2,7 if m is not copm else 5,None,70); T0,T1=Vector(P[-1]),(Vector(P[-1])-Vector(P[-2])).normalized(); [sweep([T0-T1*.002+Vector((0,o*.0008,o*.0006)),T0+T1*.010+Vector((0,o*.0020,o*.001)),T0+T1*.017+Vector((.001*o,o*.0042,o*.0022))],.0014,.0014,copm,2,5) for o in (-1,0,1)] if m is not copm else None
    for a in (.5,2.7,4.6): c=Vector((.0525*math.cos(a),.0525*math.sin(a),0)); r_=Vector((math.cos(a),math.sin(a),0)); sweep([c+r_*.0115*math.cos(t)+Vector((0,0,.0135*math.sin(t)))+Vector((-math.sin(a),math.cos(a),0))*.0016*t for t in np.linspace(0,14.5,26)],.0021,.0021,clw if a!=2.7 else clb,2,5,None,70); s=c+r_*.0115; sweep([s,s+r_*.007+Vector((0,0,.004)),s+r_*.012+Vector((0,0,.001))],.0019,.0019,clw if a!=2.7 else clb,2,5)
@D('insul',512)
def _():
    g=np.random.default_rng(31)
    for i in range(4): # layers of the batt, pulled apart a little
        Q=torn(.205-.010*i,.160-.006*i,40+i,34,.10); z=-.026+i*.0175; h=.0215; n=34; L_=[(0,-.5),(.55,-.5),(.93,-.42),(1.02,-.10),(1.0,.22),(.90,.44),(.55,.5),(0,.5)]; o=grid(lambda u,v:(lambda q,l:(lambda x,y:(x,y,z+h*l[1]+.0065*fbm((x,y,i*.3),20,3,3)))(q[0]*l[0],q[1]*l[0]))(Q[round(u*n)%n],L_[round(v*7)]),n,7,wool2,cu=True,smooth=80); push(o,lambda p,q:q*.0040*fbm(p,60,i,3))
    for i in range(46): a=g.random()*6.28; r_=np.array((math.cos(a)*.096,math.sin(a)*.074,-.026+.060*g.random())); d=np.array((math.cos(a),math.sin(a),g.normal()*.6))*(.008+.012*g.random()); sweep([r_*.93,r_+d*.5+g.normal(size=3)*.002,r_+d+g.normal(size=3)*.004],[.0010,.0008,.0002],[.0010,.0008,.0002],fib,2,3,None,80,False)
    Q=torn(.225,.170,77,30,.09); o=extr(Q,.0009,label('kraft',.85,.6),0,(0,0,-.0390),lab=front('z')); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm,faces=bm.faces); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=1); bm.to_mesh(o.data); bm.free(); push(o,lambda p,q:Vector((0,0,.0045*fbm(p,16,6,3)+.012*max(0,(abs(p.x)-.088)/.03)))); bpy.ops.object.shade_smooth_by_angle(angle=1.2)
@D('nails',256)
def _():
    g=np.random.default_rng(6)
    for i in range(17): l=.062 if i%4 else .046; a=g.random()*360; nail((g.normal()*.013,g.normal()*.013,-.004+i*.0011),(90+g.normal()*5,0,a),l,.00155,nailm if i%3 else nailb,(1. if i==5 else (-.8 if i==11 else 0)))
    rustscrew((.018,-.022,.004),(84,0,120),.026); rustscrew((-.024,.012,.006),(80,0,-40),.026)
@D('concrete',512)
def _():
    o=stone(.092,concm,5,3,12,(1.,.80,.60),.05); [setattr(v,'co',Vector((v.co.x,v.co.y,min(v.co.z,.036+.0006*nz(v.co,60))))) for v in o.data.vertices]; o.data.update(); Q=[(x*.80,y*.76) for x,y in torn(.150,.112,3,26,.10)]; extr(Q,.0014,plast_,0,(.002,-.002,.0368),smooth=1); [blob((.092*x,.074*y,z),(s,s*.8,s*.7),concm,i,0,1) for i,(x,y,z,s) in enumerate(((.80,.2,.004,.009),(-.70,.45,-.010,.011),(.1,-.86,.002,.010)))]
    P=curve([(-.060,.018,-.006),(.040,.022,.004),(.098,.030,.014),(.128,.026,.030)],5); sweep(P,.0100,.0100,rebar,2,10); [sweep([P[i]+(P[min(i+1,len(P)-1)]-P[i])*0+Vector((0,.0058*math.cos(t),.0058*math.sin(t))) for t in np.linspace(0,6.28,9)],.0020,.0020,rebar,2,4) for i in range(8,len(P)-1)]
@D('fabricr',512)
def _(): # folded twice, the edge frayed
    P=[]; H_=.0075
    for i in range(5):
        y=lambda t,i=i:(-.072+.004*(i%2)+t*(.146-.005*i)); s=[y(k/7) for k in range(8)]; s=s if i%2==0 else s[::-1]; P+=[(yy,-.017+i*H_+.0012*math.sin(yy*60+i)) for yy in s]; P+=[((s[-1]+(.0036 if i%2==0 else -.0036)),-.017+(i+.5)*H_)] if i<4 else []
    t=.0056; n=len(P); g=np.random.default_rng(3); sh=[.0035*g.normal() for _ in range(6)]
    def f(u,v):
        k=round(v*(n-1)); a,b,c=P[max(0,k-1)],P[k],P[min(n-1,k+1)]; d=np.array((c[0]-a[0],c[1]-a[1])); d=d/max(1e-6,np.linalg.norm(d)); nn=np.array((-d[1],d[0])); q=6.28319*u; X=.1010*sg(math.cos(q),.14)+sh[min(4,k//9)]; o=nn*(t/2*sg(math.sin(q),.6)); return (X+.0012*fbm((X*9,b[0]*9,b[1]*30),2,4,3),b[0]+o[0],b[1]+o[1]+.0024*fbm((X,b[0],b[1]*.4),26,2,3))
    grid(f,34,n-1,clA,cu=True,smooth=70,caps=True)
    for i in range(44): s=-1 if i%2 else 1; y=-.066+.138*g.random(); z=-.017+H_*int(g.integers(5)); l=.004+.008*g.random(); sweep([(s*.098,y,z),(s*(.102+l*.5),y+.001*g.normal(),z+.001*g.normal()),(s*(.102+l),y+.003*g.normal(),z-.002*g.random())],.0007,.0007,thread if i%3 else clA,2,3,None,80,False)
# ================================================================ tools
@D('hammer',512)
def _():
    Z=[-.1500,-.1490,-.1440,-.1300,-.1120,-.0900,-.0650,-.0350,0,.0400,.0800,.1080,.1200,.1520]; W=[.020,.0265,.0310,.0325,.0310,.0275,.0262,.0258,.0236,.0212,.0205,.0212,.0205,.0195]; T_=[.016,.0205,.0240,.0250,.0242,.0222,.0212,.0206,.0184,.0158,.0148,.0150,.0140,.0130]; sweep([(.0016*math.sin(z*16),0,z) for z in Z],W,T_,hick,2.5,16,(1,0,0),60); sweep([(0,0,z) for z in (-.1512,-.1500,-.1380)],[.018,.0272,.0326],[.015,.0212,.0252],crowm,2.5,16,(1,0,0),60); box(.0145,.0022,.0010,(0,0,.1522),steelm,0); box(.0022,.0100,.0010,(0,0,.1522),steelm,0)
    sweep([(0,0,.1210),(0,0,.1240),(0,0,.1370),(0,0,.1500),(0,0,.1520)],[.0250,.0275,.0285,.0275,.0250],[.0200,.0225,.0235,.0225,.0200],steelm,5,16,(1,0,0),40); sweep([(-.0100,0,.1370),(-.0180,0,.1370),(-.0260,0,.1370),(-.0330,0,.1370),(-.0355,0,.1370),(-.0460,0,.1370),(-.0480,0,.1370)],[.0225,.0190,.0165,.0190,.0245,.0250,.0232],[.0225,.0190,.0165,.0190,.0245,.0250,.0232],steelm,2.6,16,(0,1,0),32)
    for s in (-1,1): P=curve([(.0090,s*.0058,.1385),(.0220,s*.0068,.1420),(.0380,s*.0085,.1405),(.0520,s*.0104,.1330),(.0625,s*.0118,.1205)],4); k=len(P); sweep(P,[.0112-.0008*i/k for i in range(k)],[.0215*(1-i/(k-1))**.8+.0016 for i in range(k)],steelm,4.5,10,(0,1,0),40)
@D('crowbar',512)
def _():
    P=curve([(0,0,-.262),(0,0,-.10),(0,0,.08),(0,0,.215),(.0035,0,.262),(.0200,0,.2960),(.0470,0,.3060),(.0720,0,.2930),(.0860,0,.2700)],5); k=len(P); sweep(P,.0192,.0192,crowm,2.9,8,(0,1,0),24)
    sweep([(0,0,-.262),(0,.0004,-.285),(0,.0022,-.308),(0,.0050,-.326),(0,.0075,-.338)],[.0192,.0205,.0245,.0270,.0272],[.0192,.0160,.0095,.0045,.0012],steelm,5,12,(1,0,0),30)
    for s in (-1,1): Q=curve([(.0800,s*.0030,.2810),(.0900,s*.0062,.2620),(.0990,s*.0092,.2380),(.1060,s*.0118,.2130)],4); n=len(Q); sweep(Q,[.0105+.0010*i/n for i in range(n)],[.0165*(1-i/(n-1))**.9+.0012 for i in range(n)],steelm,4.5,10,(0,1,0),30)
# ================================================================ things that make light, and pictures
ribp=solid('ribp',(34,34,33),.62,0,(84,80,72),.0010,.25,260); lens=M('lens',lambda k:((206,214,206),.06,[])); refl=M('refl',lambda k:((206,202,186),.12,[(k.noise(120),.05,.0003)]),1); bulb=M('bulb',lambda k:((250,236,190),.2,[]),0,0,1)
@D('torch',512)
def _(): # an angular two-cell torch; it shines along +x
    r=(0,90,0); al=solid('anod',(40,41,44),.36,1,(172,170,164),.0014,.08,160,.10); lathe([(0,-.1180),(.0120,-.1180),(.0165,-.1168),(.0180,-.1140),(.0180,-.0960),(.0170,-.0950)],al,(0,0,0),r,30); gear([(.0170,-.0950),(.0174,-.0940),(.0174,.0060),(.0170,.0070)],al,30,.0008,(0,0,0),r); lathe([(.0170,.0070),(.0178,.0080),(.0178,.0360),(.0190,.0420),(.0236,.0600),(.0262,.0660),(.0270,.0700),(.0270,.0930),(.0262,.0945),(.0244,.0945),(.0238,.0920)],al,(0,0,0),r,32); lathe([(.0238,.0920),(.0200,.0800),(.0130,.0700),(.0050,.0650),(0,.0650)],refl,(0,0,0),r,28); lathe([(0,.0740),(.0022,.0730),(.0028,.0700),(.0018,.0650)],bulb,(0,0,0),r,10); lathe([(.0272,.0760),(.0278,.0766),(.0278,.0782),(.0272,.0788)],al,(0,0,0),r,32); lathe([(.0272,.0840),(.0278,.0846),(.0278,.0862),(.0272,.0868)],al,(0,0,0),r,32)
    box(.030,.0125,.0040,(.0215,0,.0186),ribp,.0016); [box(.0014,.0085,.0012,(.0135+i*.0026,0,.0212),ribp,.0003) for i in range(6)]; box(.0060,.0060,.0022,(.0310,0,.0212),crowm,.0008); grid(lambda u,v:(-.0040+.0*u+.030*(u) ,.01785*math.sin((v-.5)*1.0-1.5708*1),-.01785*math.cos((v-.5)*1.0-1.5708*1)*1.),4,6,label('torch',.4,.06)); sweep([(-.1180,.0040*math.cos(a),.0040*math.sin(a)+.0125) for a in np.linspace(0,6.28,12)],.0018,.0018,steelm,2,6)
@D('battery',256)
def _(): m=label('battery',.36,.10,(150,150,146)); lathe([(.0166,-.0300),(.0168,-.0150),(.0168,0),(.0168,.0150),(.0166,.0300)],m,n=30); lathe([(0,-.0306),(.0105,-.0306),(.0112,-.0300),(.0140,-.0300),(.0150,-.0308),(.0164,-.0306),(.0166,-.0296)],tinm,n=30); lathe([(.0166,.0296),(.0162,.0305),(.0148,.0305),(.0140,.0296),(.0070,.0296),(.0062,.0302),(.0056,.0326),(.0044,.0332),(0,.0332)],tinm,n=30)
glowm=M('glowm',lambda k:(k.mix(k.noise(30),(150,196,96),(186,224,130)),.22,[(k.noise(60),.06,.0008)]),0,0,0); glowx=M('glowx',lambda k:((200,255,140),.3,[]),0,0,1)
def stick(m): lathe([(0,-.0740),(.0050,-.0738),(.0072,-.0725),(.0078,-.0700),(.0078,.0560),(.0072,.0590),(.0050,.0610),(.0040,.0640)],m,n=16); lathe([(.0040,.0640),(.0058,.0650),(.0060,.0700),(.0045,.0715),(0,.0715)],m,n=12); sweep([(.0060*math.cos(a),0,.0770+.0062*math.sin(a)) for a in np.linspace(-1.45,2*pi-1.70,16)],.0028,.0028,m,2,7)
D('glow',256)(lambda:(stick(glowm),lathe([(.0080,-.040),(.0080,.010)],label('glowl',.4,.05),n=16))); D('glow_on',128)(lambda:stick(glowx))
@D('camera',512)
def _(): # an instant camera, folded lines, 1977; it looks to -y
    b=solid('camb',(44,43,41),.52,0,(112,106,96),.0016,.20,260); l_=solid('camt',(206,196,166),.50,0,(150,140,116),.0016,.10,120); tm=lambda P,w,m,bev=.003,seg=2:None
    def prism(P,w,m,bev=.0030): bm=bmesh.new(); f=bm.faces.new([bm.verts.new((-w/2,y,z)) for y,z in P]); e=bmesh.ops.extrude_face_region(bm,geom=[f]); [setattr(v,'co',v.co+Vector((w,0,0))) for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]; return fin(bm,m,(0,0,0),(0,0,0),bev,2,35)
    prism([(-.062,-.050),(.055,-.050),(.055,-.012),(.030,.006),(-.040,.006),(-.062,-.014)],.112,b); prism([(-.040,.0062),(.030,.0062),(.044,.030),(.040,.050),(-.028,.050),(-.044,.036)],.112,l_); box(.104,.004,.010,(0,-.0615,-.0410),darkm,.001); box(.108,.006,.0050,(0,-.0630,-.0345),b,.0012); box(.108,.006,.0050,(0,-.0630,-.0475),b,.0012)
    lathe([(.0235,0),(.0235,.0060),(.0220,.0075),(.0195,.0075),(.0185,.0050),(.0150,.0045),(.0140,.0015),(.0090,.0010)],b,(-.012,-.0400,.0250),(90,0,0),30); lathe([(.0092,.0012),(.0080,.0030),(.0045,.0042),(0,.0046)],lens,(-.012,-.0400,.0250),(90,0,0),20); box(.026,.004,.020,(.036,-.0400,.0270),lens,.0015); box(.030,.0035,.024,(.036,-.0385,.0270),b,.0015); lathe([(0,0),(.0056,0),(.0060,.0010),(.0055,.0030),(0,.0036)],crowm,(-.0440,-.0395,.0130),(90,0,0),14); box(.026,.016,.012,(.030,.036,.0505),b,.002); box(.018,.002,.008,(.030,.0445,.0510),lens,.0006); grid(lambda u,v:((u-.5)*.1125,-.0623+.0215*v if v<=1 else 0,-.0125+.0185*v),4,1,label('stripes',.5,.05)); [box(.004,.0050,.012,(s*.058,.020,.020),steelm,.001) for s in (-1,1)]
# ================================================================ things made of pool tiles. The label place counts tiles
def _tl(n,gw=.020,a=(206,196,166),b=(226,218,192)):
    def fn(k):
        u=k.n.new('ShaderNodeUVMap'); u.uv_map='lab'; q=k.sep(u.outputs[0]); fr=[k.m('FRACT',q[i]) for i in (0,1)]; e=k.m('MINIMUM',*[k.m('MINIMUM',f,k.m('SUBTRACT',1.,f)) for f in fr]); w=k.n.new('ShaderNodeTexWhiteNoise'); w.noise_dimensions='2D'; c_=k.n.new('ShaderNodeCombineXYZ'); [k.put(c_.inputs[i],k.m('FLOOR',q[i])) for i in (0,1)]; k.l.new(c_.outputs[0],w.inputs['Vector']); g=k.ramp(e,gw*.55,gw); c=k.mix(w.outputs[0],a,b); c=k.mix(k.ramp(k.noise(3.5,5),.45,.75,0,.30),c,(178,158,112)); c=k.mix(g,k.mix(k.noise(40),(112,102,78),(146,134,104)),c); ao=k.m('MULTIPLY',k.ramp(k.ao(.06),.95,.4),.35); c=k.mix(ao,c,(70,70,56)); return c,k.ramp(g,0,1,.9,.14),[(k.ramp(e,gw*.5,gw*2.2),.9,.0030),(k.noise(9),.12,.0040)]
    return M(n,fn)
tl=_tl('tl'); glz=M('glz',lambda k:(worn(k,k.mix(k.noise(22),(210,200,170),(228,220,194)),(150,118,84),.4,.0012,.80)[0],.13,[(k.noise(26),.10,.0012)])); bisq=M('bisq',lambda k:(k.mix(k.noise(60),(150,104,76),(184,140,108)),.95,[(k.wave(26,'X'),.7,.0016),(k.noise(160,5),.5,.0010)])); grout=M('grout',lambda k:(k.mix(k.noise(50),(128,118,94),(160,150,122)),.97,[(k.noise(200,5),.6,.0010)])); glowt=M('glowt',lambda k:((250,240,206),.4,[]),0,0,1)
@D('tile',256)
def _(): Q=rr(.194,.194,.0030,2); n=len(Q); s=lambda k:[(x*(1-k/.097),y*(1-k/.097)) for x,y in Q]; L_=[(s(.0012),-.0012),(Q,.0002),(Q,.0026),(s(.0010),.0042),(s(.0032),.0050),(s(.012),.0051),([(0,0)]*n,.0052)]; grid(lambda u,v:(lambda l:(*l[0][round(u*n)%n],l[1]))(L_[round(v*6)]),n,6,glz,cu=True,smooth=50); o=box(.1916,.1916,.0040,(0,0,-.0030),bisq,.0006,seg=1); [box(.188,.0050,.0012,(0,-.075+i*.030,-.0054),bisq,.0003,seg=1) for i in range(6)]; blob((.055,.060,-.0052),(.020,.014,.0018),grout,3,0,2)
D('c_tiles',512)(lambda:(box(1.2,1.2,.010,(0,0,.005),grout,0),[box(.1940,.1940,.0100,(-.5+i*.2,-.5+j*.2,.0100+((i*7+j*3)%4)*.0005),glz,.0026,seg=1) for i in range(6) for j in range(6)]))
def slabt(w,h,d,z0): # a face of tiles with a rounded top row; its back is y = 0
    grid(lambda u,v:((u-.5)*w,-d,z0+v*h),6,12,tl,lab=lambda u,v,p:(u*w/.2,v*h/.2)); grid(lambda u,v:((u-.5)*w,-d*math.cos(v*pi/2),z0+h+.012*math.sin(v*pi/2)),6,4,glz,smooth=60); [grid(lambda u,v:(s*w/2,-d*u,z0+h*v),1,1,grout) for s in (-1,1)]; grid(lambda u,v:((u-.5)*w,-d*v,z0),1,1,grout)
D('c_tilew',512)(lambda:slabt(1.2,2.4,.014,-1.2))
def loft(L_,m,lab,n=None,smooth=40,close=True): n=n or len(L_[0][0]); return grid(lambda u,v:(lambda l:(*l[0][round(u*n)%n],l[1]))(L_[round(v*(len(L_)-1))]),n,len(L_)-1,m,cu=close,lab=lab,smooth=smooth)
def round_(w,d,r_,n=7): return rr(w,d,r_,n)
def lens_(Q): o=[0.]; [o.append(o[-1]+math.dist(Q[i],Q[(i+1)%len(Q)])) for i in range(len(Q))]; return o
def wallt(w,d,r_,z0,z1,step=.1,flip=False): Q=round_(w,d,r_); S_=lens_(Q); per=round(S_[-1]/step)/S_[-1]; n=len(Q); k=max(1,round((z1-z0)/step)); return grid(lambda u,v:(*Q[round(u*n)%n],z0+(z1-z0)*v),n,k,tl,cu=True,lab=lambda u,v,p:(S_[round(u*n)]*per,(z1-z0)/step*v),smooth=50,flip=flip)
def ringt(A,B,z,m=None,k=3,drop=.02): n=len(A); return grid(lambda u,v:(lambda a,b,q:(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,z-drop*(1-math.sin(pi*(.12+.76*q)))**1.))(A[round(u*n)%n],B[round(u*n)%n],v),n,k*2,m or glz,cu=True,smooth=70)
@D('c_tbench',768)
def _(): # a rounded bench, 1.4 m
    W,Dp,h=1.4,.48,.44; wallt(W,Dp,.17,.05,h-.02); wallt(W-.06,Dp-.06,.15,0,.05); A,B=round_(W,Dp,.17),round_(W-.07,Dp-.07,.14); n=len(A); grid(lambda u,v:(A[round(u*n)%n][0]*(1-v*.052)+0,A[round(u*n)%n][1]*(1-v*.15),h-.02+.02*math.sin(v*pi/2)),n,4,glz,cu=True,smooth=70); C=[(x*(1-.052),y*(1-.15)) for x,y in A]; grid(lambda u,v:(C[round(u*n)%n][0]*(1-v),C[round(u*n)%n][1]*(1-v),h),n,5,tl,cu=True,lab=lambda u,v,p:(p.x/.1,p.y/.1),smooth=30)
@D('c_tub',1024)
def _(): # a sunken-looking bath with a broad rim; water stands at .40
    W,Dp,h=1.62,.92,.52; wallt(W,Dp,.26,0,h-.025); A=round_(W,Dp,.26); B=round_(W-.26,Dp-.26,.16); n=len(A)
    grid(lambda u,v:(lambda a:(a[0]*(1-.018*(1-math.cos(v*pi/2))),a[1]*(1-.032*(1-math.cos(v*pi/2))),h-.025+.025*math.sin(v*pi/2)))(A[round(u*n)%n]),n,4,glz,cu=True,smooth=70); A2=[(x*(1-.018),y*(1-.032)) for x,y in A]; grid(lambda u,v:(A2[round(u*n)%n][0]*(1-v)+B[round(u*n)%n][0]*v,A2[round(u*n)%n][1]*(1-v)+B[round(u*n)%n][1]*v,h),n,2,tl,cu=True,lab=lambda u,v,p:(p.x/.1,p.y/.1),smooth=30)
    C=round_(W-.30,Dp-.30,.14); grid(lambda u,v:(lambda a,b:(a[0]*(1-v)+b[0]*v,a[1]*(1-v)+b[1]*v,h-.022*math.sin(v*pi/2)))(B[round(u*n)%n],C[round(u*n)%n]),n,3,glz,cu=True,smooth=70); wallt(W-.30,Dp-.30,.14,.12,h-.022,flip=True); grid(lambda u,v:(C[round(u*n)%n][0]*(1-v),C[round(u*n)%n][1]*(1-v),.12-.02*v),n,6,tl,cu=True,lab=lambda u,v,p:(p.x/.1,p.y/.1),smooth=30); lathe([(0,.002),(.024,.002),(.030,0)],chromem,(.42,0,.105),n=16)
    [tube([(W/2-.13,s*.17,h-.01),(W/2-.13,s*.17,h+.22),(W/2-.30,s*.17,h+.22),(W/2-.30,s*.17,h-.30)],.016,chromem,12,.08) for s in (-1,1)]; [box(.05,.30,.022,(W/2-.30,0,z),chromem,.004) for z in (.28,)]
D('c_tub_l',128)(lambda:(lambda Q,n:grid(lambda u,v:(Q[round(u*n)%n][0]*(1-v),Q[round(u*n)%n][1]*(1-v),.40),n,4,solid('poolw',(96,190,184),.05),cu=True))(round_(1.318,.618,.139),len(round_(1.318,.618,.139))))
@D('c_tlight',512)
def _(): # a round column of small tiles, light in its slits and on top
    r_=.15; n=36; ring=lambda R1,z0,z1,m,la=None:grid(lambda u,v:(R1*math.cos(6.28319*u),R1*math.sin(6.28319*u),z0+(z1-z0)*v),n,max(1,round((z1-z0)/.0523)),m,cu=True,lab=la,smooth=60); t=2*pi*r_/18
    for z0,z1 in ((0,.262),(.302,.564),(.604,.866)): ring(r_,z0,z1,tl,lambda u,v,p:(u*18,(p.z)/t)); [grid(lambda u,v:((r_-.030*v)*math.cos(6.28319*u),(r_-.030*v)*math.sin(6.28319*u),z),n,1,glz,cu=True) for z in ((z0,z1) if z0 else (z1,))]
    ring(r_-.028,.255,.312,glowt); ring(r_-.028,.557,.612,glowt); lathe([(r_-.022,.864),(r_-.018,.880),(r_-.034,.915),(r_-.070,.940),(0,.950)],glowt,n=30,smooth=80); lathe([(r_,.866),(r_+.004,.874),(r_-.004,.884),(r_-.020,.882)],glz,n=n)
if only=={'food'}: only={d[0] for d in model_defs[:[d[0] for d in model_defs].index('aid')]}
# ================================================================ build, unwrap, bake
names=[]
for name,size,fn in model_defs:
    if only and name not in only: continue
    PARTS.clear(); fn(); P=list(PARTS); bpy.context.view_layer.update(); bpy.ops.object.select_all(action='DESELECT')
    for o in P: o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    for o in P:
        me=o.data; ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); mt=me.materials[0]; q=(mt.get('metal',0),mt.get('glass',0),mt.get('glow',0),1); [setattr(d,'color',q) for d in ca.data]
        if 'lab' not in me.uv_layers: me.uv_layers.new(name='lab')
    if len(P)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; o.name=o.data.name=name; uv=o.data.uv_layers.new(name='UV'); o.data.uv_layers.active=uv; uv.active_render=True; mg=.006 if size>=512 else (.010 if size>=256 else .02); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62),island_margin=mg,area_weight=0,scale_to_bounds=False); bpy.ops.uv.pack_islands(margin=mg,rotate=True); bpy.ops.object.mode_set(mode='OBJECT'); names.append((name,size)); o.hide_render=True
print('built',len(names),{n:sum(len(p.vertices)-2 for p in bpy.data.objects[n].data.polygons) for n,_ in names},flush=True)
if os.environ.get('DRY'): bpy.ops.wm.save_as_mainfile(filepath='/tmp/dry.blend'); sys.exit()
_b=_src[_src.index('def bake(o,size,kind)'):_src.index('from PIL import Image\nfor name,size in names')]; _b=_b.replace("{'AO':32}.get(kind,6)","{'AO':7,'DIFFUSE':2,'ROUGHNESS':1,'NORMAL':1}[kind]"); exec(_b,globals()); import time
from scipy.ndimage import gaussian_filter
def timed(o,s,k): t=time.time(); a=bake(o,s,k); print('  ',k,round(time.time()-t,1),flush=True); return a
for name,size in names:
    if os.environ.get('KEEPH') and os.path.exists(f'{WORK}/{name}.npz') and name.startswith('h_'): continue
    o=bpy.data.objects[name]; o.hide_render=False; c=timed(o,size,'DIFFUSE'); r_=timed(o,size,'ROUGHNESS'); n=timed(o,size,'NORMAL'); S.world.light_settings.distance=.12; ao=timed(o,size,'AO'); ao=gaussian_filter(ao[...,:1].astype('f4'),(size/340,size/340,0)); o.hide_render=True; np.savez_compressed(f'{WORK}/{name}.npz',c=c.astype('f2'),r=r_[...,:1].astype('f2'),n=n.astype('f2'),ao=ao[...,:1].astype('f2')); print(name,size,flush=True)
part=os.environ.get('PART','a'); bpy.ops.wm.save_as_mainfile(filepath=f'{WORK}/items_{part}.blend')
