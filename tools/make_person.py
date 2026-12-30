"""The other players: one body (MakeHuman base, CC0) in a work jacket, trousers, boots and a knitted cap. Skinned to 39 simple joints, baked to one atlas.
   python3 tools/make_person.py [look]     look: only the shape, rendered from three sides"""
import bpy, bmesh, json, math, os, sys, numpy as np
from mathutils import Vector, Matrix; from mathutils.kdtree import KDTree; from mathutils.noise import noise as pn, fractal
MH='/home/claude/src3p/mh/makehuman/data/'; W='/home/claude/work/person'; OUT=os.path.dirname(os.path.abspath(__file__))+'/../public'; LOOK='look' in sys.argv
bpy.ops.wm.read_factory_settings(use_empty=True)
# ---------------------------------------------------------------- the base
V=[];UV=[];F={};cur=None
for l in open(MH+'3dobjs/base.obj'):
    if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
    elif l.startswith('vt '): UV.append([float(x) for x in l.split()[1:3]])
    elif l[0]=='g': cur=l.split()[1]; F.setdefault(cur,[])
    elif l[0]=='f': F[cur].append([[int(q)-1 for q in p.split('/')[:2]] for p in l.split()[1:]])
V=np.array(V); UV=np.array(UV)
def tgt(n,k):
    for l in open(MH+'targets/macrodetails/'+n+'.target'):
        if l[0]!='#' and l.strip(): i,x,y,z=l.split(); V[int(i)]+=k*np.array([float(x),float(y),float(z)])
for e in ('caucasian','african','asian'): tgt(e+'-male-young',.62/3*1.0); tgt(e+'-female-young',.38/3)
tgt('universal-male-young-averagemuscle-averageweight',.62); tgt('universal-female-young-averagemuscle-averageweight',.38)
V*=.1; body=sorted({i for f in F['body'] for i,_ in f}); V[:,1]-=V[body,1].min(); V=V*np.array([-1,1,-1])       # metres, on the floor, looking to -z, his left at -x
RIG=json.load(open(MH+'rigs/default.mhskel')); WT=json.load(open(MH+'rigs/default_weights.mhw'))['weights']; J=lambda n:V[RIG['joints'][n]].mean(0); head=lambda b:J(RIG['bones'][b]['head']); tail=lambda b:J(RIG['bones'][b]['tail'])
# ---------------------------------------------------------------- joints: name, where it turns, what it takes over from the big skeleton
B=['hips','spine','chest','neck','head']; SRC={'hips':['root','pelvis.L','pelvis.R','spine05'],'spine':['spine04','spine03'],'chest':['spine02','spine01','breast.L','breast.R'],'neck':['neck01','neck02','neck03'],'head':['head']}; AT={'hips':head('spine05'),'spine':head('spine04'),'chest':head('spine02'),'neck':head('neck01'),'head':head('head')}
for s in 'LR':
    for n,src,at in (('clav',['clavicle','shoulder01'],'clavicle'),('uarm',['upperarm01','upperarm02'],'upperarm01'),('farm',['lowerarm01'],'lowerarm01'),('ftw',['lowerarm02'],'lowerarm02'),('hand',['wrist','metacarpal1','metacarpal2','metacarpal3','metacarpal4'],'wrist')): B.append(n+s); SRC[n+s]=[q+'.'+s for q in src]; AT[n+s]=head(at+'.'+s)
    for f in range(1,6): B+= [f'f{f}a{s}',f'f{f}b{s}']; SRC[f'f{f}a{s}']=[f'finger{f}-1.{s}']; SRC[f'f{f}b{s}']=[f'finger{f}-2.{s}',f'finger{f}-3.{s}']; AT[f'f{f}a{s}']=head(f'finger{f}-1.{s}'); AT[f'f{f}b{s}']=head(f'finger{f}-2.{s}')
    for n,src,at in (('thigh',['upperleg01','upperleg02'],'upperleg01'),('shin',['lowerleg01','lowerleg02'],'lowerleg01'),('foot',['foot'],'foot')): B.append(n+s); SRC[n+s]=[q+'.'+s for q in src]; AT[n+s]=head(at+'.'+s)
MAP={q:b for b in B for q in SRC[b]}; own=set(RIG['bones']); 
for q in own:
    p=q
    while p not in MAP and p: p=RIG['bones'][p]['parent']
    if q not in MAP: MAP[q]= 'head' if p in(None,'neck','head') else MAP[p]
WM=np.zeros((len(V),len(B)))
for q,l in WT.items():
    for i,w in l: WM[i,B.index(MAP[q])]+=w
WM/=np.maximum(WM.sum(1,keepdims=True),1e-9); dom=WM.argmax(1); D=np.array(B)[dom]; EXTRA={'tipL':tail('finger3-3.L'),'tipR':tail('finger3-3.R'),'toeL':tail('toe2-3.L'),'toeR':tail('toe2-3.R'),'eyeL':V[sorted({i for f in F['helper-l-eye'] for i,_ in f})].mean(0),'eyeR':V[sorted({i for f in F['helper-r-eye'] for i,_ in f})].mean(0)}
for s in 'LR':
    for f in range(1,6): EXTRA[f'e{f}{s}']=tail(f'finger{f}-3.{s}')
print({k:np.round(v,3).tolist() for k,v in {**AT,**EXTRA}.items() if k[-1]!='R'})
# ---------------------------------------------------------------- pieces, as { v, f, w, part }
P={}
def piece(name,faces,verts,weights,uv=None): P[name]=dict(v=np.array(verts,float),f=faces,w=np.array(weights,float),uv=uv)
def sub(faces,keep):
    fs=[f for f in faces if keep([i for i,_ in f])]; ids=sorted({i for f in fs for i,_ in f}); m={i:k for k,i in enumerate(ids)}; return fs,ids,[[m[i] for i,_ in f] for f in fs],[[UV[t] for _,t in f] for f in fs]
isB=lambda i,*n: any(D[i].startswith(q) for q in n)
fs,ids,ff,uv=sub(F['body'],lambda L: all(isB(i,'head','neck') or V[i,1]>AT['neck'][1]-.03 and abs(V[i,0])<.11 for i in L)); piece('face',ff,V[ids],WM[ids],uv)
fs,ids,ff,uv=sub(F['body'],lambda L: all(isB(i,'hand','f1','f2','f3','f4','f5','ftw') for i in L) and any(isB(i,'hand','f1','f2','f3','f4','f5') for i in L)); piece('hands',ff,V[ids],WM[ids],uv)
for s in ('l','r'): ez=np.mean([V[i,2] for f in F['helper-'+s+'-eye'] for i,_ in f]); fs,ids,ff,uv=sub(F['helper-'+s+'-eye'],lambda L,ez=ez:all(V[i,2]<ez+.0035 for i in L)); w=np.zeros((len(ids),len(B))); w[:,B.index('head')]=1; piece('eye'+s,ff,V[ids],w,uv)
def shell(faces,keep,off,name,sm=2,sub_=0):
    fs,ids,ff,_=sub(faces,keep); bm=bmesh.new(); lw=bm.verts.layers.deform.verify(); vs=[bm.verts.new(V[i]) for i in ids]
    for v,i in zip(vs,ids):
        for k in np.argsort(-WM[i])[:5]:
            if WM[i,k]>.004: v[lw][int(k)]=float(WM[i,k])
    for f in ff:
        try: bm.faces.new([vs[i] for i in f])
        except ValueError: pass
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    for _ in range(sm): bmesh.ops.smooth_vert(bm,verts=[v for v in bm.verts if not v.is_boundary],factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    bm.normal_update(); n=[v.normal.copy() for v in bm.verts]
    for v,q in zip(bm.verts,n): v.co+=q*off(v.co)
    return bm,lw
def done(bm,lw,name):
    bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>4]); bm.verts.index_update(); w=np.zeros((len(bm.verts),len(B)))
    for v in bm.verts:
        for k,x in v[lw].items(): w[v.index,k]=x
    piece(name,[[v.index for v in f.verts] for f in bm.faces],[v.co[:] for v in bm.verts],w/np.maximum(w.sum(1,keepdims=True),1e-9)); bm.free()
T=F['helper-tights']; hy=AT['hips'][1]; print('tights y',V[sorted({i for f in T for i,_ in f})][:,1].min(),V[sorted({i for f in T for i,_ in f})][:,1].max(),'hips',hy)
def belt(bm,lw,z,r,h,name): pass
axis=lambda a,b:(lambda c:(lambda A,D:A+D*max(-.3,min(1.3,(c-A).dot(D)/D.dot(D))))(Vector(a),Vector(b)-Vector(a)))
def cut(bm,co,no): bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=co,plane_no=Vector(no).normalized(),clear_outer=True)
def cutnear(bm,co,no,r):                                                       # only what is close to that point: one sleeve, not the other
    co=Vector(co); g=[f for f in bm.faces if (f.calc_center_median()-co).length<r]; vs={v for f in g for v in f.verts}; es={e for f in g for e in f.edges}; bmesh.ops.bisect_plane(bm,geom=list(vs)+list(es)+g,plane_co=co,plane_no=Vector(no).normalized(),clear_outer=True)
def outward(bm,mid):
    k=sum(f.normal.dot(f.calc_center_median()-mid(f.calc_center_median()))*f.calc_area() for f in bm.faces)
    if k<0: bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
    bm.normal_update()
def ringout(bm,lw,sel,moves,wf=None):                                          # the open edge drawn on, step by step: hems, cuffs, a collar
    for i,mv in enumerate(moves):
        ed=[e for e in bm.edges if e.is_boundary and all(sel(v.co) for v in e.verts)]; r=bmesh.ops.extrude_edge_only(bm,edges=ed); nv=[g for g in r['geom'] if isinstance(g,bmesh.types.BMVert)]; bs=set(nv)
        for v in nv:
            q=[e.other_vert(v) for e in v.link_edges if e.other_vert(v) not in bs]; o=q[0]; d={k:x for k,x in o[lw].items()}; v.co=mv(o.co.copy())
            for k in list(v[lw].keys()): del v[lw][k]
            if wf: d=wf(v.co,d)
            for k,x in d.items(): v[lw][k]=x
        bm.normal_update()
hx=B.index('hips'); tl,tr=B.index('thighL'),B.index('thighR'); up=Vector((0,1,0)); cz=AT['hips'][2]+.012
# the jacket ends above the seat and hangs down from there; the collar stands up; both are cut straight
bm,lw=shell(T,lambda L: all(isB(i,'spine','chest','clav','uarm','farm','ftw','neck','hand') or isB(i,'hips') and V[i,1]>hy for i in L),lambda c:Vector((0,0,0)) and 0 or 0,'jacket',3); mid=lambda c:Vector((0,c.y,cz)) if abs(c.x)<.2 else axis(AT['uarmL' if c.x<0 else 'uarmR'],AT['handL' if c.x<0 else 'handR'])(c); outward(bm,mid)
n=[(v,v.normal.copy()) for v in bm.verts]
for v,q in n: v.co+=q*(.020 if abs(v.co.x)<.2 else .021)
yh=hy+.055; cut(bm,(0,yh,0),(0,-1,0)); cut(bm,(0,AT['neck'][1]+.012,-.01),(0,1,.28))
for s in 'LR': d=Vector(AT['hand'+s])-Vector(AT['ftw'+s]); cutnear(bm,Vector(AT['hand'+s])-d.normalized()*.004,d,.13)
for v in bm.verts:                                                               # the small of the back and the belly: cloth goes straight over them
    if abs(v.co.x)<.19 and v.co.y<hy+.30: k=1-max(0,min(1,(v.co.y-hy-.12)/.18)); r=Vector((v.co.x/.165,0,(v.co.z-cz)/.128)); l=r.length; t=Vector((r.x/l*.165,v.co.y,cz+r.z/l*.128)); v.co=v.co.lerp(Vector((max(abs(v.co.x),abs(t.x))*(1 if v.co.x>0 else -1),v.co.y,t.z if abs(t.z-cz)>abs(v.co.z-cz) else v.co.z)),k)
def hemw(c,d): k=max(0,min(1,(yh-c.y)/.16))*.62; s=max(0,min(1,.5-c.x/.12)); d={q:x*(1-k) for q,x in d.items()}; d[tl]=d.get(tl,0)+k*s; d[tr]=d.get(tr,0)+k*(1-s); return d
flat=lambda y,g,w=0:(lambda c:Vector((c.x*g+w*max(-1,min(1,c.x/.12)),y+.004*math.sin(math.atan2(c.x,c.z)*3),cz+(c.z-cz)*g)))
ringout(bm,lw,lambda c:abs(c.x)<.3 and c.y<yh+.02,[flat(yh-.05,1.035,.010),flat(yh-.10,1.03,.010),flat(yh-.15,1.015),flat(yh-.158,.985),flat(yh-.135,.95)],hemw)
nk=Vector((0,0,AT['neck'][2]-.002)); col=lambda dy,do:(lambda c:c+Vector((c.x,0,c.z-nk.z)).normalized()*do+Vector((0,dy,0))); ringout(bm,lw,lambda c:abs(c.x)<.12 and c.y>AT['neck'][1]-.05,[col(.018,-.003),col(.016,.002),col(.004,.005),col(-.030,.004),col(-.002,-.006)])
for s in 'LR': ax=axis(AT['ftw'+s],AT['hand'+s]); d=(Vector(AT['hand'+s])-Vector(AT['ftw'+s])).normalized(); g=lambda al,k,ax=ax,d=d:(lambda c:ax(c)+(c-ax(c))*k+d*al); ringout(bm,lw,lambda c,s=s:(c-Vector(AT['hand'+s])).length<.10,[g(.002,1.07),g(.024,1.0),g(.001,.90),g(-.022,.94)])
done(bm,lw,'jacket')
bm,lw=shell(T,lambda L: all((isB(i,'hips','thigh','shin','spine','foot')) and V[i,1]<hy+.09 and V[i,1]>.035 for i in L),lambda c:0,'trousers',3); leg=lambda c:(lambda s:axis(AT['thigh'+s],AT['shin'+s])(c) if c.y>AT['shin'+s][1] else axis(AT['shin'+s],AT['foot'+s])(c))('L' if c.x<0 else 'R'); outward(bm,lambda c:leg(c) if c.y<hy-.08 else Vector((0,c.y,cz)))
n=[(v,v.normal.copy()) for v in bm.verts]
for v,q in n:
    v.co+=q*.012
    if v.co.y<hy-.05:
        a=leg(v.co); r=v.co-a; r.y=0; l=max(r.length,1e-5); k=max(0,min(1,(hy-.05-v.co.y)/.25)); m=.078+.010*max(0,min(1,(.35-v.co.y)/.3)); m*=1+.045*math.sin(v.co.y*38+3*math.atan2(r.x,r.z))*max(0,min(1,(.6-v.co.y)/.3)); w=v.co+r/l*max(0,m-l)*k; inn=(v.co.x*(1 if v.co.x>0 else -1)); v.co=Vector((w.x if abs(w.x)>.004 else v.co.x,v.co.y,w.z))
cut(bm,(0,.075,0),(0,-1,0)); ringout(bm,lw,lambda c:c.y<.12,[lambda c:c+Vector((0,-.012,0))+(c-leg(c)).normalized()*.004,lambda c:c+Vector((0,-.004,0))-(c-leg(c)).normalized()*.007,lambda c:c+Vector((0,.03,0))-(c-leg(c)).normalized()*.006])
done(bm,lw,'trousers')
def near(verts,keep=None):
    ids=body if keep is None else [i for i in body if keep(i)]; k=KDTree(len(ids)); [k.insert(V[i],i) for i in ids]; k.balance(); return np.array([WM[k.find(Vector(v))[1]] for v in verts])
def clean(bm,tris):
    me=bpy.data.meshes.new('q'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('q',me); bpy.context.scene.collection.objects.link(o); return o
def solid(o,vox,smooth,tris):
    bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    for t,k in (('REMESH',dict(mode='VOXEL',voxel_size=vox)),('SMOOTH',dict(iterations=smooth,factor=.5))): q=o.modifiers.new('m',t); [setattr(q,a,b) for a,b in k.items()]; bpy.ops.object.modifier_apply(modifier='m')
    q=o.modifiers.new('m','DECIMATE'); q.ratio=min(1,tris/ (len(o.data.polygons)*2)); bpy.ops.object.modifier_apply(modifier='m'); me=o.data; v=[x.co[:] for x in me.vertices]; f=[list(p.vertices) for p in me.polygons]; bpy.data.objects.remove(o); return v,f
# boots: the foot in its hull, a sole under it, a shaft up into the trousers
for s in 'LR':
    sg=-1 if s=='L' else 1; ft=[V[i] for i in body if (D[i]=='foot'+s or D[i]=='shin'+s) and V[i][1]<.115]; ank=Vector(AT['foot'+s]); toe=Vector(EXTRA['toe'+s]); bm=bmesh.new(); 
    for lo,hi,k in ((0,.055,1.),(.0,.10,.985)):
        L=[v for v in ft if lo<=v[1]<=hi and (hi<.09 or v[2]>toe.z+.10)]; vs=[bm.verts.new((v[0],v[1]+.018,v[2])) for v in L]; r=bmesh.ops.convex_hull(bm,input=vs); bmesh.ops.delete(bm,geom=list({g for g in r['geom_interior']+r['geom_unused'] if isinstance(g,bmesh.types.BMVert)}),context='VERTS')
    c=[v for v in ft if v[1]<.03]; xs=[v[0] for v in c]; zs=[v[2] for v in c]
    def ring(y,g): return [(v[0],y,v[2]) for v in c]
    vs=[bm.verts.new(((v[0]-np.mean(xs))*1.10+np.mean(xs),y,(v[2]-np.mean(zs))*1.05+np.mean(zs))) for v in c for y in (.0,.022)]; r=bmesh.ops.convex_hull(bm,input=vs); bmesh.ops.delete(bm,geom=list({g for g in r['geom_interior']+r['geom_unused'] if isinstance(g,bmesh.types.BMVert)}),context='VERTS')
    bmesh.ops.create_cone(bm,cap_ends=True,segments=20,radius1=.050,radius2=.052,depth=.09,matrix=Matrix.Translation((ank.x,.115,ank.z+.004))@Matrix.Rotation(math.pi/2,4,'X')); o=clean(bm,0); v,f=solid(o,.006,5,1000); v=np.array(v); v[:,1]=np.maximum(0,v[:,1]); w=near(v,lambda i:D[i] in('foot'+s,'shin'+s)); k=np.clip((v[:,1]-.10)/.08,0,1)[:,None]; fo=np.zeros_like(w); fo[:,B.index('foot'+s)]=1; sh=np.zeros_like(w); sh[:,B.index('shin'+s)]=1; piece('boot'+s,f,v,fo*(1-k)+sh*k)
# the cap: the skull above the brow, blown up, knitted, with a rolled rim
ey=(EXTRA['eyeL']+EXTRA['eyeR'])/2; H=[V[i] for i in body if D[i]=='head']; top=max(v[1] for v in H); zc=np.mean([min(v[2] for v in H),max(v[2] for v in H)]); line=lambda z:ey[1]+.040-.055*max(0,min(1,(z-ey[2])/.17)); L=[v for v in H if v[1]>line(v[2])-.004]; ce=Vector((0,ey[1]+.05,np.mean([v[2] for v in L]))); bm=bmesh.new(); vs=[bm.verts.new(v) for v in L]; r=bmesh.ops.convex_hull(bm,input=vs); bmesh.ops.delete(bm,geom=list({g for g in r['geom_interior']+r['geom_unused'] if isinstance(g,bmesh.types.BMVert)}),context='VERTS'); o=clean(bm,0); v,f=solid(o,.007,6,100000); v=np.array(v); c0=np.array(ce)
d=v-c0; n=np.linalg.norm(d,axis=1,keepdims=True); v=v+d/n*(.011+.010*np.clip((v[:,1:2]-ey[1]-.10)/.06,0,1)); bm=bmesh.new(); vs=[bm.verts.new(q) for q in v]; [bm.faces.new([vs[i] for i in q]) for q in f]; bm.normal_update(); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,line(ey[2])+.004,ey[2]-.012),plane_no=Vector((0,-1,-.055/.17)).normalized()*1,clear_outer=True)
ed=[e for e in bm.edges if e.is_boundary]; r=bmesh.ops.extrude_edge_only(bm,edges=ed); a=[g for g in r['geom'] if isinstance(g,bmesh.types.BMVert)]; 
for q in a: q.co+=Vector((q.co.x-ce.x,0,q.co.z-ce.z)).normalized()*.007+Vector((0,-.004,0))
for dy,do in ((.030,.002),(.004,-.008)):
    ed=[e for e in bm.edges if e.is_boundary]; r=bmesh.ops.extrude_edge_only(bm,edges=ed); a=[g for g in r['geom'] if isinstance(g,bmesh.types.BMVert)]
    for q in a: q.co+=Vector((q.co.x-ce.x,0,q.co.z-ce.z)).normalized()*do+Vector((0,dy,0))
bmesh.ops.recalc_face_normals(bm,faces=bm.faces); o=clean(bm,0); bpy.context.view_layer.objects.active=o; q=o.modifiers.new('m','DECIMATE'); q.ratio=min(1,900/(len(o.data.polygons)*2)); o.select_set(True); bpy.ops.object.modifier_apply(modifier='m'); v=[x.co[:] for x in o.data.vertices]; f=[list(p.vertices) for p in o.data.polygons]; bpy.data.objects.remove(o); w=np.zeros((len(v),len(B))); w[:,B.index('head')]=1; piece('cap',f,v,w)
for k,p in P.items(): print(k,len(p['v']),sum(len(f)-2 for f in p['f']),'tris')
COL={'face':(.52,.315,.215),'hands':(.52,.315,.215),'eyel':(.8,.8,.8),'eyer':(.8,.8,.8),'jacket':(.10,.13,.18),'trousers':(.16,.13,.09),'bootL':(.06,.04,.03),'bootR':(.06,.04,.03),'cap':(.18,.05,.03)}
Y=Matrix.Rotation(math.pi/2,4,'X'); OB={}
for k,p in P.items():
    me=bpy.data.meshes.new(k); me.from_pydata([tuple(Y.to_3x3()@Vector(q)) for q in p['v']],[],p['f']); me.update(); o=bpy.data.objects.new(k,me); bpy.context.scene.collection.objects.link(o); OB[k]=o
    for f in me.polygons: f.use_smooth=True
    m=bpy.data.materials.new(k); m.use_nodes=True; b=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=COL[k]+(1,); b.inputs['Roughness'].default_value=.8; me.materials.append(m)
S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.device='CPU'
if LOOK:
    S.cycles.samples=12; S.render.resolution_x,S.render.resolution_y=420,900; S.world=bpy.data.worlds.new('w'); S.world.use_nodes=True; S.world.node_tree.nodes['Background'].inputs[0].default_value=(.6,.58,.5,1); S.world.node_tree.nodes['Background'].inputs[1].default_value=.7; li=bpy.data.lights.new('s','SUN'); li.energy=2.5; lo=bpy.data.objects.new('s',li); lo.rotation_euler=(.7,.3,.6); S.collection.objects.link(lo); ca=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',ca); S.collection.objects.link(co); S.camera=co; ca.type='ORTHO'
    for i,(a,sc,z) in enumerate(((0,1.95,.88),(90,1.95,.88),(180,1.95,.88),(25,.42,1.60))):
        t=math.radians(a); ca.ortho_scale=sc; co.location=(4*math.sin(t),4*math.cos(t),z); co.rotation_euler=(math.pi/2,0,math.pi-t); S.render.filepath=f'{W}/look{i}.png'; bpy.ops.render.render(write_still=True)
    sys.exit()

# ================================================================ unwrap: face and hands keep the layout of the base, the rest is cut up afresh
S.cycles.samples=16; SZ=2048
def setuv(o,fn):
    me=o.data; u=me.uv_layers.new(name='uv'); 
    for f in me.polygons:
        for k,l in enumerate(f.loop_indices): u.data[l].uv=fn(f.index,k)
def fit(name,rect,uv):
    a=np.array([q for f in uv for q in f]); lo,hi=a.min(0),a.max(0); setuv(OB[name],lambda f,k:tuple(rect[j]+(uv[f][k][j]-lo[j])/(hi[j]-lo[j])*rect[j+2] for j in (0,1)))
fit('face',(.004,.504,.492,.492),P['face']['uv']); fit('hands',(.004,.30,.492,.196),P['hands']['uv'])
for i,k in enumerate(('eyel','eyer')): c=np.array(EXTRA['eyeL' if k=='eyel' else 'eyeR']); vv=P[k]['v']; setuv(OB[k],lambda f,j,k=k,c=c,vv=vv,i=i:(lambda q:(.03+.055*i+(q[0]-c[0])*2.0,.265+(q[1]-c[1])*2.0))(vv[P[k]['f'][f][j]]))
grp=['jacket','trousers','bootL','bootR','cap']
for k in grp: OB[k].data.uv_layers.new(name='uv')
def smart(names,rect):
    bpy.ops.object.select_all(action='DESELECT'); [OB[k].select_set(True) for k in names]; bpy.context.view_layer.objects.active=OB[names[0]]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62),island_margin=.006,area_weight=.3); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.006); bpy.ops.object.mode_set(mode='OBJECT')
    for k in names:
        for d in OB[k].data.uv_layers['uv'].data: d.uv=(rect[0]+d.uv[0]*rect[2],rect[1]+d.uv[1]*rect[3])
smart(['jacket','trousers'],(.502,.002,.496,.996)); smart(['bootL','bootR','cap'],(.135,.002,.36,.29))
for k,o in OB.items():
    m=o.data.materials[0]; n=m.node_tree.nodes; l=m.node_tree.links; n.clear(); out=n.new('ShaderNodeOutputMaterial'); em=n.new('ShaderNodeEmission'); l.new(em.outputs[0],out.inputs[0]); g=n.new('ShaderNodeNewGeometry'); ao=n.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value=.12; ao.samples=24; t=n.new('ShaderNodeTexImage'); n.active=t; m['x']=1; o['nodes']=1
    ma=n.new('ShaderNodeVectorMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=(.25,.25,.25); ma.inputs[2].default_value=(.5,.5,.1); l.new(g.outputs['Position'],ma.inputs[0]); mn=n.new('ShaderNodeVectorMath'); mn.operation='MULTIPLY_ADD'; mn.inputs[1].default_value=(.5,.5,.5); mn.inputs[2].default_value=(.5,.5,.5); l.new(g.outputs['Normal'],mn.inputs[0]); m['e']=0; SRCN=dict(pos=ma.outputs[0],nor=mn.outputs[0],ao=ao.outputs['AO']); o['k']=k; setattr(sys.modules[__name__],'S_'+k,(l,em,t,SRCN))
def bake():
    A={}
    for what in ('pos','nor','ao'):
        im=bpy.data.images.new(what,SZ,SZ,float_buffer=True,is_data=True); im.pixels.foreach_set(np.full(SZ*SZ*4,-1,'f4'))
        for k in OB: l,em,t,src=getattr(sys.modules[__name__],'S_'+k); l.new(src[what],em.inputs[0]); t.image=im
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in OB.values()]; bpy.context.view_layer.objects.active=OB['face']; bpy.ops.object.bake(type='EMIT',margin=6,use_clear=False); a=np.empty(SZ*SZ*4,'f4'); im.pixels.foreach_get(a); A[what]=a.reshape(SZ,SZ,4)[...,:3]
    pos=(A['pos']-np.array([.5,.5,.1]))/.25; pos=np.stack([pos[...,0],pos[...,2],-pos[...,1]],-1); nor=A['nor']*2-1; nor=np.stack([nor[...,0],nor[...,2],-nor[...,1]],-1); ok=A['pos'][...,0]>-.5
    part=np.zeros((SZ,SZ),'u1'); reg={'face':1,'hands':2,'eyel':3,'eyer':3,'jacket':4,'trousers':5,'bootL':6,'bootR':6,'cap':7}
    from PIL import Image, ImageDraw
    im=Image.new('L',(SZ,SZ)); dr=ImageDraw.Draw(im)
    for k,o in OB.items():
        u=o.data.uv_layers['uv'].data
        for f in o.data.polygons: dr.polygon([(u[l].uv[0]*SZ,u[l].uv[1]*SZ) for l in f.loop_indices],fill=reg[k],outline=reg[k])
    part=np.array(im)
    from scipy import ndimage as nd
    i=nd.distance_transform_edt(part==0,return_distances=False,return_indices=True); part=part[i[0],i[1]]
    np.savez_compressed(W+'/bake.npz',pos=pos.astype('f4'),nor=nor.astype('f4'),ao=A['ao'][...,0].astype('f4'),part=part,ok=ok,eyeL=EXTRA['eyeL'],eyeR=EXTRA['eyeR'],**{'J_'+k:v for k,v in AT.items()})
if 'mesh' not in sys.argv: bake()
reg={'face':1,'hands':2,'eyel':3,'eyer':3,'jacket':4,'trousers':5,'bootL':6,'bootR':6,'cap':7}
# ================================================================ one mesh: vertices split where the layout is cut
vb=[];ib=[];seen={}
for k,o in OB.items():
    p=P[k]; me=o.data; me.update(); u=me.uv_layers['uv'].data; nv=[v.normal for v in me.vertices]
    for f in me.polygons:
        idx=[]
        for l in f.loop_indices:
            i=me.loops[l].vertex_index; uv=(round(u[l].uv[0],5),round(u[l].uv[1],5)); key=(k,i,uv)
            if key not in seen: seen[key]=len(vb); q=p['w'][i]; o4=np.argsort(-q)[:4]; w4=q[o4]/max(q[o4].sum(),1e-9); n=nv[i]; vb.append((*p['v'][i],n[0],n[2],-n[1],*uv,*o4,*w4,reg[k]))
            idx.append(seen[key])
        for j in range(1,len(idx)-1): ib+= [idx[0],idx[j],idx[j+1]]
vb=np.array(vb); n=len(vb); wq=np.round(vb[:,12:16]*255).astype('u1'); d=255-wq.astype(int).sum(1); wq[:,0]=(wq[:,0].astype(int)+d).clip(0,255); raw=vb[:,0:3].astype('<f4').tobytes()+np.round(vb[:,3:6]*127).astype('i1').tobytes()+b'\0'*((4-(n*3)%4)%4)+np.round(vb[:,6:8]*65535).astype('<u2').tobytes()+vb[:,8:12].astype('u1').tobytes()+wq.tobytes()+vb[:,16].astype('u1').tobytes()+b'\0'*((4-n%4)%4)+np.array(ib,'<u2').tobytes()
hdr=json.dumps(dict(n=n,i=len(ib),bones=B,at={k:np.round(v,4).tolist() for k,v in AT.items()},ex={k:np.round(v,4).tolist() for k,v in EXTRA.items()})).encode(); hdr+=b' '*((4-len(hdr)%4)%4); open(OUT+'/mod/person.bin','wb').write(np.array([len(hdr)],'<u4').tobytes()+hdr+raw); print('person',n,len(ib)//3,'tris',len(hdr)+len(raw)>>10,'KB')
