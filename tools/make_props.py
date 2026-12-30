"""Everything that stands or lies about in Level 0: modelled, given worn materials, unwrapped and baked (colour with contact shade, normal + roughness) into two atlases.
   Blender as a module (pip install bpy).  python3 tools/make_props.py [only,these]   needs make_labels.py first"""
import bpy, bmesh, math, sys, os, numpy as np
from mathutils import Vector, Matrix, Euler
HERE=os.path.dirname(os.path.abspath(__file__)); LAB=os.environ.get('LABELS','/home/claude/work/lab'); OUT=HERE+'/../public'; WORK='/home/claude/work/bake'; os.makedirs(WORK,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=24; S.render.threads_mode='AUTO'; S.cycles.use_denoising=False
if not S.world: S.world=bpy.data.worlds.new('w')
R=np.random.default_rng(3); MODELS={}; PARTS=[]
def lin(c): return tuple((v/255/12.92 if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for v in c)+(1,)
# ---------------------------------------------------------------- materials
MATS={}
def mat(name,col,rough=.6,metal=0,wear=None,dirt=.35,bump=.0,scale=40,var=.12,img=None,grain=None,wearw=.004):
    """col: sRGB 0..255; wear: colour under the paint, shown on edges; dirt: how much grime sits in the corners; grain: stretch of the noise"""
    if name in MATS: return MATS[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; n,l=m.node_tree.nodes,m.node_tree.links; b=next(x for x in n if x.type=='BSDF_PRINCIPLED'); tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); l.new(tc.outputs['Object'],mp.inputs[0])
    if grain: mp.inputs['Scale'].default_value=grain
    def noise(sc,det=6): x=n.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=sc; x.inputs['Detail'].default_value=det; l.new(mp.outputs[0],x.inputs['Vector']); return x.outputs['Fac'] if 'Fac' in x.outputs else x.outputs[0]
    def ramp(s,a,c): x=n.new('ShaderNodeMapRange'); x.inputs['From Min'].default_value=a; x.inputs['From Max'].default_value=c; l.new(s,x.inputs['Value']); return x.outputs['Result']
    def mix(f,a,c,t='MIX'):
        x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type=t; i=[q for q in x.inputs if q.name in('A','B') and q.type=='RGBA']
        if isinstance(f,(int,float)): x.inputs[0].default_value=f
        else: l.new(f,x.inputs[0])
        for q,v in zip(i,(a,c)):
            if isinstance(v,tuple): q.default_value=v
            else: l.new(v,q)
        return [q for q in x.outputs if q.type=='RGBA'][0]
    if img: t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'{LAB}/{img}.png'); uv=n.new('ShaderNodeUVMap'); uv.uv_map='lab'; l.new(uv.outputs[0],t.inputs[0]); c=t.outputs['Color']
    else: c=lin(col)
    if var: g=n.new('ShaderNodeValToRGB'); g.color_ramp.elements[0].color=(1-var*2,)*3+(1,); g.color_ramp.elements[1].color=(1+var,)*3+(1,); g.color_ramp.elements[0].position=.3; g.color_ramp.elements[1].position=.72; l.new(noise(scale),g.inputs[0]); c=mix(1.,c,g.outputs[0],'MULTIPLY')
    rs=None; ro=n.new('ShaderNodeMapRange'); ro.inputs['To Min'].default_value=max(.05,rough-.1); ro.inputs['To Max'].default_value=min(1,rough+.12); l.new(noise(scale*.6),ro.inputs['Value']); rs=ro.outputs['Result']
    if dirt: d=n.new('ShaderNodeAmbientOcclusion'); d.inputs['Distance'].default_value=.10; d.samples=8; inv=ramp(d.outputs['AO'],.95,.35); mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; l.new(inv,mu.inputs[0]); l.new(ramp(noise(9),.3,.65),mu.inputs[1]); mm=n.new('ShaderNodeMath'); mm.operation='MULTIPLY'; mm.inputs[1].default_value=dirt*1.6; mm.use_clamp=True; l.new(mu.outputs[0],mm.inputs[0]); c=mix(mm.outputs[0],c,lin((74,62,38)))
    if wear:
        bv=n.new('ShaderNodeBevel'); bv.samples=6; bv.inputs['Radius'].default_value=wearw; ge=n.new('ShaderNodeNewGeometry'); dt=n.new('ShaderNodeVectorMath'); dt.operation='DOT_PRODUCT'; l.new(bv.outputs[0],dt.inputs[0]); l.new(ge.outputs['Normal'],dt.inputs[1]); e=ramp(dt.outputs['Value'],.995,.90); mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.use_clamp=True; l.new(e,mu.inputs[0]); l.new(ramp(noise(26),.42,.58),mu.inputs[1]); sp=ramp(noise(13,9),.68,.72); ad=n.new('ShaderNodeMath'); ad.operation='MAXIMUM'; l.new(mu.outputs[0],ad.inputs[0]); l.new(sp,ad.inputs[1]); c=mix(ad.outputs[0],c,lin(wear))
    l.new(c,b.inputs['Base Color']) if not isinstance(c,tuple) else setattr(b.inputs['Base Color'],'default_value',c); l.new(rs,b.inputs['Roughness'])
    if bump: bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.002; l.new(noise(scale*2.2),bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal'])
    m['metal']=metal; MATS[name]=m; return m
steel=mat('steel',(120,118,108),.45,1,(150,110,70),.5,.05); chrome=mat('chrome',(170,168,160),.25,1,None,.4); paint=mat('paint',(126,128,112),.5,0,(92,70,48),.5,.06); beige=mat('beige',(176,164,128),.5,0,(110,84,54),.5,.06); green=mat('green',(86,100,82),.5,0,(120,108,88),.5,.06)
black=mat('black',(34,33,30),.6,0,(90,86,78),.4,.1); rubber=mat('rubber',(26,25,24),.85,0,None,.4); wood=mat('wood',(128,88,50),.55,0,(176,138,90),.4,.12,6,.22,grain=(14,1.2,14)); woodd=mat('woodd',(96,62,36),.5,0,(150,112,70),.45,.12,7,.25,grain=(16,16,1.1)); card=mat('card',(158,120,74),.9,0,(190,158,112),.35,.12,50,.1,wearw=.003); cardin=mat('cardin',(136,102,62),.9,0,None,.6,.1)
vinyl=mat('vinyl',(110,52,38),.45,0,(160,120,90),.5,.25,90,.1); fabric=mat('fabric',(116,92,58),.95,0,(150,128,92),.5,.5,220,.2); tick=mat('tick',(178,166,136),.95,0,None,.5,.4,160,.14); tile=mat('tile',(196,188,158),.95,0,(150,140,110),.4,.7,120,.1); plast=mat('plast',(196,186,154),.45,0,None,.45,.02); white=mat('white',(206,200,180),.4,0,(120,90,60),.5,.04); red=mat('red',(140,34,26),.45,0,(90,70,60),.45); tin=mat('tin',(168,166,156),.3,1,None,.35,.02); glassy=mat('glassy',(150,170,168),.12,0,None,.2,0,8,.04); water=mat('waterm',(136,166,170),.08,0,None,.1,0,8,.05); bluep=mat('bluep',(44,86,128),.4,0,None,.3); paperm=mat('paperm',(214,204,172),.9,0,None,.3,.15,60,.08); canvas=mat('canvas',(92,88,60),.95,0,(136,128,96),.55,.6,260,.16); strap=mat('strap',(58,54,40),.95,0,None,.5,.5,300,.15); leather=mat('leather',(98,62,36),.7,0,None,.4,.4,90,.2); pencily=mat('pencily',(212,156,40),.4,0,None,.2); chalkm=mat('chalkm',(228,224,212),.98,0,None,.1,.3,120,.05); dark=mat('dark',(16,15,13),.8,0,None,0,0,20,.05); led=mat('led',(180,40,20),.3,0,None,0); copper=mat('copper',(160,96,50),.4,1,None,.3); yellow=mat('yellow',(214,186,40),.5,0,None,.35); fruit=mat('fruitm',(150,40,26),.35,0,None,.1,.05,12,.3)
def L(n,rough=.5,**k): return mat('L_'+n,(255,255,255),rough,k.pop('metal',0),k.pop('wear',(206,196,170)),k.pop('dirt',.25),k.pop('bump',.02),30,.04,img=n,wearw=.002,**k)
# ---------------------------------------------------------------- shapes
def fin(bm,m,at=(0,0,0),rot=(0,0,0),bevel=0,seg=2,smooth=30,lab=None,name='p'):
    me=bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); uvl=bm.loops.layers.uv.new('lab')
    if lab: lab(bm,uvl)
    bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(name,me); S.collection.objects.link(o); me.materials.append(m); o.matrix_world=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4()
    bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    if bevel: q=o.modifiers.new('b','BEVEL'); q.width=bevel; q.segments=seg; q.limit_method='ANGLE'; q.angle_limit=math.radians(40); q.harden_normals=False; bpy.ops.object.modifier_apply(modifier='b')
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth)); PARTS.append(o); return o
def front(side='-y',rect=(0,0,1,1)):                                        # label on the face that looks that way, as large as the face
    ax={'-y':(0,2,1),'y':(0,2,-1),'z':(0,1,1),'x':(1,2,1),'-x':(1,2,-1)}[side]
    def go(bm,uv):
        P=[v.co for v in bm.verts]; lo=[min(p[i] for p in P) for i in range(3)]; hi=[max(p[i] for p in P) for i in range(3)]
        for f in bm.faces:
            for l in f.loops: a=(l.vert.co[ax[0]]-lo[ax[0]])/max(1e-6,hi[ax[0]]-lo[ax[0]]); a=a if ax[2]>0 else 1-a; b=(l.vert.co[ax[1]]-lo[ax[1]])/max(1e-6,hi[ax[1]]-lo[ax[1]]); l[uv].uv=(rect[0]+a*(rect[2]-rect[0]),rect[1]+b*(rect[3]-rect[1]))
    return go
def box(sx,sy,sz,at,m,bevel=.003,rot=(0,0,0),seg=2,lab=None): bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=(sx,sy,sz),verts=bm.verts); return fin(bm,m,at,rot,min(bevel,.45*min(sx,sy,sz)),seg,lab=lab)
def plane(w,h,at,m,rot=(0,0,0),nx=1,ny=1,bend=None,lab=True):                  # stands in xz, looks to -y
    bm=bmesh.new(); V=[[bm.verts.new((w*(i/nx-.5),0 if not bend else bend(i/nx,j/ny),h*(j/ny-.5))) for i in range(nx+1)] for j in range(ny+1)]
    [bm.faces.new((V[j][i],V[j][i+1],V[j+1][i+1],V[j+1][i])) for j in range(ny) for i in range(nx)]; bm.normal_update()
    o=fin(bm,m,at,rot,0,lab=front('-y') if lab else None); me=o.data
    if me.polygons[0].normal.y>0: me.flip_normals()
    return o
def lathe(p,m,at=(0,0,0),rot=(0,0,0),n=20,lab=None,smooth=38):                 # p: [(r,z)...] from the bottom up
    bm=bmesh.new(); uv=bm.loops.layers.uv.new('lab'); ring=[]
    for r0,z in p: ring.append([bm.verts.new((r0*math.cos(2*math.pi*i/n),r0*math.sin(2*math.pi*i/n),z)) for i in range(n)] if r0>1e-5 else [bm.verts.new((0,0,z))])
    zs=[q[1] for q in p]; z0,z1=(min(zs),max(zs)) if not lab else lab
    for a,b in zip(ring,ring[1:]):
        for i in range(n):
            j=(i+1)%n; vs=[a[i],a[j],b[j],b[i]] if len(a)>1 and len(b)>1 else ([a[0],b[j],b[i]] if len(a)==1 else [a[i],a[j],b[0]])
            f=bm.faces.new(vs)
            for l in f.loops: u=(i+(1 if l.vert in (a[j%len(a)] if len(a)>1 else None,b[j%len(b)] if len(b)>1 else None) else 0))/n; l[uv].uv=((u+.25+.5)%1.0001 if False else u,(l.vert.co.z-z0)/max(1e-6,z1-z0))
    me=bpy.data.meshes.new('l'); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('l',me); S.collection.objects.link(o); me.materials.append(m); o.matrix_world=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4(); bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth)); PARTS.append(o); return o
def cyl(r0,h,at,m,rot=(0,0,0),n=16,b=.002): b=min(b,r0*.4,h*.4); return lathe([(0,-h/2),(r0-b,-h/2),(r0,-h/2+b),(r0,h/2-b),(r0-b,h/2),(0,h/2)],m,at,rot,n)
def tube(P,r0,m,n=8,round_=.03,close=False):
    P=[Vector(p) for p in P]; Q=[]
    for i,p in enumerate(P):
        if 0<i<len(P)-1 and round_: a=(P[i-1]-p); b=(P[i+1]-p); d=min(round_,a.length*.45,b.length*.45); a.normalize(); b.normalize(); [Q.append((p+a*d)*(1-t)**2+p*2*t*(1-t)+(p+b*d)*t*t) for t in (0,.33,.67,1)]
        else: Q.append(p)
    bm=bmesh.new(); prev=None; up=None; first=None
    for i,p in enumerate(Q):
        t=((Q[min(i+1,len(Q)-1)]-Q[max(i-1,0)])).normalized(); up=(up-t*up.dot(t)).normalized() if up is not None and (up-t*up.dot(t)).length>.01 else (Vector((0,0,1)) if abs(t.z)<.9 else Vector((1,0,0))).cross(t).normalized(); s=t.cross(up); ring=[bm.verts.new(p+up*r0*math.cos(2*math.pi*k/n)+s*r0*math.sin(2*math.pi*k/n)) for k in range(n)]
        if prev: [bm.faces.new((prev[k],prev[(k+1)%n],ring[(k+1)%n],ring[k])) for k in range(n)]
        else: first=ring
        prev=ring
    bm.faces.new(first); bm.faces.new(prev); return fin(bm,m,smooth=50)
def soft(sx,sy,sz,at,m,rot=(0,0,0),amp=.012,cut=5,puff=.35,seed=0,lab=None,tris=None):   # a cushion, a bag: a box blown up and wrinkled
    g=np.random.default_rng(seed); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=cut,use_grid_fill=True); ph=g.random((6,4))*6.28; fr=g.random((6,3))*9+3
    for v in bm.verts:
        p=v.co.copy(); q=Vector((p.x*2,p.y*2,p.z*2)); k=(1-puff)+puff*math.sqrt(max(0,(1-q.x*q.x*.45)*(1-q.y*q.y*.45)*(1-q.z*q.z*.45)))/.72; w=sum(math.sin(q.x*fr[i][0]*.5+ph[i][0])*math.sin(q.y*fr[i][1]*.5+ph[i][1])*math.sin(q.z*fr[i][2]*.5+ph[i][2]) for i in range(6))/6
        d=p.normalized(); v.co=Vector((p.x*sx*k,p.y*sy*k,p.z*sz*k))+d*w*amp*3
    return fin(bm,m,at,rot,0,smooth=70,lab=lab)
def model(name,size,keep=None):
    global PARTS; MODELS[name]=(PARTS,size); PARTS=[]
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
# ================================================================ furniture. Front looks to -y, the floor is z = 0
def desk():
    box(1.40,.70,.03,(0,0,.735),wood,.006); box(1.36,.66,.02,(0,0,.71),green,.003)
    for x in (-.66,.66):
        for y in (-.31,.31): box(.035,.035,.70,(x,y,.35),green,.004); cyl(.02,.012,(x,y,.006),rubber,n=10)
    box(.025,.60,.05,(-.66,0,.12),green); box(1.30,.018,.36,(0,.31,.52),green,.003); box(.42,.62,.54,(.45,0,.43),green,.006)
model_defs=[]
def D(name,size):
    def w(fn): model_defs.append((name,size,fn)); return fn
    return w
D('desk',512)(desk)
@D('desk_drawer',256)
def _():                                                                     # origin: middle of its front plate
    box(.385,.018,.155,(0,-.009,0),green,.004); box(.36,.50,.006,(0,.25,-.062),steel,.001); [box(.004,.50,.12,(x,.25,-.005),steel,.001) for x in (-.18,.18)]; box(.36,.004,.12,(0,.50,-.005),steel,.001); tube([(-.05,-.018,.01),(-.05,-.045,.01),(.05,-.045,.01),(.05,-.018,.01)],.005,chrome,round_=.012)
@D('cabinet',512)
def _():
    W,Dp,Hh=.46,.62,1.32; [box(.012,Dp,Hh,(x,0,Hh/2),beige,.003) for x in (-W/2+.006,W/2-.006)]; box(W,.012,Hh,(0,Dp/2-.006,Hh/2),beige,.003); box(W,Dp,.012,(0,0,Hh-.006),beige,.004); box(W,Dp,.05,(0,0,.025),beige,.004)
    for i in range(1,4): box(W-.02,.02,.012,(0,-Dp/2+.02,.05+i*.315),beige,.002)
@D('cabinet_drawer',256)
def _():
    box(.43,.02,.30,(0,-.01,0),beige,.005); box(.40,.56,.006,(0,.28,-.12),steel,.001); [box(.004,.56,.18,(x,.28,-.04),steel,.001) for x in (-.2,.2)]; box(.40,.004,.18,(0,.56,-.04),steel,.001); box(.12,.004,.05,(0,-.022,.07),chrome,.002); plane(.10,.034,(0,-.0245,.07),paperm,lab=False); tube([(-.055,-.02,.015),(-.055,-.05,.012),(.055,-.05,.012),(.055,-.02,.015)],.006,chrome,round_=.012); cyl(.009,.006,(.17,-.022,.12),chrome,(90,0,0),10)
@D('locker',512)
def _():
    W,Dp,Hh=.90,.45,1.86; [box(.012,Dp,Hh,(x,0,Hh/2),paint,.003) for x in (-W/2+.006,W/2-.006)]; box(W,.012,Hh,(0,Dp/2-.006,Hh/2),paint,.003); box(W,Dp,.014,(0,0,Hh-.007),paint,.004); box(W,Dp,.07,(0,0,.035),paint,.004)
    for z in (.46,.88,1.30): box(W-.03,Dp-.05,.014,(0,.01,z),steel,.003)
@D('locker_door',256)
def _():                                                                     # origin: the hinge
    box(.445,.018,1.75,(.2225,-.009,0),paint,.004)
    for z in (.70,.67,.64,-.70,-.67,-.64): box(.22,.006,.008,(.22,-.019,z),dark,.001)
    cyl(.012,.03,(.40,-.03,.02),chrome,(90,0,0),12); box(.016,.012,.10,(.40,-.045,-.01),chrome,.003); [box(.03,.012,.09,(.004,-.004,z),steel,.002) for z in (-.7,0,.7)]
@D('shelf',512)
def _():
    W,Dp,Hh=1.0,.42,1.80
    for x in (-W/2+.018,W/2-.018):
        for y in (-Dp/2+.018,Dp/2-.018): box(.036,.004,Hh,(x,y+(-.016 if y<0 else .016),Hh/2),steel,.001); box(.004,.036,Hh,(x+(-.016 if x<0 else .016),y,Hh/2),steel,.001)
    for z in (.10,.52,.94,1.36,1.78): box(W-.01,Dp-.01,.006,(0,0,z),steel,.002); [box(W-.01,.004,.035,(0,y,z-.014),steel,.001) for y in (-Dp/2+.004,Dp/2-.004)]
    tube([(-W/2+.02,Dp/2,.14),(W/2-.02,Dp/2,1.74)],.004,steel,6,0); tube([(W/2-.02,Dp/2+.006,.14),(-W/2+.02,Dp/2+.006,1.74)],.004,steel,6,0)
@D('chair',512)
def _():
    for x in (-.20,.20): tube([(x*1.05,-.22,.012),(x,-.20,.44),(x*.96,.17,.46),(x*.92,.26,.86)],.011,chrome,8,.05); tube([(x*.98,.12,.45),(x*1.08,.25,.012)],.011,chrome,8,0); [cyl(.015,.02,(x*(1.05 if y<0 else 1.08),y,.01),rubber,n=10) for y in (-.22,.25)]
    tube([(-.19,.255,.62),(.19,.255,.62)],.009,chrome,8,0); soft(.44,.42,.075,(0,-.01,.485),vinyl,amp=.004,cut=6,puff=.22,seed=2); soft(.40,.055,.24,(0,.225,.76),vinyl,(-8,0,0),.004,6,.22,3)
@D('box',256)
def _(): box(.46,.34,.30,(0,0,.15),card,.006); [plane(.40,.052,(0,0,.3016),mat('tape',(150,128,80),.35,0,None,.2),(-90,0,90),lab=False)]
@D('box_open',512)
def _():
    W,Dp,Hh,t=.46,.34,.30,.005; box(W,Dp,t,(0,0,t/2),cardin,.001); [box(t,Dp,Hh,(s*(W/2-t/2),0,Hh/2),card,.001) for s in (-1,1)]; [box(W,t,Hh,(0,s*(Dp/2-t/2),Hh/2),card,.001) for s in (-1,1)]
    for s,a in ((-1,34),(1,52)): h=.17; box(W-.01,t,h,(0,s*(Dp/2+math.sin(math.radians(a+90))*h/2),Hh+math.cos(math.radians(a+90))*h/2),card,.001,(s*-(a+90),0,0))
    for s,a in ((-1,20),(1,62)): h=.17; box(t,Dp-.01,h,(s*(W/2+math.sin(math.radians(a+90))*h/2),0,Hh+math.cos(math.radians(a+90))*h/2),card,.001,(0,s*(a+90),0))
@D('mattress',512)
def _():
    soft(.92,1.90,.20,(0,0,.10),tick,amp=.010,cut=9,puff=.10,seed=5); [cyl(.014,.008,(x,y,.195),fabric,n=8) for x in (-.25,.05,.3) for y in (-.7,-.3,.1,.5,.8)]
@D('couch',1024)
def _():
    box(1.86,.80,.16,(0,.02,.20),fabric,.03,seg=3); [box(.05,.05,.12,(x,y,.06),woodd,.006) for x in (-.86,.86) for y in (-.30,.34)]
    for i,x in enumerate((-.50,.50)): soft(.80,.66,.20,(x*.86,-.05,.36),fabric,amp=.008,cut=7,puff=.2,seed=20+i); soft(.80,.22,.46,(x*.86,.30,.62),fabric,(-12,0,0),.010,7,.24,30+i)
    [soft(.20,.84,.44,(x,.0,.40),fabric,amp=.006,cut=6,puff=.2,seed=40+i) for i,x in enumerate((-.90,.90))]; box(1.80,.14,.50,(0,.37,.50),fabric,.04,(-8,0,0),3)
@D('vending',1024)
def _():
    box(.94,.80,1.80,(0,.02,.92),red,.012); box(.90,.04,.10,(0,-.36,.05),black,.004); plane(.90,1.55,(0,-.3815,1.0),L('vending',.22,dirt=.2,wear=None)); [box(.02,.03,1.60,(x,-.385,1.0),chrome,.004) for x in (-.46,.46)]; [box(.94,.03,.02,(0,-.385,z),chrome,.004) for z in (.21,1.79)]; box(.60,.03,.14,(-.14,-.386,.295),dark,.006); box(.58,.012,.11,(-.14,-.405,.30),black,.004,(10,0,0))
    for r_ in range(4):
        for c in range(3): box(.032,.012,.026,(.285+c*.044,-.388,1.23-r_*.036),plast,.004)
@D('cooler',512)
def _():
    box(.31,.31,.94,(0,0,.47),white,.014,seg=3); box(.25,.012,.22,(0,-.152,.74),black,.004); [ (cyl(.012,.05,(x,-.185,.78),(bluep if x<0 else red),(90,0,0),10),box(.026,.03,.02,(x,-.20,.80),(bluep if x<0 else red),.004)) for x in (-.06,.06)]; box(.21,.07,.016,(0,-.175,.64),steel,.003); lathe([(.135,0),(.142,.02),(.13,.05)],white,(0,0,.93),n=20)
@D('cooler_bottle',256)
def _(): lathe([(.03,0),(.034,.05),(.08,.09),(.132,.13),(.136,.20),(.128,.21),(.136,.22),(.136,.30),(.128,.31),(.136,.32),(.136,.40),(.11,.435),(0,.44)],water,n=22)
@D('fountain',512)
def _():                                                                     # hangs on a wall: the back is y = 0, height as built
    box(.42,.34,.36,(0,-.17,.72),steel,.02,seg=3); lathe([(0,-.05),(.09,-.045),(.15,-.02),(.17,.004),(.18,.006),(.18,.0)],chrome,(0,-.18,.905),n=22); tube([(.09,-.05,.90),(.09,-.05,.97),(.06,-.09,.985),(.03,-.12,.97)],.011,chrome,10,.03); box(.10,.014,.045,(0,-.347,.84),chrome,.004); cyl(.018,.012,(-.12,-.05,.915),chrome,n=12); tube([(0,-.10,.54),(0,-.10,.30),(0,0,.30)],.02,steel,10,.05)
@D('panel',256)
def _():
    d=.10; box(.40,.008,.60,(0,-.004,0),paint,.001); [box(.012,d,.60,(x,-d/2,0),paint,.002) for x in (-.194,.194)]; [box(.40,d,.012,(0,-d/2,z),paint,.002) for z in (-.294,.294)]; box(.32,.03,.50,(0,-.035,0),steel,.003)
    for i in range(8): [box(.07,.03,.026,(x,-.06,.18-i*.048),black,.003) for x in (-.06,.06)]; [box(.022,.02,.014,(x+(.012 if (i*3+k)%5 else -.012),-.082,.18-i*.048),black,.003) for k,x in enumerate((-.06,.06))]
    tube([(-.05,-.05,.29),(-.05,-.05,.62)],.016,steel,10,0); tube([(.08,-.05,.29),(.08,-.05,.5),(.10,-.02,.62)],.012,steel,10,.04)
@D('panel_door',256)
def _(): box(.39,.014,.59,(.195,-.007,0),paint,.004); plane(.16,.19,(.195,-.0148,.12),L('danger',.5)); box(.02,.018,.05,(.365,-.018,-.02),chrome,.003)
@D('door',512)
def _():                                                                     # origin: the hinge, at the floor
    box(.90,.042,2.03,(.45,0,1.02),woodd,.003); [ (cyl(.026,.012,(.835,s*.027,1.0),chrome,(90,0,0),16),tube([(.835,s*.03,1.0),(.835,s*.066,1.0),(.72,s*.07,.998)],.009,chrome,10,.018)) for s in (-1,1)]; [box(.012,.05,.10,(.0,0,z),steel,.002) for z in (.25,1.0,1.8)]; [box(.60,.004,.24,(.45,s*.0225,.18),steel,.002) for s in (-1,1)]
@D('doorframe',256)
def _(): [box(.05,.24,2.10,(x,0,1.05),woodd,.004) for x in (-.475,.475)]; box(1.0,.24,.05,(0,0,2.075),woodd,.004)
@D('bin',256)
def _(): lathe([(0,.006),(.11,.006),(.115,0),(.15,.32),(.156,.325),(.150,.33),(.145,.32),(.108,.012),(0,.012)],steel,n=20)
@D('sign',256)
def _():
    for s in (-1,1): box(.30,.008,.62,(0,s*.085,.305),yellow,.004,(s*-15,0,0)); 
    plane(.26,.46,(0,-.0935,.33),L('wet',.45),(-15,0,0)); plane(.26,.46,(0,.0935,.33),L('wet',.45),(-15,0,180)); box(.06,.05,.02,(0,0,.60),yellow,.004)
@D('phone',256)
def _():
    box(.20,.20,.05,(0,0,.03),black,.014,seg=3); box(.19,.10,.05,(0,.035,.07),black,.018,(14,0,0),3); cyl(.045,.012,(0,-.035,.066),plast,(12,0,0),18); [cyl(.0065,.004,(.030*math.cos(a*.56+.8),-.035+.030*math.sin(a*.56+.8),.0745+.006*math.sin(a*.56+.8)),dark,(12,0,0),8) for a in range(10)]
    tube([(-.10,.04,.115),(.10,.04,.115)],.014,black,10,0); [soft(.05,.05,.045,(x,.04,.10),black,amp=0,cut=3,puff=.3) for x in (-.095,.095)]; tube([(-.10,.06,.05),(-.17,.05,.02),(-.20,-.04,.006),(-.14,-.12,.006),(-.05,-.17,.006)],.004,black,6,.05)
@D('exit',256)
def _(): box(.34,.05,.19,(0,0,-.13),black,.006); plane(.31,.133,(0,-.0262,-.13),L('exit',.3,wear=None)); box(.12,.04,.035,(0,0,-.018),steel,.004)
@D('clock',256)
def _(): lathe([(0,0),(.15,0),(.155,.01),(.155,.034),(.145,.04),(.140,.032)],black,(0,0,0),(90,0,0),24); bm=bmesh.new(); bmesh.ops.create_circle(bm,cap_ends=True,segments=24,radius=.14); fin(bm,L('clock',.35,wear=None),(0,-.031,0),(90,0,0),lab=front('z')); box(.007,.003,.075,(-.018,-.034,.030),dark,.001,(0,-32,0)); box(.005,.003,.11,(.034,-.036,.042),dark,.001,(0,40,0))
@D('outlet',128)
def _(): box(.075,.008,.118,(0,-.004,0),plast,.003); [ (box(.034,.004,.028,(0,-.009,z),plast,.004),box(.0025,.002,.008,(-.007,-.0112,z+.003),dark,0),box(.0025,.002,.008,(.007,-.0112,z+.003),dark,0),box(.005,.002,.005,(0,-.0112,z-.008),dark,.001)) for z in (-.026,.026)]; cyl(.003,.002,(0,-.0085,0),steel,(90,0,0),8)
@D('vent',256)
def _(): [box(.60,.02,.03,(0,-.01,z),white,.003) for z in (-.135,.135)]; [box(.03,.02,.30,(x,-.01,0),white,.003) for x in (-.285,.285)]; [box(.545,.003,.026,(0,-.008,-.105+i*.026),white,.001,(38,0,0)) for i in range(9)]; plane(.55,.25,(0,-.001,0),dark,lab=False)
@D('tile_bad',256)
def _():                                                                     # a ceiling tile that came down and broke
    g=np.random.default_rng(6); bm=bmesh.new(); P=[(-.29,-.29),(.29,-.29),(.29,.05),(.17,.10),(.11,.06),(.02,.17),(-.06,.13),(-.12,.29),(-.29,.29)]; V=[bm.verts.new((x,y,0)) for x,y in P]; f=bm.faces.new(V); e=bmesh.ops.extrude_face_region(bm,geom=[f]); [setattr(v,'co',v.co+Vector((0,0,.018))) for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]; fin(bm,tile,(0,0,.012),(2,-2,0),.002,1)
    for k in range(9): a,b=g.random()*.28+.04,g.random()*.28+.02; s=.02+g.random()**2*.09; bm=bmesh.new(); n=5; V=[bm.verts.new((s*(.6+.6*g.random())*math.cos(i*6.28/n),s*(.6+.6*g.random())*math.sin(i*6.28/n),0)) for i in range(n)]; f=bm.faces.new(V); e=bmesh.ops.extrude_face_region(bm,geom=[f]); [setattr(v,'co',v.co+Vector((0,0,.016))) for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]; fin(bm,tile,(a,b+.05,.002),(g.random()*10-5,g.random()*10-5,g.random()*360),0,1)
@D('wires',256)
def _():
    for i in range(5): g=np.random.default_rng(60+i); x,y=(i-2)*.022,g.random()*.03; Lh=.25+.5*g.random(); tube([(x,y,.10),(x+g.normal()*.02,y+g.normal()*.02,-Lh*.4),(x+g.normal()*.09,y+g.normal()*.08,-Lh*.8),(x+g.normal()*.14,y+g.normal()*.12,-Lh)],.0045 if i else .011,[steel,black,red,bluep,plast][i],6,.08)
@D('papers',256)
def _():
    g=np.random.default_rng(9)
    for i in range(6): a=g.normal()*.16,g.normal()*.14; q=g.random()*6; plane(.21,.29,(a[0],a[1],.004+i*.0022),paperm,(-90,0,g.random()*360),4,4,lambda u,v,q=q: -.010*max(0,math.sin(u*3+q)*math.sin(v*2.5+q*2)),False)
# ================================================================ things to carry. Origin: the middle; up is z
@D('bar',256)
def _():
    soft(.112,.030,.018,(0,0,0),L('bar',.35,wear=None),amp=.0012,cut=6,puff=.25,seed=3,lab=front('z')); [box(.012,.034,.0016,(s*.060,0,0),mat('foil',(176,170,160),.3,1),.0004) for s in (-1,1)]
@D('crackers',512)
def _(): box(.13,.062,.19,(0,0,0),L('crackers',.7),.002,lab=lambda bm,uv:[setattr(l[uv],'uv',((((l.vert.co.x*(1 if f.normal.y<0 else -1))/.13+.5)*.664) if abs(f.normal.y)>.5 else (.67+((l.vert.co.y/.062+.5)*.33) if abs(f.normal.x)>.5 else .02),(l.vert.co.z/.19+.5) if abs(f.normal.z)<.5 else .03)) for f in bm.faces for l in f.loops])
def can(n): cyl(.0375,.108,(0,0,0),tin,n=24,b=.0015); lathe([(.0381,-.0475),(.0381,.0475)],L('can_'+n,.45),n=24); [lathe([(.0375,z-.002),(.0392,z),(.0375,z+.002)],tin,n=24) for z in (-.052,.052)]; tube([(-.012,-.004,.0555),(-.012,-.020,.0565),(.012,-.020,.0565),(.012,-.004,.0555)],.0016,tin,6,.006); cyl(.004,.003,(0,0,.0555),tin,n=8)
D('can_beans',256)(lambda:can('beans')); D('can_peaches',256)(lambda:can('peaches')); D('can_soup',256)(lambda:can('soup'))
@D('ration',256)
def _(): cyl(.045,.07,(0,0,0),tin,n=24,b=.002); lathe([(.0456,-.028),(.0456,.028)],L('ration',.6),n=24); lathe([(.045,.030),(.047,.032),(.045,.034)],tin,n=24)
def bag(n,w,h,t,sd): soft(w,t,h,(0,0,0),L(n,.32,wear=None),amp=.0035,cut=8,puff=.42,seed=sd,lab=front('-y')); [box(w*.93,.0022,.012,(0,0,s*h*.47),mat('foil',(176,170,160),.3,1),.0004) for s in (-1,1)]
D('fruit',256)(lambda:bag('fruit',.14,.19,.05,7)); D('crisps',256)(lambda:bag('crisps',.13,.18,.06,8))
@D('cookies',256)
def _(): soft(.19,.055,.06,(0,0,0),L('cookies',.35,wear=None),amp=.002,cut=7,puff=.12,seed=9,lab=front('-y'))
@D('apple',128)
def _(): lathe([(0,-.030),(.014,-.034),(.028,-.026),(.038,-.004),(.038,.012),(.028,.028),(.012,.032),(0,.024)],fruit,n=16,smooth=80); tube([(0,0,.022),(.002,.001,.036),(.006,.002,.046)],.0016,woodd,6,0)
@D('water',256)
def _():
    lathe([(0,-.098),(.022,-.100),(.030,-.096),(.0325,-.088),(.0325,-.050),(.0305,-.046),(.0325,-.042),(.0325,.030),(.0305,.034),(.0325,.038),(.031,.052),(.020,.078),(.013,.088),(.013,.092)],glassy,n=20); lathe([(.0332,-.038),(.0332,.026)],L('water',.35,wear=None),n=20); cyl(.0155,.016,(0,0,.098),white,n=16)
@D('almond',256)
def _(): lathe([(0,-.080),(.026,-.082),(.031,-.076),(.031,.010),(.026,.034),(.015,.056),(.0125,.080),(.0145,.082),(.0145,.088),(.0125,.090)],mat('amber',(150,112,64),.1,0,None,.15,0,8,.05),n=20); lathe([(.0317,-.060),(.0317,.004)],L('almond',.6),n=20); cyl(.0155,.010,(0,0,.092),mat('gold',(180,146,70),.3,1),n=18)
@D('jug',256)
def _():
    box(.15,.15,.20,(0,0,-.03),mat('jugp',(196,200,190),.35,0,None,.25,0,8,.05),.028,seg=4); lathe([(.07,.066),(.04,.10),(.020,.118),(.020,.13)],MATS['jugp'],n=18); cyl(.024,.018,(0,0,.136),bluep,n=16); tube([(0,.055,.05),(0,.105,.075),(0,.07,.125),(0,.016,.112)],.011,MATS['jugp'],10,.03); plane(.125,.05,(0,-.0757,-.03),L('jug',.5))
@D('aid',256)
def _(): box(.17,.115,.045,(0,0,0),white,.007,seg=3); plane(.155,.10,(0,0,.0231),L('aid',.45),(-90,0,0)); box(.17,.115,.0015,(0,0,.006),dark,0); box(.03,.008,.014,(0,-.060,.004),chrome,.002)
@D('notebook',512)
def _(): box(.150,.205,.012,(0,0,0),paperm,.001); [box(.157,.212,.0014,(0,0,s*.0067),L('notebook',.7,wear=(180,170,140)),.0004,lab=front('z')) for s in (-1,1)]; box(.012,.212,.0150,(-.0735,0,0),black,.003)
@D('pencil',128)
def _(): lathe([(0,-.085),(.0035,-.085),(.0037,-.083),(.0037,-.070)],mat('pink',(196,120,110),.8),n=6,rot=(0,90,0)); lathe([(.0039,-.072),(.0039,-.062)],tin,n=8,rot=(0,90,0)); lathe([(.0036,-.062),(.0036,.066)],pencily,n=6,rot=(0,90,0)); lathe([(.0036,.066),(.0012,.080)],paperm,n=6,rot=(0,90,0)); lathe([(.0012,.080),(0,.086)],dark,n=6,rot=(0,90,0))
@D('chalk',128)
def _(): lathe([(0,-.036),(.0045,-.036),(.005,-.034),(.0052,.034),(.0046,.037),(0,.038)],chalkm,n=12,rot=(0,90,0))
@D('compass',256)
def _(): lathe([(0,-.009),(.028,-.009),(.031,-.006),(.031,.006),(.029,.009),(.0262,.009),(.0262,.003)],mat('brass',(150,116,60),.35,1,(190,160,100),.5),n=28); bm=bmesh.new(); bmesh.ops.create_circle(bm,cap_ends=True,segments=28,radius=.0262); fin(bm,L('compass',.4,wear=None),(0,0,.0032),lab=front('z')); tube([(-.007,.032,0),(-.007,.042,0),(.007,.042,0),(.007,.032,0)],.0016,MATS['brass'],6,.005)
@D('needle',128)
def _():                                                                     # the compass needle turns by itself; north is +y
    for s,m in ((1,red),(-1,tin)): bm=bmesh.new(); V=[bm.verts.new(p) for p in ((-.0028,0,0),(.0028,0,0),(0,s*.0205,0),(0,0,.0012))]; [bm.faces.new([V[i] for i in q]) for q in ((0,1,3),(1,2,3),(2,0,3))]; fin(bm,m,(0,0,.0055))
    cyl(.002,.003,(0,0,.006),MATS['brass'],n=8)
@D('map',256)
def _(): plane(.21,.21,(0,0,0),L('plan1',.9,wear=None),(-90,0,0),6,6,lambda u,v:-.003*abs(math.sin(u*9.42))-.002*abs(math.sin(v*9.42)))
@D('note',128)
def _(): plane(.14,.18,(0,0,0),paperm,(-90,0,0),5,5,lambda u,v:-.004*math.sin(u*4+v*3),False)
@D('coin',128)
def _(): cyl(.0121,.0018,(0,0,0),tin,n=18,b=.0004); cyl(.0085,.0021,(0,0,0),tin,n=14,b=.0003)
@D('pack',1024)
def _():                                                                     # canvas rucksack; its back (straps) looks to +y
    soft(.33,.17,.44,(0,0,0),canvas,amp=.008,cut=9,puff=.20,seed=11); soft(.26,.08,.19,(0,-.105,-.09),canvas,amp=.005,cut=6,puff=.22,seed=12); soft(.34,.20,.07,(0,-.012,.20),canvas,amp=.006,cut=7,puff=.25,seed=13); [box(.025,.004,.24,(x,-.112,.11),strap,.001,(6,0,0)) for x in (-.085,.085)]; [box(.036,.008,.026,(x,-.152,-.015),chrome,.002) for x in (-.085,.085)]
    for x in (-.09,.09): tube([(x*.7,.075,.19),(x*1.05,.15,.13),(x*1.2,.155,-.02),(x*1.25,.085,-.17)],.013,strap,8,.08)
    tube([(-.04,.05,.225),(-.035,.05,.262),(.035,.05,.262),(.04,.05,.225)],.008,strap,8,.02)
@D('satchel',512)
def _(): soft(.30,.10,.22,(0,0,0),leather,amp=.005,cut=8,puff=.18,seed=14); soft(.31,.04,.15,(0,-.052,.05),leather,amp=.003,cut=6,puff=.14,seed=15); [box(.022,.006,.10,(x,-.078,-.01),strap,.001) for x in (-.08,.08)]; [box(.03,.006,.022,(x,-.082,-.05),chrome,.002) for x in (-.08,.08)]; tube([(-.145,0,.09),(-.12,.01,.26),(0,.01,.32),(.12,.01,.26),(.145,0,.09)],.008,strap,8,.10)

# ================================================================ things that open: bodies, caps, lids, torn packets, single pieces (python3 tools/make_props.py +)
for q in ('glassy','amber','jugp'):
    if q in MATS: MATS[q]['glass']=1
clear=mat('clear',(196,214,216),.10,0,None,.05,0,8,.03); clear['glass']=1; amb=mat('amb',(170,120,60),.10,0,None,.05,0,8,.04); amb['glass']=1; jugc=mat('jugc',(206,212,204),.30,0,None,.12,0,8,.04); jugc['glass']=1
beansm=mat('beansm',(150,72,30),.25,0,None,.2,.6,170,.35); peachm=mat('peachm',(226,150,52),.2,0,None,.1,.3,60,.15); soupm=mat('soupm',(186,92,38),.2,0,None,.1,.3,70,.25); paste=mat('paste',(176,158,120),.7,0,None,.2,.5,60,.1); oat=mat('oat',(150,98,48),.85,0,(196,150,90),.4,1.,240,.35,wearw=.001); foil=mat('foil',(176,170,160),.3,1); cr=mat('crackm',(214,172,104),.9,0,(236,206,150),.3,.4,200,.14,wearw=.0015); ck=mat('cookm',(206,158,88),.9,0,(226,186,120),.3,.5,180,.16,wearw=.0015); chp=mat('chipm',(222,160,50),.8,0,(240,196,110),.2,.6,220,.2,wearw=.001); apr=mat('aprm',(196,104,30),.5,0,None,.3,.8,90,.25); gz=mat('gauze',(222,216,200),1.,0,None,.4,.8,300,.06)
NEW=len(model_defs)
WP=[(0,-.098),(.022,-.100),(.030,-.096),(.0325,-.088),(.0325,-.050),(.0305,-.046),(.0325,-.042),(.0325,.030),(.0305,.034),(.0325,.038),(.031,.052),(.020,.078),(.0125,.086),(.0125,.103)]
@D('water_b',256)
def _(): lathe(WP,clear,n=20); lathe([(.0332,-.038),(.0332,.026)],L('water',.35,wear=None),n=20); lathe([(.0145,.0855),(.0145,.0875)],clear,n=16)
inset=lambda P,d,top:[(max(0,r_-d),z+(d if i<2 else 0)) for i,(r_,z) in enumerate(P) if z<top]
@D('water_l',128)
def _(): P=inset(WP,.0018,.080); lathe(P+[(0,P[-1][1])],water,n=16)
def capm(n,r_,h,m,ribs=20):
    D(n,128)(lambda:(lathe([(0,-h/2),(r_*.86,-h/2),(r_,-h/2+.001),(r_,h/2-.0015),(r_-.0015,h/2),(0,h/2)],m,n=ribs),[box(.0016,.0012,h*.8,(math.cos(a)*r_,math.sin(a)*r_,-.0005),m,0,(0,0,math.degrees(a)+90)) for a in np.arange(ribs)*6.2832/ribs]))
capm('water_cap',.0155,.016,white); capm('jug_cap',.024,.018,bluep,24)
AP=[(0,-.080),(.026,-.082),(.031,-.076),(.031,.010),(.026,.034),(.015,.056),(.0125,.080),(.0135,.082),(.0135,.092)]
@D('almond_b',256)
def _(): lathe(AP,amb,n=20); lathe([(.0317,-.060),(.0317,.004)],L('almond',.6),n=20)
@D('almond_l',128)
def _(): P=inset(AP,.0016,.070); lathe(P+[(0,P[-1][1])],mat('almondm',(222,208,176),.2,0,None,0,0,8,.03),n=16)
capm('almond_cap',.0155,.011,mat('gold',(180,146,70),.3,1),18)
@D('jug_b',256)
def _(): box(.15,.15,.20,(0,0,-.03),jugc,.028,seg=4); lathe([(.07,.066),(.04,.10),(.020,.118),(.020,.142)],jugc,n=18); tube([(0,.055,.05),(0,.105,.075),(0,.07,.125),(0,.016,.112)],.011,jugc,10,.03); plane(.125,.05,(0,-.0757,-.03),L('jug',.5))
@D('jug_l',128)
def _(): box(.144,.144,.194,(0,0,-.03),water,.026,seg=3); lathe([(0,.060),(.066,.062),(.036,.10),(0,.10)],water,n=14)
def ocan(n,lab,m,r_=.0375,h=.108,wide=False):
    def go():
        lathe([(0,-h/2),(r_-.0015,-h/2),(r_,-h/2+.0015),(r_,h/2),(r_-.0022,h/2),(r_-.0026,h/2-.022)],tin,n=24); lathe([(r_+.0006,-h*.44),(r_+.0006,h*.44)] if not wide else [(r_+.0006,-.028),(r_+.0006,.028)],L(lab,.45 if not wide else .6),n=24); [lathe([(r_,z-.002),(r_+.0017,z),(r_,z+.002)],tin,n=24) for z in (-h/2+.002,h/2-.002)]
        g=np.random.default_rng(len(n)); lathe([(0,h/2-.018),(r_-.002,h/2-.020)],m,n=20)
        for i in range(20 if m is beansm else 11): a,q=g.random()*6.28,(r_-.010)*math.sqrt(g.random()); soft(.015 if m is not peachm else .030,.010,.008,(q*math.cos(a),q*math.sin(a),h/2-.018),m if m is not soupm or i%3 else (bluep if False else fruit if i%2 else green),(0,0,g.random()*360),amp=0,cut=2,puff=.4,seed=i)
    D(n,256)(go)
ocan('open_beans','can_beans',beansm); ocan('open_peaches','can_peaches',peachm); ocan('open_soup','can_soup',soupm); ocan('open_ration','ration',paste,.045,.07,True)
@D('lid',128)
def _(): lathe([(0,0),(.033,0),(.035,.0006),(.0355,.0018),(.0345,.0018),(.033,.0012),(0,.0012)],tin,n=24); tube([(-.012,-.004,.0025),(-.012,-.022,.004),(.012,-.022,.004),(.012,-.004,.0025)],.0016,tin,6,.006); cyl(.004,.003,(0,0,.002),tin,n=8)
def obar(n,L0):                                                              # the wrapper peeled back, the bar with a bite or two gone
    def go():
        soft(.062,.029,.0175,(-.028,0,0),L('bar',.35,wear=None),amp=.0014,cut=5,puff=.2,seed=3,lab=front('z',(0,0,.55,1))); box(.012,.034,.0016,(-.061,0,0),foil,.0004); g=np.random.default_rng(5); soft(L0,.0255,.0145,(.0+L0/2-.004,0,0),oat,amp=.0016,cut=6,puff=.12,seed=8)
        for i in range(5): a=i*72+10; plane(.020,.016,(.010+.004*(i%2),math.cos(math.radians(a))*.0185,math.sin(math.radians(a))*.013),foil if i%2 else L('bar',.35,wear=None),(0,60,a),2,2,lambda u,v:.002*math.sin(u*5+v*3),False)
    D(n,256)(go)
obar('bar_o1',.060); obar('bar_o2',.030)
def obag(n,lab,w,h,t,sd,m):
    def go():
        soft(w,t*1.1,h*.90,(0,0,-h*.05),L(lab,.32,wear=None),amp=.004,cut=8,puff=.30,seed=sd,lab=front('-y',(0,0,1,.9))); box(w*.93,.0022,.012,(0,0,-h*.47),foil,.0004)
        lathe([(w*.36,h*.36),(w*.44,h*.44),(w*.47,h*.50),(w*.455,h*.50),(w*.42,h*.43),(w*.33,h*.33),(0,h*.30)],foil,n=14); o=PARTS[-1]; o.scale=(1,t/w*1.25,1); bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.transform_apply(scale=True,location=False,rotation=False); g=np.random.default_rng(sd)
        for i in range(9): soft(.026,.022,.006,((g.random()-.5)*w*.55,(g.random()-.5)*t*.6,h*(.33+.05*g.random())),m,(g.random()*70-35,g.random()*70-35,g.random()*360),amp=.001,cut=2,puff=.2,seed=i)
    D(n,256)(go)
obag('open_fruit','fruit',.14,.19,.05,7,apr); obag('open_crisps','crisps',.13,.18,.06,8,chp)
@D('open_cookies',256)
def _():
    soft(.150,.056,.061,(-.020,0,0),L('cookies',.35,wear=None),amp=.0024,cut=7,puff=.10,seed=9,lab=front('-y',(0,0,.8,1))); g=np.random.default_rng(3)
    for i in range(4): cyl(.0245,.007,(.050+i*.009,0,.0),ck,(4*i,90,0),18,.002)
    for i in range(6): a=i*60; plane(.026,.022,(.058,math.cos(math.radians(a))*.031,math.sin(math.radians(a))*.031),foil,(0,70,a),2,2,lambda u,v:.003*math.sin(u*5+v*3),False)
@D('open_crackers',512)
def _():
    W,Dp,Hh,t=.13,.062,.19,.0012; box(W,Dp,Hh-.004,(0,0,-.002),L('crackers',.7),.001,lab=lambda bm,uv:[setattr(l[uv],'uv',((((l.vert.co.x*(1 if f.normal.y<0 else -1))/.13+.5)*.664) if abs(f.normal.y)>.5 else (.67+((l.vert.co.y/.062+.5)*.33) if abs(f.normal.x)>.5 else .02),(l.vert.co.z/.186+.5) if abs(f.normal.z)<.5 else .03)) for f in bm.faces for l in f.loops]); box(W-.004,Dp-.004,.002,(0,0,.0925),dark,0)
    for s,a in ((-1,28),(1,60)): h=.055; box(W-.002,t,h,(0,s*(Dp/2+math.sin(math.radians(a))*h/2),Hh/2+math.cos(math.radians(a))*h/2-.002),cardin,.0004,(s*-a,0,0))
    for x in (-.031,.031):
        for i in range(6): box(.046,.0045,.046,(x,-.022+i*.0078,.080+.003*(i%2)),cr,.0012,(3*(i%3)-3,0,2*(i%2)))
@D('open_aid',256)
def _(): box(.17,.115,.034,(0,0,-.0055),white,.006,seg=3); box(.160,.105,.002,(0,0,.0112),dark,0); cyl(.020,.040,(-.045,0,.012),gz,(90,0,0),18); cyl(.020,.040,(.002,.0,.012),gz,(90,0,0),18); box(.045,.07,.010,(.05,0,.012),gz,.002); box(.03,.008,.012,(0,-.060,.0),chrome,.002)
@D('aid_lid',128)
def _(): box(.17,.115,.012,(0,-.0575,.0),white,.005,seg=2); plane(.155,.10,(0,-.0575,.0062),L('aid',.45),(-90,0,0))   # origin: the hinge at the back
@D('cracker',128)
def _(): box(.048,.048,.005,(0,0,0),cr,.0015); [cyl(.0013,.0054,(x,y,0),oat,n=6,b=0) for x in (-.015,0,.015) for y in (-.015,0,.015)]
@D('cookie',128)
def _(): cyl(.026,.008,(0,0,0),ck,n=20,b=.0025); [cyl(.0015,.0084,(.016*math.cos(a),.016*math.sin(a),0),oat,n=6,b=0) for a in np.arange(0,6.2,1.05)]
@D('chip',128)
def _(): bm=bmesh.new(); V=[bm.verts.new((.030*math.cos(a),.026*math.sin(a),.006*math.cos(2*a))) for a in np.arange(12)*6.2832/12]; f=bm.faces.new(V); bmesh.ops.triangulate(bm,faces=[f]); e=bmesh.ops.extrude_face_region(bm,geom=list(bm.faces)); [setattr(v,'co',v.co+Vector((0,0,.0016))) for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]; fin(bm,chp,smooth=70)
@D('apricot',128)
def _(): soft(.030,.026,.010,(0,0,0),apr,amp=.0025,cut=4,puff=.35,seed=6)
@D('gauze',128)
def _(): cyl(.021,.045,(0,0,0),gz,(90,0,0),20,.002); [cyl(.0175-.004*i,.0455,(0,0,0),gz,(90,0,0),16,.001) for i in range(3)]; box(.022,.044,.0012,(.018,0,-.0195),gz,.0003)
R0=len(model_defs)
@D('radio',1024)
def _():                                                                     # a portable tape player, about 1981; its front looks to -y
    g=mat('gunm',(92,90,84),.42,1,(170,166,152),.4,.03); bl=mat('radb',(38,37,34),.55,0,(98,94,84),.35,.08); box(.44,.115,.235,(0,0,.1275),bl,.010,seg=3); box(.425,.006,.215,(0,-.0585,.1275),g,.003)
    for x in (-.150,.150):
        lathe([(.068,0),(.071,.004),(.069,.008),(.063,.0085),(.060,.002),(.030,-.012),(.018,-.013),(.016,-.006),(.008,-.001),(0,.0)],chrome,(x,-.061,.105),(90,0,0),30)
        lathe([(.0585,.0045),(.0565,.0055),(0,.0085)],mat('mesh',(30,29,27),.7,0,None,.2,.9,900,.3),(x,-.0605,.105),(90,0,0),26)
    box(.128,.008,.080,(0,-.0625,.088),bl,.004); box(.104,.004,.056,(0,-.0668,.090),mat('win',(20,20,18),.12,0,None,0),.002); box(.086,.0022,.040,(0,-.0692,.090),paperm,.003); box(.052,.0024,.014,(0,-.0702,.090),dark,.002); [cyl(.0062,.004,(x,-.071,.090),plast,(90,0,0),12) for x in (-.017,.017)]
    [box(.021,.016,.012,(-.0575+i*.023,-.066,.034),chrome if i!=1 else red,.002) for i in range(6)]; box(.25,.003,.030,(0,-.0625,.212),mat('dial',(206,196,160),.3,0,None,.2),.002); [box(.0008,.001,.010 if i%5 else .018,(-.115+i*.0077,-.0645,.215),dark,0) for i in range(31)]; box(.0018,.002,.026,(.031,-.0650,.212),red,0)
    [cyl(.014,.016,(x,-.066,.212),chrome,(90,0,0),20) for x in (-.160,.160)]; [cyl(.0055,.014,(x,-.012,.250),chrome,n=12) for x in (-.05,-.02,.01)]; tube([(-.205,.01,.15),(-.205,.01,.300),(.205,.01,.300),(.205,.01,.15)],.0085,chrome,10,.03); tube([(.17,.045,.24),(.33,.05,.47)],.0024,chrome,8,0); cyl(.0045,.008,(.33,.05,.472),chrome,n=10); [box(.03,.02,.008,(x,y,.005),rubber,.002) for x in (-.17,.17) for y in (-.03,.03)]
@D('polaroid',128)
def _(): box(.088,.0012,.107,(0,0,0),paperm,.0004)
@D('pin',128)
def _(): lathe([(0,-.001),(.0045,0),(.0048,.002),(.0025,.0035),(.0025,.008),(.0048,.010),(.0048,.012),(0,.0125)],red,(0,0,0),(90,0,0),14)
@D('clip',256)
def _(): box(.30,.004,.40,(0,.002,0),mat('hardb',(104,70,38),.7,0,(150,112,70),.35,.2,120,.14),.004); box(.11,.012,.030,(0,-.006,.182),chrome,.004); box(.12,.004,.012,(0,-.012,.166),chrome,.002); tube([(-.045,-.008,.190),(-.040,-.014,.215),(.040,-.014,.215),(.045,-.008,.190)],.0025,chrome,8,.012)
@D('watch',256)
def _():                                                                     # a digital watch, the strap closed; face up (z), strap runs along y
    pl=mat('wplast',(40,40,37),.45,0,(84,82,74),.3,.04); lathe([(0,-.0045),(.0165,-.0045),(.0185,-.003),(.0185,.002),(.0165,.0045),(0,.0045)],pl,n=8,rot=(0,0,22.5)); box(.0345,.031,.0085,(0,0,.0002),pl,.003,seg=3); box(.026,.0195,.0012,(0,.0015,.0045),mat('wlcd',(128,140,112),.15,0,None,0,0,8,.02),.0008); [box(.0032,.0045,.0026,(s*.0182,y,0),chrome,.0007) for s in (-1,1) for y in (-.0085,.0085)]
    P=[(0,.034*math.cos(a)*.80,-.026+.0275*math.sin(a)) for a in np.linspace(math.radians(118),math.radians(422),15)]
    for q0,q1 in zip(P,P[1:]): a,b=Vector(q0),Vector(q1); d=b-a; box(.0185,d.length*1.10,.0028,tuple((a+b)/2),rubber,.0006,(math.degrees(math.atan2(d.z,d.y)),0,0),1)
    box(.022,.010,.004,(0,0,-.0545),chrome,.001)
B0=len(model_defs)
# ================================================================ salvage, and what people build from it (python3 tools/make_props.py build+)
pine=mat('pine',(186,146,92),.75,0,(214,182,132),.45,.18,7,.20,grain=(1.1,15,15)); piney=mat('piney',(182,142,90),.75,0,(214,182,132),.45,.18,7,.20,grain=(15,1.1,15)); pinez=mat('pinez',(184,144,92),.75,0,(214,182,132),.45,.18,7,.20,grain=(15,15,1.1)); gyp=mat('gyp',(196,192,180),.95,0,(222,220,210),.35,.4,120,.08); ypaper=mat('ypaper',(172,150,74),.85,0,(188,170,116),.3,.12,50,.10); brownp=mat('brownp',(150,132,104),.95,0,None,.4,.12,50,.1); wool=mat('wool',(206,158,146),1.,0,None,.35,1.3,130,.22); cloth=mat('cloth',(124,96,60),.97,0,None,.5,.6,230,.18); cloth2=mat('cloth2',(94,98,76),.97,0,None,.5,.6,230,.18); conc=mat('conc',(140,136,124),.95,0,(168,164,152),.4,1.0,60,.18); galv=mat('galv',(150,152,146),.4,1,(120,96,66),.45,.08); lampw=mat('lampw',(236,226,186),.6,0,None,.1,0,8,.04); lampw['glow']=1; screw=mat('screw',(120,116,104),.4,1,None,.4)
def pk(sx,sy,sz,at,rot=(0,0,0),m=None): a=max((sx,0),(sy,1),(sz,2))[1]; return box(sx,sy,sz,at,m or (pine,piney,pinez)[a],.0025,rot,1)
def scr(*P): [cyl(.004,.003,p[:3],screw,(90,0,0) if len(p)<4 else p[3],8,.0006) for p in P]
def shard(m1,m2,w,h,t,sd,at=(0,0,0),rot=(0,0,0),n=9):                       # a broken plate: paper on both sides, crumbly edge
    g=np.random.default_rng(sd); A=[(a+g.normal()*.12,.62+.42*g.random()) for a in np.linspace(0,6.283,n,endpoint=False)]; 
    for z,k,m in ((0,1.0,gyp),(t*.52,.985,m1),(-t*.52,.97,m2)):
        bm=bmesh.new(); V=[bm.verts.new((math.cos(a)*r_*w/2*k,math.sin(a)*r_*h/2*k,0)) for a,r_ in A]; f=bm.faces.new(V); e=bmesh.ops.extrude_face_region(bm,geom=[f]); tt=t if m is gyp else .0006; [setattr(v,'co',v.co+Vector((0,0,tt))) for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]; [setattr(v,'co',v.co-Vector((0,0,tt/2))) for v in bm.verts]; fin(bm,m,(at[0],at[1],at[2]+z),rot,0,1)
@D('drywall',256)
def _(): shard(ypaper,brownp,.24,.19,.0127,4); shard(ypaper,brownp,.10,.08,.0127,8,(.09,-.055,.016),(8,5,40),7)
@D('stud',128)
def _(): box(.62,.038,.089,(0,0,0),pine,.0025,seg=1); [cyl(.0016,.05,(x,.0,.045),screw,(0,12*s,0),6,.0004) for x,s in ((-.27,1),(.25,-1))]
@D('studf',256)
def _(): box(.038,.089,2.62,(0,0,1.33),pinez,.002,seg=1); [scr((x,-.0452,z)) for x in (0,) for z in np.arange(.3,2.6,.4)]
@D('scrap',256)
def _(): box(.095,.055,.0015,(0,0,-.018),galv,.0003); [box(.095,.0015,.036,(0,y,0),galv,.0003) for y in (-.027,.027)]; [box(.0015,.055,.036,(x,0,0),galv,.0003) for x in (-.047,.047)]; box(.15,.028,.0025,(.02,.012,.021),galv,.0004,(6,4,24)); box(.0025,.026,.09,(-.055,-.01,.02),galv,.0004,(0,38,10)); [cyl(.006,.004,(x,-.028,0),steel,(90,0,0),10) for x in (-.02,.02)]
@D('wire',256)
def _():
    P=[]; [P.append((.055*math.cos(a)*(1+.05*math.sin(a*2.3)),.055*math.sin(a)*(1+.06*math.cos(a*1.7)),-.012+.0032*a/6.283*1.6+.002*math.sin(a*3))) for a in np.linspace(0,6.283*4.2,66)]; tube(P,.0032,black,6,0); tube([(.055,.01,.012),(.09,.03,.018),(.12,.01,.010)],.0032,black,6,.02); tube([(.118,.011,.010),(.135,.004,.012)],.0013,copper,5,0); tube([(.118,.012,.011),(.133,.018,.014)],.0013,copper,5,0)
@D('wirev',128)
def _(): tube([(0,0,-.75),(.012,.01,-.4),(-.010,-.006,0),(.008,.008,.35),(0,0,.75)],.0045,black,6,.10); [box(.016,.012,.004,(0,0,z),galv,.0005) for z in (-.6,-.05,.5)]
@D('insul',256)
def _(): soft(.19,.15,.085,(0,0,0),wool,amp=.017,cut=7,puff=.40,seed=31)
@D('insulv',256)
def _(): soft(.34,.12,.52,(0,0,0),wool,amp=.012,cut=8,puff=.16,seed=32)
@D('nails',128)
def _():
    g=np.random.default_rng(6)
    for i in range(9): a=g.random()*180; at=(g.normal()*.014,g.normal()*.014,.003+i*.0018); lathe([(0,-.030),(.0015,-.026),(.0015,.027),(.0036,.0275),(.0036,.029),(0,.029)],screw,at,(90+g.normal()*8,0,a),6)
@D('concrete',256)
def _(): soft(.17,.14,.11,(0,0,0),conc,amp=.020,cut=4,puff=.30,seed=33); tube([(-.05,.02,.03),(.10,.03,.045)],.005,mat('rebar',(112,70,44),.8,1,None,.3),6,0)
@D('fabricr',128)
def _(): [box(.20,.15,.010,(0,0,-.018+i*.0105),cloth if i%2 else cloth2,.004,(0,0,i*2.4-3),2) for i in range(4)]
@D('hammer',256)
def _(): lathe([(0,-.150),(.0125,-.150),(.0155,-.12),(.0125,-.06),(.0105,.05),(.0115,.125),(0,.126)],mat('hick',(172,128,74),.5,0,(200,164,110),.4,.1,6,.2,grain=(14,14,1.2)),n=12); box(.022,.024,.030,(0,0,.137),steel,.003); lathe([(0,0),(.0125,0),(.0135,.004),(.0115,.012),(.0085,.022),(.0095,.036),(0,.036)],steel,(-.048,0,.137),(0,90,0),14); [box(.052,.007,.012,(.036,y,.133),steel,.003,(0,14,s*7)) for y,s in ((-.007,-1),(.007,1))]
@D('crowbar',256)
def _(): tube([(0,0,-.30),(0,0,.24),(.012,0,.285),(.045,0,.305),(.075,0,.285)],.0085,mat('crow',(120,30,22),.5,0,(110,104,94),.4),8,.03); [box(.05,.011,.006,(.088,y,.262),steel,.002,(0,52,s*8)) for y,s in ((-.007,-1),(.007,1))]; box(.024,.007,.05,(0,.004,-.315),steel,.002,(12,0,0))
# --- furniture: 2 x 4, board and screws, stuffed with what came out of the wall
@D('c_chair',384)
def _(): [pk(.038,.06,.44,(x,y,.22)) for x in (-.19,.19) for y in (-.19,)]; [pk(.038,.06,.92,(x,.20,.46),(-3,0,0)) for x in (-.19,.19)]; [pk(.44,.085,.02,(0,-.17+i*.095,.45)) for i in range(5)]; [pk(.42,.02,.07,(0,.205+.012*i,.62+i*.115)) for i in range(3)]; [pk(.02,.36,.05,(x,0,.25)) for x in (-.21,.21)]; scr(*[(x,-.222,.36) for x in (-.19,.19)])
@D('c_armchair',512)
def _(): [pk(.09,.78,.04,(x,0,.60)) for x in (-.36,.36)]; [pk(.05,.05,.60,(x,y,.30)) for x in (-.36,.36) for y in (-.34,.32)]; [pk(.72,.04,.09,(0,y,.26)) for y in (-.34,.32)]; [pk(.02,.62,.09,(x,0,.26)) for x in (-.36,.36)]; soft(.62,.62,.16,(0,-.03,.39),cloth,amp=.007,cut=7,puff=.22,seed=51); soft(.62,.16,.52,(0,.27,.68),cloth,(-12,0,0),.008,7,.24,52)
@D('c_couch',512)
def _(): [pk(.09,.82,.04,(x,0,.60)) for x in (-.86,.86)]; [pk(.05,.05,.60,(x,y,.30)) for x in (-.86,0,.86) for y in (-.35,.34) if not(x==0 and y<0)]; [pk(1.72,.04,.10,(0,y,.26)) for y in (-.35,.34)]; [soft(.82,.66,.17,(x,-.03,.39),cloth2,amp=.008,cut=7,puff=.22,seed=60+i) for i,x in enumerate((-.42,.42))]; [soft(.82,.17,.52,(x,.28,.68),cloth2,(-12,0,0),.009,7,.24,70+i) for i,x in enumerate((-.42,.42))]
def bed(n,w): 
    def go():
        [pk(.07,.07,.34 if y<0 else .82,(x,y,.17 if y<0 else .41)) for x in (-w/2+.03,w/2-.03) for y in (-.97,.97)]; [pk(.03,1.9,.14,(x,0,.24)) for x in (-w/2+.02,w/2-.02)]; [pk(w,.03,.14,(0,y,.24)) for y in (-.98,.98)]; [pk(w-.06,.025,.10,(0,.98,.52+i*.13)) for i in range(3)]; soft(w-.05,1.88,.17,(0,0,.385),tick,amp=.009,cut=9,puff=.10,seed=80); soft(w-.02,1.25,.06,(0,-.30,.468),cloth2,amp=.012,cut=9,puff=.12,seed=81)
        for i in range(1 if w<1.2 else 2): soft(.52,.34,.11,((0 if w<1.2 else (-.34,.34)[i]),.74,.50),tick,(6,0,3*i),.008,6,.32,82+i)
    D(n,512)(go)
bed('c_bed',.94); bed('c_bed2',1.5)
@D('c_table',384)
def _(): [pk(1.2,.115,.024,(0,-.30+i*.12,.74)) for i in range(6)]; [pk(.05,.07,.73,(x,y,.365)) for x in (-.52,.52) for y in (-.28,.28)]; [pk(1.06,.024,.08,(0,y,.68)) for y in (-.28,.28)]; [pk(.024,.56,.08,(x,0,.68)) for x in (-.52,.52)]
@D('c_desk',384)
def _(): [pk(1.3,.115,.024,(0,-.24+i*.12,.74)) for i in range(5)]; [pk(.05,.05,.73,(x,y,.365)) for x in (-.60,.60) for y in (-.24,.24)]; box(1.16,.012,.34,(0,.25,.52),gyp,.002); [box(.012,.48,.46,(x,0,.48),gyp,.002) for x in (.20,.60)]; pk(.40,.48,.018,(.40,0,.26)); pk(.40,.48,.018,(.40,0,.50))
@D('c_bookshelf',384)
def _(): [pk(.024,.26,1.90,(x,0,.95)) for x in (-.42,.42)]; [pk(.82,.26,.024,(0,0,z)) for z in (.08,.44,.80,1.16,1.52,1.88)]; box(.84,.010,1.88,(0,.128,.95),brownp,.001)
@D('c_shelf',384)
def _(): [pk(.05,.05,1.80,(x,y,.90)) for x in (-.55,.55) for y in (-.20,.20)]; [pk(1.14,.10,.022,(0,-.16+j*.107,z)) for z in (.20,.72,1.24,1.76) for j in range(4)]; [pk(.022,.40,.05,(x,0,z-.03)) for x in (-.58,.58) for z in (.20,.72,1.24,1.76)]
@D('c_cabinet',384)
def _(): [box(.016,.44,.88,(x,0,.45),gyp,.002) for x in (-.44,.44)]; box(.88,.012,.88,(0,.215,.45),gyp,.002); [pk(.92,.115,.024,(0,-.18+i*.12,.90)) for i in range(4)]; [pk(.86,.42,.018,(0,0,z)) for z in (.05,.46)]; [pk(.04,.04,.88,(x,-.20,.45)) for x in (-.43,.43)]
@D('c_cabinet_door',256)
def _(): [pk(.136,.018,.80,(.073+i*.14,-.009,0)) for i in range(3)]; [pk(.40,.016,.07,(.215,-.026,z)) for z in (-.28,.28)]; box(.02,.03,.10,(.385,-.036,.02),galv,.003); [box(.05,.006,.03,(.02,-.02,z),galv,.001) for z in (-.28,.28)]
@D('c_nightstand',256)
def _(): [pk(.04,.04,.50,(x,y,.25)) for x in (-.19,.19) for y in (-.16,.16)]; [pk(.44,.09,.02,(0,-.14+i*.094,.51)) for i in range(4)]; pk(.40,.34,.018,(0,0,.18)); [box(.010,.32,.20,(x,0,.40),gyp,.001) for x in (-.20,.20)]
@D('c_workbench',512)
def _():
    [pk(1.5,.14,.045,(0,-.29+i*.145,.86)) for i in range(5)]; [pk(.089,.089,.84,(x,y,.42)) for x in (-.66,.66) for y in (-.27,.27)]; [pk(1.24,.038,.089,(0,y,.18)) for y in (-.27,.27)]; [pk(1.24,.12,.02,(0,-.20+i*.13,.235)) for i in range(4)]; box(1.4,.012,.55,(0,.345,1.16),brownp,.002); [pk(.04,.03,.60,(x,.33,1.14)) for x in (-.66,.66)]
    box(.16,.06,.05,(-.52,-.33,.91),steel,.006); cyl(.008,.18,(-.52,-.42,.91),steel,(90,0,0),10); tube([(-.60,-.50,.91),(-.44,-.50,.91)],.006,steel,8,0); [cyl(.003,.05,(-.3+i*.12,.32,1.26+.05*(i%2)),screw,(90,0,0),6) for i in range(6)]; tube([(.18,.325,1.20),(.18,.325,1.02)],.010,mat('hick2',(172,128,74),.5),8,0); box(.09,.02,.025,(.18,.325,1.21),steel,.003)
@D('c_crate',384)
def _():
    for s in (-1,1): [pk(.60,.014,.105,(0,s*.20,.07+i*.112)) for i in range(4)]; [pk(.014,.40,.105,(s*.30,0,.07+i*.112)) for i in range(4)]
    [pk(.045,.045,.45,(x,y,.235)) for x in (-.27,.27) for y in (-.17,.17)]; [pk(.58,.095,.014,(0,-.145+i*.098,.022)) for i in range(4)]
@D('c_crate_lid',256)
def _(): [pk(.62,.100,.016,(0,-.053-i*.104,.008)) for i in range(4)]; [pk(.05,.38,.018,(x,-.21,.024)) for x in (-.2,.2)]; tube([(-.06,-.425,.0),(-.06,-.45,.01),(.06,-.45,.01),(.06,-.425,.0)],.006,strap,8,.02)
@D('c_lamp',384)
def _():
    pk(.34,.09,.03,(0,0,.015)); pk(.09,.34,.03,(0,0,.040)); pk(.038,.038,1.42,(0,0,.75)); tube([(0,-.022,.06),(0,-.024,1.40)],.004,black,6,0); lathe([(.15,1.36),(.105,1.62),(.10,1.62),(.145,1.36)],mat('shade',(214,196,146),.9,0,None,.2,.3,100,.08),n=18); lathe([(0,1.44),(.022,1.45),(.032,1.485),(.022,1.52),(0,1.53)],lampw,n=14); tube([(.03,-.1,.012),(.12,-.24,.006),(.26,-.26,.006)],.004,black,6,.06)
@D('c_lampw',256)
def _(): pk(.12,.022,.20,(0,-.011,0)); tube([(0,-.022,.03),(0,-.10,.05),(0,-.115,.0)],.008,galv,8,.03); lathe([(.030,.0),(.075,-.075),(.071,-.075),(.027,.0)],galv,(0,-.115,.0),n=16); lathe([(0,-.085),(.020,-.075),(.028,-.050),(.016,-.018),(0,-.012)],lampw,(0,-.115,0),n=12)
@D('c_lampc',256)
def _(): cyl(.05,.022,(0,0,-.011),galv); tube([(0,0,-.02),(0,0,-.26)],.0035,black,6,0); lathe([(.02,-.24),(.05,-.255),(.15,-.33),(.146,-.33),(.045,-.262)],galv,n=20); lathe([(0,-.355),(.024,-.345),(.034,-.315),(.02,-.275),(0,-.27)],lampw,n=12)
@D('c_barrel',384)
def _(): lathe([(0,.0),(.27,.0),(.285,.012),(.285,.29),(.293,.30),(.285,.31),(.285,.57),(.293,.58),(.285,.59),(.285,.86),(.292,.872),(.28,.88),(.27,.866),(0,.866)],mat('drum',(58,84,96),.5,0,(130,100,72),.5,.06),n=26); cyl(.03,.02,(.17,0,.876),steel); tube([(0,-.285,.14),(0,-.33,.14),(0,-.34,.115)],.012,chrome,8,.02); box(.05,.012,.010,(0,-.31,.165),red,.003)
@D('c_picture',256)
def _(): plane(.44,.44,(0,-.012,0),L('plan2',.9,wear=None)); [pk(.52,.022,.035,(0,-.011,z)) for z in (-.24,.24)]; [pk(.035,.022,.45,(x,-.011,0)) for x in (-.24,.24)]
@D('c_plant',256)
def _():
    lathe([(0,.002),(.075,.002),(.10,.16),(.106,.165),(.098,.165),(.092,.14),(0,.14)],tin,n=16); g=np.random.default_rng(14); gr=mat('leafg',(84,104,58),.8,0,None,.3)
    for i in range(9): a=i*.70; h=.34+.30*g.random(); r_=.10+.13*g.random(); tube([(0,0,.13),(r_*.3*math.cos(a),r_*.3*math.sin(a),.13+h*.6),(r_*math.cos(a),r_*math.sin(a),.13+h)],.0028,copper,5,.08); plane(.075,.17,(r_*1.15*math.cos(a),r_*1.15*math.sin(a),.13+h+.02),gr if i%4 else ypaper,(-46,0,math.degrees(a)+90),2,4,lambda u,v:.02*math.sin(v*3)+.012*abs(u-.5),False)
@D('c_rug',256)
def _(): soft(1.5,1.0,.016,(0,0,.008),cloth,amp=.002,cut=8,puff=.02,seed=91); [box(1.36,.07,.004,(0,y,.017),cloth2,.001) for y in (-.36,-.24,.24,.36)]
@D('c_floor',256)
def _(): [pk(1.196,.145,.024,(0,-.525+i*.150,.088)) for i in range(8)]; [pk(.04,1.18,.075,(x,0,.038)) for x in (-.56,0,.56)]
@D('c_ceil',256)
def _(): box(1.196,1.196,.0127,(0,0,.006),gyp,.001); [pk(1.18,.038,.07,(0,y,.048)) for y in (-.55,0,.55)]; [scr((x,y,-.0005,(0,0,0))) for x in (-.5,-.2,.2,.5) for y in (-.55,0,.55)]
@D('c_stairs',384)
def _(): [pk(.80,.27,.030,(0,-.48+i*.24,.165+i*.18)) for i in range(5)]; [box(.040,1.46,.20,(x,.0,.40),pine,.003,(36.9,0,0),1) for x in (-.36,.36)]; [pk(.05,.05,.86,(x,.52,.43)) for x in (-.36,.36)]
@D('c_window',384)
def _(): [pk(.05,.16,1.10,(x,0,1.45)) for x in (-.375,.375)]; [pk(.80,.16,.05,(0,0,z)) for z in (.925,1.975)]; pk(.03,.05,1.0,(0,0,1.45)); pk(.70,.05,.03,(0,0,1.45)); pk(.88,.24,.03,(0,0,.90))
@D('c_window_b',128)
def _(): box(.70,.006,1.0,(0,0,1.45),clear,0)
@D('c_door',384)
def _(): [pk(.145,.030,2.02,(.078+i*.149,0,1.02)) for i in range(6)]; [pk(.86,.024,.12,(.45,s*.026,z)) for s in (-1,1) for z in (.35,1.70)]; [box(.12,.024,1.45,(.45,s*.026,1.02),pinez,.003,(0,s*0+31,0),1) for s in (-1,1)]; [tube([(.82,s*.03,.94),(.82,s*.07,.94),(.82,s*.07,1.10),(.82,s*.03,1.10)],.009,galv,8,.02) for s in (-1,1)]; [box(.10,.044,.04,(.05,0,z),galv,.003) for z in (.35,1.70)]
@D('c_doorframe',256)
def _(): [pk(.05,.22,2.10,(x,0,1.05)) for x in (-.475,.475)]; pk(1.0,.22,.05,(0,0,2.075))
if only=={'build+'}: only={d[0] for d in model_defs[B0:]}
if only=={'radio+'}: only={d[0] for d in model_defs[R0:B0]}
if only=={'+'}: only={d[0] for d in model_defs[NEW:R0]}
# ---------------------------------------------------------------- build, unwrap, bake
names=[]
for name,size,fn in model_defs:
    if only and name not in only: continue
    PARTS=[]; fn(); P=PARTS; bpy.ops.object.select_all(action='DESELECT')
    for o in P: o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    for o in P:
        me=o.data; ca=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); mt=me.materials[0]['metal']; gl=me.materials[0].get('glass',0); gw=me.materials[0].get('glow',0); [setattr(d,'color',(mt,gl,gw,1)) for d in ca.data]
        if 'lab' not in me.uv_layers: me.uv_layers.new(name='lab')
    if len(P)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; o.name=o.data.name=name; uv=o.data.uv_layers.new(name='UV'); o.data.uv_layers.active=uv; uv.active_render=True; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.008 if size>=256 else .02,area_weight=0,scale_to_bounds=False); bpy.ops.uv.pack_islands(margin=.008 if size>=256 else .02,rotate=True); bpy.ops.object.mode_set(mode='OBJECT'); names.append((name,size)); o.hide_render=True
print('built',len(names),{n:len(bpy.data.objects[n].data.polygons) for n,_ in names})
def bake(o,size,kind):
    im=bpy.data.images.new('t',size,size,float_buffer=False,is_data=kind!='DIFFUSE'); 
    for m in {s.material for s in o.material_slots}:
        nt=m.node_tree; t=nt.nodes.get('BAKE') or nt.nodes.new('ShaderNodeTexImage'); t.name='BAKE'; t.image=im; nt.nodes.active=t
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; S.render.bake.margin=6; S.render.bake.use_pass_direct=S.render.bake.use_pass_indirect=False; S.render.bake.use_pass_color=True; S.cycles.samples={'AO':32}.get(kind,6); bpy.ops.object.bake(type=kind); a=np.empty(size*size*4,'f4'); im.pixels.foreach_get(a); bpy.data.images.remove(im); return a.reshape(size,size,4)[...,:3]
from PIL import Image
for name,size in names:
    if not only and os.path.exists(f'{WORK}/{name}.npz') and os.environ.get('KEEP'): continue
    o=bpy.data.objects[name]; o.hide_render=False; c=bake(o,size,'DIFFUSE'); r_=bake(o,size,'ROUGHNESS'); n=bake(o,size,'NORMAL'); S.world.light_settings.distance=.35; ao=bake(o,size,'AO'); o.hide_render=True; np.savez_compressed(f'{WORK}/{name}.npz',c=c.astype('f2'),r=r_[...,:1].astype('f2'),n=n.astype('f2'),ao=ao[...,:1].astype('f2')); print(name,size,flush=True)
bpy.ops.wm.save_as_mainfile(filepath=WORK+(os.environ.get('SAVE','/props3.blend' if 'radio' in only else ('/props5.blend' if 'c_table' in only else '/props2.blend')) if only else '/props.blend'))
