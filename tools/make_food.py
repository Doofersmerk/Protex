"""Everything to eat, third edition: looked at from ten centimetres away. Takes the place of the models of the same name from make_items.py, make_more.py and make_hotel.py.
   PART=fo python3 tools/make_food.py [only,these] ; pack_food.py ; make_astc.py props_food_c props_food_n        LOOK=1: no baking, only /tmp/food.blend to look at"""
import os,sys,re; HERE=os.path.dirname(os.path.abspath(__file__)); _a=sys.argv[1:]; sys.argv=['x']; m_=open(HERE+'/make_more.py').read(); i_=m_.index('# ================================================================ only here'); j_=m_.index('# ================================================================ packs from make_items.py once more'); k_=m_.index('# the folding sign on the floor'); exec((m_[:i_]+m_[j_:k_]).replace('__file__','"'+HERE+'/make_more.py"'),globals())
_h=open(HERE+'/make_hotel.py').read(); HCP,HBP=[eval(re.search(r'(?:^|[;\s])'+n+r'=(\[.*?\)\])',_h).group(1),{'math':math,'pi':pi}) for n in ('CP','BP')]; model_defs=[]; _gr,_pu=grid,push
def grid(*a,**k): # a sheet with two sides remembers it
    o=_gr(*a,**k); o['two']=1 if k.get('two') else 0; return o
def push(o,f):
    if not o.get('two'): return _pu(o,f)
    me=o.data; V=me.vertices; h=len(V)//2; D_=[Vector(f(V[i].co.copy(),V[i].normal.copy())) for i in range(h)]; assert (V[0].co-V[h].co).length<.006
    for i in range(h): V[i].co+=D_[i]; V[i+h].co+=D_[i]
    me.update(); return o
only=set(_a[0].split(',')) if _a else None; RNG=np.random.default_rng
# ================================================================ materials
rad2=lambda k:(lambda s:k.m('ADD',k.m('MULTIPLY',s[0],s[0]),k.m('MULTIPLY',s[1],s[1])))(k.sep())
def _apl(k):
    s=k.sep(); st_=k.noise(60,5,k.st(1,1,.10)); big=k.noise(16,3); f=k.m('ADD',k.m('MULTIPLY',k.ramp(st_,.36,.64),.62),k.m('MULTIPLY',k.ramp(big,.38,.62),.55)); c=k.mix(k.ramp(f,.22,.78),(198,170,70),(150,14,18)); c=k.mix(k.ramp(k.noise(95,4,k.st(1,1,.07)),.52,.66,0,.55),c,(206,58,40)); q=k.ramp(rad2(k),.00022,.00003); top=k.m('MULTIPLY',q,k.ramp(s[2],.010,.020)); c=k.mix(k.m('MULTIPLY',top,k.ramp(k.noise(60,5),.35,.60)),c,(146,118,60)); c=k.mix(k.ramp(k.vor(300),.085,.055,0,.8),c,(226,190,128)); return c,k.ramp(k.noise(40),.3,.7,.16,.30),[(k.noise(40,3),.10,.0014),(k.vor(300),.08,.0004)]
apl=M('apl',_apl)
def _ban(k):
    s=k.sep(); c=k.mix(k.ramp(k.noise(20,4),.3,.7),(222,178,46),(242,208,84)); g_=k.m('ADD',k.ramp(s[0],-.066,-.078),k.ramp(s[0],.062,.080)); c=k.mix(k.m('MULTIPLY',g_,.55),c,(150,158,52)); c=k.mix(k.ramp(k.noise(120,5,k.st(.5,1,1)),.63,.69),c,(98,62,24)); c=k.mix(k.ramp(k.noise(70,6,k.st(.10,1,1)),.64,.72,0,.75),c,(122,82,30)); c=k.mix(k.ramp(k.vor(210),.07,.045,0,.9),c,(86,52,20)); return c,.42,[(k.noise(60,4,k.st(.3,1,1)),.25,.0012)]
ban2=M('ban2',_ban); banf2=M('banf2',lambda k:(k.mix(k.ramp(k.noise(70,5,k.st(.2,1,1)),.35,.68),(232,210,150),(248,236,200)),.55,[(k.noise(110,5,k.st(.14,1,1)),.55,.0012)])); bani2=M('bani2',lambda k:(k.mix(k.ramp(k.noise(160,4,k.st(.2,1,1)),.35,.7),(214,188,128),(240,226,184)),.75,[(k.noise(200,4,k.st(.2,1,1)),.8,.0008)]))
ora=M('ora',lambda k:(k.mix(k.m('MULTIPLY',k.ramp(k.sep()[2],.026,.038),.35),k.mix(k.ramp(k.noise(18,5),.3,.7),(226,108,12),(244,148,34)),(150,150,40)),.30,[(k.ramp(k.vor(360),.02,.20),1.,.0011),(k.noise(150,4),.25,.0006)])); orf2=M('orf2',lambda k:(k.mix(k.ramp(k.vor(240,'edge',k.st(1,1,.45)),.0,.07),(250,206,122),k.mix(k.noise(40),(232,118,16),(246,150,40))),.16,[(k.vor(240,'edge',k.st(1,1,.45)),.7,.0009)]))
def _dou(k): z=k.m('ABSOLUTE',k.m('ADD',k.sep()[2],.0015)); c=k.mix(k.ramp(k.noise(34,5),.3,.7),(160,92,36),(206,140,68)); c=k.mix(k.m('MULTIPLY',k.ramp(z,.0042,.0016),k.ramp(k.noise(50,4),.25,.55)),c,(240,210,150)); return c,.62,[(k.noise(120,6),.55,.0014),(k.vor(170),.25,.0008)]
dou2=M('dou2',_dou); ici2=M('ici2',lambda k:(k.mix(k.ramp(k.noise(18,4),.3,.7),(222,104,138),(242,150,176)),.13,[(k.noise(34,3),.35,.0016),(k.noise(240,3),.08,.0004)]))
def _muf(k): c=k.mix(k.ramp(k.noise(46,6),.33,.66),(184,116,46),(234,188,112)); c=k.mix(k.m('MULTIPLY',k.ramp(k.edge(.0024,.999,.84),0,1),.8),c,(140,78,28)); c=k.mix(k.ramp(k.m('SUBTRACT',k.vor(62),k.m('MULTIPLY',k.noise(90),.10)),.17,.09,0,.55),c,(112,60,104)); return c,.82,[(k.noise(120,7),1.,.0026),(k.vor(210),.5,.0012)]
muf2=M('muf2',_muf); ber2=M('ber2',lambda k:(k.mix(k.ramp(k.noise(130,4),.35,.65),(20,18,42),(50,46,92)),.34,[(k.noise(180,4),.5,.0010)])); cup2=M('cup2',lambda k:(k.mix(k.ramp(k.noise(36,5),.44,.66,0,.7),(240,232,212),(206,178,128)),.85,[(k.noise(200,4),.3,.0005)]))
def breadm(n,g_): return M(n,lambda k:(lambda a,b,c:(k.mix(k.m('MAXIMUM',a,k.m('MAXIMUM',b,c)),k.mix(k.ramp(k.noise(105,5),.3,.7),(236,220,184),(253,246,226)),(190,160,108)),g_,[(k.noise(189,6),.9,.0020),(a,-1.,.0030),(b,-.9,.0018)]))(k.ramp(k.vor(190),.25,.13),k.ramp(k.vor(441),.22,.13),k.ramp(k.noise(147,3),.66,.74,0,.35)))
brd2=breadm('brd3',.95); brdf=breadm('brdf',.14); cru2=M('cru2',lambda k:(k.mix(k.ramp(k.noise(36,6),.3,.7),(128,68,26),(196,124,58)),.70,[(k.noise(130,5),.5,.0012),(k.vor(260),.2,.0005)]))
def _piz(k):
    a=k.ramp(k.noise(44,6),.46,.60); c=k.mix(k.ramp(k.noise(30,5),.34,.66),(238,178,74),(252,226,150)); br=k.ramp(k.vor(70),.20,.05); c=k.mix(k.m('MULTIPLY',br,k.ramp(k.noise(26,4),.40,.62)),c,(176,98,34)); c=k.mix(k.m('MULTIPLY',k.ramp(k.vor(70),.09,.03),k.ramp(k.noise(26,4),.5,.66)),c,(92,44,18)); c=k.mix(a,c,k.mix(k.noise(90,4),(186,44,16),(222,84,30))); return c,k.ramp(k.noise(50),.3,.7,.16,.34),[(k.noise(60,6),.9,.0030),(br,.5,.0016)]
piz=M('piz',_piz); pcr=M('pcr',lambda k:(k.mix(k.m('MULTIPLY',k.ramp(k.vor(58),.22,.08),k.ramp(k.noise(30,4),.44,.60)),k.mix(k.ramp(k.noise(30,6),.3,.7),(184,112,46),(230,174,100)),(74,38,18)),.72,[(k.noise(90,6),.7,.0022),(k.ramp(k.vor(58),.30,.05),.5,.0022)])); pep2=M('pep2',lambda k:(k.mix(k.ramp(k.vor(330),.15,.10),k.mix(k.ramp(k.noise(130,5),.35,.7),(140,22,14),(190,48,30)),(228,140,104)),.24,[(k.noise(150,5),.6,.0012)])); pepc=M('pepc',lambda k:(k.mix(k.noise(160,4),(92,18,12),(140,32,20)),.34,[(k.noise(200,4),.6,.0010)])); oil=wet('oilo',(206,96,24),(232,140,48),60.,.05,.1); herb=M('herb',lambda k:(k.mix(k.noise(200),(54,78,26),(104,120,50)),.8,[])); mozw=wet('mozw',(244,216,150),(252,238,196),70.,.24,.6); oliv=solid('oliv',(34,30,26),.22,0,None,.001,.2)
tun2=M('tun2',lambda k:(k.mix(k.ramp(k.noise(90,6),.66,.76,0,.8),k.mix(k.ramp(k.noise(120,6),.30,.70),(178,126,88),(226,188,146)),(132,86,58)),.34,[(k.noise(150,7),.9,.0018)])); tunj=wet('tunj',(206,176,104),(232,208,146),34.,.05,.1)
bea2=M('bea2',lambda k:(k.mix(k.ramp(k.noise(80,4),.3,.7),(176,96,44),(218,146,82)),.14,[(k.noise(140,3),.2,.0006)])); sau2=M('sau2',lambda k:(k.mix(k.ramp(k.noise(50,5),.3,.7),(160,46,14),(204,82,24)),.10,[(k.noise(70,4),.5,.0016),(k.vor(140),.25,.0008)])); pork=wet('pork',(226,178,150),(244,214,190),90.,.2,.5)
pea2=M('pea2',lambda k:(k.mix(k.ramp(k.noise(120,6,k.st(1,.25,1)),.3,.7),(232,136,30),(250,190,84)),.10,[(k.noise(170,5,k.st(1,.2,1)),.45,.0008)])); pear=wet('pear',(196,52,26),(226,96,40),120.,.16,.6); syr2=wet('syr2',(214,150,50),(236,184,88),24.,.04,.15); bro2=M('bro2',lambda k:(k.mix(k.ramp(k.noise(40,4),.3,.7),(176,82,22),(206,118,42)),.05,[(k.noise(40,3),.25,.0010)])); car2=M('car2',lambda k:(k.mix(k.noise(110,5),(214,88,14),(240,132,40)),.20,[(k.noise(160,4),.3,.0006)])); carc=wet('carc',(238,160,62),(248,190,96),140.,.2); cel=M('cel',lambda k:(k.mix(k.noise(140,4,k.st(.2,1,1)),(140,172,76),(196,212,130)),.22,[(k.noise(200,4,k.st(.15,1,1)),.7,.0008)])); cor2=M('cor2',lambda k:(k.mix(k.noise(150),(232,166,26),(252,210,80)),.16,[(k.noise(160,3),.2,.0005)])); pota=wet('pota',(226,200,128),(246,228,172),120.,.25,.5); pea3=M('pea3',lambda k:(k.mix(k.noise(160,4),(84,124,30),(138,172,64)),.22,[(k.noise(210,4),.4,.0006)]))
def _jer(k): g_=k.st(.16,1,1); c=k.mix(k.ramp(k.noise(70,7,g_),.30,.68),(40,12,9),(150,58,30)); c=k.mix(k.ramp(k.noise(36,6,g_),.62,.70,0,.8),c,(206,150,104)); c=k.mix(k.ramp(k.vor(330),.115,.085),c,(16,12,9)); return c,k.ramp(k.noise(40),.3,.7,.22,.44),[(k.noise(150,7,g_),1.,.0026),(k.vor(250),.5,.0012)]
jer2=M('jer3',_jer); pepk=solid('pepk',(26,22,18),.6)
pre2=M('pre2',lambda k:(k.mix(k.ramp(k.vor(200),.14,.08,0,.5),k.mix(k.ramp(k.noise(34,5),.3,.7),(104,46,14),(176,98,36)),(216,150,80)),.20,[(k.noise(80,5),.45,.0010),(k.vor(200),.3,.0007)])); prec=M('prec',lambda k:(k.mix(k.noise(140,5),(214,166,98),(244,212,154)),.9,[(k.noise(200,6),.9,.0016)])); sal2=M('sal2',lambda k:((250,248,242),.25,[(k.noise(400,3),.3,.0003)]))
def _crk(k): c=k.mix(k.ramp(k.noise(70,6),.32,.68),(226,188,116),(246,222,166)); c=k.mix(k.m('MULTIPLY',k.ramp(k.edge(.0026,.9992,.86),0,1),.95),c,(158,92,34)); c=k.mix(k.ramp(k.noise(34,5),.56,.72,0,.5),c,(190,126,58)); return c,.88,[(k.noise(230,6),.55,.0012),(k.vor(130),.35,.0010)]
crk2=M('crk3',_crk); cko=M('cko',lambda k:(k.mix(k.ramp(rad2(k),.00042,.00070),k.mix(k.ramp(k.noise(90,6),.32,.68),(222,172,92),(242,206,132)),(172,104,42)),.86,[(k.noise(250,6),.7,.0013),(k.vor(170),.3,.0008)])); sug=M('sug',lambda k:((252,250,244),.18,[])); apr2=M('apr3',lambda k:(k.mix(k.ramp(k.noise(60,6),.3,.7),(176,70,10),(236,142,40)),k.ramp(k.noise(80),.3,.7,.24,.5),[(k.noise(90,6,None,.6,1.6),1.,.0032),(k.noise(260,4),.4,.0008)]))
chw=M('chw',lambda k:(lambda h:(k.mix(h,k.mix(k.ramp(k.noise(26,5),.3,.7),(234,180,70),(252,220,126)),(196,136,46)),.36,[(k.noise(90,5),.35,.0009),(h,-.8,.0014),(k.noise(300,3),.25,.0004)]))(k.ramp(k.vor(230),.17,.11))); waxd=M('waxd',lambda k:(k.mix(k.ramp(k.noise(40,5),.35,.7),(150,18,16),(192,36,28)),.20,[(k.noise(50,4),.4,.0018)]))
chco=M('chco3',lambda q:(q.mix(q.ramp(q.noise(50,4),.3,.7),(44,18,9),(78,36,18)),.16,[(q.noise(90,4),.2,.0006)])); chmi=M('chmi',lambda q:(q.mix(q.ramp(q.noise(50,4),.3,.7),(112,62,30),(146,86,44)),.18,[(q.noise(90,4),.2,.0006)])); chwh=M('chwh',lambda q:(q.mix(q.noise(50,4),(240,226,190),(250,242,216)),.20,[(q.noise(90,4),.2,.0006)])); coco=M('coco',lambda q:(q.mix(q.noise(160,5),(84,44,22),(132,78,42)),.95,[(q.noise(260,5),1.,.0014)])); pleat=M('pleat',lambda q:(q.mix(q.noise(90,4),(66,34,20),(104,58,34)),.8,[(q.noise(200,4),.3,.0004)]))
pbs=M('pbs',lambda k:(k.mix(k.ramp(k.vor(190),.17,.11),k.mix(k.ramp(k.noise(60,5),.35,.68),(168,100,40),(210,148,76)),(232,188,122)),.24,[(k.noise(80,5),.5,.0016),(k.ramp(k.vor(190),.20,.09),.5,.0012)])); pnu=M('pnu',lambda k:(k.mix(k.ramp(k.noise(160,5),.35,.7),(204,146,78),(238,196,130)),.5,[(k.noise(220,5),.6,.0010)])); jarg=M('jarg',lambda k:(k.mix(k.ramp(k.noise(40,4),.3,.7),(164,98,40),(196,130,64)),.07,[(k.noise(30,3),.12,.0010)]))
# ================================================================ shapes
def caps_(a,b,r_,m,n=5): a,b=Vector(a),Vector(b); d=b-a; sweep([a,a+d*.10,a+d*.5,a+d*.90,b],[r_*.9,r_*1.9,r_*2,r_*1.9,r_*.9],[r_*.9,r_*1.9,r_*2,r_*1.9,r_*.9],m,2,n,None,80)
def eaten(o,c,R_,inner,seed=1,rough=.0011,n=5): # what the teeth took is cut away; what they left shows its inside
    me=o.data; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.holes_fill(bm,edges=[e for e in bm.edges if e.is_boundary],sides=0); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); c=Vector(c); k=len(PARTS); q=blob(tuple(c),(R_,R_,R_),inner,seed,0,n)
    push(q,lambda p,n_:(lambda d:d*(R_*(.055*abs(sn(4.5*math.atan2(d.y,d.x)+seed))+.045*abs(sn(5*math.atan2(d.z,d.x)+seed)))+rough*fbm(p,210,seed,4)+rough*.8*fbm(p,70,seed+3,2)))((p-c).normalized())); del PARTS[k:]
    m=o.modifiers.new('b','BOOLEAN'); m.operation='DIFFERENCE'; m.solver='MANIFOLD'; m.object=q; k=len(me.materials); me.materials.append(inner); q.data.materials.clear(); [q.data.materials.append(x) for x in me.materials]; [setattr(f,'material_index',k) for f in q.data.polygons]; bpy.context.view_layer.update(); new=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data=new; bpy.data.objects.remove(q); bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(50)); return o
def crystal(at,s,m,g): box(s*(.7+.7*g.random()),s*(.7+.7*g.random()),s*(.6+.6*g.random()),at,m,s*.12,(g.random()*90,g.random()*90,g.random()*90),1)
F35=dict(zip('0123456789',('757','262','717','717','557','747','747','711','757','757'))); F35={'0':(7,5,5,5,7),'1':(2,6,2,2,7),'2':(7,1,7,4,7),'3':(7,1,7,1,7),'4':(5,5,7,1,1),'5':(7,4,7,1,7),'6':(7,4,7,5,7),'7':(7,1,1,2,2),'8':(7,5,7,5,7),'9':(7,5,7,1,7)}
def dots(x0,y0,z,g,cols=34,m=None): # the date, as a machine prints it
    x=x0
    for q in '%02d %02d 98'%(1+int(g.random()*12),1+int(g.random()*28)):
        if q==' ': x+=.0019; continue
        [box(.00078,.00078,.0002,(x+c*.00085,y0-r_*.00085,z),m or darkm,0) for r_,b in enumerate(F35[q]) for c in range(3) if b>>(2-c)&1]; x+=.0036
def lid2(H,R0,s=1.,seed=1): # the score line that gives way, and the date
    lathe([(R0*.885,H-.00325),(R0*.890,H-.0036),(R0*.897,H-.00325)],darkm if False else tinm,n=40); dots(-.0135,.0195*s,H-.0030+.0002,RNG(seed),26)
def smear(R0,z,m,seed,h=.007): # what stuck to the wall when the lid came off
    grid(lambda u,v:(lambda a,t:((R0-.0006)*cs(a),(R0-.0006)*sn(a),z-.002+v*(.002+h*max(0,.28+.9*fbm((cs(a),sn(a),0),2.4,seed,3)))))(TAU*u,0),54,3,m,cu=True,smooth=80)
def tin3(R0,h,lz,n,dn=.0022): # the tin behind the paper lies deeper: where the can has a dent it does not show through the print
    H=h/2; z=min(lz,H-.0062); P=[(0,-H+.0030),(R0*.55,-H+.0030),(R0*.60,-H+.0022),(R0*.80,-H+.0022),(R0-.0036,-H+.0036),(R0-.0026,-H+.0004),(R0+.0004,-H),(R0+.0013,-H+.0012),(R0+.0012,-H+.0036),(R0-.0002,-H+.0052),(R0-.0002,-z+.0006),(R0-.0042,-z+.0022),(R0-.0042,z-.0022),(R0-.0002,z-.0006),(R0-.0002,H-.0052),(R0+.0012,H-.0036),(R0+.0013,H-.0012),(R0+.0004,H),(R0-.0026,H-.0004),(R0-.0036,H-.0036),(R0*.84,H-.0032),(R0*.80,H-.0020),(R0*.74,H-.0020),(R0*.70,H-.0032),(R0*.34,H-.0032),(R0*.31,H-.0026),(0,H-.0026)]
    lathe(P,tinm,n=n,smooth=32); return lambda p,q:-q*dn*math.exp(-((p.z+.012)/.018)**2-((math.atan2(p.y,p.x)-2.0)/.32)**2)
def can3(n,R0=.0373,h=.108,lz=.0472,top=True,sd=1,beads=0,rough=.42):
    if top: d=tin3(R0,h,lz,44); tab(h/2-.0032,1.05 if R0>.038 else 1.); lid2(h/2,R0,1.,sd)
    else: cancut(R0,h,44,beads); d=lambda p,q:q*0
    o=lathe([(R0+.0003,-lz)]+[(R0+.0003,-lz+2*lz*i/10) for i in range(1,10)]+[(R0+.0003,lz)],label(n,rough,.45),n=60); push(o,lambda p,q:d(p,q)+q*(.00042*fbm(p,55,3+sd,3)+.00028*max(0,sn(p.z*330))*(abs(p.z)<lz*.8))); a=math.radians(178); box(.0009,.0006,lz*2,((R0+.0005)*cs(a),(R0+.0005)*sn(a),0),cardm,0,(0,0,math.degrees(a)))
    if n=='ration': [setattr(l,'uv',(l.uv.x*2,l.uv.y)) for l in o.data.uv_layers['lab'].data]
# ---------------------------------------------------------------- fruit
@D('apple',448)
def _():
    P=[(0,-.0265),(.004,-.0275),(.009,-.0305),(.014,-.0325),(.022,-.0305),(.030,-.0225),(.0355,-.010),(.0378,.003),(.0365,.0145),(.0315,.0245),(.022,.0305),(.0125,.0300),(.006,.0255),(.002,.0195),(0,.0180)]; Q=curve([(a,0,b) for a,b in P],3); o=lathe([(max(0,q.x),q.z) for q in Q],apl,n=48,smooth=80)
    push(o,lambda p,q:(lambda a,r_:Vector((p.x,p.y,0))*(.020*cs(5*a)*max(0,-p.z/.03+.10)+.026*cs(2*a+1)+.006*cs(5*a+.4)*(p.z>.012))+Vector((0,0,-.0022*max(0,-p.z/.03)*(.5+.5*cs(5*a))+.0020*cs(a+.6)*r_/.035+.0010*cs(5*a+.4)*(p.z>.018)))+q*.0006*fbm(p,40,5,3))(math.atan2(p.y,p.x),math.hypot(p.x,p.y)))
    sweep(curve([(0,0,.017),(.0012,.0005,.028),(.0036,.0015,.038),(.0080,.002,.0462)],4),[.0036]+[.0021]*6+[.0023]*5+[.0042],[.0036]+[.0021]*6+[.0023]*5+[.0036],stemm,2,10); push(grid(lambda u,v:(.003+.029*v,(u-.5)*.019*sn(max(.02,v)*pi)**.7,.034+.013*v-.017*v*v+.0055*abs(u-.5)),8,14,leafm,two=.0003,smooth=70),lambda p,n:Vector((0,0,.0016*sn(p.x*260)+.0008*fbm(p,160,3,3)))); sweep([(.003,0,.0344),(.017,0,.0385),(.031,0,.0352)],[.0012,.0009,.0004],[.0010,.0007,.0004],stemm,2,5)
    for i in range(5): a=i*TAU/5; sweep([(.0006*cs(a),.0006*sn(a),-.0268),(.0026*cs(a+.2),.0026*sn(a+.2),-.0288),(.0042*cs(a+.3),.0042*sn(a+.3),-.0284)],[.0022,.0018,.0004],[.0007]*3,stemm,2,5)
BANP=arcpts(.115,-46,46,32,0,.105); BANW=[float(np.interp(i/32,np.linspace(0,1,17),[.010,.020,.027,.031,.0335,.035,.0355,.036,.036,.0355,.035,.034,.032,.028,.021,.014,.0095])) for i in range(33)]
def banbody(P,W,m,k=1.): # five soft edges run along it
    n=30; fr=[]; 
    for i,p in enumerate(P): t=(Vector(P[min(i+1,len(P)-1)])-Vector(P[max(i-1,0)])).normalized(); s=Vector((0,1,0)); fr.append((Vector(p),s,t.cross(s)))
    return push(grid(lambda u,v:(lambda f_,a,w:tuple(f_[0]+(f_[1]*cs(a)+f_[2]*sn(a))*w*k*(1+.045*cs(5*a+.6)+.012*cs(10*a))))(fr[round(v*(len(P)-1))],TAU*u,W[round(v*(len(P)-1))]/2),n,len(P)-1,m,cu=True,caps=True,smooth=42),lambda p,q:q*.0005*fbm(p,60,7,3))
def banend(a,b,m=ban2): d=(Vector(a)-Vector(b)).normalized(); a=Vector(a); sweep([a-d*.003,a+d*.005,a+d*.012,a+d*.021],[.0105,.0088,.0082,.0102],[.0098,.0082,.0076,.0096],m,3,14,(0,1,0),50); push(sweep([a+d*.0195,a+d*.0215,a+d*.0228],[.0100,.0104,.0092],[.0094,.0098,.0088],bant,2.6,14,(0,1,0),40),lambda p,q:q*.0006*fbm(p,300,2,2))
@D('banana',448)
def _(): banbody(BANP,BANW,ban2); banend(BANP[-1],BANP[-2]); push(blob(BANP[0],(.0056,.0054,.0046),bant,2,0,3),lambda p,q:q*.0007*fbm(p,300,2,2))
@D('open_banana',512)
def _():
    banbody(BANP[:18],BANW[:18],ban2); push(blob(BANP[0],(.0056,.0054,.0046),bant,2,0,3),lambda p,q:q*.0007*fbm(p,300,2,2)); F_=[w*.84 for w in BANW]; o=banbody(BANP[14:31],F_[14:31],banf2); push(o,lambda p,q:q*.0005*fbm(p,140,3,3)); [sweep([Vector(BANP[i])+Vector((0,cs(a),sn(a)))*F_[i]*.50 for i in range(16,30,2)],[.0011]*6+[.0004],[.0005]*7,bani2,2,4) for a in (.4,1.9,3.3,4.6)]
    c=Vector(BANP[16]); t=(Vector(BANP[17])-c).normalized(); u=Vector((0,1,0)); v=t.cross(u)
    for i in range(4):
        a=.5+i*TAU/4; o=(u*cs(a)+v*sn(a)); s=t.cross(o); L=1+.14*sn(i*2.3); Q=curve([c+o*.0165-t*.002,c+o*.024+t*.010*L,c+o*.036*L+t*.011*L,c+o*.046*L-t*.004,c+o*.050*L-t*.024*L,c+o*.045*L-t*.046*L],6); w=[.0265*(1-(j/(len(Q)-1))**2.2)+.004 for j in range(len(Q))]; push(sweep(Q,w,.0024,ban2,3,12,tuple(s),60),lambda p,q:q*.0007*fbm(p,120,i,3)); push(sweep([q+(Vector((0,0,.0015)) if j>9 else o*-.0015) for j,q in enumerate(Q)],[x*.92 for x in w],.0017,bani2,3,12,tuple(s),60),lambda p,q:q*.0006*fbm(p,160,i+5,3))
def orb2(m,R_,nu,nv): return grid(lambda u,v:(lambda th:(R_*sn(th)*cs(TAU*u),R_*sn(th)*sn(TAU*u),-R_*.95*cs(th)+.0026*math.exp(-(sn(th)/.16)**2)*(1 if th<1.57 else -1)))(pi*min(.9999,max(.0001,v))),nu,nv,m,cu=True,smooth=80)
def ostem(z): [sweep([(0,0,z+.0006),(.0026*cs(a),.0026*sn(a),z+.0010),(.0050*cs(a),.0050*sn(a),z+.0003)],[.0030,.0024,.0006],[.0010,.0008,.0004],leafm,2,6) for a in np.arange(5)*TAU/5]; lathe([(0,0),(.0017,0),(.0019,.0012),(.0010,.0017),(0,.0015)],stemm,(0,0,z+.0006),n=10)
@D('orange',448)
def _(): push(orb2(ora,.038,54,34),lambda p,n:n*(.0011*fbm(p,26,4,2)+.0003*fbm(p,170,2,2))); ostem(.0330)
@D('open_orange',512)
def _():
    R_=.038; push(grid(lambda u,v:(lambda th:(R_*sn(th)*cs(TAU*u),R_*sn(th)*sn(TAU*u),-R_*.95*cs(th)))(pi*(.0001+.52*v+.035*v*sn(TAU*u*5)+.012*v*sn(TAU*u*13))),54,16,ora,cu=True,smooth=80),lambda p,n:n*.0006*fbm(p,40,4,3)); push(grid(lambda u,v:(lambda th:(.0352*sn(th)*cs(TAU*u),.0352*sn(th)*sn(TAU*u),-.0352*.95*cs(th)))(pi*(.30+.235*v+.035*v*sn(TAU*u*5)+.012*v*sn(TAU*u*13))),54,5,orp,cu=True,smooth=80),lambda p,n:n*.0009*fbm(p,120,4,3))
    r2=.0335; push(grid(lambda u,v:(lambda th,k:(r2*k*sn(th)*cs(TAU*u),r2*k*sn(th)*sn(TAU*u),-r2*.95*cs(th)))(pi*min(.9999,max(.0001,v)),1-.13*abs(cs(5*TAU*u))**11),100,22,orf2,cu=True,smooth=60),lambda p,n:n*.0006*fbm(p,90,2,3)); g=RNG(3)
    for i in range(20): a=i*TAU/20+.04*g.normal(); z0=.2+.5*g.random(); sweep([(r2*1.005*sn(pi*q)*cs(a+.10*sn(q*9+i))*(1-.06*(i%2)),r2*1.005*sn(pi*q)*sn(a+.10*sn(q*9+i))*(1-.06*(i%2)),-r2*.96*cs(pi*q)) for q in np.linspace(z0,.985,9)],[.0006+.0012*q for q in np.linspace(0,1,9)],.0006,orp,2,4)
    lathe([(0,0),(.0045,-.0002),(.0030,.0010),(0,.0016)],orp,(0,0,.0315),n=10)
    for i in range(3): a=i*TAU/3+.3; c=Vector((.036*cs(a),.036*sn(a),.004)); o=Vector((cs(a),sn(a),0)); s=Vector((-sn(a),cs(a),0)); Q=curve([c-Vector((0,0,.012))-o*.002,c+o*.004,c+o*.016+Vector((0,0,.004)),c+o*.028-Vector((0,0,.010))],7); w=[.036*(1-(j/(len(Q)-1))**2)+.004+.002*sn(j*1.3+i) for j in range(len(Q))]; push(sweep(Q,w,.0036,ora,3,12,tuple(s),60),lambda p,q:q*.0005*fbm(p,90,i,3)); push(sweep([q+Vector((0,0,.0018)) for q in Q],[x*.9 for x in w],.0024,orp,3,12,tuple(s),60),lambda p,q:q*.0010*fbm(p,150,i,3))
def apric(at=(0,0,0),rot=(0,0,0),s=1.,sd=0): # half an apricot, dried: it folds in on itself
    def f(u,v): a=TAU*u; q=.0158*(1+.10*sn(2*a+sd)+.030*sn(3*a+sd*2.)+.025*sn(7*a))*v; x,y=q*cs(a),q*.86*sn(a); r_=v; w=abs(fbm((x,y,sd),150,sd,3)); return (x*s,y*s,(.0042*math.exp(-((r_-.80)/.24)**2)-.0016*math.exp(-(r_/.40)**2)+.0036*w*r_+.0016*sn(2*a+1)*r_)*s)
    return grid(f,34,11,apr2,cu=True,at=at,rot=rot,smooth=70,two=.0032*s)
D('apricot',320)(lambda:apric(sd=6))
# ---------------------------------------------------------------- baked
def donut2(x=False):
    R_,r0=.0295,.0178; o=push(grid(lambda u,v:((R_+r0*cs(TAU*v))*cs(TAU*u),(R_+r0*cs(TAU*v))*sn(TAU*u),r0*.86*sn(TAU*v)),64,26,dou2,cu=True,cv=True,smooth=80),lambda p,n:n*(.0010*fbm(p,40,3,3)+.0004*fbm(p,150,5,2))); wav=lambda u:.055*sn(TAU*u*7)+.040*sn(TAU*u*11+1)+.03*sn(TAU*u*3+2)
    def ice(u,v): w=min(1,v/.72); d=min(w,1-w); return (pi*(-.02-wav(u)+(1.04+2*wav(u))*w),r0+.0008+.0021*min(1,d*10+.05)+.0009*math.exp(-(d/.06)**2)) if v<=.72 else (pi*(1.02+wav(u)-(1.04+2*wav(u))*(v-.72)/.28),r0-.0012)
    i_=push(grid(lambda u,v:(lambda a,b,q:((R_+q*cs(b))*cs(a),(R_+q*cs(b))*sn(a),q*.86*sn(b)+.0004))(TAU*u,*ice(u,v)),88,34,ici2,cu=True,cv=True,smooth=80),lambda p,n:n*.0006*fbm(p,45,6,2)); C_=Vector((.050,-.012,.002)); q=.0265
    if x: eaten(o,C_,q,crumbm,3); eaten(i_,C_,q+.0006,M('icin',lambda k:(k.mix(k.noise(60,4),(236,136,164),(250,184,202)),.35,[(k.noise(200,4),.3,.0006)])),3,.0005)
    g=RNG(3)
    for i in range(72):
        a,b=TAU*g.random(),.40+2.3*g.random(); r1=r0+.0030; p=Vector(((R_+r1*cs(b))*cs(a),(R_+r1*cs(b))*sn(a),r1*.86*sn(b)+.0006)); th=Vector((-sn(a),cs(a),0)); ph=Vector((-sn(b)*cs(a),-sn(b)*sn(a),cs(b))); d=(th*cs(i*1.7)+ph*sn(i*1.7))*.0030
        if x and (p-C_).length<q+.003: continue
        caps_(p-d,p+d,.00085,spr[i%4])
D('donut',512)(lambda:donut2()); D('donut_x',576)(lambda:donut2(True))
def muffin2(b=False):
    gear([(0,-.030),(.0210,-.030),(.0222,-.0292),(.0226,-.027),(.0262,-.012),(.0300,.0030),(.0304,.0046),(.0296,.0044)],cup2,40,.0019,z=(-.029,.0045),smooth=20); N_=(84,44)
    def f(u,v): a,t=TAU*u,2.02*max(.0001,1-v); d=(cs(a)*sn(t),sn(a)*sn(t),cs(t)); q=.0352*sn(t)**.8+.0026*fbm(d,1.7,3,3); cr=abs(nz((d[0]*2.6,d[1]*2.6,d[2]*2.6),1.,9)); return (q*cs(a),q*sn(a),.0020+.0262*cs(t)+.0026*fbm(d,3.6,5,3)+.0015*fbm(d,14.,7,3)-.0030*math.exp(-(cr/.055)**2)*(t<1.5))
    o=grid(f,N_[0],N_[1],muf2,cu=True,smooth=80); g=RNG(5); C_=Vector((.034,-.014,.0305)); q=.0228; top=lambda x,y:.0020+.0262*math.sqrt(max(0,1-(x*x+y*y)/.00124))-.0006; pts=[(lambda r_,a:(r_*cs(a),r_*sn(a)))(.0285*math.sqrt((i+.6)/12),i*2.4+.4) for i in range(12)]
    for i,(x,y) in enumerate(pts):
        p=(x,y,top(x,y)-.0006)
        if b and (Vector(p)-C_).length<q+.0085: continue
        push(blob(p,(.0050,.0050,.0044),ber2,i,0,3),lambda w,n:n*.0005*fbm(w,260,i,3))
    for i in range(70):
        r_,a=.030*math.sqrt(g.random()),i*2.4; p=Vector((r_*cs(a),r_*sn(a),top(r_*cs(a),r_*sn(a))+.0016))
        if b and (p-C_).length<q+.002: continue
        crystal(tuple(p),.0011,sug,g)
    if b:
        eaten(o,C_,q,crumbm,2,.0016)
        for i,d_ in enumerate(((-.75,.30,-.28),(-.42,.80,-.45),(-.80,-.12,-.75),(-.55,.55,-.95),(-.60,-.40,-.10))): d=Vector(d_).normalized(); blob(tuple(C_+d*(q+.0030)),(.0044,.0040,.0038),ber2,i,0,3); push(PARTS[-1],lambda w,n:n*.0006*fbm(w,260,i,3))
D('muffin',512)(lambda:muffin2()); D('muffin_x',576)(lambda:muffin2(True))
BPS=curve([(x,y,0) for x,y in BP],3,True)
def slice2(at,rot=(0,0,0),h=.0118,sd=0,m=brd2,cr=True,nv=12):
    Q=[(p.x*.965,p.y*.965) for p in BPS]; n=len(Q); R_=Euler([math.radians(a) for a in rot]).to_matrix(); g=RNG(sd+5); H=[(g.normal()*.022,g.normal()*.020,.0012+.0022*g.random(),.0006+.0014*g.random()) for _ in range(26)]
    for s in (-1,1): grid(lambda u,v,s=s:(lambda q,v2:(lambda x,y:(x,y,s*(h/2-.0008*(v2>.97)+.00055*fbm((x,y,s),120,sd,3)-sum(d*math.exp(-((x-X)**2+(y-Y)**2)/(w*w)) for X,Y,w,d in H))))(q[0]*v2,q[1]*v2))(Q[round(u*n)%n],v),n,nv,m,cu=True,at=at,rot=rot,smooth=70)
    if cr: push(sweep([R_@Vector((x*1.018,y*1.018,0))+Vector(at) for x,y in Q+Q[:1]],h*1.03,.0042,cru2,4,8,tuple(R_@Vector((0,0,1))),55,False),lambda p,q:q*.0006*fbm(p,150,sd,3))
D('slice',512)(lambda:(slice2((0,0,0),nv=18),[blob((x,y,.0062),(.0011,.0009,.0006),cru2 if i%2 else brd2,i,0,1) for i,(x,y) in enumerate(((.02,.01),(-.03,-.02),(.005,-.034),(-.012,.03),(.036,-.03)))]))
def bread2(op):
    m=label('bread',.22,film=True); L0=.150 if op else .196; x0=-.022 if op else 0; Q=[(p.x,p.y) for p in BPS]; N=len(Q); X=list(np.linspace(-1,.94,40))+([1.0] if op else [.985,1.02,1.05,1.08,1.12,1.16,1.22,1.28,1.34]); K=[min(1,.55+.9*math.sqrt(max(0,(x+1)/.14))) if x<-.86 else 1. for x in X]; 
    if not op: K[-9:]=[.90,.66,.44,.24,.13,.12,.22,.34,.44]
    else: K[-1]=1.03
    lab=lambda u,v,p:((p[0]-x0)/L0+.5,(p[2]/.098+.5) if p[1]<-.030 and abs(p[2])<.046 else .012)
    def f(u,v): i=round(v*(len(X)-1)); q=Q[round(u*N)%N]; k=K[i]*1.03; x=X[i]; rib=.0011*abs(sn((x*L0/2)*pi/.0125))*(abs(x)<.9); g_=(1+.10*sn(u*TAU*9+i)*(x>1.0)); return (x0+x*L0/2+.003*sn(u*TAU*4)*(x>1.2),q[0]*(k-rib/.05)*g_,q[1]*(k-rib/.05)*g_)
    o=grid(f,N,len(X)-1,m,cu=True,lab=lab,smooth=70,flip=not op); push(o,lambda p,nn:nn*(.0016*fbm(p,38,6,3)+.0011*(1-abs(fbm((p.x*.5,p.y,p.z),70,8,3))*3)*(abs(fbm(p,20,3,2))>.15))); extr([(q[0]*.562,q[1]*.562) for q in Q],.0012,m,0,(x0-L0/2+.0004,0,0),(90,0,90),1,lab=lambda bm,uv:[setattr(l[uv],'uv',(.52+l.vert.co.x/L0,.012)) for f in bm.faces for l in f.loops])
    if op: [slice2((x0+L0/2-.004+i*.0125,0,.0015*(i%2)),(90,1.5*(i%3-1),90),sd=i,nv=12 if i==2 else 3) for i in range(3)]; [peel((x0+L0/2,.047*cs(a),.044*sn(a)),.022+.010*(i%3),.026,(math.degrees(a)-90,-30-12*(i%2),0),m,i) for i,a in enumerate(np.arange(10)*.6283)]
    else: [tube([(L0/2*1.14+q*.0016,.0072*cs(a),.0072*sn(a)) for a in np.linspace(0,TAU*1.1,18)],.0010,redl,6,0) for q in (0,1)]; [sweep([(L0/2*1.14,.007*s,.003),(L0/2*1.14+.004*s,.014*s,.008),(L0/2*1.14+.002,.019*s,.016)],.0028,.0007,redl,6,6) for s in (-1,1)]
D('bread',640)(lambda:bread2(False)); D('open_bread',640)(lambda:bread2(True))
# ---------------------------------------------------------------- the sandwich
EW2=wet('eggw2',(244,240,226),(254,252,244),60.,.18,.3); EY2=M('eggy2',lambda k:(k.mix(k.ramp(k.noise(140,5),.3,.7),(232,158,24),(252,206,76)),.6,[(k.noise(190,6),1.,.0016)])); MAY=wet('may2',(244,224,150),(252,242,200),80.,.20,.7); tri=lambda k:[(-.062*k,-.031*k),(.062*k,-.031*k),(0,.031*k)]
def wedge2(film=False):
    b=brdf if film else brd2
    for y in (-.0130,.0130):
        for s in (-1,1): push(grid(lambda u,v,s=s:(lambda x,z:(x,y+s*(.0060+.0006*fbm((x,z,y),150,int(s)+3,3)),z))((u-.5)*.118*(1-v)*.985,-.0300+.0585*v),30,18,b,smooth=70),lambda p,n:n*-.0010*max(0,nz(p,330,int(y*999)))**1.5)
        push(grid(lambda u,v:((u-.5)*.118,y+(v-.5)*.0120,-.0302+.0006*fbm((u*30,v*4,y),2.,3,3)),44,5,b,smooth=70),lambda p,n:n*-.0012*max(0,nz(p,330,7))**1.5); [push(sweep([(s*.0605*(1-t),y,-.0302+.0600*t) for t in np.linspace(0,1,14)],.0128,.0042,cru2 if not film else M('cruf',lambda k:(k.mix(k.ramp(k.noise(36,6),.3,.7),(128,68,26),(196,124,58)),.16,[(k.noise(130,5),.3,.0010)])),4,10,(0,1,0),50),lambda p,n:n*.0006*fbm(p,150,3,3)) for s in (-1,1)]
    extr(tri(.93),.0118,MAY,.002,(0,0,0),(90,0,0),2); g=RNG(9)
    def rim(t,q): return (-.057+.114*t,-.0300) if q<4 else ((.057*(1-t),-.0296+.057*t) if q==4 else (-.057*(1-t),-.0296+.057*t))
    for i in range(64): # chopped egg, pressed to the edge by the bread
        x,z=rim(g.random(),i%6); y=(g.random()-.5)*.0098; p=(x,y,z+(.0006-.0016*g.random() if i%6<4 else 0))
        if i%5<2: push(blob(p,(.0030+.0016*g.random(),.0024,.0026),EY2,i,0,2),lambda w,n:n*.0008*fbm(w,300,i,2))
        else: box(.0052*(.6+.9*g.random()),.0040,.0044*(.6+.7*g.random()),p,EW2,.0010,(g.random()*70,g.random()*70,g.random()*90),2)
    for i in range(18): t=g.random(); x=-.050+.100*t; y=(g.random()-.5)*.011; e=(x+.003*g.normal(),y+.0015*g.normal(),-.0314-.0010*g.random()); tube([(x,y,-.0288),(x+.002*g.normal(),y,-.0302),e],.00045,cel,4,0); [blob((e[0]+.0013*q,e[1],e[2]),(.0015,.0010,.0010),lett,i,0,1) for q in (-1,1)]
    [grid(lambda u,v,i=i,q=q:((-.055+i*.0115)+.018*u+.002*sn(u*9+i),q*.0056+.0030*sn(u*16+i*2)*v,-.0285-.0030*v+.0008*sn(u*13+i)),12,5,lett) for i in range(10) for q in (-1,1)]
def sleeve(h0): # the printed paper round its foot
    m=label('sandw',.34,.22); q=(h0+.0341)/.062; x1=.0712*(1-q*.96); w=.0545; lb=lambda u,v,p:((p[0]*s_[0])/.1424+.5,.700+.300*(p[2]+.0341)/(h0+.0341)); s_=[1]
    for s in (1,-1): s_[0]=-s; push(grid(lambda u,v,s=s:(lambda z:((u-.5)*2*(.0712-(.0712-x1)*v),s*w/2,z))(-.0341+(h0+.0341)*v),18,6,m,lab=lb,smooth=60),lambda p,n:n*.0006*fbm(p,60,4,3)); grid(lambda u,v,s=s:(s*(.0712-(.0712-x1)*v),(u-.5)*w,-.0341+(h0+.0341)*v),8,6,m,lab=lambda u,v,p:(.03+.12*u,.700+.300*v),smooth=60)
    grid(lambda u,v:((u-.5)*.1424,(v-.5)*w,-.0343),12,6,m,lab=lambda u,v,p:(1-u,.02+.60*v),smooth=60)
@D('sandw',640)
def _(): # wrapped tight: one sees the bread through the film
    wedge2(True); sleeve(-.0115); fl=M('filme',lambda k:((226,230,226),.08,[(k.noise(70,4),.6,.0020)])); [sweep([(s*.0695*(1-t),y,-.0330+.0675*t) for t in np.linspace(0,1,8)],.0011,.0011,fl,2,6) for s in (-1,1) for y in (-.0262,.0262)]; push(grid(lambda u,v:((v-.5)*.008+.001*sn(u*40),(u-.5)*.052,.0345+.0065*abs(v-.5)*2),26,4,fl,two=.0004),lambda p,n:n*.0008*fbm(p,160,3,2)); st=label('sandw',.25,.12); grid(lambda u,v:((u-.5)*.030,-.0206,.0020+(v-.5)*.016),2,2,st,lab=lambda u,v,p:(.36+.28*u,.06+.22*v),two=.0003)
@D('open_sandw',704)
def _(): wedge2(); sleeve(-.0125)
# ---------------------------------------------------------------- pizza and cheese
def pizza2(b=False):
    A=.60; R_=.165; x0=.085; r_=.064 if b else .004; rin=lambda a:r_+((.0075*abs(sn(a*13+.5))+.002*sn(a*40)) if b else 0); pt=lambda q,a,z:(q*cs(a)-x0,q*sn(a),z); cb=M('pzd',lambda k:(k.mix(k.ramp(k.noise(60,6),.3,.7),(206,150,82),(240,204,142)),.85,[(k.noise(170,6),.8,.0016),(k.vor(240),.5,.0012)]))
    grid(lambda u,v:pt(rin((u-.5)*A)+(R_-rin((u-.5)*A))*v,(u-.5)*A,-.0032+.0006*fbm((u*9,v*9,0),1,3,3)),24,26,M('pzb',lambda k:(k.mix(k.ramp(k.noise(44,5),.48,.64),(218,172,104),(120,70,30)),.9,[(k.noise(120,5),.5,.0012)])),smooth=70)
    for s in (-1,1): push(grid(lambda u,v,s=s:pt(rin(s*A/2)+(R_-rin(s*A/2))*u,s*A/2,-.0032+.0066*v),60,4,cb,smooth=70),lambda p,n:n*(.0009*fbm(p,220,int(s)+4,3)-.0012*max(0,nz(p,260,2))))
    push(grid(lambda u,v:pt(rin((u-.5)*A),(u-.5)*A,-.0032+.0066*v),30,4,crumbm if b else cb,smooth=70),lambda p,n:n*.0009*fbm(p,240,4,3)); hz=lambda x,y:.0046+.0026*fbm((x,y,1),46,4,4)+.0010*fbm((x,y,2),150,6,2)
    def ch(u,v): a=(u-.5)*A*1.02; q=rin(a)+(R_-.0125-rin(a))*v; e=max(0,abs(u-.5)*2-.94)/.06; dr=max(0,nz((v*17,u>.5,3),1.,5))*1.8; x,y,_=pt(q,a*(1+.018*e*dr),0); return (x,y,hz(x,y)*(1-.25*e)-.0062*e*dr)
    grid(ch,46,56,piz,smooth=75); push(sweep([pt(R_+.001*sn(i*1.3),a,.0038+.0006*sn(i*.5)) for i,a in enumerate(np.linspace(-A/2-.01,A/2+.01,40))],[.0205+.0016*fbm((i*.16,0,0),1,3,2) for i in range(40)],[.0180+.0018*fbm((i*.16,4,0),1,5,2) for i in range(40)],pcr,2,18,(0,0,1),75),lambda p,n:n*(.0014*fbm(p,70,3,3)+.0026*max(0,nz(p,70,6))**1.5))
    g=RNG(4); pos=[(.139,.13),(.126,-.17),(.101,.045),(.084,-.085),(.060,.055),(.143,-.03)]
    for i,(q,a) in enumerate(pos):
        if b and q<.092: continue
        x,y,_=pt(q,a,0); z=hz(x,y)+.0010; w=.0140 if q>.07 else .0115; sd=i; o=grid(lambda u,v:(lambda r1,t:(r1*cs(t),r1*sn(t),.0024*(v**4)*(1+.5*sn(2*t+sd))-.0002+.0004*fbm((r1*cs(t),r1*sn(t),sd),220,sd,2)))(w*v*(1+.03*sn(5*TAU*u+sd)),TAU*u),34,9,pep2,cu=True,at=(x,y,z),rot=(4*sn(sd*3.),4*cs(sd*2.),0),smooth=70,two=.0015); sweep([(x+w*1.005*(1+.03*sn(5*t+sd))*cs(t),y+w*1.005*(1+.03*sn(5*t+sd))*sn(t),z+.0024*(1+.5*sn(2*t+sd))-.0005) for t in np.linspace(0,TAU,40)],.0009,.0011,pepc,2,6,None,70,False); [disc(.0015+.0012*g.random(),z+.0007,oil,10,2,.0002,i,(x+(g.random()-.5)*w,y+(g.random()-.5)*w,0)) for _ in range(4)]
    for i in range(7): # lumps of cheese that did not quite melt
        q,a=.050+.095*((i*.618)%1),(((i*.381)%1)-.5)*A*.8
        if b and q<.085: continue
        x,y,_=pt(q,a,0); push(blob((x,y,hz(x,y)+.0004),(.0078,.0062,.0013),mozw,i,0,3,(0,0,i*50)),lambda p,n:n*.0008*fbm(p,160,i,3))
    for i in range(9): # olives
        q,a=.052+.092*((i*.732)%1),(((i*.455+.2)%1)-.5)*A*.84
        if b and q<.085 or any(math.hypot(q*cs(a)-Q*cs(B),q*sn(a)-Q*sn(B))<.0165 for Q,B in pos): continue
        x,y,_=pt(q,a,0); grid(lambda u,v:((.0038+.0014*cs(TAU*v))*cs(TAU*u),(.0038+.0014*cs(TAU*v))*sn(TAU*u),.0013*sn(TAU*v)),16,8,oliv,cu=True,cv=True,at=(x,y,hz(x,y)+.0012),rot=(g.normal()*14,g.normal()*14,0),smooth=80)
    for i in range(70):
        q,a=r_+.006+(R_-.022-r_)*g.random()**.7,(g.random()-.5)*A*.92; x,y,_=pt(q,a,0); box(.0018*(.5+g.random()),.0008,.0003,(x,y,hz(x,y)+.0013),herb,0,(g.normal()*20,g.normal()*20,g.random()*180),1)
D('pizza',768)(lambda:pizza2()); D('pizza_x',704)(lambda:pizza2(True))
def cheese2(b=False):
    A,R_,H=.62,.092,.0210; rin=lambda a:(.030+.0060*abs(sn((a/A+.5)*11*1.35+.3))+.0016*sn(a*60)) if b else .0008; P=lambda q,a,z:Vector((q*cs(a)-.052,q*sn(a),z)); g=RNG(11)
    for s in (-1,1):
        a=s*A/2; n=Vector((-sn(a)*s,cs(a)*s,0)); Hs=[(.022+.064*g.random(),(g.random()-.5)*.034,.0022+.0050*g.random()**2) for _ in range(13)]
        def f(u,v): q=rin(a)+(R_-.0016-rin(a))*u; z=(v-.5)*2*H; d=0
            # a hole is a ball that was cut
            
        def f(u,v,a=a,n=n,Hs=Hs,s=s): q=rin(a)+(R_-.0016-rin(a))*u; z=(v-.5)*2*H; d=max([r_*1.15*max(0,1-math.hypot(q-X,z-Z)/r_)**.72*(1+.6*math.hypot(q-X,z-Z)/r_) for X,Z,r_ in Hs]+[0]); return tuple(P(q,a,z)-n*(d-.0003*fbm((q,z,s),160,3,3)))
        grid(f,80,38,chw,smooth=80)
    grid(lambda u,v:tuple(P(rin((u-.5)*A)+.0005*fbm((u*20,v*9,0),1.,3,3),(u-.5)*A,(v-.5)*2*H)),40,20,chw,smooth=70)
    ca=[(u-.5)*A for u in np.linspace(0,1,26)]
    for s in (-1,1):
        push(grid(lambda u,v:tuple(P((rin((u-.5)*A)+(.0016 if b else .0030)+.0016*sn(u*50)*(not b))*(1-v)+(R_+.0008)*v,(u-.5)*A*.992,s*(H+.0019))),40,22,waxr if s>0 else waxd,lab=lambda u,v,p:((p[0]+.052)/.10*.9+.05,p[1]/.10+.5),smooth=60,two=.0018),lambda p,n:n*.0007*fbm(p,60,int(s)+4,3))
    push(grid(lambda u,v:tuple(P(R_+.0006+.0014*(1-(2*v-1)**4),(u-.5)*A,(v-.5)*2*(H+.0016))),40,16,waxd,smooth=70),lambda p,n:n*(.0009*fbm(p,70,5,3))); [sweep([tuple(P(R_*t,s*A/2,z*(H+.0008)+.0006*sn(t*40))) for t in np.linspace(.42 if b else .06,1,16)],.0022,.0024,waxd,2,6) for s in (-1,1) for z in (-1,1)]; [push(sweep([tuple(P(R_-.0002,s*(A/2-.004),z*(H+.0010))) for z in np.linspace(-1,1,12)],.0052,.0034,waxd,3,8),lambda p,n:n*.0005*fbm(p,160,int(s)+3,3)) for s in (-1,1)]
    for i in range(5): a=(i/4-.5)*A*.8; sweep([tuple(P(R_+.0022,a,H*(1-.0))),tuple(P(R_+.0030,a+.01,H*(.35-.3*sn(i*2.)))),tuple(P(R_+.0026,a+.008,H*(.1-.4*sn(i*2.))))],[.0060,.0040,.0046],[.0016,.0022,.0026],waxd,2,8)
D('cheese',576)(lambda:cheese2()); D('cheese_x',576)(lambda:cheese2(True))
# ---------------------------------------------------------------- crisp things
def cracker3(at=(0,0,0),rot=(0,0,0),s=1.,sd=0,n=26,salt=True):
    g=RNG(sd+3); hl=[(x,y) for x in (-.0155,0,.0155) for y in (-.0155,0,.0155)]+[(x,y) for x in (-.0078,.0078) for y in (-.0078,.0078)]; bl=[((g.random()-.5)*.040,(g.random()-.5)*.040,.0022+.0026*g.random(),.0006+.0010*g.random()) for _ in range(22)]; h=.0240
    def f(u,v,t): x,y=(u-.5)*2*h,(v-.5)*2*h; e=max(abs(x),abs(y))/h; w=1+.022*sn((x if abs(y)>abs(x) else y)*2100)*(e>.97); z=.0021*(1-max(0,(e-.90)/.10)**2*.75)+.0007*fbm((x,y,t),70,sd,3)+sum(d*math.exp(-((x-X)**2+(y-Y)**2)/(q*q)) for X,Y,q,d in bl)*(1 if t>0 else .4)-.0022*max([math.exp(-((x-X)**2+(y-Y)**2)/.0000011) for X,Y in hl]); return (x*w*s,y*w*s,t*max(.0002,z)*s+.0007*s*sn(x*60+sd))
    for t in (1,-1): grid(lambda u,v:f(u,v,t),n,n,crk2,at=at,rot=rot,smooth=75)
    if salt: R9=Euler([math.radians(a) for a in rot]).to_matrix(); [crystal(tuple(R9@Vector(((g.random()-.5)*.040*s,(g.random()-.5)*.040*s,.0030*s))+Vector(at)),.0009*s,sal2,g) for _ in range(20)]
D('cracker',448)(lambda:cracker3(n=46))
def boxflaps(W,Dp,Hh,m,s1=34,s2=64): # the top of a card box, torn open
    push(box(W-.003,.0010,.030,(0,-(Dp/2+sn(math.radians(s1))*.015),Hh/2+cs(math.radians(s1))*.015),cardm,.0003,(s1,0,0)),lambda p,n:n*0); cuts(PARTS[-1],3); push(PARTS[-1],lambda p,n:Vector((0,.0012*fbm(p,70,2,3),0))); push(cuts(box(W-.003,.0010,.030,(0,(Dp/2+sn(math.radians(s2))*.015),Hh/2+cs(math.radians(s2))*.015),cardm,.0003,(-s2,0,0)),3),lambda p,n:Vector((0,.0014*fbm(p,70,3,3),0))); [push(cuts(box(.0010,Dp-.010,.026,(s*(W/2+.009),0,Hh/2+.009),cardm,.0003,(0,s*42,0)),3),lambda p,n:Vector((.0010*fbm(p,80,3,3),0,0))) for s in (-1,1)]; [extr(torn(.010,.004,i,16,.3),.0005,cardm,0,((i-2.5)*.018,-Dp/2-.0004,Hh/2-.002),(90,0,0)) for i in range(6)]
@D('crackers',640)
def _():
    m=label('crackers',.62,.24); o=box(.13,.062,.188,(0,0,0),m,.0016,lab=cracker_uv); [box(.1284,h,.0009,(0,y,s*z),m,.0003,(s*a,0,0),1,lab=lambda bm,uv:[setattr(l[uv],'uv',(.05+.5*(l.vert.co.x/.13+.5),.02)) for f in bm.faces for l in f.loops]) for h,y,z,a,s in ((.040,-.0105,.0948,0,1),(.034,.0135,.0957,1.2,1),(.040,-.0105,.0948,0,-1),(.034,.0135,.0957,1.2,-1))]; extr([(-.016,-.007),(.016,-.007),(.014,.004),(.006,.0085),(-.006,.0085),(-.014,.004)],.0008,cardm,.0002,(0,.0020,.0966)); [box(.0026,.0005,.0003,(-.060+i*.0052,-.0305,.0948),darkm,0) for i in range(24)]; dots(.020,.024,.0964,RNG(4),30); push(box(.030,.0300,.0004,(-.045,.0135,.0962),M('tape_',lambda k:((206,186,136),.12,[(k.noise(90,4),.5,.0010)])),0),lambda p,n:n*0)
@D('open_crackers',704)
def _():
    W,Dp,Hh=.13,.062,.188; m=label('crackers',.62,.24)
    for x,y,sx,sy in ((0,-Dp/2,W,.0012),(0,Dp/2,W,.0012),(-W/2,0,.0012,Dp),(W/2,0,.0012,Dp)): box(sx,sy,Hh,(x,y,0),m,.0004,lab=lambda bm,uv,x=x,y=y:[setattr(l[uv],'uv',(((l.vert.co.x*(1 if y<0 else -1))/.13+.5)*.664,l.vert.co.z/.19+.5) if x==0 else (.67+(l.vert.co.y/.062+.5)*.33,l.vert.co.z/.19+.5)) for f in bm.faces for l in f.loops])
    box(W-.002,Dp-.002,.0012,(0,0,.030),cardm,.0003); box(W-.0006,Dp-.0006,.0012,(0,0,-Hh/2+.0008),cardm,.0003); boxflaps(W,Dp,Hh,m); wp=M('waxp2',lambda k:(k.mix(k.noise(40,4),(224,214,186),(244,238,220)),.28,[(k.noise(60,6,None,.6,1.),1.,.0030)]))
    for i,(x,op) in enumerate(((-.0315,0),(.0315,1))): # two stacks in waxed paper, one of them torn open
        z1=.084 if op else .088; push(grid(lambda u,v:(x+.0272*sg(cs(TAU*u),.28)*(1-(0 if op else .55)*max(0,v-.9)/.1),.0262*sg(sn(TAU*u),.28)*(1-(0 if op else .75)*max(0,v-.9)/.1),.034+(z1-.034)*v+(.004*sn(u*60) if op and v>.95 else 0)),44,14,wp,cu=True,smooth=50),lambda p,n:n*.0012*fbm(p,90,i,3)); [cracker3((x+.0008*(q%2),.0006*(q%3),.060+q*.0050),(1.5*(q%3-1),2*(q%2),3*(q%3)),1.,q,16 if q<6 else 26,q==6) for q in range(7)] if op else push(grid(lambda u,v:(x+.0122*sg(cs(TAU*u),.28)*(1-v*.9),.0066*sg(sn(TAU*u),.28)*(1-v*.5),.088+.006*v),24,3,wp,cu=True,smooth=40),lambda p,n:n*.0016*fbm(p,160,i,3))
    g=RNG(2); [blob(((g.random()-.5)*.11,(g.random()-.5)*.045,.0335),(.0014,.0012,.0009),crk2,i,0,1) for i in range(14)]
def chip3(at,rot,s_=1.,sd=0,nu=34,nv=9,salt=12):
    g=RNG(sd+40); B=[(g.normal()*.010,g.normal()*.010,.0026+.0035*g.random(),.0012+.0018*g.random(),1 if g.random()<.65 else -1) for _ in range(12)]; b1,b2=7.5+5*g.random(),3+6*g.random(); ph=g.random()*2
    def f(u,v): a=TAU*u; q=.0245*(1+.30*abs(cs(1.5*a+.785))**2.2)*(1+.035*sn(a*9+sd)+.022*sn(a*17+ph)+.014*sn(a*29+ph))*v; x,y=q*cs(a),q*sn(a); return (x*s_,y*s_,(b1*x*x-b2*y*y+sum(h*d*math.exp(-((x-X)**2+(y-Y)**2)/(w*w)) for X,Y,w,h,d in B)+.0009*sn(x*260+ph)+.0004*fbm((x,y,sd),200,sd,2))*s_)
    grid(f,nu,nv,chp2,cu=True,at=at,rot=rot,smooth=75,two=.0012*s_); R9=Euler([math.radians(a) for a in rot]).to_matrix()
    for i in range(salt): a,v=g.random(),.85*math.sqrt(g.random()); p=Vector(f(a,v)); crystal(tuple(R9@(p+Vector((0,0,.0016*s_)))+Vector(at)),.0008,sal2,g)
D('chip',448)(lambda:chip3((0,0,0),(0,0,0),1.,3,48,15,26))
cks=M('cks',lambda k:(k.mix(k.m('MULTIPLY',k.ramp(k.edge(.0030,.9992,.80),0,1),.85),k.mix(k.ramp(k.noise(90,6),.32,.68),(222,172,92),(242,206,132)),(150,86,34)),.86,[(k.noise(250,6),.6,.0010)]))
def cookie3(at=(0,0,0),rot=(0,0,0),s=1.,sd=0,nu=72,single=False,ph=0.): # pressed: a scalloped edge, a ring, and a flower of eight
    pf=[(0,-.0036),(.0238,-.0036),(.0262,-.0022),(.0268,.0002),(.0258,.0024),(.0240,.0036)]+[(.0240-.0240*i/20,None) for i in range(1,21)]
    def f(u,v):
        i=round(v*(len(pf)-1)); q,z=pf[i]; a=TAU*u; w=1+.040*cs(20*a+ph*20)*(q>.0225); 
        if z is None: z=.0036-.0011*math.exp(-((q-.0205)/.0008)**2)-.0009*math.exp(-((q-.0052)/.0007)**2)-.0012*max(0,cs(8*a+ph*8))**3*math.exp(-((q-.0125)/.0042)**2)
        x,y=q*w*cs(a),q*w*sn(a); return (x*s,y*s,(z+.0005*fbm((x,y,z),90,sd,3))*s)
    grid(f,nu,len(pf)-1,cko if single else cks,cu=True,at=at,rot=rot,smooth=50)
@D('cookie',448)
def _(): cookie3(single=True); g=RNG(8); [crystal((.0225*math.sqrt(g.random())*cs(i*2.4),.0225*math.sqrt(g.random())*sn(i*2.4),.0038),.0012,sug,g) for i in range(54)]; [blob((.0268*cs(a),.0268*sn(a),-.0030),(.0009,.0008,.0007),ckm,i,0,1) for i,a in enumerate((.4,1.9,4.4))]
def pretz(at=(0,0,0),rot=(0,0,0),s=1.,sd=0,hi=False):
    P=[Vector(p)*s for p in ((-.0085,-.0200,.0022),(-.0030,-.0060,.0030),(.0110,.0080,.0),(.0215,.0090,0),(.0245,-.0030,0),(.0170,-.0165,0),(0,-.0215,-.0010),(-.0170,-.0165,0),(-.0245,-.0030,0),(-.0215,.0090,0),(-.0110,.0080,0),(.0030,-.0060,-.0026),(.0085,-.0200,.0018))]; P=[Vector((p.x,-p.y,p.z)) for p in P]; R9=Euler([math.radians(a) for a in rot]).to_matrix(); C=[R9@q+Vector(at) for q in curve(P,7 if hi else 4)]; k=len(C); th=[(.0058+.0024*sn(pi*i/(k-1))**1.5)*s for i in range(k)]; push(sweep(C,th,[t*.92 for t in th],pre2,2,14 if hi else 8,None,80),lambda p,n:n*.0004*fbm(p,160,sd,2)); up=R9@Vector((0,0,1)); g=RNG(sd)
    if hi: m0,m1=int(k*.40),int(k*.60); push(sweep([C[i]+up*th[i]*.43 for i in range(m0,m1)],[.0004]+[.0024+.0006*sn(i*1.7) for i in range(m1-m0-2)]+[.0004],.0010,prec,3,6,None,50),lambda p,n:n*.0006*fbm(p,300,2,2))
    [crystal(tuple(C[i_]+R9@Vector((g.normal()*.0013,g.normal()*.0013,0))+up*th[i_]*.47),.0016*s,sal2,g) for i_ in [int(g.integers(3,k-3)) for _ in range(26 if hi else 9)]]
D('pretzel',448)(lambda:pretz(hi=True))
def strip3(at,rot,sd,s=1.,nu=34,nv=10,pp=16): # dried meat is torn with the grain
    g=RNG(sd+2); w0=.024*s; L=.088*s; R9=Euler([math.radians(a) for a in rot]).to_matrix()
    def f(u,v): x=(u-.5)*L; e=abs(u-.5)*2; w=w0*(1+.16*fbm((u*3,sd,0),1.6,sd,3))*(1-.30*max(0,e-.86)/.14); y=(v-.5)*w+.0026*s*sn(u*5+sd); x+=.0050*s*fbm((v*7,sd,e>.5),1.4,sd,3)*max(0,e-.8)/.2*(1 if u>.5 else -1); return (x,y,.0062*s*sn(x*44+sd)+.0030*s*fbm((x*18,y*60,sd),1.,sd,3)+.0012*s*fbm((x*30,y*420,sd),1.,sd+4,2))
    grid(f,nu,nv,jer2,at=at,rot=rot,smooth=60,two=.0036*s); [crystal(tuple(R9@(Vector(f(g.random()*.9+.05,g.random()*.8+.1))+Vector((0,0,.0006)))+Vector(at)),.0013,pepk,g) for _ in range(pp)]; [sweep([R9@Vector(f(e_,v))+Vector(at),R9@(Vector(f(e_,v))+Vector(((.005+.005*g.random())*(1 if e_ else -1),g.normal()*.001,g.normal()*.001)))+Vector(at)],[.0016,.0003],[.0010,.0003],jer2,2,4) for e_ in (0,1) for v in np.linspace(.15,.85,5)]
D('jerkys',512)(lambda:strip3((0,0,0),(0,0,0),3,1.,64,20,40))
# ---------------------------------------------------------------- packets
def pack3(n,L_,W,T,lab,ax='z',e=2.1,taper=.28,sd=1,wr=.0036,rough=.26,hole=False):
    m=label(lab,rough+.16,film=True); packet(L_,W,T,m,ax,e,taper,sd,44,34,wr,.013,zig=.0007)
    push(PARTS[0],lambda p,q:q*(.0010*(1-min(1,abs(fbm((p.x*.6,p.y,p.z),42,sd+4,3))*5))+.0004*fbm(p,160,sd,2)))
D('fruit',576)(lambda:pack3('fruit',.165,.142,.066,'fruit','z',2.2,.26,7,.0034,.30)); D('crisps',576)(lambda:pack3('crisps',.156,.136,.084,'crisps','z',2.1,.30,8,.0040,.22)); D('pretzels',576)(lambda:pack3('pretzels',.156,.136,.070,'pretzels','z',2.1,.28,11,.0038,.24)); D('jerky',576)(lambda:(pack3('jerky',.156,.126,.034,'jerky','z',2.4,.22,5,.0034,.34)))
D('bar',512)(lambda:(pack3('bar',.104,.036,.0195,'bar','x',3.2,.17,3,.0013,.28),sweep([(-.050,.002,-.0101),(0,.0026,-.0106),(.050,.002,-.0101)],.010,.0010,label('bar',.44,film=True),6,8,(0,1,0))))
D('cookies',576)(lambda:(pack3('cookies',.172,.056,.056,'cookies','X',3.4,.10,9,.0013,.24),sweep([(-.082,.0288,.001),(0,.0294,0),(.082,.0288,.001)],.011,.0010,label('cookies',.44,film=True),6,8,(0,0,1))))
def bag3(n,lab,w,h,t,sd,put,bed,cnt,size):
    def go():
        m=label(lab,.40,film=True); packet(h,w,t,m,'z',2.1,.28,sd,48,34,.0036,.013,True,ends=(1,0)); push(PARTS[0],lambda p,q:q*.0009*(1-min(1,abs(fbm((p.x*.6,p.y,p.z),42,sd+4,3))*5))); z=h/2; push(grid(lambda u,v:(w*.468*sg(cs(TAU*u),.9)*(1-.10*v),t*.53*sg(sn(TAU*u),.9)*(1-.10*v),z*.90-h*.24*v+.0022*sn(u*70)*(v<.05)),56,12,foil2,cu=True,smooth=50),lambda p,q:q*-.0018*abs(fbm(p,70,sd,3))); push(grid(lambda u,v:(w*.44*v*sg(cs(TAU*u),.9),t*.48*v*sg(sn(TAU*u),.9),z*.52),26,9,bed,cu=True,smooth=45),lambda p,q:Vector((0,0,.0060*fbm(p,95,sd,3)))); g=RNG(sd); [put(((g.random()-.5)*w*.64,(g.random()-.5)*t*.56,z*(.55+.20*i/cnt)),g,i) for i in range(cnt)]; [peel(((i-1.5)*w*.20,-t*.46*(1-.1*abs(i-1.5)),z*.90),.016+.006*(i%2),.022,(90,-70+12*(i%3),90),m if i%2 else foil2,i+sd) for i in range(4)]
    D(n,size)(go)
bag3('open_crisps','crisps',.134,.168,.078,8,lambda at,g,i:chip3(at,(g.random()*80+30,g.random()*60-30,g.random()*360),.92,i,28,7,6),chp2,14,704)
bag3('open_fruit','fruit',.140,.176,.062,7,lambda at,g,i:(apric(at,(g.random()*80-40,g.random()*80-40,g.random()*360),1.,i) if i%3 else [push(blob((at[0]+g.normal()*.008,at[1]+g.normal()*.004,at[2]+.002),(.0062,.0043,.0040),raisin,i+q,0,3,(g.random()*90,g.random()*90,0)),lambda p,n:n*.0011*fbm(p,260,q,3)) for q in range(3)]),apr2,15,640)
bag3('open_jerky','jerky',.126,.168,.040,5,lambda at,g,i:strip3((at[0],at[1]*.6,at[2]-.016),(g.random()*24-12,76+g.random()*22,90+g.random()*36-18),i,.86,28,9,8),jer2,7,640); bag3('open_pretzels','pretzels',.134,.168,.070,11,lambda at,g,i:pretz(at,(g.random()*70+40,g.random()*50-25,g.random()*360),.95,i),pre2,10,704)
@D('open_cookies',640)
def _():
    m=label('cookies',.44,film=True); packet(.142,.056,.056,m,'X',3.4,.10,9,36,24,.0014,.010,None,uvr=(0,0,.82,1),ends=(1,0)); [setattr(q,'location',(-.022,0,0)) for q in PARTS]; push(grid(lambda u,v:(.050-.030*v,.0265*cs(TAU*u),.0265*sn(TAU*u)),36,4,foil2,cu=True,smooth=50),lambda p,n:n*-.0008*abs(fbm(p,90,2,3)))
    for i in range(5): cookie3((.029+i*.0094,.0008*(i%2),.0006*(i%3)),(3*(i%3)-3,90,4*(i%3)-4),.94,i,60,ph=i*.55)
    for i in range(9): a=i*40; peel((.046,cs(math.radians(a))*.0258,sn(math.radians(a))*.0258),.018+.010*(i%3)/2,.020,(a-90,-26-10*(i%2),0),foil2 if i%2 else m,i)
    g=RNG(4); [blob((.050+.022*g.random(),(g.random()-.5)*.03,-.0262),(.0013,.0011,.0009),ckm,i,0,1) for i in range(8)]
def obar3(n,L0,size):
    def go():
        m=label('bar',.44,film=True); packet(.062,.036,.0195,m,'x',3.2,.26,3,36,22,.0014,.011,None,uvr=(0,0,.55,1),ends=(1,0)); o=[PARTS[-1],PARTS[-2]]; [setattr(q,'location',(-.026,0,0)) for q in o]; oatbar2(-.006,L0+.006,5)
        for i in range(9): a=i*40+20; peel((.004,cs(math.radians(a))*.0160,sn(math.radians(a))*.0092),.018+.009*(i%3)/2,.014,(a,-42-6*(i%3),0),foil2 if i%2 else m,i)
    D(n,size)(go)
obar3('bar_o1',.060,768); obar3('bar_o2',.030,640)
# ---------------------------------------------------------------- tins
D('can_beans',576)(lambda:can3('can_beans',sd=1)); D('can_peaches',576)(lambda:can3('can_peaches',sd=2)); D('can_soup',576)(lambda:can3('can_soup',sd=3)); D('can_ravioli',576)(lambda:can3('can_ravioli',sd=4)); D('can_tuna',576)(lambda:can3('can_tuna',.0430,.036,.0125,sd=5)); D('ration',576)(lambda:can3('ration',.0452,.070,.0215,sd=6,beads=5,rough=.6))
@D('open_beans',640)
def _():
    can3('can_beans',top=False,sd=1); push(fill(.0352,.0384,sau2),lambda p,n:Vector((0,0,.0008*fbm(p,120,3,3)))); smear(.0352,.0395,sau2,3); g=RNG(3)
    for i in range(54): r_,a=.0305*math.sqrt((i%27+.5)/27),i*2.39996+(i//27)*1.1; lay=i//27; push(blob((r_*cs(a),r_*sn(a),.0384+lay*.0030+.0012*g.random()),(.0062,.0041,.0036),bea2,i,.30,2,(g.normal()*16,g.normal()*16,g.random()*360)),lambda p,n:n*.0002*fbm(p,300,i,2))
    for i,(x,y) in enumerate(((.011,-.008),(-.014,.010))): box(.011,.009,.007,(x,y,.0440),pork,.0014,(12,-9,i*50),2)
@D('open_peaches',640)
def _():
    can3('can_peaches',top=False,sd=2); fill(.0352,.0398,syr2,2,.0003); g=RNG(4)
    for i,a in enumerate(list(np.arange(6)*1.0472)+[.3,.3,.3]):
        r_=.0205 if i<6 else 0; o9=(i-7)*.0105*(i>5); at=(r_*cs(a)-o9*sn(.3),r_*sn(a)+o9*cs(.3),.0402+.0010*(i%2)+(.0030+.0012*(i%2) if i>5 else 0)); rt=(-34+g.normal()*9,g.normal()*7,math.degrees(a)+(90 if i<6 else 0)+g.normal()*12); Q=curve([(-.0160,.0046,0),(-.0085,-.0015,.001),(0,-.0038,.0012),(.0085,-.0015,.001),(.0160,.0046,0)],4); k=len(Q); W_=[.002+.0120*sn(pi*j/(k-1))**.7 for j in range(k)]; T_=[.0015+.0080*sn(pi*j/(k-1))**.7 for j in range(k)]; push(sweep(Q,W_,T_,pea2,1.5,16,(0,1,0),80,True,at,rt),lambda p,n:n*.0004*fbm(p,200,i,2)); sweep([q+Vector((0,W_[j]*.43,T_[j]*.10)) for j,q in enumerate(Q)][1:-1],[w*.20 for w in W_[1:-1]],[t*.5 for t in T_[1:-1]],pear,2,6,(0,1,0),80,True,at,rt)
@D('open_soup',704)
def _():
    can3('can_soup',top=False,sd=3); fill(.0352,.0392,bro2,3,.0004); smear(.0352,.0398,bro2,5,.004); g=RNG(5); H=.0398
    def at(i,n,q=.0305,o=0.): r_=q*math.sqrt((i+.5)/n); a=i*2.39996+o; return r_*cs(a),r_*sn(a)
    for i in range(30):
        x,y=at(i,30); z=H+.0022*g.random(); rt=(g.normal()*16,g.normal()*16,g.random()*360); f=i%6
        if f==0: lathe([(0,-.0016),(.0052,-.0016),(.0057,-.0010),(.0057,.0010),(.0052,.0016),(.0024,.0017),(0,.0017)],car2,(x,y,z),rt,20); lathe([(0,.0017),(.0021,.0017),(.0023,.0019),(0,.0021)],carc,(x,y,z),rt,12)
        elif f==1: push(box(.0090,.0086,.0076,(x,y,z),pota,.0016,rt,2),lambda p,n:n*.0006*fbm(p,200,i,2))
        elif f in (2,5): push(blob((x,y,z),(.0040,.0040,.0037),pea3,i,0,3),lambda p,n:n*.0006*fbm(p,190,i,2)-n*.0008*math.exp(-((p.x-x)**2+(p.y-y)**2)/.0000012)*(p.z>z))
        elif f==3: sweep([(-.0062,0,0),(-.002,.0006,.0004),(.002,.0006,.0004),(.0062,0,0)],[.0046,.0052,.0052,.0046],[.0038,.0044,.0044,.0038],cel,2.6,10,None,50,True,(x,y,z),rt)
        else: [blob((x+.0036*cs(b),y+.0036*sn(b),z),(.0029,.0025,.0022),cor2,i,0,2,(0,0,b*57)) for b in (i*1.,i*1.+2.4)]
    [disc(.0012+.0016*g.random(),H-.0003,oil,10,2,0,i,(.031*math.sqrt(g.random())*cs(i*2.4),.031*math.sqrt(g.random())*sn(i*2.4),0)) for i in range(16)]; [box(.0020,.0009,.0003,(*at(i,26,.031,.7),H+.0030),herb,0,(g.normal()*25,g.normal()*25,g.random()*360),1) for i in range(26)]
def chunk(at,s,rot,sd): # a lump of tuna: it comes apart in layers, and one sees where
    o=box(.0215*s,.0140*s,.0095*s,(0,0,0),tun2,.0030*s,(0,0,0),1); cuts(o,5); f=900/s
    def d(p,n): t=(p.x*.94+p.y*.34+260*p.y*p.y*.10)*f*.72; w=abs(((t/pi)%1)-.5)*2; return n*(-.0016*s*max(0,1-w*3.2)+.0024*s*fbm((p.x*60,p.y*130,p.z*130),1.,sd,3))+Vector((0,0,.0014*s*sn(p.x*150/s+sd)))
    push(o,d); o.matrix_world=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4()
@D('open_tuna',704)
def _():
    can3('can_tuna',.0430,.036,.0125,False,5); fill(.0410,.0072,tunj,4,.0003); g=RNG(6)
    for i,(x,y,r_) in enumerate(((-.018,.012,20),(.009,.019,-35),(.022,-.004,80),(.002,-.019,10),(-.021,-.012,-60),(.000,.001,45),(-.004,.030,5),(.029,.016,-20),(-.033,.000,90),(.020,-.024,-40),(-.014,-.029,30))): chunk((x,y,.0082+.0022*(i%3)+(.0022 if i==5 else 0)),1.+.14*sn(i*3.),(g.normal()*14,g.normal()*14,r_),i)
    for i in range(30): r_,a=.0395*math.sqrt(g.random()),i*2.4; w,l=.0016+.0022*g.random(),.0040+.0050*g.random(); push(sweep([(-l/2,0,0),(-l/6,.0004,.0008),(l/6,.0003,.0008),(l/2,0,0)],[w*.5,w,w,w*.4],[.0008,.0014,.0014,.0006],tun2,3,6,None,60,True,(r_*cs(a),r_*sn(a),.0092+.0050*g.random()),(g.normal()*25,g.normal()*25,g.random()*360)),lambda p,n:n*.0004*fbm(p,400,i,2))
def ravi3(at,rot,sd):
    def f(u,v): x,y=2*u-1,2*v-1; m_=max(abs(x),abs(y)); w=1+.045*abs(sn((x if abs(y)>abs(x) else y)*17))*(m_>.96); return (.0122*x*w,.0122*y*w,.0074*max(0,1-(abs(x)/.74)**2.8)*max(0,1-(abs(y)/.74)**2.8)+(.0007*(round((x if abs(y)>abs(x) else y)*13)%2) if m_>.80 else 0)+.0007*fbm((x,y,sd),4,sd,3)+.0016*sn(x*2.2+sd)*m_)
    grid(f,26,26,rvp,smooth=60,two=.0016,at=at,rot=rot)
rvp=M('rvp',lambda k:(k.mix(k.ramp(k.noise(60,5),.52,.64),k.mix(k.ramp(k.noise(44,5),.3,.7),(232,176,84),(250,218,142)),k.mix(k.noise(120,4),(182,54,16),(214,92,32))),.16,[(k.noise(130,5),.35,.0012)]))
@D('open_ravioli',704)
def _():
    can3('can_ravioli',top=False,sd=4); push(fill(.0352,.0390,sau2,6,.0016),lambda p,q:Vector((0,0,.0016*fbm(p,130,3,3)))); smear(.0352,.0400,sau2,8,.008); g=RNG(7); [ravi3((x,y,.0414+.0024*(i%3)),(g.normal()*12,g.normal()*12,r_),i) for i,(x,y,r_) in enumerate(((-.014,.012,10),(.012,.015,50),(.018,-.008,-15),(-.002,-.016,30),(-.020,-.008,70),(.002,.001,20)))]
    for i in range(30): a=i*2.4; r_=.031*math.sqrt(g.random()); blob((r_*cs(a),r_*sn(a),.0420+.0026*g.random()),(.0017,.0014,.0011),M('mince',lambda k:(k.mix(k.noise(200,4),(96,40,20),(150,72,36)),.3,[(k.noise(260,4),.8,.0010)])),i,0,1)
    for i in range(34): a=i*2.4+1; r_=.029*math.sqrt(g.random()); box(.0022,.0012,.0003,(r_*cs(a),r_*sn(a),.0498-.0018*(i%3)),herb if i%3 else mozw,0,(g.normal()*25,g.normal()*25,g.random()*360),1)
_ro=[x for x in m_[j_:k_].split('\n')]; _rs=next(i for i,x in enumerate(_ro) if "@D('open_ration'" in x); exec('\n'.join(_ro[_rs:_rs+5]).replace("@D('open_ration',512)","@D('open_ration',640)").replace("cancut(.0452,.070,40,5); paperl('ration',.0452,-.0215,.0215,lambda p,q:q*0,.62,40)","can3('ration',.0452,.070,.0215,False,6,5,.6)").replace('),44,18,meat','),72,30,meat').replace('cracker_(','cracker3(').replace('.62,q,True)','.62,q,22)'),globals())
# ---------------------------------------------------------------- cups, jars, boxes
def cup3(): lathe([(0,-.0500),(.0285,-.0500),(.0290,-.0520),(.0305,-.0520),(.0312,-.0490),(.0452,.0480),(.0462,.0490),(.0466,.0515),(.0455,.0530),(.0440,.0522),(.0432,.0480)],styr,n=56,smooth=40); push(lathe([(.0322+(.0457-.0322)*t,-.0478+.0934*t) for t in np.linspace(0,1,12)],label('noodles',.42,.22),n=56),lambda p,q:q*.00025*fbm(p,60,3,3)); lathe([(.0464,.0476),(.0469,.0482),(.0464,.0488)],styr,n=56)
def nlid(f,nu,nv,**k): return push(grid(f,nu,nv,nl(),smooth=60,**k),lambda p,n:n*.0009*(fbm(p,70,3,3)))
@D('noodles',576)
def _(): cup3(); push(disc(.0464,.0533,nl(),56,10,.0008,2,lab=flat(.0464)),lambda p,n:Vector((0,0,.0008*fbm(p,90,5,3)-.0010*(math.hypot(p.x,p.y)>.0450)*(1+sn(math.atan2(p.y,p.x)*60))*.5))); extr([(-.009,0),(.009,0),(.0085,.008),(.005,.013),(-.005,.013),(-.0085,.008)],.0006,nl(),0,(0,-.0560,.0530),(-14,0,180)); dots(-.010,.0330,.0541,RNG(2),24)
@D('open_noodles',768)
def _():
    cup3(); fill(.0428,.0402,bro2,3,.0004); g=RNG(8); nd=M('nd3',lambda k:(k.mix(k.ramp(k.noise(90,5),.3,.7),(232,186,92),(252,228,156)),.14,[(k.noise(160,4),.25,.0006)]))
    for i in range(27): # curled in the block they were dried in, and not quite straight again
        a=g.random()*TAU; q=.004+.031*math.sqrt(g.random()); l=1.3+2.2*g.random(); b=g.random()*TAU; f_=11+4*g.random(); z0=.0406+.0070*(i/40); P=[(lambda r_:(r_*cs(a+t),r_*sn(a+t),z0+.0016*sn(t*f_*.7+b)))(min(.0400,q+.0026*sn(t*f_+b))) for t in np.linspace(0,l,int(16*l)+4)]; sweep(P,.0032,.0025,nd,2.6,6,(0,0,1),80)
    Z=.0480
    for i,(a,r_) in enumerate(((.9,.016),(2.15,.020))): # half an egg, yolk up
        x,y=r_*cs(a),r_*sn(a); rt=(7*cs(a),7*sn(a),i*70); lathe([(0,-.0062),(.0060,-.0052),(.0098,-.0020),(.0108,.0010),(.0102,.0022),(.0070,.0024),(0,.0024)],EW2,(x,y,Z+.0016),rt,26); push(lathe([(0,.0036),(.0040,.0033),(.0060,.0024),(.0062,.0020)],EY2,(x,y,Z+.0016),rt,20),lambda p,n:n*.0002*fbm(p,300,2,2))
    [lathe([(.0020,0),(.0034,0),(.0037,.0006),(.0036,.0024),(.0022,.0024),(.0020,0)],cel if i%2 else lett,(q*cs(a),q*sn(a),Z+.0006*(i%3)),(22*sn(a*3),20*cs(a*2),0),16) for i,(a,q) in enumerate(((1.9,.031),(2.4,.018),(2.9,.033),(4.6,.030),(5.0,.016),(5.5,.032),(.1,.033),(1.6,.008),(4.2,.007),(5.9,.024)))]; [lathe([(0,-.0012),(.0044,-.0012),(.0048,0),(.0044,.0012),(.0018,.0013),(0,.0013)],car2,(q*cs(a),q*sn(a),Z),(18*cs(a*3),14,0),16) for a,q in ((.3,.022),(2.7,.027),(5.2,.025),(1.3,.033))]; [blob((q*cs(a),q*sn(a),Z+.0008),(.0029,.0025,.0023),cor2,i,0,2) for i,(a,q) in enumerate(((.55,.030),(2.1,.026),(3.1,.010),(4.9,.034),(5.7,.014),(1.1,.030),(4.4,.022)))]
    [push(box(.0085,.0075,.0042,(q*cs(a),q*sn(a),Z),M('chk2',lambda k:(k.mix(k.noise(120,5),(206,156,104),(240,206,160)),.45,[(k.noise(190,6),.9,.0014)])),.0012,(8,-12,i*47),2),lambda p,n:n*.0005*fbm(p,260,i,2)) for i,(a,q) in enumerate(((2.55,.009),(4.75,.021),(5.95,.009)))]; [disc(.0012+.0018*g.random(),.0410,oil,10,2,0,i,(.040*math.sqrt(g.random())*cs(i*2.4),.040*math.sqrt(g.random())*sn(i*2.4),0)) for i in range(14)]
    nlid(lambda u,v:(lambda x,y:(x,.0440+.030*(1-cs(1.9*y))*.62+.010*y,.0525+.0460*sn(1.9*y)*.9))((u-.5)*.088*math.sqrt(max(.02,1-(2*v-1)**2)),v),26,22,two=.0004,lab=lambda u,v,p:((u-.5)*math.sqrt(max(.02,1-(2*v-1)**2))+.5,1-v)); _l=PARTS[-1]; _l.data.materials.append(tinm); [setattr(p_,'material_index',1) for p_ in _l.data.polygons if p_.normal.y<0]
def jar3(): lathe([(0,-.0505),(.0180,-.0505),(.0240,-.0520),(.0300,-.0520),(.0345,-.0500),(.0358,-.0450),(.0360,-.0420),(.0356,-.0410),(.0356,.0220),(.0360,.0230),(.0358,.0260),(.0345,.0320),(.0318,.0365)],jarg,n=56,smooth=50); lathe([(.0318,.0365)]+[(.0314+.0007*sn(i*1.57),.0370+i*.0010) for i in range(9)]+[(.0314,.0468),(.0296,.0468),(.0294,.0380)],jarg,n=56,smooth=50); push(lathe([(.0362,-.0400+.061*t) for t in np.linspace(0,1,10)],label('pbutter',.34,.28),n=60),lambda p,q:q*.00030*fbm(p,55,4,3))
def jlid3(z): gear([(0,z+.0140),(.0310,z+.0140),(.0338,z+.0128),(.0344,z+.0110),(.0344,z+.0012),(.0348,z+.0006),(.0346,z),(.0330,z),(.0326,z+.0118),(0,z+.0120)][::-1],redl,64,.0009,z=(z+.0010,z+.0111)); [lathe([(q-.0007,z+.01402),(q,z+.0149),(q+.0007,z+.01402)],redl,n=44) for q in (.0236,.0270)]; lathe([(0,z+.0147),(.0100,z+.0146),(.0130,z+.0140)],redl,n=36); dots(-.011,.0185,z+.0142,RNG(9),26)
D('pbutter',576)(lambda:(jar3(),jlid3(.0345))); D('jar_lid',320)(lambda:jlid3(-.007))
@D('open_pbutter',640)
def _():
    jar3(); R0=.0296
    def hh(x,y): q,a=math.hypot(x,y),math.atan2(y,x); w=min(1,q/.010)*min(1,(.030-q)/.005); return .0405+.0026*sn(a+q*300)*w+.0052*math.exp(-(q/.0058)**2)+.0009*fbm((x,y,0),150,3,3)-.0100*math.exp(-(((x*.5+y*.87)-.012)/.0056)**2)*(1/(1+math.exp(-((x*.87-y*.5)+.018)/.0016)))
    grid(lambda u,v:(lambda x,y:(x,y,hh(x,y)))(R0*v*cs(TAU*u),R0*v*sn(TAU*u)),72,30,pbs,cu=True,smooth=80); smear(.0298,.0420,pbs,4,.005); g=RNG(4)
    for i in range(44): x,y=.0265*math.sqrt(g.random())*cs(i*2.4),.0265*math.sqrt(g.random())*sn(i*2.4); push(blob((x,y,hh(x,y)+.0002),(.0027*(.6+.7*g.random()),.0020,.0016),pnu,i,0,2,(g.normal()*25,g.normal()*25,g.random()*360)),lambda p,n:n*.0006*fbm(p,330,i,2))
    sweep([(.0300,-.006,.0466),(.0320,-.006,.0440),(.0324,-.0055,.0400)],[.008,.0060,.0030],[.0014,.0016,.0010],pbs,2,8)
@D('cereal',704)
def _(): m=label('cereal',.55,.22); box(.155,.055,.215,(0,0,0),m,.0016,lab=cer_uv); [box(.153,h,.0009,(0,y,.1078+q),m,.0003,(a,0,0),lab=lambda bm,uv:[setattr(l[uv],'uv',(.8,.98)) for f in bm.faces for l in f.loops]) for h,y,q,a in ((.030,-.010,0,0),(.026,.012,.0009,1.5))]; extr([(-.018,-.007),(.018,-.007),(.016,.004),(.006,.008),(-.006,.008),(-.016,.004)],.0008,cardm,.0002,(0,.0030,.1094)); dots(.030,.018,.1094,RNG(5),30); [box(.0030,.0004,.0003,(-.070+i*.0060,-.0272,.1080),darkm,0) for i in range(24)]
LP=[M('lop%d'%i,lambda k,c=c:(k.mix(k.ramp(k.noise(190,5),.52,.66),c,tuple(min(255,int(v*.45+150)) for v in c)),.72,[(k.noise(240,6),1.,.0014),(k.vor(300),.5,.0008)])) for i,c in enumerate(((216,78,48),(240,176,54),(98,160,92),(222,120,150)))]
@D('open_cereal',768)
def _():
    m=label('cereal',.55,.22); o=box(.155,.055,.215,(0,0,0),m,.0010,lab=cer_uv); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.normal.z>.9 and f.calc_area()>.004],context='FACES'); bm.to_mesh(o.data); bm.free(); box(.152,.052,.0010,(0,0,.078),cardm,.0002); boxflaps(.155,.055,.215,m,62,46)
    push(grid(lambda u,v:(.0730*sg(cs(TAU*u),.4)*(1+.03*v),.0240*sg(sn(TAU*u),.4)*(1+.10*v),.080+.046*v+.006*sn(u*44)*(v>.9)),72,14,M('linr',lambda k:(k.mix(k.noise(50,4),(226,222,204),(246,243,232)),.20,[(k.noise(70,6,None,.6,1.),1.,.0034)])),cu=True,smooth=45,two=.0003),lambda p,n:n*.0032*fbm(p,70,3,4)); g=RNG(6)
    for i in range(62):
        at=((g.random()-.5)*.132,(g.random()-.5)*.038,.086+.018*(i/62)); rt=(g.random()*180,g.random()*180,0) if i<30 else (g.normal()*35,g.normal()*35,0); lo=i<30; push(grid(lambda u,v:((.0056+.0026*cs(TAU*v))*cs(TAU*u),(.0056+.0026*cs(TAU*v))*sn(TAU*u),.0026*sn(TAU*v)),12 if lo else 18,6 if lo else 9,LP[i%4],cu=True,cv=True,at=at,rot=rt,smooth=80),lambda p,n:n*.0005*fbm(p,260,i,2))
        if not lo and i%2: [crystal((at[0]+.0056*cs(b),at[1]+.0056*sn(b),at[2]+.0028),.0008,sug,g) for b in (i*1.,i*1.+2,i*1.+4)]
    for i in range(7): extr([(.0052*cs(a),.0052*sn(a)) for a in np.linspace(.6,5.7,16)]+[(.0030+.0040*cs(a),.0040*sn(a)) for a in np.linspace(5.3,1.0,12)],.0036,M('mrsh',lambda k:((250,232,150),.7,[(k.noise(120,4),.4,.0008)])),.0009,((g.random()-.5)*.12,(g.random()-.5)*.030,.1055),(g.normal()*30,g.normal()*30,g.random()*360),2,smooth=60)
# ---------------------------------------------------------------- with the compliments of the house
def drizzle(at,f,m,n=5,w=.0115): # a line of chocolate laid over it in one go
    P=[]; [P.append((x:=w*(t/(n*8)-.5)*2*.86,(y:=math.sqrt(max(0,w*w*.80-x*x))*sn(t*.785)*.92),f(x,y)+.0004)) for t in range(n*8+1)]; sweep([(a+at[0],b+at[1],c+at[2]) for a,b,c in curve(P,2)],.0014,.0010,m,2,5,(0,0,1),80)
def bonb3(at=(0,0,0),k=0,hi=False):
    n=40 if hi else 22
    if k==0: prof=[(0,-.007),(.0128,-.007),(.0144,-.0045),(.0143,-.001),(.0128,.0035),(.0095,.0068),(.0050,.0083),(0,.0087)]; Q=curve([(a,0,b) for a,b in prof],2); push(lathe([(max(0,q.x),q.z) for q in Q],chmi,at,n=n,smooth=80),lambda p,q:q*.0003*fbm(p,120,2,2)); drizzle(at,lambda x,y:float(np.interp(math.hypot(x,y),[0,.0050,.0095,.0128,.0143],[.0087,.0083,.0068,.0035,-.001])),chwh)
    elif k==1: grid(lambda u,v:(lambda a,t:(lambda r_:(at[0]+r_*cs(a),at[1]+r_*sn(a),at[2]-.007+.0160*t))((.0144*(1-t**2.4)**.6+.0004)*(1+.085*cs(7*a+t*5.5))))(TAU*u,min(1,v)),n+16,12,chco,cu=True,smooth=70)
    elif k==2: box(.0240,.0240,.0130,(at[0],at[1],at[2]-.0005),chco,.0022,(0,0,8),3); box(.0100,.0085,.0004,(at[0],at[1],at[2]+.0062),capg,0,(0,0,30)); [box(.0210,.0011,.0006,(at[0],at[1]+d,at[2]+.0061),chmi,.0002,(0,0,8)) for d in (-.0085,.0085)]
    elif k==3: push(blob((at[0],at[1],at[2]+.0005),(.0132,.0130,.0082),coco,3,0,3),lambda p,q:q*.0009*fbm(p,160,5,3))
    elif k==4: prof=[(0,-.007),(.0130,-.007),(.0144,-.004),(.0138,.0040),(.0112,.0066),(0,.0070)]; lathe(prof,chwh,at,n=n,smooth=70); push(blob((at[0],at[1],at[2]+.0084),(.0062,.0046,.0032),almo,2,0,3,(0,0,35)),lambda p,q:q*.0004*fbm((p.x*40,p.y*300,0),1.,2,2))
def papc(at): gear([(.0112,-.0078),(.0140,-.0072),(.0172,-.0010),(.0196,.0060),(.0190,.0061)],pleat,30,.0013,at,z=(-.0076,.0060),smooth=20)
D('bonbon',320)(lambda:bonb3(k=0,hi=True)); chb=lambda:M('chbx2',lambda k:(worn(k,k.mix(k.noise(40),(92,20,24),(120,30,34)),(190,150,120),.5,.0016,.80)[0],.30,[(k.noise(200),.12,.0004),(k.wave(120,'X',0),.10,.0004)]))
@D('open_choco',704)
def _(): box(.190,.130,.030,(0,0,0),chb(),.004); box(.1905,.1305,.0012,(0,0,.0150),capg,.0003); push(cuts(box(.182,.122,.002,(0,0,.0148),M('tray',lambda k:((58,34,22),.22,[(k.noise(60),.2,.0006)])),0),4),lambda p,n:n*0); [(papc((-.066+i*.044,-.038+j*.038,.0200)),bonb3((-.066+i*.044,-.038+j*.038,.0215),(i*2+j*3)%5)) for i in range(4) for j in range(3)]; push(grid(lambda u,v:((u-.5)*.176,.060+.046*v,.0165+.040*v**1.6),24,8,M('tissue',lambda k:((236,226,204),.7,[(k.noise(80,5),.8,.0016)])),two=.0003),lambda p,n:n*.0020*fbm(p,60,3,4))
@D('choco',640)
def _():
    box(.190,.130,.030,(0,0,0),chb(),.004); box(.194,.134,.016,(0,0,.010),label('h_choc',.24,.12,(190,150,120)),.004,lab=front('z'),seg=3); rb=M('ribb',lambda k:(k.mix(k.ramp(k.wave(230,'DIAGONAL',0),.3,.7),(176,132,52),(222,182,96)),.28,[(k.wave(230,'DIAGONAL',0),.5,.0003)]),.3); [sweep([(-.0985,0,.002),(-.0980,0,.0185),(0,0,.0186),(.0980,0,.0185),(.0985,0,.002)],.0130,.0008,rb,6,8,(0,1,0),40),sweep([(0,-.0685,.002),(0,-.0680,.0188),(0,0,.0190),(0,.0680,.0188),(0,.0685,.002)],.0130,.0008,rb,6,8,(1,0,0),40)]
    for s in (-1,1):
        push(sweep(curve([(0,0,.0200),(s*.014,.004,.0330),(s*.034,.008,.0360),(s*.044,.006,.0270),(s*.030,.000,.0215),(0,0,.0205)],7),[.006+.009*sn(pi*i/35) for i in range(36)],.0009,rb,6,8,(0,1,0),60),lambda p,n:n*.0008*fbm(p,90,int(s)+3,2)); push(sweep(curve([(0,0,.0205),(s*.014,-.012,.0225),(s*.026,-.030,.0205),(s*.040,-.046,.0200)],6),[.006,.008]+[.0110]*17,.0008,rb,6,8,(.8,.6*s,0),60),lambda p,n:Vector((0,0,.0016*sn(p.x*170))))
    push(blob((0,0,.0235),(.0074,.0062,.0052),rb,1,0,3),lambda p,n:n*.0006*sn(p.x*900))
gchf=M('gchf',lambda k:(k.mix(k.noise(16),(28,52,32),(44,76,46)),.30,[])); gbf=M('gbf',lambda k:(k.mix(k.noise(16),(84,44,16),(112,64,26)),.30,[]))
def champ3(n): lathe(HCP,gchf,n=n,smooth=60); grid(lambda u,v:(.0444*sn((u-.5)*2.4),-.0444*cs((u-.5)*2.4),-.108+.082*v),30,6,label('h_champ',.40,.25)); push(lathe([(.0196,.092),(.0175,.105),(.0162,.118),(.0158,.131),(.0156,.144)],capg,n=n),lambda p,n_:n_*.0011*fbm(p,120,3,4))
def corkm3(z): push(lathe([(0,z-.012),(.0118,z-.012),(.0122,z+.002),(.0150,z+.006),(.0156,z+.016),(.0120,z+.022),(0,z+.023)],M('cork2',lambda k:(k.mix(k.ramp(k.vor(200),.12,.06),k.mix(k.ramp(k.noise(90,5),.35,.65),(150,106,62),(204,162,112)),(96,60,32)),.9,[(k.noise(160,5),.8,.0014)])),n=26),lambda p,q:q*.0003*fbm(p,200,2,2)); [sweep(curve([(.0160*cs(a),.0160*sn(a),z+.002),(.0168*cs(a),.0168*sn(a),z+.014),(.0090*cs(a),.0090*sn(a),z+.0235),(0,0,z+.0245)],4),.0010,.0010,steelm,2,5) for a in (.3,1.87,3.44,5.01)]; lathe([(0,z+.0238),(.0078,z+.0236),(.0084,z+.0226)],capg,n=20)
D('champ',448)(lambda:(champ3(40),corkm3(.150)))
def crown3(z): gear([(0,z+.0052),(.0060,z+.0054),(.0100,z+.0052),(.0136,z+.0040),(.0150,z+.0010),(.0158,z-.0022)][::-1],solid('crownc',(150,34,26),.26,1,(200,190,170)),21,.0013,z=(z-.003,z+.0015)); lathe([(.0062,z+.00535),(.0068,z+.0059),(.0074,z+.0052)],solid('cream3',(232,222,196),.4),n=26)
D('beer',448)(lambda:(lathe(HBP,gbf,n=40,smooth=60),push(lathe([(.0312,-.072+.074*t) for t in np.linspace(0,1,9)],label('h_beer',.40,.25),n=44),lambda p,q:q*.00025*fbm(p,60,3,3)),crown3(.104),[blob((.0300*cs(a),.0300*sn(a),z),(.0011,.0011,.0014),M('drop',lambda k:((206,206,190),.04,[])),i,0,1) for i,(a,z) in enumerate([(i*2.4,.006+.030*((i*.37)%1)) for i in range(0)])]))
D('beer_cap',192)(lambda:crown3(0)); D('champ_cap',192)(lambda:corkm3(0))
# ================================================================ build; the print on a packet gets its picture laid out flat, and more room than the rest; bake
t_=open(HERE+'/make_items2.py').read(); b_=t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):]
def face_out(P,name):
    BIG[0]=name.replace('open_',''); return face_out_(P,name)
def face_out_(P,name): # a sheet with one side shows it to where there is room
    from mathutils.bvhtree import BVHTree
    V,F=[],[]
    for o in P: k=len(V); V+=[v.co.copy() for v in o.data.vertices]; F+=[[k+i for i in p.vertices] for p in o.data.polygons]
    T_=BVHTree.FromPolygons(V,F); g=RNG(1); fl=0
    for o in P:
        me=o.data
        if o.get('two') or len(me.polygons)<2: continue
        c={}; [c.__setitem__(e,c.get(e,0)+1) for p in me.polygons for e in p.edge_keys]
        if sum(v==1 for v in c.values())<3: continue
        sc=[0.,0.]; L=list(me.polygons); L=L if len(L)<80 else [L[int(i)] for i in g.integers(0,len(L),80)]
        for p in L:
            for j,s in enumerate((1,-1)):
                n=p.normal*s
                for _ in range(6):
                    d=(n+Vector(g.normal(size=3))*.45).normalized()
                    if d.dot(n)<.2: d=n
                    h=T_.ray_cast(p.center+n*.0006,d,.3); sc[j]+=p.area*(h[3] if h[3] is not None else .3)
        if sc[1]>sc[0]*1.15: me.flip_normals(); fl+=1
    if fl: print('   turned',name,fl,flush=True)
BIG=['']
def unroll(o): # called in edit mode, after smart_project: prints keep the layout they were drawn in, at their true proportions
    bpy.ops.object.mode_set(mode='OBJECT'); me=o.data; lab,uv=me.uv_layers['lab'],me.uv_layers['UV']; par=list(range(len(me.vertices)))
    def root(i):
        while par[i]!=i: par[i]=par[par[i]]; i=par[i]
        return i
    for e in me.edges: par[root(e.vertices[0])]=root(e.vertices[1])
    isl={i for i,m in enumerate(me.materials) if m and m.name.startswith('lab_')}; fs={}
    for p in me.polygons:
        if p.material_index in isl: fs.setdefault((p.material_index,root(p.vertices[0])),[]).append(list(p.loop_indices))
    for (mi,_),L in fs.items():
        A,b=[],[]
        for p in L:
            ls=p
            for a,c in zip(ls,ls[1:]+ls[:1]): d=lab.data[a].uv-lab.data[c].uv; A.append((d.x*d.x,d.y*d.y)); b.append((me.vertices[me.loops[a].vertex_index].co-me.vertices[me.loops[c].vertex_index].co).length_squared)
        A,b=np.array(A),np.sqrt(np.array(b)); s=[]
        for k in (0,1): # the middle of what the long edges say
            u_,w_=np.sqrt(A[:,k]),np.sqrt(A[:,1-k]); ok=(u_>1e-3)&(w_<u_*.08)&(b>1e-5); r_=(b[ok]/u_[ok]) if ok.any() else np.array([.1]); g_=b[ok] if ok.any() else np.array([1.]); o_=np.argsort(r_); c_=np.cumsum(g_[o_]); s.append(float(r_[o_][np.searchsorted(c_,c_[-1]/2)]))
        if max(s)/min(s)>60: s=[min(s[0],min(s)*60),min(s[1],min(s)*60)]
        for p in L:
            q=[lab.data[l].uv.copy() for l in p]
            ar=abs(sum(q[i].x*q[(i+1)%len(q)].y-q[(i+1)%len(q)].x*q[i].y for i in range(len(q))))*.5*s[0]*s[1]; vs=[me.vertices[me.loops[l].vertex_index].co for l in p]; re_=sum(((vs[i]-vs[0]).cross(vs[i+1]-vs[0]).length*.5 for i in range(1,len(vs)-1)))
            if ar<re_*.08: continue # no print there, only a colour: it stays where the unwrapping put it
            for l,w in zip(p,q): uv.data[l].uv=(w.x*s[0]*4,w.y*s[1]*4)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT'); uv=me.uv_layers['UV']
    for L in fs.values():
        for p in L:
            for l in p: uv.data[l].uv=uv.data[l].uv*(3.2 if 'sandw' in BIG else 1.35)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
b_=b_.replace("if len(P)>1: bpy.ops.object.join()","face_out(P,name); [x.select_set(True) for x in P]; bpy.context.view_layer.objects.active=P[-1]; (bpy.ops.object.join() if len(P)>1 else None)"); b_=b_.replace("bpy.ops.uv.pack_islands(margin=mg,rotate=True)","unroll(o); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=mg,rotate=True)")
if os.environ.get('LOOK'): b_=b_.replace("/tmp/dry.blend","/tmp/food.blend"); os.environ['DRY']='1'
exec(b_,globals())
