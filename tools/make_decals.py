"""Marks on the walls, torn paper, soft shadows under furniture: one sheet of 8 x 4 pictures with alpha.  python3 tools/make_decals.py"""
import numpy as np, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage as ndi
F=os.environ.get('FONTS','/home/claude/work/f'); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','tex'); C=256; g=np.random.default_rng(41); sheet=np.zeros((4*C,8*C,4))
def n(s,o=3,sd=None): q=np.random.default_rng(sd) if sd is not None else g; a=sum(ndi.zoom(q.random((max(2,int(C/(s/2**i)))+2,)*2),(s/2**i),order=3)[:C,:C]/2**i for i in range(o) if s/2**i>=1.5); a-=a.min(); return a/a.max()
def put(i,j,a): sheet[j*C:(j+1)*C,i*C:(i+1)*C]=a
def ink(mask,col,rough=.55,soft=.6): m=ndi.gaussian_filter(mask,soft)*(np.clip((n(6)-.25)*3,0,1)*rough+1-rough); o=np.zeros((C,C,4)); o[...,:3]=np.array(col)/255; o[...,3]=m; return o
def text(s,font,size,col,rot=0,sp=0,rough=.6):
    im=Image.new('L',(C,C),0); d=ImageDraw.Draw(im); L=s.split('\n'); y=C/2-(len(L)-1)*size*.46
    for k,t in enumerate(L):
        f=ImageFont.truetype(f'{F}/{font}.ttf',size)
        while d.textlength(t,font=f)>C-24: f=ImageFont.truetype(f'{F}/{font}.ttf',f.size-2)
        d.text((C/2+g.normal()*4,y+k*size*.92),t,font=f,fill=255,anchor='mm')
    return ink(np.asarray(im.rotate(rot,Image.BICUBIC),float)/255,col,rough)
BLACK,PENC,RUST,PAINT=(34,30,24),(64,60,54),(120,44,30),(66,60,40)
for i,s in enumerate(['9','14','B-2','417','3','EAST','0 0 0','26']): put(i,0,text(s,'oswald-600' if i%3 else 'special-elite-400',[190,150,120,130,190,96,96,150][i],[PAINT,BLACK,PAINT,RUST][i%4],g.normal()*2))
def strokes(L,w,col,j=2.2):
    im=Image.new('L',(C*2,C*2),0); d=ImageDraw.Draw(im)
    for P in L:
        q=[]; 
        for a,b in zip(P,P[1:]): q+=[(a[0]+(b[0]-a[0])*t+g.normal()*j*.3,a[1]+(b[1]-a[1])*t+g.normal()*j*.3) for t in np.linspace(0,1,14)]
        d.line([(x*2,y*2) for x,y in q],fill=255,width=int(w*2),joint='curve')
    return ink(np.asarray(im.resize((C,C),Image.LANCZOS),float)/255,col,.75)
put(0,1,strokes([[(30,130),(220,122)],[(170,76),(222,122),(176,170)]],9,BLACK)); put(1,1,strokes([[(226,120),(34,132)],[(86,84),(34,132),(92,176)]],7,RUST)); put(2,1,strokes([[(128,226),(130,34)],[(84,86),(130,34),(172,84)]],9,PAINT)); put(3,1,strokes([[(50,50),(206,206)],[(204,46),(52,208)]],11,RUST)); put(4,1,strokes([[(128,34),(128,222)],[(60,92),(196,90)]],7,BLACK))
for i in range(3): put(5+i,1,strokes([s for r in range(2+i) for k in range(5 if r<1+i else 3) for s in [[(38+k*26+g.normal()*2,40+r*54),(38+k*26+g.normal()*3,78+r*54)] if k<4 else [(28,74+r*54),(132,46+r*54)]]]+[[(170+k*20,40+r*54),(170+k*20+g.normal()*3,78+r*54)] for r in range(1+i) for k in range(3)],4,PENC,1.4))
for i,s in enumerate(['i was\nhere','NOT THIS\nWAY','water\n3 rooms\nback','it is the\nsame room','DON’T\nLIE DOWN','marta?','listen','count the\nlamps']): put(i,2,text(s,'reenie-beanie-400' if i%2==0 else 'special-elite-400',[90,54,66,48,58,58,96,48][i],[PENC,BLACK,PENC,RUST][i%4],g.normal()*4,rough=.75))
for i in range(4):                                                         # wallpaper that came off: grey plaster, a curled edge with its shadow
    y,x=np.mgrid[0:C,0:C]/C-.5; a=n(120,4,60+i); r=np.hypot(x*(1.3 if i%2 else .8),y*(.75 if i%2 else 1.2))+(a-.5)*.42+np.clip(np.maximum(np.abs(x),np.abs(y))-.42,0,1)*5; m=np.clip((.30-r)*60,0,1); e=np.clip((.335-r)*50,0,1)-m; pl=n(40,5,80+i); o=np.zeros((C,C,4)); base=np.array([150,140,112])/255*(.72+.36*pl)[...,None]; crack=(np.abs(n(70,3,90+i)-.5)<.012)[...,None]; base=np.where(crack,base*.62,base); sh=np.clip((ndi.shift(r,(7,5),mode='nearest')-r)*6,0,1); o[...,:3]=base*m[...,None]*(1-.0*sh[...,None])+np.array([206,192,140])/255*e[...,None]; inner=np.clip((.30-ndi.shift(r,(8,6),mode='nearest'))*22,0,1); o[...,:3]=np.where(m[...,None]>0,o[...,:3]*(.42+.58*inner[...,None]),o[...,:3]); o[...,3]=np.clip(m+e,0,1); put(i,3,o)
y,x=np.mgrid[0:C,0:C]/C*2-1; d=np.hypot(np.maximum(np.abs(x)-.62,0),np.maximum(np.abs(y)-.62,0)); o=np.zeros((C,C,4)); o[...,3]=np.clip(1-d/.36,0,1)**1.7*.80; put(4,3,o); o=np.zeros((C,C,4)); o[...,3]=np.clip(1-np.hypot(x,y),0,1)**1.4*.75; put(5,3,o)
for i in (6,7): r=np.hypot(x,y)+(n(90,4,30+i)-.5)*.9; o=np.zeros((C,C,4)); o[...,:3]=np.array([70,48,24])/255; o[...,3]=np.clip((.72-r)*3,0,1)*.32+np.exp(-((r-.70)/.035)**2)*.45; put(i,3,o)
Image.fromarray((np.clip(sheet,0,1)*255).astype('uint8')).save(OUT+'/decals.png',optimize=True)
