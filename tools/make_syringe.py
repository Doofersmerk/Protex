"""The adrenaline syringe: a glass barrel with a label, its plunger as a model of its own, for it is pushed in the game.   PART=sy python3 tools/make_syringe.py   then pack_syringe.py, make_astc.py props_syr_c props_syr_n
   The needle looks to +x, up is +z. syringe: label, collars, hub, needle. syringe_p: rod, thumb plate and stopper, where they sit when it is full; empty, it is .0480 further along +x. syringe_b: the glass. syringe_l: what is in it, from the stopper at -.0110 to .0375; it is pressed together towards +x."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]
stl=solid('ystl',(196,198,200),.18,1,(120,112,100),.0003,.05); nee=solid('ynee',(214,216,218),.12,1); rub_=solid('yrub',(24,24,26),.62); whi=M('ywhi',lambda k:(worn(k,(214,210,198),(150,138,112),.34,.0005,.74)[0],.44,[(k.noise(240,3),.08,.0001)]))
amb=M('yamb',lambda k:(k.mix(k.ramp(k.noise(18,4),.35,.7),(196,112,22),(226,150,44)),.07,[(k.noise(30,2),.05,.0001)])); gls=M('ygls',lambda k:((220,230,226),.05,[(k.noise(9,3),.06,.0005)]),0,1)
lab=M('ylab',lambda k:(worn(k,k.mix(k.ramp(k.noise(30,4),.35,.7),(222,212,184),(236,228,204)),(150,126,84),.42,.0006,.74)[0],.66,[(k.noise(300,3),.12,.0001)])); red_=solid('yred',(178,30,24),.58,0,(120,24,18),.0004,.1); blk=solid('yblk',(20,20,22),.6)
R_=.0092
def ringx(x0,x1,r,m,n=26): lathe([(0,x0),(r,x0),(r,x1),(0,x1)],m,(0,0,0),(0,90,0),n,smooth=40)
@D('syringe',512)
def _():
    # the finger flange, a steel collar at each end
    extr([(a*.0200,b*.0108) for a,b in [(math.cos(q)*(1 if abs(math.cos(q))<.8 else .92),math.sin(q)) for q in np.linspace(0,2*pi,29)[:-1]]],.0026,stl,.0007,(0,0,0)).matrix_world=Matrix.Translation((-.0520,0,0))@Matrix(((0,0,1,0),(1,0,0,0),(0,1,0,0),(0,0,0,1)))
    lathe([(R_+.0002,-.0500),(R_+.0009,-.0496),(R_+.0009,-.0455),(R_+.0002,-.0450)],stl,(0,0,0),(0,90,0),28); lathe([(R_+.0002,.0290),(R_+.0008,.0294),(R_+.0008,.0322),(R_+.0002,.0326)],stl,(0,0,0),(0,90,0),28)
    # the hub and the needle, cut at an angle
    lathe([(.0038,.0395),(.0044,.0400),(.0044,.0440),(.0034,.0450),(.0030,.0500),(.0018,.0520),(0,.0520)],stl,(0,0,0),(0,90,0),18); [box(.0060,.0008,.0016,(.0420,.0046*math.cos(a),.0046*math.sin(a)),stl,0,(math.degrees(a),0,0)) for a in np.linspace(0,2*pi,9)[:-1]]
    lathe([(.00075,.0510),(.00072,.0860),(.0001,.0885)],nee,(0,0,0),(0,90,0),8)
    # the label half way round it: cream paper with a red band and the strokes of a scale beside it
    def wrap_(x0,x1,a0,a1,r,m): grid(lambda u,v:(x0+(x1-x0)*u,r*math.cos(a0+(a1-a0)*v),r*math.sin(a0+(a1-a0)*v)),4,18,m,smooth=60)
    wrap_(-.0080,.0250,-.95,2.05,R_+.00022,lab); wrap_(-.0080,-.0035,-.95,2.05,R_+.00036,red_); wrap_(.0222,.0250,-.95,2.05,R_+.00036,red_)
    for i in range(11): wrap_(-.0095+.0036*i,-.0095+.0036*i+.0005,2.35,2.35+(.62 if i%5==0 else .34),R_+.00018,blk)
    # A D R, pressed into five by five dots: what one reads when it lies in the hand
    F={'A':('01110','10001','11111','10001','10001'),'D':('11110','10001','10001','10001','11110'),'R':('11110','10001','11110','10010','10001')}
    for n_,ch in enumerate('ADR'):
        for j,row in enumerate(F[ch]):
            for i,c_ in enumerate(row):
                if c_=='1': a=.55-(2-j)*.140; x=.0004+n_*.0066+i*.00105; wrap_(x,x+.00108,a-.072,a+.072,R_+.00040,blk)
@D('syringe_p',256)
def _():
    lathe([(0,-.0165),(R_*.80,-.0165),(R_*.93,-.0158),(R_*.84,-.0146),(R_*.93,-.0134),(R_*.84,-.0124),(R_*.80,-.0118),(0,-.0112)],rub_,(0,0,0),(0,90,0),24); ringx(-.0180,-.0160,R_*.62,whi,18)
    for a in (0,90): box(.0760,.0096,.0016,(-.0560,0,0),whi,.0003,(a,0,0)) # a rod with four ribs
    lathe([(0,-.0960),(.0098,-.0960),(.0108,-.0952),(.0108,-.0938),(.0098,-.0930),(0,-.0930)],whi,(0,0,0),(0,90,0),28); [lathe([(r,-.0968),(r+.0006,-.0968),(r+.0006,-.0958),(r,-.0958)],whi,(0,0,0),(0,90,0),22) for r in (.0030,.0054,.0078)]
@D('syringe_b',128)
def _(): lathe([(R_*.88,-.0518),(R_,-.0515),(R_,.0330),(R_*.94,.0360),(R_*.60,.0392),(.0036,.0402)],gls,(0,0,0),(0,90,0),28,smooth=50)
@D('syringe_l',64)
def _(): r=R_*.90; lathe([(0,-.0110),(r,-.0110),(r,.0328),(r*.93,.0352),(r*.58,.0375),(0,.0378)],amb,(0,0,0),(0,90,0),22,smooth=50)
t_=open(HERE+'/make_items2.py').read(); only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
b_=t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):]
if os.environ.get('LOOK'): b_=b_.replace("/tmp/dry.blend","/tmp/syr.blend"); os.environ['DRY']='1'
exec(b_,globals())
for n,_ in names: d=dict(np.load(f'{WORK}/{n}.npz')); c=d['c'].astype('f4'); d['c']=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4).astype('f2'); np.savez_compressed(f'{WORK}/{n}.npz',**d) # the picture came out in the curve of a screen
