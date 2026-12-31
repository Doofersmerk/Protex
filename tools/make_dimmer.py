"""The Dimmer: what comes when the lamps go out. Made of the place itself: carpet, wallpaper, ceiling board, a broken lamp.  PART=m python3 tools/make_dimmer.py [only,these]   then pack_dimmer.py
   Origins are the joints; everything looks along -y (three: +z)."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]; import random
def _pulp(k): c=k.mix(k.ramp(k.noise(9,6),.30,.72),(112,102,78),(186,176,142)); c=k.mix(k.ramp(k.noise(3.2,4),.45,.72,0,.75),c,(58,48,30)); c=k.mix(k.ramp(k.noise(48,4),.58,.76,0,.6),c,(44,34,22)); return c,k.ramp(k.noise(5),.35,.65,.34,.78),[(k.noise(26,6),.9,.010),(k.noise(130,4),.4,.0016)]
def _roll(k): c=k.mix(k.ramp(k.noise(60,3),.35,.65),(92,78,40),(140,122,70)); c=k.mix(k.ramp(k.noise(4,4),.42,.70,0,.85),c,(38,31,18)); return c,.93,[(k.noise(240,3),.9,.0040),(k.noise(20,5),.5,.007)]
def _wpap(k): w=k.wave(9,'X',.6,None,2,1.); c=k.mix(k.ramp(w,.35,.65),(150,134,62),(186,170,88)); c=k.mix(k.ramp(k.noise(5,5),.44,.70,0,.8),c,(84,66,30)); c=k.mix(k.ramp(k.noise(30,5),.60,.78,0,.7),c,(46,36,20)); return c,.72,[(k.noise(34,5),.5,.0035)]
def _bone(k): c=k.mix(k.ramp(k.noise(18,5),.3,.7),(118,100,70),(190,176,140)); return k.mix(k.ramp(k.noise(6),.5,.75,0,.7),c,(60,42,26)),.5,[(k.noise(70,5,k.st(1,1,.2)),.6,.002)]
pulp,roll,wpap,bone=M('pulp',_pulp),M('roll',_roll),M('wpap',_wpap),M('bone',_bone); wire_=solid('fram',(150,148,136),.42,1,(96,60,34),.0016,.10); board=M('board_',lambda k:(k.mix(k.ramp(k.noise(80,4),.45,.62),(176,170,150),(70,62,48)),.92,[(k.noise(90,5),.9,.004)])); tubeg=M('tubeg',lambda k:((235,238,214),.35,[]),0,0,1); tubed=solid('tubed',(120,116,104),.4,0,(40,34,28),.001,.1); maw=M('maw',lambda k:(k.mix(k.noise(20,4),(16,9,7),(44,20,16)),.35,[(k.noise(40,5),.8,.006)]))
def strip(P,W,seed,m=wpap,rag=.35): # a torn length of wallpaper that hangs along P
    R=random.Random(seed); n=len(P); ph=R.random()*9; w=[W*(.55+.45*math.sin(min(1,(i+1)/4)*1.57))*(1-.22*(i/(n-1))**2)*(1+rag*1.7*nz((i*.9,ph,0),1.3,seed)) for i in range(n)]; w[-1]*=.55; w[-2]*=.92; P=[p+Vector((.030*nz((i*.35,ph,3)),.045*nz((i*.30,ph,7)),0))*min(1,i/4) for i,p in enumerate(P)]; push(sweep(P,w,[.007]*n,m,2.6,8,(1,0,0),70),lambda p,n_:n_*.010*fbm(p,11,seed,3)+Vector((0,.018*math.sin(p.x*70+seed),0)))
@D('d_body',1024)
def _(): # origin: the middle of the shoulders. The hump over them, the ribs, the sagging belly, the hips behind (+y)
    P=curve([(0,-.40,-.02),(0,-.18,.10),(0,.10,.14),(0,.48,.02),(0,.88,-.06),(0,1.20,-.10),(0,1.42,-.20)],6); k=len(P); prof=lambda t:(.30+.44*math.sin(min(1,t*1.75)*math.pi)**.8*(1 if t<.57 else 0)+(0 if t<.57 else .24*math.sin((t-.45)/.55*math.pi)**.7))
    W=[max(.12,.30+.42*math.exp(-((i/k-.26)/.20)**2)+.22*math.exp(-((i/k-.80)/.13)**2)) for i in range(k)]; T=[max(.12,.26+.40*math.exp(-((i/k-.28)/.22)**2)+.18*math.exp(-((i/k-.80)/.13)**2)) for i in range(k)]; W[0]=T[0]=.16; W[-1]=T[-1]=.08
    push(sweep(P,W,T,pulp,2.1,30,(1,0,0),80),lambda p,n:n*(.065*fbm(p,3.2,4,4)+.030*fbm(p,8,7,3)-.030*max(0,1-abs(fbm(p,5,11,2))*9))+Vector((0,0,-.05*max(0,-n.z)*math.exp(-((p.y-.35)/.3)**2))))
    for s in (-1,1):
        for i in range(6): y=-.10+i*.125; r=.455-.030*i; push(sweep(curve([(s*.05,y,.25-.03*i),(s*r*.80,y+.02,.17-.035*i),(s*r*1.02,y+.05,-.06-.02*i),(s*r*.55,y+.02,-.26+.01*i)],6),[.034]*18+[.014],[.030]*18+[.013],bone,2.2,7,None,70),lambda p,n:n*.008*fbm(p,14,i,3))
    for i in range(13): t=i/12; q=P[int(3+t*(k-8))]; blob((.012*math.sin(i*2.1),q.y,q.z+T[int(3+t*(k-8))]*.50+.004),(.020,.034,.026+.022*math.exp(-((t-.25)/.2)**2)),bone,i,.35,2,(18,0,i*7))
    R=random.Random(4)
    for i in range(26): s=-1 if i%2 else 1; y=-.25+R.random()*1.45; x=s*(.10+.28*R.random())*(1 if y<.6 else .62); z=.22-.24*max(0,y-.2)-.3*abs(x)**1.5; l=.35+R.random()*.62; strip(curve([(x,y,z+.03),(x*1.35+s*.05,y+.02,z-.05),(x*1.5+s*.09,y+.05,z-.12-l*.4),(x*1.42+s*(.06+.05*R.random()),y+.03+R.uniform(-.05,.1),z-.12-l)],4),.10+.12*R.random(),i)
    for i in range(7): s=-1 if i%2 else 1; y=.0+i*.17; push(sweep(curve([(s*.02,y-.05,.20-.05*i*.5),(s*.22,y,.17-.04*i*.5),(s*.38,y+.06,-.02-.02*i)],5),[.20]*11,[.014]*11,(wpap,roll)[i%2],3,8,(0,1,0),70),lambda p,n:n*.014*fbm(p,8,i,3))
@D('d_neck',512)
def _(): # from the shoulders down and forwards, -y; .46 long
    P=curve([(0,.08,.02),(0,-.10,.03),(0,-.28,.0),(0,-.46,-.02)],6); push(sweep(P,[.26,.24]+[.20]*(len(P)-4)+[.17,.15],[.26,.24]+[.19]*(len(P)-4)+[.16,.14],roll,2,18,(1,0,0),80),lambda p,n:n*.020*fbm(p,7,3,4)); [push(sweep(curve([(.105*math.cos(a+i*.7),.02-.075*i,.105*math.sin(a+i*.7)) for a in np.linspace(0,5.4,9)],3),.055,.012,wpap,3,7,(0,1,0),70),lambda p,n:n*.006*fbm(p,16,i,3)) for i in range(5)]
@D('d_head',1024)
def _(): # a ceiling lamp somebody tore down: the frame, bent; two tubes, one of them still alive; behind it something that chews. Origin: where the neck joins, the lamp looks to -y
    def bend(p): t=p.x/.40; return Vector((0,.05*t*t+.02*t,.030*math.sin(t*2.2)-.05*t*t*(1 if t>0 else .3)))
    W,Hh=.80,.36; F=lambda x,y,z:(x,y-.20,z+.02)
    for z in (-Hh/2,Hh/2): push(cuts(box(W,.10,.022,F(0,0,z),wire_,.003),3),lambda p,n:bend(p))
    for x in (-W/2,W/2): push(cuts(box(.022,.10,Hh,F(x,0,0),wire_,.003),2),lambda p,n:bend(p))
    push(grid(lambda u,v:F((u-.5)*W*.97,.050-.055*math.sin(v*3.1416),(v-.5)*Hh*.96),18,8,wire_,smooth=60,two=.004),lambda p,n:bend(p)+n*.012*fbm(p,9,2,3))
    for i,(z,m) in enumerate(((.085,'a'),(-.080,'b'))): push(sweep([F(-.37+.74*j/12,-.035,z+(.012*math.sin(j*.9) if i else 0)) for j in range(13)],.036,.036,tubed if i else tubed,2,12),lambda p,n:bend(p)); [push(box(.030,.050,.055,F(s*.375,-.030,z),board,.004),lambda p,n:bend(p)) for s in (-1,1)]
    R=random.Random(8) # what is left of the diffuser: shards round the edge, like teeth
    for i in range(22): x=-.37+i*.0352; up=i%2; l=.05+.075*R.random(); w=.030+.022*R.random(); z0=(Hh/2-.012) if up else (-Hh/2+.012); d=-1 if up else 1; push(extr([(-w/2,0),(w/2,0),(w*.10,d*l),(-w*.12,d*l*.82)],.005,bone,0,F(x,-.052,z0),(90,0,R.uniform(-9,9)),smooth=20),lambda p,n:bend(p))
    push(sweep(curve([(0,.12,.02),(0,.02,.02),(0,-.10,.02),(0,-.19,.02)],5),[.20,.26,.32,.40]+[.46]*8+[.42]*4,[.18,.22,.26,.30]+[.30]*8+[.28]*4,pulp,2.4,24,(1,0,0),80),lambda p,n:n*(.026*fbm(p,6,5,4))); blob((0,-.205,.02),(.27,.05,.125),maw,3,.12,3)
    for i in range(9): s=-1 if i%2 else 1; x=s*(.06+.30*R.random()); strip(curve([(x,-.10,.17),(x*1.05,-.16,.225),(x*1.1,-.265,.19),(x*1.12,-.285,.05-.16*R.random())],4),.07+.05*R.random(),40+i)
    for i in range(6): x=-.33+i*.13; strip(curve([(x,-.14,-.15),(x,-.17,-.24),(x+.02,-.16,-.33-.14*R.random())],4),.05+.05*R.random(),60+i,(wpap,roll)[i%2])
D('d_tube',128)(lambda:sweep([(-.355+.71*j/12+0,-.20-.035+.05*((-.355+.71*j/12)/.40)**2+.02*(-.355+.71*j/12)/.40,.02+.085+.030*math.sin((-.355+.71*j/12)/.40*2.2)-.05*((-.355+.71*j/12)/.40)**2*(1 if j>6 else .3)) for j in range(13)],.0375,.0375,tubeg,2,10))
def spiral(r,z,m=roll,t=.012,turns=3.2,at=(0,0,0),d=1): P=[((r-(r-.02)*i/60)*math.cos(i/60*turns*6.2832),(r-(r-.02)*i/60)*math.sin(i/60*turns*6.2832),z) for i in range(61)]; push(sweep(P,.022,t,m,4,4,(0,0,1),50,at=at),lambda p,n:n*.002*nz(p,30))
def limb(L_,r0,r1,seed): # a rolled up piece of carpet, tied, hanging down from the joint: z from 0 to -L_
    P=[(.012*nz((i*.6,seed,0)),.012*nz((i*.6,seed,5)),.05-(L_+.07)*i/14) for i in range(15)]; r=[r0+(r1-r0)*i/14 for i in range(15)]; push(sweep(P,[q*2 for q in r],[q*2 for q in r],roll,2,18,(1,0,0),70),lambda p,n:n*(.010*fbm(p,10,seed,4))); spiral(r0*.86,.052,at=(0,0,0)); spiral(r1*.86,-L_-.022)
    a=[ (r0*1.05*math.cos(.5),r0*1.05*math.sin(.5)*1.0) ]; push(sweep([(r0*1.02*math.cos(.6),r0*1.02*math.sin(.6),.03),(r1*1.04*math.cos(.6),r1*1.04*math.sin(.6),-L_)],.05,.012,wpap,3,6,None,60),lambda p,n:n*.008*fbm(p,12,seed,3))
    for j,t in enumerate((.18,.52,.84)): q=r0+(r1-r0)*t; sweep([(q*1.07*math.cos(a_),q*1.07*math.sin(a_),-L_*t+.012*math.sin(a_*2+seed)) for a_ in np.linspace(0,6.2832,20)],.012,.010,wire_,2,6)
    R=random.Random(seed); [strip(curve([(q*math.cos(b),q*math.sin(b),-z),(1.25*q*math.cos(b),1.25*q*math.sin(b),-z-.05),(1.3*q*math.cos(b),1.3*q*math.sin(b),-z-.20-.15*R.random())],4),.05+.06*R.random(),seed*10+i) for i,(b,z,q) in enumerate([(R.random()*6.28,.08+.1*i,(r0+r1)*.5) for i in range(4)])]
D('d_up',512)(lambda:limb(.52,.105,.085,3)); D('d_low',512)(lambda:limb(.56,.082,.060,7))
@D('d_foot',512)
def _(): # five slabs of ceiling board, spread like fingers; the ankle is the origin, the floor is at -.07
    blob((0,0,-.01),(.085,.095,.055),pulp,2,.10,3)
    for i,(a,l,w) in enumerate(((-62,.17,.060),(-28,.25,.066),(2,.28,.068),(33,.24,.064),(150,.13,.070))):
        c,s=math.sin(math.radians(a)),-math.cos(math.radians(a)); push(cuts(extr([(-w*.45,0),(w*.45,0),(w*.52,l*.45),(w*.30,l*.92),(-w*.05,l),(-w*.42,l*.80),(-w*.5,l*.4)],.026,board,.003,(c*.05,s*.05,-.052),(0,0,a+180),smooth=30),1),lambda p,n:n*.006*fbm(p,20,i,3)+Vector((0,0,.030*math.exp(-((math.hypot(p.x,p.y)-.12)/.05)**2)))); sweep(curve([(c*.02,s*.02,.0),(c*.09,s*.09,.012),(c*(l*.70),s*(l*.70),-.040)],4),[.05,.05,.046,.044,.04,.036,.032,.026,.018],[.030]*9,pulp,2.2,8,(-s,c,0),70)
t_=open(HERE+'/make_items2.py').read(); exec(t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):],globals())
