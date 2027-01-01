"""The water purifier one builds: a funnel, a cage with cloth, gravel, charcoal and insulation in it, a glass jar with a tap, and a shelf for the bottle.   PART=pu python3 tools/make_purifier.py   then pack_more.py, make_astc.py props_more_c props_more_n
   It stands on z=0, the front looks to -y. c_pure: what is solid. c_pure_b: the glass. c_pure_l: the clean water, from .470 to .715 when full."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals())
if 'NAMES' in os.environ: print([n for n in sorted(globals()) if n[0]!='_' and not callable(globals()[n])]); sys.exit()
model_defs=[]
galv=M('pgalv',lambda k:(worn(k,k.mix(k.ramp(k.noise(14,5),.3,.7),(122,126,122),(158,160,152)),(108,74,46),.62,.0014,.72)[0],k.ramp(k.noise(36),.3,.7,.34,.56),[(k.noise(260,3),.14,.0004)]),1)
iron=M('piron',lambda k:(worn(k,k.mix(k.noise(18,4),(58,54,48),(84,78,68)),(126,74,40),.50,.0012,.74)[0],.62,[(k.noise(420,3),.2,.0004)])); wire_=solid('pwire',(132,130,122),.42,1,(104,76,52),.0006,.10); brs=solid('pbrs',(164,126,62),.36,1,(104,82,44),.0008,.10); rub=solid('prub',(26,25,24),.82)
clot=M('pclot',lambda k:(k.mix(k.ramp(k.noise(22,5),.35,.7),(186,172,138),(214,204,174)),.95,[(k.m('MAXIMUM',k.wave(260,'X'),k.wave(260,'Y')),.5,.0006),(k.noise(40,4),.4,.0015)])); grav=M('pgrav',lambda k:(k.mix(k.vor(34),(96,92,84),(158,152,140)),.95,[(k.noise(120,4),.5,.0012)])); coal=M('pcoal',lambda k:(k.mix(k.vor(40),(11,11,12),(38,37,37)),.55,[(k.noise(150,4),.6,.0014)])); pnk=M('ppnk',lambda k:(k.mix(k.ramp(k.noise(26,5),.3,.7),(206,140,134),(232,178,168)),1.,[(k.noise(150,5),.7,.0018)]))
gls=M('pgls',lambda k:((214,228,222),.05,[(k.noise(9,3),.10,.0015)]),0,1); wat=M('pwat',lambda k:((128,170,178),.05,[])); tapr=solid('ptapr',(150,34,24),.40,0,(180,150,120),.0010,.12)
TR=.172
def ring(z,r,w=.016,t=.0022,m=None): lathe([(r,-w/2),(r+t,-w/2),(r+t,w/2),(r,w/2),(r,-w/2)],m or galv,(0,0,z),n=34)
@D('c_pure',1024)
def _():
    # four legs of angle iron, a shelf of perforated sheet for the bottle, a ring that carries the jar
    for sx in (-1,1):
        for sy in (-1,1):
            x,y=sx*.150,sy*.150; box(.024,.0026,.760,(x,y+sy*.011,.380),iron,.0006); box(.0026,.024,.760,(x+sx*.011,y,.380),iron,.0006); box(.034,.034,.008,(x,y,.004),rub,.002); [lathe([(0,0),(.0045,0),(.0040,.0024),(0,.0030)],wire_,(x-sx*.004,y+sy*.0125,z),(-90*sy,0,0),8) for z in (.060,.186,.448,.735)]
    box(.300,.490,.0024,(0,-.095,.186),galv,.0006); [box(.302,.003,.014,(0,y,.181 if y>0 else .187),galv,.0005) for y in (.150,-.340)]; [box(.003,.490,.014,(s*.150,-.095,.181),galv,.0005) for s in (-1,1)]; [extr([(.0085*math.cos(q),.0085*math.sin(q)) for q in np.linspace(0,2*pi,7)[:-1]],.0004,rub,0,(-.108+i*.036,-.300+j*.036,.1876)) for i in range(7) for j in range(12)]; [sweep([(s*.1485,-.150,.060),(s*.1485,-.325,.176)],.0120,.0026,iron,5,6,(1,0,0)) for s in (-1,1)]
    for z in (.448,): [box(.300,.0030,.020,(0,s*.1525,z),iron,.0006) for s in (-1,1)]; [box(.0030,.300,.020,(s*.1525,0,z),iron,.0006) for s in (-1,1)]
    box(.298,.298,.0060,(0,0,.4560),woodst if 'woodst' in globals() else iron,.0012); [box(.260,.0026,.014,(0,0,.060),iron,.0005,(0,0,a)) for a in (45,-45)]
    # the neck of the jar, its lid and the tap at the front
    lathe([(.0980,.7300),(.1020,.7300),(.1030,.7330),(.1030,.7540),(.1000,.7580),(.0700,.7600),(0,.7600)],galv,n=34); [box(.0016,.0030,.018,(.1034*math.cos(a),.1034*math.sin(a),.743),iron,0,(0,0,math.degrees(a))) for a in np.linspace(0,2*pi,21)[:-1]]
    lathe([(.0,0),(.0200,0),(.0210,.0030),(.0200,.0080),(.0110,.0100),(.0100,.0120)],rub,(0,-.136,.500),(90,0,0),18); cyl(.0085,.064,(0,-.172,.500),brs,(90,0,0),14,.001); lathe([(0,-.018),(.0120,-.018),(.0140,-.013),(.0140,.013),(.0120,.018),(0,.018)],brs,(0,-.206,.500),n=18); sweep(curve([(0,-.206,.500),(0,-.226,.500),(0,-.240,.494),(0,-.244,.478),(0,-.244,.466)],5),[.0150]*17+[.0160]*4 if False else .0155,.0155,brs,2,12); lathe([(.0058,0),(.0088,0),(.0088,.006),(.0078,.007)],brs,(0,-.244,.4610),n=14)
    cyl(.0042,.030,(0,-.206,.530),brs,(0,0,0),10,.0006); box(.072,.012,.0070,(0,-.206,.5470),tapr,.0030); lathe([(0,0),(.0060,0),(.0050,.0036),(0,.0044)],brs,(0,-.206,.5500),n=10)
    # the cage: wire round the layers
    for i in range(18): a=i*2*pi/18; sweep([(.1290*math.cos(a),.1290*math.sin(a),z) for z in (.762,.840,.920,1.000)],.0024,.0024,wire_,2,5,None,70)
    for z in np.linspace(.782,.982,7): sweep([(.1305*math.cos(a),.1305*math.sin(a),z) for a in np.linspace(0,2*pi,29)],.0024,.0024,wire_,2,4,None,70)
    ring(.764,.1275); ring(.997,.1275)
    # from below: cloth, charcoal, gravel, insulation, cloth. Each bulges a little through the wire
    def layer(z0,z1,m,sd,amp,f): grid(lambda u,v:(lambda a,t:(lambda r_:(r_*math.cos(a),r_*math.sin(a),z0+(z1-z0)*t+.0022*fbm((math.cos(a)*3,math.sin(a)*3,z0*40),1.3,sd,3)))((.1215+.0030*math.sin(t*pi))+amp*fbm((math.cos(a)*f,math.sin(a)*f,t*f*.35),1.6,sd,3)))(6.28319*u,v),44,5,m,cu=True,smooth=60)
    layer(.764,.786,clot,2,.0022,3); layer(.786,.862,coal,5,.0046,11); layer(.862,.918,grav,8,.0050,9); layer(.918,.978,pnk,11,.0042,5); layer(.978,1.000,clot,14,.0022,3); g=np.random.default_rng(5)
    for i in range(26): a=g.random()*6.28; up=i%2; z=(.872+.040*g.random()) if up else (.796+.058*g.random()); s=.007+.006*g.random(); blob((.1210*math.cos(a),.1210*math.sin(a),z),(s,s*.8,s*.75),grav if up else coal,i,0,1)
    # the funnel, and the cloth that is tied over its mouth inside
    lathe([(.1180,.9980),(.1310,.9990),(.1330,1.0040),(.1420,1.0200),(.1880,1.0900),(.1900,1.0960),(.1880,1.1000),(.1840,1.0990),(.1830,1.0940),(.1380,1.0250),(.1180,1.0130)],galv,n=36,smooth=45); grid(lambda u,v:(lambda a,r_:(r_*math.cos(a),r_*math.sin(a),1.0420-.0260*(1-(r_/.150)**2)+.0024*math.sin(a*9+r_*60)*(r_/.15)+.0016*fbm((r_*math.cos(a)*9,r_*math.sin(a)*9,1),2,4,3)))(6.28319*u,.150*v),34,6,clot,cu=True,smooth=70)
    box(.0026,.030,.060,(.1600,0,1.0500),galv,.0006,(0,34,0)); [rustscrew((.1420*math.cos(a),.1420*math.sin(a),1.0200),(0,55,math.degrees(a)),.004) for a in (.8,2.4,4.0,5.5)] if 'rustscrew' in globals() else None
    # straps that hold the cage on the legs
    for s in (-1,1): sweep(curve([(s*.150,s*.150,.735),(s*.128,s*.128,.760),(s*.0945,s*.0945,.800)],4),.0140,.0024,iron,5,6,(0,0,1))
JP=[(0,.4600),(.0900,.4600),(.1180,.4640),(.1290,.4760),(.1320,.4950),(.1320,.6600),(.1290,.6860),(.1180,.7060),(.1020,.7200),(.0980,.7300),(.0980,.7420)]
D('c_pure_b',256)(lambda:lathe(JP,gls,n=40,smooth=60))
D('c_pure_l',128)(lambda:(lambda P:lathe(P+[(0,P[-1][1])],wat,n=32,smooth=60))([(max(0,a-.0035),b+(.0035 if b<.47 else 0)) for a,b in JP if b<.716]))
t_=open(HERE+'/make_items2.py').read(); only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
b_=t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):]
if os.environ.get('LOOK'): b_=b_.replace("/tmp/dry.blend","/tmp/pure.blend"); os.environ['DRY']='1'
exec(b_,globals())
for n,_ in names: d=dict(np.load(f'{WORK}/{n}.npz')); c=d['c'].astype('f4'); d['c']=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4).astype('f2'); np.savez_compressed(f'{WORK}/{n}.npz',**d) # the picture came out in the curve of a screen
