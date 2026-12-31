"""The ground one falls onto: grass, tree crowns from above, crop rows; asphalt, its cracks and patches, soil.  Six grey pictures in two files, all of them tile.  python3 tools/make_ground.py"""
import os, numpy as np; from PIL import Image, ImageDraw, ImageFilter
H=os.path.dirname(os.path.abspath(__file__)); O=H+'/../public/tex/'; N=1024; g=np.random.default_rng(77)
def noise(lo,hi,p=1.): # tiling noise with its waves between lo and hi per picture
    f=np.fft.fftfreq(N)*N; r=np.hypot(*np.meshgrid(f,f)); a=np.where((r>=lo)&(r<=hi),1/np.maximum(r,1)**p,0); z=np.fft.ifft2(np.fft.fft2(g.standard_normal((N,N)))*a).real; return z/z.std()
nrm=lambda a,m=.5,s=.17:np.clip(m+(a-a.mean())/a.std()*s,0,1)
def strokes(n,l0,l1,ang,w=(1,2),up=True): # blades and leaves, light on dark, over the edges too
    S=2; im=Image.new('L',(N*S,N*S),70); d=ImageDraw.Draw(im)
    for i in range(n):
        x,y=g.random(2)*N*S; a=ang(x/S,y/S); l=(l0+(l1-l0)*g.random())*S; v=int(np.clip(40+150*(i/n if up else 1)*(.55+.45*g.random())+30*g.random(),0,255)); dx,dy=np.cos(a)*l,np.sin(a)*l; k=int(g.integers(w[0]*S,w[1]*S+1))
        for ox in (0,-N*S,N*S):
            for oy in (0,-N*S,N*S):
                if -60*S<x+ox<N*S+60*S and -60*S<y+oy<N*S+60*S: d.line((x+ox,y+oy,x+ox+dx,y+oy+dy),fill=v,width=k)
    return np.asarray(im.resize((N,N),Image.LANCZOS)).astype('f4')/255
def crowns(n,r0,r1): # spheres of leaves seen from above, sun from the left; what is between them is dark
    z=np.full((N,N),-9.,'f4'); c=np.full((N,N),.05,'f4'); lump=noise(24,120,1.1); fine=noise(90,400,.3); gx=np.roll(lump,-1,1)-np.roll(lump,1,1); gy=np.roll(lump,-1,0)-np.roll(lump,1,0); k=gx.std(); gx=gx/k*.12; gy=gy/k*.12
    for i in range(n):
        x,y=g.random(2)*N; r=r0+(r1-r0)*g.random()**1.5; h=g.random()*r*.8; R=int(r*1.25)+1; X=np.arange(int(x)-R,int(x)+R+1); Y=np.arange(int(y)-R,int(y)+R+1); ix=np.ix_(Y%N,X%N); dx=(X-x)[None,:]/r; dy=(Y-y)[:,None]/r; q=np.sqrt(dx*dx+dy*dy)+.09*lump[ix]; m=q<1; hh=h+np.sqrt(np.maximum(0,1-q*q))*r; t=m&(hh>z[ix]); s=.40+.34*(-dx*.62-dy*.5)+.18*np.sqrt(np.maximum(0,1-q*q))-gx[ix]*.75-gy[ix]*.6+.05*fine[ix]+(g.random()-.5)*.14; a=c[ix]; a[t]=s[t]; c[ix]=a; b=z[ix]; b[t]=hh[t]; z[ix]=b
    return np.clip(c,0,1)
def rows(k): # k rows of a crop, bare earth between
    x=np.arange(N)/N*k; off=noise(2,12,1)*.05; X=(x[None,:]+off)%1; s=strokes(26000,7,20,lambda x,y:(0 if g.random()<.5 else np.pi)+(g.random()-.5)*1.5); d=np.abs(X-.5)*2; b=np.clip((.78-d+.10*noise(20,120,.5))*4,0,1); return b*(.30+.75*s)+(1-b)*(.13+.05*noise(60,300,.3))
def cracks(n,wob,wd): # edges between random cells, thinned
    P=g.random((n,2))*N; Y,X=np.mgrid[0:N,0:N].astype('f4'); X=X+noise(3,40,1.1)*wob; Y=Y+noise(3,40,1.1)*wob; a=np.full((N,N),1e9); b=a.copy()
    for px,py in P:
        dx=np.abs(X-px)%N; dx=np.minimum(dx,N-dx); dy=np.abs(Y-py)%N; dy=np.minimum(dy,N-dy); q=np.sqrt(dx*dx+dy*dy); s=q<a; b=np.where(s,a,np.minimum(b,q)); a=np.where(s,q,a)
    return np.clip(1-(b-a)/wd,0,1)
def save(n,L): Image.fromarray((np.clip(np.dstack(L),0,1)*255).astype('u1')).save(O+n+'.jpg',quality=88,subsampling=0); print(n,os.path.getsize(O+n+'.jpg')//1024,'KB',[round(float(l.mean()),2) for l in L])
if __name__=='__main__':
    turf=strokes(52000,8,26,lambda x,y:g.random()*6.283)*.85+.10*noise(3,14,.6)*.5; save('ground_a',[nrm(turf,.5,.19),crowns(620,22,58),np.clip(rows(8),0,1)])
    st=noise(120,420,0); asp=nrm(st+.5*noise(30,120,.3),.5,.15); spk=g.random((N//2,N//2)); spk=np.asarray(Image.fromarray(((spk>.985)*255).astype('u1')).resize((N,N),Image.BICUBIC)).astype('f4')/255; asp=np.clip(asp+spk*.35,0,1)
    big=cracks(26,16,3.2)*(noise(2,7,.5)>-.35); al=cracks(520,5,2.2)*(noise(2,6,.5)>1.05); snake=cracks(7,34,9)*(noise(1,4,.5)>.1); e=.5+.05*noise(2,9,1); 
    for i in range(5): # where somebody dug and filled it again
        x,y=(g.random(2)*N).astype(int); w,h=g.integers(60,230),g.integers(50,150); Y=np.arange(y,y+h)%N; X=np.arange(x,x+w)%N; ix=np.ix_(Y,X); v=e[ix]*(.72+.2*g.random()); v[:3]*=.55; v[-3:]*=.55; v[:,:3]*=.55; v[:,-3:]*=.55; e[ix]=v
    e=e*(1-.85*big)*(1-.7*al)*(1-.62*np.clip(snake*1.6,0,1)); save('ground_b',[asp,np.clip(e,0,1),nrm(np.abs(noise(20,130,.6))*-1+.5*noise(100,400,.2),.5,.17)])
