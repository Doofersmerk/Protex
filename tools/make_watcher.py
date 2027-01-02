"""The Neighborhood Watcher of Level 94: a thing that has put itself together out of what houses are built of. Beams for limbs, the spindles of a porch for a neck, and the front of a small house for a face.   PART=nw python3 tools/make_watcher.py [only,these]   then pack_watcher.py, make_astc.py props_watcher_c props_watcher_n
   Origins are the joints; it looks along -y (three: +z). Limbs hang down from their joint, neck and trunk go up."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]; import random
# old paint over old wood: cream, where the weather got at it grey boards, where water stands dark and green
def paint_(c0,c1,th=.50,ax=(1,1,.12)):
    def f(k):
        w=k.mix(k.ramp(k.noise(26,5,k.st(*ax)),.32,.68),(74,62,50),(138,122,102)); w=k.mix(k.ramp(k.noise(5),.5,.8,0,.6),w,(52,48,38)); p=k.mix(k.ramp(k.noise(7,4),.3,.7),c0,c1); p=k.mix(k.ramp(k.noise(2.6,4),.50,.78,0,.62),p,(128,116,84)); m=k.ramp(k.noise(15,8,k.st(.45,1,1.3)),th,th+.03); c=k.mix(m,p,w); c=k.mix(k.ramp(k.noise(60,4,k.st(1,1,.25)),.66,.72,0,.75),c,(44,38,32)); e=worn(k,c,(110,96,78),.55,.0035,.62)[0]; return e,k.ramp(k.noise(9),.35,.65,.50,.84),[(k.noise(15,8,k.st(.45,1,1.3)),.45,.0022),(k.noise(70,4,k.st(*ax)),.5,.0016)]
    return f
def _beam(k): c=k.mix(k.ramp(k.noise(34,6,k.st(1,1,.07)),.30,.70),(58,49,40),(146,129,106)); c=k.mix(k.ramp(k.noise(4,4),.45,.75,0,.7),c,(40,36,29)); c=k.mix(k.ramp(k.noise(90,3,k.st(1,1,.05)),.64,.70,0,.9),c,(20,17,14)); return worn(k,c,(168,150,124),.45,.004,.62)[0],.82,[(k.noise(34,6,k.st(1,1,.07)),.8,.0030),(k.noise(150,3,k.st(1,1,.1)),.4,.0010)]
def _shin(k): c=k.mix(k.ramp(k.noise(30,5),.3,.7),(74,38,30),(122,66,50)); c=k.mix(k.ramp(k.noise(6,4),.48,.72,0,.8),c,(42,40,34)); return c,.9,[(k.noise(160,3),.8,.0022)]
cream=M('wcream',paint_((188,172,132),(214,200,164),.555)); creamd=M('wcreamd',paint_((152,142,112),(192,178,146),.47)); trimw=M('wtrim',paint_((196,192,178),(220,216,202),.575)); beam=M('wbeam9',_beam); shing=M('wshin',_shin); red_=M('wred',paint_((96,24,18),(132,38,26),.50)); glassd=M('wglass',lambda k:((7,8,10),.06,[(k.noise(7,3),.2,.0010)])); dark=M('wdark',lambda k:((10,9,8),.95,[(k.noise(30,4),.6,.004)])); iron=solid('wiron',(64,54,46),.55,1,(112,58,30),.0014,.25); bulb_=M('wbulb',lambda k:((255,196,110),.3,[]),0,0,1)
R9=random.Random(94)
def plank(a,b,w,t,m,seed=0,warp=.012,ax=(1,0,0),n=7): # a board from a to b, a little warped
    a,b=Vector(a),Vector(b); P=[a.lerp(b,i/(n-1))+Vector((nz((i*.5,seed,0),1.1,seed)*warp,nz((i*.5,seed,4),1.1,seed)*warp,0)) for i in range(n)]; return push(sweep(P,[w]*n,[t]*n,m,14,10,ax,30),lambda p,n_:n_*.0016*fbm(p,40,seed,3))
def post(a,b,s,m,seed=0,bow=.02,n=9): a,b=Vector(a),Vector(b); P=[a.lerp(b,i/(n-1))+Vector((math.sin(i/(n-1)*pi)*bow,math.sin(i/(n-1)*pi*1.3)*bow*.6,0)) for i in range(n)]; return push(sweep(P,[s]*n,[s*.92]*n,m,11,14,(1,0,0),40),lambda p,n_:n_*.0030*fbm(p,22,seed,4))
def nail(at,rot=(90,0,0),r=.006): lathe([(0,.004),(r,.003),(r,0),(r*.5,-.004)],iron,at,rot,7)
def split_end(at,s,m,seed,down=1): # where a beam was broken off: splinters
    R=random.Random(seed); [plank((at[0]+R.uniform(-s,s)*.38,at[1]+R.uniform(-s,s)*.38,at[2]+.03*down),(at[0]+R.uniform(-s,s)*.55,at[1]+R.uniform(-s,s)*.55,at[2]-down*R.uniform(.05,.16)),R.uniform(.014,.034),.010,m,seed+i,.004,n=4) for i in range(9)]
@D('n_pelvis',512)
def _(): # two beams halved into each other, a third across, iron straps
    post((-.33,0,.0),(.33,0,.02),.115,beam,1,.012); post((0,-.10,.06),(0,.13,-.03),.105,beam,2,.0); post((-.24,.03,.10),(.25,.02,.13),.085,creamd,3,.01)
    for s in (-1,1): box(.050,.135,.16,(s*.27,0,.005),iron,.004); [nail((s*.27,-.071,z)) for z in (-.05,.05)]; split_end((s*.33,0,.02),.05,beam,10+s)
    for i in range(5): x=-.22+i*.11+R9.uniform(-.02,.02); plank((x,-.085,.05),(x+R9.uniform(-.03,.03),-.10,-.16-R9.random()*.18),.085,.014,(cream,creamd,trimw)[i%3],20+i,.016)
    for i in range(4): x=-.17+i*.12; plank((x,.095,.06),(x+R9.uniform(-.04,.04),.12,-.12-R9.random()*.2),.090,.014,(creamd,cream)[i%2],30+i,.016)
@D('n_spine',512)
def _(): # .62 up: a bundle of studs with blocking between, one of them cracked
    for i,(x,y) in enumerate([(-.065,.02),(.06,.045),(.005,-.06)]): post((x,y,-.02),(x*.9+.01,y,.64),.058,(beam,creamd,beam)[i],40+i,.018*(-1)**i)
    for z in (.12,.33,.54): box(.17,.13,.038,(0,.005,z),beam,.004,(R9.uniform(-5,5),R9.uniform(-5,5),R9.uniform(-14,14)))
    for i in range(6): z=.05+i*.10; s=-1 if i%2 else 1; plank((s*.02,-.085,z),(s*(.14+.03*i),-.02+.01*i,z+R9.uniform(-.05,.05)),.050,.010,(cream,trimw)[i%2],50+i,.01,(0,0,1),5)
@D('n_chest',1024)
def _(): # the corner of a house that walks: .98 high, .70 wide, .42 deep. Boards outside, a hollow inside with a porch lamp hanging in it
    W,Dp,Hh=.66,.36,.96; cor=[(-W/2,-Dp/2),(W/2,-Dp/2),(W/2,Dp/2),(-W/2,Dp/2)]
    for i,(x,y) in enumerate(cor): post((x*.62,y*.8,-.02),(x,y,Hh),.062,beam,60+i,.02)
    for z,sx,sy in ((Hh-.03,W,Dp),(.02,W*.64,Dp*.82),(.52,W*.84,Dp*.9)): box(sx+.05,.055,.055,(0,-sy/2,z),beam,.005); box(sx+.05,.055,.055,(0,sy/2,z),beam,.005); box(.055,sy,.055,(-sx/2,0,z),beam,.005); box(.055,sy,.055,(sx/2,0,z),beam,.005)
    box(W*.5,Dp*.5,Hh*.86,(0,.03,.48),dark,.05)
    R=random.Random(7); n=13
    for side in range(4):
        for i in range(n):
            z=.045+i*(Hh-.07)/n; t=(z/Hh); sx=W*(.62+.38*t)/2; sy=Dp*(.8+.2*t)/2
            if side==0 and .30<z<.70 and R.random()<.60: continue       # in front some are gone: one sees the lamp
            if R.random()<(.10,.14,.07,.14)[side]: continue
            dr=R.uniform(-.018,.018)*(3.5 if R.random()<.22 else 1); m=(cream,cream,creamd)[R.randrange(3)]; a=.030; L=R.uniform(.86,1.03); tilt=.014
            if side in (0,2): y=(-sy-a) if side==0 else (sy+a); o=plank((-sx*L-.02,y,z-dr),(sx*R.uniform(.9,1.03)+.02,y,z+dr),.080,.013,m,100+side*20+i,.006,(0,tilt*(1 if side==2 else -1)*6,1),6)
            else: x=(sx+a) if side==1 else (-sx-a); plank((x,-sy*L-.02,z-dr),(x,sy*R.uniform(.9,1.02)+.02,z+dr),.080,.013,m,100+side*20+i,.006,(tilt*(1 if side==1 else -1)*6,0,1),5)
    for (x,y) in cor: s=1 if x>0 else -1; q=1 if y>0 else -1; plank((x*.64+s*.045,y*.82+q*.04,.0),(x+s*.045,y+q*.04,Hh-.01),.060,.016,trimw,200+int(x*10),.006,(1,0,0),6); plank((x*.64+s*.045,y*.82+q*.03,.0),(x+s*.05,y+q*.01,Hh-.01),.016,.056,trimw,210+int(x*10),.006,(1,0,0),6)
    lathe([(0,.0),(.055,.0),(.070,.018),(.030,.040),(.012,.06),(.010,.19)],iron,(0,-.10,.60),(0,0,0),12); sweep(curve([(0,-.10,.78),(.012,-.09,.86),(0,-.06,.94)],4),[.006]*9,[.006]*9,iron,2,6)
    for i in range(8): x=-.28+i*.08; plank((x,-.19+.05*(i%2),.03),(x+R.uniform(-.06,.06),-.20,-.14-R.random()*.20),.050,.011,(cream,trimw,creamd)[i%3],300+i,.02)
@D('n_bulb',128)
def _(): lathe([(0,-.115),(.030,-.105),(.042,-.075),(.038,-.045),(.020,-.010),(.014,0)],bulb_,(0,-.10,.60),(0,0,0),12,smooth=60)
@D('n_shoulder',256)
def _(): # the bracket of a porch roof
    prof([(-.02,.06),(.06,.05),(.09,-.02),(.07,-.10),(.02,-.15),(-.05,-.16),(-.06,-.08),(-.05,.03)],.075,creamd,(0,0,0),(0,0,90),.008); box(.10,.10,.10,(0,0,0),iron,.012); [nail((x,-.052,z)) for x in (-.03,.03) for z in (-.03,.03)]
def spindle(z0,l,m,seed): P=[(.020,0),(.030,.01),(.030,.05),(.018,.065),(.026,.10),(.036,.16),(.033,.22),(.020,.29),(.018,.31),(.030,.33),(.030,.37),(.020,.38)]; push(lathe([(r,z*l/.38) for r,z in P],m,(0,0,z0),(0,0,0),14,smooth=50),lambda p,n:n*.0020*fbm(p,40,seed,3))
@D('n_neck',256)
def _(): # one turned post of a railing with two thin laths along it; three of these make the neck. .40 long
    spindle(.0,.40,trimw,1); plank((.040,.02,.0),(.034,.03,.41),.030,.008,creamd,3,.008); plank((-.036,.03,.02),(-.040,.025,.40),.026,.008,beam,4,.008); [sweep(curve([(.045*math.cos(a),.045*math.sin(a),.19+.012*a/6.28+j*.012) for a in np.linspace(0,6.1,8)],3),[.0025]*22,[.0025]*22,iron,2,5) for j in range(3)]
HW_,HZ0,HZ1,HR=.37,.02,.74,1.16   # half the face, where its boards begin and end, the ridge
EYES=[(-.168,.500,.150,.245,-3.5),(.182,.455,.170,.205,6.0)]
@D('n_head',1536)
def _(): # the front of a small house and a little of what was behind it. The neck joins at the origin. The ridge is crooked; one eye sits lower
    lean=lambda p,n_=None: Vector((.055*max(0,p.z-.2)**1.5*(1.1),0,.030*p.x*max(0,p.z)))       # all of it leans
    L=[]; A=L.append; Dp=.40
    R=random.Random(3); hole=lambda x0,x1,z:[(a,b) for a,b in [(x0,x1)]]
    def board(x0,x1,z,y,m,seed): 
        if x1-x0<.03: return
        A(plank((x0,y,z+R.uniform(-.004,.004)),(x1,y,z+R.uniform(-.004,.004)),.066,.014,m,seed,.003,(0,-.16,1),5))
    z=HZ0+.03; i=0
    while z<HR-.06:
        w=HW_ if z<HZ1 else HW_*(HR-z)/(HR-HZ1)-.01; cut=[]
        for ex,ez,ew,eh,_r in EYES:
            if abs(z-ez)<eh/2+.045: cut.append((ex-ew/2-.03,ex+ew/2+.03))
        if z<.33: cut.append((-.125,.125))
        xs=[-w]; [xs.extend(c) for c in sorted(cut)]; xs.append(w)
        for a,b in zip(xs[::2],xs[1::2]):
            if R.random()<.05: continue
            board(a,b,z,-.012,(cream,cream,creamd)[R.randrange(3)],400+i); i+=1
        z+=.056
    A(box(HW_*2-.03,.02,HZ1-HZ0,(0,.02,(HZ0+HZ1)/2),dark,.0)); A(extr([(-HW_+.02,HZ1),(HW_-.02,HZ1),(0,HR-.03)],.02,dark,.0,(0,.03,0),(90,0,0)) if False else box(.30,.02,.30,(0,.03,.84),dark,.0,(0,45,0)))
    for s in (-1,1): # the sides, going back a little, and broken off there
        for j in range(12):
            z=HZ0+.03+j*.060; l=Dp*(.55+.45*R.random()); A(plank((s*(HW_+.004),.0,z),(s*(HW_-.004),l,z+R.uniform(-.02,.02)),.066,.013,(cream,creamd)[R.randrange(2)],500+j+s*20,.006,(-s*.16,0,1),5))
        A(plank((s*(HW_+.006),-.026,HZ0-.02),(s*(HW_+.006),-.026,HZ1+.02),.058,.018,trimw,540+s,.003,(1,0,0),6)); A(post((s*(HW_-.04),.05,HZ0-.03),(s*(HW_-.04),.05,HZ1),.045,beam,550+s,.0)); A(post((s*(HW_-.05),.28,HZ0+.05),(s*(HW_-.05),.28,HZ1+.03),.045,beam,553+s,.01))
    # windows for eyes: a frame, a sill, bars, and a pane that gives nothing back
    for q,(ex,ez,ew,eh,ro) in enumerate(EYES):
        M_=lambda x,y,z_: (ex+x*math.cos(math.radians(ro))+z_*math.sin(math.radians(ro)),y,ez+z_*math.cos(math.radians(ro))-x*math.sin(math.radians(ro))); rr=(0,ro,0)
        A(box(ew,.008,eh,M_(0,.008,0),glassd,.0,rr)); A(box(ew+.07,.030,.032,M_(0,-.030,eh/2+.016),trimw,.003,rr)); A(box(ew+.10,.060,.026,M_(0,-.040,-eh/2-.013),trimw,.004,rr)); [A(box(.032,.030,eh+.01,M_(s*(ew/2+.016),-.030,0),trimw,.003,rr)) for s in (-1,1)]; A(box(.011,.012,eh,M_(0,-.008,0),trimw,.002,rr)); A(box(ew,.012,.011,M_(0,-.008,.01),trimw,.002,rr)); A(box(.008,.010,eh*.5,M_(ew*.25,-.007,-eh*.25),trimw,.001,rr))
    # the doorway it has for a mouth: a frame and a dark behind it
    A(box(.215,.10,.30,(0,.050,.155),dark,.01)); A(box(.030,.040,.345,(-.122,-.030,.160),trimw,.003)); A(box(.030,.040,.345,(.122,-.030,.160),trimw,.003)); A(box(.30,.045,.032,(0,-.032,.338),trimw,.003,(0,2,0))); A(box(.30,.10,.022,(0,-.055,-.010),beam,.004))
    for j in range(7): x=-.085+j*.028; A(plank((x,-.004,.325),(x+R.uniform(-.006,.006),.0,.325-R.uniform(.03,.085)),.019,.008,beam,580+j,.002,n=3)); 
    for j in range(6): x=-.075+j*.030; A(plank((x,-.004,.0),(x+R.uniform(-.006,.006),.0,R.uniform(.025,.065)),.020,.008,beam,590+j,.002,n=3))    # splinters for teeth
    # the roof
    sl=math.degrees(math.atan2(HR-HZ1,HW_)); ln=math.hypot(HR-HZ1,HW_)+.13
    for s in (-1,1):
        c=math.cos(math.radians(sl)); q=math.sin(math.radians(sl)); mid=lambda d,y,h:(s*(d*c+h*q),y,HR+.02-d*q+h*c)
        A(box(ln,Dp+.10,.018,mid(ln/2,.15,0),beam,.003,(0,s*sl,0))); A(box(ln+.02,.030,.060,mid(ln/2,-.060,.0),trimw,.004,(0,s*sl,0)))
        for r_ in range(8):
            d=ln-.035-r_*(ln-.05)/8
            for t_ in range(8):
                y=-.055+(t_+.5*(r_%2))*(Dp+.08)/8+R.uniform(-.005,.005)
                if R.random()<.08: continue
                A(box(.098,.050,.008,mid(d,y,.016+.006*(r_%2)),shing,.0015,(R.uniform(-3,3),s*(sl-5+R.uniform(-3,3)),R.uniform(-4,4))))
    A(box(.045,Dp+.12,.045,(0,.15,HR+.045),trimw,.008,(0,45,0)))
    A(box(.10,.10,.36,(.20,.20,HR-.08),creamd,.008,(0,-7,0))); A(box(.130,.130,.030,(.178,.20,HR+.105),iron,.004,(0,-7,0)))
    lathe([(0,.0),(.052,.0),(.060,.010),(.045,.018),(.040,.008),(0,.006)],trimw,(0,-.026,.905),(90,0,0),16)
    for o in L:
        if o: push(o,lambda p,n_:lean(p))
@D('n_jaw',384)
def _(): # the door: it hangs on its left side and opens outwards. Origin: the hinge, at the foot
    box(.212,.018,.318,(.106,0,.162),red_,.003); [box(.072,.008,h,(x,-.011,z),red_,.004) for x in (.062,.150) for z,h in ((.085,.115),(.235,.135))]; lathe([(0,0),(.010,0),(.005,.006),(.006,.012),(.013,.020),(.011,.028),(0,.030)],iron,(.190,-.010,.150),(90,0,0),10); [box(.030,.006,.036,(.012,-.012,z),iron,.001) for z in (.06,.26)]
@D('n_shut',256)
def _(): # a shutter, its hinge on the left: with two of them it can close an eye. .10 x .26
    box(.100,.014,.262,(.050,0,0),red_,.003); [box(.072,.006,.010,(.050,-.009,-.10+i*.0225),red_,.001,(28,0,0)) for i in range(10)]; [box(.020,.006,.020,(.008,-.010,z),iron,.001) for z in (-.09,.09)]
@D('n_arm1',512)
def _(): # 1.08 down. A beam that was part of a floor, with a lath nailed along it
    post((0,0,.04),(.0,.0,-1.10),.084,beam,70,.028,12); plank((.047,-.01,-.12),(.050,.0,-.82),.060,.013,cream,71,.008); plank((-.020,-.048,-.30),(-.012,-.050,-1.04),.052,.012,creamd,72,.008); box(.11,.11,.05,(0,0,-.05),iron,.006); box(.105,.105,.045,(0,0,-1.03),iron,.006); [nail((.03*s,-.055,-.05)) for s in (-1,1)]; split_end((0,0,-1.10),.04,beam,73)
@D('n_arm2',512)
def _(): # 1.22 down, thinner, two of them side by side like the bones they are not
    post((-.030,0,.05),(-.018,.0,-1.22),.050,beam,80,.030,12); post((.032,.008,-.02),(.020,.0,-1.20),.042,creamd,81,-.024,12); [box(.115,.066,.030,(0,0,z),beam,.004,(0,R9.uniform(-9,9),0)) for z in (-.22,-.58,-.93)]; plank((.0,-.040,-.10),(.01,-.036,-.70),.055,.011,cream,82,.010); box(.10,.07,.04,(0,0,-1.18),iron,.005)
@D('n_palm',256)
def _(): # the plate four fingers are bolted to; they go down
    box(.155,.030,.115,(0,0,-.055),beam,.008); box(.165,.040,.030,(0,0,-.012),iron,.004); [nail((x,-.021,-.085),r=.007) for x in (-.057,-.019,.019,.057)]; plank((-.07,-.018,-.02),(.06,-.02,-.10),.035,.008,trimw,91,.004)
@D('n_fin1',128)
def _(): plank((0,0,.012),(0,0,-.235),.030,.018,trimw,93,.004); nail((0,-.011,-.224),r=.006)
@D('n_fin2',128)
def _(): # the end of a picket, sharpened by something
    extr([(-.014,.012),(.014,.012),(.015,-.17),(.004,-.30),(-.003,-.315),(-.015,-.18)],.015,trimw,.002,(0,0,0),(90,0,0))
@D('n_leg1',512)
def _(): # 1.16 down
    post((0,0,.05),(0,0,-1.18),.104,beam,110,-.030,12); plank((-.057,.0,-.16),(-.056,.01,-.98),.072,.014,creamd,111,.010); plank((.01,-.060,-.06),(.0,-.058,-.60),.070,.013,cream,112,.010); plank((.058,.01,-.45),(.055,0,-1.10),.055,.012,cream,113,.010); box(.13,.13,.055,(0,0,-.03),iron,.006); box(.125,.125,.05,(0,0,-1.10),iron,.006); split_end((0,0,-1.17),.05,beam,114)
@D('n_leg2',512)
def _(): # 1.20 down to the ankle
    post((0,0,.06),(0,0,-1.20),.082,beam,120,.034,12); plank((.0,.048,-.10),(.01,.046,-.92),.060,.012,creamd,121,.010); plank((-.044,-.01,-.38),(-.046,0,-1.06),.050,.012,cream,122,.010); [sweep(curve([(.055*math.cos(a),.055*math.sin(a),-.70-.05*j+.01*a/6) for a in np.linspace(0,6.2,9)],3),[.003]*25,[.003]*25,iron,2,5) for j in range(4)]
@D('n_foot',256)
def _(): # four short boards, spread like toes. They go forward (-y)
    box(.11,.12,.055,(0,.0,-.015),iron,.008); [plank((x*.35,.07,-.035),(x*1.9,-.34-.05*(1-abs(x)/.07),-.043),.050,.022,(beam,creamd)[i%2],130+i,.006) for i,x in enumerate((-.072,-.024,.026,.074))]; plank((0,.03,-.03),(.0,.19,-.040),.060,.022,beam,135,.004)
@D('n_rag',256)
def _(): # a board that hangs by one nail. .52 down
    plank((0,0,.02),(.012,0,-.52),.078,.013,cream,140,.018); nail((0,-.010,0))
t_=open(HERE+'/make_items2.py').read(); only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
b_=t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):]
if os.environ.get('LOOK'): b_=b_.replace("/tmp/dry.blend","/tmp/nw.blend"); os.environ['DRY']='1'
exec(b_,globals())
for n,_ in names: d=dict(np.load(f'{WORK}/{n}.npz')); c=d['c'].astype('f4'); d['c']=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4).astype('f2'); np.savez_compressed(f'{WORK}/{n}.npz',**d) # the picture came out in the curve of a screen
