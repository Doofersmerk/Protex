"""The other players. Body, skin, clothes, shoes, hair, brows and lashes: MakeHuman and its collection (CC0, public domain), fitted to one body, skinned to 39 simple joints, on two sheets.
   python3 tools/make_person.py; python3 tools/make_hats.py (hats; how far hair goes in under them); python3 tools/make_astc.py person_c person_n person_h"""
import bpy, bmesh, json, math, os, sys, numpy as np
from mathutils import Vector, Matrix; from mathutils.kdtree import KDTree; from mathutils.noise import noise as pn, fractal
MH='/home/claude/src3p/mh/makehuman/data/'; W='/home/claude/work/person'; OUT=os.path.dirname(os.path.abspath(__file__))+'/../public'; LOOK='look' in sys.argv; AS='/home/claude/src3p/mhcc0/'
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
# ---------------------------------------------------------------- pieces of the MakeHuman collection, put onto this body: v, triangles of corners (vertex, uv), weights
from PIL import Image; from mathutils.bvhtree import BVHTree; from scipy import ndimage as nd; rg=np.random.default_rng(5)
def proxy(n):
    d=json.load(open(AS+'proxies/'+n+'.json')); f=np.array([q if len(q)==9 else [q[0],q[0],q[0],1,0,0,0,0,0] for q in d['fit']],float); I=f[:,:3].astype(int); W3=f[:,3:6]; o=f[:,6:9]; S=np.ones(3)
    for k,a in d['scale'].items(): j='xyz'.index(k); S[j]=abs(V[a[0]][j]-V[a[1]][j])/a[2]
    v=(V[I]*W3[...,None]).sum(1)+o*S*np.array([-1,1,-1]); w=(WM[I]*np.clip(W3,0,1)[...,None]).sum(1); w/=np.maximum(w.sum(1,keepdims=True),1e-9); m=np.array(d['map']); uv=np.array(d['uv']).reshape(-1,2); q=np.array(d['quads']).reshape(-1,4); t=np.vstack([q[:,[0,1,2]],q[:,[0,2,3]]]); a=uv[t]; t=t[np.array([len(set(x))==3 for x in t.tolist()])]
    return dict(v=v,t=m[t],uv=uv[t],w=w,hide=d.get('hide') or [])
AZ=2048; PC=np.zeros((AZ,AZ,3)); PN=np.zeros((AZ,AZ,3)); PN[...,:2]=.5; PN[...,2]=1; PC[:]=.49
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
def img(f,box=None,size=None,mode='RGB'):
    im=Image.open(f).convert(mode)
    if box: im=im.crop(box)
    if size: im=im.resize(size,Image.LANCZOS)
    return np.asarray(im).astype(float)/255
def rect(src,box,at): return lambda uv:np.stack([(at[0]+(uv[...,0]*src-box[0])/(box[2]-box[0])*at[2])/AZ,1-(at[1]+((1-uv[...,1])*src-box[1])/(box[3]-box[1])*at[3])/AZ],-1)
def put(a,at,n=None): PC[at[1]:at[1]+at[3],at[0]:at[0]+at[2]]=a; 
def putn(a,at): PN[at[1]:at[1]+at[3],at[0]:at[0]+at[2]]=a
lum=lambda a:a@np.array([.3,.59,.11])
def bumps(h,k):                                                                   # normals out of light and dark
    gy,gx=np.gradient(h); n=np.stack([-gx*k,gy*k,np.ones_like(h)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); return n*.5+.5
P=[]                                                                              # name, part, v, t, uv, w, smooth
# ---- the suit: a shirt and jeans
s3=proxy('clothes/male_casualsuit03'); A=(760,0,1288,1288); up3=rect(2048,(0,0,2048,2048),A)
par=list(range(len(s3['v'])))
def root(i):
    while par[i]!=i: par[i]=par[par[i]]; i=par[i]
    return i
for a,b,c in s3['t']: par[root(a)]=root(b); par[root(b)]=root(c)
R=np.array([root(i) for i in range(len(par))]); mean={r:s3['v'][R==r].mean(0) for r in set(R.tolist())}; print('pieces of the suit',{r:(int((R==r).sum()),np.round(m,2).tolist(),np.round(s3['v'][R==r][:,1].min(),2),np.round(s3['v'][R==r][:,1].max(),2)) for r,m in mean.items()})
jean=np.array([(1-uv[...,1]).mean()<.575 and .045<uv[...,0].mean()<.84 and not((1-uv[...,1]).mean()<.55 and .46<uv[...,0].mean()<.49 and False) for uv in s3['uv']])
# by where they are: what belongs to the legs hangs together with them
legs={r for r,m in mean.items() if s3['v'][R==r][:,1].min()<.3}; isj=np.array([R[a] in legs for a in s3['t'][:,0]]); print('jeans',isj.sum(),'shirt',(~isj).sum())
for n,p,k in(('shirt',4,~isj),('jeans',5,isj)): P.append([n,p,s3['v'],s3['t'][k],up3(s3['uv'][k]),s3['w']])
ja=lum(lin(img(AS+'proxies/clothes/male_casualsuit03.webp',None,(1288,1288)))); na=img(AS+'proxies/clothes/male_casualsuit03_normal.webp',None,(1288,1288))
def cover(tris,at):                                                               # which pixels of the sheet belong to these triangles
    from PIL import ImageDraw; im=Image.new('L',(AZ,AZ)); d=ImageDraw.Draw(im); [d.polygon([(x*AZ,(1-y)*AZ) for x,y in q],fill=255,outline=255) for q in tris]; return np.asarray(im)[at[1]:at[1]+at[3],at[0]:at[0]+at[2]]>0
mj=cover(P[1][4],A); ms=cover(P[0][4],A); fill=lambda a,m:a[tuple(nd.distance_transform_edt(~m,return_distances=False,return_indices=True))]
j=fill(ja,nd.binary_erosion(mj,iterations=2)); j=np.clip(j/np.median(j[mj]),0,3.4)**.60*.43; gx=np.asarray(Image.fromarray((na*255).astype('u1')).convert('RGB')).astype(float)/255; nx=gx[...,0]*2-1; ny=gx[...,1]*2-1
yy,xx=np.mgrid[0:1288,0:1288]; weave=.5+.5*np.sin(xx*2.1)*np.sin(yy*2.1); cloth=.47*(.94+.07*weave+.10*(nd.gaussian_filter(rg.random((1288,1288)),9)-.5)*6)*(1+.55*np.clip(ny,-.5,.5)); edge=nd.distance_transform_edt(ms); cloth*=1-.16*np.exp(-((edge-7)/1.3)**2)*(np.sin((xx+yy)*.9)>-.2)-.10*np.exp(-(edge/2.5)**2)
a=np.where((nd.distance_transform_edt(~mj)<nd.distance_transform_edt(~ms)),j,cloth); put(np.repeat(a[...,None],3,2),A); putn(np.concatenate([.5+(na[...,:2]-.5)*1.15,na[...,2:]],-1),A)
# ---- shoes: leather ones and running ones
for n,p,src,at in(('boots',6,'shoes01',(760,1300,640,640)),('sneakers',6,'shoes02',(1404,1300,640,640))):
    q=proxy('clothes/'+src); P.append([n,p,q['v'],q['t'],rect(1024,(0,0,1024,1024),at)(q['uv']),q['w']]); l=lum(lin(img(AS+f'proxies/clothes/{src}.webp',None,at[2:]))); m=l>.004; l=np.clip(l/np.median(l[m]),0,3)**(.75 if n=='boots' else .62)*.45; put(np.repeat(l[...,None],3,2),at); f=AS+f'proxies/clothes/{src}_normal.webp'; putn(img(f,None,at[2:]) if os.path.exists(f) else bumps(nd.gaussian_filter(l,.8),2.2),at)
# ---- skin: head, neck, what the open collar shows, hands
hidden=set(s3['hide']); bu=[[i for i,_ in f] for f in F['body']]; FU=[[UV[t] for _,t in f] for f in F['body']]; isB=lambda i,*n:any(D[i].startswith(q) for q in n); ny0=AT['neck'][1]
def skinpiece(n,p,keep,box,at):
    t=[];u=[]
    for f,q in zip(bu,FU):
        if keep(f) and not all(i in hidden for i in f): 
            for a in range(1,len(f)-1): t.append([f[0],f[a],f[a+1]]); u.append([q[0],q[a],q[a+1]])
    u=np.array(u); c=(u*np.array([1,-1])+np.array([0,1])).mean(1)*2048; k=(c[:,0]>box[0])&(c[:,0]<box[2])&(c[:,1]>box[1])&(c[:,1]<box[3]); P.append([n,p,V,np.array(t)[k],rect(2048,box,at)(u[k]),WM]); print(n,k.sum(),'of',len(k))
top=lambda f:all(isB(i,'head','neck','clav','chest') and V[i][1]>ny0-.10 and abs(V[i][0])<(.15 if D[i]=='head' or V[i][1]>ny0+.02 else .088) for i in f); skinpiece('head',1,top,(1290,350,2046,1760),(0,0,605,1128)); CH=(380,20,1180,420); skinpiece('chest',1,top,CH,(0,1136,500,250)); HB=(725,1630,1590,2046); skinpiece('hands',2,lambda f:all(isB(i,'hand','f1','f2','f3','f4','f5','ftw') for i in f) and any(isB(i,'hand','f1','f2','f3','f4','f5') for i in f),HB,(0,1394,750,360))
sk=lin(img(AS+'skins/young_caucasian_male.jpg')); MEAN=np.array([.52,.315,.215]); face=sk[1040:1100,1480:1560].reshape(-1,3).mean(0); print('skin',face); sk=sk/face; l=lum(sk)[...,None]; sk=np.clip((l+(sk-l)*.92),0,3)**1.12*MEAN
def crop(a,box,at): h=np.stack([np.asarray(Image.fromarray(a[box[1]:box[3],box[0]:box[2],c].astype('f4'),'F').resize(at[2:],Image.LANCZOS)) for c in range(3)],-1); return np.clip(h,0,1)
for box,at in(((1290,350,2046,1760),(0,0,605,1128)),(CH,(0,1136,500,250)),(HB,(0,1394,750,360))): c=crop(sk,box,at); put(c,at); h=lum(srgb(c)); putn(bumps(h-nd.gaussian_filter(h,6)+.25*nd.gaussian_filter(rg.standard_normal(h.shape),1.1)*.16,1.7),at)
# ---- eyes, painted: a lens, a rim, threads in the iris, red in the corners
ET=(0,1762,420,280); ppm=420/.042; X,Y=np.meshgrid(np.arange(420)-210,140-np.arange(280)); r=np.hypot(X,Y)/ppm*1000; th=np.arctan2(Y,X); th2=np.round(th*26)/26; iris=np.array([.105,.055,.026]); e=np.ones((280,420,3))*np.array([.78,.75,.70]); e=e*(1-.34*np.clip((np.abs(X)/ppm*1000-7.5)/7,0,1))[...,None]*np.array([1,.97,.95]); red=np.clip((np.abs(X)/ppm*1000-9)/6,0,1)[...,None]; e=e*(1-red*np.array([.05,.30,.32])); v=np.abs(np.sin(Y*.13+np.sin(X*.05)*2.1)); e*=1-(.10*(v<.06)*np.clip((r-7)/5,0,1))[...,None]*np.array([.2,1,1])
fib=.72+.42*np.interp(np.mod(th*60/6.283,60),np.arange(61),np.r_[(q:=rg.random(60)),q[0]])+.25*np.interp(np.mod(th*23/6.283,23),np.arange(24),np.r_[(q:=rg.random(23)),q[0]]); k=np.clip((6.05-r)/.35,0,1)[...,None]; ic=iris*fib[...,None]*(1+.8*np.exp(-((r-3.0)/.9)**2))[...,None]*(1-.75*np.clip((r-4.9)/1.0,0,1))[...,None]; e=e*(1-k)+ic*k; pu=np.clip((2.15-r)/.25,0,1)[...,None]; e=e*(1-pu)+.004*pu; put(e,ET)
for s in('l','r'):
    fs=F['helper-'+s+'-eye']; ids=sorted({i for f in fs for i,_ in f}); c=V[ids].mean(0); zm=np.mean([V[i][2] for i in ids]); t=[];u=[]
    for f in fs:
        f=[i for i,_ in f]
        if all(V[i][2]<zm+.004 for i in f):
            for a in range(1,len(f)-1): q=[f[0],f[a],f[a+1]]; t.append(q); u.append([((ET[0]+210+(V[i][0]-c[0])*ppm)/AZ,1-(ET[1]+140-(V[i][1]-c[1])*ppm)/AZ) for i in q])
    w=np.zeros_like(WM); w[:,B.index('head')]=1; P.append(['eye'+s,3,V,np.array(t),np.array(u),w])
# ---- the knitted cap comes from the older sheet
import struct; old=open('/home/claude/work/person/person_old.bin','rb').read(); hl=struct.unpack('<I',old[:4])[0]; oh=json.loads(old[4:4+hl]); o=4+hl; N=oh['n']
def take(t,k): 
    global o; sz=np.dtype(t).itemsize; a=np.frombuffer(old,t,N*k,o).reshape(N,k); o+=(N*k*sz+3)//4*4; return a
op=take('<f4',3).astype(float); take('i1',3); ou=take('<u2',2)/65535.; take('u1',4); take('u1',4); opart=take('u1',1)[:,0]; oi=np.frombuffer(old,'<u2',oh['i'],o).astype(int)[:oh.get('base',[0,oh['i']])[1]].reshape(-1,3); ct=oi[opart[oi[:,0]]==7]; cu=ou[ct]; lo,hi=cu.reshape(-1,2).min(0),cu.reshape(-1,2).max(0); CT=(424,1762,330,280); im=lin(img('/home/claude/work/person/person_old_c.jpg')); H0=im.shape[0]; bx=(int(lo[0]*H0)-3,int((1-hi[1])*H0)-3,int(hi[0]*H0)+3,int((1-lo[1])*H0)+3); put(crop(im,bx,CT),CT); w=np.zeros((N,len(B))); w[:,B.index('head')]=1; P.append(['beanie',7,op,ct,rect(H0,bx,CT)(cu),w])
# ---------------------------------------------------------------- hair, brows, lashes: a second sheet, with holes. Grey: the game gives the colour
HZ=2048; PH=np.zeros((HZ,HZ,4)); CEL=[(i%3*682,i//3*682,682,682) for i in range(9)]; HAIR=[('short','short02',.90),('swept','short04',1.1),('parted','short03',1.),('bob','bob02',1.),('long','long01',1.),('curls','afro01',1.25),('tail','ponytail01',1.)]
for (n,src,g),at in zip(HAIR,CEL):
    q=proxy('hair/'+src); u=q['uv']; u=np.stack([(at[0]+1+u[...,0]*(at[2]-2))/HZ,1-(at[1]+1+(1-u[...,1])*(at[3]-2))/HZ],-1); P.append([n,8,q['v'],q['t'],u,q['w']]); im=img(AS+f'proxies/hair/{src}.webp',None,(at[2]-2,at[3]-2),'RGBA'); a=im[...,3]; l=lum(lin(im[...,:3])); m=a>.5; l=np.clip(l/np.mean(l[m]),0,4)**(.85*g)*.40; l=fill(l,m); PH[at[1]+1:at[1]+at[3]-1,at[0]+1:at[0]+at[2]-1]=np.dstack([l,l,l,a]); print(n,len(q['t']),'tris, holes',round(float((a<.5).mean()),2))
at=CEL[8]
for n,p,src,(ox,oy,z) in(('brows',9,'eyebrows/eyebrow008',(0,0,340)),('lashes',10,'eyelashes/eyelashes01',(341,0,340))):
    q=proxy(src)
    if n=='lashes': k=q['v'][q['t']].mean(1)[:,1]>(EXTRA['eyeL'][1]+EXTRA['eyeR'][1])/2+.001; q['t']=q['t'][k]; q['uv']=q['uv'][k]
    u=q['uv']; u=np.stack([(at[0]+ox+u[...,0]*z)/HZ,1-(at[1]+oy+(1-u[...,1])*z)/HZ],-1); P.append([n,p,q['v'],q['t'],u,q['w']]); im=img(AS+f'proxies/{src}.webp',None,(z,z),'RGBA'); PH[at[1]+oy:at[1]+oy+z,at[0]+ox:at[0]+ox+z]=np.dstack([np.full((z,z,3),.30),im[...,3]])
# ---------------------------------------------------------------- soft shade in the folds, under the collar, between the legs: rays from every point
def normals(v,t): n=np.zeros_like(v); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); [np.add.at(n,t[:,i],c) for i in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def outw(p):                                                                      # triangles that face the wrong way round are turned
    v,t=p[2],p[3]; return p
ALL=[p for p in P if p[0] in('shirt','jeans','head','chest','hands','boots')]; off=0; vv=[];tt=[]
for p in ALL: vv+= [tuple(x) for x in p[2]]; tt+= [tuple(int(a)+off for a in q) for q in p[3]]; off+=len(p[2])
TREE=BVHTree.FromPolygons(vv,tt); DIR=[Vector(d).normalized() for d in ((rg.standard_normal((34,3))))]; AOV={}
for p in P:
    n=normals(p[2],p[3]); p.append(n); ao=np.ones(len(p[2]))
    if p[1] in(1,2,4,5,6) and p[0]!='sneakers':
        for i in np.unique(p[3]):
            nn=Vector(n[i]); o=Vector(p[2][i])+nn*.004; hit=tot=0.
            for d in DIR:
                k=d.dot(nn); d=d if k>0 else -d; k=abs(k); h=TREE.ray_cast(o,d,.16); tot+=k; hit+=k*(1-h[3]/.16) if h[0] else 0
            ao[i]=1-hit/tot
    for _ in range(4 if p[1]==4 else 2):                                          # no blotches: each point takes half from its neighbours
        q=np.zeros(len(ao)); k9=np.zeros(len(ao)); e=np.vstack([p[3][:,[0,1]],p[3][:,[1,2]],p[3][:,[2,0]]]); [(np.add.at(q,e[:,a],ao[e[:,1-a]]),np.add.at(k9,e[:,a],1)) for a in(0,1)]; ao=np.where(k9>0,ao*.5+.5*q/np.maximum(k9,1),ao)
    p.append(ao)
# ---------------------------------------------------------------- one mesh: points split where the sheets are cut
vb=[];IX={}
for n,p,v,t,u,w,nr,ao in P:
    seen={}; ib=[]
    for a,b in zip(t,u):
        for i,c in zip(a,b):
            k=(int(i),round(float(c[0]),5),round(float(c[1]),5))
            if k not in seen: q=w[i]; o4=np.argsort(-q)[:3]; w4=q[o4]/max(q[o4].sum(),1e-9); seen[k]=len(vb); vb.append((*v[i],*nr[i],k[1],k[2],*o4,0,*w4,ao[i],p))
            ib.append(seen[k])
    IX[n]=(ib,p)
vb=np.array(vb); n=len(vb); wq=np.round(vb[:,12:16]*255); wq[:,0]+=255-wq[:,:3].sum(1); order=['head','chest','hands','eyel','eyer','brows','lashes','shirt','jeans']; idx=[i for k in order for i in IX[k][0]]; base=[n,len(idx)]; hair={}
for k in['boots','sneakers','beanie']+[h[0] for h in HAIR]: hair[k]=[len(idx),len(IX[k][0]),IX[k][1]]; idx+=IX[k][0]
pad=lambda s:s+b'\0'*((4-len(s)%4)%4); raw=pad(vb[:,:3].astype('<f4').tobytes())+pad(np.round(vb[:,3:6]*127).astype('i1').tobytes())+pad(np.round(np.clip(vb[:,6:8],0,1)*65535).astype('<u2').tobytes())+pad(vb[:,8:12].astype('u1').tobytes())+pad(wq.clip(0,255).astype('u1').tobytes())+pad(vb[:,16].astype('u1').tobytes())+np.array(idx,'<u2').tobytes()
hdr=json.dumps(dict(n=n,i=len(idx),bones=B,at={k:np.round(v,4).tolist() for k,v in AT.items()},ex={k:np.round(v,4).tolist() for k,v in EXTRA.items()},base=base,hair=hair)).encode(); hdr+=b' '*((4-len(hdr)%4)%4); open(OUT+'/mod/person.bin','wb').write(np.array([len(hdr)],'<u4').tobytes()+hdr+raw); print('person',n,base[1]//3,'tris and',{k:v[1]//3 for k,v in hair.items()},len(hdr)+len(raw)>>10,'KB')
Image.fromarray((srgb(np.clip(PC,0,1))*255).astype('u1')).save(OUT+'/tex/person_c.jpg',quality=92,subsampling=0); Image.fromarray((np.clip(PN,0,1)*255).astype('u1')).save(OUT+'/tex/person_n.jpg',quality=93,subsampling=0); q=PH.copy(); q[...,:3]=srgb(np.clip(q[...,:3],0,1)); Image.fromarray((np.clip(q,0,1)*255).astype('u1'),'RGBA').save(OUT+'/tex/person_h.png')
