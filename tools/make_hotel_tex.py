"""Pictures of the hotel: two carpets, a room carpet, damask, painted ornament, red marble, digits.  python3 tools/make_hotel_tex.py   then make_astc.py ho_*"""
import os,sys,math,numpy as np; from PIL import Image,ImageDraw,ImageFilter,ImageFont,ImageChops; from scipy.ndimage import gaussian_filter
H=os.path.dirname(os.path.abspath(__file__)); O=H+'/../public/tex/'; F=os.environ.get('FONTS','/home/claude/work/f'); g=np.random.default_rng(5)
def per(n,f,seed=0,o=5): # noise that repeats
    r=np.random.default_rng(seed); a=np.zeros((n,n)); k=1.
    for i in range(o): q=f*2**i; s=r.random((q,q)); s=np.pad(s,((0,1),(0,1)),'wrap'); y=np.arange(n)/n*q; x=y; yi,xi=y.astype(int),x.astype(int); fy=(y-yi)[:,None]; fx=(x-xi)[None]; fy=fy*fy*(3-2*fy); fx=fx*fx*(3-2*fx); S=lambda a,b:s[np.ix_(a%(q+1),b%(q+1))]; a+=k*((S(yi,xi)*(1-fx)+S(yi,xi+1)*fx)*(1-fy)+(S(yi+1,xi)*(1-fx)+S(yi+1,xi+1)*fx)*fy); k*=.55
    return (a-a.min())/(a.max()-a.min())
class Pen: # draws one eighth and mirrors it: everything is in cell units, 0..1 from the middle of the motif to the corner of the cell
    def __init__(s,n,bg): s.n=n; s.im=Image.new('RGB',(n,n),bg); s.d=ImageDraw.Draw(s.im)
    def sym(s,P): o=[]; [o.append([(sx*(q[1] if sw else q[0]),sy*(q[0] if sw else q[1])) for q in P]) for sx in (1,-1) for sy in (1,-1) for sw in (0,1)]; return o
    def px(s,P,c=(0,0)): return [((.5+.5*(x+c[0]))*s.n,(.5+.5*(y+c[1]))*s.n) for x,y in P]
    def poly(s,P,col,out=None,w=0,cs=((0,0),)):
        for c in cs:
            for Q in s.sym(P):
                q=s.px(Q,c); s.d.polygon(q,fill=col)
                if out: s.d.line(q+[q[0]],fill=out,width=int(w*s.n),joint='curve')
    def line(s,P,col,w,cs=((0,0),)):
        for c in cs:
            for Q in s.sym(P): q=s.px(Q,c); s.d.line(q,fill=col,width=max(1,int(w*s.n)),joint='curve'); r=w*s.n/2; [s.d.ellipse([x-r,y-r,x+r,y+r],fill=col) for x,y in (q[0],q[-1])]
    def dot(s,x,y,r,col,cs=((0,0),)):
        for c in cs:
            for Q in s.sym([(x,y)]): (a,b),=s.px(Q,c); R=r*s.n/2; s.d.ellipse([a-R,b-R,a+R,b+R],fill=col)
def bez(P,n=40): t=np.linspace(0,1,n)[:,None]; P=np.array(P,float); a=[(1-t)**3*P[i]+3*(1-t)**2*t*P[i+1]+3*(1-t)*t*t*P[i+2]+t**3*P[i+3] for i in range(0,len(P)-1,3)]; return [tuple(p) for p in np.vstack(a)]
def spiral(cx,cy,r0,a0,turns,s=1,n=60,k=.16): return [(cx+r0*(1-(1-k)*t)*math.cos(a0+s*6.2832*turns*t),cy+r0*(1-(1-k)*t)*math.sin(a0+s*6.2832*turns*t)) for t in np.linspace(0,1,n)]
def leaf(x,y,a,l,w): c,s=math.cos(a),math.sin(a); return [(x+c*l*t-s*w*b*math.sin(math.pi*t)**.8*(1-.25*t),y+s*l*t+c*w*b*math.sin(math.pi*t)**.8*(1-.25*t)) for b in (1,-1) for t in (np.linspace(0,1,14) if b>0 else np.linspace(1,0,14))]
def petal(n,r0,r1,a0=0,sq=.5): return [[(math.cos(a)*r,math.sin(a)*r) for a,r in [(a0+6.2832*(i+q)/n,r0+(r1-r0)*math.sin(math.pi*(q))**sq) for q in np.linspace(0,1,12)]] for i in range(n)]
def wool(im,n,amp=.16,seed=2,pile=512): # cut pile: little tufts, a bit of wear
    a=np.asarray(im.resize((n,n),Image.LANCZOS),float)/255; r=np.random.default_rng(seed); t=r.random((pile,pile)); t=np.asarray(Image.fromarray((t*255).astype('u1')).resize((n,n),Image.BICUBIC),float)/255; w=per(n,3,seed+1); f=per(n,60,seed+2,2); jx=((per(n,90,seed+3,1)-.5)*5).astype(int); jy=((per(n,90,seed+4,1)-.5)*5).astype(int); Y,X=np.mgrid[0:n,0:n]; a=a[(Y+jy)%n,(X+jx)%n]; a*=(1-amp/2+amp*t+.10*(f-.5)+.14*(w-.5))[...,None]; g_=a.mean(2,keepdims=True); a=a*.93+g_*.07; return Image.fromarray((np.clip(a,0,1)*255).astype('u1'))
C4=((0,0),(2,0),(0,2),(-2,0),(0,-2),(2,2),(-2,2),(2,-2),(-2,-2)); K4=((1,1),(-1,1),(1,-1),(-1,-1))
# the corridor: brown and red, scrolls in old gold, a flower where they meet
p=Pen(3072,(92,44,24)); BR,RD,GO,CR,OL,DK=(92,44,24),(126,26,20),(186,132,58),(222,190,128),(86,80,38),(48,22,14)
p.poly([(0,0),(.98,.02),(.62,.62)],(104,50,26)); 
for cs,k in (((((0,0),)),1.),(K4,.78)):
    p.poly([(.60*k*math.cos(a)*(1+.14*math.cos(8*a)),.60*k*math.sin(a)*(1+.14*math.cos(8*a))) for a in np.linspace(0,math.pi/4,30)]+[(0,0)],RD,None,0,cs); p.line([(.60*k*math.cos(a)*(1+.14*math.cos(8*a)),.60*k*math.sin(a)*(1+.14*math.cos(8*a))) for a in np.linspace(0,math.pi/4,40)],GO,.016,cs); p.line([(.50*k*math.cos(a)*(1+.12*math.cos(8*a)),.50*k*math.sin(a)*(1+.12*math.cos(8*a))) for a in np.linspace(0,math.pi/4,40)],DK,.008,cs)
    for a,l,w,c in ((0,.36,.085,GO),(math.pi/4,.33,.080,CR),(math.pi/8,.26,.05,OL)): p.poly(leaf(.12*k*math.cos(a),.12*k*math.sin(a),a,l*k,w*k),c,DK,.006,cs)
    p.dot(0,0,.13*k,GO,cs); p.dot(0,0,.085*k,RD,cs); p.dot(0,0,.04*k,CR,cs); [p.dot(.42*k*math.cos(a),.42*k*math.sin(a),.022*k,CR,cs) for a in (math.pi/8,)]
S1=bez([(.66,.02),(.78,.10),(.86,.16),(.80,.26),(.74,.34),(.62,.30),(.64,.22)]); p.line(S1,DK,.040); p.line(S1,GO,.026); S2=spiral(.86,.36,.115,2.6,1.25,1); p.line(S2,DK,.034); p.line(S2,CR,.020); S3=spiral(.80,.03,.0,0,1)
for x,y,a,l,w,c in ((.72,.12,.9,.16,.045,OL),(.80,.24,2.3,.13,.04,OL),(.93,.10,-.6,.13,.04,CR),(.90,.22,.3,.12,.035,GO),(.70,.36,1.9,.12,.035,GO),(.96,.46,1.4,.12,.035,OL)): p.poly(leaf(x,y,a,l,w),c,DK,.005)
[p.dot(x,y,r,c) for x,y,r,c in ((.74,.02,.040,RD),(.74,.02,.022,CR),(.88,.02,.030,GO),(.98,.02,.05,RD),(.98,.02,.026,GO),(.60,.44,.026,CR),(.93,.33,.022,RD),(.69,.50,.018,GO))]
im=p.im.filter(ImageFilter.GaussianBlur(3)); wool(im,1024,.26,3,700).save(O+'ho_hall_c.jpg',quality=93)
# the lobby: a pale trellis, a small flower in each diamond
p=Pen(3072,(196,178,128)); A,B,G2,D2=(196,178,128),(94,86,46),(150,60,40),(60,52,30)
for t in (0,): 
    q=[(1.,0),(.80,.10),(.60,.30),(.50,.50)]; W=bez([(1.02,0),(.84,.02),(.70,.22),(.5,.5)]); p.line(W,B,.060); p.line(W,A,.034); p.line(W,G2,.012)
for cs,c1,c2 in ((((0,0),),G2,B),(K4,B,G2)):
    [p.poly(leaf(.05*math.cos(a),.05*math.sin(a),a,l,w),c,D2,.005,cs) for a,l,w,c in ((0,.30,.075,c1),(math.pi/4,.24,.065,c2),(math.pi/8,.17,.035,(176,136,70)))]; p.dot(0,0,.075,(210,176,96),cs); p.dot(0,0,.04,D2,cs); p.line([(.40*math.cos(a),.40*math.sin(a)) for a in np.linspace(.12,math.pi/4-.12,14)],B,.012,cs); p.dot(.42,0,.022,G2,cs)
p.dot(1,0,.07,G2); p.dot(1,0,.034,(222,204,150)); wool(p.im.filter(ImageFilter.GaussianBlur(3)),1024,.22,7,700).save(O+'ho_lob_c.jpg',quality=93)
# a runner's border and the floor of the rooms: grey picture, coloured by the shader. R ground, G figure, B line
p=Pen(2048,(0,0,0)); 
for cs in (((0,0),),K4): [p.poly(leaf(.04*math.cos(a),.04*math.sin(a),a,l,w),(0,255,0),None,0,cs) for a,l,w in ((0,.42,.10),(math.pi/4,.30,.08))]; p.line([(.52*math.cos(a)*(1+.1*math.cos(8*a)),.52*math.sin(a)*(1+.1*math.cos(8*a))) for a in np.linspace(0,math.pi/4,30)],(0,0,255),.022,cs); p.dot(0,0,.07,(0,0,255),cs)
p.line(spiral(.72,.22,.13,3.4,1.2,1),(0,0,255),.020); p.poly(leaf(.86,.10,.2,.14,.05),(0,255,0)); a=np.asarray(p.im.filter(ImageFilter.GaussianBlur(3)).resize((512,512),Image.LANCZOS),float); a[...,0]=np.clip(120+70*(per(512,120,4,2)-.5)*2+30*(per(512,4,8)-.5)*2,0,255); 
# damask: R the great motif of the red panels, G the wallpaper of the rooms, B silk ribs and wear
def damask(n,seed,kind):
    m=Image.new('L',(n,n),0); d=ImageDraw.Draw(m); T=lambda P,cx,cy,s,fx=1:[((cx+fx*x*s)*n,(cy-y*s)*n) for x,y in P]
    def one(cx,cy,s):
        for fx in (1,-1):
            [d.polygon(T(leaf(*q),cx,cy,s,fx),fill=255) for q in ((0,-.42,1.571,.62,.10),(.02,-.30,.75,.34,.09),(.02,-.12,.55,.36,.10),(.02,.06,.80,.32,.08),(.06,-.40,-.15,.26,.07),(.0,.20,1.2,.28,.06))]; d.line(T(spiral(.30,-.02,.12,2.4,1.1,-1),cx,cy,s,fx),fill=255,width=int(.020*s*n)); d.line(T(spiral(.24,.26,.09,2.8,1.1,-1),cx,cy,s,fx),fill=255,width=int(.018*s*n)); d.line(T(bez([(.0,-.52),(.22,-.50),(.44,-.34),(.42,-.10),(.40,.16),(.20,.34),(.0,.50)]),cx,cy,s,fx),fill=255,width=int(.022*s*n)); d.line(T(bez([(.0,-.52),(.22,-.50),(.44,-.34),(.42,-.10),(.40,.16),(.20,.34),(.0,.50)]),cx,cy,s,fx),fill=255,width=int(.022*s*n))
        q=T([(0,.50)],cx,cy,s)[0]; r=.05*s*n; d.ellipse([q[0]-r,q[1]-r,q[0]+r,q[1]+r],fill=255); q=T([(0,.0)],cx,cy,s)[0]; r=.045*s*n; d.ellipse([q[0]-r,q[1]-r,q[0]+r,q[1]+r],fill=0)
    if kind==0: [one(x,y,.94) for x,y in ((.25,.5),(.75,0),(.75,1),(.25,-.5),(.25,1.5))] if False else [one(x,y,.50) for x in (-.0,.5,1.) for y in (0,.5,1.)]+[one(x,y,.50) for x in (.25,.75) for y in (.25,.75,-.25,1.25)] if False else [one(x,y,.62) for x in (0,1) for y in (0,1)]+[one(.5,.5,.62)]
    else:
        for x in (.0,.25,.5,.75,1.):
            for y in (0,.5,1.): Y=y+(.25 if int(x*4)%2 else 0); [d.polygon(T(leaf(0,-.05,a,.30,.11),x,Y,.24),fill=255) for a in (.35,1.571,2.79)]; [d.line(T(spiral(.20,-.18,.10,2.6,1.,-1),x,Y,.24,fx),fill=255,width=int(.006*n)) for fx in (1,-1)]; d.line(T([(0,-.45),(0,.0)],x,Y,.24),fill=255,width=int(.006*n)); [d.ellipse([(x+dx)*n-4,(Y+.17)*n-4,(x+dx)*n+4,(Y+.17)*n+4],fill=255) for dx in (-.03,0,.03)]
    return np.asarray(m.filter(ImageFilter.GaussianBlur(n/900)).resize((n//2,n//2),Image.LANCZOS),float)
n=1024; R_,G_=damask(n*2,1,0),damask(n*2,2,1); Y,X=np.mgrid[0:n,0:n]; ribs=.5+.5*np.sin(Y/n*2*np.pi*256); B_=255*np.clip(.5+.22*(ribs-.5)+.5*(per(n,4,11)-.5)+.25*(per(n,80,12,2)-.5),0,1); Image.fromarray(np.dstack([R_,G_,B_]).astype('u1')).save(O+'ho_dam.jpg',quality=93,subsampling=0)
Image.fromarray(a.astype('u1')).save(O+'ho_room.jpg',quality=93,subsampling=0)
# painted beams: a strip 4 : 1, scrolls and shields on red; under it a frieze of palmettes in gold on cream, and a rope
W,Hh=2048,2048; im=Image.new('RGB',(W,Hh),(112,30,20)); d=ImageDraw.Draw(im)
def strip(y0,h,bg,fn,edge): d.rectangle([0,y0,W,y0+h],fill=bg); fn(y0,h); [d.rectangle([0,y,W,y+w],fill=c) for y,w,c in edge]
def scrolls(y0,h):
    cy=y0+h/2; U=h
    for i in range(4):
        cx=W/4*(i+.5)
        for fx in (1,-1):
            P=lambda Q:[(cx+fx*x*U,cy-y*U) for x,y in Q]
            for w,c in ((.075,(58,22,12)),(.048,(206,156,72))): d.line(P(bez([(.20,0),(.34,.30),(.62,.26),(.62,.02),(.62,-.16),(.44,-.16),(.46,-.02)])),fill=c,width=int(w*U),joint='curve'); d.line(P(bez([(.60,-.06),(.72,-.32),(.98,-.24),(.96,-.02),(.95,.12),(.82,.12),(.83,.02)])),fill=c,width=int(w*U),joint='curve')
            [d.polygon(P(leaf(*q)),fill=c_) for q,c_ in (((.30,.16,1.9,.20,.06),(74,96,64)),((.52,.26,.5,.20,.06),(74,96,64)),((.70,-.22,-2.0,.18,.05),(74,96,64)),((.92,-.18,-.4,.16,.05),(196,120,58)),((.44,-.02,.6,.12,.05),(214,190,140)))]
        r=.21*U; d.ellipse([cx-r*1.15,cy-r*1.35,cx+r*1.15,cy+r*1.35],fill=(206,156,72)); d.ellipse([cx-r*.95,cy-r*1.15,cx+r*.95,cy+r*1.15],fill=(38,58,70)); [d.polygon([(cx+fx*x*U,cy-y*U) for x,y in leaf(0,-.16,a,.30,.07)],fill=(222,196,140)) for fx in (1,-1) for a in (1.571,1.0,.5)]
        X=W/4*i; [d.polygon([(X+q*W+x*U,cy-y*U) for x,y in leaf(0,-.30*s,s*1.571,.60,.16)],fill=(206,156,72)) for q in (0,1) for s in (1,)]
strip(0,512,(116,30,20),scrolls,((0,26,(196,146,66)),(30,10,(40,18,10)),(486,26,(196,146,66)),(472,10,(40,18,10))))
def palm(y0,h):
    for i in range(16):
        cx=W/16*(i+.5); b=y0+h*.88
        for a,l in ((1.571,.74),(1.1,.66),(2.04,.66),(.66,.52),(2.48,.52),(.25,.36),(2.89,.36)): d.polygon([(cx+x*h,b-y*h) for x,y in leaf(0,0,a,l,.085)],fill=(150,98,38)); d.polygon([(cx+x*h,b-y*h) for x,y in leaf(0,.02,a,l*.93,.055)],fill=(214,170,92))
        d.arc([cx-W/32,y0+h*.55,cx+W/32,y0+h*1.2],180,360,fill=(120,60,34),width=8)
strip(512,256,(206,184,132),palm,((512,14,(150,98,38)),(752,16,(150,98,38))))
def rope(y0,h):
    for i in range(64): x=W/64*i; d.polygon([(x,y0+h),(x+W/64*.55,y0+h),(x+W/64*1.6,y0),(x+W/64*1.05,y0)],fill=(210,164,84)); d.line([(x+W/64*.3,y0+h),(x+W/64*1.35,y0)],fill=(242,210,140),width=5); d.polygon([(x-W,y0+h),(x-W+W/64*.55,y0+h),(x-W+W/64*1.6,y0),(x-W+W/64*1.05,y0)],fill=(210,164,84))
strip(768,128,(84,48,20),rope,((768,8,(60,32,12)),(888,8,(60,32,12))))
def mur(y0,h): # the painted gallery of the photo: figures and garlands on a pale ground, half gone
    for i in range(4):
        cx=W/4*(i+.5); c=[(120,96,56),(92,104,92),(140,84,60),(104,92,70)][i]; d.rectangle([cx-W/8+26,y0+26,cx+W/8-26,y0+h-26],outline=(150,112,60),width=8)
        for fx in (1,-1): [d.polygon([(cx+fx*x*h,y0+h*.92-y*h) for x,y in leaf(*q)],fill=c) for q in ((.0,.05,1.571,.62,.11),(.03,.1,1.05,.50,.09),(.05,.05,.6,.46,.08),(.18,.42,.9,.24,.06),(.26,.26,.3,.24,.06))]; d.line([(cx+fx*x*h,y0+h*.92-y*h) for x,y in spiral(.44,.30,.12,2.6,1.2,-1)],fill=c,width=9)
        d.ellipse([cx-26,y0+h*.22-26,cx+26,y0+h*.22+26],fill=(178,140,80))
strip(896,512,(204,186,136),mur,()); d.rectangle([0,1408,W,2048],fill=(200,180,130)); a=np.asarray(im.filter(ImageFilter.GaussianBlur(1.2)),float)/255; w=per(W,5,21); f=per(W,40,22,4); a*=(.80+.28*w)[...,None]*(.92+.16*f)[...,None]; m=np.clip((f-.70)*8,0,1)[...,None]*.5; a=a*(1-m)+np.array([.42,.27,.15])*m
# marble in the last rows is of no use: it has its own picture
Image.fromarray((np.clip(a,0,1)*255).astype('u1')).resize((1024,1024),Image.LANCZOS).save(O+'ho_orn_c.jpg',quality=93)
n=1024; q=per(n,3,31,6); q2=per(n,4,32,6); Y,X=np.mgrid[0:n,0:n]; wx=(X+90*(q-.5)).astype(int)%n; wy=(Y+90*(q2-.5)).astype(int)%n; v=1-np.abs(per(n,4,33,5)[wy,wx]-.5)*2; v2=1-np.abs(per(n,7,34,5)[wy,wx]-.5)*2; ve=np.clip((v-.955)/.045,0,1)**1.4+.6*np.clip((v2-.965)/.035,0,1)**1.5; b=per(n,5,35,6); c=np.array([.40,.075,.055])*(.62+.75*b)[...,None]; c=c*(1-np.clip(ve,0,1)[...,None]*.85)+np.array([.86,.70,.60])*np.clip(ve,0,1)[...,None]*.85; dk=np.clip((per(n,6,36,5)-.62)*5,0,1)[...,None]*.6; c=c*(1-dk)+np.array([.13,.03,.03])*dk; Image.fromarray((np.clip(c,0,1)**.5*255*.92).clip(0,255).astype('u1')).save(O+'ho_mar_c.jpg',quality=92)
# digits for the doors, and two words
im=Image.new('L',(1024,256),0); d=ImageDraw.Draw(im); f=ImageFont.truetype(F+'/oswald-700.ttf',150); [d.text((51+i*102.4,64),str(i),font=f,fill=255,anchor='mm') for i in range(10)]; f=ImageFont.truetype(F+'/alfa-slab-one-400.ttf',92); d.text((256,192),'EXIT',font=ImageFont.truetype(F+'/oswald-700.ttf',118),fill=255,anchor='mm'); d.text((770,192),'PRIVATE',font=ImageFont.truetype(F+'/oswald-700.ttf',84),fill=255,anchor='mm'); w_=Image.new('L',(1024,512),0); w_.paste(im,(0,0)); im=w_; d=ImageDraw.Draw(im); q=Image.new('L',(900,200),0); ImageDraw.Draw(q).text((450,100),'ELEVATORS',font=ImageFont.truetype(F+'/oswald-700.ttf',150),fill=255,anchor='mm'); q=q.crop(q.getbbox()).resize((636,102),Image.LANCZOS); im.paste(q,(20,269)) # the lower half: the word, then ahead, behind, left, right
for i,a_ in enumerate((0,180,90,270)): t_=Image.new('L',(256,256),0); ImageDraw.Draw(t_).polygon([(128,22),(226,124),(166,124),(166,234),(90,234),(90,124),(30,124)],fill=255); im.paste(t_.rotate(a_).resize((120,120),Image.LANCZOS),(i*128+4,388))
im.convert('RGB').save(O+'ho_num.jpg',quality=95)
s=Image.new('RGB',(1800,1200)); [s.paste(Image.open(O+n+'.jpg').convert('RGB').resize((590,590)),(i%3*600+5,i//3*600+5)) for i,n in enumerate(['ho_hall_c','ho_lob_c','ho_room','ho_dam','ho_orn_c','ho_mar_c'])]; s.save('/tmp/ho.jpg')
