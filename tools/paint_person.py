"""Paints the players: every texel knows where on the body it is (bake.npz of make_person.py), so cloth, seams, skin and eyes are painted in space and nothing breaks at a cut.
   Writes tex/person_c.jpg (colour with contact shade; jacket, trousers and cap in grey, coloured per person in the game) and tex/person_n.jpg (normals in body space)."""
import numpy as np, os; from PIL import Image
W='/home/claude/work/person'; OUT=os.path.dirname(os.path.abspath(__file__))+'/../public/tex/'; Z=np.load(W+'/bake.npz'); P=Z['pos']; N=Z['nor'].copy(); AO=np.clip(Z['ao'],0,1); part=Z['part']; SZ=P.shape[0]; J={k[2:]:Z[k] for k in Z.files if k.startswith('J_')}; EL,ER=Z['eyeL'],Z['eyeR']
N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-6); rg=np.random.default_rng(5); T=rg.random((64,64,64)).astype('f4')
def vn(p):
    i=np.floor(p).astype(int); f=(p-i).astype('f4'); f=f*f*(3-2*f); o=0
    for a in (0,1):
        for b in (0,1):
            for c in (0,1): o=o+T[(i[...,0]+a)&63,(i[...,1]+b)&63,(i[...,2]+c)&63]*(f[...,0] if a else 1-f[...,0])*(f[...,1] if b else 1-f[...,1])*(f[...,2] if c else 1-f[...,2])
    return o
def fbm(p,s,o=4,st=(1,1,1)): p=p*np.array(st)*s; return sum(vn(p*2**k+k*7.3)*.5**k for k in range(o))/sum(.5**k for k in range(o))
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def seg(p,a,b): d=b-a; t=np.clip(((p-a)@d)/(d@d),0,1); q=p-(a+t[...,None]*d); return t,np.linalg.norm(q,axis=-1),q
def line(d,w): return np.exp(-(d/w)**2)
YH=J['hips'][1]+.055; NK=J['neck'][1]; f_=lambda p:p[...,2]<J['chest'][2]
def h_cloth(p,k):                                                               # height of the cloth in metres: folds, seams, weave
    x,y,z=p[...,0],p[...,1],p[...,2]; h=(fbm(p,9,3)-.5)*.006
    if k==4:
        ax=np.abs(x); fr=f_(p); s=np.where((x<0)[...,None],J['uarmL'],J['uarmR']); e=np.where((x<0)[...,None],J['farmL'],J['farmR']); w=np.where((x<0)[...,None],J['handL'],J['handR']); d1=e-s; t=((p-s)*d1).sum(-1)/(d1*d1).sum(-1); d2=w-e; t2=((p-e)*d2).sum(-1)/(d2*d2).sum(-1); arm=ax>.185; el=np.exp(-((t-1)/.35)**2)*(t2<.6)
        bk=sm(fbm(p+9,10,2),.40,.60); h=h+arm*el*(np.sin(t*30+(fbm(p,9,3)-.5)*30)*bk*.0044) + arm*np.exp(-((t2-.85)/.25)**2)*np.sin(t2*40+(fbm(p,11,2)-.5)*26)*bk*.0028 + (~arm)*np.exp(-((y-1.03)/.10)**2)*np.sin(y*84+(fbm(p,5,3)-.5)*34)*bk*.0026+(~arm)*np.exp(-((ax-.17)/.05)**2)*np.exp(-((y-1.27)/.06)**2)*np.sin((ax+y)*110+fbm(p,9,2)*5)*.003
        pl=sm(x,-.024,-.021)*(1-sm(x,.021,.024))*fr*(y<NK+.02); h=h+pl*.0022-line(np.abs(x)-.0185,.0009)*fr*(y<NK)*.0008; h=h-line(ax-.155,.0016)*(~fr|(ax>.12))*(y<1.25)*.0016*(~arm)
        for by in np.arange(YH-.10,NK-.02,.095): d=np.hypot(x,(y-by)); h=h+fr*((d<.0078)*.0032-line(d-.0078,.0009)*.0012)
        for sx in(-1,1):
            X=x*sx; inb=fr*(X>.045)*(X<.135)*(y>1.165)*(y<1.285); h=h+inb*.0016+fr*(X>.041)*(X<.139)*(y>1.248)*(y<1.291)*.0020; h=h-fr*line(np.maximum(np.abs(X-.09)-.043,np.abs(y-1.225)-.058),.0008)*.0010; d=np.hypot(X-.09,y-1.258); h=h+fr*(d<.0065)*.0026
        h=h-line(y-(YH-.136),.0009)*.0012-line(y-(1.315+.18*np.maximum(0,ax-.08)),.0013)*(~fr)*(~arm)*.0015
    if k==5:
        kn=J['shinL'][1]; fo=lambda f,w,sd:(lambda q:np.sign(q)*np.abs(q)**.7)(np.sin(y*f+(fbm(p+sd,6,3,(1,.6,1))-.5)*w))*sm(fbm(p*np.array([1,1.4,1])+sd*2,8,2),.40,.62); h=h+np.exp(-((y-kn)/.09)**2)*fo(78,34,1.)*.0036+np.exp(-((y-.12)/.09)**2)*fo(100,38,3.)*.0050+np.exp(-((y-.80)/.07)**2)*fo(88,30,5.)*.003; h=h-line(np.abs(z-J['thighL'][2]+.0),.0015)*(np.abs(x)>.10)*.0016-line(y-.092,.0009)*.0012
    if k==7: a=np.arctan2(p[...,0],p[...,2]-J['head'][2]+.04); h=np.cos(a*46)*.0016*(1-sm(y,1.70,1.745))+np.cos(np.hypot(x,p[...,2]-J['head'][2]+.03)*0+a*46)*.0008+(np.abs(np.sin(y*520+np.sin(a*46)*1.2))*.0006)+(fbm(p,14,2)-.5)*.004
    if k==6: h=(fbm(p,30,4)-.5)*.0022-line(y-.024,.0016)*.0030-(z>-.02)*line(y-.075,.0012)*.001; r=np.abs(x)-.185; h=h+(z<-.07)*(y>.045)*np.maximum(0,np.cos(z*170))**6*(np.abs(r)<.030)*.0022
    if k<3: h=(fbm(p,130,3)-.5)*.0005+(fbm(p,420,2)-.5)*.0003
    return h
C=np.zeros((SZ,SZ,3),'f4'); lin=lambda *c:np.array([(v/255)**2.2 for v in c]); o=np.zeros_like(N); E=.0006
for k in range(1,8):
    m=part==k; p=P[m]; n=N[m]; ao=AO[m]; x,y,z=p[:,0],p[:,1],p[:,2]
    if k!=3:
        h0=h_cloth(p,k); g=np.stack([(h_cloth(p+np.eye(3)[i]*E,k)-h0)/E for i in range(3)],-1); g-=n*(g*n).sum(-1,keepdims=True); g=np.clip(g,-1.1,1.1); n=n-g; n/=np.linalg.norm(n,axis=-1,keepdims=True)
    if k in(1,2):
        c=np.tile(lin(196,146,116),(len(p),1)); c*=(.90+.2*fbm(p,60,3))[:,None]; c*=1+(np.array([.16,-.10,-.12])*(fbm(p,24,3)-.45)[:,None]*1.6)
        if k==1:
            ey=(EL[1]+ER[1])/2; fz=EL[2]; fr=z<fz+.045; cheek=np.exp(-((np.abs(x)-.040)/.018)**2-((y-ey+.036)/.018)**2)*fr; nose=np.exp(-(x/.012)**2-((y-ey+.036)/.014)**2)*(z<fz-.012); c*=1+(cheek+nose*.8)[:,None]*np.array([.04,-.07,-.07]); my=ey-.0655; lips=sm(1-((x/.0245)**2+((y-my)/(.0088-.16*np.abs(x)))**2),0,.35)*(z<fz+.012); c=c*(1-lips[:,None]*.75)+lips[:,None]*.75*lin(158,92,82); c*=1-(line(y-my+.0002,.0011)*(np.abs(x)<.024)*(z<fz+.01)*.75)[:,None]
            by=ey+.0205-.35*np.maximum(0,np.abs(x)-.034)**1.15*3.2; br=np.exp(-((y-by)/(.0042*(1.15-np.clip(np.abs(x)/.055,0,1)*.6)))**2)*sm(np.abs(x),.011,.016)*(1-sm(np.abs(x),.046,.054))*(z<fz+.02); hs=.55+.45*np.sin((x*np.sign(x)*1.0+(y-by)*1.5)*2600+fbm(p,300,2)*9); c=c*(1-(br*hs*.92)[:,None])+(br*hs*.92)[:,None]*lin(52,36,26)
            sock=np.exp(-((np.abs(x)-.029)/.019)**2-((y-ey+.004)/.013)**2)*fr; c*=1-(sock*.20)[:,None]*np.array([.7,1,.9]); lash=np.exp(-((np.abs(x)-.029)/.0145)**4)*line(y-ey-.0050+((np.abs(x)-.029)/.0145)**2*.0045,.0016)*fr; c*=1-(lash*.62)[:,None]
            hair=sm(z,fz+.055,fz+.082)*sm(y,ey-.068+.10*sm(z,.07,.02)*0,ey-.040)*(1-0*z); ear=(np.abs(x)>.0665)*(z<J['head'][2]+.055); side=(np.abs(x)>.055)*(z>fz+.040)*(z<fz+.075)*(y>ey-.030); hr=np.clip(np.maximum(hair*(1-ear),side*(1-ear)*.9),0,1)*(.70+.5*fbm(p*np.array([1,.18,1]),700,2)); hr=np.clip(hr,0,.97)[:,None]; c=c*(1-hr)+hr*lin(46,33,25)*(.6+.8*fbm(p,500,2))[:,None]
            st=sm(ey-.045-y,0,.02)*sm(z,-.4,fz+.06)*(1-sm(z,fz+.055,fz+.075)); c*=1-(st*.10*(vn(p*1500)>.55))[:,None]
        else: kn=fbm(p,36,3); c*=1+((kn-.5)*.25)[:,None]*np.array([1,.8,.8])
        c*=(.45+.55*ao**.8)[:,None]
    elif k==3:
        e=np.where((x<0)[:,None],EL,ER); d=p-e; r=np.hypot(d[:,0],d[:,1]); fr=d[:,2]<0; a=np.arctan2(d[:,1],d[:,0]); c=np.tile(lin(214,204,192),(len(p),1)); c*=1-(sm(r,.006,.013)*.35)[:,None]*np.array([.4,1,1]); ir=(1-sm(r,.0056,.0061))*fr; ic=lin(92,66,42)*(.7+.7*np.abs(np.sin(a*13+np.sin(a*29))))[:,None]*(1-sm(r,.0046,.0059)*.7)[:,None]; c=c*(1-ir[:,None])+ic*ir[:,None]; c*=(1-(1-sm(r,.0022,.0026))*fr*.97)[:,None]; c*=1-(sm(d[:,1],.0015,.0060)*.6)[:,None]
    elif k in(4,5,7):
        tw=np.sin((x+z)*2400+y*1700); g=(.50 if k!=7 else .52)*(.88+.045*tw*(k!=7)+.20*(vn(p*900)-.5)); g*=.80+.45*fbm(p,5,4); edge=np.clip((h_cloth(p,k)-(fbm(p,9,3)-.5)*.006)*90,-.4,.35); g*=1+edge; g*=.35+.65*ao**.9; c=np.repeat(g[:,None],3,1); dt=sm(fbm(p,7,4),.52,.70)*(.35+.4*sm(.5-y,0,.45)*(k==5)); c=c*(1-dt[:,None]*.5)+dt[:,None]*.5*np.array([.42,.36,.26])*.8
        if k==4: bt=np.zeros(len(p)); fr=f_(p); [bt.__setitem__(slice(None),np.maximum(bt,fr*(np.hypot(x,y-b)<.0076))) for b in np.arange(YH-.10,NK-.02,.095)]; bt=np.maximum(bt,fr*(np.hypot(np.abs(x)-.09,y-1.258)<.0062)); c=c*(1-bt[:,None])+bt[:,None]*np.array([.30,.28,.24])
    else: c=np.tile(lin(74,52,36),(len(p),1))*(.7+.6*fbm(p,22,4))[:,None]; so=y<.024; c[so]=lin(38,34,30); lc=(z<-.07)*(y>.045)*(np.abs(np.abs(x)-.185)<.030)*np.maximum(0,np.cos(z*170))**6; c=c*(1-lc[:,None])+lc[:,None]*lin(120,104,76); c*=(.4+.6*ao)[:,None]
    C[m]=c; o[m]=n
from scipy import ndimage as nd; i=nd.distance_transform_edt(~Z['ok'],return_distances=False,return_indices=True); C=C[i[0],i[1]]; o=o[i[0],i[1]]
save=lambda a,f,q:Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1')[::-1]).save(OUT+f,quality=q,subsampling=0)
save(np.clip(C,0,1)**(1/2.2),'person_c.jpg',88); save(o*.5+.5,'person_n.jpg',90); print([os.path.getsize(OUT+f)>>10 for f in('person_c.jpg','person_n.jpg')],'KB')
