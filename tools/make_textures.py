"""Hollow Reality: the surfaces of Level 0. Everything here is drawn from scratch (no photographs), tiles seamlessly, and is written to ../public/tex.
   python3 tools/make_textures.py"""
import numpy as np, os
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','tex'); os.makedirs(OUT,exist_ok=True)
rng=np.random.default_rng(1974)

def noise(n,beta=2.0,lo=0,hi=1e9,seed=None,aniso=(1,1)):
    """tileable noise with a 1/f^beta spectrum, between lo and hi cycles per tile, 0..1"""
    r=np.random.default_rng(seed) if seed is not None else rng
    fy=np.fft.fftfreq(n)*n*aniso[0]; fx=np.fft.rfftfreq(n)*n*aniso[1]
    f=np.hypot(fy[:,None],fx[None,:]); a=np.where((f>=max(lo,.5))&(f<=hi),1/np.maximum(f,.5)**(beta/2),0)
    s=a*np.exp(2j*np.pi*r.random(f.shape)); x=np.fft.irfft2(s,s=(n,n)); x-=x.mean(); x/=x.std()+1e-9
    return np.clip(.5+x*.2,0,1)
def blur(a,s): return ndi.gaussian_filter(a,s,mode='wrap')
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def lin(c): c=np.asarray(c,float)/255; return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def enc(x): x=np.clip(x,0,1); return np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055)
def save(name,rgb,q=90,srgb=True):
    a=enc(rgb) if srgb else np.clip(rgb,0,1); Image.fromarray((a*255+rng.random(a.shape)-.0).clip(0,255).astype('uint8')).save(f'{OUT}/{name}',quality=q,subsampling=0)
def nrm(h,k):
    """height (in texels) -> xy normal in RG, B free"""
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*.5*k; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*.5*k; l=np.sqrt(gx*gx+gy*gy+1); return -gx/l*.5+.5, gy/l*.5+.5

# ---------------------------------------------------------------- wallpaper: 1.2 m x 1.2 m, two strips of 0.6 m
def wallpaper(n=1024):
    S=4; im=Image.new('L',(n*2,n*2),0); d=ImageDraw.Draw(im); N=n*2; m=N/1.2         # m: pixels per metre
    ln=Image.new('L',(N,N),0); dl=ImageDraw.Draw(ln)
    col=.10*m                                                                          # a band every 10 cm: plain with two hairlines, then the column of little arrows
    for i in range(12):
        x0=i*col
        if i%2==0:
            for o,w in ((.012,2),(.017,4),(.083,4),(.088,2)): dl.rectangle([x0+o*m,0,x0+o*m+w,N],fill=255)
            for k in range(24):                                                         # a sprig in the middle of the plain band
                y=(k+.5)*N/24; r=.0042*m; d.polygon([(x0+.05*m,y-r*1.7),(x0+.05*m+r,y),(x0+.05*m,y+r*1.7),(x0+.05*m-r,y)],fill=150)
        else:
            for k in range(24):
                y=k*N/24; cx=x0+.05*m
                for q,(hw,th,v) in enumerate(((.034,.0065,215),(.022,.005,165))):
                    yy=y+q*.017*m+.006*m
                    for sy in (-N,0,N):
                        d.polygon([(cx-hw*m,yy+sy),(cx,yy+hw*m*.62+sy),(cx+hw*m,yy+sy),(cx+hw*m,yy+th*m+sy),(cx,yy+hw*m*.62+th*m+sy),(cx-hw*m,yy+th*m+sy)],fill=v)
    ink=np.asarray(im.resize((n,n),Image.LANCZOS),float)/255; lines=np.asarray(ln.resize((n,n),Image.LANCZOS),float)/255
    # print: the roller did not press evenly, the ink has worn, the paper has a tooth
    press=.45+.75*noise(n,2.4,1,40,11); fibre=noise(n,.9,40,500,12); long_=noise(n,1.2,8,400,13,(.22,1.6)); worn=ss(.32,.62,noise(n,1.8,2,200,14))
    ink=blur(ink,.55)*press*(.55+.45*worn)*(.8+.4*fibre); lines=blur(lines,.5)*(.6+.6*press)*(.6+.4*worn)
    paper=lin((203,185,118)); dark=lin((158,132,66)); line=lin((171,146,80)); pale=lin((219,206,150))
    t=noise(n,2.6,1,12,15); c=paper[None,None]*(1+.10*(t-.5)[...,None])*(1+.055*(fibre-.5)[...,None])*(1+.03*(long_-.5)[...,None])
    c=c+(pale-paper)*(.35*ss(.55,.85,noise(n,2.2,2,30,16)))[...,None]
    c=c+(dark-c)*(ink*.62)[...,None]; c=c+(line-c)*(lines*.55)[...,None]
    # the seams between the strips: one edge slightly lifted, dust in the joint, the glue browned along it
    x=np.arange(n); seam=np.zeros((n,n)); lift=np.zeros((n,n)); wob=(noise(n,2.2,1,10,17)[:,0]-.5)*2.4
    for sx in (0,n//2):
        dx=((x[None,:]-sx-wob[:,None]+n/2)%n)-n/2; seam+=np.exp(-(dx/1.05)**2)*(.5+.9*noise(n,1.6,2,60,18+sx)); lift+=ss(16,0,dx)*(dx>=0)*(.3+noise(n,2.,1,14,19+sx))
        c*=1-(.10*np.exp(-(dx/14)**2)*noise(n,1.6,2,40,20+sx))[...,None]
    c*=(1-.42*np.clip(seam,0,1))[...,None]
    # foxing: small brown freckles
    f=noise(n,.2,60,300,21); c*=(1-.18*ss(.93,1.0,f))[...,None]
    h=1.3*fibre+.5*long_-.55*ink-.35*lines+2.6*lift-2.2*np.clip(seam,0,1)+3.2*noise(n,2.8,2,26,22)
    r=.80-.10*ink-.05*lift+.12*(fibre-.5); nx,ny=nrm(h,.9); save('wall_c.jpg',c,91); save('wall_n.jpg',np.dstack([nx,ny,r]),90,False)

# ---------------------------------------------------------------- what time has done to a wall: 4.8 m wide, the full height (2.8 m), u repeats
def wallgrime(n=1024):
    y=np.linspace(0,1,n)[:,None]; o=np.zeros((n,n,3))                                    # y 0: ceiling
    streak=np.zeros((n,n)); r=np.random.default_rng(5)
    base=noise(n,2.3,1,14,31); fine=noise(n,1.5,10,300,32)
    for k in range(34):                                                                  # water that came out of the ceiling and ran down
        cx=r.random()*n; w=3+r.random()**3*52; L=(.08+.62*r.random()**1.8); X=np.arange(n)[None,:]; Y=np.arange(n)[:,None]/n
        wander=(noise(n,2.4,1,9,40+k)[:,:1]-.5)*26; dx=np.abs(((X-cx-wander+n/2)%n)-n/2); taper=np.clip(1-Y/L,0,1)**.55; ww=w*(.35+.65*taper)
        e=ss(ww,ww*.82,dx)*(Y<L); rim=np.exp(-((dx-ww*.9)/(1.6+w*.05))**2)*(Y<L)*(.35+.65*(Y/L)); body=e*(.18+.25*taper); streak=np.maximum(streak,(body*.55+rim*.6)*(.55+.6*fine)*(.3+.7*r.random()))
    ring=np.zeros((n,n))
    for k in range(9):                                                                   # stains that spread in the paper and dried with a brown edge, several times over
        cx,cy=r.random()*n,(.03+.9*r.random()**.8)*n; R0=20+r.random()**2*150; X=((np.arange(n)[None,:]-cx+n/2)%n)-n/2; Y=(np.arange(n)[:,None]-cy)*(2.8/4.8); ang=noise(n,2.4,2,40,80+k); d=np.hypot(X,Y)+(ang-.5)*R0*1.5
        a=.35+.65*r.random()
        for q in range(int(2+r.random()*3)): Rq=R0*(1-.17*q); ring=np.maximum(ring,a*(np.exp(-((d-Rq)/(1.8+R0*.022))**2)*.85+ss(Rq,Rq*.4,d)*.26+ss(Rq,Rq*.9,d)*.16))
    damp=ss(.16,0,1-y)*(.35+1.1*noise(n,2.2,2,30,95))+ss(.09+.13*noise(n,2.4,1,12,96),.0,1-y)*.5              # rising from the carpet
    hands=ss(.10,0,np.abs(y-.60))*ss(.55,.8,noise(n,2.2,2,24,97))*.32                                          # where hands and shoulders have brushed past
    top=ss(.10,0,y)*(.2+.6*noise(n,2.,2,40,98))
    o[...,0]=np.clip(.10*base+.62*streak+.42*damp+hands+.45*top,0,1)                                            # R: grey-brown dirt
    o[...,1]=np.clip(ring+.35*damp*noise(n,2.,3,60,99),0,1)                                                     # G: brown water marks
    pl=noise(n,2.1,2,60,100); sc=np.zeros((n,n)); im=Image.new('L',(n,n),0); d=ImageDraw.Draw(im)
    for k in range(70):                                                                                          # scuffs, scratches, nail holes
        x0,y0=r.random()*n,(.35+.6*r.random())*n; L=4+r.random()**3*110; a=(r.random()-.5)*.9; d.line([(x0,y0),(x0+L*np.cos(a),y0+L*np.sin(a))],fill=int(70+150*r.random()),width=1)
    for k in range(16): x0,y0=r.random()*n,(.25+.35*r.random())*n; d.ellipse([x0-1.6,y0-2.4,x0+1.6,y0+2.4],fill=255)
    o[...,2]=np.clip(np.asarray(im.filter(ImageFilter.GaussianBlur(.6)),float)/255,0,1)                          # B: marks
    save('wall_g.jpg',o,88,False)

# ---------------------------------------------------------------- carpet: 1 m, loop pile, damp
def carpet(n=1024):
    G=170; r=np.random.default_rng(9); yy,xx=np.mgrid[0:n,0:n]/n*G                           # 170 tufts per metre, in rows, jittered
    best=np.full((n,n),9.); sec=np.full((n,n),9.); idx=np.zeros((n,n),int); jx=r.random((G,G))*.75; jy=r.random((G,G))*.6
    iy,ix=np.floor(yy).astype(int),np.floor(xx).astype(int)
    for oy in (-1,0,1):
        for ox in (-1,0,1):
            cy,cx=(iy+oy)%G,(ix+ox)%G; dy=yy-(iy+oy+jy[cy,cx]+.2); dx=xx-(ix+ox+jx[cy,cx]+.12+.5*((cy)%2)*0); d=np.hypot(dx*1.06,dy*.82); up=d<best; sec=np.where(up,best,np.minimum(sec,d)); idx=np.where(up,cy*G+cx,idx); best=np.where(up,d,best)
    tuft=np.clip(1-best/.78,0,1)**.62; gap=ss(.02,.34,sec-best)
    wear=noise(n,2.4,1,10,51); lay=noise(n,1.9,3,60,52); fz=noise(n,.7,120,512,53)
    v=r.random(G*G)[idx]; hue=r.random(G*G)[idx]; heather=noise(n,1.4,6,120,54)
    A,B,D=lin((168,146,86)),lin((139,117,66)),lin((188,170,112)); c=A+(B-A)*(ss(.45,1,v)*.75)[...,None]+(D-A)*(ss(.75,1,hue)*.7)[...,None]
    c*=(.30+.78*tuft*(.45+.55*gap))[...,None]; c*=(1+.34*(lay-.5)+.22*(wear-.5)+.20*(heather-.5)+.30*(fz-.5))[...,None]
    im=Image.new('L',(n,n),0); d=ImageDraw.Draw(im)
    for k in range(260): x0,y0=r.random()*n,r.random()*n; a=r.random()*6.28; L=2+r.random()**3*22; d.line([(x0,y0),(x0+L*np.cos(a),y0+L*np.sin(a))],fill=int(255*r.random()),width=1)      # lint and crumbs
    lint=np.asarray(im,float)/255; c+=(lin((206,196,160))-c)*(lint*.55)[...,None]
    h=4.6*tuft*(.6+.4*gap)+2.2*lay+.9*fz+1.2*lint; nx,ny=nrm(blur(h,.7),.62); save('carpet_c.jpg',c,88); save('carpet_n.jpg',np.dstack([nx,ny,.93-.05*tuft]),88,False)

# ---------------------------------------------------------------- ceiling: 1.2 m, four mineral-fibre tiles of 0.6 m in a painted steel grid
def ceiling(n=1024):
    r=np.random.default_rng(3); im=Image.new('L',(n*2,n*2),0); d=ImageDraw.Draw(im); N=n*2
    for k in range(5200):                                                                    # worm holes and pin holes
        x0,y0=r.random()*N,r.random()*N
        if r.random()<.34:
            p=[(x0,y0)]; a=r.random()*6.28
            for q in range(int(3+r.random()*5)): a+=(r.random()-.5)*1.5; x0+=7*np.cos(a); y0+=7*np.sin(a); p.append((x0,y0))
            d.line(p,fill=255,width=int(3+r.random()*4),joint='curve')
        else: w=1.5+r.random()*2.6; d.ellipse([x0-w,y0-w,x0+w,y0+w],fill=255)
    hole=blur(np.asarray(im.resize((n,n),Image.LANCZOS),float)/255,.45); half=n//2; X=(np.arange(n)%half); e=np.minimum(X,half-X)*1.2/n; E=np.minimum(e[None,:],e[:,None])      # metres from the middle of the nearest bar
    bar=ss(.0125,.0115,E); lip=np.exp(-((E-.0145)/.0026)**2); rough=noise(n,1.,30,512,61); old=noise(n,2.5,1,14,62)
    tileno=(np.arange(n)//half)[:,None]*2+(np.arange(n)//half)[None,:]; tv=np.array([1.,.955,1.03,.985])[tileno]
    T=lin((206,197,160)); M=lin((196,188,152)); c=T*tv[...,None]*(1+.10*(rough-.5)+.16*(old-.5))[...,None]*(1-.62*hole)[...,None]; c=c*(1-bar)[...,None]+(M*(1+.10*(noise(n,1.6,4,200,63)-.5))[...,None])*bar[...,None]; c*=(1-.5*lip)[...,None]
    h=-2.8*hole+.8*rough+2.6*bar-1.5*lip; nx,ny=nrm(h,.8); save('ceil_c.jpg',c,88); save('ceil_n.jpg',np.dstack([nx,ny,.92-.42*bar]),86,False)

# ---------------------------------------------------------------- wide, slow variation (12.8 m): R damp in the carpet, G worn paths, B old stains with an edge, A is not used (jpg)
def macro(n=512):
    a=ss(.52,.74,noise(n,2.7,1,16,71))*(.75+.5*noise(n,1.8,6,90,72)); b=noise(n,2.3,2,40,73); st=np.zeros((n,n)); r=np.random.default_rng(8)
    for k in range(20):
        cx,cy=r.random()*n,r.random()*n; R0=4+r.random()**2.5*46; X=((np.arange(n)[None,:]-cx+n/2)%n)-n/2; Y=((np.arange(n)[:,None]-cy+n/2)%n)-n/2; d=np.hypot(X,Y)+(noise(n,2.3,3,60,200+k)-.5)*R0*1.4; q=.4+.6*r.random(); st=np.maximum(st,q*(ss(R0,R0*.55,d)*.55+np.exp(-((d-R0*.93)/(1.1+R0*.05))**2)*.6))
    save('macro.jpg',np.dstack([np.clip(a,0,1),b,np.clip(st,0,1)]),90,False)

# ---------------------------------------------------------------- the lamp: a yellowed prismatic cover with two tubes behind it, dead flies in one end
def lamp(w=512,h=256):
    y,x=np.mgrid[0:h,0:w].astype(float); u,v=x/w,y/h; tube=np.exp(-((v-.29)/.105)**2)+np.exp(-((v-.71)/.105)**2); end=ss(0,.09,np.minimum(u,1-u)); g=.60+.44*tube*(.25+.75*end); pr=.965+.035*np.sin(x*np.pi/2.0)*np.sin(y*np.pi/2.0); r=np.random.default_rng(6); im=Image.new('L',(w,h),0); d=ImageDraw.Draw(im)
    for k in range(26): X0,Y0=w*(.03+.94*r.random()),h*(.08+.84*r.random()); s=.8+r.random()*1.9; d.ellipse([X0-s*1.6,Y0-s,X0+s*1.6,Y0+s],fill=int(120+120*r.random()))
    fly=np.asarray(im.filter(ImageFilter.GaussianBlur(.7)),float)/255; edge=np.minimum(np.minimum(u,1-u)*2,np.minimum(v,1-v)); g*=pr*(1-.62*fly)*(.72+.28*ss(.0,.05,edge)); fr=ss(.028,.022,edge); c=np.dstack([g*1.,g*.965,g*.80]); c=c*(1-fr[...,None])+np.array([.40,.38,.29])*fr[...,None]*.8
    save('lamp.jpg',c,92,False)
for f in (wallpaper,wallgrime,carpet,ceiling,macro,lamp): f(); print(f.__name__)
