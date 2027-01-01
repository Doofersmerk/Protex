"""The one pistol there is: put together from what lay about, so nothing of it is any real make. Its parts move in the game: frame, slide, trigger, hammer and magazine are models of their own.   PART=gu python3 tools/make_gun.py   then pack_gun.py, make_astc.py props_gun_c props_gun_n
   The barrel looks to +x, up is +z, its right side is -y. Everything is where it sits in the gun; trigger, hammer and magazine turn or slide about their own origin (TR, HM, MG below, the same numbers in src/gun.js)."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]
TR=(-.0060,0,.0125); HM=(-.0885,0,.0165); MG=(-.0560,0,-.0330); TILT=14.; TA=math.radians(TILT); BZ=.0330
slid=M('gslid',lambda k:(worn(k,k.mix(k.ramp(k.noise(26,5),.3,.7),(50,50,51),(68,67,65)),(158,152,142),.44,.0009,.74)[0],k.ramp(k.noise(60),.3,.7,.30,.46),[(k.noise(520,3),.10,.00015),(k.wave(240,'Z'),.05,.0001)]),1)
fram=M('gfram',lambda k:(worn(k,k.mix(k.ramp(k.noise(22,5),.3,.7),(58,56,52),(80,76,69)),(138,104,70),.50,.0009,.74)[0],k.ramp(k.noise(50),.3,.7,.42,.60),[(k.noise(380,4),.20,.0002)]),1)
bar_=solid('gbar',(128,126,120),.28,1,(80,70,58),.0005,.08); blk=solid('gblk',(15,15,16),.55); wsp=solid('gdot',(228,222,200),.6); brs=M('gbrs',lambda k:(worn(k,(176,132,58),(118,86,40),.35,.0004,.74)[0],.26,[(k.noise(300),.06,.0001)]),1); cop=M('gcop',lambda k:((150,84,50),.34,[(k.noise(300),.08,.0001)]),1)
wdg=M('gwood',lambda k:(worn(k,k.mix(k.ramp(k.noise(18,5),.32,.68),k.mix(k.ramp(k.noise(90,4),.4,.6),(70,42,24),(88,55,32)),(118,76,44)),(160,116,76),.40,.0008,.74)[0],.56,[(k.noise(260,3),.2,.0003)])); tape=M('gtape',lambda k:(k.mix(k.noise(60),(24,24,25),(40,39,38)),.72,[(k.wave(420,'Z'),.3,.0003)])); weld=solid('gweld',(104,92,80),.5,1,(70,52,40),.0006,.5); rag=M('grag',lambda k:(k.mix(k.ramp(k.noise(30,5),.35,.65),(122,104,76),(62,50,36)),.96,[(k.m('MAXIMUM',k.wave(300,'X'),k.wave(300,'Y')),.5,.0005)]))
def gp(x,z): # a point of the grip: x across it from its middle, z along it downwards from the top, turned with the grip
    return (-.0520-math.sin(TA)*z+math.cos(TA)*x, .0080-math.cos(TA)*z-math.sin(TA)*x)
def side_(pts,t,m,bev=.0010,y=0): o=extr([(a,b) for a,b in pts],t,m,bev,(0,0,0)); o.matrix_world=Matrix(((1,0,0,0),(0,0,-1,y),(0,1,0,0),(0,0,0,1)))@o.matrix_world; return o
def scr(x,y,z,s=-1,r=.0030): lathe([(0,0),(r,0),(r*.9,r*.35),(0,r*.45)],bar_,(x,y,z),(90 if s<0 else -90,0,0),10); box(r*1.5,.0003,.0006,(x,y+s*r*.46,z),blk,0,(0,35,0))
def frame():
    # the rail under the slide and the dust cover in front of the guard
    box(.1560,.0200,.0100,(.0060,0,.0140),fram,.0016); box(.0560,.0180,.0080,(.0580,0,.0070),fram,.0022); [box(.1500,.0016,.0022,(.0040,s*.0108,.0178),fram,.0003) for s in (-1,1)]
    # the grip: two walls and two straps with the well for the magazine between them
    W_,D_,L_=.0268,.0430,.0900
    P=[gp(-D_/2,-.004),gp(D_/2-.002,-.004),gp(D_/2,.020),gp(D_/2-.0015,.052),gp(D_/2+.0015,L_),gp(-D_/2+.001,L_+.001),gp(-D_/2-.002,.052),gp(-D_/2+.002,.020)]
    for s in (-1,1): side_(P,.0032,fram,.0007,s*(W_/2-.0044))
    for a,b in ((-D_/2,-D_/2+.0050),(D_/2-.0048,D_/2)): side_([gp(a,-.004),gp(b,-.004),gp(b,L_),gp(a,L_)],W_-.0072,fram,.0010)
    for s in (-1,1): # wooden panels, filed to shape, a screw in each, tape round the lower half
        o=side_([gp(-D_/2+.0030,.006),gp(D_/2-.0040,.008),gp(D_/2-.0030,.046),gp(-D_/2+.0010,.046)],.0046,wdg,.0018,s*(W_/2-.0022)); scr(*[(lambda q:(q[0],s*(W_/2-.0002),q[1]))(gp(0,.026))][0],s)
    for i in range(9): # turns of tape
        z=.050+i*.0042; Q=[(a,b) for a,b in rr(D_+.0050,W_+.0036,.0090,4)]; n=len(Q); grid(lambda u,v:(lambda q,zz:(lambda p:(p[0],q[1],p[1]))(gp(q[0]*(1+.02*(i%2)),zz)))(Q[round(u*n)%n],z+.0052*v+.0012*math.sin(u*6.28+i)),n,1,tape,cu=True,smooth=50,two=.0006)
    # the guard, the tail over the hand, and seams where it was put together
    sweep(curve([(.0300,0,.0110),(.0296,0,.0020),(.0285,0,-.0070),(.0240,0,-.0165),(.0120,0,-.0205),(-.0060,0,-.0205),(-.0240,0,-.0180),(-.0330,0,-.0140),(-.0410,0,-.0110)],5),.0090,.0030,fram,3.2,8,(0,1,0),50); sweep(curve([(-.0660,0,.0120),(-.0840,0,.0130),(-.0980,0,.0095)],4),[.0150]*6+[.0110]*3,[.0060]*4+[.0044]*3+[.0026]*2,fram,3,8,(0,1,0),50)
    [blob((-.0440+.0030*i,s*.0096,.0086+.0006*(i%2)),(.0021,.0012,.0014),weld,i,0,1) for i in range(8) for s in (-1,1)]
    # the barrel: one sees it in the port and at the muzzle
    lathe([(.0062,-.0250),(.0068,-.0240),(.0068,.1060),(.0062,.1072),(.0042,.1072),(.0040,.1050),(.0040,.0900),(0,.0900)],bar_,(0,0,BZ),(0,90,0),22); box(.0300,.0140,.0120,(-.0050,0,BZ),bar_,.0012); box(.0160,.0120,.0170,(.0180,0,.0235),bar_,.0010); cyl(.0023,.0900,(.0530,0,.0216),bar_,(0,90,0),10,.0003) # it stands on a lug, and the rod of the spring runs out from that under it
    # the catch of the magazine, the lever of the slide
    lathe([(0,0),(.0038,0),(.0038,.0016),(.0030,.0024),(0,.0024)],blk,(gp(D_/2-.006,.014)[0],W_/2-.0018,gp(D_/2-.006,.014)[1]),(-90,0,0),14); box(.0260,.0024,.0042,(-.0160,.0112,.0148),bar_,.0008,(0,4,0)); [lathe([(0,0),(.0022,0),(.0018,.0008),(0,.0009)],bar_,(x,s*.0100,.0130),(90 if s<0 else -90,0,0),10) for x in (.0250,-.0060,-.0700) for s in (-1,1)]
def slide():
    L0,L1,zt=-.0850,.1010,.0500; H_=.0300; zc=zt-H_/2
    C=[(-.0118,.0190),(-.0126,.0210),(-.0126,.0440),(-.0092,.0492),(-.0060,.0500),(.0060,.0500),(.0092,.0492),(.0126,.0440),(.0126,.0210),(.0118,.0190)] # its outline from the front: y, z
    def shell(x0,x1,half=0): # a length of it, hollow underneath
        K=C if not half else [c for c in C if c[0]*half>=-.0062]; I=[(y*.80,min(z,.0462)-.0008 if z>.03 else z) for y,z in K]; R=K+I[::-1]; n=len(R); grid(lambda u,v:(x0+(x1-x0)*v,R[round(u*n)%n][0],R[round(u*n)%n][1]),n,1,slid,cu=True,smooth=25)
        for x in (x0,x1): grid(lambda u,v:(lambda a,b:(x,a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v))(K[round(u*(len(K)-1))],I[round(u*(len(K)-1))]),len(K)-1,1,slid,smooth=20)
    shell(L0+.004,-.0250); shell(-.0250,.0120,1); shell(.0120,L1) # the port is open on the right and on top
    extr([(a,b) for a,b in C],.0050,slid,.0006,(0,0,0)).matrix_world=Matrix.Translation((L0+.0022,0,0))@Matrix(((0,0,1,0),(1,0,0,0),(0,1,0,0),(0,0,0,1)))
    lathe([(.0072,.0),(.0105,.0),(.0105,.0030),(.0072,.0030),(.0072,0)],slid,(L1-.0030,0,BZ),(0,90,0),22); box(.0035,.0190,.0060,(L1-.0018,0,.0465),slid,.0010); box(.0035,.0190,.0080,(L1-.0018,0,.0212),slid,.0010); [box(.0035,.0050,.0240,(L1-.0018,s*.0100,.0330),slid,.0008) for s in (-1,1)]
    for s in (-1,1): # where the fingers hold on: cuts filed by hand, not quite even
        [box(.0016,.0016,.0220-.0008*(i%3),(L0+.0090+i*.0040+.0003*(i%2),s*.0128,.0330),slid,.0004,(0,7+(i%3),0)) for i in range(8)]; [box(.0016,.0014,.0150,(.0700+i*.0042,s*.0127,.0330),slid,.0004,(0,7,0)) for i in range(4)]
    box(.0080,.0160,.0052,(L0+.0090,0,.0520),blk,.0008); box(.0090,.0036,.0030,(L0+.0090,0,.0537),slid,0) # the rear sight, filed through in the middle
    [lathe([(0,0),(.0013,0),(.0013,.0004),(0,.0004)],wsp,(L0+.0049,s*.0050,.0524),(0,-90,0),9) for s in (-1,1)]; box(.0100,.0030,.0062,(L1-.0110,0,.0524),blk,.0006); lathe([(0,0),(.0012,0),(.0012,.0004),(0,.0004)],wsp,(L1-.0161,0,.0530),(0,-90,0),9)
    box(.0210,.0018,.0032,(-.0385,-.0122,.0300),bar_,.0005); scr(-.0560,.0127,.0250,1,.0022); [box(.0016,.0003,.0034,(.0300+i*.0042,.01265,.0400),blk,0) for i in range(5)] # five strokes, where a number would be
def trigger(at=(0,0,0)): x,y,z=at; sweep([(x+a,y,z+b) for a,b in [(.0005,.0030),(.0015,-.0040),(.0005,-.0110),(.0010,-.0180),(.0045,-.0240)]],[.0070,.0068,.0062,.0062,.0052],[.0052,.0048,.0040,.0036,.0024],bar_,3,8,(0,1,0),50); lathe([(0,-.0042),(.0030,-.0042),(.0030,.0042),(0,.0042)],bar_,(x,y,z),(90,0,0),12)
def hammer(at=(0,0,0)): x,y,z=at; sweep([(x+a,y,z+b) for a,b in [(.0010,-.0020),(-.0015,.0080),(-.0060,.0165),(-.0120,.0205)]],[.0062,.0062,.0066,.0070],[.0070,.0062,.0056,.0040],slid,3.4,8,(0,1,0),50); [box(.0010,.0066,.0010,(x-.0060-i*.0020,y,z+.0200+i*.0008),slid,0,(0,30,0)) for i in range(3)]; lathe([(0,-.0040),(.0034,-.0040),(.0034,.0040),(0,.0040)],bar_,(x,y,z),(90,0,0),12)
def magaz(at=(0,0,0),tilt=0.): # its own up is +z, the rounds look to +x
    k0=len(PARTS); D_,W_,L_=.0300,.0176,.0920; Q=rr(D_,W_,.0030,3); n=len(Q); Lz=[(1,-L_/2),(1,L_/2-.010),(1,L_/2-.004)]
    grid(lambda u,v:(lambda q,l:(q[0]*l[0],q[1]*l[0]*(.86 if l is Lz[2] else 1),l[1]))(Q[round(u*n)%n],Lz[round(v*2)]),n,2,bar_,cu=True,smooth=30,two=.0009); box(D_-.002,W_-.0030,.0020,(0,0,L_/2-.0120),blk,0); [box(D_*.62,.0016,.0030,(-.004,s*(W_/2-.0036),L_/2-.0030),bar_,.0005,(s*18,0,0)) for s in (-1,1)]
    box(D_+.0090,W_+.0060,.0060,(.0016,0,-L_/2-.0020),blk,.0016); [lathe([(0,0),(.0015,0),(.0015,.0003),(0,.0003)],blk,(-.004,s*(W_/2+.0001),-.030+i*.0105),(90 if s<0 else -90,0,0),9) for i in range(6) for s in (-1,1)]; box(.0016,W_+.0004,.030,(D_/2-.005,0,-.018),tape,0)
    tr=Matrix.Translation(at)@Matrix.Rotation(math.radians(tilt),4,'Y')
    for o in PARTS[k0:]: o.matrix_world=tr@o.matrix_world
@D('pistol_f',448)
def _(): frame()
@D('pistol_s',448)
def _(): slide()
@D('pistol_t',64)
def _(): trigger()
@D('pistol_h',64)
def _(): hammer()
@D('mag',224)
def _(): magaz()
@D('pistol',320)
def _(): frame(); slide(); trigger(TR); hammer(HM); magaz(MG,TILT)
def shell_(m): lathe([(0,-.0092),(.0040,-.0092),(.0048,-.0088),(.0048,-.0078),(.0041,-.0074),(.0041,-.0066),(.0047,-.0060),(.0046,.0092)]+m[0],brs,n=18,rot=(0,90,0),smooth=40); lathe([(0,0),(.0021,0),(.0021,.0002),(0,.0003)],cop,(-.0093,0,0),(0,-90,0),12)
@D('round',96)
def _(): shell_(([(.0042,.0094)],)); lathe([(.0042,.0090),(.0042,.0110),(.0038,.0148),(.0026,.0178),(.0012,.0190),(0,.0193)],cop,n=18,rot=(0,90,0),smooth=60)
@D('casing',64)
def _(): shell_(([(.0042,.0092),(.0041,-.0040),(0,-.0042)],))
@D('gunparts',320)
def _(): # an oily rag, and on it what is left of a pistol: a frame without a grip, a barrel, a spring, two pins
    e=np.random.default_rng(4); Q=torn(.230,.190,12,40,.10); o=grid(lambda u,v:(lambda q:(q[0]*v,q[1]*v,-.0140+.0060*fbm((q[0]*v*30,q[1]*v*30,1),1.4,3,3)+.012*max(0,v-.72)/.28*(.5+.5*math.sin(u*31))))(Q[round(u*40)%40]),40,8,rag,cu=True,smooth=70,two=.0010)
    k0=len(PARTS); box(.1400,.0200,.0100,(0,0,0),fram,.0016); [box(.1300,.0030,.0100,(0,s*.0090,.0070),fram,.0008) for s in (-1,1)]; sweep(curve([(.0300,0,-.0040),(.0280,0,-.0220),(.0040,0,-.0250),(-.0240,0,-.0200)],5),.0090,.0030,fram,3.2,8,(0,1,0),50); [blob((-.050+.004*i,0,-.006),(.003,.006,.002),weld,i,0,1) for i in range(5)]
    tr=Matrix.Translation((-.012,.030,-.0010))@Matrix.Rotation(math.radians(82),4,'X')@Matrix.Rotation(math.radians(12),4,'Y')
    for q in PARTS[k0:]: q.matrix_world=tr@q.matrix_world
    lathe([(.0062,-.055),(.0068,-.054),(.0068,.054),(.0062,.055),(.0042,.055),(.0040,.050),(0,.050)],bar_,(.010,-.038,-.0055),(0,90,14),20); sweep([(-.062+.0016*a,-.064+.0052*math.cos(a*2.4),-.0050+.0052*math.sin(a*2.4)) for a in np.linspace(0,52,170)],.0012,.0012,bar_,2,5,None,70); [cyl(.0019,.020,(.070+.008*i,-.010-.018*i,-.0098),bar_,(90,20*i,60),9,.0003) for i in range(2)]; sweep([(.062,.030,-.0092),(.070,.040,-.0084),(.086,.044,-.0092)],[.008,.007,.004],[.006,.005,.003],slid,3,8,None,50)
t_=open(HERE+'/make_items2.py').read(); only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
b_=t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):]
if os.environ.get('LOOK'): b_=b_.replace("/tmp/dry.blend","/tmp/gun.blend"); os.environ['DRY']='1'
exec(b_,globals())
for n,_ in names: d=dict(np.load(f'{WORK}/{n}.npz')); c=d['c'].astype('f4'); d['c']=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4).astype('f2'); np.savez_compressed(f'{WORK}/{n}.npz',**d) # the picture came out in the curve of a screen
