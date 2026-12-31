"""Everything one can carry, second and better edition: real tins, film packets, broken stone and board, tools with wear.  python3 tools/make_items.py [only,these]   then pack_props.py"""
import os,sys; exec(open(os.path.dirname(os.path.abspath(__file__))+'/item_kit.py').read(),globals()); model_defs=[]
def D(name,size): return lambda fn: model_defs.append((name,size,fn))
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None; pi=math.pi
# ================================================================ materials
def _tin(k): c,f=worn(k,k.mix(k.ramp(k.noise(30),.3,.7),(150,148,138),(186,184,174)),(120,92,60),.5,.0012,.74); s=k.noise(260,3,k.st(1,1,.06)); return c,k.ramp(k.noise(60),.3,.7,.24,.44),[(s,.10,.0004)]
tinm=M('tinm',_tin,1)
def label(n,rough=.5,crease=.25,under=(214,204,180),film=False,wearw=.0012,spots=.76):
    def fn(k):
        c=k.img(n); c,f=worn(k,c,under if not film else (190,186,178),.40,wearw,spots); c=k.mix(k.ramp(k.noise(16),.35,.7,0,.16),c,(120,104,70)); b=[(k.noise(70,4),crease,.0016)]
        if film: b=[(k.noise(46,5,k.st(1,1,1),.6,1.2),.55,.0022),(k.noise(150,3),.12,.0010)]
        return c,k.ramp(k.noise(40),.3,.7,rough-.08,rough+.10),b
    return M('lab_'+n+('f' if film else ''),fn)
foilm=M('foilm',lambda k:(k.mix(k.ramp(k.noise(50),.3,.7),(150,146,136),(206,202,192)),.30,[(k.noise(160,4),.7,.0010)]),1); foili=M('foili',lambda k:(k.mix(k.ramp(k.noise(50),.3,.7),(140,136,126),(196,192,182)),.35,[(k.noise(120,4),.6,.0010)]),1)
def _card(k): c,f=worn(k,(164,128,82),(196,168,122),.4,.0012,.8); return c,.92,[(k.noise(300,3),.2,.0005)]
cardm=M('cardm',_card)
def _skin(k):
    x=k.sep(); st_=k.noise(34,5,k.st(1,1,.10)); c=k.mix(k.ramp(st_,.42,.62),(142,18,14),(188,44,26)); c=k.mix(k.ramp(k.noise(9),.56,.74,0,.55),c,(206,140,58)); top=k.ramp(x[2],.018,.032); c=k.mix(k.m('MULTIPLY',top,k.ramp(k.noise(30),.35,.6),True),c,(168,150,74)); d=k.ramp(k.vor(230),.10,.18); c=k.mix(d,(214,170,110),c); return c,k.ramp(k.noise(30),.3,.7,.20,.36),[(k.noise(26,3),.10,.0016)]
skinm=M('skinm',_skin); stemm=M('stemm',lambda k:(k.mix(k.noise(80),(74,48,26),(122,88,50)),.8,[(k.noise(200),.5,.0006)])); leafm=M('leafm',lambda k:(k.mix(k.noise(60),(62,84,34),(118,120,52)),.6,[(k.wave(60,'Y',2),.4,.0005)]))
pet=M('pet',lambda k:((198,216,218),.09,[(k.noise(50,3),.12,.0010)]),0,1); amberg=M('amberg',lambda k:(k.mix(k.noise(20),(150,100,46),(184,132,66)),.08,[(k.noise(24,2),.10,.0012)]),0,1); jugm=M('jugm',lambda k:(k.mix(k.noise(30),(200,206,196),(222,226,216)),.34,[(k.noise(120,4),.25,.0008)]),0,1); jugf=M('jugf',lambda k:(k.mix(k.noise(30),(190,198,190),(214,220,212)),.34,[(k.noise(120,4),.25,.0008)]))
def solid(n,col,rough=.45,metal=0,under=None,w=.0012,bump=.12,sc=120,var=.10,grime=.45): # paint, plastic
    def fn(k): lo=tuple(v*(1-var) for v in col); hi=tuple(min(255,v*(1+var)) for v in col); c=k.mix(k.ramp(k.noise(38),.3,.7),lo,hi); c=worn(k,c,under,grime,w)[0] if under else k.mix(k.m('MULTIPLY',k.ramp(k.ao(.015),.95,.4),grime,True),c,(52,44,28)); return c,k.ramp(k.noise(60),.3,.7,max(.05,rough-.08),min(1,rough+.12)),[(k.noise(sc,4),bump,.0008)]
    return M(n,fn,metal)
capw=solid('capw',(214,210,196),.38); capb=solid('capb',(46,88,132),.38); capg=solid('capg',(176,140,66),.30,1,(110,92,60)); blackp=solid('blackp',(33,32,30),.55,0,(92,88,80)); brassm=solid('brassm',(158,122,62),.33,1,(206,176,116),.0018,.10,90,.16); steelm=solid('steelm',(128,126,118),.38,1,(168,166,158),.0018,.18,150,.14,.6); chromem=solid('chromem',(178,176,170),.22,1,(120,96,66),.001,.05); enam=solid('enam',(216,210,192),.36,0,(104,70,42),.0022,.10,60,.05,.55); rubbr=solid('rubbr',(44,42,39),.85,0,None,.001,.4,240)
wl=solid('wl',(196,214,214),.08); almil=solid('almil',(226,212,180),.2)
def _paperb(k): c=k.mix(k.ramp(k.wave(170,'Z',.4),.2,.9),(188,176,140),(226,216,186)); return c,.92,[(k.wave(170,'Z',.4),.5,.0006)]
pages=M('pages',_paperb)
def grain(n,ax,light=(196,156,102),dark_=(146,104,60),saw=.35,stamp=None):
    s={'X':(.07,1,1),'Y':(1,.07,1),'Z':(1,1,.07)}[ax]
    def fn(k):
        v=k.st(*s); kn=k.vor(9,'F1',k.st(*[1.0 if q<1 else 2.6 for q in s]),rnd=1.); r1=k.noise(26,3,v,.5,.8); w_=k.wave(34,'DIAGONAL',5.5,v,3,1.6); c=k.mix(k.ramp(w_,.25,.85,0,.75),light,dark_); c=k.mix(k.ramp(r1,.35,.7,0,.35),c,(214,180,130)); kk=k.ramp(kn,.075,.03); c=k.mix(kk,c,(96,58,30)); fine=k.noise(300,3,v); c=k.mix(k.ramp(fine,.5,.75,0,.28),c,(120,82,46))
        if stamp: c=k.mix(1.,c,k.img(stamp),'MULTIPLY')
        c,f=worn(k,c,(212,184,140),.45,.0016,.80); return c,.80,[(fine,.35,.0009),(k.wave(130,'X' if ax!='X' else 'Y',.8),saw*.18,.0006),(k.ramp(kn,.02,.09),.25,.0012)]
    return M(n,fn)
woodx=grain('woodx','X'); woodst=grain('woodst','X',stamp='stamp'); hick=grain('hick2','Z',(186,142,84),(132,88,46),0.); frayw=M('frayw',lambda k:(k.mix(k.noise(120,3,k.st(.1,1,1)),(224,196,150),(186,146,96)),.95,[(k.noise(260,4,k.st(.08,1,1)),.8,.0018)]))
gypm=M('gypm',lambda k:(k.mix(k.ramp(k.noise(60,6),.35,.65),(196,192,182),(232,229,220)),.98,[(k.noise(220,6),.8,.0016),(k.vor(140),.35,.0012)])); 
def _wallp(k): b=k.ramp(k.wave(8.6,'X'),.55,.62); c=k.mix(b,(176,152,72),(190,167,88)); c=k.mix(k.ramp(k.noise(26),.45,.72,0,.5),c,(140,114,52)); return worn(k,c,(206,192,150),.35,.001,.8)[0],.88,[(k.noise(240,3),.25,.0005)]
wallp=M('wallp',_wallp); backp=M('backp',lambda k:(k.mix(k.ramp(k.noise(40,6),.35,.65),(142,124,98),(170,154,126)),.96,[(k.noise(200,4),.3,.0006)]))
def _galv(k): sp=k.vor(70,'F1',out='Color'); x=k.sep(sp); c=k.mix(x[0],(162,164,158),(214,216,208)); r_=k.ramp(k.noise(26,7),.56,.66); c=k.mix(k.m('MULTIPLY',r_,.9),c,k.mix(k.noise(120),(96,54,28),(150,88,44))); return c,k.m('ADD',.34,k.m('MULTIPLY',r_,.45)),[(k.noise(140,4),.2,.0006)]
galvm=M('galvm',_galv,1); nailm=M('nailm',lambda k:(k.mix(k.ramp(k.noise(46,5),.48,.62),(120,118,112),(112,66,36)),.5,[(k.noise(260,3),.4,.0003)]),1); nailb=M('nailb',lambda k:(k.mix(k.noise(90),(150,146,136),(188,184,172)),.35,[(k.noise(260,3),.2,.0003)]),1)
def braid(n,a,b,fleck): return M(n,lambda k:(k.mix(k.ramp(k.vor(430),.10,.05),k.mix(k.noise(340,2),a,b),fleck),.93,[(k.wave(190,'DIAGONAL',0),.6,.0007),(k.noise(500,2),.5,.0004)]))
clb=braid('clb',(34,33,31),(58,56,50),(150,142,118)); clw=braid('clw',(168,160,136),(206,198,172),(120,96,60)); copm=solid('copm',(190,112,58),.30,1,None,.001,.1,200)
wool2=M('wool2',lambda k:(k.mix(k.ramp(k.noise(70,7),.3,.7),(214,142,134),(240,196,184)),1.,[(k.noise(200,6,k.st(1,1,.4)),1.,.0045),(k.noise(520,3),.8,.0014)])); fib=M('fib',lambda k:((244,206,194),1.,[]))
def cloth_(n,a,b,stripe=None,sc=520.):
    def fn(k):
        w1,w2=k.wave(sc/6.28,'X',.6),k.wave(sc/6.28,'Y',.6); c=k.mix(k.ramp(k.noise(120,4),.3,.7),a,b)
        if stripe: q=k.m('MAXIMUM',k.ramp(k.wave(7.,'X'),.90,.94),k.ramp(k.wave(7.,'Y'),.90,.94)); c=k.mix(k.m('MULTIPLY',q,.7),c,stripe)
        c=k.mix(k.ramp(k.noise(18,6),.55,.75,0,.55),c,(78,60,34)); return c,.98,[(k.m('MAXIMUM',w1,w2),.55,.0008),(k.noise(40,4),.3,.0030)]
    return M(n,fn)
clA=cloth_('clA',(128,98,62),(158,126,84),(84,96,72)); thread=M('thread',lambda k:((196,178,132),.95,[])); canv=cloth_('canv',(88,86,58),(118,114,80),None,700.); canvd=cloth_('canvd',(62,60,42),(84,80,56),None,700.); wooly=cloth_('wooly',(96,44,36),(124,60,48),(46,40,36),300.); webb=M('webb',lambda k:(k.mix(k.noise(160),(60,56,42),(88,82,62)),.97,[(k.wave(130,'Z',0),.7,.0010),(k.wave(130,'X',0),.4,.0008)]))
def _lea(k): c=k.mix(k.ramp(k.noise(22,6),.3,.7),(92,54,28),(134,84,46)); c,f=worn(k,c,(176,128,84),.6,.003,.76); return c,k.ramp(k.noise(30),.3,.7,.48,.72),[(k.vor(260,'edge'),.5,.0007),(k.noise(30,4),.4,.0030)]
leam=M('leam',_lea); lead=M('lead',lambda k:(worn(k,k.mix(k.noise(30),(62,36,20),(88,54,30)),(150,108,70),.6,.002,.8)[0],.6,[(k.vor(300,'edge'),.4,.0005)]))
def _conc(k):
    a=k.vor(105,'F1'); idc=k.sep(k.vor(105,'F1',out='Color')); big=k.ramp(k.m('SUBTRACT',a,k.m('MULTIPLY',idc[0],.30)),.20,.12); base=k.mix(k.ramp(k.noise(50,7),.3,.7),(128,124,112),(172,168,154)); st_=k.mix(idc[1],(92,84,74),(178,156,128)); c=k.mix(big,base,st_); por=k.ramp(k.vor(330),.16,.09); c=k.mix(k.m('MULTIPLY',por,k.ramp(k.noise(24),.45,.6)),c,(70,66,56)); return c,.95,[(k.noise(90,7),.9,.0040),(big,.6,.0022),(k.m('MULTIPLY',por,-1.),.5,.0012)]
concm=M('concm',_conc); rebar=M('rebar',lambda k:(k.mix(k.ramp(k.noise(80,6),.35,.65),(86,46,24),(154,88,42)),.9,[(k.noise(200,5),.7,.0009)]),1); plast_=M('plaster',lambda k:(k.mix(k.noise(30),(196,186,150),(214,206,174)),.9,[(k.noise(80,5),.3,.0010)]))
def _crow(k): c,f=worn(k,k.mix(k.noise(30),(126,30,20),(150,40,26)),(132,128,118),.5,.0030,.665,(104,62,36)); return c,k.ramp(f,0,1,.42,.5),[(f,-.35,.0006),(k.noise(120),.12,.0006)]
crowm=M('crowm',_crow)
# food
def crumb(n,a,b,toast,spots=None,rough=.92,sc=260.,st=.55): 
    def fn(k): c=k.mix(k.ramp(k.noise(80,6),.32,.68),a,b); c=k.mix(k.m('MULTIPLY',k.ramp(k.edge(.0030,.999,.80),0,1),.85),c,toast); c=k.mix(k.ramp(k.noise(30,5),.52,.70,0,.55),c,toast); c=k.mix(k.ramp(k.vor(170),.16,.08),c,spots) if spots else c; return c,rough,[(k.noise(sc,6),st,.0014),(k.vor(150),.25,.0009)]
    return M(n,fn)
crk=crumb('crk',(222,186,120),(238,212,152),(184,124,62)); ckm=crumb('ckm',(216,170,98),(232,196,130),(172,112,52)); chpm=crumb('chpm',(226,170,60),(242,200,98),(196,120,36),(176,84,30),.8); oatm=crumb('oatm',(160,108,54),(196,146,84),(116,68,30),(84,40,24),.8,200.,.9); flake=M('flake',lambda k:(k.mix(k.noise(200),(214,182,126),(238,214,166)),.9,[(k.noise(300),.4,.0006)])); raisin=M('raisin',lambda k:(k.mix(k.noise(160),(48,20,18),(84,38,28)),.42,[(k.noise(170,4,None,.6,1.5),.9,.0020)])); aprm=M('aprm2',lambda k:(k.mix(k.ramp(k.noise(70,5),.3,.7),(188,88,20),(228,138,46)),.40,[(k.noise(110,5,None,.6,1.6),.9,.0024)]))
wet=lambda n,a,b,sc=120.,r_=.16,st=.25: M(n,lambda k:(k.mix(k.ramp(k.noise(sc,5),.3,.7),a,b),r_,[(k.noise(sc*1.5,4),st,.0010)])); beanb=wet('beanb',(150,78,40),(188,112,64)); sauce=wet('sauce',(150,48,18),(182,72,26),60.,.12); peac=wet('peac',(228,142,44),(244,182,86),70.,.14); syrup=wet('syrup',(206,150,66),(226,176,92),30.,.06); broth=wet('broth',(178,92,34),(200,118,50),40.,.08); carrot=wet('carrot',(214,98,26),(232,126,44)); pea=wet('pea',(94,122,40),(126,150,58)); potat=wet('potat',(214,190,120),(232,212,150)); pastm=M('pastm',lambda k:(k.mix(k.ramp(k.noise(90,7),.3,.7),(150,130,94),(188,170,132)),.55,[(k.noise(110,7,None,.65,.8),1.,.0030)]))
gauzm=M('gauzm',lambda k:(k.mix(k.noise(60),(212,206,188),(234,229,214)),1.,[(k.m('MAXIMUM',k.wave(150,'X'),k.wave(150,'Y')),.7,.0007)])); wax=M('wax',lambda k:((222,214,190),.5,[(k.noise(60,5,None,.6,1.),.7,.0024)])); darkm=M('darkm',lambda k:((18,17,14),.8,[]))
# ================================================================ packed food
D('bar',512)(lambda:packet(.104,.036,.0195,label('bar',.36,film=True),'x',3.2,.17,3,22,22,.0011,.010)or sweep([(-.050,0,-.0099),(.050,0,-.0099)],.009,.0009,label('bar',.36,film=True),6,6,(0,1,0)))
def cracker_uv(bm,uv): [setattr(l[uv],'uv',((((l.vert.co.x*(1 if f.normal.y<0 else -1))/.13+.5)*.664) if abs(f.normal.y)>.5 else (.67+((l.vert.co.y/.062+.5)*.33) if abs(f.normal.x)>.5 else .02),(l.vert.co.z/.19+.5) if abs(f.normal.z)<.5 else .03)) for f in bm.faces for l in f.loops]
def dent(a=.0012,sc=26,seed=2): return lambda p,n:n*a*fbm(p,sc,seed,3)
@D('crackers',512)
def _():
    m=label('crackers',.62,.18); o=box(.13,.062,.188,(0,0,0),m,.0016,lab=cracker_uv); [box(.1284,h,.0009,(0,y,s*z),m,.0003,(s*a,0,0),1,lab=lambda bm,uv:[setattr(l[uv],'uv',(.05+.5*(l.vert.co.x/.13+.5),.02)) for f in bm.faces for l in f.loops]) for h,y,z,a,s in ((.040,-.0105,.0948,0,1),(.034,.0135,.0957,1.2,1),(.040,-.0105,.0948,0,-1),(.034,.0135,.0957,1.2,-1))]; box(.030,.012,.0006,(0,.0005,.0962),cardm,.0002); box(.0010,.0605,.182,(.0651,0,0),m,.0002,lab=lambda bm,uv:[setattr(l[uv],'uv',(.67+(l.vert.co.y/.062+.5)*.33,l.vert.co.z/.19+.5)) for f in bm.faces for l in f.loops])
def tab(z,s=1.): tube([(-.010*s,-.006,z+.0010),(-.0105*s,-.0225*s,z+.0018),(.0105*s,-.0225*s,z+.0018),(.010*s,-.006,z+.0010)],.0013,tinm,6,.008); extr([(-.0105*s,-.008),(.0105*s,-.008),(.0080*s,.004),(.003*s,.007),(-.003*s,.007),(-.0080*s,.004)],.0014,tinm,.0004,(0,0,z+.0010)); lathe([(0,0),(.0034,0),(.0034,.0012),(.0022,.0020),(0,.0021)],tinm,(0,.0005,z+.0012),n=10)
def tinbody(R0,h,top=True,n=36,seed=1,beads=0,dn=.0022): # rolled rims, sunk lid with rings
    H=h/2; B=[(R0-.0002,-H+.0052)]; [B.extend([(R0-.0002,z-.0016),(R0-.0014,z),(R0-.0002,z+.0016)]) for z in np.linspace(-H+.012,H-.012,beads)] if beads else None; B+=[(R0-.0002,H-.0052)]
    P=[(0,-H+.0030),(R0*.55,-H+.0030),(R0*.60,-H+.0022),(R0*.80,-H+.0022),(R0-.0036,-H+.0036),(R0-.0026,-H+.0004),(R0+.0004,-H),(R0+.0013,-H+.0012),(R0+.0012,-H+.0036)]+B+[(R0+.0012,H-.0036),(R0+.0013,H-.0012),(R0+.0004,H),(R0-.0026,H-.0004),(R0-.0036,H-.0036)]
    P+= [(R0*.84,H-.0032),(R0*.80,H-.0020),(R0*.74,H-.0020),(R0*.70,H-.0032),(R0*.34,H-.0032),(R0*.31,H-.0026),(0,H-.0026)] if top else [(R0-.0034,H-.020)]
    lathe(P,tinm,n=n,smooth=32); return lambda p,q:-q*dn*math.exp(-((p.z+.012)/.018)**2-((math.atan2(p.y,p.x)-2.0)/.32)**2)
def paperl(n,R0,z0,z1,d,rough=.5,ns=36): o=lathe([(R0+.0003,z0)]+[(R0+.0003,z0+(z1-z0)*i/4) for i in range(1,4)]+[(R0+.0003,z1)],label(n,rough,.35),n=ns); push(o,lambda p,q:d(p,q)+q*.00025*fbm(p,60,3,3)); a=math.radians(178); box(.0006,.0004,z1-z0,((R0+.0005)*math.cos(a),(R0+.0005)*math.sin(a),(z0+z1)/2),cardm,0,(0,0,math.degrees(a)))
def can(n): d=tinbody(.0373,.108); paperl('can_'+n,.0373,-.0472,.0472,d); tab(.0508)
D('can_beans',512)(lambda:can('beans')); D('can_peaches',512)(lambda:can('peaches')); D('can_soup',512)(lambda:can('soup'))
@D('ration',512)
def _(): d=tinbody(.0452,.070,n=40,beads=5); paperl('ration',.0452,-.0215,.0215,d,.62,40); tab(.0318,1.1); lathe([(.030,0),(.0305,.0006),(.031,0)],tinm,(0,0,.0320),n=30)
D('fruit',512)(lambda:packet(.165,.142,.066,label('fruit',.34,film=True),'z',2.2,.26,7,26,16,.0030,.012)); D('crisps',512)(lambda:packet(.156,.136,.084,label('crisps',.28,film=True),'z',2.1,.30,8,26,16,.0034,.012))
@D('cookies',512)
def _(): packet(.172,.056,.056,label('cookies',.32,film=True),'X',3.4,.10,9,24,22,.0011,.009); sweep([(-.082,.0285,0),(.082,.0285,0)],.010,.0009,label('cookies',.32,film=True),6,6,(0,0,1))
@D('apple',256)
def _():
    P=[(0,-.0265),(.006,-.0285),(.014,-.0325),(.022,-.0305),(.030,-.0225),(.0355,-.010),(.0378,.003),(.0365,.0145),(.0315,.0245),(.022,.0305),(.0125,.0300),(.006,.0255),(.002,.0195),(0,.0180)]; o=lathe(P,skinm,n=24,smooth=80); push(o,lambda p,q:(lambda a,b:Vector((p.x*b,p.y*b,-.0022*max(0,-p.z/.03)*(.5+.5*math.cos(5*a))+.0016*math.cos(a+.6)*(p.x*p.x+p.y*p.y)**.5/.035)))(math.atan2(p.y,p.x),.035*math.cos(5*math.atan2(p.y,p.x))*max(0,-p.z/.03+.2)+.022*math.cos(2*math.atan2(p.y,p.x)+1)))
    sweep(curve([(0,0,.019),(.0012,.0005,.029),(.0038,.0015,.038),(.0078,.002,.0450)],3),[.0034]+[.0021]*8+[.0036],[.0034]+[.0021]*8+[.0034],stemm,2,7); grid(lambda u,v:(.003+.026*v,(u-.5)*.017*math.sin(max(.02,v)*pi)**.7,.034+.012*v-.016*v*v+.10*abs(u-.5)*.018),4,7,leafm,two=.0002); lathe([(0,0),(.0032,-.0006),(.0042,-.0022),(.0020,-.0016),(0,-.0010)],stemm,(0,0,-.0262),n=7)
# ================================================================ bottles
def ribs(z0,z1,n,R0,d=.0013): o=[]; h=(z1-z0)/n; [o.extend([(R0,z0+h*(i+.06)),(R0-d*.75,z0+h*(i+.28)),(R0-d,z0+h*(i+.5)),(R0-d*.75,z0+h*(i+.72)),(R0,z0+h*(i+.94))]) for i in range(n)]; return o
WP=[(0,-.0940),(.010,-.0945),(.018,-.0995),(.0255,-.0995),(.0305,-.0955),(.0325,-.0885)]+ribs(-.0865,-.0420,3,.0325)+[(.0325,-.0405),(.0325,.0290)]+ribs(.0305,.0500,2,.0325)+[(.0322,.0520),(.0300,.0585),(.0255,.0670),(.0195,.0750),(.0145,.0815),(.0128,.0855)]
NK=[(.0128,.0868),(.0152,.0874),(.0152,.0888),(.0126,.0894),(.0126,.1030)]
def foot(p,q): a=math.atan2(p.y,p.x); r_=math.hypot(p.x,p.y); k=max(0,min(1,(-.082-p.z)/.012))*min(1,r_/.018); return Vector((0,0,.0052*k*(.5-.5*math.cos(5*a))**2))+Vector((p.x,p.y,0))*(-.05*k*(.5-.5*math.cos(5*a))**2)
def bottle(m,n=30,lab=True):
    push(lathe(WP+NK,m,n=n,smooth=50),foot)
    if lab: push(lathe([(.0329,-.0385),(.0330,-.016),(.0330,.006),(.0329,.0275)],label('water',.34,.30,(226,230,226)),n=n),lambda p,q:q*.00022*fbm(p,70,5,3))
def cap_(R0,h,m,nr,at=(0,0,0),lip=True): gear([(0,-h/2+.0012),(R0*.80,-h/2+.0012),(R0*.86,-h/2),(R0,-h/2+.0003),(R0,-h/2+.0030),(R0*.985,h/2-.0022),(R0*.93,h/2-.0003),(R0*.84,h/2),(R0*.76,h/2-.0007),(0,h/2-.0007)],m,nr,.0007,at,z=(-h/2+.0002,h/2-.0021)); lathe([(R0*.99,0),(R0*1.045,.0002),(R0*1.045,.0021),(R0*.99,.0024)],m,(at[0],at[1],at[2]-h/2-.0009),n=nr) if lip else None
D('water_b',512)(lambda:bottle(pet)); D('water',256)(lambda:(bottle(solid('petf',(176,198,202),.12),20),cap_(.0155,.0145,capw,16,(0,0,.0985))))
ins=lambda P,d,top:[(max(0,r_-d),z+(d if z<-.05 else 0)) for r_,z in P if z<top]
@D('water_l',128)
def _(): P=ins(WP,.0016,.0790); push(lathe(P+[(0,P[-1][1])],wl,n=24,smooth=50),foot)
D('water_cap',256)(lambda:cap_(.0155,.0145,capw,28)); D('jug_cap',256)(lambda:(cap_(.024,.0165,capb,34),lathe([(.0150,0),(.0156,.0006),(.0162,0)],capb,(0,0,.0076),n=26))); D('almond_cap',256)(lambda:(cap_(.0155,.0105,capg,24,lip=False),lathe([(0,0),(.0095,.0),(.0102,.0006),(.0108,0)],capg,(0,0,.0046),n=22)))
AP=[(0,-.0770),(.012,-.0775),(.020,-.0808),(.0262,-.0818),(.0298,-.0795),(.0312,-.0745),(.0312,-.0655),(.0306,-.0640),(.0306,.0060),(.0312,.0075),(.0312,.0130),(.0300,.0215),(.0262,.0320),(.0210,.0420),(.0168,.0530),(.0146,.0640),(.0136,.0760),(.0134,.0800),(.0150,.0812),(.0150,.0838),(.0134,.0846),(.0134,.0920)]
def alm(m,n=28): lathe(AP,m,n=n,smooth=50); push(lathe([(.03095,-.0620),(.0310,-.040),(.0310,-.018),(.03095,.0040)],label('almond',.58,.32),n=n),lambda p,q:q*.0002*fbm(p,70,5,3)); lathe([(.0215,.0418),(.0172,.0532),(.0151,.0640)],capg,n=n)
D('almond_b',512)(lambda:alm(amberg)); D('almond',256)(lambda:(alm(solid('ambf',(160,114,60),.12),20),cap_(.0155,.0105,capg,16,(0,0,.092),False)))
@D('almond_l',128)
def _(): P=[(max(0,r_-.0016),z+.002*(z<-.06)) for r_,z in AP if z<.070]; lathe(P+[(0,P[-1][1])],almil,n=22,smooth=50)
JZ=[(-.1300,.052),(-.1290,.064),(-.1240,.0725),(-.1130,.0752),(-.085,.0752),(-.055,.0752),(-.020,.0752),(.008,.0750),(.024,.0735),(.042,.0670),(.062,.0555),(.082,.0410),(.098,.0290),(.108,.0225),(.114,.0205),(.1165,.0225),(.1185,.0225),(.1200,.0200),(.1420,.0200)]
def jugb(m,n=32,k=1.,top=1.):
    Z=[z for z in JZ if z[0]<=top]
    def f(u,v):
        z,r_=Z[round(v*(len(Z)-1))]; a=6.28319*u; e=2+3.2*min(1,max(0,(.075-z)/.10)); c,s=math.cos(a),math.sin(a); x,y=r_*sg(c,2/e),r_*sg(s,2/e); hb=min(1,max(0,(z+.02)/.03))*min(1,max(0,(.105-z)/.03)); y-=max(0,y)*.46*hb*math.exp(-(x/.040)**2) # room for the fingers
        if -.10<z<.01 and abs(x)>.066: x-=math.copysign(.0060*math.exp(-((y/.030)**2+((z+.045)/.030)**2)),x)
        return (x*k,y*k,z if k==1 else -.1285+(z+.13)*.985)
    grid(f,n,len(Z)-1,m,cu=True,smooth=50); q=[f(i/n,0) for i in range(n)]; extr(q[::-1],.0008,m,0,(0,0,Z[0][0]*2-q[0][2] if k==1 else -.1285),smooth=1) if False else grid(lambda u,v:tuple(np.array(f(u,0))*np.array((v,v,1))),n,2,m,cu=True,smooth=50)
def jhandle(m): sweep(curve([(0,.036,.004),(0,.060,.030),(0,.0665,.058),(0,.056,.086),(0,.030,.102)],5),[.030]*3+[.021]*15+[.026]*3,[.022]*3+[.018]*15+[.020]*3,m,2.4,12,(1,0,0),70)
def juglab(): grid(lambda u,v:((u-.5)*.122,-.0757,-.030+(v-.5)*.052),4,2,label('jug',.5,.3))
D('jug_b',512)(lambda:(jugb(jugm),jhandle(jugm),juglab())); D('jug',256)(lambda:(jugb(jugf,24),jhandle(jugf),juglab(),cap_(.024,.0165,capb,18,(0,0,.136))))
D('jug_l',128)(lambda:(jugb(wl,24,.955,.100),lathe([(.0275,0),(0,.0005)],wl,(0,0,.0972),n=24)))
# ================================================================ opened food
def cancut(R0,h,n=36,beads=0): tinbody(R0,h,False,n,2,beads,0); lathe([(R0-.0024,0),(R0-.0040,.0004),(R0-.0048,-.0006),(R0-.0040,-.0012)],tinm,(0,0,h/2-.0040),n=n)
def fill(R0,z,m,sd=1,a=.0012): o=grid(lambda u,v:(R0*v*math.cos(6.28319*u),R0*v*math.sin(6.28319*u),z+a*fbm((R0*v*math.cos(6.28319*u),R0*v*math.sin(6.28319*u),0),60,sd,3)),20,6,m,cu=True,smooth=70); return o
def blob(at,s,m,sd=0,bend=0.,sub=2,rot=(0,0,0)):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1); bm.loops.layers.uv.new('lab')
    for v in bm.verts: q=v.co*(1+.10*fbm(v.co,1.6,sd,2)); v.co=Vector((q.x*s[0],q.y*s[1]+bend*(q.x*q.x)*s[0],q.z*s[2]))
    me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); return obj(me,m,at,rot,80)
def heap(n,R0,z,fn,sd,dz=.0025): g=np.random.default_rng(sd); [fn((R0*math.sqrt((i+.5)/n)*math.cos(i*2.39996+sd),R0*math.sqrt((i+.5)/n)*math.sin(i*2.39996+sd),z+dz*g.random()),g,i) for i in range(n)]
@D('open_beans',512)
def _(): cancut(.0373,.108); paperl('can_beans',.0373,-.0472,.0472,lambda p,q:q*0); fill(.0350,.0385,sauce); heap(26,.0290,.0392,lambda p,g,i:blob(p,(.0062,.0040,.0036),beanb,i,.18,1,(g.normal()*18,g.normal()*18,g.random()*360)),3)
@D('open_peaches',512)
def _(): cancut(.0373,.108); paperl('can_peaches',.0373,-.0472,.0472,lambda p,q:q*0); fill(.0350,.0395,syrup,2,.0003); g=np.random.default_rng(4); [sweep(curve([(-.015,.0040,0),(-.008,-.0015,.001),(0,-.0035,.0012),(.008,-.0015,.001),(.015,.0040,0)],2),[.004,.009,.012,.0135,.014,.0135,.012,.009,.004],[.002,.006,.0085,.0095,.010,.0095,.0085,.006,.002],peac,2,9,(0,1,0),80,True,(.0130*math.cos(a),.0130*math.sin(a),.0402+.0012*(i%3)),(g.normal()*10,g.normal()*10,math.degrees(a)+90+g.normal()*16)) for i,a in enumerate(np.arange(7)*.8976)]
@D('open_soup',512)
def _():
    cancut(.0373,.108); paperl('can_soup',.0373,-.0472,.0472,lambda p,q:q*0); fill(.0350,.0392,broth,3,.0004)
    def bit(p,g,i): (box(.0085,.0085,.0075,p,(carrot,potat)[i%2],.0012,(g.random()*40,g.random()*40,g.random()*90),1) if i%3 else blob(p,(.0038,.0038,.0036),pea,i,0,1))
    heap(20,.0290,.0388,bit,5,.0020)
@D('open_ration',512)
def _():
    cancut(.0452,.070,40,5); paperl('ration',.0452,-.0215,.0215,lambda p,q:q*0,.62,40)
    grid(lambda u,v:(lambda x,y:(x,y,.0195+.0022*fbm((x,y,0),55,7,4)-.0085*math.exp(-(((x-.008)/.017)**2+((y+.006)/.010)**2))+.0035*math.exp(-(((x+.014)/.008)**2+((y-.012)/.012)**2))))(.0425*v*math.cos(6.28319*u),.0425*v*math.sin(6.28319*u)),28,10,pastm,cu=True,smooth=70)
@D('lid',256)
def _(): lathe([(0,.0002),(.0110,.0002),(.0120,.0008),(.0245,.0008),(.0262,.0002),(.0290,.0002),(.0300,.0010),(.0330,.0010),(.0345,.0003),(.0352,.0010),(.0349,.0015),(.0338,.0014),(.0290,.0008),(0,.0008)],tinm,n=36); tab(.0006)
def peel(at,l,w,rot,m,sd): grid(two=.00025,f=lambda u,v:(l*v*(1-.25*v*v)+.0012*(round(u*8)%2)*(v>.95),w*(u-.5)*(1-.15*v),.010*math.sin(v*2.2)*v+.0012*nz((u*6,v*5,sd),1)),nu=8,nv=5,m=m,lab=lambda u,v,p:(.45+.12*v,u),at=at,rot=rot,smooth=60)
def oatbar(x0,L0,sd):
    o=box(L0,.0262,.0150,(x0+L0/2,0,0),oatm,.0022,seg=2); cuts(o,3); push(o,lambda p,n:n*.0011*fbm(p,150,sd,3)-(Vector((1,0,0))*max(0,.0085-math.hypot((p.x-(x0+L0/2)-L0/2)*1.1 if False else (p.x-L0/2),p.y-.004)*.8) if p.x>L0/2-.010 else Vector((0,0,0)))) if sd else None; g=np.random.default_rng(sd+3)
    for i in range(int(L0*900)): s=1 if g.random()<.8 else -1; blob((x0+.004+(L0-.012)*g.random(),(g.random()-.5)*.022,s*.0076),(.0030,.0021,.0006),flake if i%4 else raisin,i,0,1,(g.normal()*12,g.normal()*12,g.random()*360))
def obar(n,L0):
    def go():
        m=label('bar',.36,film=True); packet(.062,.036,.0195,m,'x',3.2,.26,3,20,12,.0013,.010,None,uvr=(0,0,.55,1),ends=(1,0)); o=[PARTS[-1],PARTS[-2]]; [setattr(q,'location',(-.026,0,0)) for q in o]; oatbar(.0-.006,L0+.006,5)
        for i in range(6): a=i*60+20; peel((.004,math.cos(math.radians(a))*.0160,math.sin(math.radians(a))*.0092),.022+.004*(i%2),.017,(a,-38,0),foili if i%2 else m,i)
    D(n,512)(go)
obar('bar_o1',.060); obar('bar_o2',.030)
def openbag(n,lab,w,h,t,sd,put):
    def go(): m=label(lab,.32,film=True); packet(h,w,t,m,'z',2.1,.28,sd,30,16,.0032,.012,True,ends=(1,0)); o=PARTS[0]; z=h/2; grid(lambda u,v:(w*.46*sg(math.cos(6.28319*u),.9)*(1-.12*v),t*.52*sg(math.sin(6.28319*u),.9)*(1-.12*v),z*.86-h*.18*v),24,3,foili,cu=True,smooth=70); grid(lambda u,v:(w*.42*v*math.cos(6.28319*u),t*.46*v*math.sin(6.28319*u),z*.55),16,2,darkm,cu=True); g=np.random.default_rng(sd); [put(((g.random()-.5)*w*.62,(g.random()-.5)*t*.55,z*(.60+.16*g.random())),g,i) for i in range(12)]
    D(n,512)(go)
def chipat(at,rot,s=1.,sd=0): g=np.random.default_rng(sd); q=[(math.cos(a)*r_,math.sin(a)*r_) for a,r_ in [(math.radians(90+120*c+d),(.033 if abs(d)<1 else .0315 if abs(d)<9 else (.0215 if abs(d)>50 else .024))*s) for c in range(3) for d in (-8,0,8,30,60,90)]]; o=extr(q,.0016*s,chpm,.0004,at,rot); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>4]); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=1); bm.to_mesh(o.data); bm.free(); push(o,lambda p,n:Vector((0,0,(9.0*p.x*p.x-6.*p.y*p.y)/s+.0014*fbm(p,70,sd,2)))); bpy.ops.object.shade_smooth_by_angle(angle=1.0); return o
def aprat(at,rot,s=1.,sd=0): return push(blob(at,(.0150*s,.0128*s,.0044*s),aprm,sd,0,3,rot),lambda p,n:n*.0014*s*fbm(p,170,sd,3)-Vector((0,0,.0030*s*math.exp(-(p.x**2+p.y**2)/(.005*s)**2)*(p.z>0))))
openbag('open_crisps','crisps',.134,.168,.078,8,lambda at,g,i:chipat(at,(g.random()*70+40,g.random()*50-25,g.random()*360),.82,i)); openbag('open_fruit','fruit',.140,.176,.062,7,lambda at,g,i:aprat(at,(g.random()*80-40,g.random()*80-40,g.random()*360),1.,i) if i%3 else blob(at,(.0065,.0045,.0042),raisin,i,0,2))
@D('open_cookies',512)
def _():
    m=label('cookies',.32,film=True); packet(.142,.056,.056,m,'X',3.4,.10,9,24,16,.0013,.009,None,uvr=(0,0,.82,1),ends=(1,0)); [setattr(q,'location',(-.022,0,0)) for q in PARTS]
    for i in range(5): cookie_((.030+i*.0088,.0004*(i%2),.0),(2*(i%3)-2,90,i*31),.94,i)
    for i in range(7): a=i*51.4; peel((.046,math.cos(math.radians(a))*.0255,math.sin(math.radians(a))*.0255),.020+.006*(i%2),.024,(a-90,-24,0),foili if i%2 else m,i)
def cookie_(at=(0,0,0),rot=(0,0,0),s=1.,sd=0): # scalloped, stamped
    N=48; P=[(0,-.0036),(.0240,-.0036),(.0262,-.0022),(.0266,.0002),(.0258,.0024),(.0240,.0036),(.0215,.0036),(.0208,.0028),(.0195,.0028),(.0188,.0036),(.0085,.0036),(.0080,.0029),(.0070,.0029),(.0065,.0036),(0,.0036)]
    o=grid(lambda u,v:(lambda p,a:(p[0]*s*math.cos(a)*(1+(.035*math.cos(24*a*1.) if p[0]>.022 else 0)),p[0]*s*math.sin(a)*(1+(.035*math.cos(24*a) if p[0]>.022 else 0)),p[1]*s+.0004*fbm((p[0]*math.cos(a),p[0]*math.sin(a),p[1]),90,sd,2)))(P[round(v*14)],6.28319*u),N,14,ckm,cu=True,at=at,rot=rot,smooth=45); return o
D('cookie',256)(lambda:(cookie_(),[lathe([(0,.0010),(.0011,.0002),(.0013,.0009)],darkm if False else ckm,(.0138*math.cos(a),.0138*math.sin(a),.0030),n=6) for a in np.arange(8)*.7854]))
def cracker_(at=(0,0,0),rot=(0,0,0),s=1.,sd=0,holes=True):
    n=36; Q=[]; h=.0240*s
    for e in range(4):
        for i in range(n//4*1): t=-1+2*i/(n//4); a=(t*h*.96,-h-(.0007*s if i%2 else 0)); ca,sa=math.cos(e*pi/2),math.sin(e*pi/2); Q.append((a[0]*ca-a[1]*sa,a[0]*sa+a[1]*ca))
    N=len(Q); L_=[(0,-.0021),(.5,-.0023),(.94,-.0018),(1.,-.0006),(1.,.0006),(.95,.0019),(.5,.0026),(0,.0024)]; o=grid(lambda u,v:(lambda q,l:(q[0]*l[0],q[1]*l[0],l[1]*s+.0008*s*fbm((q[0]*l[0],q[1]*l[0],l[1]),75,sd,2)*(l[0]<.96)))(Q[round(u*N)%N],L_[round(v*7)]),N,7,crk,cu=True,at=at,rot=rot,smooth=50); R_=Euler([math.radians(a) for a in rot]).to_matrix()
    if holes: [lathe([(0,0),(.0010,.0001),(.0016,.0005)],oatm,tuple(R_@Vector((x*s,y*s,.0024*s))+Vector(at)),rot,6) for x in (-.013,0,.013) for y in (-.013,0,.013)]
D('cracker',256)(lambda:cracker_()); D('chip',256)(lambda:chipat((0,0,0),(0,0,0))); D('apricot',256)(lambda:aprat((0,0,0),(0,0,0),1.,6))
@D('open_crackers',512)
def _():
    W,Dp,Hh=.13,.062,.188; m=label('crackers',.62,.18); g=np.random.default_rng(2)
    for x,y,sx,sy in ((0,-Dp/2,W,.0012),(0,Dp/2,W,.0012),(-W/2,0,.0012,Dp),(W/2,0,.0012,Dp)): box(sx,sy,Hh,(x,y,0),m,.0004,lab=lambda bm,uv,x=x,y=y:[setattr(l[uv],'uv',(((l.vert.co.x*(1 if y<0 else -1))/.13+.5)*.664,l.vert.co.z/.19+.5) if x==0 else (.67+(l.vert.co.y/.062+.5)*.33,l.vert.co.z/.19+.5)) for f in bm.faces for l in f.loops])
    box(W-.002,Dp-.002,.0012,(0,0,-Hh/2+.001),cardm,.0003); [box(W-.003,.0010,.054,(0,s*(Dp/2+math.sin(math.radians(a))*.027),Hh/2+math.cos(math.radians(a))*.027),cardm,.0003,(s*-a,0,0)) for s,a in ((-1,34),(1,64))]; [box(.0010,.05,.030,(s*(W/2+.010),0,Hh/2+.011),cardm,.0003,(0,s*42,0)) for s in (-1,1)]
    for q,x in enumerate((-.0315,.0315)): push(grid(lambda u,v:(x+.0290*sg(math.cos(6.28319*u),.45),.0270*sg(math.sin(6.28319*u),.45),.030+.066*v+(.007*math.sin(u*31+q)*(v>.95))),30,4,wax,cu=True,smooth=60),lambda p,n:n*.0018*fbm(p,60,q,3)); [cracker_((x+g.normal()*.0008,-.0215+i*.0072,.066+.0035*(g.random())),(90+g.normal()*3,g.normal()*3,g.normal()*2),1.,i,False) for i in range(7)]
exec(open(HERE+'/make_items2.py').read(),globals())
