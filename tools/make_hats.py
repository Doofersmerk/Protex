"""Hats for the other players, turned round the skull of mod/person.bin and added to it (parts 15 and up), and for every point of every hairstyle: how far it has to go in to lie flat under a hat.
   python3 tools/make_hats.py, after make_person.py. Can be run again: the old hats are taken out first."""
import bpy, json, math, os, sys, numpy as np
from mathutils import Vector; from mathutils.bvhtree import BVHTree; from mathutils.noise import noise as pn
OUT=os.path.dirname(os.path.abspath(__file__))+'/../public'; rg=np.random.default_rng(11)
b=open(OUT+'/mod/person.bin','rb').read(); l=int.from_bytes(b[:4],'little'); hd=json.loads(b[4:4+l]); o=4+l; n=hd['n']
def take(dt,k,s):
    global o; a=np.frombuffer(b,dt,n*k,o).reshape(n,k); o+=math.ceil(n*k*s/4)*4; return a.copy()
pos=take('<f4',3,4); nor=take('i1',3,1); uv=take('<u2',2,2); bi=take('u1',4,1); bw=take('u1',4,1); part=take('u1',1,1); idx=np.frombuffer(b,'<u2',hd['i'],o).reshape(-1,3).copy()
m0=hd.get('body',[n,hd['i']]); hd['body']=m0; hd['hair']={k:v for k,v in hd['hair'].items() if k not in('ball','bucket','cowboy','top','party')}; pos,nor,uv,bi,bw,part=[a[:m0[0]] for a in (pos,nor,uv,bi,bw,part)]; idx=idx[:m0[1]//3]; n=m0[0]; at=hd['at']; ex=hd['ex']; B=hd['bones']
tri=lambda *p:[t for t in idx[:hd['base'][1]//3] if part[t[0],0] in p]
skull=BVHTree.FromPolygons([Vector(v) for v in pos],[list(map(int,t)) for t in tri(1)]); cloth=BVHTree.FromPolygons([Vector(v) for v in pos],[list(map(int,t)) for t in tri(1,4)])
ey=(np.array(ex['eyeL'])+np.array(ex['eyeR']))/2; F=pos[part[:,0]==1]; zf=F[F[:,1]>ey[1]][:,2].min(); zb=F[F[:,1]>ey[1]][:,2].max(); C=Vector((0,ey[1]+.030,(zf+zb)/2+.006)); print('eyes',ey,'skull z',zf,zb,'top',F[:,1].max())
class Hair:
    def __init__(s): s.v=[];s.f=[];s.u=[];s.w=[]
    def add(s,p,u,w=None): s.v.append(tuple(p)); s.u.append(u); s.w.append(w); return len(s.v)-1
U0,V0,UW,VH=.005,.006,.121,.216
# ---------------------------------------------------------------- hats. uv.x: how light this part is; uv.y: 1 where a pattern goes
NA=40; ZC=C.z; TOP=float(F[:,1].max()); AZ=[-math.pi+2*math.pi*i/NA for i in range(NA)]
def rad(az,y):
    d=Vector((math.sin(az),0,-math.cos(az))); h=skull.ray_cast(Vector((0,y,ZC))+d*.3,-d); return .3-h[3] if h[0] else .08
BASE=[max(rad(a,ey[1]+.045),rad(a,ey[1]+.060)) for a in AZ]; BASE=[(BASE[i-1]+2*BASE[i]+BASE[(i+1)%NA])/4 for i in range(NA)]; Y0=ey[1]+.047; tl=lambda a:.013*math.cos(a)-.004
def ring(H,rf,y,sh,pat=0): return [H.add(((q:=rf(a,BASE[i]))*math.sin(a),y(a) if callable(y) else y,ZC-q*math.cos(a)),(sh(a) if callable(sh) else sh,pat)) for i,a in enumerate(AZ)]
def skin(H,A,B2):
    for i in range(NA): j=(i+1)%NA; H.f.append((A[i],A[j],B2[j])); H.f.append((A[i],B2[j],B2[i]))
def fan(H,A,p,sh,pat=0): c=H.add(p,(sh,pat)); [H.f.append((A[i],A[(i+1)%NA],c)) for i in range(NA)]
HT={}
# baseball cap
H=Hair(); G=.013; prof=((0,1,.012),(.018,1.01,.014),(.040,.99,.014),(.060,.92,.012),(.076,.76,.010),(.086,.52,.006),(.091,.24,.002)); L=[ring(H,lambda a,b,k=k,o=o:b*k+o,lambda a,y=y:Y0+y+tl(a)*(1-y/.10),lambda a:.93+.07*(abs(math.sin(a*3))**.3)) for y,k,o in prof]; [skin(H,a,b) for a,b in zip(L,L[1:])]; fan(H,L[-1],(0,Y0+.093,ZC),.8)
inn=ring(H,lambda a,b:b+.007,lambda a:Y0+.012+tl(a),.35); skin(H,inn,L[0])
for lay,sh in ((0,.95),(-.0032,.55)):
    rows=[]
    for k in range(6):
        t=k/5; row=[]
        for i in range(15):
            u=-1+2*i/14; a=u*1.02; b0=BASE[int(round((a+math.pi)/(2*math.pi)*NA))%NA]+.011; e=.076*math.sqrt(max(0,1-abs(u)**2.6))*t; x=b0*math.sin(a)*(1+.02*t); z=ZC-b0*math.cos(a)-e; row.append(H.add((x,Y0+.002+tl(a)+lay-.016*t*t-.010*(u*u)*t,z),(sh,0)))
        rows.append(row)
    for a,b in zip(rows,rows[1:]):
        for i in range(14): H.f.append((a[i],a[i+1],b[i+1])); H.f.append((a[i],b[i+1],b[i]))
HT['ball']=H
# bucket hat
H=Hair(); st=lambda y:(lambda a:.9+.1*(math.sin(y*900)>0)); L=[ring(H,lambda a,b,k=k,o=o:b*k+o,lambda a,y=y:Y0+y+tl(a)*.6,s) for y,k,o,s in ((-.034,1.,.058,.80),(-.022,1.,.043,.94),(-.008,1.,.026,.90),(.002,1.,.013,.78),(.030,.99,.011,.95),(.062,.95,.009,.95),(.076,.90,.008,.90),(.080,.84,.006,.88),(.082,.40,.0,.94))]; [skin(H,a,b) for a,b in zip(L,L[1:])]; fan(H,L[-1],(0,Y0+.082,ZC),.94); un=ring(H,lambda a,b:b+.006,lambda a:Y0+.001+tl(a)*.6,.42); ed=ring(H,lambda a,b:b+.056,lambda a:Y0-.036+tl(a)*.6,.5); skin(H,un,ed); skin(H,ed,L[0]); HT['bucket']=H
# cowboy hat
H=Hair(); up=lambda a,k:.050*k*abs(math.sin(a))**2.2-.022*k*abs(math.cos(a))**2; L=[ring(H,lambda a,b,o=o:b*(1.)+o*(1.10-.22*abs(math.sin(a))),lambda a,k=k:Y0+.004+tl(a)*.6+up(a,k),s) for o,k,s in ((.094,1.,.78),(.090,1.06,.95),(.062,.55,.95),(.034,.16,.93),(.013,0,.80))]
for y,k,o,s in ((.003,1.,.0125,.22),(.020,1.,.0125,.22),(.021,1.,.011,.90),(.060,.97,.010,.95),(.092,.88,.008,.97),(.106,.74,.004,.95)): L.append(ring(H,lambda a,b,k=k,o=o,y=y:(b*k+o)*(1-.12*(y>.05)*abs(math.sin(a))**2*(math.cos(a)>-.2)),lambda a,y=y:Y0+y+tl(a)*.4+.012*(y>.08)*abs(math.sin(a)),s))
L.append(ring(H,lambda a,b:b*.42,lambda a:Y0+.094+.012*abs(math.sin(a)),.80)); [skin(H,a,b) for a,b in zip(L,L[1:])]; fan(H,L[-1],(0,Y0+.084,ZC),.72); un=ring(H,lambda a,b:b+.006,lambda a:Y0+.001+tl(a)*.6,.40); ed=ring(H,lambda a,b:b+.091*(1.10-.22*abs(math.sin(a))),lambda a:Y0+tl(a)*.6+up(a,1.)-.001,.55); skin(H,un,ed); skin(H,ed,L[0]); HT['cowboy']=H
# top hat
H=Hair(); L=[ring(H,lambda a,b,k=k,o=o:b*k+o,lambda a,y=y,c=c:Y0+y+tl(a)*.5+c*abs(math.sin(a))**2,s) for y,k,o,c,s in ((.004,1.,.044,.014,.70),(.008,1.,.045,.014,.95),(.003,1.,.030,.006,.95),(.002,1.,.012,0,.80),(.004,1.,.0122,0,.16),(.032,.995,.0122,0,.16),(.033,.99,.011,0,.92),(.085,.96,.010,0,.97),(.140,1.00,.014,0,1.),(.150,1.01,.015,0,.98),(.153,.97,.013,0,.90),(.152,.45,0,0,.94))]; [skin(H,a,b) for a,b in zip(L,L[1:])]; fan(H,L[-1],(0,Y0+.152,ZC),.94); un=ring(H,lambda a,b:b+.006,lambda a:Y0+.001+tl(a)*.5,.40); skin(H,un,L[0]); HT['top']=H
# party hat
H=Hair(); NA0=NA; ax=Vector((.16,1,.10)).normalized(); P0=Vector((.006,TOP-.014,ZC)); X1=ax.cross(Vector((0,0,1))).normalized(); X2=ax.cross(X1); L=[]
for t,k in ((0,.98),(.012,1),(.35,.66),(.7,.32),(.97,.045)): L.append([H.add(P0+ax*(.155*t)+(X1*math.cos(a)+X2*math.sin(a))*.058*k,(1.,(1+t*200)/255)) for a in AZ])
[skin(H,a,b) for a,b in zip(L,L[1:])]
for q in range(26): a=q*2.4; z=1-2*(q+.5)/26; d=Vector((math.sqrt(1-z*z)*math.cos(a),z,math.sqrt(1-z*z)*math.sin(a))); u=d.orthogonal().normalized(); w=d.cross(u); tp=P0+ax*.157; i0=[H.add(tp+(u*math.cos(b)+w*math.sin(b))*.0065,(1.,0)) for b in (0,2.09,4.19)]; e=H.add(tp+d*.020,(1.,0)); [H.f.append((i0[k],i0[(k+1)%3],e)) for k in range(3)]
HT['party']=H
def plainnormals(v,f):
    v=np.array(v); f=np.array(f); q=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); m=np.zeros_like(v); [np.add.at(m,f[:,i],q) for i in range(3)]; m/=np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9); c=v-np.array((0,Y0+.03,ZC)); s=np.sign((m*c).sum(1,keepdims=True)); s[s==0]=1; return m*s
ID={'ball':15,'bucket':16,'cowboy':17,'top':18,'party':19}; hv=B.index('head')
for i in np.nonzero(part[:,0]==8)[0]: e=Vector(pos[i])-C; h=skull.ray_cast(C+e.normalized()*.3,-e.normalized(),.3); bi[i,3]=int(max(0,min(255,round(255*min(1,(.3-h[3]+.004)/e.length))))) if h[0] else 255
for k,H in HT.items():
    v=np.array(H.v,'<f4'); m=plainnormals(H.v,H.f); w=np.zeros((len(v),4),'u1'); q=np.zeros((len(v),4),'u1'); q[:,0]=hv; w[:,0]=255; hd['hair'][k]=[int(idx.size),len(H.f)*3,ID[k]]; idx=np.vstack([idx,np.array(H.f)+len(pos)]); pos=np.vstack([pos,v]); nor=np.vstack([nor,np.round(m*127).astype('i1')]); uv=np.vstack([uv,np.round(np.clip(np.array(H.u),0,1)*65535).astype('<u2')]); bi=np.vstack([bi,q]); bw=np.vstack([bw,w]); part=np.vstack([part,np.full((len(v),1),ID[k],'u1')])
# ---------------------------------------------------------------- the same people from afar: far fewer triangles between the same points
from mathutils.kdtree import KDTree
def fewer(t,want):
    t=np.array(t); ids=np.unique(t); m={int(i):k for k,i in enumerate(ids)}; key={}; w=[]; back=[]                       # points that only differ in the picture count as one
    for i in ids:
        q=tuple(np.round(pos[i],5)); key.setdefault(q,len(key)); 
    P=[None]*len(key); [P.__setitem__(key[tuple(np.round(pos[i],5))],tuple(map(float,pos[i]))) for i in ids]; f=[[key[tuple(np.round(pos[i],5))] for i in q] for q in t]; f=[q for q in f if len(set(q))==3]
    me=bpy.data.meshes.new('q'); me.from_pydata(P,[],f); o=bpy.data.objects.new('q',me); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.objects.active=o; o.select_set(True); d=o.modifiers.new('d','DECIMATE'); d.ratio=min(1,want/len(f)); bpy.ops.object.modifier_apply(modifier='d')
    T=KDTree(len(ids)); [T.insert(pos[i],int(i)) for i in ids]; T.balance(); v=[x.co[:] for x in o.data.vertices]; out=[]
    for p in o.data.polygons:
        c=[v[i] for i in p.vertices]; mid=uv[[T.find(q)[1] for q in c]].astype(float).mean(0); r=[]
        for q in c: L=T.find_n(q,6); d0=L[0][2]; L=[e for e in L if e[2]<d0+1e-5]; r.append(min(L,key=lambda e:np.abs(uv[e[1]].astype(float)-mid).sum())[1])
        for k in range(1,len(r)-1):
            if len({r[0],r[k],r[k+1]})==3: out.append([r[0],r[k],r[k+1]])
    bpy.data.objects.remove(o); return out
hd['low']={}; B0=idx[:hd['base'][1]//3]; pt=part[B0[:,0],0]; sets={'base':[(1,520),(2,520),(3,60),(4,520),(5,360)]}; lows=[('base',sum([fewer(B0[pt==p],n) for p,n in sets['base']],[]))]
for k,(s0,n0,_) in hd['hair'].items(): t=idx[s0//3:(s0+n0)//3]; lows.append((k,fewer(t,260 if k in('boots','sneakers') else 420) if len(t)>420 else t.tolist()))
for k,t in lows: hd['low'][k]=[int(idx.size),len(t)*3]; idx=np.vstack([idx,np.array(t)])
print('from afar',{k:v[1]//3 for k,v in hd['low'].items()})
N=len(pos); assert N<65535,N; pad=lambda s:s+b'\0'*((4-len(s)%4)%4); raw=pad(pos.astype('<f4').tobytes())+pad(nor.astype('i1').tobytes())+pad(uv.astype('<u2').tobytes())+pad(bi.tobytes())+pad(bw.tobytes())+pad(part.tobytes())+idx.astype('<u2').tobytes(); hd.update(n=N,i=int(idx.size)); h=json.dumps(hd).encode(); h+=b' '*((4-len(h)%4)%4); open(OUT+'/mod/person.bin','wb').write(len(h).to_bytes(4,'little')+h+raw); print('person',N,idx.size//3,'tris',len(raw)+len(h)>>10,'KB')
