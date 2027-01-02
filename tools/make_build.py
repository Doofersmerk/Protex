"""The 24 surfaces one builds with, each 512 x 512 and without a seam: public/tex/build_c.jpg (6 x 4, for everything without ASTC) and build_c.tx (a stack of pictures as the chip of the headset keeps them).  python3 tools/make_build.py"""
import numpy as np, struct, os; from PIL import Image; from scipy import ndimage as nd; S=512; D=os.path.dirname(os.path.abspath(__file__))+'/../public/tex/'; rg=np.random.default_rng(77)
yy,xx=np.mgrid[0:S,0:S]/S; C=lambda *c:np.ones((S,S,3))*np.array(c,float)/255; lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
def nz(f,s=0,a=1,o=4): # soft noise that goes on over the edge; f: how many lumps across, a: stretched
    r=np.random.default_rng(1000+s); t=0
    for i in range(o): q=nd.gaussian_filter(r.standard_normal((S,S)),(S/f/2**i*.35*a,S/f/2**i*.35),mode='wrap'); t=t+q/q.std()*.5**i
    return t/1.2
def mix(a,b,k): k=np.clip(k,0,1)[...,None]; return a*(1-k)+b*k
def ss(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def relief(c,h,k=1.,r=.6): h=nd.gaussian_filter(h,r,mode='wrap'); gy=np.roll(h,1,0)-np.roll(h,-1,0); gx=np.roll(h,1,1)-np.roll(h,-1,1); return c*np.clip(1+k*(gy*.8+gx*.35),.25,1.8)[...,None]     # light from above
def own(f,n=S): return np.asarray(Image.open(D+f).convert('RGB').resize((n,n),Image.LANCZOS)).astype(float)/255
def grid(nx,ny,gap,shift=0): # bricks or tiles: how far inside one is, and which one
    v=yy*ny; r=np.floor(v); u=xx*nx+(r%2)*shift; i=np.floor(u); fu,fv=u-i,v-r; d=np.minimum(np.minimum(fu,1-fu)/nx,np.minimum(fv,1-fv)/ny)*S; return ss(d,gap*.5,gap*.5+2),(i%nx)+r*nx,fu,fv
pick=lambda n,s:(lambda t:t[n.astype(int)%997])(np.random.default_rng(s).random(997)); dirt=lambda c,s,k=.25:c*(1-k*ss(nz(5,s),.1,1.6))[...,None]
L=[]; L.append(own('wall_c.jpg')); L.append(own('carpet_c.jpg')); L.append(own('ceil_c.jpg'))
L.append(relief(dirt(C(196,188,168)*(1+.03*nz(60,1))[...,None],2,.20),nz(90,3)*.5+nz(20,4)*.5,.05)); c=C(132,130,124)*(1+.07*nz(6,5)+.04*nz(120,6,1,2))[...,None]; h=nz(40,7); pits=ss(nz(70,8,1,2),2.0,2.5); L.append(relief(c*(1-.45*pits)[...,None],h-3*pits,.06))
m,i,fu,fv=grid(4,12,5,.5); c=mix(C(150,140,126)*(1+.05*nz(150,9))[...,None],mix(C(128,62,44),C(160,88,60),pick(i,10))*(1+.10*nz(40,11))[...,None],m); L.append(relief(dirt(c,12),m*2.2+.3*nz(80,13),.22))
for a,b,g,s in (((228,228,220),(206,212,204),(150,146,134),20),((44,52,58),(30,36,42),(110,108,100),30)): m,i,fu,fv=grid(6,6,4); c=mix(C(*g),mix(C(*a),C(*b),pick(i,s)),m); L.append(relief(dirt(c,s+1,.18),m*3+.15*nz(9,s+2),.16))
def wood(a,b,s,n=1): r=nz(3,s,9,5)+.5*nz(26,s+1,14,3); k=.5+.5*np.sin(r*3.2+xx*2*np.pi*n); return mix(C(*a),C(*b),.15+.7*k)*(1+.05*nz(200,s+2,20,1))[...,None]
L.append(relief(wood((92,58,32),(140,94,54),40,2),nz(120,43,22,2),.05)); w=wood((120,86,54),(168,126,82),50,2); n=5; u=xx*n; j=np.floor(u); f=u-j; e=np.minimum(f,1-f)/n*S; cut=np.abs(((yy+pick(j,51))%1)-.5)*S; c=w*(.80+.34*pick(j,52))[...,None]; seam=np.minimum(ss(e,1,3),ss(cut,1,2.6)); L.append(relief(c*(.25+.75*seam)[...,None],seam*2,.18))
w=wood((128,80,42),(176,122,70),60,2); q=4; u,v=xx*q,yy*q; a,b=np.floor(u),np.floor(v); t=((a+b)%2)>0; w2=np.transpose(wood((128,80,42),(176,122,70),64,2),(1,0,2)); k=np.where(t,(u-a)*4,(v-b)*4); st=np.floor(k)+4*(a+b*q); e=np.minimum(np.minimum(k%1,1-k%1)/4,np.minimum(np.minimum(u-a,1-(u-a)),np.minimum(v-b,1-(v-b))))/q*S; c=np.where(t[...,None],w,w2)*(.78+.40*pick(st,66))[...,None]; L.append(relief(c*(.4+.6*ss(e,.4,1.6))[...,None],ss(e,.4,1.6),.12))
v=np.abs(nz(3,70,1,6)+.35*nz(9,71)); v2=np.abs(nz(5,72,1,6)); c=C(222,216,206)*(1+.03*nz(4,73))[...,None]; c=mix(c,C(120,112,104),(1-ss(v,0,.10))*.75); c=mix(c,C(160,140,112),(1-ss(v2,0,.05))*.5); L.append(c)
c=C(140,144,148)*(1+.05*nz(220,80,.03,2)+.03*nz(3,81))[...,None]; L.append(c); c=mix(C(122,66,34),C(74,40,24),ss(nz(9,82),-.8,1)); c=mix(c,C(170,100,48),ss(nz(24,83),.6,1.8)); c=mix(c,C(106,106,100),ss(nz(4,84),.8,1.5)*.8); L.append(relief(c,nz(60,85),.09))
q=8; u,v=(xx*q)%1-.5,(yy*q)%1-.5; t=((np.floor(xx*q)+np.floor(yy*q))%2)>0; p=np.where(t,u+v,u-v)/1.414; r=np.where(t,u-v,u+v)/1.414; b=1-ss(np.hypot(p/.09,r/.40),.75,1.05); L.append(relief(C(118,120,122)*(1+.04*nz(90,86))[...,None]*(.9+.25*b)[...,None],b*3,.20))
def damask(a,b,s): # leaves on a stem, mirrored
    u=np.abs((xx*3)%1-.5)*2; v=(yy*2+np.floor(xx*3)%2*.5)%1; k=np.zeros((S,S)); 
    for cx,cy,rx,ry,t in ((0,.5,.20,.26,0),(.45,.35,.16,.10,.6),(.42,.68,.18,.09,-.6),(.0,.10,.10,.12,0),(.25,.88,.10,.07,.4),(.72,.5,.10,.14,0)): U,V=u-cx,v-cy; A=U*np.cos(t)+V*np.sin(t); B=-U*np.sin(t)+V*np.cos(t); k=np.maximum(k,1-ss(np.hypot(A/rx,B/ry),.82,1.)); k=np.minimum(k,1-.8*(1-ss(np.abs(np.hypot(A/rx,B/ry)-.55),.03,.09)))
    return mix(C(*a),C(*b),k*.9)*(1+.03*nz(160,s))[...,None]
L.append(dirt(damask((98,26,24),(140,52,40),90),91,.25)); u,v=np.abs((xx*4)%1-.5)*2,np.abs((yy*4)%1-.5)*2; d=np.abs(u+v-1); c=mix(C(96,20,18),C(178,128,60),1-ss(d,.06,.10)); c=mix(c,C(40,16,20),1-ss(u+v,.24,.30)); c=mix(c,C(178,128,60),1-ss((1-u)+(1-v),.16,.22)); L.append(c*(.88+.16*rg.random((S,S)))[...,None])
m,i,fu,fv=grid(4,4,2); t=(np.floor(xx*4)+np.floor(yy*4))%2; c=mix(C(28,28,30),C(214,208,194),t)*(.5+.5*m)[...,None]*(1+.03*nz(7,92))[...,None]; L.append(c); wv=.5+.25*np.sin(xx*2*np.pi*90)*np.sign(np.sin(yy*2*np.pi*45))+.25*np.sin(yy*2*np.pi*90); L.append(C(170,160,142)*(.78+.30*wv+.04*nz(30,93))[...,None])
c=C(62,62,64)*(1+.25*(rg.random((S,S))-.5)+.05*nz(5,94))[...,None]; sp=ss(nz(150,95,1,1),1.9,2.4); L.append(mix(c,C(128,126,120),sp*.7)); c=mix(C(92,66,42),C(56,40,26),ss(nz(14,96),-1,1)); c=mix(c,C(132,112,88),ss(nz(60,97,1,2),1.7,2.1)); L.append(relief(c,nz(50,98),.16)); g=nz(110,99,2.4,2); c=mix(C(44,72,26),C(104,136,54),ss(g,-1.3,1.5)); L.append(relief(c*(1+.10*nz(6,100))[...,None],g,.16))
r=1-np.abs(nz(7,101,1,5)); c=mix(C(122,40,36),C(196,118,98),ss(r,.1,1)); c=mix(c,C(70,14,18),ss(-r,.3,1.4)); c=mix(c,C(210,170,140),ss(nz(11,102),1.1,1.9)*.6); L.append(relief(c,r+.3*nz(40,103),.30)); L.append(C(236,236,236)*(1+.012*nz(120,104))[...,None])
L=[np.clip(a,0,1) for a in L]; assert len(L)==24; sheet=np.zeros((S*4,S*6,3))
for k,a in enumerate(L): print(k,np.round(a.mean((0,1)),2),'seam',round(float(np.abs(a[:,0]-a[:,-1]).mean()),3),round(float(np.abs(a[0]-a[-1]).mean()),3)); sheet[k//6*S:k//6*S+S,k%6*S:k%6*S+S]=a
Image.fromarray((sheet*255+.5).astype('u1')).save(D+'build_c.jpg',quality=90)
from astc_encoder import ASTCConfig,ASTCContext,ASTCImage,ASTCProfile,ASTCSwizzle,ASTCType
ctx=ASTCContext(ASTCConfig(ASTCProfile.LDR_SRGB,6,6,1,40),threads=2); cur=[lin(a) for a in L]; lv=[]
while True:
    h=cur[0].shape[0]; lv.append(b''.join(ctx.compress(ASTCImage(ASTCType.U8,h,h,1,(np.clip(np.dstack([srgb(a),np.ones((h,h))]),0,1)*255+.5).astype('u1').tobytes()),ASTCSwizzle.from_str('rgba')) for a in cur))
    if h==1: break
    cur=[(a[::2,::2]+a[1::2,::2]+a[::2,1::2]+a[1::2,1::2])/4 for a in cur]
open(D+'build_c.tx','wb').write(b'HRTA'+struct.pack('<5I',S,S,6,len(lv),24)+b''.join(struct.pack('<I',len(o))+o for o in lv)); print('KB',os.path.getsize(D+'build_c.tx')>>10)
