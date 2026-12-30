"""Printed things: packets, tins, signs, notes. All brands are made up. Needs the fonts as .ttf in $FONTS (from @fontsource, OFL).  python3 tools/make_labels.py OUTDIR"""
import os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
F=os.environ.get('FONTS','/home/claude/work/f'); O=sys.argv[1] if len(sys.argv)>1 else '/home/claude/work/lab'; r=np.random.default_rng(12)
def f(n,s): return ImageFont.truetype(f'{F}/{n}.ttf',int(s))
SLAB,LG,SE,PAC,OSW,OSB,BC,BCB,CP,AN,ANB,HW,LCD='alfa-slab-one-400','league-gothic-400','special-elite-400','pacifico-400','oswald-400','oswald-700','barlow-condensed-400','barlow-condensed-700','courier-prime-400','archivo-narrow-400','archivo-narrow-700','reenie-beanie-400','share-tech-mono-400'
def T(d,x,y,s,font,size,fill,a='mm',**k): d.text((x,y),s,font=f(font,size),fill=fill,anchor=a,**k)
def fit(d,x,y,s,font,w,fill,a='mm',mx=999):
    z=10
    while z<mx and d.textlength(s,font=f(font,z+2))<w: z+=2
    T(d,x,y,s,font,z,fill,a); return z
def small(d,x,y,w,n,size,fill,font=BC,words=None):
    W=(words or 'NET WT KEEP IN A COOL DRY PLACE BEST BEFORE SEE BOTTOM INGREDIENTS WHEAT FLOUR SUGAR VEGETABLE OIL SALT MALT EXTRACT SOY LECITHIN NATURAL FLAVOR PACKED FOR DISTRIBUTION ONLY NOT FOR RESALE').split()
    q=int(r.integers(len(W)))
    for i in range(n):
        s=''
        while d.textlength(s+W[q%len(W)]+' ',font=f(font,size))<w: s+=W[q%len(W)]+' '; q+=1
        T(d,x,y+i*size*1.12,s,font,size,fill,'la')
def bars(d,x,y,w,h):
    d.rectangle([x-6,y-6,x+w+6,y+h+16],fill=(238,234,222)); p=x
    while p<x+w: q=int(r.integers(1,4)); d.rectangle([p,y,p+q,y+h],fill=(20,20,20)); p+=q+int(r.integers(1,5))
def age(im,k=1.0,yellow=(1.0,.97,.86)):
    a=np.asarray(im.convert('RGB'),float)/255; h,w,_=a.shape; g=np.random.default_rng(h*w)
    def n(s): z=Image.fromarray((g.random((max(2,h//s),max(2,w//s)))*255).astype('uint8')).resize((w,h),Image.BICUBIC); return np.asarray(z,float)/255
    v=.5*n(90)+.3*n(28)+.2*n(8); a=a*(.86+.2*v)[...,None]**k; a=a+(np.array([.55,.5,.38])-a)*(np.clip(n(5)*n(60)-.62,0,1)*1.1*k)[...,None]; a*=np.array(yellow); return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
def paper(w,h,c=(226,217,190)): return Image.new('RGB',(w,h),c)
def save(im,n,k=1.,y=(1.,.97,.86)): age(im,k,y).save(f'{O}/{n}.png')

# energy bar wrapper: front in the middle, crimped ends
im=paper(1024,512,(178,58,30)); d=ImageDraw.Draw(im); d.polygon([(0,300),(1024,190),(1024,512),(0,512)],fill=(44,38,34)); d.polygon([(0,286),(1024,176),(1024,196),(0,306)],fill=(236,196,88)); fit(d,512,140,'TRAILMATE',SLAB,760,(246,238,216)); T(d,512,330,'OAT & MOLASSES BAR',OSB,64,(236,196,88)); T(d,512,410,'QUICK ENERGY  ·  NET WT 2 OZ (57 g)',BCB,40,(226,217,196)); save(im,'bar')
# cracker box: front | side
im=paper(1024,1024,(232,216,170)); d=ImageDraw.Draw(im); d.rectangle([0,0,680,1024],fill=(38,70,104)); d.ellipse([60,250,620,810],fill=(238,226,190)); fit(d,340,120,"HOLLIS",SLAB,520,(240,230,200)); T(d,340,210,'SINCE 1951',OSW,34,(236,190,80))
for i in range(9):
    x,y=170+(i%3)*170+int(r.integers(-20,20)),380+(i//3)*150+int(r.integers(-16,16)); d.rounded_rectangle([x-66,y-66,x+66,y+66],10,fill=(206,160,84),outline=(160,112,50),width=5)
    for q in range(9): d.ellipse([x-46+(q%3)*46-5,y-46+(q//3)*46-5,x-46+(q%3)*46+5,y-46+(q//3)*46+5],fill=(150,104,48))
T(d,340,880,'SODA CRACKERS',OSB,70,(240,230,200)); T(d,340,960,'4 STACKS · 16 OZ (454 g)',BCB,40,(236,190,80)); T(d,852,60,'SODA CRACKERS',OSB,38,(38,70,104)); small(d,704,110,300,18,28,(60,58,50)); bars(d,760,760,190,130); save(im,'crackers')
# tins
for n,c,c2,a,b,pic in (('beans',(150,38,28),(240,222,170),'BAKED BEANS','IN TOMATO SAUCE',(196,110,50)),('peaches',(206,140,40),(250,236,196),'SLICED PEACHES','IN LIGHT SYRUP',(238,166,66)),('soup',(54,84,56),(236,228,196),'VEGETABLE SOUP','READY TO EAT',(210,120,60))):
    im=paper(1536,512,c2); d=ImageDraw.Draw(im); d.rectangle([0,0,1536,150],fill=c); d.rectangle([0,150,1536,164],fill=(206,170,80)); d.rectangle([0,470,1536,512],fill=c)
    for cx in (400,1168):
        fit(d,cx,76,'MARLOWE',SLAB,470,c2); d.ellipse([cx-190,215,cx+190,440],fill=(250,246,232)); d.ellipse([cx-168,230,cx+168,425],fill=pic)
        for q in range(46):
            x,y=cx+r.normal()*70,328+r.normal()*40
            if n=='peaches': d.chord([x-46,y-20,x+46,y+24],20,190,fill=(248,186,84),outline=(214,130,40),width=3)
            else: d.ellipse([x-17,y-11,x+17,y+11],fill=tuple(int(v*(.75+.4*r.random())) for v in ((190,104,60) if n=='beans' else [(210,90,40),(120,150,60),(230,190,90)][q%3])))
        T(d,cx,190,a,OSB,46,c); T(d,cx,456,b+' · 15 OZ',BCB,28,(60,50,40))
    small(d,690,190,190,10,22,(70,60,50)); bars(d,1440,240,70,120); save(im,'can_'+n)
# dried fruit bag, cookies, crisps
im=paper(768,1024,(98,66,42)); d=ImageDraw.Draw(im); d.rounded_rectangle([90,470,678,860],40,fill=(170,110,60))
for q in range(120): x,y=int(r.integers(110,650)),int(r.integers(490,840)); s=int(r.integers(18,34)); d.ellipse([x-s,y-s*.6,x+s,y+s*.6],fill=tuple(int(v*(.6+.5*r.random())) for v in [(196,110,40),(120,50,40),(150,90,40)][q%3]),outline=(70,36,20))
fit(d,384,180,'Orchard',PAC,560,(242,224,178)); T(d,384,330,'DRIED APRICOTS & RAISINS',OSB,50,(236,180,80)); T(d,384,930,'NET WT 6 OZ (170 g)',BCB,40,(242,224,178)); save(im,'fruit')
im=paper(1024,512,(116,28,44)); d=ImageDraw.Draw(im); d.rectangle([0,380,1024,400],fill=(230,200,130)); fit(d,360,150,'Nana Dell’s',PAC,560,(248,234,200)); T(d,360,300,'BUTTER COOKIES',OSB,66,(230,200,130)); T(d,360,450,'18 COOKIES · 9 OZ',BCB,40,(248,234,200))
for i in range(3): x=760+i*70; y=200+i*40; d.ellipse([x-90,y-90,x+90,y+90],fill=(212,164,88),outline=(168,116,50),width=8); [d.ellipse([x+np.cos(q)*50-7,y+np.sin(q)*50-7,x+np.cos(q)*50+7,y+np.sin(q)*50+7],fill=(160,108,48)) for q in np.arange(0,6.28,.9)]
save(im,'cookies')
im=paper(768,1024,(222,168,40)); d=ImageDraw.Draw(im)
for i in range(14): d.polygon([(384,520),(384+1200*np.cos(i*.4488),520+1200*np.sin(i*.4488)),(384+1200*np.cos(i*.4488+.22),520+1200*np.sin(i*.4488+.22))],fill=(232,186,70))
fit(d,384,240,'KRINK',SLAB,600,(170,30,24)); T(d,384,360,'SALTED CORN CRISPS',OSB,56,(60,40,20))
for q in range(26): x,y=384+r.normal()*130,650+r.normal()*80; a=r.random()*6.28; d.polygon([(x+80*np.cos(a+k*2.09),y+60*np.sin(a+k*2.09)) for k in range(3)],fill=(214,140,30),outline=(160,90,20))
T(d,384,930,'1.5 OZ (42 g)',BCB,44,(60,40,20)); save(im,'crisps')
# water, almond water, jug
im=paper(1024,320,(214,228,232)); d=ImageDraw.Draw(im); d.polygon([(0,320),(0,230)]+[(x,230+26*np.sin(x/80)+12*np.sin(x/31)) for x in range(0,1024,8)]+[(1024,230),(1024,320)],fill=(70,128,164)); fit(d,300,110,'Clearfield',PAC,440,(36,84,124)); T(d,300,208,'DRINKING WATER',OSB,38,(36,84,124)); T(d,300,286,'16.9 FL OZ (500 mL)',BCB,30,(236,242,242)); small(d,620,30,250,7,24,(60,90,110)); bars(d,890,40,100,120); save(im,'water',.7,(1.,.985,.93))
im=paper(1024,420,(232,220,186)); d=ImageDraw.Draw(im); d.rectangle([14,14,1010,406],outline=(120,84,40),width=5); d.rectangle([26,26,998,394],outline=(120,84,40),width=2); T(d,512,120,'ALMOND',LG,150,(92,58,26)); T(d,512,250,'WATER',LG,150,(92,58,26)); T(d,512,344,'12 FL OZ',OSW,36,(120,84,40))
for sx in (-1,1):
    for q in range(5): x=512+sx*(270+q*42); y=200+((q*37)%60-30); d.ellipse([x-24,y-40,x+24,y+40],fill=(176,122,62),outline=(110,72,34),width=4); [d.line([(x+k,y-30+abs(k)),(x+k*1.2,y+30-abs(k))],fill=(130,86,40),width=2) for k in (-9,0,9)]
save(im,'almond')
im=paper(1024,360,(226,226,214)); d=ImageDraw.Draw(im); d.rectangle([0,0,1024,70],fill=(28,64,96)); T(d,512,36,'EMERGENCY SUPPLY',OSB,48,(226,226,214)); T(d,512,170,'DRINKING WATER',LG,150,(28,64,96)); T(d,512,300,'1 GALLON (3.78 L)  ·  DO NOT STORE NEAR SOLVENTS',BCB,40,(40,50,60)); save(im,'jug')
# plain silver tin from here: only a number
im=paper(1024,400,(188,186,176)); d=ImageDraw.Draw(im); T(d,512,170,'RATION',CP,120,(40,38,34)); T(d,512,290,'0 0 0 0 0',CP,70,(40,38,34)); save(im,'ration',.6)
# bandage tin, pencil side, notebook cover, compass card
im=paper(768,512,(228,224,208)); d=ImageDraw.Draw(im); d.rectangle([0,0,768,130],fill=(170,34,30)); T(d,384,66,'STERLING FIRST AID',OSB,64,(238,232,214)); d.rectangle([344,190,424,400],fill=(170,34,30)); d.rectangle([279,255,489,335],fill=(170,34,30)); T(d,384,456,'GAUZE · TAPE · 6 PADS',BCB,44,(60,56,50)); save(im,'aid')
im=paper(700,1000,(28,30,30)); g=np.random.default_rng(4); a=np.asarray(im,float); m=g.random((1000,700)); m=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.6)),float)/255; a=a+(np.where(m>.55,1,0)*190)[...,None]; im=Image.fromarray(a.clip(0,255).astype('uint8')); d=ImageDraw.Draw(im); d.rectangle([150,250,550,520],fill=(232,226,206),outline=(20,20,20),width=6); T(d,350,320,'COMPOSITION',OSB,50,(24,24,24)); T(d,350,376,'100 SHEETS · WIDE RULED',BCB,28,(24,24,24)); [d.line([(190,430+i*38),(510,430+i*38)],fill=(90,90,90),width=2) for i in range(2)]; save(im,'notebook',.8)
im=Image.new('RGB',(512,512),(224,216,192)); d=ImageDraw.Draw(im); d.ellipse([20,20,492,492],outline=(30,28,24),width=5)
for i in range(72): a=i*np.pi/36; k=200 if i%6 else 180; d.line([(256+228*np.cos(a),256+228*np.sin(a)),(256+k*np.cos(a),256+k*np.sin(a))],fill=(30,28,24),width=3 if i%6 else 6)
for s,x,y in (('N',256,98),('E',414,256),('S',256,414),('W',98,256)): T(d,x,y,s,SLAB,62,(150,30,24) if s=='N' else (30,28,24))
save(im,'compass',.5)
# vending machine front: product lines behind glass, header; button plate
im=paper(1024,1536,(30,28,26)); d=ImageDraw.Draw(im); d.rectangle([0,0,1024,190],fill=(150,34,26)); fit(d,512,95,'Snack Time',PAC,620,(244,226,176))
labs=['bar','cookies','crisps','fruit','crackers']
for row in range(6):
    y=220+row*200; d.rectangle([30,y,740,y+180],fill=(52,46,34)); d.rectangle([30,y+160,740,y+180],fill=(150,146,130))
    for c in range(7):
        x=44+c*100
        if r.random()<.30: q=Image.open(f'{O}/{labs[int(r.integers(5))]}.png').resize((84,int(110+30*r.random()))); im.paste(q,(x,y+160-q.size[1]))
        for k in range(4): d.arc([x+4+k*5,y+60+k*14,x+80-k*5,y+150+k*6],180,360,fill=(96,92,80),width=3)
        d.rectangle([x+18,y+162,x+66,y+179],fill=(232,226,200)); T(d,x+42,y+171,'ABCDEF'[row]+str(c+1),ANB,16,(20,20,20))
d.rectangle([770,220,1004,1420],fill=(96,92,84)); d.rectangle([800,260,974,340],fill=(16,26,18)); T(d,887,300,'EXACT CHANGE',LCD,24,(90,190,110)); d.rectangle([800,620,974,700],fill=(18,18,18)); d.rectangle([872,640,902,680],fill=(60,60,58)); T(d,887,730,'COINS',ANB,30,(232,226,200)); T(d,887,1100,'NO REFUNDS',ANB,26,(232,226,200)); T(d,887,1140,'CALL 1-555-0100',AN,24,(232,226,200)); save(im,'vending')
# signs
im=paper(768,1024,(222,196,40)); d=ImageDraw.Draw(im); T(d,384,150,'CAUTION',OSB,150,(24,22,18)); d.polygon([(384,300),(620,700),(148,700)],outline=(24,22,18),width=22); d.ellipse([350,390,410,450],fill=(24,22,18)); d.line([(375,460),(410,560),(480,640)],fill=(24,22,18),width=30); d.line([(400,540),(330,650)],fill=(24,22,18),width=28); d.line([(385,480),(470,500)],fill=(24,22,18),width=22); T(d,384,830,'WET FLOOR',OSB,130,(24,22,18)); save(im,'wet')
im=paper(1024,440,(36,92,60)); d=ImageDraw.Draw(im); T(d,512,222,'EXIT',OSB,360,(232,236,220)); save(im,'exit')
im=paper(768,900,(196,194,180)); d=ImageDraw.Draw(im); d.rectangle([20,20,748,880],outline=(60,60,56),width=8); d.polygon([(384,90),(540,350),(228,350)],fill=(222,186,30),outline=(20,20,20),width=10); d.polygon([(396,140),(350,240),(384,240),(364,320),(426,210),(390,210)],fill=(20,20,20)); T(d,384,440,'DANGER',OSB,120,(170,30,24)); T(d,384,560,'480 VOLTS',OSB,90,(24,24,24)); T(d,384,690,'PANEL LP-0 / SECTION 9',BCB,50,(24,24,24)); T(d,384,770,'AUTHORIZED PERSONNEL ONLY',BCB,44,(24,24,24)); save(im,'danger')
# clock face, breaker directory, map
im=Image.new('RGB',(512,512),(232,228,212)); d=ImageDraw.Draw(im)
for i in range(60): a=i*np.pi/30; k=226 if i%5 else 208; d.line([(256+240*np.cos(a),256+240*np.sin(a)),(256+k*np.cos(a),256+k*np.sin(a))],fill=(24,24,24),width=3 if i%5 else 8)
for h in range(1,13): a=h*np.pi/6-np.pi/2; T(d,256+178*np.cos(a),256+178*np.sin(a),str(h),OSB,52,(24,24,24))
save(im,'clock',.7)
for i in range(3):                                                                                     # floor plans drawn by somebody who tried
    g=np.random.default_rng(70+i); im=paper(900,900,(218,208,176)); d=ImageDraw.Draw(im); [d.line([(k*45,0),(k*45,900)],fill=(188,196,184),width=1) for k in range(21)]; [d.line([(0,k*45),(900,k*45)],fill=(188,196,184),width=1) for k in range(21)]; x,y=450,450
    for k in range(46):
        w,h=int(g.integers(1,4))*45,int(g.integers(1,4))*45; j=lambda:int(g.integers(-4,5)); p=[(x+j(),y+j()),(x+w+j(),y+j()),(x+w+j(),y+h+j()),(x+j(),y+h+j()),(x+j(),y+j())]
        if all(30<q<870 for v in p for q in v): d.line(p,fill=(44,52,84),width=4)
        x=int(np.clip(x+g.integers(-3,4)*45,60,780)); y=int(np.clip(y+g.integers(-3,4)*45,60,780))
    T(d,450,860,['it does not close','I was here twice','no outside wall'][i],HW,70,(44,52,84)); d.ellipse([430,430,480,480],outline=(160,36,28),width=6); im=im.rotate(0); save(im,f'plan{i}',1.1)
print(len(os.listdir(O)),'labels')
