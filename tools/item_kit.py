"""Shapes and materials for the things one carries, on top of make_props.py: swept rods, wrapped packets, cut stone, torn board, real wear."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); _src=open(HERE+'/make_props.py').read(); _argv=sys.argv; sys.argv=['x']; exec(_src[:_src.index('# ================================================================ furniture. Front')],globals()); sys.argv=_argv
from mathutils import noise as mno
def nz(p,s=1.,seed=0): return mno.noise(Vector((p[0]*s+seed*7.3,p[1]*s-seed*3.1,p[2]*s+seed*1.7)))
def fbm(p,s,seed=0,o=4): return sum(nz(p,s*2**i,seed+i)*.5**i for i in range(o))
class Nd:                                                                    # small words for shader nodes
    def __init__(s,m,grain=None):
        s.n,s.l=m.node_tree.nodes,m.node_tree.links; tc=s.n.new('ShaderNodeTexCoord'); s.o=tc.outputs['Object']; s.g=s.o; s.grain=grain
    def st(s,x,y,z,r=(0,0,0)): m=s.n.new('ShaderNodeMapping'); m.inputs['Scale'].default_value=(x,y,z); m.inputs['Rotation'].default_value=[math.radians(a) for a in r]; s.l.new(s.o,m.inputs[0]); return m.outputs[0]
    def put(s,sock,v): (s.l.new(v,sock) if hasattr(v,'is_output') else setattr(sock,'default_value',lin(v) if isinstance(v,tuple) and len(v)==3 and sock.type=='RGBA' else v))
    def noise(s,sc,det=6,v=None,rough=.55,dist=0.): x=s.n.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=sc; x.inputs['Detail'].default_value=det; x.inputs['Roughness'].default_value=rough; x.inputs['Distortion'].default_value=dist; s.l.new(v or s.o,x.inputs['Vector']); return x.outputs[0]
    def vor(s,sc,what='F1',v=None,out='Distance',rnd=1.): x=s.n.new('ShaderNodeTexVoronoi'); x.feature={'F1':'F1','edge':'DISTANCE_TO_EDGE'}[what]; x.inputs['Scale'].default_value=sc; x.inputs['Randomness'].default_value=rnd; s.l.new(v or s.o,x.inputs['Vector']); return x.outputs[out]
    def wave(s,sc,ax='X',dist=0.,v=None,det=2,dsc=1.,ring=False): x=s.n.new('ShaderNodeTexWave'); x.wave_type='RINGS' if ring else 'BANDS'; setattr(x,'rings_direction' if ring else 'bands_direction',ax); x.inputs['Scale'].default_value=sc; x.inputs['Distortion'].default_value=dist; x.inputs['Detail'].default_value=det; x.inputs['Detail Scale'].default_value=dsc; s.l.new(v or s.o,x.inputs['Vector']); return x.outputs[1]
    def ramp(s,v,a,b,c=0.,d=1.): x=s.n.new('ShaderNodeMapRange'); x.inputs['From Min'].default_value=a; x.inputs['From Max'].default_value=b; x.inputs['To Min'].default_value=c; x.inputs['To Max'].default_value=d; s.put(x.inputs['Value'],v); return x.outputs['Result']
    def m(s,op,a,b=0.,clamp=False): x=s.n.new('ShaderNodeMath'); x.operation=op; x.use_clamp=clamp; s.put(x.inputs[0],a); s.put(x.inputs[1],b); return x.outputs[0]
    def mix(s,f,a,b,t='MIX'):
        x=s.n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type=t; i=[q for q in x.inputs if q.name in('A','B') and q.type=='RGBA']; s.put(x.inputs[0],f); s.put(i[0],a); s.put(i[1],b); return [q for q in x.outputs if q.type=='RGBA'][0]
    def img(s,name,uv='lab',data=False): t=s.n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'{LAB}/{name}.png',check_existing=True); u=s.n.new('ShaderNodeUVMap'); u.uv_map=uv; s.l.new(u.outputs[0],t.inputs[0]); return t.outputs['Color']
    def sep(s,v=None): x=s.n.new('ShaderNodeSeparateXYZ'); s.l.new(v or s.o,x.inputs[0]); return x.outputs
    def ao(s,d=.02,inside=False): x=s.n.new('ShaderNodeAmbientOcclusion'); x.inputs['Distance'].default_value=d; x.samples=8; x.inside=inside; return x.outputs['AO']
    def edge(s,w=.002,a=.995,b=.88): bv=s.n.new('ShaderNodeBevel'); bv.samples=6; bv.inputs['Radius'].default_value=w; ge=s.n.new('ShaderNodeNewGeometry'); d=s.n.new('ShaderNodeVectorMath'); d.operation='DOT_PRODUCT'; s.l.new(bv.outputs[0],d.inputs[0]); s.l.new(ge.outputs['Normal'],d.inputs[1]); return s.ramp(d.outputs['Value'],a,b)
def M(name,fn,metal=0,glass=0,glow=0):                                       # fn(nodes) -> colour, roughness, [(height, strength, metres)]
    if name in MATS: return MATS[name]
    m=bpy.data.materials.new(name); m.use_nodes=True; k=Nd(m); b=next(x for x in k.n if x.type=='BSDF_PRINCIPLED'); c,r,bs=fn(k); k.put(b.inputs['Base Color'],c if hasattr(c,'is_output') else lin(c)); k.put(b.inputs['Roughness'],r); last=None
    for h,st,d in bs:
        bp=k.n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=d; k.l.new(h,bp.inputs['Height'])
        if last: k.l.new(last,bp.inputs['Normal'])
        last=bp.outputs[0]
    if last: k.l.new(last,b.inputs['Normal'])
    m['metal']=metal; m['glass']=glass; m['glow']=glow; MATS[name]=m; return m
def worn(k,c,under,grime=.45,w=.0022,spots=.70,rust=None):                   # paint gone at the edges and in spots, dirt in the corners
    e=k.m('MULTIPLY',k.edge(w),k.ramp(k.noise(60,5),.40,.60),True); sp=k.ramp(k.noise(34,9),spots,spots+.03); f=k.m('MAXIMUM',e,sp); u=under if not rust else k.mix(k.ramp(k.noise(90,6),.42,.62),under,rust); c=k.mix(f,c,u); a=k.m('MULTIPLY',k.ramp(k.ao(.02),.95,.45),k.ramp(k.noise(22),.25,.6)); return k.mix(k.m('MULTIPLY',a,grime,True),c,(58,48,30)),f
# ---------------------------------------------------------------- shapes
def grid(f,nu,nv,m,cu=False,cv=False,lab=None,smooth=60,caps=False,at=(0,0,0),rot=(0,0,0),two=0,flip=False): # f(u,v) -> point; lab(u,v,p) -> label place
    bm=bmesh.new(); uv=bm.loops.layers.uv.new('lab'); U=nu if cu else nu+1; Vn=nv if cv else nv+1; V=[[bm.verts.new(f(i/nu,j/nv)) for i in range(U)] for j in range(Vn)]
    for j in range(nv):
        for i in range(nu):
            q=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]; vs=[V[b%Vn][a%U] for a,b in q]
            if len({v.index if v.index>=0 else id(v) for v in vs})<3: continue
            fc=bm.faces.new(vs)
            for l,(a,b) in zip(fc.loops,q): l[uv].uv=lab(a/nu,b/nv,l.vert.co) if lab else (a/nu,b/nv)
    if caps:
        for j in (0,Vn-1): bm.faces.new(V[j])
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if flip: bmesh.ops.reverse_faces(bm,faces=bm.faces)
    if two: q=bmesh.ops.duplicate(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces)); fs=[x for x in q['geom'] if isinstance(x,bmesh.types.BMFace)]; bmesh.ops.reverse_faces(bm,faces=fs); bm.normal_update(); [setattr(v,'co',v.co+v.normal*two) for v in {v for f_ in fs for v in f_.verts}] # paper has two sides
    me=bpy.data.meshes.new('g'); bm.to_mesh(me); bm.free(); return obj(me,m,at,rot,smooth)
def obj(me,m,at=(0,0,0),rot=(0,0,0),smooth=40): o=bpy.data.objects.new('g',me); S.collection.objects.link(o); me.materials.append(m); o.matrix_world=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4(); bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth)); PARTS.append(o); return o
def push(o,f):                                                               # move every point: f(point, normal) -> offset
    me=o.data; N=[v.normal.copy() for v in me.vertices]
    for v,n in zip(me.vertices,N): v.co=v.co+Vector(f(v.co,n))
    me.update(); return o
def cuts(o,n): bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=n,use_grid_fill=True); bm.to_mesh(o.data); bm.free(); return o
sg=lambda x,p: math.copysign(abs(x)**p,x)
def sweep(P,W,T,m,e=2.,n=12,side=None,smooth=50,cap=True,at=(0,0,0),rot=(0,0,0)): # along P; W wide, T thick at each point (numbers or lists); e: 2 round, 8 square
    P=[Vector(p) for p in P]; k=len(P); W=W if isinstance(W,(list,tuple)) else [W]*k; T=T if isinstance(T,(list,tuple)) else [T]*k; bm=bmesh.new(); bm.loops.layers.uv.new('lab'); R_=[]; s=Vector(side) if side else None
    for i,p in enumerate(P):
        t=(P[min(i+1,k-1)]-P[max(i-1,0)]).normalized()
        if s is None: s=(Vector((0,0,1)) if abs(t.z)<.9 else Vector((1,0,0))).cross(t)
        s=(s-t*s.dot(t)).normalized(); u=t.cross(s); R_.append([bm.verts.new(p+s*W[i]/2*sg(math.cos(a),2/e)+u*T[i]/2*sg(math.sin(a),2/e)) for a in [6.2832*(j+.5)/n for j in range(n)]])
    for a,b in zip(R_,R_[1:]): [bm.faces.new((a[j],a[(j+1)%n],b[(j+1)%n],b[j])) for j in range(n)]
    if cap: bm.faces.new(R_[0]); bm.faces.new(R_[-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); return obj(me,m,at,rot,smooth)
def curve(P,n=6,close=False):                                                # a smooth line through the points
    P=[Vector(p) for p in P]; o=[]; k=len(P)
    for i in range(k if close else k-1):
        a,b,c,d=(P[(i-1)%k] if close or i else P[0]*2-P[1]),P[i],P[(i+1)%k],(P[(i+2)%k] if close or i<k-2 else P[-1]*2-P[-2])
        for j in range(n): t=j/n; o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o if close else o+[P[-1]]
def extr(Q,h,m,bevel=0,at=(0,0,0),rot=(0,0,0),seg=1,lab=None,smooth=30):       # a flat outline made h thick (z)
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((x,y,-h/2)) for x,y in Q]); e=bmesh.ops.extrude_face_region(bm,geom=[f]); [setattr(v,'co',v.co+Vector((0,0,h))) for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]; return fin(bm,m,at,rot,bevel,seg,smooth,lab)
def rr(w,h,r_,n=4): return [(sx*(w/2-r_)+r_*math.cos(a),sy*(h/2-r_)+r_*math.sin(a)) for sx,sy,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)) for a in [math.radians(a0+90*i/n) for i in range(n+1)]]
def gear(P,m,n,d,at=(0,0,0),rot=(0,0,0),z=None,smooth=35):                      # turned like lathe(), with n ribs of depth d between z[0] and z[1]
    N=n*2; zs=[p[1] for p in P]; z=z or (min(zs),max(zs)); return grid(lambda u,v:(lambda p,a:(p[0]*math.cos(a)*(1-(d/max(p[0],1e-6) if round(u*N)%2 and z[0]<=p[1]<=z[1] and p[0]>1e-5 else 0)),p[0]*math.sin(a)*(1-(d/max(p[0],1e-6) if round(u*N)%2 and z[0]<=p[1]<=z[1] and p[0]>1e-5 else 0)),p[1]))(P[round(v*(len(P)-1))],6.28319*u),N,len(P)-1,m,cu=True,at=at,rot=rot,smooth=smooth)
def packet(L_,W,T,m,ax='z',e=2.4,taper=.22,seed=1,nu=20,nv=15,wr=.0016,fin_=.011,open_=None,zig=.0009,uvr=(0,0,1,1),ends=(1,1)): # film round something, squeezed flat and crimped at both ends. ax z: stands, front -y; ax x: lies, front up (bar) ; ax X: lies, front -y (sleeve)
    fl=fin_ if fin_ else 0; full=L_+2*fl
    def loc(s,a,b): return {'z':(a,b,s),'x':(s,a,-b),'X':(s,b,a)}[ax]        # b < 0 is the front
    def labuv(s,a,front_):
        p,q=(a/W+.5,s/full+.5) if ax=='z' else (s/full+.5,a/W+.5)
        if not front_: p,q=((1-p,q) if ax!='x' else (p,1-q))
        return (uvr[0]+(uvr[2]-uvr[0])*min(1,max(0,p)),uvr[1]+(uvr[3]-uvr[1])*min(1,max(0,q)))
    def at_(u,v):
        s=L_*(v-.5); d0=(.5+s/L_)*1.0; d1=(.5-s/L_)*1.0; k=1.
        for d,on in ((d0,ends[0]),(d1,ends[1])):
            if on: x=min(1,max(0,d/taper)); k*=math.sin(x*1.5708)**.8
        a=6.28319*u; c,sn=math.cos(a),math.sin(a); w=W/2*(1-(.05 if e>3 else .115)*k); A=w*sg(c,2/e); B=T/2*sg(sn,2/e)*max(k,.012); near=math.exp(-min(d0 if ends[0] else 9,d1 if ends[1] else 9)/.10)
        B+=(sg(sn,.6))*(wr*k*fbm((A*9,s*9,sn),6,seed)*1.6+wr*1.5*near*min(1,k*4)*math.sin(A*260+seed)); A*=1+.012*nz((s*20,sn,seed),2.); return s,A,B
    if open_: # the end at +s stands open
        o0=at_
        def at_(u,v):
            s,A,B=o0(u,v); q=max(0,(s/L_+.5-.70)/.30); a=6.28319*u; return s*(1-.10*q)+q*.006*math.sin(a*5+seed),A*(1+.02*q),(B*(1-q)+T/2*1.15*sg(math.sin(a),.8)*q)
    def F_(u,v): s,A,B=at_(u,v); return loc(s,A,B)
    def Lb(u,v,p): s,A,B=at_(min(u,.99999),v); return labuv(s,A,B<0)
    o=grid(F_,nu,nv,m,cu=True,lab=Lb,smooth=75)
    n=max(6,int(W/.0045))
    for q,(sgn,on) in enumerate(((-1,ends[0]),(1,ends[1]))):
        if not on or not fin_: continue
        def crimp(u,v,sgn=sgn): a=W*(u-.5)*(1-.0*v); i=round(u*n); return loc(sgn*(L_/2+fin_*v+(.0012*(i%2) if v>.9 else 0)),a,(zig if i%2 else -zig)*(.3+.7*v)+.004*v*math.sin(u*3+seed)*sgn)
        grid(crimp,n,2,m,lab=lambda u,v,p,sgn=sgn:labuv(sgn*(L_/2+fin_*v*.8),W*(u-.5),True),smooth=20)
    return o
def stone(R_,m,seed=0,sub=3,planes=13,flat=(1.,.8,.62),rough=.035,big=None):    # broken rock: a ball cut by planes
    g=np.random.default_rng(seed); Pn=[Vector(g.normal(size=3)).normalized() for _ in range(planes)]; Pd=[.72+.28*g.random() for _ in Pn]; bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1); bm.loops.layers.uv.new('lab')
    for v in bm.verts:
        d=v.co.normalized(); r_=min([1.]+[q/max(1e-3,p.dot(d)) for p,q in zip(Pn,Pd) if p.dot(d)>.05]); r_*=1+rough*2.2*fbm(d,2.6,seed,4); q=d*r_; v.co=Vector((q.x*R_*flat[0],q.y*R_*flat[1],q.z*R_*flat[2]))
    me=bpy.data.meshes.new('r'); bm.to_mesh(me); bm.free(); return obj(me,m,smooth=32)
def torn(w,h,seed,n=30,rag=.10): g=np.random.default_rng(seed); ph=g.random(5)*6.28; return [((lambda k:(math.cos(a)*w/2*k*(1/max(abs(math.cos(a)),abs(math.sin(a))))**.72,math.sin(a)*h/2*k*(1/max(abs(math.cos(a)),abs(math.sin(a))))**.72))(.86+rag*sum(math.sin(a*f+p) for f,p in zip((2,3,5,8,13),ph))/3+g.normal()*rag*.22)) for a in np.linspace(0,6.2832,n,endpoint=False)]
def nail(at,rot,l=.058,r_=.0014,m=None,bend=0.): # head at +z end
    m=m or MATS['nailm']; P=[(bend*math.sin(max(0,t-.4)*2.6)*l*.35,0,l*(t-.5)) for t in (0,.08,.45,.75,1)]; o=sweep(P,[r_*.3,r_*2,r_*2,r_*2,r_*2],[r_*.3,r_*2,r_*2,r_*2,r_*2],m,2,6,(0,1,0),60,True,at,rot); lathe([(0,0),(r_*2.3,.0002),(r_*2.4,.0009),(r_*1.6,.0014),(0,.0014)],m,n=8); q=PARTS[-1]; q.matrix_world=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4()@Matrix.Translation(P[-1]); return o
def seam(P,m,l=.0042,gap=.0022,w=.0011,up=(0,0,1)):                              # stitches along a line
    P=[Vector(p) for p in P]; D=0; nx=0
    for a,b in zip(P,P[1:]):
        d=b-a; L0=d.length; t=d.normalized(); x=nx
        while x+l<L0: s=t.cross(Vector(up)).normalized()*w/2; h=Vector(up).normalized()*w*.55; c=a+t*x; e=c+t*l; bm=bmesh.new(); bm.loops.layers.uv.new('lab'); V=[bm.verts.new(q) for q in (c-s,c+s,e+s,e-s,c+t*l*.25+h,c+t*l*.75+h)]; [bm.faces.new([V[i] for i in f]) for f in ((0,1,4),(1,2,5,4),(2,3,5),(3,0,4,5))]; me=bpy.data.meshes.new('st'); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('st',me); S.collection.objects.link(o); me.materials.append(m); PARTS.append(o); x+=l+gap
        nx=max(0,x-L0)
def buckle(at,w,h,m,rot=(0,0,0),r_=.0013): sweep(curve([(x*w/2,0,z*h/2) for x,z in ((-.8,-1),(.8,-1),(1,-.8),(1,.8),(.8,1),(-.8,1),(-1,.8),(-1,-.8))],2,True)+[Vector((-.8*w/2,0,-h/2))],r_*2,r_*2,m,2,6,None,60,False,at,rot); sweep([(0,-.001,h/2),(0,-.003,0),(0,-.001,-h/2)],r_*1.6,r_*1.6,m,2,5,None,60,True,at,rot)
