"""Pictures of the ARCADE: twelve made up games (side art, marquees, screens), posters, neon signs, two black light carpets, two murals.  python3 tools/make_arcade_tex.py [part,part]   then make_astc.py arc_*"""
import os,sys,math,random,numpy as np; from PIL import Image,ImageDraw,ImageFilter,ImageFont,ImageChops,ImageEnhance; from scipy.ndimage import gaussian_filter
H=os.path.dirname(os.path.abspath(__file__)); O=H+'/../public/tex/'; F=os.environ.get('FONTS','/home/claude/work/f')+'/'; PARTS=sys.argv[1].split(',') if len(sys.argv)>1 else ['art','scr','sign','car','mur']; ft=lambda n,s:ImageFont.truetype(F+n+'.ttf',s); pi=math.pi
def lerp(a,b,t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
def grad(w,h,*st): # colours from top to bottom
    a=np.zeros((h,w,3)); ys=np.linspace(0,1,h); P=np.linspace(0,1,len(st)); 
    for i in range(3): a[...,i]=np.interp(ys,P,[s[i] for s in st])[:,None]
    return Image.fromarray(a.astype('u1'))
def bez(P,n=14): # smooth closed line through the points
    o=[]; m=len(P)
    for i in range(m):
        p0,p1,p2,p3=[np.array(P[(i+k-1)%m],float) for k in range(4)]
        for t in np.linspace(0,1,n,endpoint=False): o.append(tuple(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3)))
    return o
def curve(P,n=14): Q=[P[0]]+list(P)+[P[-1]]; o=[]; [o.extend(tuple(.5*((2*np.array(Q[i+1]))+(-np.array(Q[i])+np.array(Q[i+2]))*t+(2*np.array(Q[i])-5*np.array(Q[i+1])+4*np.array(Q[i+2])-np.array(Q[i+3]))*t*t+(-np.array(Q[i])+3*np.array(Q[i+1])-3*np.array(Q[i+2])+np.array(Q[i+3]))*t**3)) for t in np.linspace(0,1,n,endpoint=False)) for i in range(len(Q)-3)]; return o+[tuple(P[-1])]
INK=(14,8,24)
class C: # a sheet to paint on, twice as large as it will be
    def __init__(s,w,h,bg): s.w,s.h=w,h; s.im=bg if isinstance(bg,Image.Image) else Image.new('RGB',(w,h),bg); s.d=ImageDraw.Draw(s.im)
    def p(s,P,c,o=INK,w=9): s.d.polygon(P,fill=c); o and s.d.line(list(P)+[P[0],P[1]],fill=o,width=w,joint='curve')
    def b(s,P,c,o=INK,w=9): s.p(bez(P),c,o,w)
    def l(s,P,c,w): s.d.line(P,fill=c,width=w,joint='curve'); [s.d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=c) for x,y in (P[0],P[-1])]
    def e(s,x,y,rx,ry,c,o=INK,w=9): s.d.ellipse((x-rx,y-ry,x+rx,y+ry),fill=c,outline=o,width=w if o else 0)
    def stars(s,n,seed,y1=None,c=(255,250,220)): r=random.Random(seed); [s.d.ellipse((x-q,y-q,x+q,y+q),fill=c) for x,y,q in ((r.random()*s.w,r.random()*(y1 or s.h),r.choice((1.5,2,2,3,5))) for _ in range(n))]
    def rays(s,x,y,n,c,R=2000,ph=0): [s.d.polygon([(x,y),(x+R*math.cos(ph+i*2*pi/n),y+R*math.sin(ph+i*2*pi/n)),(x+R*math.cos(ph+(i+.5)*2*pi/n),y+R*math.sin(ph+(i+.5)*2*pi/n))],fill=c) for i in range(n)]
def logo(t,font,size,top,bot,edge=(20,8,30),ext=None,w=8,sk=0,dy=10,wmax=None): # letters with a rim and a thick shadow
    f=ft(font,size); b=f.getbbox(t,stroke_width=w); W,H_=b[2]-b[0]+60,b[3]-b[1]+60; X,Y=30-b[0],30-b[1]; L=Image.new('RGBA',(W+40,H_+40),(0,0,0,0)); d=ImageDraw.Draw(L)
    if ext: [d.text((X+i*.8,Y+i),t,font=f,fill=ext,stroke_width=w,stroke_fill=ext) for i in range(dy,0,-1)]
    d.text((X,Y),t,font=f,fill=edge,stroke_width=w,stroke_fill=edge); m=Image.new('L',L.size,0); ImageDraw.Draw(m).text((X,Y),t,font=f,fill=255); g=grad(L.width,L.height,top,top,bot,bot).convert('RGBA'); L.paste(g,(0,0),m); hi=Image.new('L',L.size,0); ImageDraw.Draw(hi).text((X,Y),t,font=f,fill=255); hi=ImageChops.subtract(hi,ImageChops.offset(hi,0,max(3,size//28))); L.paste(Image.new('RGBA',L.size,(255,255,255,255)),(0,0),hi.point(lambda v:int(v*.75)))
    if sk: L=L.transform((int(L.width+abs(sk)*L.height),L.height),Image.AFFINE,(1,sk,-max(0,sk)*L.height if sk>0 else 0,0,1,0),Image.BICUBIC)
    L=L.crop(L.getbbox()); 
    if wmax and L.width>wmax: L=L.resize((wmax,int(L.height*wmax/L.width)),Image.LANCZOS)
    return L
def put(c,L,x,y): c.im.paste(L,(int(x-L.width/2),int(y-L.height/2)),L); c.d=ImageDraw.Draw(c.im)
# name, font, colours of the letters, colour of the shadow, ground
G=[('MOTH PATROL','bungee',(255,250,180),(255,150,40),(150,20,90)),('HALLWAY 88','faster-one',(255,240,120),(240,150,20),(110,40,10)),('NEON FANG','bangers',(255,180,240),(255,40,150),(60,0,90)),('SLIME TIME','creepster',(220,255,120),(60,210,60),(10,70,40)),('LAVA JACK','passion-one',(255,240,120),(255,70,10),(110,10,10)),('DEEP NINE','righteous',(200,250,255),(30,150,240),(10,20,90)),('RED LINE','russo-one',(255,255,255),(255,60,50),(100,0,10)),('COMET EATER','black-ops-one',(210,255,255),(40,200,230),(60,20,120)),('WITCH SWITCH','metal-mania',(255,220,255),(210,60,255),(50,0,80)),('COIN GOBLIN','lobster',(255,250,170),(240,170,10),(20,80,30)),('GRID RAT','audiowide',(210,255,200),(40,230,90),(0,60,60)),('STATIC','press-start-2p',(255,255,255),(170,176,184),(40,42,48))]
def art(n,w=512,h=1024):
    r=random.Random(n*7+1)
    if n==0:
        c=C(w,h,grad(w,h,(26,8,60),(90,16,110),(240,90,80),(255,190,90))); c.stars(90,1,500); [c.d.rectangle((x,h-r.randint(120,330),x+r.randint(40,80),h),fill=(28,10,44)) for x in range(-10,w,52)]; [c.d.rectangle((x,y,x+7,y+10),fill=(255,220,110)) for x in range(6,w,23) for y in range(h-250,h-20,30) if r.random()<.35 and c.im.getpixel((x,y))==(28,10,44)]
        for s in (-1,1):
            X=lambda x,y:(w/2+s*x,y); c.b([X(10,440),X(120,300),X(250,280),X(262,400),X(180,500),X(60,520)],(232,170,96)); c.b([X(14,520),X(130,520),X(214,600),X(170,720),X(70,690)],(196,110,70)); c.e(*X(170,395),46,46,(60,20,60)); c.e(*X(170,395),26,26,(255,90,60)); c.e(*X(164,388),9,9,(255,240,200),None); c.e(*X(120,615),28,28,(60,20,60)); c.e(*X(120,615),14,14,(255,200,80)); c.l(curve([X(14,400),X(60,300),X(120,236)]),INK,8); [c.l([X(60+i*30,300+i*8),X(70+i*34,330+i*30)],(150,80,50),5) for i in range(5)]
        c.b([(w/2,380),(w/2+44,470),(w/2+36,640),(w/2,740),(w/2-36,640),(w/2-44,470)],(120,64,60)); [c.l([(w/2-36+i,520+i*44),(w/2+36-i,520+i*44)],(70,30,40),12) for i in range(5)]; [c.e(w/2+s*26,440,20,24,(255,40,40)) for s in (-1,1)]; [c.d.polygon([(x-7,h-160),(x+7,h-160),(x+2,770),(x-2,770)],fill=(120,255,255)) for x in (150,362)]; c.p([(w/2,h-240),(w/2+70,h-90),(w/2+22,h-110),(w/2,h-70),(w/2-22,h-110),(w/2-70,h-90)],(220,235,250))
    elif n==1:
        c=C(w,h,(190,160,60)); cx,cy=w*.5,430
        for i in range(18,0,-1): k=(i/18)**2.2; q=i/18; f=1-.55*(1-q); c.d.rectangle((cx-k*520,cy-k*560,cx+k*520,cy+k*620),fill=tuple(int(v*f) for v in ((206,176,70) if i%2 else (188,156,56))))
        for i in range(18,0,-1): k=(i/18)**2.2; c.d.polygon([(cx-k*520,cy+k*620),(cx+k*520,cy+k*620),(cx+k*400,cy+k*470),(cx-k*400,cy+k*470)],fill=(120,96,30) if i%2 else (104,82,24)); c.d.rectangle((cx-k*160,cy-k*548,cx+k*160,cy-k*470),fill=(255,250,210) if i%3 else (120,100,50))
        c.d.rectangle((cx-14,cy-26,cx+14,cy+26),fill=(10,6,10)); c.e(cx-5,cy-10,3,3,(255,60,40),None); c.e(cx+5,cy-10,3,3,(255,60,40),None); [c.l([(cx+(x-cx)*.35,cy+(y-cy)*.35),(x,y)],(255,250,200),5) for x,y in ((0,60),(w,90),(0,760),(w,700),(30,-60),(w-40,-80))]
        c.b([(60,860),(90,760),(180,700),(330,700),(424,760),(452,860),(440,960),(256,985),(72,960)],(220,40,40)); c.b([(130,770),(170,715),(342,715),(382,770),(256,790)],(40,50,80)); [c.e(x,872,44,26,(255,240,170)) for x in (118,394)]; c.d.rectangle((186,860,326,910),fill=(20,20,26)); [c.d.rectangle((60+k,930,130+k,1010),fill=(16,14,20)) for k in (0,322)]
    elif n==2:
        c=C(w,h,grad(w,h,(18,0,40),(80,0,90),(255,30,130))); c.rays(256,360,18,(110,6,120)); body=curve([(90,1080),(420,930),(400,760),(150,700),(110,520),(230,380)],20)
        for W_,k in ((190,INK),(166,(40,220,190)),(90,(120,255,210))): [c.e(x,y,W_/2*(.75+.35*i/len(body)),W_/2*(.75+.35*i/len(body)),k,None) for i,(x,y) in enumerate(body)]
        [c.p([(x-26,y-30),(x+26,y),(x-26,y+30)],(255,60,170),None) for x,y in body[6::14]]; c.b([(120,330),(200,190),(360,170),(470,260),(480,340),(330,380),(250,430),(130,430)],(40,220,190)); c.b([(180,420),(330,380),(450,400),(420,470),(300,520),(190,500)],(30,170,150)); c.b([(240,400),(340,368),(452,352),(436,420),(320,470),(236,460)],(120,0,40)); [c.p([(x,370),(x+34,362),(x+20,370+l)],(255,255,240),INK,6) for x,l in ((300,120),(400,110))]; c.l(curve([(330,440),(400,520),(380,590),(440,640)]),(255,40,80),14); c.l([(400,612),(470,610)],(255,40,80),10); c.b([(290,230),(370,220),(400,270),(320,290)],(255,240,60)); c.e(352,256,9,28,INK,None); [c.p([(140+i*40,250-i*22),(150+i*40,170-i*24),(186+i*40,232-i*20)],(255,60,170)) for i in range(4)]
    elif n==3:
        c=C(w,h,grad(w,h,(40,10,70),(20,60,90),(20,30,50))); c.stars(50,3); [c.d.rectangle((x,y,x+62,y+30),fill=lerp((60,40,90),(40,30,70),r.random()),outline=(24,16,44),width=4) for y in range(700,h,32) for x in range(-40+(y//32%2)*32,w,64)]
        c.b([(60,700),(90,470),(190,330),(330,330),(430,470),(456,700),(500,860),(420,930),(350,860),(300,980),(230,880),(150,960),(90,880),(20,850)],(110,230,70)); c.b([(120,520),(170,420),(230,400),(180,520),(140,600)],(200,255,150),None); [c.e(x,540,52,62,(255,255,250)) for x in (200,318)]; [c.e(x+10,556,22,28,INK,None) for x in (200,318)]; c.b([(170,660),(256,640),(350,660),(320,760),(256,790),(196,760)],(30,60,30)); [c.p([(200+i*42,654),(232+i*42,654),(216+i*42,696)],(240,255,230),None) for i in range(3)]; [c.b([(x,0),(x+44,0),(x+40,l),(x+22,l+34),(x+6,l)],(110,230,70)) for x,l in ((-8,110),(60,190),(130,80),(210,150),(300,220),(380,100),(450,180))]
    elif n==4:
        c=C(w,h,grad(w,h,(40,8,20),(130,16,16),(255,110,20))); c.rays(256,430,22,(160,26,14)); c.p([(-20,1040),(150,430),(200,460),(256,420),(320,466),(366,430),(540,1040)],(62,26,34)); c.b([(200,460),(256,430),(318,470),(330,620),(410,800),(360,820),(290,690),(270,900),(220,900),(230,680),(150,800),(120,770),(190,620)],(255,170,30),(255,70,10),14); [c.e(256+math.cos(a)*q,330+math.sin(a)*q*.9,s,s,(255,190,60),(200,40,10),6) for a,q,s in ((-2.6,190,22),(-2.1,230,30),(-1.6,170,18),(-1.2,240,26),(-.6,200,20),(-1.8,290,14),(-.9,290,16))]
        c.b([(170,1000),(180,850),(256,800),(336,850),(346,1000)],(40,60,120)); c.e(256,760,66,70,(236,180,130)); c.b([(180,744),(190,680),(256,650),(322,680),(334,744),(256,726)],(250,210,40)); c.e(256,694,22,22,(255,255,230)); c.d.polygon([(256,694),(60,560),(130,500)],fill=(255,240,160)); [c.e(236+k,770,7,9,INK,None) for k in (0,44)]; c.l([(226,808),(290,800)],INK,8); c.l([(350,960),(450,760)],(120,80,40),20); c.b([(380,750),(470,700),(500,780),(450,770)],(200,206,214))
    elif n==5:
        c=C(w,h,grad(w,h,(30,150,210),(10,60,140),(4,14,50))); [c.d.polygon([(x,0),(x+60,0),(x-60,700),(x-180,700)],fill=(44,160,216)) for x in (120,300,480)]; [c.e(r.randint(20,490),r.randint(100,900),q,q,None,(170,230,250),4) for q in [r.randint(6,20) for _ in range(26)]]
        for i,(x,a) in enumerate(((60,-30),(150,40),(260,-20),(370,50),(460,-40))): P=curve([(x,1060),(x+a,900),(x-a,760),(x+a*1.6,640+i%2*50)],14); [c.e(px,py,(1-k/len(P))*40+9,(1-k/len(P))*40+9,INK,None) for k,(px,py) in enumerate(P)]; [c.e(px,py,(1-k/len(P))*32+5,(1-k/len(P))*32+5,(190,50,110),None) for k,(px,py) in enumerate(P)]; [c.e(px+6,py,6,6,(255,170,190),None) for px,py in P[4::6]]
        c.b([(60,460),(110,370),(300,340),(450,400),(470,470),(420,540),(240,570),(100,540)],(250,200,50)); c.p([(210,352),(230,270),(330,270),(340,345)],(230,170,30)); c.l([(280,270),(280,210),(330,210)],(60,60,70),16); [c.e(x,456,34,34,(160,230,255)) for x in (160,260,360)]; c.p([(60,420),(0,360),(6,560),(66,500)],(230,90,40)); c.d.polygon([(470,450),(640,360),(640,640)],fill=(220,240,170))
    elif n==6:
        c=C(w,h,grad(w,h,(20,0,30),(160,10,40),(255,120,60))); c.e(256,410,190,190,(255,210,80),None); [c.d.rectangle((40,420+i*34,470,428+i*36+i*3),fill=lerp((160,10,40),(255,120,60),.35+i*.06)) for i in range(6)]; c.d.polygon([(0,600),(w,600),(w,h),(0,h)],fill=(26,20,34)); [c.d.polygon([(256-4*k,600+k*k*6),(256+4*k,600+k*k*6),(256+5*k,600+k*k*8),(256-5*k,600+k*k*8)],fill=(255,240,220)) for k in range(1,9)]; [c.d.line([(256+s*20,600),(256+s*620,h)],fill=(255,60,50),width=14) for s in (-1,1)]
        c.b([(70,860),(100,770),(170,720),(342,720),(412,770),(442,860),(430,940),(82,940)],(236,30,36)); c.b([(150,770),(180,730),(332,730),(362,770)],(30,34,60)); c.p([(60,740),(452,740),(452,710),(60,710)],(180,16,24)); [c.d.rectangle((90+k,850,170+k,884),fill=(255,90,60)) for k in (0,252)]; [c.d.rectangle((78+k,930,150+k,1000),fill=(12,10,16)) for k in (0,284)]; [c.l([(x,y),(x+l,y)],(255,230,190),6) for x,y,l in ((10,640,90),(400,660,110),(20,700,60),(430,760,80))]
    elif n==7:
        c=C(w,h,grad(w,h,(6,6,40),(40,10,90),(10,30,80))); c.stars(130,7); c.e(400,840,170,170,(230,120,80)); c.d.line([(190,900),(600,770)],fill=(255,220,150),width=22); c.e(80,880,54,54,(120,200,150)); P=curve([(20,40),(120,170),(230,330)],16)
        for q,k in ((200,(40,120,220)),(150,(60,200,240)),(96,(200,250,255))): [c.e(x,y,q*(.25+.75*i/len(P)),q*(.25+.75*i/len(P)),k,None) for i,(x,y) in enumerate(P)]
        c.e(280,440,150,146,(150,230,250)); c.d.pieslice((130,300,430,590),10,100,fill=(40,0,60)); [c.p([(280+math.cos(a)*146,444+math.sin(a)*142),(280+math.cos(a+.16)*146,444+math.sin(a+.16)*142),(280+math.cos(a+.08)*96,444+math.sin(a+.08)*94)],(255,255,255),INK,5) for a in (.25,.55,.85,1.15,1.45)]; c.e(290,366,40,46,(255,255,240)); c.e(304,376,17,22,INK,None); [c.e(x,y,q,q,(110,180,210),(60,120,170),5) for x,y,q in ((180,420,22),(210,520,28),(230,350,14))]; c.e(440,560,34,34,(255,190,60))
    elif n==8:
        c=C(w,h,grad(w,h,(20,0,50),(90,10,130),(30,0,60))); c.stars(80,9); c.e(330,300,190,190,(255,235,170)); c.e(290,260,24,24,(235,210,140),None); c.e(390,350,34,34,(235,210,140),None); c.b([(60,470),(256,410),(452,470),(256,530)],(50,16,80)); c.b([(150,460),(200,300),(180,170),(270,110),(240,190),(320,300),(362,460),(256,490)],(70,20,110)); c.b([(156,430),(256,456),(356,430),(362,466),(256,494),(150,466)],(255,60,190)); c.b([(170,500),(256,520),(342,500),(338,620),(256,700),(174,620)],(150,220,130)); [c.b([(196+k,560),(226+k,546),(246+k,566),(220+k,580)],(255,240,60),INK,6) for k in (0,74)]; c.p([(250,590),(300,640),(254,640)],(120,190,100),INK,6); c.l(curve([(210,660),(256,674),(310,652)]),(80,10,40),8); [c.b([(150,520),(110,640),(130,800),(180,720)],(255,110,30)) or c.b([(362,520),(402,640),(382,800),(332,720)],(255,110,30))]; c.b([(90,1040),(150,790),(256,720),(362,790),(422,1040)],(50,16,80)); c.p([(420,560),(330,800),(396,790),(300,1010),(470,740),(404,750),(470,570)],(120,255,250),INK,8)
    elif n==9:
        c=C(w,h,grad(w,h,(10,50,40),(20,90,50),(240,180,40))); c.rays(256,440,20,(30,110,60)); [c.b([(256+s*110,420),(256+s*250,320),(256+s*230,470),(256+s*130,520)],(110,180,60)) for s in (-1,1)]; c.b([(130,420),(170,290),(256,250),(342,290),(382,420),(350,560),(256,640),(162,560)],(130,205,70)); [c.b([(170+k,400),(212+k,380),(240+k,410),(206+k,440)],(255,250,120)) for k in (0,102)]; [c.e(210+k,412,9,14,INK,None) for k in (0,100)]; c.b([(236,430),(276,430),(300,520),(256,540),(212,520)],(110,180,60)); c.b([(170,552),(256,560),(342,552),(300,616),(212,616)],(60,10,20)); [c.p([(186+i*32,556),(212+i*32,558),(199+i*32,586)],(255,250,210),None) for i in range(5)]; [c.l([(180+k,370+(0 if k else 0)),(240+k,392 if not k else 366)],INK,16) for k in (0,)]; c.l([(332,370),(272,392)],INK,16)
        g=random.Random(4); [(c.e(x,y,44,26,(250,200,50),(140,80,10),7),c.e(x,y-4,24,12,(255,236,140),None)) for y in range(760,1040,34) for x in [g.randint(-10,520) for _ in range(5)]]; c.e(256,770,92,92,(255,214,60),(140,80,10),12); c.e(256,770,66,66,(240,180,30),(170,110,10),8); put(c,logo('25','oswald-700',90,(255,240,150),(255,240,150),(140,80,10),None,4),256,768)
    elif n==10:
        c=C(w,h,(4,16,22)); [c.l([(x,0),(x,h)],(0,70,60),3) for x in range(0,w+1,64)]; [c.l([(0,y),(w,y)],(0,70,60),3) for y in range(0,h+1,64)]; M=[(64,64,320,64),(320,64,320,192),(64,64,64,320),(64,320,192,320),(448,0,448,256),(384,320,512,320),(128,640,128,896),(128,896,384,896),(384,704,384,896),(256,704,384,704),(0,960,300,960),(448,832,448,1024)]; [(c.l([(a,b),(q,d)],(10,120,70),22),c.l([(a,b),(q,d)],(60,255,120),8)) for a,b,q,d in M]
        c.b([(110,560),(150,450),(260,400),(380,430),(430,520),(400,600),(250,620),(140,610)],(150,150,170)); c.b([(370,470),(440,450),(500,500),(494,530),(420,560),(380,550)],(150,150,170)); c.e(384,440,40,44,(230,150,170)); c.e(436,490,12,14,(255,40,60)); c.e(500,512,12,10,(255,130,150)); c.l(curve([(116,560),(40,590),(60,700),(10,760)]),INK,30); c.l(curve([(116,560),(40,590),(60,700),(10,760)]),(230,150,170),16); [c.l([(488,524),(x,y)],(230,230,240),4) for x,y in ((540,500),(540,530),(530,560))]; [c.l([(x,604),(x+16,650)],(230,150,170),16) for x in (190,320,370)]; [c.e(x,y,9,9,(255,255,170),None) for x,y in ((100,128),(100,192),(100,256),(160,100),(224,100),(288,128),(192,860),(256,860),(320,860),(160,800),(160,740),(420,60),(420,120),(420,190))]
    else:
        g=np.random.default_rng(3); a=g.integers(20,150,(h//4,w//4)).astype('u1'); c=C(w,h,Image.fromarray(np.repeat(np.repeat(a,4,0),4,1)).convert('RGB')); c.e(256,470,220,130,(230,232,236),INK,16); c.e(256,470,100,100,(60,64,72),INK,12); c.e(256,470,46,46,(6,6,8),None); c.e(230,440,16,16,(255,255,255),None); [c.l([(256+math.cos(q)*225,470+math.sin(q)*136),(256+math.cos(q)*270,470+math.sin(q)*200)],INK,12) for q in np.linspace(-2.7,-.45,8)]; [c.d.rectangle((0,y,w,y+3),fill=(0,0,0)) for y in range(0,h,12)]; c.d.rectangle((0,760,w,800),fill=(240,240,244)); c.d.rectangle((0,820,w,832),fill=(200,200,204))
    return c
NAMES=[g[0] for g in G]
def title(n,wmax,size=150,sk=0): g=G[n]; return logo(g[0],g[1],size,g[2],g[3],INK,g[4],10,sk,14,wmax)
def marquee(n):
    w,h=1024,256; bg=[((40,10,80),(230,80,80)),((120,90,20),(60,40,10)),((90,0,100),(255,40,140)),((20,50,60),(20,90,60)),((90,10,10),(230,80,10)),((10,50,130),(6,20,70)),((40,0,10),(190,20,30)),((20,20,80),(70,20,120)),((40,0,80),(120,10,140)),((10,60,40),(20,120,50)),((0,40,40),(0,20,30)),((30,32,36),(12,12,14))][n]; c=C(w,h,grad(w,h,*bg)); r=random.Random(n)
    if n in(0,7,8): c.stars(90,n)
    if n in(1,6): [c.l([(0,y),(w,y)],(255,220,150) if n==1 else (255,120,90),4) for y in range(20,h,38)]
    if n in(2,4,9): c.rays(w/2,h/2,26,lerp(bg[0],bg[1],.7),1400)
    if n==3: [c.b([(x,-10),(x+70,-10),(x+60,l),(x+34,l+30),(x+10,l)],(110,230,70)) for x,l in ((0,60),(90,100),(700,50),(800,120),(900,70))]
    if n==5: [c.e(r.randint(0,w),r.randint(0,h),q,q,None,(140,210,250),4) for q in range(6,30)]
    if n==10: [(c.l([(x,0),(x,h)],(0,90,70),3)) for x in range(0,w,48)]; [c.l([(0,y),(w,y)],(0,90,70),3) for y in range(0,h,48)]
    if n==11: g=np.random.default_rng(1); a=g.integers(10,90,(h//4,w//4)).astype('u1'); c=C(w,h,Image.fromarray(np.repeat(np.repeat(a,4,0),4,1)).convert('RGB'))
    put(c,title(n,900,190 if n!=11 else 120,.14 if n in(1,6,2) else 0),w/2,h/2-4); return c.im
def kick(n): # what is painted on the board under the buttons, and round them
    g=G[n]; c=C(512,256,grad(512,256,lerp(g[4],(0,0,0),.2),lerp(g[3],(0,0,0),.45))); r=random.Random(n+50)
    if n%3==0: c.rays(256,300,24,lerp(g[3],(0,0,0),.2),900)
    elif n%3==1: [c.l([(x,300),(x+190,-30)],lerp(g[2],g[4],.4),16) for x in range(-200,520,58)]
    else: [c.e(r.randint(0,512),r.randint(0,256),q,q,None,lerp(g[2],g[4],.3),6) for q in range(14,90,7)]
    put(c,title(n,380,90 if n!=11 else 56),256,128); return c.im
POST=[('LAST SHOW','the lights stay on','monoton',(255,60,60),0),('THE LONG MALL','nobody is closing','oswald-700',(255,210,120),1),('MOON OVER LOT C','','lobster',(190,220,255),2),('DO NOT WIN','one more coin','press-start-2p',(255,240,90),3),('SALT WATER','','righteous',(150,255,240),4),('ESCALATOR','it only goes down','league-gothic-400',(255,255,255),5),('THIRTEEN QUARTERS','','bungee',(255,170,240),6),('SEE YOU INSIDE','','permanent-marker',(255,120,90),7)]
def poster(i):
    t,sub,f,col,k=POST[i]; w,h=512,768; r=random.Random(i+9)
    if k==0: c=C(w,h,grad(w,h,(30,4,10),(120,10,20),(20,4,8))); [c.p([(256,120),(x,h),(x+90,h)],(150,30,30),None) for x in range(-60,560,150)]; [c.b([(40+x*74,h-60),(60+x*74,h-150),(98+x*74,h-150),(116+x*74,h-60)],(16,6,10),None) for x in range(6)]; [c.e(78+x*74,h-168,24,26,(16,6,10),None) for x in range(6)]
    elif k==1:
        c=C(w,h,(20,14,30)); [c.d.rectangle((256-q*1.0,300-q*.9,256+q*1.0,300+q*1.3),fill=lerp((255,190,110),(40,20,50),q/330)) for q in range(330,10,-24)]; [c.d.line([(256+s*12,300),(256+s*330,h)],fill=(30,16,40),width=5) for s in (-1,1)]; c.d.rectangle((250,322,262,372),fill=(10,6,14)); c.e(256,318,7,8,(10,6,14),None)
    elif k==2: c=C(w,h,grad(w,h,(10,20,60),(50,70,130),(120,110,150))); c.stars(90,2,400); c.e(330,230,110,110,(250,246,220),None); [c.d.rectangle((x,480,x+4,600),fill=(20,20,34)) or c.d.rectangle((x-22,476,x+26,484),fill=(20,20,34)) for x in (90,230,400)]; c.d.rectangle((0,600,w,h),fill=(24,26,40)); [c.l([(x,610),(x-60,h)],(180,184,200),4) for x in range(40,700,90)]; c.b([(180,700),(200,650),(300,648),(330,700)],(120,30,40))
    elif k==3: c=C(w,h,(8,8,20)); [c.d.rectangle((x,y,x+31,y+31),fill=r.choice(((30,20,60),(20,14,44),(50,20,80)))) for x in range(0,w,32) for y in range(0,h,32)]; c.e(256,380,130,130,(250,200,60),(120,70,0),16); c.e(256,380,96,96,(226,166,30),(150,96,0),10); [c.p([(212+k_,340),(246+k_,340),(229+k_,384)],(60,20,0),None) for k_ in (0,54)]; c.l(curve([(200,430),(256,410),(312,430)]),(60,20,0),14)
    elif k==4: c=C(w,h,grad(w,h,(10,60,90),(10,120,140),(2,20,40))); [c.l(curve([(-20,240+i*52),(130,220+i*52+(i%2)*24),(300,256+i*52),(540,230+i*52)]),lerp((160,240,230),(10,60,90),i/11),7) for i in range(11)]; c.e(256,330,46,56,(10,20,30),None); c.b([(180,480),(210,390),(302,390),(332,480)],(10,20,30),None)
    elif k==5: c=C(w,h,grad(w,h,(60,64,74),(20,22,28),(2,2,4))); [c.d.polygon([(256-(60+q*16),150+q*42),(256+(60+q*16),150+q*42),(256+(66+q*17),180+q*44),(256-(66+q*17),180+q*44)],fill=lerp((190,194,204),(16,16,20),q/13)) for q in range(13)]; [c.l([(256+s*70,130),(256+s*300,h)],(8,8,10),34) for s in (-1,1)]
    elif k==6: c=C(w,h,grad(w,h,(90,10,80),(240,60,120),(255,170,90))); [(c.e(80+(q%4)*118,270+(q//4)*110,42,42,(226,230,236),(70,20,60),8),c.e(80+(q%4)*118,270+(q//4)*110,28,28,(190,196,206),None)) for q in range(13)]
    else: c=C(w,h,(230,190,70)); [c.l([(x,0),(x,h)],(214,172,56),10) for x in range(0,w,36)]; c.p([(150,h),(150,220),(362,220),(362,h)],(10,8,6),None); [c.e(236+k_,360,10,13,(255,250,220),None) for k_ in (0,44)]
    fs={'monoton':74,'press-start-2p':46,'league-gothic-400':130,'permanent-marker':80}.get(f,92); L=logo(t,f,fs,col,col,(10,6,14),None,6,0,0,450) if len(t)<14 else None
    if L is None: a,b_=t.rsplit(' ',1); put(c,logo(a,f,fs,col,col,(10,6,14),None,6,0,0,440),256,76); put(c,logo(b_,f,fs,col,col,(10,6,14),None,6,0,0,440),256,170)
    else: put(c,L,256,96)
    if sub: put(c,logo(sub,'barlow-condensed-600',44,(240,236,226),(240,236,226),(10,6,14),None,3),256,h-46)
    c.d.rectangle((0,0,w-1,h-1),outline=(12,10,14),width=8); return c.im
def back(i): # the glass at the head of a pinball machine
    c=C(512,512,grad(512,512,*[((40,0,80),(255,60,120)),((0,40,70),(30,200,190)),((80,20,0),(255,170,40)),((10,10,40),(120,60,220))][i])); c.rays(256,300,20,[(80,10,110),(10,80,110),(130,40,0),(30,20,80)][i],700); a=art([2,5,4,7][i]).im.resize((300,600),Image.LANCZOS).crop((0,60,300,400)); m=Image.new('L',a.size,0); ImageDraw.Draw(m).ellipse((6,6,294,334),fill=255); c.im.paste(a,(106,130),m); c.d=ImageDraw.Draw(c.im); c.d.ellipse((108,134,404,472),outline=(255,230,140),width=10); put(c,logo(['TILT TOWER','BUMPER BAY','GOLD RUSH IN','ORBIT NINE'][i],'bungee',90,(255,255,220),(255,200,60),INK,(60,0,40),9,0,12,470),256,70); [c.d.rectangle((30+k,470,170+k,504),fill=(20,4,4),outline=(230,200,120),width=4) for k in (0,312)]; [c.d.text((100+k,487),'00%d0'%(i*3+k%7+1),font=ft('share-tech-mono-400',34),fill=(255,110,40),anchor='mm') for k in (0,312)]; return c.im
def worn(im,s,k=1.): # printed, a little faded, scratched
    a=np.asarray(im).astype('f4')/255; g=np.random.default_rng(s); n=g.standard_normal(a.shape[:2]); a=a*(1+.05*gaussian_filter(n,12)*12*k)[...,None]; m=a.mean(-1,keepdims=True); a=m+(a-m)*.94; return Image.fromarray((np.clip(a,0,1)*255).astype('u1'))
if 'art' in PARTS:
    A=Image.new('RGB',(2048,2048),(8,8,10)); R=Image.LANCZOS
    for n in range(12): A.paste(worn(art(n).im.resize((256,512),R),n),((n%8)*256,n//8*512)); x,y=(1024+(n%2)*512,512+n//2*128) if n<8 else ((n-8)*512,1024); A.paste(marquee(n).resize((512,128),R),(x,y)); A.paste(worn(kick(n).resize((256,128),R),n+30),((n%8)*256,1152+n//8*128))
    # the last places of the kick row: the coin door, buttons, a sign for the slot, a black board
    c=C(512,256,(24,24,27)); c.d.rectangle((96,20,416,240),fill=(16,16,18),outline=(70,70,76),width=6); [(c.d.rectangle((140+k,50,232+k,150),fill=(30,8,8),outline=(110,110,116),width=6),c.d.rectangle((180+k,64,192+k,104),fill=(0,0,0)),c.d.rectangle((152+k,112,220+k,142),fill=(230,40,30))) for k in (0,140)]; [c.d.text((186+k,127),'25c',font=ft('oswald-700',26),fill=(255,240,220),anchor='mm') for k in (0,140)]; c.d.rectangle((170,176,342,222),fill=(8,8,9),outline=(80,80,86),width=5); A.paste(c.im.resize((256,128),R),(1024,1280))
    for i,(t,f_,bg,c1,L) in enumerate((('BURGERS','bungee',(120,16,10),(255,214,60),(('PLAIN','1.25'),('DOUBLE','1.95'),('FRIES','.75'),('ROOT BEER','.60'))),('NOODLES','bangers',(10,60,56),(255,120,60),(('BOWL','1.75'),('BIG BOWL','2.50'),('SOUP','1.10'),('GREEN TEA','.50'))),('SOFT ICE','lobster',(150,30,96),(255,240,250),(('CONE','.75'),('SUNDAE','1.40'),('FLOAT','1.20'),('SPRINKLES','.10'))))):
        c=C(1024,512,grad(1024,512,lerp(bg,(255,255,255),.10),bg)); put(c,logo(t,f_,150,c1,c1,(20,8,14),None,6,0,0,520),290,110); [(c.d.text((60,220+j*68),a_,font=ft('oswald-600',52),fill=(255,246,226)),c.d.text((520,220+j*68),b_,font=ft('oswald-600',52),fill=(255,226,120),anchor='ra')) for j,(a_,b_) in enumerate(L)]
        if i==0: c.b([(620,230),(660,130),(800,96),(940,130),(980,230)],(226,150,64)); c.p([(600,240),(1000,240),(980,286),(620,286)],(90,180,60)); c.b([(610,286),(990,286),(990,340),(610,340)],(110,56,30)); c.p([(620,345),(980,345),(950,420),(650,420)],(226,150,64)); [c.e(700+k*50,150+(k%2)*26,9,5,(255,240,200),None) for k in range(5)]
        elif i==1: c.p([(610,250),(990,250),(920,430),(680,430)],(230,230,226)); c.d.rectangle((640,300,960,330),fill=(200,50,40)); [c.l(curve([(650+k*46,250),(670+k*46,190+(k%2)*24),(700+k*42,250)]),(250,214,120),14) for k in range(7)]; c.l([(760,240),(960,60)],(120,70,40),12); c.l([(800,240),(1000,84)],(120,70,40),12)
        else: c.p([(720,280),(880,280),(800,470)],(222,160,90)); [c.e(800,y,r_,r_*.5,(255,246,236),(120,40,90),8) for y,r_ in ((270,110),(210,90),(154,66),(104,40))]; c.e(800,72,20,20,(230,30,50))
        A.paste(c.im.resize((256,128),R),(1280+i*256,1280))
    for i in range(8): A.paste(poster(i).resize((256,384),R),(i*256,1408))
    for i in range(4): A.paste(back(i).resize((256,256),R),(i*256,1792))
    c=C(1024,512,(10,8,22)); r=random.Random(2); [c.d.rectangle((0,y,1024,y+1),fill=(24,20,40)) for y in range(0,512,8)]; put(c,logo('PUT TICKETS','bungee',96,(255,240,120),(255,150,40),INK,(120,20,60),8,0,10,900),512,120); put(c,logo('PRIZES','bungee-shade',150,(120,255,250),(60,170,255),INK,None,4,0,0,900),512,320); A.paste(c.im.resize((512,256),R),(1024,1792)); c=C(1024,512,(12,40,30)); put(c,logo('CHANGE','bungee',170,(255,255,240),(200,255,210),INK,(0,90,50),8,0,12,900),512,170); put(c,logo('COINS FOR NOTHING','oswald-700',80,(255,230,120),(255,230,120),INK,None,4,0,0,900),512,390); A.paste(c.im.resize((512,256),R),(1536,1792)); A.save(O+'arc_art_c.jpg',quality=93)
# ---------------------------------------------------------------- what is on the screens: 64 x 80 points, four pictures for each game
def screen(n,k):
    im=Image.new('RGB',(64,80),(0,0,6)); d=ImageDraw.Draw(im); r=random.Random(n*31); f8=ft('press-start-2p',8); T=lambda x,y,t,c,a='mm':d.text((x,y),t,font=f8,fill=c,anchor=a); R=d.rectangle; hud=lambda c:(R((0,0,63,7),fill=(0,0,0)),[R((2+i*4,2,4+i*4,5),fill=c) for i in range(5)],[R((58-i*5,2,60-i*5,5),fill=(255,60,60)) for i in range(3-k%2)])
    def spr(x,y,rows,c): [d.point((x+i,y+j),fill=c) for j,q in enumerate(rows) for i,v in enumerate(q) if v!='.' and v!=' ']
    fontn=G[n][0].split(' '); c1,c2=G[n][2],G[n][3]
    if k==3: # the title
        R((0,0,63,79),fill=lerp(G[n][4],(0,0,0),.55)); [d.line([(0,y),(63,y)],fill=lerp(G[n][4],(0,0,0),.25)) for y in range(0,80,4)]; [T(33,19+i*11,q,(0,0,0)) or T(32,18+i*11,q,c1 if i==0 else c2) for i,q in enumerate(fontn)]; T(32,54,'INSERT',(255,255,255)); T(32,64,'COIN',(255,220,60)); return im
    if n in(0,7): # shooting upwards
        [d.point((r.randint(0,63),(r.randint(0,79)+k*5)%80),fill=(150,150,200)) for _ in range(34)]; A=(['#.....#.','###.###.','.#####..','###.###.','#.....#.'] if k%2 else ['.#...#..','.##.##..','..###...','.##.##..','..#.#...']) if n==0 else ['#...##..','.#.####.','..######','.#.####.','#...##..']
        for j in range(4): [spr(4+i*11+(k-1)*2,12+j*9,A,[(255,90,160),(255,190,60),(120,255,140),(90,200,255)][j]) for i in range(5) if r.random()>.18]
        x=20+k*9; spr(x,70,['...##...','...##...','.######.','########','##.##.##'],(230,240,255)); R((x+3,58-k*8,x+4,64-k*8),fill=(255,255,120)); R((40-k*3,52+k*3,41-k*3,56+k*3),fill=(255,80,80)); hud(c2)
    elif n in(1,6): # a road
        R((0,0,63,30),fill=(150,120,40) if n==1 else (90,10,50)); 
        if n==6: d.ellipse((20,10,44,34),fill=(255,200,80))
        else: [d.rectangle((32-q,16-q*.55,32+q,18+q*.6),outline=(90,70,20)) for q in (4,8,14,22,34)]
        for y in range(30,80): t=(y-29)/50; w=3+t*34; z=int(1/t*9+k*2.4)%4<2; cx=32+math.sin(k*.9)*(1-t)*7; R((0,y,63,y),fill=((96,80,26) if z else (84,68,20)) if n==1 else ((30,60,30) if z else (24,50,26))); R((cx-w,y,cx+w,y),fill=(60,60,66) if z else (54,54,60)); R((cx-w,y,cx-w+1+t*3,y),fill=(230,230,230) if z else (230,40,40)); R((cx+w-1-t*3,y,cx+w,y),fill=(230,230,230) if z else (230,40,40)); z and R((cx-t*1.6,y,cx+t*1.6,y),fill=(240,240,200))
        spr(23,64,['....########....','...##########...','..####....####..','.##############.','################','#rr##########rr#','################','.###........###.','.###........###.'],(230,40,40)); R((40-k*3,38,45-k*3,41),fill=(90,160,255)); hud(c1)
    elif n==2: # two that fight
        R((0,0,63,79),fill=(40,0,60)); R((0,56,63,79),fill=(100,20,90)); d.ellipse((38,14,58,34),fill=(255,90,150)); [R((2+m,10,2+m+int(26*q),13),fill=(255,230,60)) for m,q in ((0,.9-k*.1),(33,.6-k*.15))]; B=['..###...','..###...','...#....','.#####..','#.###.#.','..###..#','..###...','.#...#..','.#...#..','##...##.']; [spr(x,38,[''.join(v*2 for v in q) for q in B for _ in (0,1)][:20],c) for x,c in ((6+k*3,(90,255,220)),(40-k,(255,120,60)))]; k==1 and T(34,30,'POW',(255,255,255)); hud(c1) if 0 else 0
    elif n in(3,4): # jumping
        R((0,0,63,79),fill=(20,30,70) if n==3 else (50,10,14)); P_=[(0,72,64),(6,56,22),(36,46,24),(8,34,20),(38,24,20)]; [R((x,y,x+w,y+3),fill=(70,200,80) if n==3 else (230,110,30)) or R((x,y+4,x+w,y+6),fill=(110,70,40)) for x,y,w in P_]; [d.ellipse((x,y,x+3,y+4),fill=(255,220,60)) for x,y in ((12,50),(20,50),(42,40),(50,40),(14,28))[k:]]; x,y=((10,64),(24,48),(40,38))[k]; spr(x,y,['..####..','.######.','.#o##o#.','.######.','########','#.#..#.#'],(150,255,90) if n==3 else (250,220,80)); spr(44-k*2,17,['.####.','######','#.##.#','######','#.##.#'],(255,70,120)); n==4 and [d.ellipse((30+q*9-k*4,60-q*13+k*5,35+q*9-k*4,65-q*13+k*5),fill=(255,90,20)) for q in range(3)]; hud(c1)
    elif n==5: # under water
        R((0,0,63,79),fill=(0,30,90)); [d.point((r.randint(0,63),(r.randint(0,79)-k*3)%80),fill=(110,200,255)) for _ in range(26)]; [R((x,80-h_,x+5,79),fill=(10,70,80)) for x,h_ in zip(range(0,64,6),[8,14,10,18,9,6,12,20,16,11,7])]; spr(8,34+k*3,['.....##.....','....####....','.##########.','#####.##.###','############','.##########.'],(255,220,60)); [spr(38+q*8-k*4,18+q*17,['..###.#','#####.#','.######','#####.#','..###.#'],(255,100,130)) for q in range(3)]; R((22,37+k*3,28+k*4,37+k*3),fill=(255,255,255)); hud(c1)
    elif n==8: # drops that run down into a cauldron
        R((0,0,63,79),fill=(18,2,34)); C_=[(255,70,160),(90,220,255),(255,220,60),(130,255,110)]; [d.line([(x,8),(x,56)],fill=(60,20,90)) for x in (12,25,38,51)]; [d.ellipse((x-4,y-4,x+4,y+4),fill=C_[(i+j*2+j*j)%4],outline=(20,0,30)) or d.point((x-2,y-2),fill=(255,255,255)) for i,x in enumerate((12,25,38,51)) for j in range([3,2,4,2][i]) for y in (12+j*10+k*2,)]; d.pieslice((14,54,50,84),0,180,fill=(70,70,86)); R((12,64,52,69),fill=(96,96,116)); [d.ellipse((18+q*9,60-(q+k)%3*3,23+q*9,65-(q+k)%3*3),fill=C_[k]) for q in range(4)]; hud(c1)
    elif n in(9,10): # a maze
        W=(30,120,70) if n==9 else (40,220,110); [R(q,outline=W) for q in ((1,9,62,78),(8,16,26,24),(37,16,55,24),(8,31,18,46),(45,31,55,46),(25,31,38,40),(8,53,26,61),(37,53,55,61),(20,67,43,72))]; [d.point((x,y),fill=(255,230,150)) for x in range(5,62,5) for y in (13,28,50,64,75) if x>12+k*14 or y!=28]; x=10+k*14; spr(x-1,25,['#..##..#','########','.#o##o#.','.######.','..####..'],(120,220,80)) if n==9 else spr(x,26,['.###..','#####.','####.#','.#.#..'],(210,210,225)); [spr(a,b,(['#...#','##.##','#####','.#.#.'] if n==9 else ['..#..','.###.','#####','#.#.#']),c) for a,b,c in ((50-k*3,48,(255,70,70)),(30,46-k*2,(110,230,255)),(20+k*2,63,(255,140,220)))]; hud(c1)
    else: # nothing but snow, and somebody in it
        g=np.random.default_rng(k); a=g.integers(10,150,(80,64)).astype('u1'); b=np.stack([a,a,(a*1.08).clip(0,255)],-1).astype('u1'); q=np.zeros((80,64),bool); q[30:80,24:40]=1; q[20:32,27:37]=1; b[q]=(b[q]*.30).astype('u1'); y=20+k*22; b[y:y+4]=np.minimum(255,b[y:y+4].astype(int)+80).astype('u1'); im=Image.fromarray(b)
    return im
if 'scr' in PARTS:
    A=Image.new('RGB',(1024,1024),(0,0,0))
    for n in range(12):
        for k in range(4): i=n*4+k; A.paste(screen(n,k).resize((128,160),Image.NEAREST),(i%8*128,i//8*160))
    A.save(O+'arc_scr_c.jpg',quality=95)
# ---------------------------------------------------------------- signs: red the letters, green their glow, blue the rim
if 'sign' in PARTS:
    S=Image.new('L',(1024,1024),0); E=Image.new('L',(1024,1024),0)
    def word(t,font,size,box,hollow=0,sp=0): # letters in a box (x,y,w,h)
        f=ft(font,size); W=sum(f.getlength(c)+sp for c in t)-sp; L=Image.new('L',(int(W)+80,size*2),0); K=Image.new('L',L.size,0); d,dk=ImageDraw.Draw(L),ImageDraw.Draw(K); x=40
        for c in t: d.text((x,size//2),c,font=f,fill=255); dk.text((x,size//2),c,font=f,fill=255,stroke_width=max(2,size//26)); x+=f.getlength(c)+sp
        b=K.getbbox(); L,K=L.crop(b),K.crop(b); k=min((box[2]-24)/L.width,(box[3]-22)/L.height); q=(int(L.width*k),int(L.height*k)); L,K=L.resize(q,Image.LANCZOS),K.resize(q,Image.LANCZOS)
        if hollow: e=L.filter(ImageFilter.MinFilter(hollow)); L=ImageChops.subtract(L,e)
        p=(box[0]+(box[2]-q[0])//2,box[1]+(box[3]-q[1])//2); S.paste(L,p); E.paste(K,p)
    word('ARCADE','oswald-600',240,(0,0,1024,256),17,26); word('MOONLIGHT','tilt-neon',150,(0,256,1024,128),0,30)
    for i,(t,f) in enumerate((('GAMES','monoton'),('POPCORN','tilt-neon'),('PLAY LAND','tilt-neon'),('HIGH SCORE','monoton'),('TOKENS','tilt-neon'),('LASER ALLEY','tilt-neon'))): word(t,f,150,(i%2*512,384+i//2*128,512,128))
    for i,(t,f) in enumerate((('EXIT','oswald-700'),('PRIZES','monoton'),('FOOD COURT','tilt-neon'),('CINEMA','monoton'))): word(t,f,150,(i%2*512,768+i//2*128,512,128))
    s=np.asarray(S).astype('f4')/255; gl=np.clip(gaussian_filter(s,5)*1.5+gaussian_filter(s,16)*1.3,0,1); Image.fromarray((np.dstack([s,gl,np.asarray(E)/255.])*255).astype('u1')).save(O+'arc_sign.jpg',quality=95)
# ---------------------------------------------------------------- carpets. They shine under black light: what is painted is what shines
def tiled(n,fn): # draw once and again at every edge
    im=Image.new('RGB',(n,n),(0,0,0)); d=ImageDraw.Draw(im); [fn(d,ox,oy) for ox in (-n,0,n) for oy in (-n,0,n)]; return im
if 'car' in PARTS:
    n=2048; COLS=[(255,90,40),(60,255,120),(255,60,170),(70,180,255),(255,220,70),(170,90,255)]
    def space(d,ox,oy):
        r=random.Random(5)
        for _ in range(620): x,y,q=r.random()*n+ox,r.random()*n+oy,r.choice((3,4,4,6)); d.ellipse((x-q,y-q,x+q,y+q),fill=lerp((0,0,0),r.choice(COLS),.75))
        for i in range(74):
            x,y,s,c,t=r.random()*n+ox,r.random()*n+oy,r.uniform(40,88),r.choice(COLS),i%5
            if t==0: d.ellipse((x-s,y-s,x+s,y+s),fill=lerp((0,0,0),c,.6)); d.ellipse((x-s*.3,y-s*.5,x+s*.1,y-s*.1),fill=lerp((0,0,0),c,.95)); d.line([(x-s*1.7,y+s*.6),(x+s*1.7,y-s*.6)],fill=r.choice(COLS),width=11)
            elif t==1: a0=r.random()*6; d.polygon([(x+math.cos(a0+i_*pi/5)*(s if i_%2==0 else s*.42),y+math.sin(a0+i_*pi/5)*(s if i_%2==0 else s*.42)) for i_ in range(10)],fill=c)
            elif t==2: a0=r.random()*6; P=[(x+math.cos(a0+q*.5)*q*s*.14,y+math.sin(a0+q*.5)*q*s*.14) for q in np.linspace(0,9,60)]; d.line(P,fill=c,width=12,joint='curve')
            elif t==3: a0=r.random()*6; P=[(x+(q-3)*s*.42*math.cos(a0)-math.sin(a0)*s*.36*(q%2),y+(q-3)*s*.42*math.sin(a0)+math.cos(a0)*s*.36*(q%2)) for q in range(7)]; d.line(P,fill=c,width=14,joint='curve')
            else: a0=r.random()*6; P=[(x+math.cos(a0)*s,y+math.sin(a0)*s),(x+math.cos(a0+2.1)*s,y+math.sin(a0+2.1)*s),(x+math.cos(a0+4.2)*s,y+math.sin(a0+4.2)*s)]; d.line(P+[P[0],P[1]],fill=c,width=13,joint='curve')
    def rings(d,ox,oy):
        r=random.Random(11)
        for i in range(46):
            x,y,s,c=r.random()*n+ox,r.random()*n+oy,r.uniform(110,330),r.choice([(255,70,30),(255,110,30),(200,40,255),(40,220,110),(60,110,255),(255,200,60)]); e=r.uniform(.62,1.); a0=r.random()*360; span=r.uniform(210,360); q=lerp((0,0,0),c,r.uniform(.45,1.))
            for w in range(3): d.arc((x-s-w*2,y-s*e-w*2,x+s+w*2,y+s*e+w*2),a0,a0+span,fill=q,width=13-w*3)
        for _ in range(900): x,y,q=r.random()*n+ox,r.random()*n+oy,r.choice((2,3,3)); d.ellipse((x-q,y-q,x+q,y+q),fill=lerp((0,0,0),r.choice(COLS),.45))
    for k,fn in (('arc_car0_c',space),('arc_car1_c',rings)):
        a=np.asarray(tiled(n,fn).resize((1024,1024),Image.LANCZOS)).astype('f4')/255; g=np.random.default_rng(8); q=g.random((1024,1024)); pile=gaussian_filter(q,.7,mode='wrap'); pile=(pile-pile.min())/(pile.max()-pile.min()); wear=gaussian_filter(g.random((1024,1024)),46,mode='wrap'); wear=(wear-wear.min())/(wear.max()-wear.min()); a=gaussian_filter(a,(.8,.8,0),mode='wrap')*(.62+.55*pile)[...,None]*(.45+.55*np.clip(wear*1.7-.15,0,1))[...,None]; base=np.array([.020,.018,.075] if fn is space else [.030,.024,.034]); a=a+base*(.7+.7*pile)[...,None]; Image.fromarray((np.clip(a,0,1)*255).astype('u1')).save(O+k+'.jpg',quality=93)
# ---------------------------------------------------------------- two murals nobody looks at any more
if 'mur' in PARTS:
    def strokes(im,seed,n=9000,l=26): # painted: every dab takes the colour that is under it
        s=im.copy(); d=ImageDraw.Draw(s); a=np.asarray(im); g=np.random.default_rng(seed); h,w=a.shape[:2]; gy,gx=np.gradient(gaussian_filter(a.mean(-1).astype('f4'),4))
        for _ in range(n): x,y=int(g.random()*w),int(g.random()*h); c=a[y,x].astype(int)+g.integers(-16,17); t=math.atan2(gx[y,x],-gy[y,x])+g.normal()*.25 if abs(gx[y,x])+abs(gy[y,x])>.4 else g.normal()*.3; L=l*(.5+g.random()); d.line([(x-math.cos(t)*L/2,y-math.sin(t)*L/2),(x+math.cos(t)*L/2,y+math.sin(t)*L/2)],fill=tuple(int(v) for v in np.clip(c,0,255)),width=int(4+g.random()*7))
        return s
    W,h=2048,512; g=np.random.default_rng(4); nz=lambda sx,sy,s:gaussian_filter(np.random.default_rng(s).standard_normal((h,W)),(sy,sx),mode=('nearest','wrap'))*math.sqrt(sx*sy)*3.2
    y=np.linspace(0,1,h)[:,None]; sky=np.stack([np.interp(y,[0,.35,.62],[c0,c1,c2])*np.ones((1,W)) for c0,c1,c2 in ((.10,.30,.98),(.14,.32,.56),(.34,.42,.30))],-1); cl=np.clip(nz(60,9,1)*.55+.1,0,1)[...,None]*np.clip(1.2-y*1.3,0,1)[...,None]; sky=sky*(1-cl)+cl*np.array([1.,.66,.56]); sea=np.stack([np.interp(y,[.62,.8,1],[c0,c1,c2])*np.ones((1,W)) for c0,c1,c2 in ((.80,.12,.03),(.42,.34,.14),(.38,.42,.24))],-1)+np.clip(nz(30,2.0,2),-1,1)[...,None]*.10; a=np.where(y[...,None]<.62,sky,sea); xx=np.linspace(0,W,W)[None]; a+=np.exp(-((xx-1300)/150)**2-((y*h-300)/70)**2)[...,None]*np.array([.7,.55,.2]); im=Image.fromarray((np.clip(a,0,1)*255).astype('u1')); d=ImageDraw.Draw(im)
    def palm(x,y0,s,c):
        t=[(x+math.sin(q*1.3)*s*.16,y0-q*s) for q in np.linspace(0,1,12)]; [d.ellipse((p[0]-s*.028*(1.6-i/12),p[1]-s*.05,p[0]+s*.028*(1.6-i/12),p[1]+s*.05),fill=c) for i,p in enumerate(t)]; X,Y=t[-1]
        for k in range(9): an=-pi/2+(k-4)*.52; Q=[(X+math.cos(an)*q*s*.62,Y+math.sin(an)*q*s*.42+q*q*s*.34) for q in np.linspace(0,1,10)]; [d.line([Q[i],(Q[i][0]+math.cos(an+j*1.15)*s*.17*(1-i/11),Q[i][1]+math.sin(an+j*1.15)*s*.17*(1-i/11)+s*.05)],fill=c,width=max(2,int(s*.028))) for i in range(1,10) for j in (-1,1)]; d.line(Q,fill=c,width=max(3,int(s*.03)))
    d.polygon([(0,h),(0,420),(300,440),(640,500),(700,h)],fill=(120,84,60)); [palm(x,y0,s,c) for x,y0,s,c in ((120,470,300,(18,50,44)),(330,470,210,(24,64,50)),(560,500,150,(30,72,54)),(1880,520,330,(14,42,40)),(1690,540,190,(24,58,48)))]; m1=strokes(im,1)
    a=np.stack([np.interp(y,[0,.5],[c0,c1])*np.ones((1,W)) for c0,c1 in ((.55,.92),(.62,.80),(.66,.55))],-1); im=Image.fromarray((np.clip(a+nz(80,10,7)[...,None]*.05,0,1)*255).astype('u1')); d=ImageDraw.Draw(im); q=nz(120,1,8)[0]; [d.polygon([(0,h)]+[(x,int(b-abs(q[(x*k)%W])*am)) for x in range(0,W+1,8)]+[(W,h)],fill=c) for b,am,k,c in ((250,90,1,(104,120,140)),(300,70,2,(96,100,88)))]; r=random.Random(3); [d.ellipse((x-s,y0-s*1.15,x+s,y0+s),fill=r.choice([(214,96,30),(232,150,40),(180,50,30),(120,110,40),(240,190,70)])) for x,y0,s in sorted([(r.random()*W,r.uniform(290,362),r.uniform(12,34)) for _ in range(520)],key=lambda v:v[1])]; b=np.asarray(im).copy(); b[362:]=(b[362-(np.arange(h-362)*1.0).astype(int)-1].astype('f4')*np.array([.62,.72,.80])).astype('u1'); im=Image.fromarray(b); d=ImageDraw.Draw(im); [d.line([(x,y0),(x+l,y0)],fill=(220,210,190),width=2) for x,y0,l in [(r.random()*W,r.uniform(370,505),r.uniform(20,130)) for _ in range(70)]]; m2=strokes(im,2)
    A=Image.new('RGB',(2048,1024)); A.paste(m1,(0,0)); A.paste(m2,(0,512)); A=worn(A,3,.6); A.resize((2048,1024)).save(O+'arc_mur_c.jpg',quality=91)
