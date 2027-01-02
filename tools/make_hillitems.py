"""What one only finds in Level 94: a wind chime, a garden gnome, a baseball; and the brass doorknob with the plate it belongs to.   PART=hi python3 tools/make_hillitems.py   then pack_hillitems.py, make_astc.py props_hill_c props_hill_n
   wchime: ring, strings and the wooden disc, origin at the ring; wchime_t: what swings under it, origin at the disc. gnome: without its head, standing on its feet; gnome_h: the head, origin at the neck. They look along -y."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]
def glaze(c0,c1,under=(196,150,118),w=.0016): # paint on fired clay, chipped at the edges, dirty in the folds, moss low down
    def f(k): c=k.mix(k.ramp(k.noise(60,4),.3,.7),c0,c1); c=k.mix(k.ramp(k.noise(34,5),.60,.70,0,.55),c,(92,96,62)); return worn(k,c,under,.50,w,.66)[0],k.ramp(k.noise(40),.35,.7,.24,.55),[(k.noise(220,3),.10,.0002),(k.noise(34,4),.15,.0005)]
    return f
gred=M('gred',glaze((150,30,24),(184,48,34))); gblu=M('gblu',glaze((40,66,104),(58,88,130))); gskin=M('gskin',glaze((206,150,118),(226,174,140),(232,206,180),.0009)); gwhi=M('gwhi',glaze((206,200,184),(232,226,210),(190,160,130),.0011)); gbrn=M('gbrn',glaze((64,42,28),(86,58,38))); ggrn=M('ggrn',glaze((52,74,36),(74,98,48))); gblk=solid('gblk',(12,11,11),.18); gyel=solid('gyel',(196,150,52),.35,0,(150,110,60),.0006,.2)
wood9=M('hwood',lambda k:(worn(k,k.mix(k.ramp(k.noise(60,5,k.st(.12,1,1)),.3,.7),(120,78,42),(168,116,66)),(88,62,40),.45,.0010,.68)[0],.62,[(k.noise(90,4,k.st(.1,1,1)),.4,.0005)])); alu=solid('halu',(186,190,194),.30,1,(120,116,108),.0005,.18); cord=solid('hcord',(206,196,170),.9); brs=solid('hbrs',(190,140,58),.24,1,(92,66,34),.0006,.22); brsd=solid('hbrsd',(150,108,46),.40,1,(70,52,30),.0009,.35); irn=solid('hirn',(70,62,54),.5,1,(110,62,36),.0008,.25); lensd=solid('hlens',(40,8,6),.12)
def leath(k): return k.mix(k.ramp(k.noise(90,4),.3,.7),(198,186,160),(222,212,188)) and worn(k,k.mix(k.ramp(k.noise(30,5),.48,.72,0,.75),(216,206,180),(150,122,84)),(168,140,100),.35,.0009,.72)[0],.62,[(k.noise(420,3),.35,.00025)]
lea=M('hlea',leath); stch=solid('hstch',(158,26,22),.7)
def blob(pts,rad,m,n=18): # a soft body along a line of points, round at both ends
    P=[Vector(p) for p in pts]; k=len(P); D9=[(0,rad[0])]; L=[0]
    for i in range(1,k): L.append(L[-1]+max(1e-6,(P[i]-P[i-1]).length))
    d0=(P[1]-P[0]).normalized(); d1=(P[-1]-P[-2]).normalized(); Q=[];R=[]
    for a in (.02,.30,.62,.95,1.25): Q.append(P[0]-d0*rad[0]*math.cos(a)); R.append(rad[0]*math.sin(a))
    N_=max(3,int(k*3)) if k>2 else 4; C=curve([tuple(p) for p in P],4) if k>2 else [P[0].lerp(P[1],t) for t in (0,.5,1)]; C=[Vector(c) for c in C]; l=[0]
    for i in range(1,len(C)): l.append(l[-1]+(C[i]-C[i-1]).length)
    for c,q in zip(C,l): Q.append(c); R.append(float(np.interp(q/(l[-1] or 1),[x/L[-1] for x in L],rad)))
    for a in (1.25,.95,.62,.30,.02): Q.append(P[-1]+d1*rad[-1]*math.cos(a)); R.append(rad[-1]*math.sin(a))
    return sweep(Q,[2*r for r in R] if W2 else R,[2*r for r in R] if W2 else R,m,2,n)
W2=True
TUBE=[(0,.235),(1,.212),(2,.192),(3,.176),(4,.160)]
@D('wchime',256)
def _():
    ringg=[(.011*math.cos(a),0,-.002+.011*math.sin(a)) for a in np.linspace(0,2*pi,17)]; sweep([Vector(p) for p in ringg],[.0022]*17,[.0022]*17,brs,2,7); DZ=-.105
    for i in range(3): a=i*2.094+.5; sweep(curve([(0,0,-.012),(.022*math.cos(a),.022*math.sin(a),-.055),(.045*math.cos(a),.045*math.sin(a),DZ+.006)],4),[.0011]*9,[.0011]*9,cord,2,5)
    lathe([(0,DZ+.006),(.050,DZ+.006),(.055,DZ+.002),(.055,DZ-.003),(.050,DZ-.007),(0,DZ-.007)],wood9,(0,0,0),(0,0,0),30,smooth=40); [lathe([(0,.0015),(.004,.001),(.0045,-.001),(0,-.001)],brs,(.045*math.cos(i*2.094+.5),.045*math.sin(i*2.094+.5),DZ+.0075),(0,0,0),8) for i in range(3)]
@D('wchime_t',384)
def _(): # origin: the underside of the disc
    for i,l in TUBE: a=i*1.2566+.2; x,y=.038*math.cos(a),.038*math.sin(a); [sweep([Vector((x+s*.0045,y,.0)),Vector((x+s*.0045,y,-.030))],[.0007]*2,[.0007]*2,cord,2,4) for s in (-1,1)]; lathe([(.0052,-.026),(.0064,-.026),(.0066,-.0275),(.0066,-.026-l+.0015),(.0064,-.026-l),(.0052,-.026-l),(.0052,-.026)],alu,(x,y,0),(0,0,0),14,smooth=50); sweep([Vector((x-.0068,y,-.032)),Vector((x+.0068,y,-.032))],[.0010]*2,[.0010]*2,irn,2,5)
    sweep([Vector((0,0,0)),Vector((0,0,-.270))],[.0009]*2,[.0009]*2,cord,2,5); lathe([(0,-.122),(.017,-.122),(.0195,-.127),(.0195,-.134),(.017,-.139),(0,-.139)],wood9,(0,0,0),(0,0,0),22,smooth=40)
    extr([(-.018,-.262),(.018,-.262),(.022,-.305),(.0,-.335),(-.022,-.305)],.004,wood9,.0008,(0,0,0),(90,0,0))
@D('gnome',512)
def _(): # twenty-seven centimetres with its hat. Hands on the belly
    [blob([(s*.030,.006,.012),(s*.030,-.028,.010),(s*.030,-.040,.008)],[.021,.019,.013],gbrn) for s in (-1,1)]
    body=lathe([(0,.016),(.040,.018),(.054,.034),(.060,.060),(.058,.088),(.050,.112),(.036,.132),(.022,.142),(0,.144)],gblu,(0,0,0),(0,0,0),30,smooth=70); push(body,lambda p,n:n*.0016*math.sin(p.z*120+3*math.sin(p.x*60)))
    push(lathe([(.0585,.062),(.0615,.066),(.0615,.076),(.0585,.080)],gbrn,(0,0,0),(0,0,0),30),lambda p,n:n*0); box(.020,.006,.017,(0,-.0625,.071),gyel,.002); box(.011,.004,.009,(0,-.0655,.071),gbrn,.001)
    for s in (-1,1): blob([(s*.046,-.004,.118),(s*.064,-.022,.096),(s*.046,-.050,.086),(s*.020,-.060,.088)],[.016,.015,.0125,.010],gblu); blob([(s*.018,-.062,.088),(s*.006,-.066,.089)],[.0105,.008],gskin); lathe([(.0125,-.003),(.0145,0),(.0125,.003)],gwhi,(s*.023,-.0605,.0878),(0,62*s,0),14)
    [lathe([(0,.002),(.004,.0015),(.0045,-.001),(0,-.0015)],gyel,(0,-.0592,.084+.012*i),(90,0,0),8) for i in range(2)]
    push(lathe([(0,.0),(.070,.0),(.072,.006),(.066,.014),(0,.016)],ggrn,(0,-.004,0),(0,0,0),26),lambda p,n:n*.003*fbm(p,40,3,3))
@D('gnome_h',512)
def _(): # origin: the neck, at .137 on the body
    blob([(0,.002,.018),(0,-.002,.034)],[.031,.029],gskin); blob([(0,-.031,.030),(0,-.036,.028)],[.0088,.0095],gskin); [blob([(s*.016,-.0255,.0235),(s*.019,-.024,.0235)],[.0078,.006],gskin) for s in (-1,1)]
    for s in (-1,1): blob([(s*.0115,-.0255,.0385),(s*.0115,-.0262,.0385)],[.0044,.0042],gwhi); blob([(s*.0113,-.0298,.0384),(s*.0113,-.0303,.0384)],[.0018,.0017],gblk); blob([(s*.006,-.0285,.0462),(s*.0135,-.0265,.0475),(s*.0185,-.0225,.0455)],[.0026,.0032,.0020],gwhi)
    b=blob([(0,-.018,.018),(0,-.030,.002),(0,-.036,-.018),(0,-.033,-.040),(0,-.028,-.052)],[.026,.0235,.019,.012,.004],gwhi); push(b,lambda p,n:n*.0022*math.sin(p.x*520+5*math.sin(p.z*70))); [push(blob([(s*.002,-.0385,.0195),(s*.012,-.0365,.0165),(s*.021,-.0300,.0175)],[.0050,.0056,.0026],gwhi),lambda p,n:n*.0008*math.sin(p.x*900)) for s in (-1,1)]
    h=lathe([(.030,.040),(.0345,.043),(.0340,.050),(.0290,.066),(.0215,.088),(.0125,.112),(.0050,.130),(0,.134)],gred,(0,0,0),(0,0,0),28,smooth=70); push(h,lambda p,n:Vector((.10*max(0,p.z-.07)*.55,.06*max(0,p.z-.07),0))+n*.0012*math.sin(p.z*170+2*math.sin(p.x*70)))
@D('baseball',384)
def _():
    R_=.0368; ball=lathe([(R_*math.sin(a),R_*math.cos(a)) for a in np.linspace(0.0001,pi-.0001,22)],lea,(0,0,0),(0,0,0),36,smooth=80)
    def seam(t): a=.44; b_=pi/2-(pi/2-a)*math.cos(t); p=t/2+a*math.sin(2*t); return Vector((math.sin(b_)*math.cos(p),math.sin(b_)*math.sin(p),math.cos(b_)))
    C=[seam(t) for t in np.linspace(0,4*pi,161)]; sweep([c*(R_+.0000) for c in C],[.0008]*161,[.0008]*161,lea,2,5)
    for i in range(0,160,2): c=C[i]; d=(C[i+1]-C[i]).normalized(); n_=c.cross(d).normalized(); [sweep([ (c*(R_+.0004)+n_*s*.0005), ((c*(R_+.0009)+n_*s*.0024+d*.0011)), ((c*R_+n_*s*.0043+d*.0020)) ],[.00062]*3,[.00062]*3,stch,1,4) for s in (-1,1)]
@D('bknob',384)
def _(): # the knob looks to -y, its shank goes to +y; origin where it meets the plate
    o=lathe([(.0085,0),(.0095,.004),(.0092,.016),(.0105,.022),(.0185,.027),(.0262,.036),(.0282,.045),(.0262,.053),(.0205,.0585),(.0200,.0570),(.0150,.0560),(.0140,.0590),(.0060,.0612),(0,.0615)],brs,(0,0,0),(90,0,0),34,smooth=60); push(o,lambda p,n:n*.00025*fbm(p,160,3,2)); [lathe([(0,.0006),(.0016,.0004),(.0018,-.0004),(0,-.0006)],brsd,(.0172*math.cos(a),-.0572,.0172*math.sin(a)),(90,0,0),6) for a in np.linspace(0,2*pi,13)[:-1]]
    lathe([(.0125,0),(.0125,.003),(.0105,.005),(.0088,.005)],brsd,(0,0,0),(90,0,0),24); box(.0082,.046,.0082,(0,.022,0),irn,.0006); box(.009,.004,.004,(0,.030,.003),irn,0)
@D('b_rose',256)
def _(): # on the leaf: a long plate with a square hole, and the place of the fifth lamp above it. Front is -y, its back at 0
    extr([(-.030,-.085),(-.022,-.093),(.022,-.093),(.030,-.085),(.030,.098),(.022,.106),(-.022,.106),(-.030,.098)],.006,brsd,.0012,(0,-.003,0),(90,0,0)); lathe([(.0165,0),(.0165,.0030),(.0135,.0045),(.0105,.0045)],brs,(0,-.006,0),(90,0,0),26); lathe([(0,.0),(.0104,.0)],gblk,(0,-.0068,0),(90,0,0),20); box(.0066,.0016,.0066,(0,-.0076,0),irn,.0003)
    [lathe([(0,.0022),(.0042,.0016),(.0050,0)],irn,(x,-.006,z),(90,0,0),10) for x in (0,) for z in (-.074,.030)]; lathe([(.0245,0),(.0245,.006),(.0215,.0075),(.0205,.004)],irn,(0,-.006,.066),(90,0,0),26); lathe([(0,.003),(.0205,.003)],lensd,(0,-.006,.066),(90,0,0),20)
t_=open(HERE+'/make_items2.py').read(); only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
b_=t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):]
if os.environ.get('LOOK'): b_=b_.replace("/tmp/dry.blend","/tmp/hi.blend"); os.environ['DRY']='1'
exec(b_,globals())
