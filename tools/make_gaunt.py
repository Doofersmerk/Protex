"""The Gaunt: a man once, by the look of the trousers. Body, teeth and trousers from MakeHuman (CC0, public domain), starved, pulled long and painted here; 42 simple joints, one sheet.
   python3 tools/make_gaunt.py   then python3 tools/make_astc.py gaunt_c gaunt_n"""
import json,math,os,numpy as np; from PIL import Image,ImageDraw; from scipy import ndimage as nd; from scipy.spatial import cKDTree
import bpy; from mathutils import Vector; from mathutils.bvhtree import BVHTree
MH='/home/dev/src3p/mh/makehuman/data/'; AS='/home/dev/src3p/mhcc0/'; OUT=os.path.dirname(os.path.abspath(__file__))+'/../public'; rg=np.random.default_rng(13)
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
tgt('caucasian-male-old',.55); tgt('caucasian-male-young',.45); tgt('universal-male-old-minmuscle-minweight',.55); tgt('universal-male-young-minmuscle-minweight',.45) if os.path.exists(MH+'targets/macrodetails/universal-male-young-minmuscle-minweight.target') else 0
body=sorted({i for f in F['body'] for i,_ in f}); V*=.1; V[:,1]-=V[body,1].min(); V=V*np.array([-1,1,-1])                      # metres, on the floor, looking to -z, his left at -x
RIG=json.load(open(MH+'rigs/default.mhskel')); WT=json.load(open(MH+'rigs/default_weights.mhw'))['weights']; J=lambda n:V[RIG['joints'][n]].mean(0); head=lambda b:J(RIG['bones'][b]['head']); tail=lambda b:J(RIG['bones'][b]['tail'])
B=['hips','spine','chest','neck','head','jaw']; PAR={'hips':None,'spine':'hips','chest':'spine','neck':'chest','head':'neck','jaw':'head'}; SRC={'hips':['root','pelvis.L','pelvis.R','spine05'],'spine':['spine04','spine03'],'chest':['spine02','spine01','breast.L','breast.R'],'neck':['neck01','neck02','neck03'],'head':['head'],'jaw':['jaw']}; AT={'hips':head('spine05'),'spine':head('spine04'),'chest':head('spine02'),'neck':head('neck01'),'head':head('head'),'jaw':head('jaw')}
for s in 'LR':
    for n,src,at,pa in (('clav',['clavicle','shoulder01'],'clavicle','chest'),('uarm',['upperarm01','upperarm02'],'upperarm01','clav'),('farm',['lowerarm01'],'lowerarm01','uarm'),('ftw',['lowerarm02'],'lowerarm02','farm'),('hand',['wrist','metacarpal1','metacarpal2','metacarpal3','metacarpal4'],'wrist','ftw')): B.append(n+s); SRC[n+s]=[q+'.'+s for q in src]; AT[n+s]=head(at+'.'+s); PAR[n+s]=pa if pa=='chest' else pa+s
    for f in range(1,6): B+=[f'f{f}a{s}',f'f{f}b{s}']; SRC[f'f{f}a{s}']=[f'finger{f}-1.{s}']; SRC[f'f{f}b{s}']=[f'finger{f}-2.{s}',f'finger{f}-3.{s}']; AT[f'f{f}a{s}']=head(f'finger{f}-1.{s}'); AT[f'f{f}b{s}']=head(f'finger{f}-2.{s}'); PAR[f'f{f}a{s}']='hand'+s; PAR[f'f{f}b{s}']=f'f{f}a{s}'
    for n,src,at,pa in (('thigh',['upperleg01','upperleg02'],'upperleg01','hips'),('shin',['lowerleg01','lowerleg02'],'lowerleg01','thigh'),('foot',['foot'],'foot','shin')): B.append(n+s); SRC[n+s]=[q+'.'+s for q in src]; AT[n+s]=head(at+'.'+s); PAR[n+s]=pa if pa=='hips' else pa+s
MAP={q:b for b in B for q in SRC[b]}; own=set(RIG['bones'])
for q in own:
    p=q
    while p not in MAP and p: p=RIG['bones'][p]['parent']
    if q not in MAP: MAP[q]=MAP[p] if p else 'head'
for q in own: # the lower lip goes with the jaw, the upper one does not
    if q.startswith(('oris01','oris02','tongue','special04')) : MAP[q]='jaw' if q!='oris05' else 'head'
WM=np.zeros((len(V),len(B))); ix={b:i for i,b in enumerate(B)}
for q,l in WT.items():
    for i,w in l: WM[i,ix[MAP[q]]]+=w
WM/=np.maximum(WM.sum(1,keepdims=True),1e-9)
E_={'eyeL':np.mean([V[i] for f in F['helper-l-eye'] for i,_ in f],0),'eyeR':np.mean([V[i] for f in F['helper-r-eye'] for i,_ in f],0),'toeL':tail('toe2-3.L'),'toeR':tail('toe2-3.R'),'tipL':tail('finger3-3.L'),'tipR':tail('finger3-3.R')}
# ---------------------------------------------------------------- clothes and teeth are fitted to him before he is pulled out of shape, and go along
def proxy(n):
    d=json.load(open(AS+'proxies/'+n+'.json')); f=np.array([q if len(q)==9 else [q[0],q[0],q[0],1,0,0,0,0,0] for q in d['fit']],float); I=f[:,:3].astype(int); W3=f[:,3:6]; o=f[:,6:9]; S=np.ones(3)
    for k,a in d['scale'].items(): j='xyz'.index(k); S[j]=abs(V[a[0]][j]-V[a[1]][j])/a[2]
    v=(V[I]*W3[...,None]).sum(1)+o*S*np.array([-1,1,-1]); w=(WM[I]*np.clip(W3,0,1)[...,None]).sum(1); w/=np.maximum(w.sum(1,keepdims=True),1e-9); m=np.array(d['map']); uv=np.array(d['uv']).reshape(-1,2); q=np.array(d['quads']).reshape(-1,4); t=np.vstack([q[:,[0,1,2]],q[:,[0,2,3]]]); a=uv[t]; t=t[np.array([len(set(x))==3 for x in t.tolist()])]
    return dict(v=v,t=m[t],uv=uv[t],w=w)
s3=proxy('clothes/male_casualsuit03'); par=list(range(len(s3['v'])))
def root(i):
    while par[i]!=i: par[i]=par[par[i]]; i=par[i]
    return i
for a,b,c in s3['t']: par[root(a)]=root(b); par[root(b)]=root(c)
R=np.array([root(i) for i in range(len(par))]); legs={r for r in set(R.tolist()) if s3['v'][R==r][:,1].min()<.3}; k=np.array([R[a] in legs for a in s3['t'][:,0]]); JT,JU=s3['t'][k],s3['uv'][k]; teeth=proxy('teeth/teeth_base'); print('trousers',len(JT),'teeth',len(teeth['t']))
# ---------------------------------------------------------------- pulled long: every bone is stretched along itself, its children move with it
TOT=2.30/V[body,1].max(); ST={'neck':1.22,'spine':1.04,'head':.90,'jaw':.90}; [ST.update({'uarm'+s:1.05,'farm'+s:1.10,'ftw'+s:1.10,'hand'+s:1.14,'thigh'+s:1.02,'shin'+s:1.06,'foot'+s:1.10}) for s in 'LR']; [ST.update({f'f{f}{x}{s}':1.24}) for f in range(1,6) for x in 'ab' for s in 'LR']
NX={'uarm':'farm','farm':'ftw','ftw':'hand','thigh':'shin','shin':'foot','spine':'chest','neck':'head','chest':'neck','hips':'spine'}; N2={}
for b in B:
    p=PAR[b]; k=ST.get(p,1)
    if p and p[:4] in('hand',) : k=ST[p]
    N2[b]=AT[b].copy() if p is None else N2[p]+(AT[b]-AT[p])*k
def pull(v,w):
    o=np.zeros_like(v)
    for b in B:
        m=w[:,ix[b]]>0
        if not m.any(): continue
        d=v[m]-AT[b]; k=ST.get(b,1); key=b.rstrip('LR') if b not in NX else b
        if key in NX and not b.startswith('f') or key in('farm','ftw','foot') and key in NX: # along the bone only
            c=NX[key]+(b[-1] if b[-1] in 'LR' and key!=b else ''); a=AT[c]-AT[b]; a/=np.linalg.norm(a); d=d+np.outer(d@a,a)*(k-1)
        else: d=d*k
        o[m]+=w[m,ix[b]][:,None]*(N2[b]+d)
    return o
ALLV=[V,s3['v'],teeth['v']]; ALLW=[WM,s3['w'],teeth['w']]; par=list(range(len(teeth['v']))); [par.__setitem__(root(a),root(b)) for q in teeth['t'].tolist() for a,b in ((q[0],q[1]),(q[1],q[2]))]; TR_=np.array([root(i) for i in range(len(par))]); hv=lambda n:V[sorted({i for f in F[n] for i,_ in f})]; ku,kl=cKDTree(hv('helper-upper-teeth')),cKDTree(hv('helper-lower-teeth')); low_t=np.zeros(len(par),bool)
for q in set(TR_.tolist()): m=TR_==q; low_t[m]=kl.query(teeth['v'][m])[0].mean()<ku.query(teeth['v'][m])[0].mean()
print('teeth: pieces',len(set(TR_.tolist())),'lower',low_t.mean().round(2)); tw=np.zeros_like(teeth['w']); tw[low_t,ix['jaw']]=1; tw[~low_t,ix['head']]=1; ALLW[2]=tw
EY={k:pull(v[None],np.eye(len(B))[[ix['head' if 'eye' in k else ('foot' if 'toe' in k else 'f3b')+k[-1]] if 'eye' not in k else ix['head']]])[0]*TOT for k,v in E_.items()}
ALLV=[pull(v,w)*TOT for v,w in zip(ALLV,ALLW)]; AT={b:N2[b]*TOT for b in B}; V,JV,TV=ALLV; fl=V[body,1].min(); V[:,1]-=fl; JV[:,1]-=fl; TV[:,1]-=fl; 
for d in (AT,EY):
    for k in d: d[k]=d[k]-np.array([0,fl,0])
eye=(EY['eyeL']+EY['eyeR'])/2; print('tall',V[body,1].max().round(2),{k:np.round(AT[k],2).tolist() for k in('hips','chest','neck','head','jaw','uarmR','handR','thighR','shinR','footR')},'eye',eye.round(3))
# ---------------------------------------------------------------- starved: the limbs draw in towards the bone, the belly to the spine, the cheeks and eyes into the skull
def normals(v,t): n=np.zeros_like(v); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); [np.add.at(n,t[:,i],c) for i in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def grid_noise(P,f,seed): # smooth noise, many points at once
    q=P*f+seed*17.31; i=np.floor(q).astype(int); u=q-i; u=u*u*(3-2*u); H=lambda a,b,c:(lambda n:((n^(n>>13))*1274126177&0x7fffffff)/0x7fffffff)((a*374761393+b*668265263+c*2147483647+seed*1013)&0x7fffffff); o=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1): o=o+H(i[...,0]+a,i[...,1]+b,i[...,2]+c)*(u[...,0] if a else 1-u[...,0])*(u[...,1] if b else 1-u[...,1])*(u[...,2] if c else 1-u[...,2])
    return o*2-1
fb=lambda P,f,s,o=4:sum(grid_noise(P,f*2**i,s+i)*.5**i for i in range(o)); rid=lambda P,f,s:1-np.abs(grid_noise(P,f,s))
def ss(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def starve(v,w):
    o=v.copy()
    for s in 'LR':
        for a,b,c,amt in (('uarm','farm',None,.34),('farm','hand',('farm','ftw'),.30),('thigh','shin',None,.40),('shin','foot',None,.34)):
            A,Bp=AT[a+s],AT[b+s]; d=Bp-A; L=np.linalg.norm(d); d/=L; ww=sum(w[:,ix[q+s]] for q in (c or (a,))); t=((o-A)@d)/L; ax=A+np.outer(np.clip(t,-.1,1.05)*L,d); f=np.clip(np.sin(np.clip(t,.0,1)*math.pi),0,1)**.55; o=ax+(o-ax)*(1-(amt*f*ww)[:,None]) if False else o+(ax-o)*(amt*f*ww)[:,None]
    tr=w[:,ix['hips']]+w[:,ix['spine']]+w[:,ix['chest']]; y=o[:,1]; wa,ch=AT['spine'][1]+.03,AT['chest'][1]; bel=np.exp(-((y-wa)/.14)**2)*tr; cz=AT['spine'][2]; o[:,0]*=1-.24*bel; fr=np.clip(-(o[:,2]-cz)/.10,0,1); o[:,2]+=.052*bel*fr; o[:,0]*=1-.06*w[:,ix['chest']]
    nk=w[:,ix['neck']]; C=AT['neck']+(AT['head']-AT['neck'])*np.clip((y-AT['neck'][1])/(AT['head'][1]-AT['neck'][1]),0,1)[:,None]; o[:,[0,2]]+=(C[:,[0,2]]-o[:,[0,2]])*(.26*nk)[:,None]
    return o
def face(v,w): # eyes sunk, cheeks gone, the nose eaten down to its root, the mouth wider than it should be
    o=v.copy(); h=w[:,ix['head']]+w[:,ix['jaw']]; s=eye[1]
    for k in('eyeL','eyeR'): e=EY[k]; r=np.sqrt(((o[:,0]-e[0])/1.15)**2+(o[:,1]-e[1])**2); m=h*(o[:,2]<e[2]+.03); o[:,2]+=m*.017*np.exp(-(r/.025)**2); o[:,1]+=m*.006*np.exp(-((r-.026)/.010)**2)*np.sign(o[:,1]-e[1])*0
    x,y,z=o.T; ck=np.exp(-((np.abs(x)-.046)/.018)**2-((y-(s-.072))/.030)**2); o[:,0]-=h*np.sign(x)*ck*.017; o[:,2]+=h*ck*.008; tp=np.exp(-((np.abs(x)-.078)/.02)**2-((y-(s+.040))/.03)**2); o[:,0]-=h*np.sign(x)*tp*.007
    x,y,z=o.T; my=s-.079; mb=h*np.exp(-((y-my)/.024)**2)*(z<eye[2]+.050); o[:,0]+=mb*np.sign(x)*.019*ss(np.abs(x),.004,.026)*(1-ss(np.abs(x),.042,.064)); x=o[:,0]; o[:,2]+=mb*.020*ss(np.abs(x),.020,.050)*(1-ss(np.abs(x),.050,.075))
    x,y,z=o.T; fz=eye[2]-.012; ns=np.exp(-(x/.022)**2-((y-(s-.046))/.022)**2)*np.clip((fz-.004-z)/.01,0,1); o[:,2]+=h*ns*np.clip(fz-z,0,.06)*.86
    return o
V=face(starve(V,WM),WM)
def slack(v,w,t): # what hangs on him: under the arms, over the waistband, from the chest, the jaw and the thighs
    n=normals(v,t); o=v.copy(); x,y,z=v.T; side=np.abs(x); dn=np.clip(-n[:,1],0,1); fr=np.clip(-n[:,2],0,1); lump=.75+.5*fb(v,9,301,3); tr=w[:,ix['hips']]+w[:,ix['spine']]+w[:,ix['chest']]
    for s in 'LR':
        for a,b,k in (('uarm','farm',.050),('farm','hand',.020),('thigh','shin',.026)):
            A=AT[a+s]; d=AT[b+s]-A; q=np.clip(((v-A)@d)/(d@d),0,1); bell=np.sin(q*math.pi)**.8; ww=w[:,ix[a+s]]+(w[:,ix['ftw'+s]] if a=='farm' else 0); e=dn if a!='thigh' else np.clip(-n[:,2]*.2+np.clip(-np.sign(x)*n[:,0],0,1),0,1); o[:,1]-=ww*bell*e*k*lump*(1 if a!='thigh' else .2); o[:,0]-=(ww*bell*e*k*.7*np.sign(x)) if a=='thigh' else 0
    b0=AT['hips'][1]+.055; k=tr*np.exp(-((y-b0)/.050)**2)*fr**.6*np.exp(-(side/.13)**4); o[:,2]-=k*.060*lump; o[:,1]-=k*.030; k=tr*np.exp(-((y-b0)/.045)**2)*np.exp(-((side-.15)/.05)**2); o[:,0]+=np.sign(x)*k*.022*lump; o[:,1]-=k*.020
    c0=AT['chest'][1]+.135; k=w[:,ix['chest']]*np.exp(-((y-c0)/.040)**2-((side-.085)/.050)**2)*fr; o[:,2]-=k*.020; o[:,1]-=k*.034*lump
    k=(w[:,ix['jaw']]+w[:,ix['neck']]*.8)*np.exp(-((y-(eye[1]-.125))/.030)**2)*np.clip(1.1-fr,0,1)*(z<AT['head'][2]+.02); o[:,1]-=k*.030*lump; o[:,0]+=np.sign(x)*k*.006; return o
V=slack(V,WM,np.array([[f[0][0],f[a][0],f[a+1][0]] for f in F['body'] for a in range(1,len(f)-1)])); JV0=JV.copy(); JV=starve(JV,s3['w']); TV=TV+np.array([0,0,.006])
# ---------------------------------------------------------------- what the skin does where: one height for every point (metres), used for the shape and for the sheet
from mathutils.noise import noise as pn
def relief(P,w,Nn):
    x,y,z=P[...,0],P[...,1],P[...,2]; g=lambda *n:sum(w[...,ix[q]] for q in n); ch=g('chest','spine'); c0,n0=AT['chest'][1],AT['neck'][1]; lo=AT['spine'][1]+.07; side=np.abs(x); fr=ss(-Nn[...,2],-.2,.3); bk=1-fr
    yy=y+np.where(fr>.5,side*.62,-side*.30)*1.; k=(yy-lo)/.0455; reg=ch*ss(y,lo-.02,lo+.05)*(1-ss(y,n0-.11,n0-.05))*ss(side,.018,.045)*(1-.55*ss(side,.13,.17)); h=reg*.0115*(np.clip(np.cos(k*2*math.pi),-.55,1)); h+=-.004*ch*np.exp(-(side/.016)**2)*fr*ss(y,lo+.05,lo+.12)               # ribs, and the groove of the breastbone
    sp=(g('hips','spine','chest','neck'))*bk*np.exp(-(side/.014)**2); h+=sp*.0120*(.45+.55*np.cos(y*2*math.pi/.050)); h-=.0045*(g('spine','chest'))*bk*np.exp(-((side-.040)/.02)**2)                                                                                                      # the spine
    col=np.exp(-((y-(n0-.035+side*.10))/.011)**2)*ss(side,.02,.05)*fr*(g('chest')+g('clavL','clavR')); h+=.0130*col; h-=.014*np.exp(-((y-(n0-.004+side*.10))/.014)**2)*ss(side,.035,.06)*(1-ss(side,.13,.16))*fr*(g('chest','neck')+g('clavL','clavR'))                            # collar bones and the hollows over them
    hb=np.exp(-((y-(AT['hips'][1]+.055-side*.25))/.016)**2)*ss(side,.07,.10)*fr*g('hips','spine'); h+=.013*hb
    for s in 'LR':
        for q,a in (('shin',.006),('farm',.005)): # skin and bone at the knee and the elbow
            d=np.sqrt(((P-AT[q+s])**2).sum(-1)); h+=a*np.exp(-(d/.042)**2)
        t=g('hand'+s); e=(AT['f3a'+s]-AT['hand'+s]); e/=np.linalg.norm(e)
        for f in range(2,6): A=AT['hand'+s]; D=AT[f'f{f}a'+s]-A; L=np.linalg.norm(D); D=D/L; q=P-A; u=q@D; r=np.sqrt(np.maximum(((q-u[...,None]*D)**2).sum(-1)-.0,0)); h+=.0022*t*np.exp(-(np.minimum(r,9)-.012)**2/.006**2)*0
    sag=(g('spine','hips','uarmL','uarmR','thighL','thighR','neck')+.3*g('chest')); q=P*np.array([1,2.6,1]); h+=sag*(.0080*fb(q,13,3,3)); h-=sag*.0075*np.clip(rid(P*np.array([.5,3.2,.5])+.02*fb(P,9,9,2)[...,None],15,21)-.80,0,1)*5*.6           # loose: folds across
    nk=g('neck'); an=np.arctan2(x-AT['neck'][0],-(z-AT['neck'][2])); h+=nk*.0035*np.clip(np.cos(an*5+y*6),-.3,1)*ss(np.cos(an),-.2,.4)
    hd=g('head'); h+=hd*.0014*fb(P,40,33,3)*ss(y,eye[1]+.02,eye[1]+.06)
    return h
RAW0=[('shinL',.06,.9),('shinR',.05,.7),('farmL',.055,.9),('farmR',.07,1.1),('uarmR',.08,.9),('footL',.06,.6)]
def rawness(P,w,Nn): # where there is no skin left
    x,y,z=P[...,0],P[...,1],P[...,2]; n=fb(P,11,41,5); m=.16+n*1.10+.10*fb(P,46,47,3); [None for _ in ()]
    for b,r,k in RAW0: d=np.sqrt(((P-AT[b])**2).sum(-1)); m=np.maximum(m,k-d/r+.75*n)
    c=np.array([.055,AT['chest'][1]+.06,-.10]); m=np.maximum(m,1.0-np.sqrt(((P-c)**2*np.array([1,.5,1])).sum(-1))/.085+.8*n); d=np.sqrt((x+.03)**2+(y-(eye[1]+.105))**2+(z-eye[2]-.05)**2); m=np.maximum(m,.95-d/.055+.8*n); m=m-(w[...,ix['head']]+w[...,ix['jaw']])*(z<eye[2]+.06)*.75; fd=np.sqrt(((P-np.array([.060,eye[1]-.030,eye[2]+.020]))**2*np.array([1,.55,1])).sum(-1)); m=np.maximum(m,(w[...,ix['head']]+w[...,ix['jaw']]>.5)*(1.15-fd/.046+.55*n)); fd=np.sqrt(((P-np.array([-.050,eye[1]+.085,eye[2]+.02]))**2).sum(-1)); m=np.maximum(m,(w[...,ix['head']]>.5)*(1.0-fd/.050+.7*n)); return ss(m,.10,.26)
T_=[];U_=[]
for f in F['body']:
    for a in range(1,len(f)-1): T_.append([f[0][0],f[a][0],f[a+1][0]]); U_.append([UV[f[0][1]],UV[f[a][1]],UV[f[a+1][1]]])
T_=np.array(T_); U_=np.array(U_); n0_=normals(V,T_); raw0=rawness(V,WM,n0_); V=V+n0_*(relief(V,WM,n0_)*.95+raw0*(-.0042+.0130*np.clip(fb(V,15,311,3)+.05,0,1)))[:,None]; NV=normals(V,T_)
# trousers: what the starving took from under them leaves them hanging; off at the knee, torn
tree=cKDTree(V[body]); d,i=tree.query(JV); bn=NV[np.array(body)[i]]; off=((JV-V[np.array(body)[i]])*bn).sum(1); JV=JV+bn*np.clip(.007-off,0,.05)[:,None]; c=JV[JT].mean(1); kn=(AT['shinL'][1]+AT['shinR'][1])/2; keep=(c[:,1]>kn+.02); JT,JU=JT[keep],JU[keep]; NJ=normals(JV,JT); JV+=NJ*(.003+.004*fb(JV,14,77,3))[:,None]; print('trousers left',len(JT))
# ---------------------------------------------------------------- the sheet: 2048 x 2560, the body above, the rest in the strip below
W_,H_=2048,2560; PC=np.zeros((H_,W_,3)); PN=np.zeros((H_,W_,3)); PN[...,:2]=.5
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055); lum=lambda a:a@np.array([.3,.59,.11])
def img(f,size=None,mode='RGB'): im=Image.open(f).convert(mode); im=im.resize(size,Image.LANCZOS) if size else im; return np.asarray(im).astype(float)/255
S=2048; pos=np.zeros((S,S,3),'f4'); nrm=np.zeros((S,S,3),'f4'); wgt=np.zeros((S,S,len(B)),'f4'); cov=np.zeros((S,S),bool); mpt=np.ones((S,S),'f4')
X=U_*np.array([1,-1])*S+np.array([0,S])
for q,t in zip(X,T_): # every pixel: which point of the body is it
    x0,y0=np.maximum(np.floor(q.min(0)).astype(int)-1,0); x1,y1=np.minimum(np.ceil(q.max(0)).astype(int)+2,S); gx,gy=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5); a,b,c=q; D=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
    if abs(D)<1e-9: continue
    l0=((b[1]-c[1])*(gx-c[0])+(c[0]-b[0])*(gy-c[1]))/D; l1=((c[1]-a[1])*(gx-c[0])+(a[0]-c[0])*(gy-c[1]))/D; l2=1-l0-l1; m=(l0>-.06)&(l1>-.06)&(l2>-.06); m&=~(cov[y0:y1,x0:x1]&((l0<0)|(l1<0)|(l2<0)))
    if not m.any(): continue
    L=np.stack([l0[m],l1[m],l2[m]],-1); yy,xx=np.nonzero(m); yy+=y0; xx+=x0; pos[yy,xx]=L@V[t]; nrm[yy,xx]=L@NV[t]; wgt[yy,xx]=L@WM[t]; cov[yy,xx]=True; ar=np.linalg.norm(np.cross(V[t[1]]-V[t[0]],V[t[2]]-V[t[0]])); mpt[yy,xx]=math.sqrt(ar/abs(D))
print('covered',cov.mean().round(3)); M=cov; P=pos[M].astype(float); Wt=wgt[M]; Nn=nrm[M]/np.maximum(np.linalg.norm(nrm[M],axis=1,keepdims=True),1e-6); x,y,z=P.T
raw=rawness(P,Wt,Nn); fine=.00042*fb(P,150,61,3)+.00030*grid_noise(P,620,64); wr=.0010*np.clip(rid(P*np.array([.8,2.4,.8])+.006*fb(P,30,90,2)[:,None],62,71)-.72,0,1)*3.5; fib=np.clip(rid(P*np.array([2.4,.55,2.4])+.004*fb(P,40,95,2)[:,None],95,81)-.45,0,1)*1.8
vn=np.maximum(rid(P+.018*np.stack([fb(P,12,i,2) for i in(101,102,103)],-1),17,105),0); vein=ss(vn,.955,.99)*(1-raw)*ss(fb(P,5,111,2),-.15,.35); h=relief(P,Wt,Nn)*.70+(1-raw)*(fine-wr)+vein*.0011+raw*(-.0030+.0021*fib+.0006*fb(P,210,120,2))+.0011*ss(raw,.05,.5)*(1-ss(raw,.5,.95))*2
old=lin(img(AS+'skins/old_caucasian_male.jpg',(S,S)))[M]; l=lum(old); l=np.clip(l/np.median(l),0,2.2)**.85; pale=np.array([.400,.325,.238]); mot=fb(P,7,131,4); c=pale*(1+.16*mot)[:,None]*(.45+.55*l)[:,None]; pk=ss(mot+.5*fb(P,23,137,3),.05,.75)[:,None]; c=c*(1-pk*.50)+np.array([.37,.165,.120])*pk*.50*(.6+.4*l)[:,None]; gr=ss(fb(P,6,151,4),.10,.60)[:,None]; c=c*(1-gr*.5)+np.array([.225,.235,.170])*gr*.5*(.6+.4*l)[:,None]       # pale, blotched, green under it in places
hide=lambda *n:sum(Wt[:,ix[q]] for q in n); jt=np.zeros(len(P))
for s in 'LR': jt+=np.exp(-(np.sqrt(((P-AT['farm'+s])**2).sum(1))/.06)**2)+np.exp(-(np.sqrt(((P-AT['shin'+s])**2).sum(1))/.075)**2)+hide(*[f'f{f}{q}{s}' for f in range(1,6) for q in 'ab'])*.7
jt=np.clip(jt,0,1)[:,None]; c=c*(1-jt*.45)+np.array([.32,.125,.090])*jt*.45; c=c*(1-vein*.50)[:,None]+np.array([.110,.105,.150])*(vein*.50)[:,None]
ex=np.sqrt(np.minimum(((x-EY['eyeL'][0])/1.2)**2+(y-EY['eyeL'][1])**2,((x-EY['eyeR'][0])/1.2)**2+(y-EY['eyeR'][1])**2)); hd=(hide('head','jaw')*(z<eye[2]+.04)); so=(hd*ss(ex,.050,.016))[:,None]; c=c*(1-so*.90)+np.array([.062,.026,.021])*so*.90; inm=hd*(np.abs(x)<.062)*ss(z+.010*(np.abs(x)>.03),eye[2]-.006,eye[2]+.006)*ss(y,eye[1]-.15,eye[1]-.12)*(1-ss(y,eye[1]-.062,eye[1]-.050)); c=c*(1-inm*.9)[:,None]+np.array([.085,.012,.012])*(inm*.9)[:,None]
fc=.55+.75*fib+.25*fb(P,120,160,2); mr=np.array([.235,.046,.034])*fc[:,None]; fat=np.maximum(ss(fb(P,60,170,3),.20,.5)*.35,ss(fb(P,13,172,4),.18,.50)*.55)[:,None]; mr=mr*(1-fat)+np.array([.33,.19,.10])*fat; ed=(raw*(1-raw)*4)[:,None]; c=c*(1-raw[:,None])+mr*raw[:,None]; c=c*(1-ed*.50)+np.array([.100,.018,.014])*ed*.50
dr=np.clip(ss(.16-y,-.05,.16)*.75+hide(*[q+s for q in('hand',)+tuple(f'f{f}{a}' for f in range(1,6) for a in 'ab') for s in 'LR'])*.45,0,1)*ss(fb(P,18,181,4),-.55,.45); dr=np.maximum(dr,.45*ss(fb(P*np.array([1,.3,1]),9,191,4),.20,.62))[:,None]; c=c*(1-dr*.75)+np.array([.060,.043,.024])*dr*.75; c*=(1-.35*np.clip(wr/.002,0,1))[:,None]
C=np.zeros((S,S,3)); C[M]=np.clip(c,0,1); Hh=np.zeros((S,S)); Hh[M]=h; wet=np.zeros((S,S)); wet[M]=np.clip(raw*.95+inm*.9+so[:,0]*.35+.16*ss(fb(P,8,201,3),0,.5),0,1); ii=nd.distance_transform_edt(~M,return_distances=False,return_indices=True); C=C[tuple(ii)]; Hh=Hh[tuple(ii)]; wet=wet[tuple(ii)]; mp=mpt[tuple(ii)]
gy,gx=np.gradient(nd.gaussian_filter(Hh,.6)); q=np.stack([-gx/mp,gy/mp,np.ones_like(gx)],-1); q/=np.linalg.norm(q,axis=-1,keepdims=True); PC[:S]=C; PN[:S,:,:2]=q[...,:2]*.5+.5; PN[:S,:,2]=wet
def strip(a,at,w=.1,hg=None,k=1.6): PC[at[1]:at[1]+at[3],at[0]:at[0]+at[2]]=np.clip(a,0,1); hg=nd.gaussian_filter(lum(srgb(np.clip(a,0,1))),.7) if hg is None else hg; gy,gx=np.gradient(hg); q=np.stack([-gx*k,gy*k,np.ones_like(gx)],-1); q/=np.linalg.norm(q,axis=-1,keepdims=True); PN[at[1]:at[1]+at[3],at[0]:at[0]+at[2],:2]=q[...,:2]*.5+.5; PN[at[1]:at[1]+at[3],at[0]:at[0]+at[2],2]=w
rect=lambda at:lambda uv:np.stack([(at[0]+1+uv[...,0]*(at[2]-2))/W_,1-(at[1]+1+(1-uv[...,1])*(at[3]-2))/H_],-1); JA=(0,2048,512,512); TA=(516,2048,256,256); EA=(776,2048,256,256)
jl=lum(lin(img(AS+'proxies/clothes/male_casualsuit03.webp',(512,512)))); jm=np.median(jl[jl>.01]); jl=np.clip(jl/jm,.1,3)**.6; yy,xx=np.mgrid[0:512,0:512]/512.; G=np.stack([xx,yy,0*xx],-1); gn=fb(G,7,211,5); jc=np.array([.066,.058,.047])*(jl*(1+.5*gn))[...,None]; st=ss(fb(G,5,221,4),.10,.5)[...,None]; jc=jc*(1-st*.7)+np.array([.060,.020,.012])*st*.7; strip(jc,JA,.05,nd.gaussian_filter(jl,.6)*.25+.10*fb(G,160,225,2))
tc=lin(img(AS+'proxies/teeth/teeth_base.webp',(256,256))); tl=lum(tc); red=ss(tc[...,0]-tc[...,1],.06,.20)[...,None]; yy,xx=np.mgrid[0:256,0:256]/256.; G=np.stack([xx,yy,0*xx],-1); tt=np.array([.47,.36,.17])*np.clip(tl/.5,0,1.4)[...,None]*(1-.5*ss(fb(G,26,231,4),-.1,.6))[...,None]; gm=np.array([.15,.022,.020])*np.clip(tl/.25,.3,1.5)[...,None]; strip(tt*(1-red)+gm*red,TA,.75)
Xe,Ye=np.meshgrid(np.arange(256)-128,128-np.arange(256)); r=np.hypot(Xe,Ye)/128; th=np.arctan2(Ye,Xe); e=np.ones((256,256,3))*np.array([.40,.37,.28]); ve=ss(rid(np.stack([Xe/128+.15*np.sin(Ye/30.),Ye/128,0*r],-1),7,241),.93,.99)*ss(r,.25,.6); e=e*(1-ve[...,None]*np.array([.15,.75,.75])); e*=(1-.55*ss(r,.55,1.))[...,None]; ir=ss(r,.34,.30)[...,None]; e=e*(1-ir*.45)+np.array([.36,.37,.33])*ir*.45; pu=ss(r,.065,.045)[...,None]; e=e*(1-pu)+.006*pu; strip(e,EA,1.,np.zeros((256,256)))
# ---------------------------------------------------------------- everything together
SV=[];ST_=[];SU=[];SW=[]; e0=rawness(V,WM,NV); uvof={}; [uvof.setdefault(int(i),u) for q,u3 in zip(T_,U_) for i,u in zip(q,u3)]; cand=[i for i in body if .25<e0[i]<.85 and i in uvof and V[i][1]>.35 and WM[i][[ix['head'],ix['jaw']]].sum()<.5 and not any(WM[i][ix[q]]>.2 for q in B if q.startswith(('neck','hand','f1','f2','f3','f4','f5','foot'))) and not(AT['shinL'][1]+.02<V[i][1]<AT['hips'][1]+.05 and abs(V[i][0])<.34)]; rg.shuffle(cand); got=[]
for i in cand: # not two in the same place
    if len(got)>=46: break
    if all(np.linalg.norm(V[i]-V[j])>.055 for j in got): got.append(i)
pu=[uvof[i] for i in body if e0[i]<.01 and i in uvof and WM[i][ix['chest']]>.8]
for i in got:
    n=NV[i]; t=np.cross(n,[0,1,0]) if abs(n[1])<.9 else np.array([1.,0,0]); t=t/max(np.linalg.norm(t),1e-6); L=.05+.13*rg.random()**1.5; W=.014+.022*rg.random(); o=V[i]-n*.004; kb=next((a+z for z in 'LR' for a in('uarm','farm','thigh','shin') if WM[i][ix[a+z]]>.45),None); D9=np.array([0,-1.,0]) if not kb else (lambda q:q/np.linalg.norm(q))(AT[{'uarm':'farm','farm':'hand','thigh':'shin','shin':'foot'}[kb[:-1]]+kb[-1]]-AT[kb]); u0=pu[rg.integers(len(pu))]; b=len(SV); m=6; tw_=rg.normal()*.5
    for k in range(m+1):
        q=k/m; w_=W*(1-.75*q**1.6)*(1+.25*np.sin(k*2.3+i)); c=o+n*(.004+.022*math.sin(min(1,q*1.6)*1.57))+D9*(L*q)+t*(.012*math.sin(q*3+i)); a=t*math.cos(tw_*q)+n*math.sin(tw_*q)
        for s_ in(-1,1): SV.append(c+a*w_*s_); SU.append([u0[0]+s_*w_*.35,u0[1]-L*q*.35]); SW.append(WM[i])
    for k in range(m): a=b+k*2; ST_+=[[a,a+1,a+2],[a+1,a+3,a+2]]
SV,ST_,SU,SW=np.array(SV),np.array(ST_),np.array(SU),np.array(SW); print('strips',len(got)); suv=np.stack([SU[ST_][...,0],1-(1-SU[ST_][...,1])*S/H_],-1)
P_=[['flaps',1,SV,ST_,suv,SW],['skin',1,V,T_,np.stack([U_[...,0],1-(1-U_[...,1])*S/H_],-1),WM],['rags',5,JV,JT,rect(JA)(JU),s3['w']],['teeth',11,TV,teeth['t'],rect(TA)(teeth['uv']),tw]]
w=np.zeros_like(WM); w[:,ix['head']]=1; VE=V.copy()
for s in('l','r'):
    fs=F['helper-'+s+'-eye']; ids=sorted({i for f in fs for i,_ in f}); k='eye'+s.upper(); src=ALLV[0][ids]; src[:,1]-=0; c0=src.mean(0); VE[ids]=EY[k]+(src-c0)*.94+np.array([0,0,.0150]); zm=VE[ids][:,2].mean(); rad=(VE[ids][:,0].max()-VE[ids][:,0].min())/2; t=[];u=[]
    for f in fs:
        f=[i for i,_ in f]
        if all(VE[i][2]<zm+.005 for i in f):
            for a in range(1,len(f)-1): q=[f[0],f[a],f[a+1]]; t.append(q); u.append([((EA[0]+128+(VE[i][0]-EY[k][0])/rad*122)/W_,1-(EA[1]+128-(VE[i][1]-EY[k][1])/rad*122)/H_) for i in q])
    P_.append([k,3,VE,np.array(t),np.array(u),w])
off=0;vv=[];tt=[]
for p in P_[:4]: vv+=[tuple(a) for a in p[2]]; tt+=[tuple(int(a)+off for a in q) for q in p[3]]; off+=len(p[2])
TREE=BVHTree.FromPolygons(vv,tt); DIR=[Vector(d).normalized() for d in rg.standard_normal((36,3))]; vb=[]; idx=[]
for n,part,v,t,u,w in P_:
    nr=normals(v,t); ao=np.ones(len(v))
    if part!=3:
        for i in np.unique(t):
            nn=Vector(nr[i]); o=Vector(v[i])+nn*.004; hit=tot=0.
            for d in DIR: k=d.dot(nn); d=d if k>0 else -d; k=abs(k); hh=TREE.ray_cast(o,d,.18); tot+=k; hit+=k*(1-hh[3]/.18) if hh[0] else 0
            ao[i]=1-hit/tot
        for _ in range(2): q=np.zeros(len(ao)); k9=np.zeros(len(ao)); e=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); [(np.add.at(q,e[:,a],ao[e[:,1-a]]),np.add.at(k9,e[:,a],1)) for a in(0,1)]; ao=np.where(k9>0,ao*.5+.5*q/np.maximum(k9,1),ao)
    seen={}
    for a,b in zip(t,u):
        for i,c in zip(a,b):
            k=(int(i),round(float(c[0]),5),round(float(c[1]),5))
            if k not in seen: q=w[i]; o4=np.argsort(-q)[:3]; w4=q[o4]/max(q[o4].sum(),1e-9); seen[k]=len(vb); vb.append((*v[i],*nr[i],k[1],k[2],*o4,0,*w4,ao[i],part))
            idx.append(seen[k])
vb=np.array(vb); n=len(vb); wq=np.round(vb[:,12:16]*255); wq[:,0]+=255-wq[:,:3].sum(1); pad=lambda s:s+b'\0'*((4-len(s)%4)%4); raw_=pad(vb[:,:3].astype('<f4').tobytes())+pad(np.round(vb[:,3:6]*127).astype('i1').tobytes())+pad(np.round(np.clip(vb[:,6:8],0,1)*65535).astype('<u2').tobytes())+pad(vb[:,8:12].astype('u1').tobytes())+pad(wq.clip(0,255).astype('u1').tobytes())+pad(vb[:,16].astype('u1').tobytes())+np.array(idx,'<u2').tobytes()
hdr=json.dumps(dict(n=n,i=len(idx),bones=B,at={k:np.round(v,4).tolist() for k,v in AT.items()},ex={k:np.round(v,4).tolist() for k,v in EY.items()})).encode(); hdr+=b' '*((4-len(hdr)%4)%4); open(OUT+'/mod/gaunt.bin','wb').write(np.array([len(hdr)],'<u4').tobytes()+hdr+raw_); print('gaunt',n,'points',len(idx)//3,'triangles',len(hdr)+len(raw_)>>10,'KB'); assert n<65536
Image.fromarray((srgb(np.clip(PC,0,1))*255).astype('u1')).save(OUT+'/tex/gaunt_c.jpg',quality=92,subsampling=0); Image.fromarray((np.clip(PN,0,1)*255).astype('u1')).save(OUT+'/tex/gaunt_n.jpg',quality=93,subsampling=0)
