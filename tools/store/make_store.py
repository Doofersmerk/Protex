import numpy as np; from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT='/home/claude/store/'; F='/tmp/anton.ttf'; rng=np.random.default_rng(7)
def grade(im):
    a=np.asarray(im.convert('RGB')).astype('f4')/255; h,w=a.shape[:2]; lin=a**2.2; L=lin.mean(2,keepdims=True)
    br=np.clip((a.min(2)-.80)/.15,0,1)[...,None]*lin; g=np.zeros_like(lin)
    for r,k in ((h/160,.55),(h/45,.50),(h/14,.40)): g+=np.asarray(Image.fromarray((np.clip(br,0,1)*255).astype('u1')).resize((w//4,h//4)).filter(ImageFilter.GaussianBlur(r/4)).resize((w,h),Image.BICUBIC)).astype('f4')/255*k
    c=np.clip(lin,0,None)**1.95*np.array([1.02,.88,.42])*.66; c=np.where(br>0,np.maximum(c,br*np.array([1,.97,.84])),c); c+=g*np.array([1,.90,.58])*.9
    y,x=np.mgrid[0:h,0:w]; u=(x/w-.5)*2; v=(y/h-.5)*2; vg=np.clip(1-.78*np.clip(np.sqrt((u*.86)**2+(v*.92)**2)-.28,0,None)**1.35,.10,1); lo=np.clip(1-.62*np.clip(v+.05,0,1),.32,1); c*=(vg*lo)[...,None]
    c=c/(1+.22*c); o=np.clip(c,0,1)**(1/2.2); o+=rng.normal(0,.011,(h,w,1)); return Image.fromarray((np.clip(o,0,1)*255).astype('u1'))
def title(W,H,width,cx=.5,cy=.5,S=2,gap=.075):
    f=ImageFont.truetype(F,400); rows=[]
    for t in ('HOLLOW','REALITY'):
        b=f.getbbox(t); m=Image.new('L',(b[2]-b[0]+8,b[3]-b[1]+8),0); d=ImageDraw.Draw(m); d.text((4-b[0],4-b[1]),t,font=f,fill=255,stroke_width=3,stroke_fill=255); m=m.crop(m.getbbox()); rows.append(m)
    TW=int(width*W); hh=int(TW*.245); L=[m.resize((TW,hh),Image.LANCZOS) for m in rows]; g=int(hh*gap); T=Image.new('L',(TW,hh*2+g),0); T.paste(L[0],(0,0)); T.paste(L[1],(0,hh+g)); a=np.asarray(T).astype('f4')/255; h,w=a.shape
    n=lambda s,sd: np.asarray(Image.fromarray((np.random.default_rng(sd).random((max(2,int(h/s)),max(2,int(w/s))))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255
    q=n(TW/420,3)*.55+n(TW/150,4)*.45; area=n(TW/7,5); wear=np.clip((q-(.93-.10*np.clip(area-.55,0,1)*2.2))/.04,0,1); a*=1-wear*.92
    big=Image.new('L',(W,H),0); big.paste(Image.fromarray((a*255).astype('u1')),(int(W*cx-w/2),int(H*cy-h/2))); return big
def put(bg,W,H,width,name,cy=.5):
    m=title(W,H,width,cy=cy); a=np.asarray(bg).astype('f4')/255; sh=np.asarray(m.filter(ImageFilter.GaussianBlur(H/70))).astype('f4')[...,None]/255; gl=np.asarray(m.filter(ImageFilter.GaussianBlur(H/260))).astype('f4')[...,None]/255; a=a*(1-.42*sh); k=np.asarray(m).astype('f4')[...,None]/255; a=np.clip(a+gl*(1-k)*.10*np.array([1,.95,.75]),0,1); a=a*(1-k*.965)+np.array([.965,.955,.925])*k*.965; im=Image.fromarray((np.clip(a,0,1)*255).astype('u1')); im.save(OUT+name); print(name,im.size,im.mode)
land=grade(Image.open('/tmp/store_land0.png')); hero=grade(Image.open('/tmp/store_hero0.png'))
put(land,2560,1440,.50,'cover-landscape-2560x1440.png'); put(hero,3000,900,.36,'hero-3000x900.png')
import os
def crop(im,W,H,cx=.5,z=1.): w,h=im.size; k=min(w/W,h/H)/z; cw,ch=W*k,H*k; x=min(max(0,w*cx-cw/2),w-cw); return im.resize((W,H),Image.LANCZOS,box=(x,(h-ch)/2,x+cw,(h+ch)/2))
sq=grade(Image.open('/tmp/store_sq0.png')) if os.path.exists('/tmp/store_sq0.png') else crop(land,1440,1440,.52); po=grade(Image.open('/tmp/store_po0.png')) if os.path.exists('/tmp/store_po0.png') else crop(land,1008,1440,.54)
put(sq,1440,1440,.68,'cover-square-1440x1440.png'); put(po,1008,1440,.80,'cover-portrait-1008x1440.png'); put(crop(hero,1080,360),1080,360,.46,'mini-landscape-1080x360.png')
ic=crop(sq,512,512); put(ic,512,512,.80,'icon-512x512.png')
m=title(4000,2200,.94); bb=m.getbbox(); m=m.crop((bb[0]-40,bb[1]-40,bb[2]+40,bb[3]+40)); o=Image.new('RGBA',m.size,(247,244,236,255)); o.putalpha(m)
if o.size[1]>1440: o=o.resize((int(o.size[0]*1440/o.size[1]),1440),Image.LANCZOS)
o.save(OUT+'logo-transparent.png'); print('logo',o.size)
ic5=crop(sq,512,512); put(ic5,512,512,.60,'../hollow/icon-512-maskable.png'); a=Image.open(OUT+'icon-512x512.png'); a.save('/home/claude/hollow/icon-512.png'); a.resize((192,192),Image.LANCZOS).save('/home/claude/hollow/icon-192.png')
