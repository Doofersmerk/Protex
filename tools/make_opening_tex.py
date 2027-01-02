"""The pictures for the opening scene: an ordinary building at four in the afternoon. Tiling surfaces op_<name>_c / _n (colour; normal in rg, roughness in b), and one sheet with everything that is printed.  python3 tools/make_opening_tex.py"""
import numpy as np, os, math; from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT=os.path.dirname(os.path.abspath(__file__))+'/../public/tex/'; F='/home/dev/work/f/'; g=np.random.default_rng(1600)
def noise(n,f,o=4,s=0): # tiles; f: waves over the picture
    r=np.random.default_rng(s+int(f*7)); a=np.zeros((n,n)); k=1.
    for i in range(o):
        q=min(n,int(f*2**i)); v=r.random((q,q)); im=Image.fromarray((np.tile(v,(3,3))*255).astype('f4')).resize((3*n,3*n),Image.BICUBIC); a+=np.asarray(im)[n:2*n,n:2*n]/255*k; k*=.5
    a-=a.min(); return a/a.max()
def normal(h,s): dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; l=np.sqrt(dx*dx+dy*dy+1); return -dx/l,dy/l
def put(n,c,h,s,rough): x,y=normal(h,s); Image.fromarray((np.clip(c,0,1)*255+.5).astype('u1')).save(OUT+f'op_{n}_c.jpg',quality=90); N=np.dstack([x*.5+.5,y*.5+.5,np.clip(rough,0,1)*np.ones_like(h)]); Image.fromarray((np.clip(N,0,1)*255+.5).astype('u1')).resize((512,512),Image.LANCZOS).save(OUT+f'op_{n}_n.jpg',quality=92,subsampling=0)
mix=lambda a,b,k:np.asarray(a)[None,None]*(1-k[...,None])+np.asarray(b)[None,None]*k[...,None]
def speck(n,num,r0,r1,seed): # chips of stone
    im=Image.new('L',(n*2,n*2),0); d=ImageDraw.Draw(im); q=np.random.default_rng(seed)
    for _ in range(num):
        x,y=q.random(2)*n*2; r=q.uniform(r0,r1)*2; a=q.random()*6.28; P=[(r*math.cos(a+t)*q.uniform(.6,1),r*.7*math.sin(a+t)*q.uniform(.6,1)) for t in np.linspace(0,6.28,7)[:-1]]
        for ox in (-2*n,0,2*n):
            for oy in (-2*n,0,2*n):
                if -40<x+ox<2*n+40 and -40<y+oy<2*n+40: d.polygon([(x+ox+u,y+oy+v) for u,v in P],fill=255)
    return np.asarray(im.resize((n,n),Image.LANCZOS)).astype('f4')/255
n=1024
# floor of the hallway: 4 by 4 tiles of 30 cm (1.2 m), speckled, waxed, scuffed by shoes
c=mix((.60,.575,.52),(.66,.635,.58),noise(n,6)); t=n//4
for i in range(4):
    for j in range(4): c[i*t:(i+1)*t,j*t:(j+1)*t]*=1+g.uniform(-.035,.035)
for k,(col,m,r) in enumerate([((.80,.78,.73),2600,3),((.36,.35,.33),1700,2.6),((.55,.43,.33),900,2.8),((.44,.52,.55),700,2.6)]): a=speck(n,m,1.2,r,k)*.75; c=c*(1-a[...,None])+np.array(col)*a[...,None]
u=np.abs((np.arange(n)+t/2)%t-t/2); e=np.minimum(u[None],u[:,None]); seam=np.clip(1.6-e,0,1); c*=(1-.55*seam)[...,None]; sc=Image.new('L',(n,n),0); d=ImageDraw.Draw(sc)
for _ in range(46): x,y=g.random(2)*n; a=g.normal(1.57,.35); l=g.uniform(20,120); d.line([(x,y),(x+math.cos(a)*l,y+math.sin(a)*l)],fill=int(g.uniform(40,120)),width=int(g.integers(1,3)))
sc=np.asarray(sc.filter(ImageFilter.GaussianBlur(1))).astype('f4')/255; c*=(1-.30*sc)[...,None]; w=noise(n,5,5,9); put('lino',c,-seam*1.5-.15*sc+.05*noise(n,60,2),1.2,.16+.16*w+.35*sc+.4*seam)
# paint from a roller
h=noise(n,90,3,3); c=mix((.955,.955,.955),(1,1,1),noise(n,4,4,5)); put('paint',c*.97,h,1.15,.50+.1*noise(n,8))
# boards of the ceiling: fissures and pin holes, 60 cm
c=np.ones((n,n,3))*.90; pit=Image.new('L',(n,n),0); d=ImageDraw.Draw(pit)
for _ in range(5200): x,y=g.random(2)*n; r=g.uniform(.6,2.0); d.ellipse([x-r,y-r,x+r,y+r],fill=int(g.uniform(90,220)))
for _ in range(620): x,y=g.random(2)*n; a=g.random()*6.28; P=[(x,y)]; [P.append((P[-1][0]+math.cos(a)*g.uniform(3,9),P[-1][1]+math.sin(a)*g.uniform(3,9))) or None for _ in range(int(g.integers(2,7)))]; d.line(P,fill=230,width=int(g.integers(1,4)))
p=np.asarray(pit.filter(ImageFilter.GaussianBlur(.7))).astype('f4')/255; c*=(1-.55*p)[...,None]; c*=(.96+.04*noise(n,3))[...,None]; put('ctile',c,-p+.12*noise(n,120,2),2.0,.93)
# oak, veneered: grain runs up
v=np.linspace(0,1,n,endpoint=False); xx,yy=np.meshgrid(v,v); wob=(noise(n,2,3,11)-.5)*.10; x=xx+wob*.35; ring=(.5+.5*np.sin(2*np.pi*(x*13+.30*np.sin(2*np.pi*(yy+.2*wob))*np.exp(-((xx-.5)/.2)**2)+.5*np.sin(2*np.pi*xx*3))))**1.6; fine=np.asarray(Image.fromarray((g.random((8,n))*255).astype('u1')).resize((n,n),Image.BICUBIC)).astype('f4')/255; fine2=np.asarray(Image.fromarray((g.random((40,n))*255).astype('u1')).resize((n,n),Image.BICUBIC)).astype('f4')/255
c=mix((.52,.345,.19),(.66,.465,.275),.25+ring*.34+fine*.41); pores=np.clip((fine2-.78)*5,0,1); c*=(1-.28*pores)[...,None]; c*=(.93+.12*noise(n,2,3,4))[...,None]; put('oak',c,-pores*.6+.2*fine,.8,.34+.15*pores)
# steel, brushed
b=np.asarray(Image.fromarray((g.random((n,6))*255).astype('u1')).resize((n,n),Image.BICUBIC)).astype('f4')/255; c=mix((.62,.62,.61),(.74,.74,.73),b*.7+.3*noise(n,3)); put('steel',c,b*.5,.9,.24+.12*b+.14*noise(n,6))
# tiles of the wall: 10 x 20 cm, running; the picture is 80 cm
def tiles(nx,ny,run,gr,c0,gc,bump): 
    h=np.zeros((n,n)); col=np.zeros((n,n,3)); tw,th=n/nx,n/ny; yy=np.arange(n); iy=(yy//th).astype(int)
    for j in range(ny):
        ys=slice(int(round(j*th)),int(round((j+1)*th))); off=(j%2)*run*tw; X=(np.arange(n)+off)%n; ix=(X//tw).astype(int); fx=np.minimum(X%tw,tw-X%tw); fy=np.minimum(yy[ys]%th,th-yy[ys]%th); e=np.minimum(fx[None],fy[:,None]); q=np.random.default_rng(j*31+7); sh=1+q.uniform(-.022,.022,nx); tl=q.uniform(-1,1,(nx,2)); m=np.clip((e-gr)/1.6,0,1); h[ys]=np.clip((e-gr)/7.,0,1)**.5*1.+.03*bump*(tl[ix,0][None]*(X%tw)/tw+tl[ix,1][None]*((yy[ys]%th)/th)[:,None]); col[ys]=np.asarray(c0)*sh[ix][None,:,None]*m[...,None]+np.asarray(gc)*(1-m[...,None])
    return col,h
c,h=tiles(4,8,.5,2.6,(.86,.875,.86),(.50,.49,.45),1.); gm=np.clip(1-h*4,0,1); c*=(.97+.05*noise(n,5))[...,None]; c*=(1-.12*gm*noise(n,9,3,2))[...,None]; put('wtile',c,h*6,.42,.07+.05*noise(n,7)+.8*gm)
# floor of the bathroom: six-sided stones of 5 cm, picture 60 cm
hx=12; a=n/hx; r=np.zeros((n,n)); idx=np.zeros((n,n),int); Y,X=np.mgrid[0:n,0:n].astype('f4'); ny=14; sy=n/ny; best=np.full((n,n),1e9); sec=np.full((n,n),1e9)
for j in range(-1,ny+1):
    for i in range(-1,hx+1):
        cx=(i+(j%2)*.5+.5)*a; cy=(j+.5)*sy; x0,x1=int(max(0,cx-a)),int(min(n,cx+a)); y0,y1=int(max(0,cy-a)),int(min(n,cy+a))
        if x1<=x0 or y1<=y0: continue
        d=np.hypot(X[y0:y1,x0:x1]-cx,Y[y0:y1,x0:x1]-cy); B=best[y0:y1,x0:x1]; S=sec[y0:y1,x0:x1]; m=d<B; S[m]=B[m]; B[m]=d[m]; idx[y0:y1,x0:x1][m]=(i%hx)*100+(j%ny); k=(~m)&(d<S); S[k]=d[k]
e=(sec-best)/2; m=np.clip((e-3.2)/1.8,0,1); q=np.random.default_rng(5); tone=q.choice([0,1,2],1500,p=[.80,.12,.08]); sh=q.uniform(-.04,.04,1500); base=np.array([(.66,.67,.65),(.50,.53,.54),(.80,.80,.77)])[tone[idx]]*(1+sh[idx])[...,None]; c=base*m[...,None]+np.array((.34,.33,.30))*(1-m[...,None]); c*=(.94+.08*noise(n,7,4,8))[...,None]; put('mos',c,np.clip((e-3)/7,0,1)**.5*6,.42,.20+.15*noise(n,8)+.55*(1-m))
# cloth of the trousers, and of the office floor
x=np.arange(n); tw=((x[None]+x[:,None])%8<3.4).astype('f4'); th=np.asarray(Image.fromarray((g.random((n,n//3))*255).astype('u1')).resize((n,n),Image.BILINEAR)).astype('f4')/255; c=mix((.085,.125,.215),(.24,.31,.43),np.clip(tw*.55+th*.45-.12+.35*(noise(n,3,3,6)-.5),0,1)); put('denim',c,tw*.5+.5*th,1.2,.92)
k=noise(n,170,2,12); c=mix((.17,.19,.22),(.34,.36,.39),k); put('rug',c,k,2.2,.97)
# ---------------------------------------------------------------- everything printed, on one sheet of 2048. Where it lies: [x, y, w, h] in pixels from above
S=2048; im=Image.new('RGB',(S,S),(128,128,128)); D=ImageDraw.Draw(im); R={}; f=lambda n_,z:ImageFont.truetype(F+n_+'.ttf',z)
def sheet(k,x,y,w,h,fn,ss=2): a=Image.new('RGB',(w*ss,h*ss),(255,255,255)); fn(a,ImageDraw.Draw(a),w*ss,h*ss); im.paste(a.resize((w,h),Image.LANCZOS),(x,y)); R[k]=[x,y,w,h]
T=lambda d,x,y,s,fn,z,c,a='mm':d.text((x,y),s,font=f(fn,z),fill=c,anchor=a)
def person(d,x,y,s,c,skirt=0): d.ellipse([x-.11*s,y-.50*s,x+.11*s,y-.28*s],fill=c); (d.polygon([(x-.13*s,y-.24*s),(x+.13*s,y-.24*s),(x+.27*s,y+.18*s),(x-.27*s,y+.18*s)],fill=c) if skirt else d.rounded_rectangle([x-.16*s,y-.25*s,x+.16*s,y+.12*s],.06*s,fill=c)); [d.rounded_rectangle([x+q*.085*s-.055*s,y+.08*s,x+q*.085*s+.055*s,y+.50*s],.04*s,fill=c) for q in (-1,1)]; [d.line([(x+q*.17*s,y-.20*s),(x+q*.25*s,y+.10*s)],fill=c,width=int(.075*s)) for q in (-1,1)]
def plaque(a,d,w,h): d.rectangle([0,0,w,h],fill=(28,58,92)); d.rounded_rectangle([w*.03,h*.02,w*.97,h*.98],w*.04,outline=(236,238,236),width=int(w*.014)); person(d,w*.29,h*.36,h*.46,(240,242,240)); person(d,w*.71,h*.36,h*.46,(240,242,240),1); d.line([(w*.5,h*.12),(w*.5,h*.60)],fill=(240,242,240),width=int(w*.012)); T(d,w/2,h*.76,'RESTROOM','barlow-condensed-700',int(h*.125),(240,242,240)); [d.ellipse([w*(.30+.028*i)-w*.006,h*.885+((i*7)%3)*h*.018-w*.006,w*(.30+.028*i)+w*.006,h*.885+((i*7)%3)*h*.018+w*.006],fill=(214,220,224)) for i in range(15)]
sheet('plaque',0,0,384,512,plaque)
def clock(a,d,w,h):
    d.rectangle([0,0,w,h],fill=(238,236,228)); c_=w/2
    for i in range(60): q=i/60*6.2832; r0=.44*w; r1=(.395 if i%5==0 else .425)*w; d.line([(c_+math.sin(q)*r0,c_-math.cos(q)*r0),(c_+math.sin(q)*r1,c_-math.cos(q)*r1)],fill=(24,24,26),width=int(w*(.014 if i%5==0 else .005)))
    for i in range(1,13): q=i/12*6.2832; T(d,c_+math.sin(q)*.33*w,c_-math.cos(q)*.33*w,str(i),'archivo-narrow-700',int(w*.10),(24,24,26))
    for q,l,t_ in ((4/12*6.2832-.008,.20,.022),(-.016,.31,.015)): d.line([(c_-math.sin(q)*.05*w,c_+math.cos(q)*.05*w),(c_+math.sin(q)*l*w,c_-math.cos(q)*l*w)],fill=(20,20,22),width=int(w*t_))
    d.ellipse([c_-.02*w,c_-.02*w,c_+.02*w,c_+.02*w],fill=(170,30,24))
sheet('clock',384,0,256,256,clock)
def exit_(a,d,w,h): d.rectangle([0,0,w,h],fill=(238,240,236)); T(d,w*.47,h*.50,'EXIT','oswald-700',int(h*.74),(196,22,18)); d.polygon([(w*.90,h*.34),(w*.96,h*.5),(w*.90,h*.66)],fill=(196,22,18))
sheet('exit',640,0,384,160,exit_)
def door(a,d,w,h): d.rectangle([0,0,w,h],fill=(226,228,226)); d.rectangle([0,0,w,h*.24],fill=(28,58,92)); T(d,w/2,h*.13,'RESTROOM','barlow-condensed-700',int(h*.17),(240,242,240)); T(d,w/2,h*.42,'PUSH','oswald-700',int(h*.24),(30,32,34)); T(d,w/2,h*.66,'Please mind the step','archivo-narrow-600',int(h*.105),(150,30,24)); T(d,w/2,h*.83,'Cleaned daily. Thank you.','archivo-narrow-400',int(h*.075),(70,72,74))
sheet('door',640,160,320,240,door)
def plate(no,nm): 
    def q(a,d,w,h): d.rectangle([0,0,w,h],fill=(52,54,56)); d.rectangle([w*.02,h*.05,w*.98,h*.95],outline=(150,152,152),width=int(h*.025)); T(d,w*.07,h*.32,no,'archivo-narrow-700',int(h*.42),(240,240,236),'lm'); T(d,w*.07,h*.72,nm,'archivo-narrow-400',int(h*.20),(214,214,208),'lm')
    return q
sheet('p114',384,256,256,112,plate('114','Accounts')); sheet('p112',384,368,256,112,plate('112','Records'))
def caution(a,d,w,h): d.rectangle([0,0,w,h],fill=(244,202,26)); T(d,w/2,h*.10,'CAUTION','oswald-700',int(h*.13),(24,22,18)); d.polygon([(w/2,h*.20),(w*.88,h*.66),(w*.12,h*.66)],fill=(24,22,18)); d.polygon([(w/2,h*.255),(w*.80,h*.635),(w*.20,h*.635)],fill=(244,202,26)); k=(24,22,18); d.ellipse([w*.55,h*.33,w*.64,h*.39],fill=k); d.line([(w*.56,h*.40),(w*.47,h*.49),(w*.34,h*.52)],fill=k,width=int(w*.07)); d.line([(w*.47,h*.49),(w*.60,h*.53),(w*.68,h*.60)],fill=k,width=int(w*.05)); d.line([(w*.47,h*.50),(w*.38,h*.58),(w*.30,h*.56)],fill=k,width=int(w*.05)); d.line([(w*.55,h*.41),(w*.66,h*.45)],fill=k,width=int(w*.04)); T(d,w/2,h*.76,'WET','oswald-700',int(h*.12),k); T(d,w/2,h*.89,'FLOOR','oswald-700',int(h*.12),k)
sheet('caution',0,512,320,512,caution)
def hills(a,d,w,h): # a picture in a frame: a yellow evening over water
    A=np.zeros((h,w,3)); y=np.linspace(0,1,h)[:,None]; x=np.linspace(0,1,w)[None]; s=np.array([(.93,.66,.34),(.98,.84,.55),(.86,.72,.58)]); A[:]=s[0]*(1-y[...,None])+s[1]*y[...,None]; sun=np.hypot((x-.66)*w/h,y-.40)<.085; A[sun]=(.99,.95,.80)
    for i,(b0,amp,cl) in enumerate([(.52,.05,(.58,.50,.52)),(.60,.06,(.42,.38,.46)),(.70,.05,(.26,.27,.38))]): r=b0+amp*np.sin(x*(5+2.1*i)+i*2)+.35*amp*np.sin(x*(17+3*i)); A[np.broadcast_to(y>r,(h,w))]=cl
    a.paste(Image.fromarray((A*255).astype('u1'))); d.rectangle([0,0,w,h],outline=(246,243,234),width=int(w*.07)); T(d,w/2,h*.965,'L A T E   A F T E R N O O N','archivo-narrow-400',int(h*.022),(90,84,76))
sheet('art1',320,512,448,640,hills)
def shapes(a,d,w,h): d.rectangle([0,0,w,h],fill=(238,232,216)); q=np.random.default_rng(3); C_=[(196,84,52),(36,70,92),(222,168,66),(112,138,112),(58,52,58)]; d.pieslice([w*.10,h*.12,w*.72,h*.12+w*.62],90,270,fill=C_[0]); d.rectangle([w*.41,h*.12,w*.62,h*.12+w*.62],fill=C_[1]); d.ellipse([w*.52,h*.38,w*.90,h*.38+w*.38],fill=C_[2]); d.polygon([(w*.14,h*.88),(w*.14,h*.56),(w*.50,h*.88)],fill=C_[3]); d.rectangle([w*.54,h*.72,w*.86,h*.745],fill=C_[4]); d.rectangle([w*.54,h*.78,w*.80,h*.805],fill=C_[4]); d.rectangle([w*.54,h*.84,w*.72,h*.865],fill=C_[4]); d.rectangle([0,0,w,h],outline=(250,248,240),width=int(w*.05))
sheet('art2',768,512,448,640,shapes)
def paper(title,lines,col=(250,249,244),acc=(40,44,52),big=0):
    def q(a,d,w,h):
        d.rectangle([0,0,w,h],fill=col); T(d,w*.5,h*.10,title,'oswald-600',int(h*(.095 if big else .062)),acc); d.line([(w*.08,h*.155),(w*.92,h*.155)],fill=acc,width=max(2,int(w*.006)))
        for i,l in enumerate(lines): T(d,w*.09,h*(.22+.062*i),l,'archivo-narrow-400',int(h*.040),(52,54,58),'lm')
    return q
sheet('n1',1216,512,300,400,paper('FIRE DRILL',['Thursday, 2:30 PM','','Leave by the nearest exit.','Do not use the elevator.','Meet at the parking lot,','row C.','','Do not go back for','your things.'],acc=(170,30,22)))
sheet('n2',1516,512,300,400,paper('LOST',['Grey cat, white paws.','Last seen on floor 1,','near the restroom.','','He went in.','Nobody saw him','come out.','','Call 555-0137'],big=1,col=(252,246,214)))
def cal(a,d,w,h):
    d.rectangle([0,0,w,h],fill=(250,249,245)); d.rectangle([0,0,w,h*.20],fill=(150,42,32)); T(d,w/2,h*.10,'OCTOBER','oswald-600',int(h*.11),(250,246,238))
    for i in range(31): x=w*(.10+.133*((i+2)%7)); y=h*(.33+.13*((i+2)//7)); T(d,x,y,str(i+1),'archivo-narrow-600',int(h*.055),(44,46,50)); (d.line([(x-w*.04,y-h*.03),(x+w*.04,y+h*.03)],fill=(170,40,30),width=int(w*.008)) if i<16 else None)
sheet('cal',1216,912,300,300,cal)
sheet('n3',1516,912,300,300,paper('Kitchen rules',['Your mother does not','work here.','Label your food.','Whoever takes my yogurt:','I know it is you, Dan.'],col=(222,236,246)))
sheet('n4',1816,512,232,300,paper('Parking',['Spaces 1 to 9','visitors only.','','No exceptions.'],col=(244,232,200)))
sheet('n5',1816,812,232,232,paper('CARPOOL?',['North side,','leaves 5:15.','Ask at 112.'],col=(250,220,150)))
def phone(a,d,w,h): # what is on it
    d.rectangle([0,0,w,h],fill=(16,18,24)); d.rectangle([0,0,w,h*.13],fill=(28,31,40)); T(d,w*.07,h*.030,'4:00','archivo-narrow-700',int(h*.030),(240,240,244),'lm'); d.rounded_rectangle([w*.84,h*.022,w*.94,h*.040],4,outline=(220,220,226),width=3); d.rectangle([w*.85,h*.025,w*.90,h*.037],fill=(220,220,226)); d.ellipse([w*.06,h*.062,w*.17,h*.062+w*.11],fill=(96,120,160)); T(d,w*.115,h*.062+w*.055,'M','archivo-narrow-700',int(h*.030),(250,250,250)); T(d,w*.21,h*.088,'Mia','archivo-narrow-700',int(h*.036),(244,244,248),'lm')
    def bub(y,t_,me,hh=.052): W_=f('archivo-narrow-400',int(h*.030)).getlength(t_)+w*.09; x=w*.95-W_ if me else w*.05; d.rounded_rectangle([x,h*y,x+W_,h*(y+hh)],int(h*.02),fill=(44,104,214) if me else (52,56,68)); T(d,x+w*.045,h*(y+hh/2),t_,'archivo-narrow-400',int(h*.030),(248,248,250),'lm')
    bub(.17,'where are you',0); bub(.235,'movie starts at 5',0); bub(.33,'still at work',1); bub(.395,'restroom, then i leave',1); bub(.49,'ok hurry',0); bub(.555,'dont be weird in there',0); bub(.65,'2 minutes',1); T(d,w*.93,h*.722,'Delivered 4:00 PM','archivo-narrow-400',int(h*.020),(150,152,162),'rm'); d.rounded_rectangle([w*.05,h*.90,w*.95,h*.955],int(h*.026),outline=(84,88,100),width=3); T(d,w*.11,h*.928,'Message','archivo-narrow-400',int(h*.026),(120,124,136),'lm')
sheet('phone',0,1024,304,660,phone)
def screen(a,d,w,h):
    d.rectangle([0,0,w,h],fill=(232,234,238)); d.rectangle([0,0,w,h*.07],fill=(34,96,66))
    for j in range(22):
        for i in range(9): d.rectangle([w*(.02+.107*i),h*(.10+.04*j),w*(.02+.107*(i+1)),h*(.10+.04*(j+1))],outline=(196,200,206)); v=(i*37+j*91)%997; T(d,w*(.02+.107*(i+1)-.008),h*(.12+.04*j),f'{v:.2f}' if i else str(j+1),'archivo-narrow-400',int(h*.022),(60,64,70) if v%5 else (170,40,30),'rm')
sheet('screen',320,1152,448,280,screen)
def outside(a,d,w,h): # what one sees through the windows, out of focus
    y=np.linspace(0,1,h)[:,None]; x=np.linspace(0,1,w)[None]; A=np.array((.56,.70,.88))*(1-y[...,None])+np.array((.98,.92,.80))*y[...,None]; A=np.broadcast_to(A,(h,w,3)).copy(); q=np.random.default_rng(8)
    for i in range(7): x0=q.random()*.95; ww=q.uniform(.08,.2); t_=q.uniform(.35,.62); m=(x>x0)&(x<x0+ww)&(y>t_); A[np.broadcast_to(m,(h,w))]=np.array((.62,.56,.50))*q.uniform(.7,1.1)
    for i in range(60): cx,cy,r=q.random(),q.uniform(.66,.95),q.uniform(.03,.09); m=np.hypot((x-cx)*w/h,y-cy)<r; A[m]=np.array((.24,.38,.16))*q.uniform(.7,1.4)
    a.paste(Image.fromarray((np.clip(A,0,1)*255).astype('u1')).filter(ImageFilter.GaussianBlur(w*.012)))
sheet('outside',768,1216,640,360,outside)
def wash(a,d,w,h): d.rectangle([0,0,w,h],fill=(236,242,244)); d.rectangle([0,0,w,h*.20],fill=(26,110,140)); T(d,w/2,h*.10,'WASH YOUR HANDS','oswald-700',int(h*.095),(246,250,250)); [ (d.ellipse([w*(.10+.29*i),h*.29,w*(.10+.29*i)+w*.22,h*.29+w*.22],fill=(200,226,234)),T(d,w*(.21+.29*i),h*.29+w*.11,str(i+1),'oswald-700',int(h*.11),(26,110,140)),T(d,w*(.21+.29*i),h*.56,('Wet','Soap','Scrub')[i],'archivo-narrow-700',int(h*.055),(40,60,70))) for i in range(3)]; T(d,w/2,h*.72,'20 seconds.','archivo-narrow-700',int(h*.085),(30,44,52)); T(d,w/2,h*.85,'Count them.','archivo-narrow-400',int(h*.06),(90,104,112))
sheet('wash',1408,1216,400,300,wash)
def towel(a,d,w,h): d.rectangle([0,0,w,h],fill=(206,208,208)); T(d,w/2,h*.5,'PULL DOWN  \u2193' if False else 'PULL DOWN','archivo-narrow-700',int(h*.5),(60,62,66))
sheet('towel',1808,1216,240,80,towel)
def ext(a,d,w,h): d.rectangle([0,0,w,h],fill=(238,236,228)); d.rectangle([0,0,w,h*.22],fill=(160,24,18)); T(d,w/2,h*.11,'FIRE','oswald-700',int(h*.17),(250,246,240)); [T(d,w*.1,h*(.34+.13*i),s,'archivo-narrow-600',int(h*.075),(40,40,42),'lm') for i,s in enumerate(['1  Pull the pin','2  Aim low','3  Squeeze','4  Sweep'])]
sheet('ext',1808,1296,240,300,ext)
im.save(OUT+'op_lab_c.jpg',quality=92,subsampling=0); import json; json.dump(R,open('/home/dev/work/op/lab.json','w')); print(len(R),'printed things')
