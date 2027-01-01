"""Says for every point of the models whether it is wood (the fourth number of its colour: 1 not, .5 wood that keeps its old look as oak, 0 wood that is always grained) and where on the grain it lies (a second uv).
   Every board gets a place of its own on the picture, along its longest side.   python3 tools/wood_mask.py [props wood]   after packing"""
import bpy,sys,json,struct,os,numpy as np; from mathutils.bvhtree import BVHTree; from mathutils import Vector
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/mod/'); W='/home/dev/work/bake/'; which=sys.argv[1:] or ['props','wood']
SRC={'props':(['props5','props2','props3','props4','props6','props','items_a','items_d','items_c'],{'pine','piney','pinez','woodst','frayw','woodx','woodd','wood'},.5),'wood':(['items_wd'],{'wdn','wdn2'},0.),'pure':(['items_ch','items_pu'],{'wdn','wdn2'},0.)}
def load(p): b=open(p,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+n]),bytearray(b[28+n:])
for f in which:
    blends,MATS,val=SRC[f]; j,B=load(P+f+'.glb'); acc,bv=j['accessors'],j['bufferViews']; off=lambda a:bv[a['bufferView']].get('byteOffset',0)+a.get('byteOffset',0); [m.update(name=q['name']) for q in j['nodes'] if 'mesh' in q for m in [j['meshes'][q['mesh']]]]; want=[m for m in j['meshes'] if f=='wood' or m['name'].startswith('c_') or m['name'] in ('stud','studf')]; names={m['name'] for m in want}; obs={}
    for b in blends:
        if not os.path.exists(W+b+'.blend'): continue
        with bpy.data.libraries.load(W+b+'.blend') as (a,c): c.objects=[n for n in a.objects if n in names and (n not in obs or b.startswith('items'))]
        for o in c.objects: obs[o.name.split('.')[0]]=o
    done=[]
    for m in want:
        p=m['primitives'][0]; A=p['attributes']; a=acc[A['POSITION']]; n=a['count']; X=np.frombuffer(B,'<f4',n*3,off(a)).reshape(n,3).copy(); a2=acc[A['NORMAL']]; Nn=np.frombuffer(B,'<f4',n*3,off(a2)).reshape(n,3).copy(); i=acc[p['indices']]; I=np.frombuffer(B,{5123:'<u2',5125:'<u4'}[i['componentType']],i['count'],off(i)).reshape(-1,3).astype(int); o=obs.get(m['name'])
        if o is None: print('no source for',m['name']); continue
        me=o.data; bvh=BVHTree.FromPolygons([v.co for v in me.vertices],[tuple(q.vertices) for q in me.polygons]); kinds=[]
        for q in me.polygons: kinds.append(me.materials[q.material_index].name.split('.')[0] in MATS if me.materials else False)
        bl=lambda v:(v[0],-v[2],v[1]); par=np.arange(len(me.vertices)) # the parts a model was put together from hang together in the source, even where two of them touch
        def root(x):
            while par[x]!=x: par[x]=par[par[x]]; x=par[x]
            return x
        for e in me.edges: p0,p1=root(e.vertices[0]),root(e.vertices[1]); par[p0]=p1
        part=[root(q.vertices[0]) for q in me.polygons]; comp=np.zeros(n,int); al=np.ones(n,'f4'); uv=np.zeros((n,2),'f4'); first={}; tk={}
        for t in I:
            m0=Vector(bl(X[t].mean(0))); nt=Vector(bl(np.cross(X[t[1]]-X[t[0]],X[t[2]]-X[t[0]]))).normalized(); L=bvh.find_nearest_range(m0,.0009) or [bvh.find_nearest(m0)]; best=min(L,key=lambda h:h[3]-.003*h[1].dot(nt)); tp=best[2]; c=part[tp]; tk[c]=kinds[tp]; comp[t]=c; first.setdefault(c,[]).append(t)
        cnt=0
        for s,(c,T) in enumerate(first.items()):
            if not tk[c]: continue
            sel=np.where(comp==c)[0]; x=X[sel]; al[sel]=val; cnt+=1; u_=np.unique(np.round(x,5),axis=0); d=u_-u_.mean(0)
            if len(u_)<4: continue
            ang=[np.eye(3)]; w,v=np.linalg.eigh(d.T@d); ang.append(v.T[::-1]); E=min(ang,key=lambda e:np.prod(np.ptp(u_@e.T,axis=0)+1e-4)*(1 if e is not ang[0] else .98)); ext=np.ptp(u_@E.T,axis=0); E=E[np.argsort(-ext)]; g=np.random.default_rng(s*7+len(m['name'])); q=x@E.T; nn=np.abs(Nn[sel]@E.T); r=g.random(2); U=q[:,0]/1.28+r[0]; V=np.where(nn[:,2]>=nn[:,1],q[:,1],q[:,2])/.64+r[1]; end=nn[:,0]>.72; U=np.where(end,q[:,2]/1.28*.5+r[0],U); V=np.where(end,q[:,1]/.64*1.6+r[1],V); uv[sel,0]=U; uv[sel,1]=V
        ca=acc[A['COLOR_0']]; C=np.frombuffer(B,'<u2',n*4,off(ca)).reshape(n,4).copy(); C[:,3]=(al*65535+.5).astype('u2'); B[off(ca):off(ca)+n*8]=C.tobytes()
        if 'TEXCOORD_1' in A: q=acc[A['TEXCOORD_1']]; B[off(q):off(q)+n*8]=uv.tobytes()
        else:
            while len(B)%4: B.append(0)
            bv.append({'buffer':0,'byteOffset':len(B),'byteLength':n*8,'target':34962}); B.extend(uv.tobytes()); acc.append({'bufferView':len(bv)-1,'componentType':5126,'count':n,'type':'VEC2'}); A['TEXCOORD_1']=len(acc)-1
        done.append((m['name'],cnt,len(first),round(float((al<1).mean()),2)))
    while len(B)%4: B.append(0)
    j['buffers'][0]['byteLength']=len(B); s=json.dumps(j,separators=(',',':')).encode(); s+=b' '*(-len(s)%4); out=struct.pack('<III',0x46546C67,2,28+len(s)+len(B))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(B),0x004E4942)+bytes(B); open(P+f+'.glb','wb').write(out); print(f,len(out)//1024,'KB'); print(*done)
