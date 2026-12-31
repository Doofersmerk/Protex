"""Fifteen more foods and the twelve things that are only found in one level.  python3 tools/make_labels4.py ; PART=mo python3 tools/make_more.py [only,these] ; pack_more.py ; make_astc.py props_more_c props_more_n"""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); _arg=sys.argv[1:]; sys.argv=['x']; s_=open(HERE+'/make_items.py').read(); s_=s_[:s_.index("exec(open(HERE+'/make_items2.py')")]; exec(s_.replace('__file__','"'+HERE+'/make_items.py"'),globals()); t_=open(HERE+'/make_items2.py').read(); model_defs=[]; only=set(_arg[0].split(',')) if _arg else None; cs,sn=math.cos,math.sin; TAU=6.28319
def bite(o,c,R,seed=1): # somebody's teeth: what is inside the ball goes to its edge
    c=Vector(c); return push(o,lambda p,n:((c+(p-c).normalized()*R*(1+.10*sn(9*math.atan2(p.z-c.z,p.y-c.y+p.x-c.x)+seed)))-p) if (p-c).length<R and (p-c).length>1e-6 else Vector((0,0,0)))
def disc(r_,z,m,n=24,rings=4,a=.0006,sd=1,at=(0,0,0),rot=(0,0,0),lab=None): return grid(lambda u,v:(r_*v*cs(TAU*u),r_*v*sn(TAU*u),z+a*fbm((r_*v*cs(TAU*u),r_*v*sn(TAU*u),0),80,sd,2)),n,rings,m,cu=True,at=at,rot=rot,smooth=70,lab=lab)
flat=lambda r_:(lambda u,v,p:(p[0]/(2*r_)+.5,p[1]/(2*r_)+.5))
# ---------------------------------------------------------------- materials
banm=M('banm',lambda k:(k.mix(k.ramp(k.noise(90,4),.64,.70),k.mix(k.ramp(k.noise(14,4),.3,.7),(214,172,44),(236,204,78)),(92,60,24)),.48,[(k.noise(40,3),.2,.0010)])); banf=wet('banf',(236,220,170),(246,234,196),60.,.5,.3); bani=wet('bani',(228,212,160),(240,226,182),80.,.7,.3); bant=solid('bant',(82,62,30),.7)
orm=M('orm',lambda k:(k.mix(k.ramp(k.noise(12,4),.3,.7),(222,112,18),(240,140,30)),.38,[(k.vor(330),.7,.0012),(k.noise(40,3),.15,.0014)])); orp=M('orp',lambda k:(k.mix(k.noise(90),(238,214,170),(250,236,206)),.9,[(k.noise(200,4),.6,.0010)])); orf=M('orf',lambda k:(k.mix(k.ramp(k.vor(170,'edge'),.0,.06),(248,196,110),(238,132,26)),.22,[(k.vor(170,'edge'),.5,.0008)]))
dough=M('dough',lambda k:(k.mix(k.ramp(k.noise(26,5),.3,.7),(188,120,56),(216,158,86)),.7,[(k.noise(160,5),.35,.0010)])); crumbm=M('crumbm2',lambda k:(lambda a,b,c:(k.mix(k.m('MAXIMUM',a,k.m('MAXIMUM',b,c)),k.mix(k.ramp(k.noise(115,5),.3,.7),(226,186,112),(248,220,158)),(178,122,58)),0.95,[(k.noise(207,6),.8,.0018),(a,-.9,.0022),(b,-.8,.0016)]))(k.ramp(k.vor(230),.24,.14),k.ramp(k.vor(483),.22,.13),k.ramp(k.noise(161,3),.66,.74,0,.35))); icing=M('icing',lambda k:(k.mix(k.noise(20),(226,122,150),(238,150,172)),.22,[(k.noise(40,3),.3,.0010)])); spr=[solid('spr%d'%i,c,.35) for i,c in enumerate(((240,200,60),(90,170,190),(250,244,230),(200,60,50)))]
muff=M('muff',lambda k:(k.mix(k.ramp(k.noise(40,5),.35,.68),(198,136,64),(232,184,108)),.85,[(k.noise(110,6),.8,.0030)])); berry=M('berry',lambda k:(k.mix(k.noise(120),(34,30,66),(66,50,104)),.4,[(k.noise(200),.3,.0006)])); cupm=M('cupm',lambda k:(k.mix(k.noise(60),(222,212,186),(240,232,210)),.9,[(k.noise(200),.2,.0004)]))
brd=M('brd2',lambda k:(lambda a,b,c:(k.mix(k.m('MAXIMUM',a,k.m('MAXIMUM',b,c)),k.mix(k.ramp(k.noise(105,5),.3,.7),(236,220,184),(252,244,222)),(196,170,122)),0.95,[(k.noise(189,6),.8,.0018),(a,-.9,.0022),(b,-.8,.0016)]))(k.ramp(k.vor(210),.24,.14),k.ramp(k.vor(441),.22,.13),k.ramp(k.noise(147,3),.66,.74,0,.35))); crust=M('crust',lambda k:(k.mix(k.ramp(k.noise(30,5),.3,.7),(150,88,38),(190,122,58)),.75,[(k.noise(120,4),.3,.0008)])); lett=M('lett',lambda k:(k.mix(k.noise(60,4),(96,150,50),(160,196,90)),.45,[(k.noise(90,5),.5,.0012)])); eggm=wet('eggm',(240,206,96),(250,232,160),90.,.5,.8); filmm=solid('filmm',(214,218,216),.14,0,None,.001,.3,60)
noo=M('noo2',lambda k:(k.mix(k.ramp(k.noise(90,5),.3,.7),(224,178,84),(250,222,142)),.24,[(k.noise(160,4),.3,.0008)])); styr=M('styr',lambda k:((238,234,222),.8,[(k.vor(260),.15,.0005)])); tunaf=M('tunaf2',lambda k:(k.mix(k.ramp(k.noise(80,7,k.st(1,.14,1)),.28,.70),(168,112,84),(236,196,166)),.40,[(k.noise(110,7,k.st(1,.12,1)),1.,.0030)])); ravm=M('ravm3',lambda k:(k.mix(k.ramp(k.noise(70,5),.58,.70),k.mix(k.ramp(k.noise(40,5),.3,.7),(222,164,70),(246,206,120)),k.mix(k.noise(120,4),(176,58,20),(206,88,34))),.26,[(k.noise(130,5),.35,.0012)])); pbm=M('pbm2',lambda k:(k.mix(k.ramp(k.vor(150),.20,.13),k.mix(k.ramp(k.noise(60,5),.35,.68),(158,92,36),(204,142,70)),(226,178,110)),.30,[(k.noise(70,5),.7,.0024),(k.ramp(k.vor(150),.22,.10),.6,.0014)])); pbj=M('pbj',lambda k:(k.mix(k.noise(40),(160,98,42),(184,122,58)),.16,[(k.noise(60,3),.15,.0006)])); redl=solid('redl',(178,36,26),.36)
jerk=M('jerk2',lambda k:(k.mix(k.ramp(k.vor(420),.13,.09),k.mix(k.ramp(k.noise(60,7,k.st(.18,1,1)),.30,.68),(44,14,10),(146,60,34)),(16,12,10)),.36,[(k.noise(130,7,k.st(.16,1,1)),1.,.0026),(k.vor(240),.4,.0010)])); prem=M('prem',lambda k:(k.mix(k.ramp(k.noise(40,4),.3,.7),(118,60,22),(162,92,38)),.30,[(k.noise(60,4),.2,.0008)])); saltm=solid('saltm',(248,246,238),.4)
che=M('che2',lambda k:(lambda h:(k.mix(h,k.mix(k.ramp(k.noise(24,5),.3,.7),(230,176,66),(250,214,116)),(176,116,32)),.40,[(k.noise(80,4),.25,.0008),(h,-1.,.0040),(k.noise(260,3),.2,.0004)]))(k.m('MAXIMUM',k.ramp(k.vor(62),.26,.20),k.ramp(k.vor(150),.20,.13)))); waxr=label('cheese',.28,.12); waxp=solid('waxp',(172,32,28),.28,0,None,.001,.1); mozz=M('mozz2',lambda k:(k.mix(k.ramp(k.noise(60,6),.50,.64),k.mix(k.ramp(k.noise(34,5),.35,.65),(250,226,150),(238,176,80)),k.mix(k.noise(90,4),(196,60,24),(226,100,40))),.30,[(k.noise(70,6),1.,.0030),(k.ramp(k.vor(90),.18,.06),.5,.0014)])); pepp=M('pepp',lambda k:(k.mix(k.ramp(k.noise(110,5),.35,.7),(150,30,20),(196,62,40)),.35,[(k.noise(110,4),.4,.0010)]))
# ================================================================ foods
def arcpts(R_,a0,a1,n,x0=0,z0=0): return [(x0+R_*sn(math.radians(a0+(a1-a0)*i/n)),0,z0-R_*cs(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
@D('banana',384)
def _(): P=arcpts(.115,-46,46,16,0,.105); W=[.010,.020,.027,.031,.0335,.035,.0355,.036,.036,.0355,.035,.034,.032,.028,.021,.014,.0095]; sweep(P,W,[w*.94 for w in W],banm,3.0,12,(0,1,0),55); a=P[-1]; b=P[-2]; d=Vector(a)-Vector(b); d.normalize(); sweep([Vector(a)-d*.003,Vector(a)+d*.010,Vector(a)+d*.021],[.0105,.0085,.0100],[.0095,.0080,.0095],banm,3,8,(0,1,0),50); sweep([Vector(a)+d*.0205,Vector(a)+d*.0225],[.0098,.0094],[.0094,.009],bant,3,8,(0,1,0),40); blob(P[0],(.0052,.0052,.0045),bant,2,0,1)
@D('open_banana',384)
def _():
    P=arcpts(.115,-46,46,16,0,.105); W=[.010,.020,.027,.031,.0335,.035,.0355,.036,.036,.0355,.035,.034,.032,.028,.021,.014,.0095]; sweep(P[:9],W[:9],[w*.94 for w in W[:9]],banm,3.0,12,(0,1,0),55); blob(P[0],(.0052,.0052,.0045),bant,2,0,1); F_=[w*.84 for w in W]; sweep(P[7:16],F_[7:16],F_[7:16],banf,2.6,12,(0,1,0),60); c=Vector(P[8]); t=(Vector(P[9])-Vector(P[8])).normalized(); u=Vector((0,1,0)); v=t.cross(u)
    for i in range(4):
        a=.5+i*TAU/4; o=(u*cs(a)+v*sn(a)); s=t.cross(o); Q=[c+o*.0165-t*.002,c+o*.024+t*.010,c+o*.036+t*.010,c+o*.046-t*.004,c+o*.050-t*.024,c+o*.047-t*.042]; Q=curve(Q,3); w=[.026*(1-(j/(len(Q)-1))**2.2)+.004 for j in range(len(Q))]; sweep(Q,w,.0022,banm,3,8,tuple(s),60); sweep([q+(-(t if j>6 else o)).normalized()*.0 + (Vector((0,0,.0014)) if j>4 else o*-.0014) for j,q in enumerate(Q)],[x*.92 for x in w],.0016,bani,3,8,tuple(s),60)
def orb(m,R_=.038,**k): o=grid(lambda u,v:(lambda th:(R_*sn(th)*cs(TAU*u),R_*sn(th)*sn(TAU*u),-R_*.95*cs(th)-(.0022*math.exp(-(sn(th)/.16)**2)*(1 if th<1.57 else -1)*-1)))(pi*min(.9999,max(.0001,v))),28,18,m,cu=True,smooth=80); return o
@D('orange',256)
def _(): push(orb(orm),lambda p,n:n*.0008*fbm(p,30,4,2)); lathe([(0,0),(.0036,0),(.0040,.0010),(.0020,.0016),(0,.0014)],leafm,(0,0,.0343),(0,0,0),7)
@D('open_orange',384)
def _():
    R_=.038; grid(lambda u,v:(lambda th:(R_*sn(th)*cs(TAU*u),R_*sn(th)*sn(TAU*u),-R_*.95*cs(th)))(pi*(.0001+.52*v+.03*v*sn(TAU*u*5))),30,10,orm,cu=True,smooth=80); grid(lambda u,v:(lambda th:(.0355*sn(th)*cs(TAU*u),.0355*sn(th)*sn(TAU*u),-.0355*.95*cs(th)))(pi*(.30+.235*v+.03*v*sn(TAU*u*5))),30,4,orp,cu=True,smooth=80)
    r2=.0335; grid(lambda u,v:(lambda th,k:(r2*k*sn(th)*cs(TAU*u),r2*k*sn(th)*sn(TAU*u),-r2*.95*cs(th)))(pi*min(.9999,max(.0001,v)),1-.10*abs(cs(5*TAU*u))**9),60,14,orf,cu=True,smooth=60)
    for i in range(3): a=i*TAU/3+.3; c=Vector((.036*cs(a),.036*sn(a),.004)); o=Vector((cs(a),sn(a),0)); s=Vector((-sn(a),cs(a),0)); Q=curve([c-Vector((0,0,.012))-o*.002,c+o*.004,c+o*.016+Vector((0,0,.004)),c+o*.026-Vector((0,0,.010))],4); w=[.036*(1-(j/(len(Q)-1))**2)+.004 for j in range(len(Q))]; sweep(Q,w,.0034,orm,3,8,tuple(s),60); sweep([q+Vector((0,0,.0016)) for q in Q],[x*.9 for x in w],.0022,orp,3,8,tuple(s),60)
def donut_(a0,a1):
    full=a1-a0>359; n=36 if full else int(36*(a1-a0)/360); ang=lambda t:math.radians(a0+(a1-a0)*t); R_,r0=.0295,.0178
    if full: grid(lambda u,v:((R_+r0*cs(TAU*v))*cs(TAU*u),(R_+r0*cs(TAU*v))*sn(TAU*u),r0*.86*sn(TAU*v)),36,14,dough,cu=True,cv=True,smooth=80)
    else:
        sweep([(R_*cs(ang(i/n)),R_*sn(ang(i/n)),0) for i in range(n+1)],2*r0*.995,2*r0*.86,dough,2,14,None,80,False)
        for e in (0,1): a=ang(e); c=Vector((R_*cs(a),R_*sn(a),0)); t=Vector((-sn(a),cs(a),0))*(1 if e else -1); o=Vector((cs(a),sn(a),0)); grid(lambda u,v:tuple(c+o*r0*v*cs(TAU*u)+Vector((0,0,1))*r0*.86*v*sn(TAU*u)+t*(.0030*fbm((v*cs(TAU*u),v*sn(TAU*u),e),3.,7,3)-.0035*(1-v*v))),16,5,crumbm,cu=True,smooth=70)
    wav=lambda u:.055*sn(TAU*u*7)+.035*sn(TAU*u*11+1); grid(lambda u,v:(lambda a,b,q:((R_+q*cs(b))*cs(a),(R_+q*cs(b))*sn(a),q*.86*sn(b)+.0004))(ang(u),pi*(-.02-wav(u)+(1.04+2*wav(u))*v),r0+.0019*min(1,min(v,1-v)*9+.05)),n if not full else 48,12,icing,cu=full,smooth=80)
    g=np.random.default_rng(3); [ (lambda a,b:box(.0055,.0014,.0014,((R_+(r0+.0024)*cs(b))*cs(a),(R_+(r0+.0024)*cs(b))*sn(a),(r0+.0020)*.86*sn(b)+.0004),spr[i%4],.0005,(0,0,g.random()*180),1))(math.radians(a0+6+(a1-a0-12)*g.random()),.45+2.2*g.random()) for i in range(34 if full else 22)]
D('donut',384)(lambda:donut_(0,360)); D('donut_x',512)(lambda:donut_(70,300))
def bitten(o,c,R,inner,seed=1): # the surface goes in to where the teeth were, and what shows there is the inside
    me=o.data; c=Vector(c); before=[v.co.copy() for v in me.vertices]; bite(o,c,R,seed); mv={i for i,v in enumerate(me.vertices) if (v.co-before[i]).length>.0007}; me.materials.append(inner); [setattr(f_,'material_index',1) for f_ in me.polygons if sum(i in mv for i in f_.vertices)>=3]; return push(o,lambda p,n:n*(.0010*fbm(p,260,seed,3) if abs((p-c).length-R)<R*.16 else 0))
def muffin_(b=False):
    gear([(0,-.030),(.0215,-.030),(.0225,-.029),(.0300,.0030),(.0296,.0032)],cupm,30,.0016,z=(-.029,.0031),smooth=20); N_=(56,30) if b else (34,18); o=grid(lambda u,v:(lambda a,t:((.0355*sn(t)**.8+.0018*fbm((cs(a),sn(a),t),2.2,3,3))*cs(a),(.0355*sn(t)**.8+.0018*fbm((cs(a),sn(a),t),2.2,3,3))*sn(a),.0020+.0250*cs(t)+.0022*fbm((cs(a)*sn(t),sn(a)*sn(t),t),4.,5,3)+.0011*fbm((cs(a)*sn(t),sn(a)*sn(t),t),16.,7,3)))(TAU*u,2.0*max(.0001,1-v)),N_[0],N_[1],muff,cu=True,smooth=80); g=np.random.default_rng(5); C_=Vector((.034,-.014,.022)); q=.0235; pts=[(.024*math.sqrt(g.random())*cs(a),.024*math.sqrt(g.random())*sn(a),.0232-.005*g.random()) for a in np.arange(9)*.75+.3]
    [blob(p,(.0048,.0048,.0040),berry,i,0,2) for i,p in enumerate(pts) if not b or (Vector(p)-C_).length>q+.002]; [box(.0019,.0019,.0013,(.027*math.sqrt(g.random())*cs(i*2.4),.027*math.sqrt(g.random())*sn(i*2.4),.0268-.0125*((i%30)/30)**1.4),saltm,.0002,(g.random()*90,g.random()*90,0),1) for i in range(30) if not b] if False else None
    if b: bitten(o,C_,q,crumbm); [ (lambda d:(blob(tuple(C_+d*(q+.0012)),(.0046,.0042,.0040),berry,i,0,2),blob(tuple(C_+d*(q+.0022)),(.0068,.0062,.0052),solid('bstain',(116,74,120),.9,0,(150,110,130),.0006,.4,150),i+3,0,2)))(Vector(d_).normalized()) for i,d_ in enumerate(((-.75,.30,-.28),(-.42,.80,-.45),(-.80,-.12,-.75),(-.55,.55,-.95),(-.95,.42,.16)))]
D('muffin',384)(lambda:muffin_()); D('muffin_x',512)(lambda:muffin_(True))
TRI=lambda s:[(-.062*s,-.031*s),(.062*s,-.031*s),(0,.031*s)]
def wedge(o_): # the sandwich cut from corner to corner. x: along the long side, z: up to the corner; y: thick
    L=lambda y,m,h,k=1.,b=.0012: extr(TRI(k),h,m,b,(0,y,0),(90,0,0),2,smooth=40)
    def slice_(y): L(y,brd,.0120,.97); [sweep([(s*.0600,y,-.0300),(0,y,.0300)],.0126,.0030,crust,4,8,(0,1,0),50) for s in (-1,1)]
    slice_(-.0125); slice_(.0125); L(0,wet('mayo',(238,222,160),(250,240,196),70.,.35,.6),.0092,.90,.002); g=np.random.default_rng(9); EW=wet('eggw',(240,236,220),(252,250,240),60.,.25,.2); EY=M('eggy',lambda k:(k.mix(k.noise(120,5),(232,164,30),(250,202,72)),.7,[(k.noise(170,5),.9,.0014)]))
    for i in range(46): # chopped egg along the two cut edges and the long side
        t=g.random(); q=i%5; x,z=(-.056+.112*t,-.0288) if q<3 else ((.056*(1-t),-.029+.056*t) if q==3 else (-.056*(1-t),-.029+.056*t)); y=(g.random()-.5)*.0078; (box(.0066*(.7+.6*g.random()),.0046,.0050,(x,y,z),EW,.0010,(g.random()*60,g.random()*60,g.random()*90),1) if i%3 else blob((x,y,z),(.0032,.0026,.0028),EY,i,0,1))
    for i in range(22): t=g.random(); x=-.055+.110*t; y=(g.random()-.5)*.009; tube([(x,y,-.0288),(x+.002*g.normal(),y,-.0312),(x+.003*g.normal(),y+.001*g.normal(),-.0338)],.0005,lett,4,0); [blob((x+.0016*q+.002*g.normal()*0,y,-.0342),(.0017,.0010,.0012),lett,i,0,1) for q in (-1,1)]
    g=np.random.default_rng(2); [grid(lambda u,v,i=i,q=q:((-.054+i*.012)+.016*u+.002*sn(u*9+i),q*(.0045)+.0022*sn(u*14+i*2)*v,-.0290-.0065*v+.0015*sn(u*11+i)),6,3,lett,two=.0004) for i in range(9) for q in (-1,1)]
@D('sandw',384)
def _(): extr(TRI(1.10),.0520,filmm,.0016,(0,0,0),(90,0,0),2); wl_=label('sandw',.45,.2); box(.1290,.0500,.0008,(0,0,-.0345),wl_,.0002,lab=lambda bm,uv:[setattr(l[uv],'uv',(l.vert.co.x/.129+.5,l.vert.co.y/.050*.5+.72)) for f in bm.faces for l in f.loops]); [ (lambda s:grid(lambda u,v:((u-.5)*.112*(1-v*.86),s*.0264,-.0335+.058*v*.86),6,4,wl_,lab=lambda u,v,p,s=s:(.5+s*-1*(p[0]/.125),.02+(p[2]+.034)/.0634)))(s) for s in (-1,1)]
@D('open_sandw',512)
def _(): wedge(0); extr([(-.068,-.0341),(.068,-.0341),(.045,-.0110),(-.045,-.0110)],.0530,label('sandw',.45,.2),.0008,(0,0,0),(90,0,0),1,lab=lambda bm,uv:[setattr(l[uv],'uv',(l.vert.co.x/.136+.5,(l.vert.co.y+.0341)/.0634)) for f in bm.faces for l in f.loops])
BP=[(x*.054,y*.050) for x,y in ((-.86,-1),(.86,-1),(.96,-.88),(.93,-.2),(.92,.20),(1.02,.42),(1.0,.72),(.80,.92),(.45,1.0),(0,1.03),(-.45,1.0),(-.80,.92),(-1.0,.72),(-1.02,.42),(-.92,.20),(-.93,-.2),(-.96,-.88))]
def slice_(at,rot=(0,0,0),h=.0115,sd=0): extr([(x*.965,y*.965) for x,y in BP],h,brd,.0012,at,rot,2,smooth=50); R_=Euler([math.radians(a) for a in rot]).to_matrix(); sweep([R_@Vector((x*.985,y*.985,0))+Vector(at) for x,y in BP+BP[:1]],h*1.02,.0036,crust,4,8,tuple(R_@Vector((0,0,1))),55,False)
@D('slice',512)
def _(): slice_((0,0,0),(0,0,0))
def bread_(open_):
    m=label('bread',.30,film=True); L0=.150 if open_ else .196; n=len(BP); X=[-1,-.96,-.9,-.5,0,.5,.9]+([.96] if open_ else [.97,1.02,1.08,1.13,1.20,1.30]); K=[.55,.90,1.,1.,1.,1.,1.]+([1.03] if open_ else [.86,.52,.22,.13,.30,.42]); Q=[(BP[i],BP[(i+1)%n]) for i in range(n)]; sm=[p for a,b in Q for p in (a,((a[0]+b[0])/2,(a[1]+b[1])/2))]; N=len(sm); x0=-.022 if open_ else 0
    lab=lambda u,v,p:((p[0]-x0)/L0+.5,(p[2]/.098+.5) if p[1]<-.030 and abs(p[2])<.046 else .012)
    o=grid(lambda u,v:(lambda q,i:(x0+X[i]*L0/2,q[0]*1.03*K[i],q[1]*1.03*K[i]))(sm[round(u*N)%N],round(v*(len(X)-1))),N,len(X)-1,m,cu=True,lab=lab,smooth=70,flip=not open_); push(o,lambda p,nn:nn*.0020*fbm(p,40,6,3)); extr([(q[0]*1.03*.552,q[1]*1.03*.552) for q in sm],.0012,m,0,(x0-L0/2+.0004,0,0),(90,0,90),1,lab=lambda bm,uv:[setattr(l[uv],'uv',(.52+l.vert.co.x/L0,.012)) for f in bm.faces for l in f.loops])
    if open_: [slice_((x0+L0/2-.004+i*.0125,0,.0015*(i%2)),(90,1.5*(i%3-1),90)) for i in range(3)]; [peel((x0+L0/2,.047*cs(a),.044*sn(a)),.026,.030,(math.degrees(a)-90,-30,0),m,i) for i,a in enumerate(np.arange(8)*.7854)]
    else: tube([(L0/2*1.13,.0072*cs(a),.0072*sn(a)) for a in np.linspace(0,TAU*1.1,14)],.0011,redl,6,0)
D('bread',512)(lambda:bread_(False)); D('open_bread',512)(lambda:bread_(True))
def cupn(): lathe([(0,-.0500),(.0285,-.0500),(.0290,-.0520),(.0305,-.0520),(.0312,-.0490),(.0452,.0480),(.0462,.0490),(.0466,.0515),(.0455,.0530),(.0440,.0522),(.0432,.0480)],styr,n=36,smooth=40); lathe([(.0316,-.0480),(.0350,-.0240),(.0384,0),(.0418,.0240),(.0450,.0462)],label('noodles',.55,.15),n=36)
nl=lambda:label('noodle_lid',.35,.3)
@D('noodles',512)
def _(): cupn(); disc(.0462,.0533,nl(),32,3,.0008,2,lab=flat(.0462)); extr([(-.009,0),(.009,0),(.006,.012),(-.006,.012)],.0006,nl(),0,(0,-.0560,.0530),(0,0,180))
@D('open_noodles',512)
def _():
    cupn(); fill(.0425,.0400,broth,3,.0004); g=np.random.default_rng(8)
    for i in range(26): a=g.random()*TAU; q=.007+.028*g.random(); l=1.6+2.4*g.random(); b=g.random()*TAU; P=[(q*cs(a+t)+.0024*sn(t*11+i),q*sn(a+t)+.0024*cs(t*11+i),.0408+.0058*(i/26)+.0011*sn(t*7+b)) for t in np.linspace(0,l,15)]; sweep(P,.0030,.0021,noo,3,6,(0,0,1),70)
    [box(.0062,.0062,.0042,(.027*cs(a),.027*sn(a),.0475),carrot,.0010,(12,20,i*50),1) for i,a in enumerate((.4,2.6,5.2))]; [lathe([(.0022,0),(.0036,0),(.0036,.0022),(.0022,.0022),(.0022,0)],lett,(q*cs(a),q*sn(a),.0472),(18*sn(a*3),16*cs(a*2),0),10) for a,q in ((1.1,.018),(1.9,.029),(3.3,.024),(3.9,.010),(4.6,.030),(5.9,.020),(.1,.031))]; [blob((q*cs(a),q*sn(a),.0476),(.0027,.0024,.0023),wet('cornk',(236,176,40),(250,204,84),200.,.25),i,0,1) for i,(a,q) in enumerate(((.8,.026),(1.5,.012),(2.9,.030),(3.6,.018),(4.9,.014),(5.5,.029),(2.2,.020)))]; [blob((q*cs(a),q*sn(a),.0470),(.0050,.0036,.0020),eggm,i+9,0,2,(0,0,a*60)) for i,(a,q) in enumerate(((.55,.012),(3.0,.014),(4.2,.022)))]
    grid(lambda u,v:(lambda x,y:(x,.0440+.030*(1-cs(1.9*y))*.62+.010*y,.0525+.0460*sn(1.9*y)*.9))((u-.5)*.088*math.sqrt(max(.02,1-(2*v-1)**2)),v),12,10,nl(),two=.0004,lab=lambda u,v,p:((u-.5)*math.sqrt(max(.02,1-(2*v-1)**2))+.5,1-v))
@D('can_tuna',384)
def _(): d=tinbody(.0430,.036,n=36); paperl('can_tuna',.0430,-.0125,.0125,d,.5,36); tab(.0148,1.05)
def flakes(at,g,i,s_=1.): # a lump of fish comes apart in layers
    a=g.random()*TAU; tl=(g.normal()*12,g.normal()*12,math.degrees(a)); n=int(3+3*g.random()); [ (lambda l,o,h,sl:push(sweep(curve([(-.0100*l,.0016+o,h*.4),(-.0040*l,-.0004+o,h),(.0036*l,-.0004+o,h*.9),(.0096*l,.0014+o,h*.3)],2),[.0024,.0060,.0080,.0084,.0076,.0056,.0022],[.0016]+[.0032]*5+[.0014],tunaf,2.6,8,(0,sl,1),75,True,(at[0]-sn(a)*.0032,at[1]+cs(a)*.0032,at[2]),tl),lambda p,q:q*.0009*fbm(p*1.,150,i*7+int(o*9e4),3)))(.72+.5*g.random(),k*.00175+g.normal()*.0002,.0012*g.random(),g.normal()*.18) for k in range(n)]
@D('open_tuna',512)
def _(): cancut(.0430,.036); paperl('can_tuna',.0430,-.0125,.0125,lambda p,q:q*0); fill(.0408,.0068,wet('oilm',(196,150,62),(222,182,96),40.,.05,.08),4,.0003); heap(24,.0330,.0080,flakes,4,.0034)
D('can_ravioli',384)(lambda:can('ravioli'))
def ravi(at,rot,sd): # a pillow with a crimped edge
    def f(u,v):
        x,y=2*u-1,2*v-1; m_=max(abs(x),abs(y)); w=1+.030*sn((x if abs(y)>abs(x) else y)*22)*(m_>.93); return (.0112*x*w,.0112*y*w,.0062*max(0,1-(abs(x)/.80)**3.2)*max(0,1-(abs(y)/.80)**3.2)+(.0006*(round((x if abs(y)>abs(x) else y)*11)%2) if m_>.86 else 0)+.0006*fbm((x,y,sd),4,sd,2))
    o=grid(f,14,14,ravm,smooth=60,two=-.0016,at=at,rot=rot); return o
@D('open_ravioli',512)
def _(): cancut(.0373,.108); paperl('can_ravioli',.0373,-.0472,.0472,lambda p,q:q*0); push(fill(.0350,.0385,sauce,6,.0016),lambda p,q:Vector((0,0,.0009*fbm(p,170,3,3)))); heap(10,.0240,.0402,lambda p,g,i:ravi(p,(g.normal()*13,g.normal()*13,g.random()*90),i),7,.0042); g=np.random.default_rng(12); [grid(lambda u,v:((u-.5)*.0032,(v-.5)*.0016,.0003*sn(u*9)),2,1,pea,two=.0002,at=(.026*math.sqrt(g.random())*cs(i*2.4),.026*math.sqrt(g.random())*sn(i*2.4),.0468),rot=(g.normal()*20,g.normal()*20,g.random()*360)) for i in range(16)]
def jar_(): lathe([(0,-.0520),(.0300,-.0520),(.0345,-.0500),(.0358,-.0450),(.0358,.0250),(.0345,.0320),(.0318,.0365),(.0316,.0460),(.0296,.0460)],pbj,n=36,smooth=50); lathe([(.0362,-.0400),(.0362,-.010),(.0362,.0210)],label('pbutter',.5,.2),n=36)
def jlid(z): gear([(0,z+.0140),(.0310,z+.0140),(.0338,z+.0128),(.0342,z+.0110),(.0342,z),(.0330,z),(.0326,z+.0118),(0,z+.0120)][::-1],redl,40,.0008,z=(z+.0005,z+.0111)); lathe([(.0230,z+.01405),(.0236,z+.0148),(.0243,z+.01405)],redl,n=32)
D('pbutter',384)(lambda:(jar_(),jlid(.0345))); D('jar_lid',256)(lambda:jlid(-.007))
@D('open_pbutter',512)
def _():
    jar_(); hh=lambda x,y:(lambda q,a:.0400+.0020*sn(a+q*260)*min(1,q/.010)*min(1,(.030-q)/.006)+.0046*math.exp(-(q/.0060)**2)-.0075*math.exp(-(((x*.5+y*.87)-.012)/.0052)**2)*(1 if x*.87-y*.5>-.020 else 0))(math.hypot(x,y),math.atan2(y,x)); grid(lambda u,v:(lambda x,y:(x,y,hh(x,y)))(.0300*v*cs(TAU*u),.0300*v*sn(TAU*u)),44,16,pbm,cu=True,smooth=80); g=np.random.default_rng(4); pn=solid('pnut',(222,176,110),.5,0,(186,132,70),.0008,.4,160)
    [ (lambda x,y:blob((x,y,hh(x,y)+.0004),(.0026,.0019,.0015),pn,i,0,1,(g.normal()*20,g.normal()*20,g.random()*360)))(.026*math.sqrt(g.random())*cs(i*2.4),.026*math.sqrt(g.random())*sn(i*2.4)) for i in range(26)]
def strip(at,rot,sd,s=1.): o=box(.088*s,.024*s,.0042,(0,0,0),jerk,.0012,seg=1); cuts(o,4); push(o,lambda p,n:Vector((.003*fbm((p.x,p.y,1),60,sd,2),.004*fbm((p.x,0,2),45,sd+2,2),.006*sn(p.x*44+sd)*s+.0022*fbm(p,90,sd,3)))); o.matrix_world=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4(); return o
D('jerkys',256)(lambda:strip((0,0,0),(0,0,0),3)); D('jerky',384)(lambda:packet(.156,.126,.034,label('jerky',.40,film=True),'z',2.4,.22,5,26,16,.0030,.012))
def pretzel_(at=(0,0,0),rot=(0,0,0),s=1.,sd=0):
    P=[Vector(p)*s for p in ((-.0085,-.0200,.0022),(-.0030,-.0060,.0030),(.0110,.0080,.0),(.0215,.0090,0),(.0245,-.0030,0),(.0170,-.0165,0),(0,-.0215,-.0010),(-.0170,-.0165,0),(-.0245,-.0030,0),(-.0215,.0090,0),(-.0110,.0080,0),(.0030,-.0060,-.0026),(.0085,-.0200,.0018))]; P=[Vector((p.x,-p.y,p.z)) for p in P]; R_=Euler([math.radians(a) for a in rot]).to_matrix(); C=[R_@q+Vector(at) for q in curve(P,4)]; sweep(C,.0072*s,.0066*s,prem,2,8,None,80); g=np.random.default_rng(sd); [box(.0014,.0014,.0012,tuple(C[int(g.integers(3,len(C)-3))]+R_@Vector((g.normal()*.0012,g.normal()*.0012,.0036*s))),saltm,.0002,(g.random()*60,g.random()*60,0),1) for _ in range(12)]
D('pretzel',256)(lambda:pretzel_()); D('pretzels',384)(lambda:packet(.156,.136,.070,label('pretzels',.30,film=True),'z',2.1,.28,11,26,16,.0034,.012))
def cer_uv(bm,uv): [setattr(l[uv],'uv',((((l.vert.co.x*(1 if f.normal.y<0 else -1))/.155+.5)*.664) if abs(f.normal.y)>.5 else (.67+((l.vert.co.y/.055+.5)*.33) if abs(f.normal.x)>.5 else .02),(l.vert.co.z/.215+.5) if abs(f.normal.z)<.5 else .97)) for f in bm.faces for l in f.loops]
@D('cereal',512)
def _(): m=label('cereal',.55,.15); box(.155,.055,.215,(0,0,0),m,.0016,lab=cer_uv); box(.153,.030,.0009,(0,-.010,.1078),m,.0003,lab=lambda bm,uv:[setattr(l[uv],'uv',(.8,.98)) for f in bm.faces for l in f.loops])
@D('open_cereal',512)
def _():
    m=label('cereal',.55,.15); o=box(.155,.055,.215,(0,0,0),m,.0010,lab=cer_uv); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.normal.z>.9 and f.calc_area()>.004],context='FACES'); bm.to_mesh(o.data); bm.free(); box(.152,.052,.0010,(0,0,.082),cardm,.0002); [box(.1535,.0009,.030,(0,s*(.0275+.0145*sn(math.radians(a))),.1075+.0145*cs(math.radians(a))),cardm if s>0 else m,.0002,(s*-a,0,0)) for s,a in ((-1,46),(1,62))]; [box(.0009,.050,.022,(s*(.0775+.008),0,.1155),cardm,.0002,(0,s*46,0)) for s in (-1,1)]; push(grid(lambda u,v:(.0720*sg(cs(TAU*u),.4),.0235*sg(sn(TAU*u),.4),.082+.040*v+.005*sn(u*40)*(v>.9)),36,4,wax,cu=True,smooth=60),lambda p,n:n*.0020*fbm(p,60,3,3)); g=np.random.default_rng(6); L_=[solid('loop%d'%i,c,.8,0,None,.001,.6,200) for i,c in enumerate(((222,92,60),(238,180,70),(112,168,104),(226,150,130)))]
    for i in range(46): a=(g.random()*180,g.random()*180,0); q=PARTS; grid(lambda u,v:((.0052+.0024*cs(TAU*v))*cs(TAU*u),(.0052+.0024*cs(TAU*v))*sn(TAU*u),.0024*sn(TAU*v)),10,6,L_[i%4],cu=True,cv=True,at=((g.random()-.5)*.130,(g.random()-.5)*.036,.088+.014*g.random()),rot=a,smooth=80)
def cheese_(b=False):
    A=.62; R_=.092; g=lambda i,a:.030+.0045*abs(sn(i*1.35)); Q=[(g(i,a)*cs(a),g(i,a)*sn(a)) for i,a in enumerate(np.linspace(-A/2,A/2,12))][::-1] if b else [(0,0)]; Q=Q+[(R_*cs(a),R_*sn(a)) for a in np.linspace(-A/2,A/2,14)]; Q=[(x-.052,y) for x,y in Q]; extr(Q,.0440,che,.0010,(0,0,0),(0,0,0),1,smooth=40); sweep([((R_+.0004)*cs(a)-.052,(R_+.0004)*sn(a),0) for a in np.linspace(-A/2,A/2,14)],.0452,.0044,waxp,8,8,(0,0,1),50); [extr([(x+(.0012 if i else .012)*(not b),y*.99) for i,(x,y) in enumerate(Q)],.0016,waxr if s>0 else waxp,.0003,(0,0,s*.0226),(0,0,0),1,lab=lambda bm,uv:[setattr(l[uv],'uv',((l.vert.co.x+.052)/.10*.9+.05,l.vert.co.y/.10+.5)) for f in bm.faces for l in f.loops]) for s in (-1,1)]
D('cheese',384)(lambda:cheese_()); D('cheese_x',384)(lambda:cheese_(True))
def pizza_(b=False):
    A=.60; R_=.165; x0=.085; r_=.062 if b else .003; pts=lambda R1:[(R1*cs(a)-x0,R1*sn(a)) for a in np.linspace(-A/2,A/2,12)]; inner=[((r_+(.006*abs(sn(i*1.3)) if b else 0))*cs(a)-x0,(r_+(.006*abs(sn(i*1.3)) if b else 0))*sn(a)) for i,a in enumerate(np.linspace(A/2,-A/2,8 if b else 2))]
    extr(pts(R_)+inner,.0062,dough,.0010,(0,0,0),(0,0,0),1); f=lambda u,v,z,k:(lambda a,q:(q*cs(a)-x0,q*sn(a),z+k*fbm((q*cs(a),q*sn(a),1),55,4,3)))((u-.5)*A*.97,(r_+.003)+(R_-.010-r_)*v); grid(lambda u,v:f(u,v,.0044,.0026),16,20,mozz,smooth=70); sweep([(R_*cs(a)-x0,R_*sn(a),.0035) for a in np.linspace(-A/2-.01,A/2+.01,16)],[.0190+.003*sn(i*1.9) for i in range(16)],[.0165+.002*sn(i*2.7) for i in range(16)],crust,2,10,(0,0,1),70)
    for i,(q,a) in enumerate(((.138,.12),(.122,-.16),(.098,.03),(.142,-.05) if 0 else (.080,-.09),(.068,.06))):
        if b and q<.085: continue
        lathe([(0,0),(.0135,0),(.0142,.0010),(.0140,.0022),(.0120,.0024),(0,.0014)],pepp,(q*cs(a)-x0,q*sn(a),.0052),(3,-4,0),20)
D('pizza',512)(lambda:pizza_()); D('pizza_x',512)(lambda:pizza_(True))
# ================================================================ only here
lea2=M('lea2',lambda k:(worn(k,k.mix(k.noise(30),(92,40,34),(122,58,46)),(170,120,90),.5,.0018,.80)[0],.6,[(k.vor(260,'edge'),.4,.0005)])); cream=solid('cream',(222,208,172),.45,0,(150,120,80),.0012,.1); grilm=M('grilm',lambda k:(k.mix(k.ramp(k.vor(240,rnd=0.),.16,.22),(28,24,20),(190,168,120)),.4,[(k.vor(240,rnd=0.),.5,.0008)]),1); yalu=solid('yalu',(232,182,36),.36,1,(150,140,120),.0014,.1); vial=solid('vial',(178,214,60),.06); bubm=solid('bubm',(232,246,190),.05); lineb=solid('lineb',(20,20,18),.4)
@D('radio',512)
def _():
    box(.170,.046,.104,(0,0,0),lea2,.006); box(.160,.004,.092,(0,-.0232,0),cream,.002); box(.066,.0022,.078,(-.042,-.0254,0),grilm,.001); plane(.078,.039,(.036,-.0256,.0215),M('radl',lambda k:(k.img('radio'),.28,[(k.noise(200),.05,.0002)]))); box(.082,.0018,.043,(.036,-.0246,.0215),brassm,.001)
    [gear([(0,0),(.0125,0),(.0125,.002),(.0108,.0034),(.0104,.0110),(.0090,.0122),(0,.0122)],blackp,18,.0007,(x,-.0252,-.022),(90,0,0),z=(.0034,.0110)) for x in (.018,.054)]; [box(.0010,.0012,.0070,(x,-.0378,-.0185),cream,0) for x in (.018,.054)]
    sweep(curve([(-.076,0,.050),(-.074,0,.064),(-.050,0,.074),(0,0,.077),(.050,0,.074),(.074,0,.064),(.076,0,.050)],4),.018,.0042,lea2,4,8,(0,1,0),60); [cyl(.0045,.022,(s*.076,0,.0500),brassm,(90,0,0),12) for s in (-1,1)]; tube([(.066,.012,.048),(.092,.012,.150)],.0016,chromem,8,0); blob((.0925,.012,.152),(.0030,.0030,.0036),chromem,1,0,2); cyl(.0042,.012,(.066,.012,.052),chromem,n=12)
@D('spirit',384)
def _(): # 30 cm of yellow aluminium, a long glass in the middle of its upper edge
    for z in (-.0185,.0185): box(.260,.024,.007,(0,0,z),yalu,.0012)
    box(.260,.0050,.036,(0,0,0),yalu,.0006); [box(.006,.0245,.0445,(s*.1300,0,0),blackp,.0014) for s in (-1,1)]; plane(.100,.0188,(-.066,-.0029,0),M('spl',lambda k:(k.img('spirit'),.35,[]))); plane(.100,.0188,(.066,.0029,0),MATS['spl'],(0,0,180)); box(.070,.0200,.0170,(0,0,.0150),blackp,.002); sweep([(-.028,0,.0215),(.028,0,.0215)],.0120,.0120,vial,2,14,(0,1,0),80); [lathe([(.0061,-.0005),(.0064,0),(.0061,.0005)],lineb,(s*.0085,0,.0215),(0,90,0),16) for s in (-1,1)]
    [cyl(.0150,.0100,(s*.100,0,0),blackp,(90,0,0),24) for s in (-1,1)]; [cyl(.0112,.0106,(s*.100,0,0),vial,(90,0,0),20) for s in (-1,1)]
D('spirit_d',64)(lambda:blob((0,0,0),(.0072,.0040,.0022),bubm,1,0,2))
exg=M('exg',lambda k:(k.img('exitl'),.3,[]),0,0,1)
@D('exitl',384)
def _(): box(.250,.040,.128,(0,0,0),solid('exb',(196,192,180),.42,1,(110,104,92),.0014,.1),.004); [plane(.234,.117,(0,s*-.0205,0),exg,(0,0,0 if s>0 else 180)) for s in (-1,1)]; [box(.0080,.0445,.132,(s*.1255,0,0),steelm,.002) for s in (-1,1)]; tube([(-.060,0,.064),(-.060,0,.092),(.060,0,.092),(.060,0,.064)],.0050,steelm,10,.016); tube([(.112,.018,-.060),(.120,.022,-.080),(.112,.030,-.092)],.0024,blackp,6,.008); [cyl(.0014,.010,(.1115+i*.004,.0315,-.097),copm,n=6) for i in (0,1)]
duckm=M('duckm',lambda k:(k.mix(k.ramp(k.noise(20),.3,.7),(238,186,28),(250,206,50)),.24,[(k.noise(50,3),.08,.0006)])); beakm=solid('beakm',(224,104,30),.28); eyem=solid('eyem',(18,18,18),.12); eyew=solid('eyew',(246,244,236),.2)
@D('duck',384)
def _():
    o=blob((0,0,0),(.046,.036,.031),duckm,1,0,4); push(o,lambda p,n:Vector((-.006*max(0,(-p.x-.016)/.03),0,.030*max(0,(-p.x-.018)/.030)**1.6)) if p.x<-.018 else (Vector((0,0,-.4*(p.z+.022))) if p.z<-.022 else Vector((0,0,0)))); blob((.021,0,.040),(.0270,.0260,.0255),duckm,2,0,4); grid(lambda u,v:(lambda a:(.040+.021*v,.0135*cs(a)*(1-.35*v)*1.1,.0350+(.0050+.0010*v)*sn(a)*(1-.5*v)+.006*v*v))(TAU*u),18,5,beakm,cu=True,caps=True,smooth=70)
    for s in (-1,1): blob((.0385,s*.0135,.0475),(.0058,.0050,.0070),eyew,3,0,3); blob((.0425,s*.0152,.0480),(.0028,.0028,.0036),eyem,4,0,2); q=blob((-.006,s*.0345,.0060),(.0240,.0070,.0150),duckm,5+s,0,3,(0,-14,s*6)); push(q,lambda p,n:Vector((0,0,.010*max(0,-p.x/.024))))
lensm=solid('lensm',(26,66,96),.06); rubt=solid('rubt',(22,118,130),.45,0,None,.001,.06); strapm=solid('strapm',(28,34,40),.7,0,None,.001,.3,260)
@D('goggles',384)
def _():
    for s in (-1,1): c=(s*.034,0,0); P=[(c[0]+.0255*sg(cs(a),.82),0.0,.0190*sg(sn(a),.82)) for a in np.linspace(0,TAU,33)]; sweep(P,.0170,.0070,rubt,4,8,(0,1,0),60,False); sweep([(x,.0110,z*1.06) for x,y,z in P],.0090,.0090,strapm,2,8,(0,1,0),70,False); grid(lambda u,v:(c[0]+.0240*v*sg(cs(TAU*u),.82),-.0050-.0030*(1-v*v),.0178*v*sg(sn(TAU*u),.82)),24,5,lensm,cu=True,smooth=80)
    sweep([(-.010,.002,.004),(0,-.003,.006),(.010,.002,.004)],.0070,.0050,rubt,4,8,(0,0,1),60); P=curve([(.058,.004,0),(.070,.020,.002),(.074,.050,.004),(.060,.084,.004),(.020,.100,.002),(-.020,.100,-.002),(-.060,.084,-.004),(-.074,.050,-.002),(-.070,.020,0),(-.058,.004,0)],4); sweep(P,.0130,.0022,strapm,6,8,(0,0,1),60); box(.018,.004,.017,(.0735,.052,.004),rubt,.0014,(0,0,96))
shm=M('shm',lambda k:(k.mix(k.ramp(k.wave(60,'X',5.,None,3,1.2),.35,.75),(232,206,170),(176,112,78)),.42,[(k.wave(90,'X',3.),.35,.0014),(k.noise(60,5),.3,.0014)])); shp=M('shp',lambda k:(k.mix(k.noise(30),(232,150,134),(246,190,170)),.14,[(k.noise(40,3),.1,.0006)]))
@D('shell',512)
def _(): # a conch: a tube that winds round x and grows
    T_=5.6; f=lambda t:(lambda R_,a:Vector((.062-.140*(t/T_)**1.0*1.0+.0,R_*cs(a),R_*sn(a))))(.0024*math.exp(.46*t),t*TAU*.86); 
    n=110; ts=[T_*i/n for i in range(n+1)]; P=[f(t) for t in ts]; W=[.0062*math.exp(.375*t)*(1+.10*max(0,sn(t*TAU*.86*7))) for t in ts]; sweep(P,W,[w*.92 for w in W],shm,2.2,14,None,70)
    [lathe([(0,.0),(w*.16,0),(w*.09,w*.16),(0,w*.26)],shm,tuple(p+Vector((0,p.y,p.z)).normalized()*w*.42),(math.degrees(math.atan2(-p.y,p.z)) if 0 else math.degrees(math.atan2(p.z,p.y))-90,0,0),8) for p,w,t in list(zip(P,W,ts))[60::5]]
    e=P[-1]; t=(P[-1]-P[-2]).normalized(); s=Vector((1,0,0)); s=(s-t*s.dot(t)).normalized(); u=t.cross(s); w=W[-1]/2; grid(lambda a,v:tuple(e+t*(-.002+.020*v)+(s*cs(TAU*a)*(1+.5*v*v)*1.12**v+u*sn(TAU*a)*(1+.38*v))*w*(.98+.02*v)),28,8,shp,cu=True,two=-.0012,smooth=80); disc(w*.96,0,shp,20,3,.0,1,tuple(e-t*.004),tuple(math.degrees(x) for x in t.to_track_quat('Z','Y').to_euler()))
glob=M('glob',lambda k:((226,236,240),.04,[]),0,1); snw=M('snw',lambda k:(k.mix(k.noise(60),(226,232,240),(250,252,255)),.9,[(k.noise(120,5),.5,.0016)])); woodg=solid('woodg',(96,48,26),.30,0,(150,96,54),.0016,.15,80); firm=M('firm',lambda k:(k.mix(k.noise(90),(24,66,40),(52,104,60)),.9,[(k.noise(160,5),1.,.0022)])); gldm=solid('gldm',(214,166,72),.26,1,(150,110,50),.001,.06)
@D('globe',512)
def _():
    lathe([(0,-.0560),(.0400,-.0560),(.0440,-.0540),(.0450,-.0500),(.0420,-.0460),(.0410,-.0380),(.0370,-.0330),(.0330,-.0300),(0,-.0300)],woodg,n=40); lathe([(.0338,-.0310),(.0350,-.0300),(.0344,-.0284),(.0326,-.0280)],gldm,n=40); plane(.030,.010,(0,-.0432,-.0460),gldm,(-8,0,0)); o=disc(.0290,-.0262,snw,30,7,.0034,5)
    box(.0200,.0150,.0220,(.002,.002,-.0140),solid('hw',(168,56,44),.7),.0005); [extr([(-.0140,0),(.0140,0),(0,.0110)],.0190,m,.0005,(.002,.002,-.0030),(90,0,90) if 0 else (90,0,0)) for m in (snw,)]; [box(.0036,.0006,.0044,(.002+x,-.0058,-.0110),solid('hwin',(250,206,110),.4),0) for x in (-.0055,.0055)]; box(.0042,.0006,.0082,(.002,-.0058,-.0212),darkm,0); box(.0040,.0040,.0100,(.0075,.0040,.0070),solid('hc',(110,60,48),.8),.0003)
    for x,y,s in ((-.0165,-.004,1.),(.0195,.006,.8),(-.010,.016,1.15)): [lathe([(0,0),(.0078*s*(1-.22*i),0),(.0014,.0100*s),(0,.0104*s)],firm,(x,y,-.0230+i*.0058*s),(0,0,0),12) for i in range(3)]; lathe([(0,0),(.0030*s,-.0040*s),(0,.0016)],snw,(x,y,-.0230+.0116*s+.0100*s),(0,0,0),8)
D('globe_b',256)(lambda:lathe([(.0360*sn(t),.0040-.0360*cs(t)) for t in np.linspace(.42,pi,26)],glob,n=40,smooth=80))
amb=solid('amb',(150,74,34),.07,0,None,.001,.04); tas=M('tas',lambda k:(k.mix(k.noise(200,3,k.st(1,1,.08)),(110,22,40),(166,44,64)),.9,[(k.noise(260,3,k.st(1,1,.06)),.9,.0012)]))
@D('perfume',384)
def _(): lathe([(0,-.0400),(.0300,-.0400),(.0340,-.0360),(.0400,-.0100),(.0360,.0080),(.0160,.0190),(.0110,.0220),(0,.0220)],amb,(0,0,0),(0,0,22.5),8,smooth=10); plane(.034,.0255,(0,-.0362,-.0165),M('perl',lambda k:(k.img('perfume'),.5,[])),(-8,0,0)); lathe([(.0112,.0200),(.0130,.0215),(.0130,.0300),(.0092,.0330),(.0086,.0410),(.0104,.0430),(.0104,.0500),(.0060,.0540),(0,.0550)],gldm,n=24); cyl(.0022,.0140,(-.0140,0,.0465),gldm,(0,90,0),10); cyl(.0036,.0030,(-.0215,0,.0465),gldm,(0,90,0),12); tube(curve([(.010,0,.0465),(.024,0,.0480),(.036,0,.0380),(.046,0,.0220)],5),.0034,tas,8,0); blob((.0520,0,.0060),(.0150,.0150,.0190),tas,2,0,4,(0,20,0)); lathe([(0,0),(.0046,0),(.0040,.0060),(0,.0070)],gldm,(.0465,0,.0215),(0,200,0),12); [tube([(.0560+.003*cs(a),.003*sn(a),-.010),(.0580+.006*cs(a),.006*sn(a),-.034)],.0011,tas,5,0) for a in np.arange(9)*.7]
velv=cloth_('velv',(92,20,34),(126,34,50),None,760.); fur=M('fur',lambda k:(k.mix(k.noise(90,6),(226,214,190),(248,240,222)),1.,[(k.noise(170,7,None,.7,.6),1.,.0040)])); solem=solid('solem',(60,48,38),.85,0,None,.001,.4,200)
@D('slippers',512)
def _():
    for s in (-1,1):
        c=(0,s*.046,0); F_=[(-.118,.0),(-.112,.022),(-.088,.031),(-.050,.031),(0,.030),(.040,.037),(.080,.042),(.106,.035),(.122,.016),(.125,0)]; F2=F_+[(x,-y) for x,y in F_[::-1]][1:-1]; F2=[(x,y+.004*s*(x/.12)) for x,y in F2]; extr(F2,.0090,solem,.002,(0,c[1],-.0210),(0,0,0),1); extr([(x*.97,y*.95) for x,y in F2],.0070,velv,.002,(0,c[1],-.0132),(0,0,0),1); extr([(x*.90,y*.82) for x,y in F2],.0050,fur,.002,(0,c[1],-.0088),(0,0,0),1)
        prof=lambda x:np.interp(x,[p[0] for p in F_],[p[1] for p in F_]); o=grid(lambda u,v:(lambda x:(x,c[1]+.004*s*(x/.12)+prof(x)*1.02*cs(pi*u),-.0140+(.046-.020*((x-.02)/.10)**2)*sn(pi*u)**.8*min(1,(prof(x)/.040))))(.012+.1125*v),16,14,velv,two=.0014,smooth=80); sweep([Vector((.012,c[1]+.004*s*.1+prof(.012)*1.02*cs(pi*u),-.0140+.046*sn(pi*u)**.8*.80)) for u in np.linspace(0,1,17)],.0110,.0090,fur,2,8,(1,0,0),80); disc(.0125,0,M('slc',lambda k:(k.img('slip'),.6,[(k.sep(k.img('slip'))[0],.4,.0006)])),20,2,0,1,(.064,c[1]+.002*s,.0262),(0,14,0),flat(.0125))
plg=M('plg',lambda k:(k.mix(k.noise(60,5),(176,168,196),(212,204,226)),1.,[(k.noise(230,6,None,.7,.8),1.,.0034)])); plw=M('plw',lambda k:(k.mix(k.ramp(k.wave(22,'X',3.),.4,.6),(232,214,170),(206,170,150)),1.,[(k.noise(230,6,None,.7,.8),.9,.0028)])); pld=M('pld',lambda k:(k.mix(k.noise(80),(96,80,120),(126,108,150)),1.,[(k.noise(230,6),1.,.0030)])); btn=solid('btn',(28,24,30),.14)
@D('plush',512)
def _(): # Lumen, the moth from the prize shelf
    push(blob((0,0,-.022),(.043,.036,.046),plg,3,0,4),lambda p,n:n*.0010*fbm(p,60,2,2)); push(blob((0,-.004,.044),(.040,.037,.035),plg,4,0,4),lambda p,n:n*.0010*fbm(p,60,3,2)); [blob((s*.0170,-.0350,.0480),(.0105,.0052,.0118),btn,5,0,3) for s in (-1,1)]; [blob((s*.0170+.0032,-.0400,.0520),(.0022,.0012,.0026),eyew,5,0,2) for s in (-1,1)]; sweep(curve([(-.0070,-.0408,.0310),(0,-.0424,.0285),(.0070,-.0408,.0310)],4),.0016,.0016,btn,2,6,None,60); [disc(.0052,0,solid('chk',(232,150,150),.9),12,2,0,1,(s*.0285,-.0315,.0340),(90,0,s*44)) for s in (-1,1)]
    for i in range(16): a=i/16*TAU; blob((.034*cs(a),.029*sn(a)-.002,.0130+.002*sn(i*3)),(.0120,.0110,.0085),plw,i,0,2)
    for s in (-1,1):
        for z,l,w,t in ((.004,.074,.062,28),(-.038,.052,.044,-24)): extr([(l*(.5-.5*cs(q))*1.0*(1 if q<=pi else 1),w*.5*sn(q)*(.45+.55*(.5-.5*cs(q)))) for q in np.linspace(0,TAU,26,endpoint=False)],.0100,plw,.0045,(s*.030,.020,z),(90,-t if s>0 else 180+t,0),3,smooth=80); disc(w*.17,0,pld,14,2,.0006,1,(s*(.030+l*.70*cs(math.radians(t))),.0145,z+l*.70*sn(math.radians(t))),(90,0,0))
        tube(curve([(s*.0120,-.002,.076),(s*.0200,-.004,.094),(s*.0330,-.006,.104)],5),.0022,pld,6,0); blob((s*.0340,-.006,.1045),(.0062,.0055,.0062),plw,3,0,2); blob((s*.0220,-.0160,-.0640),(.0150,.0200,.0110),pld,6,0,3); blob((s*.0420,-.0180,-.0120),(.0100,.0100,.0170),plg,7,0,3,(30,s*24,0))
yob=solid('yob',(204,34,40),.16,0,None,.001,.03); strg=solid('strg',(236,228,206),.9)
@D('yoyo',384)
def _(): # its axle is x
    for s in (-1,1): lathe([(0,.0022),(.0100,.0022),(.0200,.0030),(.0275,.0058),(.0290,.0095),(.0280,.0135),(.0230,.0158),(.0215,.0150),(0,.0150)],yob,(0,0,0),(0,s*90,0),36); disc(.0214,.0153,label('yoyo',.25,.02),28,2,0,1,(0,0,0),(0,s*90,0),flat(.0214))
    cyl(.0042,.006,(0,0,0),chromem,(0,90,0),14); [tube([(x,.0110*cs(a)*q,.0110*sn(a)*q) for a in np.linspace(0,TAU,17)],.0011,strg,5,0) for x,q in ((-.0010,1.),(.0010,1.12),(0,1.24))]
teal=solid('teal',(24,152,152),.30,0,(214,214,200),.0014,.06); orng=solid('orng',(240,112,28),.30); yel=solid('yel',(248,202,54),.30); foam=M('foam',lambda k:(k.mix(k.noise(120),(236,120,40),(248,146,64)),.95,[(k.vor(420),.3,.0005)])); cupv=solid('cupv',(92,60,150),.35)
def dart_(at=(0,0,0),rot=(0,0,0)): R_=Euler([math.radians(a) for a in rot]).to_matrix(); f=lambda x:tuple(R_@Vector((x,0,0))+Vector(at)); q=(rot[0],rot[1]+90,rot[2]); lathe([(.0022,-.036),(.0062,-.036),(.0066,-.035),(.0066,.022),(.0060,.0235),(0,.0235)],foam,at,q,16); lathe([(0,.0225),(.0045,.0230),(.0040,.0300),(.0095,.0375),(.0100,.0385),(.0040,.0350),(0,.0345)],cupv,at,q,18)
D('dart',256)(lambda:dart_())
@D('blaster',512)
def _(): # a toy, and it looks like one. The muzzle is at +x
    box(.150,.036,.050,(.010,0,.022),teal,.008); [plane(.112,.036,(.006,s*-.01815,.022),label('foamo',.32,.02),(0,0,0 if s>0 else 180)) for s in (-1,1)]; box(.120,.026,.012,(.010,0,.052),yel,.004); [box(.010,.028,.006,(-.030+i*.013,0,.058),teal,.002) for i in range(6)]; lathe([(0,0),(.0210,0),(.0225,.004),(.0225,.030),(.0250,.034),(.0250,.046),(.0225,.050),(.0100,.050),(.0092,.040),(0,.040)],orng,(.080,0,.022),(0,90,0),28); [dart_((.098,.0145*cs(a),.022+.0145*sn(a))) if 0 else None for a in ()]
    sweep(curve([(-.030,0,.004),(-.036,0,-.030),(-.046,0,-.066),(-.050,0,-.082)],4),[.040]*4+[.038]*5+[.040]*4,.028,teal,4,12,(1,0,0),60); [box(.0060,.0300,.0045,(-.026-i*.0052,0,-.022-i*.012),yel,.0012,(0,16,0)) for i in range(4)]; tube([(-.006,0,-.002),(.014,0,-.006),(.022,0,-.030),(-.004,0,-.038),(-.026,0,-.036)],.0042,orng,8,.012); sweep(curve([(.000,0,-.004),(.0050,0,-.016),(.0010,0,-.028)],4),.0110,.0070,yel,3,8,(0,1,0),60); box(.018,.018,.026,(-.072,0,.030),orng,.005); cyl(.0110,.014,(-.086,0,.030),yel,(0,90,0),18); [cyl(.0032,.0375,(x,0,z),yel,(90,0,0),10) for x,z in ((-.052,.038),(.062,.006),(.062,.038))]
# ================================================================ packs from make_items.py once more, with something to look at inside
foil2=M('foil2',lambda k:(k.mix(k.ramp(k.noise(50,5),.35,.65),(120,122,124),(196,198,200)),.30,[(k.noise(46,6),1.,.0040),(k.noise(150,4),.5,.0012)]),.75)
hony=M('hony',lambda k:(k.mix(k.ramp(k.vor(170),.24,.12),k.mix(k.ramp(k.noise(90,5),.3,.7),(132,78,30),(190,126,58)),(222,176,104)),.42,[(k.noise(110,6),1.,.0030),(k.vor(150),.8,.0024)])); oatf=M('oatf',lambda k:(k.mix(k.ramp(k.noise(170,4),.3,.7),(206,164,98),(240,212,154)),.85,[(k.noise(260,4),.6,.0008)])); choc=solid('chocb',(46,22,12),.28,0,(70,38,22),.0006,.25); almo=solid('almo',(172,104,54),.55,0,(214,160,100),.0008,.5,190.); pump=solid('pump',(98,112,56),.45,0,(130,140,80),.0006,.4); cran=wet('cran',(120,16,20),(160,34,34),150.,.25,.8)
def oatflake(at,rot,s_=1.): return grid(lambda u,v:(lambda x,y:(x*.0040*s_,y*.0029*s_,(.0007-.0008*math.exp(-(y/.22)**2))*s_*(1-v*v*.6)))(v*cs(TAU*u),v*sn(TAU*u)),9,2,oatf,cu=True,at=at,rot=rot,smooth=60,two=.0006)
def oatbar2(x0,L0,sd):
    x1=x0+L0; o=box(L0,.0264,.0148,(x0+L0/2,0,0),hony,.0026,seg=2); cuts(o,5); push(o,lambda p,n:n*.0017*fbm(p,190,sd,3)); q=.0130; C_=[(x1-x0-L0/2+.0046,.0075,.0),(x1-x0-L0/2+.0050,-.0080,.0)]; [bite(o,c,.0112,sd+i) for i,c in enumerate(C_)]; g=np.random.default_rng(sd+3)
    ok=lambda x,y:all(math.hypot(x-(x0+L0/2)-c[0],y-c[1])>.0118 for c in C_)
    for i in range(int(L0*2100)):
        x=x0+.003+(L0-.005)*g.random(); f=i%6; y=(g.random()-.5)*.0235
        if not ok(x,y): continue
        if f<4: p,rt=(x,y,(.0078 if f<3 else -.0078)),(g.normal()*16+(0 if f<3 else 180),g.normal()*16,g.random()*360)
        else: sd_=1 if f==4 else -1; p,rt=(x,sd_*.0136,(g.random()-.5)*.011),(90*-sd_+g.normal()*14,g.normal()*14,g.random()*360)
        k=i%13; p=tuple(p)
        if k==3: blob(p,(.0042,.0026,.0021),almo,i,0,2,rt)
        elif k==6: lathe([(0,-.0010),(.0027,-.0008),(.0026,.0004),(.0012,.0022),(0,.0030)],choc,p,rt,8)
        elif k==9: blob(p,(.0036,.0019,.0009),pump,i,0,1,rt)
        elif k==11: blob(p,(.0030,.0025,.0019),cran,i,0,1,rt)
        else: oatflake(p,rt,.8+.4*g.random())
    [ (lambda a,b:oatflake((x0+L0/2+C_[a][0]+.0114*cs(b),C_[a][1]+.0114*sn(b),(g.random()-.5)*.009),(90,0,math.degrees(b)+90+g.normal()*20),.8))(i%2,pi+(g.random()-.5)*1.9) for i in range(12)]
def obar2(n,L0):
    def go():
        m=label('bar',.36,film=True); packet(.062,.036,.0195,m,'x',3.2,.26,3,20,12,.0013,.010,None,uvr=(0,0,.55,1),ends=(1,0)); o=[PARTS[-1],PARTS[-2]]; [setattr(q,'location',(-.026,0,0)) for q in o]; oatbar2(.0-.006,L0+.006,5)
        for i in range(8): a=i*45+20; peel((.004,cs(math.radians(a))*.0160,sn(math.radians(a))*.0092),.020+.006*(i%2),.014,(a,-42-6*(i%3),0),foil2 if i%2 else m,i)
    D(n,768)(go)
obar2('bar_o1',.060); obar2('bar_o2',.030)
chp2=M('chp3',lambda k:(lambda e,s_,t:(k.mix(s_,k.mix(t,k.mix(k.m('MAXIMUM',e,k.ramp(k.noise(75,6),.50,.68,0,.85)),k.mix(k.ramp(k.noise(90,5),.3,.7),(224,160,44),(246,200,88)),(156,78,18)),(120,52,18)),(196,62,24)),.62,[(k.noise(170,6),.7,.0012),(k.ramp(k.vor(110),.30,.05),.9,.0022)]))(k.m('MULTIPLY',k.ramp(k.edge(.0026,.999,.80),0,1),.9),k.ramp(k.vor(330),.085,.06),k.ramp(k.vor(210),.075,.05)))
def chip2(at,rot,s_=1.,sd=0): # a corn crisp: fried, blistered, bent
    g=np.random.default_rng(sd+40); B=[(g.normal()*.010,g.normal()*.010,.0030+.0035*g.random(),.0010+.0016*g.random(),1 if g.random()<.6 else -1) for _ in range(9)]; b1,b2=7.5+5*g.random(),3+6*g.random(); ph=g.random()*2
    def f(u,v): a=TAU*u; q=.0245*(1+.30*abs(cs(1.5*a+.785))**2.2)*(1+.035*sn(a*9+sd)+.02*sn(a*17+ph))*v; x,y=q*cs(a),q*sn(a); return (x*s_,y*s_,(b1*x*x-b2*y*y+sum(h*d*math.exp(-((x-X)**2+(y-Y)**2)/(w*w)) for X,Y,w,h,d in B)+.0009*sn(x*260+ph))*s_)
    return grid(f,26,7,chp2,cu=True,at=at,rot=rot,smooth=75,two=.0011*s_)
D('chip',384)(lambda:chip2((0,0,0),(0,0,0),1.,3))
def bag2(n,lab,w,h,t,sd,put,bed,cnt=12,size=512): # torn open, silver inside, full to just under the edge
    def go():
        m=label(lab,.32,film=True); packet(h,w,t,m,'z',2.1,.28,sd,30,16,.0032,.012,True,ends=(1,0)); z=h/2; push(grid(lambda u,v:(w*.468*sg(cs(TAU*u),.9)*(1-.10*v),t*.53*sg(sn(TAU*u),.9)*(1-.10*v),z*.90-h*.24*v+.0022*sn(u*70)*(v<.05)),40,8,foil2,cu=True,smooth=50),lambda p,q:q*-.0016*abs(fbm(p,70,sd,3))); push(grid(lambda u,v:(w*.44*v*sg(cs(TAU*u),.9),t*.48*v*sg(sn(TAU*u),.9),z*.52),26,9,bed,cu=True,smooth=45),lambda p,q:Vector((0,0,.0060*fbm(p,95,sd,3)))); g=np.random.default_rng(sd); [put(((g.random()-.5)*w*.64,(g.random()-.5)*t*.56,z*(.55+.20*i/cnt)),g,i) for i in range(cnt)]
    D(n,size)(go)
bag2('open_crisps','crisps',.134,.168,.078,8,lambda at,g,i:chip2(at,(g.random()*80+30,g.random()*60-30,g.random()*360),.92,i),chp2,13,768)
bag2('open_fruit','fruit',.140,.176,.062,7,lambda at,g,i:(aprat(at,(g.random()*80-40,g.random()*80-40,g.random()*360),1.,i) if i%3 else [blob((at[0]+g.normal()*.008,at[1]+g.normal()*.004,at[2]+.002),(.0062,.0043,.0040),raisin,i+q,0,2,(g.random()*90,g.random()*90,0)) for q in range(3)]),aprm,14)
bag2('open_jerky','jerky',.126,.168,.040,5,lambda at,g,i:strip((at[0],at[1]*.6,at[2]-.016),(g.random()*24-12,76+g.random()*22,90+g.random()*36-18),i,.86),jerk,6); bag2('open_pretzels','pretzels',.134,.168,.070,11,lambda at,g,i:pretzel_(at,(g.random()*70+40,g.random()*50-25,g.random()*360),.95,i),prem,9)
# the ration: pressed meat in its jelly, a ring of fat, a corner already dug out, and two biscuits
@D('open_ration',512)
def _():
    meat=M('meat',lambda k:(k.mix(k.ramp(k.vor(120),.20,.12),k.mix(k.ramp(k.noise(90,6),.32,.66),(134,62,48),(196,112,92)),(236,206,184)),.38,[(k.noise(110,6),1.,.0030),(k.vor(120),.6,.0016)])); jel=wet('jelm',(170,104,40),(204,142,66),40.,.05,.2)
    cancut(.0452,.070,40,5); paperl('ration',.0452,-.0215,.0215,lambda p,q:q*0,.62,40); fill(.0425,.0188,jel,4,.0004)
    hz=lambda x,y:.0218+.0011*fbm((x,y,0),120,7,4)-.0150*math.exp(-(((x-.018)/.0125)**2+((y+.012)/.0100)**2)**1.6); grid(lambda u,v:(lambda q,a:(lambda x,y:(x,y,hz(x,y) if v<.93 else .0186))(q*cs(a),q*sn(a)))(.0392*min(1,v*1.06)*(1+.018*sn(TAU*u*5)),TAU*u),44,18,meat,cu=True,smooth=60); g=np.random.default_rng(3); [blob((.0405*cs(a),.0405*sn(a),.0200),(.0032,.0022,.0012),solid('fatm',(238,222,196),.35,0,None,.0006,.4),i,0,1,(0,0,math.degrees(a))) for i,a in enumerate(np.arange(16)*.3927+.1)]; [box(.0045,.0034,.0036,(.0165+g.normal()*.006,-.0120+g.normal()*.004,.0110+.003*g.random()),meat,.0010,(g.random()*90,g.random()*90,0),1) for _ in range(9)]
    [cracker_((-.013,.012+q*.0042,.0310+q*.0010),(62,4*q,-24+7*q),.62,q,True) for q in (0,1)]
# the folding sign on the floor: two leaves that lean on each other, a hinge and a grip on top, feet, and straps so that it cannot slide apart
wetl=label('wet2',.40,.10); ypl=solid('ypl',(226,184,22),.42,0,(150,112,20),.0008,.12)
@D('sign',768)
def _():
    th=12.0; ct,st_=cs(math.radians(th)),sn(math.radians(th)); Q=[(-.150,0),(-.108,0),(-.092,.026),(.092,.026),(.108,0),(.150,0),(.153,.012),(.112,.585),(.100,.604),(.082,.612),(-.082,.612),(-.100,.604),(-.112,.585),(-.153,.012)]
    for s in (-1,1):
        rz=0 if s<0 else 180; put=lambda x,z,o: ((x if s<0 else -x),s*(.146-z*st_+o*ct),z*ct+o*st_) # x along, z up the leaf, o outwards
        extr(Q,.0085,ypl,.0022,put(0,0,-.0085),(90-th,0,rz),2); plane(.186,.400,put(0,.325,.0008),wetl,(-th,0,rz)); [sweep([put(x0,z0,.0006),put(x1,z1,.0006)],.007,.005,ypl,2,6,None,60) for x0,z0,x1,z1 in ((-.131,.05,-.099,.575),(.131,.05,.099,.575),(-.10,.575,.10,.575),(-.126,.050,.126,.050))]
        [box(.040,.016,.012,put(x,.006,-.004),rubber,.003,(-th,0,rz)) for x in (-.129,.129)]
        [sweep(curve([put(x,.604,-.004),put(x,.632,-.010),(x if s<0 else -x,0,.640)],4),.016,.009,ypl,3,8,None,60) for x in (-.060,.060)] if s<0 else None
    sweep([(-.066,0,.642),(.066,0,.642)],.021,.017,ypl,2.4,10,None,60); [cyl(.0082,.034,(x,0,.596),ypl,(0,90,0),12) for x in (-.088,-.044,0,.044,.088)]; cyl(.0032,.224,(0,0,.596),steel if 'steel' in globals() else rubber,(0,90,0),8)
    [sweep(curve([(x,-.092,.255),(x,-.045,.241),(x,0,.236),(x,.045,.241),(x,.092,.255)],3),.010,.0022,rubber,3,6,(1,0,0),60) for x in (-.112,.112)]

exec(t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):],globals())
