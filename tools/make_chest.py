"""The chest one builds: a big wooden box with iron bands, and its lid, which turns about its own origin at the back.   PART=ch python3 tools/make_chest.py   then pack_pure.py, wood_mask.py pure, make_astc.py props_pure_c props_pure_n
   It stands on z=0, the front looks to -y. .96 wide, .54 deep, .42 to the edge; the lid adds .13. What is wood is grey: the kind of wood is laid on by the shader."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
s_=open(HERE+'/make_wood.py').read(); exec(s_[:s_.index("def side(")].replace('__file__','"'+HERE+'/make_wood.py"'),globals()); model_defs=[]
X,Y,Z=.96,.54,.42; rope=M('chrope',lambda k:(k.mix(k.wave(190,'X'),(128,100,60),(170,140,92)),.95,[(k.wave(190,'X'),.6,.0016)])); rust=M('chiron',lambda k:(worn(k,k.mix(k.noise(20,4),(40,38,36),(58,54,50)),(118,70,40),.44,.0012,.78)[0],.50,[(k.noise(360,3),.2,.0005)]))
stud_=lambda x,y,z,rot,r=.0075: lathe([(0,0),(r,0),(r*.92,r*.30),(r*.55,r*.62),(0,r*.72)],rust,(x,y,z),rot,9)
@D('c_chest',640)
def _():
    n=3; h=(Z-.03)/n
    for i in range(n):
        z=.030+h*(i+.5); m=W if i%2 else W2
        for s in (-1,1): B(X-.004*(i%2),.024,h-.002,(0,s*(Y/2-.012),z),.0035,m); B(.024,Y-.050,h-.002,(s*(X/2-.012),0,z),.0035,W2 if i%2 else W)
    [B(.156,Y-.05,.018,(-X/2+.024+.0775+i*.1515,0,.041),.002,W if i%2 else W2) for i in range(6)]; [B(X-.10,.060,.030,(0,s*.17,.015),.004) for s in (-1,1)]; [B(.040,.040,Z-.075,(sx*(X/2-.046),sy*(Y/2-.046),.050+(Z-.075)/2),.003,W2) for sx in (-1,1) for sy in (-1,1)]
    for x in (-.30,.30): # bands that run round the front, under it and up the back
        for s in (-1,1): box(.046,.0030,Z-.034,(x,s*(Y/2+.0012),.030+(Z-.034)/2),rust,.0008); [stud_(x,s*(Y/2+.0026),z,(90 if s<0 else -90,0,0)) for z in (.060,.160,.270,.375)]
    for sx in (-1,1): # iron round the corners
        for sy in (-1,1):
            for z0,z1 in ((.030,.120),(.330,.418)): box(.070,.0030,z1-z0,(sx*(X/2-.0345),sy*(Y/2+.0014),(z0+z1)/2),rust,.0008); box(.0030,.070,z1-z0,(sx*(X/2+.0014),sy*(Y/2-.0345),(z0+z1)/2),rust,.0008); stud_(sx*(X/2-.050),sy*(Y/2+.0028),(z0+z1)/2,(90 if sy<0 else -90,0,0),.006); stud_(sx*(X/2+.0028),sy*(Y/2-.050),(z0+z1)/2,(0,90*sx,0),.006)
        for y in (-.085,.085): lathe([(0,0),(.0210,0),(.0200,.005),(.0110,.008),(0,.008)],rust,(sx*(X/2+.0005),y,.290),(0,90*sx,0),14)
        sweep(curve([(sx*(X/2-.002),-.085,.290),(sx*(X/2+.018),-.085,.286),(sx*(X/2+.032),-.060,.235),(sx*(X/2+.036),0,.212),(sx*(X/2+.032),.060,.235),(sx*(X/2+.018),.085,.286),(sx*(X/2-.002),.085,.290)],4),.0200,.0200,rope,2,8)
    box(.085,.0050,.085,(0,-Y/2-.0020,.350),rust,.0014); [stud_(x,-Y/2-.0042,z,(90,0,0),.005) for x in (-.034,.034) for z in (.316,.384)]; sweep([(-.012,-Y/2-.004,.362),(-.012,-Y/2-.020,.362),(.012,-Y/2-.020,.362),(.012,-Y/2-.004,.362)],.0070,.0070,rust,2,7)
@D('c_chest_lid',512)
def _(): # the hinge is the origin; it reaches to y=-.54, arched
    YL=.548; R=lambda t:(-YL*t,.050+.080*math.sin(pi*t)**.8 if 0<t<1 else .050); n=7
    def arch(x0,x1,off,m,t0=0.,t1=1.,th=.0030,k=14): # a strip along the arch
        P=[R(t0+(t1-t0)*i/k) for i in range(k+1)]; sweep([((x0+x1)/2,y,z+off) for y,z in P],abs(x1-x0),th,m,7,8,(1,0,0),40)
    for i in range(n): # staves
        a,b=R(i/n),R((i+1)/n); c=((a[0]+b[0])/2,(a[1]+b[1])/2); l=math.hypot(b[0]-a[0],b[1]-a[1]); B(X+.006,l-.0015,.022,(0,c[0],c[1]-.011),.003,W if i%2 else W2,(-math.degrees(math.atan2(b[1]-a[1],-(b[0]-a[0]))),0,0))
    for s in (-1,1): # the two ends, cut to the arch
        Q=[(-YL+.006,.0)]+[(R(1-i/12)[0],max(.006,R(1-i/12)[1]-.018)) for i in range(13)]+[(-.006,.0)]; o=extr([(p[0],p[1]) for p in Q],.022,W,.002,(0,0,0)); o.matrix_world=Matrix.Translation((s*(X/2-.013),0,0))@Matrix(((0,0,1,0),(1,0,0,0),(0,1,0,0),(0,0,0,1)))
    B(X+.006,.024,.046,(0,-YL+.012,.024),.003,W2); B(X+.006,.024,.046,(0,-.012,.024),.003,W2)
    for x in (-.30,.30): arch(x-.023,x+.023,.0026,rust); box(.046,.0030,.048,(x,-YL-.0014,.025),rust,.0008); [stud_(x,R(t)[0],R(t)[1]+.0040,(-math.degrees(math.cos(pi*t)*.55),0,0)) for t in (.16,.38,.62,.84)]; stud_(x,-YL-.0028,.024,(90,0,0)); cyl(.0070,.060,(x,.004,.002),rust,(0,90,0),9,.001)
    for s in (-1,1): arch(s*(X/2-.016)-.018,s*(X/2-.016)+.018,.0024,rust)
    box(.050,.0044,.066,(0,-YL-.0050,.012),rust,.0012); box(.050,.0044,.050,(0,-YL-.0062,-.040),rust,.0012); box(.010,.0060,.024,(0,-YL-.0080,-.046),darkm,.0006); sweep([(-.020,-YL-.006,.030),(.020,-YL-.006,.030)],.0095,.0095,rust,2,8)
t_=open(HERE+'/make_items2.py').read(); only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
b_=t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):]
if os.environ.get('LOOK'): b_=b_.replace("/tmp/dry.blend","/tmp/chest.blend"); os.environ['DRY']='1'
exec(b_,globals())
