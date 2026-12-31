"""The cardboard box, shut and open: corrugated board, print, tape, dents.  python3 tools/make_box.py labels   then  PART=b2 python3 tools/make_box.py   then pack_props.py"""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
if len(sys.argv)>1 and sys.argv[1]=='labels':
    import numpy as np, random; from PIL import Image, ImageDraw, ImageFont, ImageFilter; F='/home/claude/work/f/'; O='/home/claude/work/lab/'; f=lambda n,s:ImageFont.truetype(F+n+'.ttf',s); g=np.random.default_rng(3)
    def board(w,h,sd):
        g=np.random.default_rng(sd); n=lambda s:np.asarray(Image.fromarray((g.random((max(2,int(h/s[1])),max(2,int(w/s[0]))))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255-.5; a=np.ones((h,w,3),'f4')*np.array([176,134,86],'f4'); a+=(n((90,60))*26+n((3,40))*13+n((2,2))*14+n((14,3))*8)[...,None]*np.array([1,.94,.80]); x=np.arange(w); a+=(np.sin(x/w*150*6.2832)*3.2)[None,:,None]; return Image.fromarray(np.clip(a,0,255).astype('u1'))
    def ink(im,fn,c,sd=1):
        m=Image.new('L',im.size,0); fn(ImageDraw.Draw(m)); a=np.asarray(m).astype('f4')/255; g=np.random.default_rng(sd); h,w=a.shape; q=np.asarray(Image.fromarray((g.random((h//3,w//3))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255; a*=np.clip(.62+q*.75,0,1)*np.clip((q-.12)*9,0,1); b=np.asarray(im).astype('f4'); return Image.fromarray((b*(1-a[...,None]*.86)+np.array(c)*a[...,None]*.86).astype('u1'))
    def up(d,x,y,s): d.polygon([(x,y-s),(x-s*.62,y-s*.15),(x-s*.26,y-s*.15),(x-s*.26,y+s*.55),(x+s*.26,y+s*.55),(x+s*.26,y-s*.15),(x+s*.62,y-s*.15)],fill=255); d.rectangle((x-s*.7,y+s*.70,x+s*.7,y+s*.84),fill=255)
    def glass(d,x,y,s): d.polygon([(x-s*.45,y-s),(x+s*.45,y-s),(x+s*.36,y-s*.25),(x+s*.06,y),(x+s*.06,y+s*.55),(x+s*.36,y+s*.70),(x-s*.36,y+s*.70),(x-s*.06,y+s*.55),(x-s*.06,y),(x-s*.36,y-s*.25)],fill=255); d.line([(x+s*.05,y-s),(x-s*.08,y-s*.72),(x+s*.10,y-s*.55),(x,y-s*.34)],fill=0,width=7)
    W,H=1380,900; im=board(W,H,5)
    def a_(d): d.text((W/2,250),'ALDER & SONS',font=f('oswald-700',150),fill=255,anchor='mm'); d.text((W/2,372),'OFFICE SUPPLY',font=f('barlow-condensed-700',84),fill=255,anchor='mm'); d.rectangle((250,430,W-250,440),fill=255); d.text((W/2,500),'RULED PADS   24 x 100',font=f('barlow-condensed-600',62),fill=255,anchor='mm'); up(d,170,690,92); up(d,330,690,92); glass(d,W-190,690,100); d.text((W/2+10,690),'THIS SIDE UP',font=f('oswald-700',96),fill=255,anchor='mm'); d.text((W/2+10,790),'KEEP DRY',font=f('barlow-condensed-700',60),fill=255,anchor='mm')
    im=ink(im,a_,(58,30,22),2); im.save(O+'box_front.png')
    im=board(1020,900,8)
    def b_(d): up(d,150,170,84); glass(d,870,170,88); d.text((510,170),'FRAGILE',font=f('oswald-700',120),fill=255,anchor='mm'); d.ellipse((60,680,240,860),outline=255,width=5); d.text((150,770),'200 LB\nTEST',font=f('barlow-condensed-700',40),fill=255,anchor='mm',align='center')
    im=ink(im,b_,(58,30,22),4); d=ImageDraw.Draw(im); L=Image.new('RGB',(520,340),(226,220,204)); e=ImageDraw.Draw(L); e.rectangle((8,8,511,331),outline=(40,38,34),width=4); e.text((26,24),'FROM  ALDER & SONS',font=f('barlow-condensed-600',30),fill=(40,38,34)); e.line((8,70,512,70),fill=(40,38,34),width=3); e.text((26,84),'SHIP TO',font=f('barlow-condensed-700',30),fill=(40,38,34)); e.text((40,122),'Level 0, 4th floor\nroom 0  (ask at desk)',font=f('reenie-beanie-400',58),fill=(34,42,96)); r=random.Random(4); x=30
    while x<480: w=r.choice((3,4,6,9)); e.rectangle((x,262,x+w,318),fill=(26,25,23)); x+=w+r.choice((4,5,8))
    L=L.rotate(-3,expand=True,fillcolor=None,resample=Image.BICUBIC); m=Image.new('L',(520,340),255).rotate(-3,expand=True,resample=Image.BICUBIC); im.paste(L,(270,330),m); im.save(O+'box_end.png'); sys.exit()
s_=open(HERE+'/make_hotel.py').read(); sys.argv=sys.argv[:1]+sys.argv[1:]; exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]; import random
def _bd(k): c=k.mix(k.ramp(k.noise(160,3,k.st(1,1,.12)),.2,.8),(170,127,80),(184,141,92)); c=k.mix(k.ramp(k.noise(3,4),.52,.80,0,.32),c,(124,88,52)); c,f=worn(k,c,(206,170,122),.40,.0022,.80); return c,.88,[(k.noise(200,3),.35,.0012),(k.wave(75,'X',.2),.25,.0008)]
def _in(k): c=k.mix(k.ramp(k.noise(140,3),.2,.8),(146,106,66),(160,119,76)); return k.mix(k.ramp(k.noise(3,4),.52,.80,0,.35),c,(92,62,36)),.92,[(k.wave(75,'X',.2),.35,.0008)]
bd,inn=M('bd',_bd),M('inn_',_in); flute=M('flute',lambda k:(k.mix(k.ramp(k.wave(150,'X',.0),.35,.65),(70,46,26),(196,158,110)),.95,[(k.wave(150,'X',.0),1.,.002)])); fluty=M('fluty',lambda k:(k.mix(k.ramp(k.wave(150,'Y',.0),.35,.65),(70,46,26),(196,158,110)),.95,[(k.wave(150,'Y',.0),1.,.002)])); tape=M('tape',lambda k:(k.mix(k.noise(12,4),(150,104,52),(182,136,76)),.22,[(k.noise(40,5),.5,.0016)]))
fr,en=label('box_front',.86,.35,(196,158,110)),label('box_end',.86,.35,(196,158,110)); 
def out_(o,d): # the faces look the way d says
    o.data.update(); p=o.data.polygons; k=sum((q.normal.dot(d(q.center)) for q in p)); k<0 and o.data.flip_normals(); return o
X,Y,Z,T_=.225,.165,.295,.0045
def side(ax,s,m,z1=Z,o=0.,sd=1,flip=False): # one wall of the box with bulges and a pushed in corner
    def f(u,v):
        z=.002+(z1-.002)*v; b=.0055*math.sin(u*3.1416)*math.sin(v*3.1416)+.0035*fbm((u*2.2,v*1.8,sd),1.3,sd,3)*math.sin(u*3.1416); dn=-.020*math.exp(-((u-(.10 if sd%2 else .92))/.10)**2-((v-.96)/.16)**2) if sd in (1,4) else 0; d=b+dn-o
        return ((-X+2*X*u)*(1 if s<0 else -1),s*(Y+d),z) if ax=='y' else (s*(X+d),(-Y+2*Y*u)*(1 if s>0 else -1),z)
    n_=Vector((0,s,0) if ax=='y' else (s,0,0))*(-1 if flip else 1); return out_(grid(f,18,12,m,smooth=70,lab=lambda u,v,p:(u,v)),lambda c:n_)
def flap(cx,cy,ax,s,w,l,ang,m,sd,bend=.012,z=Z,both=True): # hinged at a top edge; ang 0: shut, lying flat to the middle; 180: folded all the way out
    a=math.radians(ang); 
    def P(u,v,t):
        e=(u-.5)*w; q=v*l; k=bend*math.sin(v*3.1416)*(1 if ang>20 else .3)+.004*fbm((u*3,v*2,sd),1.5,sd,3)*v; c,h=math.cos(a),math.sin(a); r=q*c-(k+t)*h; zz=q*h+(k+t)*c; tw=.018*(u-.5)*v*(1 if sd%2 else -1)*(1 if ang>20 else 0); zz+=tw; return (cx+e,cy-s*r,z+zz) if ax=='y' else (cx-s*r,cy+e,z+zz)
    N_=Vector(P(.5,.5,1.))-Vector(P(.5,.5,0.)); out_(grid(lambda u,v:P(u,v,T_),14,8,m,smooth=70),lambda c:N_); out_(grid(lambda u,v:P(u,v,0),14,8,inn if both else m,smooth=70),lambda c:-N_); fl=flute if ax=='y' else fluty; grid(lambda u,v:P(u,1,T_*v),14,1,fl,two=.0002); [grid(lambda u,v,e=e:P(e,u,T_*v),8,1,bd,two=.0002) for e in (0,1)]
def strip_(P,W,sd): # tape, stuck down
    o=grid(lambda u,v:(P[0]+(P[3]-P[0])*u,P[1]+W*(v-.5)+(.004*nz((u*14,v*3,sd)) if u in (0,1) else 0),P[2]+.0016+.0007*fbm((u*9,v*3,sd),1.5,sd,3)),20,4,tape,smooth=70); return o
@D('box',512)
def _():
    side('y',-1,fr,sd=1); side('y',1,fr,sd=2); side('x',1,en,sd=3); side('x',-1,en,sd=4); box(2*X,2*Y,.004,(0,0,.002),bd,0); flap(0,-Y,'y',-1,2*X-.004,Y-.0012,0,bd,5,z=Z-.002,both=False); flap(0,Y,'y',1,2*X-.006,Y-.0022,1.6,bd,6,z=Z-.002,both=False); [box(.0045,2*Y-.01,.006,(s*(X-.004),0,Z-.004),fluty,0) for s in (-1,1)]
    strip_((-X-.001,.0,Z+.0045,X+.001),.052,7); [grid(lambda u,v,s=s:(s*(X+.0020+.0055*math.sin(3.1416*(.5+(v-.5)*.16))*math.sin((Z-.085*u)/Z*3.1416)),(v-.5)*.052+(.004*nz((v*8,s,2)) if u==1 else 0),Z+.004-.085*u),6,4,tape,smooth=70,two=.0003) for s in (-1,1)]
@D('box_open',512)
def _():
    side('y',-1,fr,sd=1); side('y',1,fr,sd=2); side('x',1,en,sd=3); side('x',-1,en,sd=4); box(2*X,2*Y,.004,(0,0,.002),bd,0); [side(ax,s,inn,o=T_,sd=sd,flip=True) for ax,s,sd in (('y',-1,1),('y',1,2),('x',1,3),('x',-1,4))]; box(2*X-.012,2*Y-.012,.002,(0,0,.0065),inn,0); box(2*X-.02,.006,.0012,(0,0,.0082),darkm,0)
    [box(2*X-.004,T_,.0012,(0,s*(Y-T_/2),Z),flute,0) for s in (-1,1)]; [box(T_,2*Y-.004,.0012,(s*(X-T_/2),0,Z),fluty,0) for s in (-1,1)]
    flap(0,-Y,'y',-1,2*X-.006,Y-.003,226,bd,5,.016); flap(0,Y,'y',1,2*X-.006,Y-.003,152,bd,6,.014); flap(X,0,'x',1,2*Y-.008,Y-.004,205,bd,7,.012); flap(-X,0,'x',-1,2*Y-.008,Y-.004,118,bd,8,.018)
    a=math.radians(152); grid(lambda u,v:(-X*.92+2*X*.90*u,Y+.0+(-( (Y-.030+.036*v+(.006*nz((u*22,0,3)) if v==1 else 0))*math.cos(a)))+.0045*math.sin(a)*1.3,Z+(Y-.030+.036*v)*math.sin(a)-.0068*math.cos(a)*1.0+.001),24,3,tape,smooth=70,two=.0003)
t_=open(HERE+'/make_items2.py').read(); exec(t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):],globals())
