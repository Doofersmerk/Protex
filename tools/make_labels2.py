"""More printed and stamped things for make_items.py.  python3 tools/make_labels2.py"""
import os,sys,re; H=os.path.dirname(os.path.abspath(__file__)); s=open(H+'/make_labels.py').read(); sys.argv=['x']; exec(s[:s.index('def save(im')]+s[s.index('def save(im'):].split('\n')[0],globals()); g=np.random.default_rng(5)
from PIL import ImageOps
def arc_text(im,s,font,size,cx,cy,rad,a0,step,fill,inner=False):
    for i,ch in enumerate(s):
        a=a0+i*step; t=Image.new('L',(size*2,size*2),0); ImageDraw.Draw(t).text((size,size),ch,font=f(font,size),fill=255,anchor='mm'); t=t.rotate((-a if not inner else -a+180),resample=Image.BICUBIC); x=cx+rad*np.sin(np.radians(a)); y=cy-rad*np.cos(np.radians(a)); im.paste(Image.new('L',t.size,fill),(int(x-size),int(y-size)),t)
# coin: heights. One side a door standing open, the other a lamp panel
for n in ('coin_a','coin_b'):
    im=Image.new('L',(512,512),70); d=ImageDraw.Draw(im); d.ellipse([4,4,508,508],fill=210); d.ellipse([26,26,486,486],fill=92)
    if n=='coin_a': d.rectangle([186,120,326,392],fill=150); d.rectangle([200,134,312,392],fill=60); d.polygon([(200,134),(282,158),(282,414),(200,392)],fill=205); d.ellipse([262,276,274,288],fill=90); d.rectangle([110,392,402,400],fill=170); arc_text(im,'NO WAY BACK','oswald-700',44,256,256,196,-68,13.6,220); T(d,256,440,'1974','oswald-700',46,220)
    else: d.polygon([(150,190),(362,190),(400,300),(112,300)],fill=200); [d.line([(150+212*i/3,190),(112+288*i/3,300)],fill=100,width=6) for i in range(4)]; [d.line([(256,310),(256+x,390)],fill=150,width=5) for x in range(-120,121,40)]; arc_text(im,'QUARTER DOLLAR','oswald-700',42,256,256,196,-78,12,220); arc_text(im,'LEVEL 0','oswald-700',40,256,256,196,218,-12.5,220,True)
    im.filter(ImageFilter.GaussianBlur(2.2)).convert('RGB').save(f'{O}/{n}.png')
# stamps and prints on wood, laid over the grain (white = nothing)
im=Image.new('RGB',(2048,300),(255,255,255)); d=ImageDraw.Draw(im); [ (T(d,x,120,'S-P-F  STUD','oswald-700',92,(120,52,44)),T(d,x,216,'KD-HT   MILL 000','barlow-condensed-700',66,(120,52,44)),d.rectangle([x-250,50,x+250,262],outline=(120,52,44),width=7)) for x in (560,1650)]; a=np.asarray(im).astype(float); m=np.asarray(Image.fromarray((g.random((75,512))*255).astype('uint8')).resize((2048,300),Image.BICUBIC)).astype(float)/255; a=255-(255-a)*np.clip(m*1.9-.35,0,1)[...,None]; Image.fromarray(a.astype('uint8')).save(f'{O}/stamp.png')
im=paper(2048,128,(214,158,44)); d=ImageDraw.Draw(im); T(d,1240,64,'MERIDIAN  333','oswald-700',84,(58,74,44)); T(d,1800,64,'No. 2','alfa-slab-one-400',84,(58,74,44)); im.save(f'{O}/pencil.png')
# a torn page somebody wrote on, and the folded plan
im=paper(768,1000,(232,226,204)); d=ImageDraw.Draw(im); [d.line([(0,y),(768,y)],fill=(150,176,204),width=2) for y in range(120,1000,46)]; d.line([(100,0),(100,1000)],fill=(212,120,110),width=3); L=['the hum stops','if you stand','still long','enough.','','it starts again','','DO NOT count','the lamps']
[T(d,124+g.integers(0,14),104+i*92,s_,HW,96,(48,52,92),'lm') for i,s_ in enumerate(L)]; [d.ellipse([24,y,58,y+34],fill=(120,112,92)) for y in (130,480,830)]; im=im.convert('RGB'); a=np.asarray(im).astype(float)
def creased(a,xs,ys,k=.80):
    h,w=a.shape[:2]; X,Y=np.meshgrid(np.arange(w),np.arange(h)); s_=np.ones((h,w)); wob=6*np.sin(Y/90.)+4*np.sin(Y/33.); wob2=6*np.sin(X/80.)+4*np.sin(X/37.)
    for x in xs: q=np.abs(X-x-wob); s_*=1-(1-k)*np.exp(-(q/5)**2)-(.07)*np.exp(-(q/38)**2)
    for y in ys: q=np.abs(Y-y-wob2); s_*=1-(1-k)*np.exp(-(q/5)**2)-(.07)*np.exp(-(q/38)**2)
    return np.clip(a*s_[...,None],0,255)
Image.fromarray(creased(a,[384],[340,670]).astype('uint8')).save(f'{O}/notep_.png'); age(Image.open(f'{O}/notep_.png'),1.).save(f'{O}/notep.png')
im=Image.open(f'{O}/plan1.png').convert('RGB'); d=ImageDraw.Draw(im); [d.ellipse([600-r_,640-r_,600+r_,640+r_],outline=(150,112,64),width=3) for r_ in (112,115,119)]; T(d,250,480,'water',HW,60,(44,52,84)); T(d,690,150,'no doors here',HW,52,(44,52,84)); T(d,650,470,'?',HW,110,(160,40,30)); d.line([(480,480),(560,560),(700,520)],fill=(160,40,30),width=5); Image.fromarray(creased(np.asarray(im).astype(float),[225,450,675],[300,600],.74).astype('uint8')).save(f'{O}/map2.png')
# insulation backing, battery, torch, camera
im=paper(1024,768,(176,146,100)); d=ImageDraw.Draw(im); [ (T(d,512,120+i*260,'R-11  KRAFT FACED','oswald-700',84,(96,44,40)),T(d,512,196+i*260,'THIS SIDE TOWARD LIVING SPACE','barlow-condensed-700',50,(96,44,40))) for i in range(3)]; save(im,'kraft')
im=paper(1024,512,(30,30,32)); d=ImageDraw.Draw(im); d.rectangle([690,0,1024,512],fill=(188,110,44)); T(d,350,170,'KEYSTONE','alfa-slab-one-400',92,(226,214,180)); T(d,350,300,'HEAVY DUTY','oswald-700',76,(204,60,40)); T(d,350,400,'SIZE D   1.5 V','barlow-condensed-700',60,(226,214,180)); T(d,860,256,'+','oswald-700',220,(30,30,32)); save(im,'battery')
im=Image.new('RGB',(1024,256),(30,30,29)); d=ImageDraw.Draw(im); T(d,512,130,'WARDEN  2D','oswald-700',120,(206,196,164)); im.save(f'{O}/torch.png')
im=paper(1024,300,(38,37,35)); d=ImageDraw.Draw(im); [d.rectangle([0,60+i*36,1024,60+i*36+30],fill=c_) for i,c_ in enumerate(((176,54,38),(206,120,40),(212,178,66),(84,120,84),(56,88,120)))]; im.save(f'{O}/stripes.png')
im=Image.new('RGB',(1024,256),(214,226,150)); d=ImageDraw.Draw(im); T(d,512,100,'SAFETY LIGHT','oswald-700',104,(40,60,30)); T(d,512,196,'BEND · SNAP · SHAKE','barlow-condensed-700',64,(40,60,30)); im.save(f'{O}/glowl.png')
