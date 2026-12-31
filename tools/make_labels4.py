"""Printed things of the fifteen foods and the twelve finds. All brands are made up.  python3 tools/make_labels4.py"""
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); s=open(H+'/make_labels.py').read(); sys.argv=['x']; exec(s[:s.index('def save(im')]+s[s.index('def save(im'):].split('\n')[0],globals()); r=np.random.default_rng(41); BUN,LOB,RIG,BNG,RUS='bungee','lobster','righteous','bangers','russo-one'
def ell(d,x,y,a,b,**k): d.ellipse([x-a,y-b,x+a,y+b],**k)
# bread bag: along the loaf
im=paper(1024,512,(232,224,204)); d=ImageDraw.Draw(im); [d.rectangle([i*128,0,i*128+64,512],fill=(190,64,44)) for i in range(8)]; ell(d,512,256,360,190,fill=(246,238,216),outline=(40,58,92),width=14); fit(d,512,190,'Dunmoor',LOB,430,(190,64,44)); T(d,512,310,'SOFT WHITE BREAD',OSB,60,(40,58,92)); T(d,512,376,'12 SLICES',BCB,46,(40,58,92)); save(im,'bread')
# noodle cup, round
im=paper(1536,512,(240,232,214)); d=ImageDraw.Draw(im); d.rectangle([0,0,1536,70],fill=(196,44,34)); d.rectangle([0,430,1536,512],fill=(196,44,34))
for cx in (400,1168):
    [d.arc([cx-250+i*10,150+i*5,cx+250-i*10,430-i*5],200,340,fill=(222,170,70),width=9) for i in range(0,16,2)]; fit(d,cx,170,'QUIKO',BNG,430,(196,44,34)); T(d,cx,300,'CUP NOODLES',OSB,66,(48,40,34)); T(d,cx,370,'CHICKEN STYLE',BCB,50,(60,96,60)); T(d,cx,36,'ADD HOT WATER  ·  OR DO NOT',BCB,38,(246,238,216))
save(im,'noodles')
im=paper(512,512,(226,220,206)); d=ImageDraw.Draw(im); ell(d,256,256,250,250,fill=(196,44,34)); ell(d,256,256,214,214,fill=(238,230,212)); fit(d,256,210,'QUIKO',BNG,300,(196,44,34)); T(d,256,310,'LIFT HERE',OSB,48,(48,40,34)); save(im,'noodle_lid')
# two more tins
for n,c,c2,a,b,pic in (('tuna',(34,74,112),(236,232,214),'TUNA','IN WATER',(214,170,140)),('ravioli',(168,44,30),(246,230,186),'RAVIOLI','IN MEAT SAUCE',(214,120,56))):
    im=paper(1536,512,c2); d=ImageDraw.Draw(im); d.rectangle([0,0,1536,150],fill=c); d.rectangle([0,150,1536,164],fill=(206,170,80)); d.rectangle([0,470,1536,512],fill=c)
    for cx in (400,1168):
        fit(d,cx,76,'MARLOWE',SLAB,470,c2)
        if n=='tuna': d.polygon([(cx-190,320),(cx-60,240),(cx+90,250),(cx+170,320),(cx+250,250),(cx+236,320),(cx+250,392),(cx+170,330),(cx+90,392),(cx-60,400)],fill=(90,130,160),outline=c,width=5); ell(d,cx-120,306,10,10,fill=(20,20,20))
        else:
            ell(d,cx,328,190,112,fill=(250,246,232)); ell(d,cx,328,166,96,fill=pic)
            for q in range(13): x,y=cx+r.normal()*70,328+r.normal()*36; d.rounded_rectangle([x-30,y-22,x+30,y+22],8,fill=(240,200,120),outline=(190,130,60),width=4)
        T(d,cx,192,a,OSB,56,c); T(d,cx,448,b,BCB,38,(60,50,40))
    small(d,690,190,190,10,22,(70,60,50)); bars(d,1440,240,70,120); save(im,'can_'+n)
# peanut butter, round
im=paper(1536,512,(92,52,26)); d=ImageDraw.Draw(im); d.rectangle([0,40,1536,472],fill=(228,164,58))
for cx in (400,1168):
    ell(d,cx,256,320,190,fill=(92,52,26)); ell(d,cx,256,300,172,fill=(246,226,170)); fit(d,cx,200,"Nutley's",PAC,420,(176,44,28)); T(d,cx,310,'PEANUT BUTTER',OSB,60,(92,52,26)); T(d,cx,370,'CRUNCHY',BCB,46,(176,44,28))
small(d,690,120,190,12,24,(92,52,26)); save(im,'pbutter')
# bags: jerky, pretzels
im=paper(768,1024,(38,32,28)); d=ImageDraw.Draw(im); d.polygon([(0,760),(180,560),(330,690),(520,480),(768,720),(768,1024),(0,1024)],fill=(104,38,24)); fit(d,384,200,'RIDGEBACK',LG,640,(226,190,120)); T(d,384,350,'BEEF JERKY',OSB,84,(214,70,40)); T(d,384,440,'SMOKED · PEPPERED',BCB,48,(226,214,190)); [d.rounded_rectangle([150+i*20,600+i*76,600+i*10,650+i*76],16,fill=(126,54,34),outline=(70,24,16),width=6) for i in range(3)]; T(d,384,950,'NET WT 3 OZ (85 g)',BCB,44,(226,190,120)); save(im,'jerky')
def pretz(d,x,y,z,c,w): d.arc([x-z,y-z*.9,x+z*.1,y+z*.5],60,330,fill=c,width=w); d.arc([x-z*.1,y-z*.9,x+z,y+z*.5],210,480,fill=c,width=w); d.arc([x-z*.8,y-z*.5,x+z*.8,y+z*.85],20,160,fill=c,width=w)
im=paper(768,1024,(40,86,78)); d=ImageDraw.Draw(im); d.rectangle([0,430,768,850],fill=(236,226,196)); fit(d,384,200,'TWISK',BUN,600,(244,206,96)); T(d,384,340,'SALTED PRETZELS',OSB,74,(240,232,210)); [pretz(d,190+i*190,560+(i%2)*110,86,(160,88,34),24) for i in range(3)]; T(d,384,930,'NET WT 5 OZ (142 g)',BCB,44,(240,232,210)); save(im,'pretzels')
# cereal box: front | side
im=paper(1024,1024,(46,50,116)); d=ImageDraw.Draw(im); [ell(d,int(r.integers(10,670)),int(r.integers(10,1010)),z,z,fill=(236,226,160)) for z in r.integers(2,6,70)]; ell(d,340,640,280,280,fill=(238,214,120)); [ell(d,340+x,640+y,z,z,fill=(220,192,96)) for x,y,z in ((-120,-90,46),(90,60,60),(-40,130,30),(130,-130,28))]; fit(d,340,150,'MOON',BUN,520,(250,214,80)); fit(d,340,310,'LOOPS',BUN,560,(240,96,70)); ell(d,290,600,20,30,fill=(46,50,116)); ell(d,390,600,20,30,fill=(46,50,116)); d.arc([250,600,430,740],20,160,fill=(46,50,116),width=16)
for q in range(16): x,y=int(r.integers(60,620)),int(r.integers(800,960)); ell(d,x,y,34,34,outline=[(240,96,70),(250,190,70),(120,190,120)][q%3],width=18)
T(d,340,992,'CEREAL THAT NEVER SETS',BCB,36,(250,240,210)); d.rectangle([680,0,1024,1024],fill=(240,96,70)); T(d,852,70,'NUTRITION',OSB,46,(250,240,210)); small(d,704,120,300,20,26,(250,240,210)); bars(d,760,800,190,130); save(im,'cereal')
# sandwich wedge, cheese, slippers' crest, perfume, blaster, yoyo, spirit level, radio, exit
im=paper(1024,512,(238,234,222)); d=ImageDraw.Draw(im); d.rectangle([0,0,1024,120],fill=(52,104,70)); T(d,512,60,'EGG & CRESS',OSB,76,(244,238,216)); T(d,512,210,'the good sandwich',PAC,74,(52,104,70)); T(d,512,330,'EAT WITHIN 48 HOURS OF NOW',BCB,50,(150,50,40)); bars(d,420,390,190,80); save(im,'sandw')
im=paper(512,512,(176,34,30)); d=ImageDraw.Draw(im); ell(d,256,256,240,240,outline=(238,206,110),width=12); fit(d,256,200,'VALE',SLAB,300,(238,206,110)); T(d,256,310,'WAXED CHEESE',OSB,50,(244,230,196)); save(im,'cheese')
im=paper(512,512,(104,24,36)); d=ImageDraw.Draw(im); T(d,256,250,'H',LOB,380,(222,180,96)); ell(d,256,256,220,220,outline=(222,180,96),width=16); im.save(f'{O}/slip.png')
im=paper(512,384,(236,226,200)); d=ImageDraw.Draw(im); d.rectangle([16,16,496,368],outline=(150,112,50),width=8); fit(d,256,130,'Personne',PAC,360,(60,44,40)); T(d,256,250,'EAU DE NUIT',OSW,52,(60,44,40)); T(d,256,318,'nobody will notice you',SE,28,(110,84,60)); im.save(f'{O}/perfume.png')
im=paper(1024,384,(20,150,150)); d=ImageDraw.Draw(im); d.polygon([(0,384),(260,0),(360,0),(100,384)],fill=(250,206,60)); d.polygon([(140,384),(400,0),(440,0),(180,384)],fill=(240,240,232)); fit(d,680,170,'FOAMO',RUS,480,(250,240,220)); T(d,680,300,'SIX SHOTS OF FUN',BCB,62,(250,206,60)); save(im,'foamo',.5)
im=paper(512,512,(214,40,44)); d=ImageDraw.Draw(im); [d.polygon([(256,256),(256+300*np.cos(a),256+300*np.sin(a)),(256+300*np.cos(a+.26),256+300*np.sin(a+.26))],fill=(250,206,60)) for a in np.arange(12)*.5236]; ell(d,256,256,120,120,fill=(30,60,130)); T(d,256,256,'YO',BUN,120,(250,240,220)); save(im,'yoyo',.5)
im=Image.new('RGB',(1024,192),(232,186,40)); d=ImageDraw.Draw(im); T(d,180,96,'TRUE-O',OSB,100,(36,34,30)); T(d,850,96,'30 CM',OSB,84,(36,34,30)); im.save(f'{O}/spirit.png')
im=Image.new('RGB',(1024,512),(224,212,176)); d=ImageDraw.Draw(im); d.rectangle([0,0,1024,512],outline=(120,90,50),width=18)
for i,(a,b) in enumerate(((150,'FM'),(300,'AM'),(450,''))):
    if b: T(d,70,a,b,OSB,70,(150,40,30)); d.line([(150,a+44),(970,a+44)],fill=(60,50,40),width=5); [d.line([(160+k*20,a+44),(160+k*20,a+(14 if k%5==0 else 28))],fill=(60,50,40),width=4) for k in range(41)]; [T(d,160+k*100,a-22,str(88+k*3 if i==0 else 54+k*14),BCB,48,(60,50,40)) for k in range(9)]
T(d,512,440,'HOLLOWAY  TRANSISTOR',OSB,60,(120,90,50)); d.line([(610,60),(610,370)],fill=(200,40,30),width=9); im.save(f'{O}/radio.png')
im=Image.new('RGB',(1024,512),(10,96,52)); d=ImageDraw.Draw(im); T(d,470,268,'EXIT',OSB,400,(214,255,224)); d.polygon([(860,150),(980,256),(860,362)],fill=(214,255,224)); im.save(f'{O}/exitl.png')
# the wet floor sign: a man on his way down
im=paper(700,1360,(236,196,24)); d=ImageDraw.Draw(im); K=(22,20,16); T(d,350,150,'CAUTION',OSB,176,K); d.rectangle([60,262,640,270],fill=K)
d.line([(350,330),(640,860),(60,860),(350,330)],fill=K,width=40,joint='curve'); [ell(d,x,y,20,20,fill=K) for x,y in ((350,330),(640,860),(60,860))]
J=lambda x,y:(350+(x-385)*.76,725+(y-690)*.76)
def limb(P,w): P=[J(*p) for p in P]; w=int(w*.80); d.line(P,fill=K,width=w,joint='curve'); [ell(d,x,y,w/2,w/2,fill=K) for x,y in P]
ell(d,*J(276,560),29,29,fill=K); limb([(318,606),(396,716)],52); limb([(326,612),(300,690),(238,716)],22); limb([(330,606),(404,592),(452,546)],22); limb([(396,716),(470,690),(540,718)],28); limb([(394,722),(452,762),(496,806)],28); [d.arc([206-k*13,690-k*8,290,794+k*6],120,190,fill=K,width=9) for k in (0,2)]; [d.line([(150+k*95,823),(205+k*95,823)],fill=K,width=10) for k in range(5)] if 0 else None
T(d,350,1000,'WET',OSB,190,K); T(d,350,1190,'FLOOR',OSB,190,K); save(im,'wet2')
