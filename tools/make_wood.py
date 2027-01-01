"""Everything that is sawn and built from the wood in the walls. Grey here: the kind of wood (src/build/wood.js) is laid on in the shader, by gfx/batch.js, with the grain of tools/make_wood_tex.py.
   PART=wd python3 tools/make_wood.py   then pack_wood.py, wood_mask.py, make_astc.py props_wood_c props_wood_n"""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]
W=M('wdn',lambda k:(worn(k,k.mix(k.ramp(k.noise(5,5),.3,.7),(176,170,162),(206,200,192)),(236,230,222),.45,.0024,.80)[0],k.ramp(k.noise(30),.3,.7,.52,.72),[(k.noise(90,3),.10,.0006)]))
W2=M('wdn2',lambda k:(worn(k,k.mix(k.ramp(k.noise(6,5),.3,.7),(160,154,146),(190,184,176)),(226,220,212),.45,.0024,.80)[0],k.ramp(k.noise(30),.3,.7,.55,.75),[(k.noise(90,3),.10,.0006)]))
iron=solid('wdiron',(44,42,40),.48,1,(120,112,100),.0012,.25,120,.2); blade=solid('wdblade',(176,176,172),.22,1,(120,110,96),.0006,.12,140,.1); paintg=solid('wdgreen',(58,84,70),.45,0,(120,110,90),.0016,.3,60,.1); redk=solid('wdred',(150,28,20),.35,0,(90,60,50),.0008,.1); twine=solid('wdtwine',(150,120,74),.9,0,None,.0006,.2,200,.3); cast=solid('wdcast',(108,108,104),.40,1,(150,146,136),.0010,.3,90,.16)
B=lambda sx,sy,sz,at,bev=.003,m=None,rot=(0,0,0): box(sx,sy,sz,at,m or W,bev,rot,1)
head_=lambda x,y,z,s=1: lathe([(0,0),(.0042,0),(.0038,.0009),(0,.0011)],nailm,(x,y,z),(90*s,0,0),7)
def side(w,h,s,z0=0.,nb=None,rail=True): # one side of a wall: boards standing, .2 wide, a skirting below and a rail at breast height
    n=nb or round(w/.2); b=w/n
    for i in range(n): B(b,.018,h-z0,(-w/2+b*(i+.5),s*.091,(h+z0)/2),.0035,W if i%2 else W2)
    B(w,.012,.115,(0,s*.106,.0575),.003); 
    if rail: B(w,.010,.055,(0,s*.105,.98),.003)
    [head_(-w/2+b*(i+.5)+dx,s*.1002,z,-s if 0 else s) for i in range(n) for dx in (-.055,.055) for z in ((.24,h-.12) if h>1.2 else (.24,))]
def wall(w,h,cap=False):
    for s in (-1,1): side(w,h,s,rail=h>1.2)
    [B(.030,.164,h-.03,(x,0,h/2),.002,W2) for x in (-w/2+.015,w/2-.015)]; B(w,.20,.030,(0,0,h-.015),.002,W2) if not cap else (B(w,.25,.032,(0,0,h-.016),.006))
@D('w_wall',1024)
def _(): wall(.8,2.7)
@D('w_walll',1536)
def _(): wall(2.4,2.7)
@D('w_half',640)
def _(): wall(.8,1.04,True)
@D('w_pillar',512)
def _(): # a post with a foot and a head, its edges taken off
    B(.150,.150,2.7,(0,0,1.35),.016); [(B(.20,.20,.14,(0,0,z),.006),B(.176,.176,.030,(0,0,z2),.008)) for z,z2 in ((.07,.155),(2.63,2.545))]
@D('w_beam',768)
def _(): # under the ceiling, 2.4 m; its top is z=0
    B(2.4,.150,.180,(0,0,-.090),.007); [(box(.045,.158,.188,(x,0,-.091),iron,.002),[lathe([(0,0),(.009,0),(.008,.006),(0,.007)],iron,(x,s*.079,z),(90*s,0,0),6) for s in (-1,1) for z in (-.045,-.135)]) for x in (-.80,.80)]
@D('w_ceil',768)
def _(): # 1.2 by 1.2; seen from below
    [B(.150,1.2,.016,(-.525+i*.150,0,.050),.003,W if i%2 else W2) for i in range(8)]; [B(1.2,.050,.050,(0,y,.018),.004) for y in (-.40,0,.40)]; [B(.022,1.2,.024,(x,0,.030),.002,W2) for x in (-.589,.589)]
@D('w_roof',1024)
def _(): # one piece of a roof, 1.2 by 1.2, rising from the front (z 0) to the back (z .6)
    a=math.degrees(math.atan2(.6,1.2)); L=math.hypot(1.2,.6); up=lambda t,o: (-.6+1.2*t-o*math.sin(math.radians(a)),.6*t+o*math.cos(math.radians(a)))
    for x in (-.54,0,.54): y,z=up(.5,.030); B(.045,L-.01,.060,(x,y,z),.003,W,(a,0,0))
    for i in range(9): y,z=up((i+.5)/9,.068); B(1.2,L/9-.006,.014,(0,y,z),.002,W2,(a,0,0))
    g=np.random.default_rng(5)
    for r in range(6):
        for c in range(7 if r%2 else 6): # shingles, every other row half a width along
            x0,x1=max(-.6,-.6+(c-(.5 if r%2 else 0))*.2),min(.6,-.6+(c+1-(.5 if r%2 else 0))*.2); y,z=up((r+.5)/6,.088+.003*g.random()); B(x1-x0-.004,L/6+.030,.011,((x0+x1)/2,y-.006,z),.002,W if g.random()<.5 else W2,(a-3.2,0,0))
@D('w_panel',768)
def _(): # on a wall, .8 by 1.2: a frame, two raised fields, and a rosette between them. Its back is y=0, its middle the origin
    B(.8,.008,1.2,(0,-.004,0),.001,W2); [B(.8,.024,.070,(0,-.012,z),.004) for z in (-.565,.565)]; [B(.070,.024,1.06,(x,-.012,0),.004) for x in (-.365,.365)]; [B(.66,.020,.045,(0,-.010,z),.003) for z in (-.135,.135)]
    for z,h in ((.348,.300),(-.348,.300)): B(.60,.014,h+.02,(0,-.011,z),.011,W2); B(.50,.022,h-.08,(0,-.013,z),.008)
    lathe([(0,0),(.095,0),(.100,.006),(.094,.013),(.080,.014),(.076,.009),(.030,.011),(.026,.018),(0,.021)],W,(0,-.006,0),(90,0,0),28); [B(.011,.010,.050,(.052*math.sin(a),-.017,.052*math.cos(a)),.003,W2,(0,math.degrees(a),0)) for a in np.linspace(0,2*pi,13)[:-1]]
    [B(.050,.016,.050,(s*.24,-.012,0),.010,W2,(0,45,0)) for s in (-1,1)]
@D('w_saw',1024)
def _(): # the saw bench: 1.0 by .64, its top at .84; the blade stands in the middle and cuts along x
    [B(.070,.070,.77,(x,y,.385),.005) for x in (-.43,.43) for y in (-.25,.25)]; [B(.80,.030,.085,(0,y,.70),.003,W2) for y in (-.262,.262)]; [B(.030,.44,.085,(x,0,.70),.003,W2) for x in (-.442,.442)]; [B(.80,.028,.060,(0,y,.16),.003,W2) for y in (-.25,.25)]; [B(.120,.50,.018,(-.34+i*.136,0,.198),.003,W if i%2 else W2) for i in range(6)]
    box(1.0,.64,.030,(0,0,.805),cast,.004); box(.44,.016,.0015,(0,.0,.8206),solid('wdslot',(12,12,12),.8),0)
    n=28; R=.155; P=[]; [P.extend([(R*.93*math.cos(a),R*.93*math.sin(a)),(R*math.cos(a+.05),R*math.sin(a+.05)),(R*.985*math.cos(a+.10),R*.985*math.sin(a+.10))]) for a in np.linspace(0,2*pi,n,endpoint=False)]; extr(P,.0024,blade,0,(0,0,.765),(90,0,0)); cyl(.030,.010,(0,0,.765),cast,(90,0,0),16)
    box(.30,.20,.22,(0,.0,.655),paintg,.010); cyl(.075,.24,(.06,.05,.50),cast,(0,90,0),18,.008); box(1.0,.040,.060,(0,.190,.851),cast,.004); [box(.03,.10,.022,(s*.48,.20,.828),iron,.003) for s in (-1,1)]
    box(.085,.030,.130,(.36,-.335,.60),paintg,.005); cyl(.020,.016,(.36,-.356,.625),redk,(90,0,0),16); cyl(.013,.012,(.36,-.354,.575),solid('wdblk',(20,20,20),.5),(90,0,0),14)
    g=np.random.default_rng(3); [B(.05+.07*g.random(),.018,.004,(-.3+.6*g.random(),-.2+.34*g.random(),.212+.004*i),.001,W,(8*g.normal(),8*g.normal(),360*g.random())) for i in range(9)]
# ---------------------------------------------------------------- to carry, lying along x as the stud does
@D('plank',384)
def _(): B(.56,.092,.016,(0,0,-.009),.002,W,(0,0,.6)); B(.55,.090,.016,(.008,.003,.0085),.002,W2,(0,0,-1.2))
@D('wbeam',384)
def _(): B(.50,.084,.084,(0,0,0),.005)
@D('wpanel',384)
def _(): [B(.100,.30,.014,(-.15+i*.100,0,0),.0015,W if i%2 else W2) for i in range(4)]; [B(.39,.030,.008,(0,y,-.011),.001,W) for y in (-.10,.10)]
@D('wdeco',384)
def _(): B(.34,.26,.010,(0,0,0),.002,W2); [B(.34,.030,.020,(0,y,.003),.003) for y in (-.115,.115)]; [B(.030,.20,.020,(x,0,.003),.003) for x in (-.155,.155)]; B(.20,.12,.018,(0,0,.005),.006); lathe([(0,0),(.034,0),(.036,.004),(.030,.008),(.012,.006),(.009,.010),(0,.012)],W,(0,0,.014),(0,0,0),18)
@D('batten',384)
def _():
    g=np.random.default_rng(7); [B(.50+.03*g.random(),.020,.012,(.01*g.normal(),y,z),.0015,W if i%2 else W2,(0,0,g.normal()*.5)) for i,(y,z) in enumerate([(-.022,-.013),(0,-.013),(.022,-.013),(-.011,0),(.011,0),(0,.013)])]
    for x in (-.15,.14): sweep([(x+.002*math.sin(a*2),.0345*sg(math.cos(a),.7),.0225*sg(math.sin(a),.7)) for a in np.linspace(0,6.28*2,34)],.0030,.0030,twine,2,5,None,70)
# the cord compass: a brass case like the other one has, but with a window in which numbers stand. Its face looks to +z, its top to +y. Made on its own: PART=we python3 tools/make_wood.py cords
@D('cords',512)
def _():
    gear([(0,-.0100),(.0330,-.0100),(.0362,-.0092),(.0388,-.0076),(.0398,-.0050),(.0402,-.0030),(.0402,.0044),(.0394,.0064),(.0380,.0078)],brassm,58,.0008,z=(-.0035,.0048)); lathe([(.0380,.0078),(.0390,.0086),(.0390,.0100),(.0376,.0107),(.0352,.0102),(.0344,.0088),(.0344,.0062)],brassm,n=52); lathe([(0,.0062),(.0344,.0062)],solid('cdface',(26,27,24),.55,0,(60,56,46),.0008,.1,220,.1),n=44)
    extr(rr(.0520,.0380,.0040,4),.0022,darkm,.0006,(0,0,.0068)); box(.0470,.0330,.0006,(0,0,.0082),M('cdlcd',lambda k:((120,132,104),.14,[])),.0002); [box(.0010,.0030,.0006,(.0362*math.sin(a),.0362*math.cos(a),.0103),darkm,0,(0,0,-math.degrees(a))) for a in np.linspace(0,2*pi,25)[:-1]]; [lathe([(0,0),(.0017,0),(.0017,.0005),(0,.0007)],steelm,(x,y,.0062),n=8) for x in (-.0285,.0285) for y in (-.0155,.0155)]
    sweep([(0,.0385,0),(0,.0450,0)],.0105,.0080,brassm,3,10); lathe([(0,0),(.0050,0),(.0056,.0010),(.0056,.0040),(.0046,.0050),(0,.0050)],solid('cdbtn',(150,40,26),.35,0,(90,50,40),.0008,.1),(0,.0440,0),(-90,0,0),16); sweep([(-.0425-.0060*math.cos(a),.0062*math.sin(a),0) for a in np.linspace(-2.1,2.1,18)],.0024,.0024,brassm,2,7)
t_=open(HERE+'/make_items2.py').read(); exec(t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):],globals())
