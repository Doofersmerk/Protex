"""The way out: the steel door in Level 0, its panel, and the four parts that open it.  python3 tools/make_way.py labels   then PART=wy python3 tools/make_way.py   then pack_way.py, make_astc.py props_way_c props_way_n"""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
if len(sys.argv)>1 and sys.argv[1]=='labels':
    from PIL import Image,ImageDraw,ImageFont,ImageFilter; import numpy as np; F='/home/claude/work/f/'; O='/home/claude/work/lab/'; T=lambda d,x,y,s,z,c,f='oswald-600',a='mm':d.text((x,y),s,font=ImageFont.truetype(F+f+'.ttf',z),fill=c,anchor=a)
    def worn(im,sd,k=.5): g=np.random.default_rng(sd); a=np.asarray(im.convert('RGB')).astype('f4'); h,w=a.shape[:2]; n=np.asarray(Image.fromarray((g.random((h//6,w//6))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255; n2=np.asarray(Image.fromarray((g.random((h//60+2,w//60+2))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255; m=np.clip((n*.6+n2*.7-.86)*5,0,1)[...,None]*k; return Image.fromarray((a*(1-m)+np.array([96,84,66])*m).astype('u1'))
    im=Image.new('RGB',(800,1500),(196,190,170)); d=ImageDraw.Draw(im); K=(30,28,26); d.rectangle((16,16,784,1484),outline=K,width=6); T(d,400,96,'OUTSIDE',118,(150,24,20),'oswald-700'); d.rectangle((60,170,740,176),fill=K); T(d,400,470,'POWER   60 A',64,K); T(d,230,988,'MASTER',54,K); T(d,570,988,'TOKEN',54,K); T(d,400,1260,'ALL FOUR LAMPS',56,K); T(d,400,1330,'THEN TURN THE WHEEL',56,K); T(d,400,1430,'no return',52,(110,30,26),'barlow-condensed-600'); worn(im,2).save(O+'way_panel.png')
    im=Image.new('RGB',(1200,400),(16,40,24)); d=ImageDraw.Draw(im); T(d,600,205,'WAY OUT',300,(236,240,226),'oswald-700'); worn(im,4,.35).save(O+'way_sign.png')
    im=Image.new('RGB',(1024,512),(206,160,30)); d=ImageDraw.Draw(im); [d.polygon([(x,0),(x+90,0),(x-160,512),(x-250,512)],fill=(24,22,20)) for x in range(0,1400,180)]; worn(im,5,.7).save(O+'way_haz.png')
    im=Image.new('RGB',(512,256),(228,222,204)); d=ImageDraw.Draw(im); d.rectangle((0,0,512,40),fill=(170,30,24)); T(d,256,112,'60 A',96,(30,28,26),'oswald-700'); T(d,256,200,'250 V  SLOW',44,(30,28,26)); worn(im,7,.4).save(O+'way_fuse.png')
    im=Image.new('RGB',(720,960),(214,166,36)); d=ImageDraw.Draw(im); K2=(24,22,20); d.rounded_rectangle((22,22,698,938),26,outline=K2,width=12); d.polygon([(360,70),(640,560),(80,560)],fill=K2); d.polygon([(360,126),(590,532),(130,532)],fill=(214,166,36)); d.ellipse((408,226,452,270),fill=K2); d.line([(420,276),(372,360),(318,330)],fill=K2,width=30,joint='curve'); d.line([(372,360),(430,420),(404,490)],fill=K2,width=26,joint='curve'); d.line([(396,320),(462,344)],fill=K2,width=20); d.line([(160,532),(300,532)],fill=K2,width=26); T(d,360,680,'MIND',190,K2,'oswald-700'); T(d,360,846,'THE STEP',128,K2,'oswald-700'); worn(im,11,.55).save(O+'way_step.png')
    im=Image.new('RGB',(600,840),(150,146,132)); d=ImageDraw.Draw(im); d.rectangle((14,14,586,826),outline=K2,width=6); T(d,300,92,'DOOR 0',118,K2,'oswald-700'); d.rectangle((50,168,550,173),fill=K2); [T(d,50,230+k*74,t,44,K2,'courier-prime-700','lm') for k,t in enumerate(('BOLTS     5','WEIGHT  410 KG','OPENS     IN','HEIGHT  610 M','RETURNS   0'))]; d.rectangle((50,610,550,615),fill=K2); T(d,300,680,'ONE WAY ONLY',72,(140,24,20),'oswald-700'); T(d,300,768,'DO NOT LEAN ON THE DOOR',36,K2,'oswald-600'); worn(im,13,.6).save(O+'way_plate.png')
    im=Image.new('RGB',(420,720),(214,200,160)); d=ImageDraw.Draw(im); d.ellipse((186,30,234,78),fill=(60,52,40)); T(d,210,140,'INSPECTED',62,(140,30,24),'oswald-700'); d.rectangle((30,190,390,194),fill=K2); [(d.line([(30,270+k*74),(390,270+k*74)],fill=(120,108,84),width=3),T(d,36,240+k*74,t,56,(34,44,92),'reenie-beanie-400','lm')) for k,t in enumerate(('12 May   ok','3 June   ok','19 June   cold','20 June   wind?','21 June'))]; T(d,210,662,'not me again',60,(34,44,92),'reenie-beanie-400'); worn(im,17,.35).save(O+'way_tag.png')
    im=Image.new('RGB',(512,512),(120,84,22)); d=ImageDraw.Draw(im); d.ellipse((20,20,492,492),outline=(250,240,200),width=14); d.ellipse((52,52,460,460),outline=(250,240,200),width=5); d.pieslice((150,120,390,360),40,320,fill=(250,240,200)); d.pieslice((205,120,425,340),40,320,fill=(120,84,22)); T(d,256,416,'ONE WAY',58,(250,240,200),'oswald-700'); [d.regular_polygon((x,y,16),5,fill=(250,240,200)) for x,y in ((330,190),(360,250),(320,300))]; im.save(O+'way_tok.png'); im=Image.new('RGB',(256,256),(120,84,22)); d=ImageDraw.Draw(im); T(d,128,124,'M',190,(250,240,200),'oswald-700'); im.save(O+'way_m.png'); sys.exit()
s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]
def paint_(n,c,rust=.42,chip=.62): # old paint on steel: runs of rust, chips down to the metal
    def fn(k): a=k.m('MULTIPLY',k.ramp(k.noise(3.4,6),1-rust-.05,1-rust+.18),k.ramp(k.noise(26,5),.36,.66)); b=k.ramp(k.noise(60,4),chip,chip+.05); base=k.mix(k.ramp(k.noise(8,5,k.st(1,1,.12)),.3,.7),c,tuple(int(v*.76) for v in c)); q=k.mix(a,base,k.mix(k.ramp(k.noise(80,4),.35,.65),(74,38,18),(128,70,32))); q=k.mix(b,q,(120,118,112)); return q,k.ramp(k.noise(30,4),.3,.7,.34,.66),[(k.noise(70,4),.35,.0012),(b,-.5,.0006),(a,.4,.0010)]
    return M(n,fn)
stl=paint_('wstl',(92,104,100)); stl2=paint_('wstl2',(64,72,70),.50); bare=solid('wbare',(140,138,132),.34,1,(104,78,54),.0014,.25,120,.3,.6); drk=solid('wdrk',(18,18,19),.5,0,(60,52,44),.0014,.08); brs=solid('wbrs',(188,140,62),.26,1,(120,84,40),.0008,.18,140,.16); gld=solid('wgld',(226,176,70),.20,1,(170,120,46),.0006,.10,160,.1); cer=solid('wcer',(216,206,186),.30,0,(150,132,104),.0008,.10); crom=solid('wcrm',(190,190,188),.14,1,(140,130,116),.0005,.06)
lab=lambda n,file,r=.42,mt=0,d=.0004:M(n,lambda k:(lambda im:(im,r,[(k.sep(im)[0],.4,d)]))(k.img(file)),1,mt) if 0 else M(n,lambda k:(k.img(file),r,[(k.noise(60),.2,.0004)]),1)
pnl=lab('wpnl','way_panel'); sgn=lab('wsgn','way_sign'); haz=lab('whaz','way_haz',.5); fsl=lab('wfsl','way_fuse',.36); stp=lab('wstp','way_step',.45); plt=lab('wplt','way_plate',.40); tgl=lab('wtgl','way_tag',.8); red=solid('wred',(150,22,16),.16,0,(90,16,12),.0002,.05); grs=solid('wgrs',(30,25,18),.22,0,(70,56,34),.0010,.05); glz=solid('wglz',(20,24,26),.10,0,(40,44,44),.0002,.03)
import random as rnd_
def weld(P,r=.0042,sd=1,m=None): # a bead of weld: small ripples along a line
    g=rnd_.Random(sd); Q=[]; W=[]
    for a,b in zip(P,P[1:]):
        L=math.dist(a,b); n=max(2,int(L/.019)); [ (Q.append(tuple(a[k]+(b[k]-a[k])*i/n+(g.random()-.5)*.0016 for k in range(3))),W.append(r*(1.7 if i%2 else 2.25)*(.88+.24*g.random()))) for i in range(n)]
    Q.append(P[-1]); W.append(r*1.6); sweep(Q,W,[w*.85 for w in W],m or bare,2.,5,(0,1,0),60)
def gear(c,R,h,n,y0,m,hole=.0): # flat on the door, teeth outwards: c is (x, z)
    lathe([(hole,0),(R,0),(R,h-.002),(R-.003,h),(hole,h)],m,(c[0],y0,c[1]),(90,0,0),min(40,max(20,n))); [box(.0120,h*.92,.0135,(c[0]+(R+.0055)*math.cos(a),y0-h*.46,c[1]+(R+.0055)*math.sin(a)),m,0,(0,-math.degrees(a),0)) for a in [2*pi*i/n for i in range(n)]]
def nut(x,z,y,r_=.012,m=None): lathe([(0,0),(r_*1.5,0),(r_*1.5,r_*.18),(r_*1.05,r_*.2),(r_*1.0,r_*.9),(r_*.5,r_*1.0),(r_*.5,r_*1.45),(0,r_*1.45)],m or bare,(x,y,z),(90,0,0),6)
bolt=lambda x,z,y,r=.013,m=bare:lathe([(0,0),(r*1.25,0),(r*1.25,r*.22),(r,r*.24),(r*.96,r*.62),(r*.72,r*.80),(0,r*.86)],m,(x,y,z),(90,0,0),6,smooth=False) if 0 else lathe([(0,0),(r*1.25,0),(r*1.25,r*.22),(r,r*.24),(r*.94,r*.66),(0,r*.86)],m,(x,y,z),(90,0,0),8)
@D('w_frame',1536)
def _(): # its back is y=0, the opening is 1.0 x 2.08; the panel hangs to the right of it
    for s in (-1,1): box(.13,.14,2.21,(s*.565,-.07,1.105),stl,.006); box(.035,.05,2.09,(s*.4825+s*.0,-.025,1.045),stl2,.004); [bolt(s*.565,z,-.141,.015) for z in (.14,.55,.96,1.37,1.78,2.12)]; box(.020,.03,2.05,(s*.622,-.15,1.03),bare,.003) if 0 else None
    box(1.26,.14,.13,(0,-.07,2.145),stl,.006); [bolt(x,2.145,-.141,.015) for x in (-.36,-.12,.12,.36)]; box(1.0,.17,.030,(0,-.085,.015),bare,.004); box(.98,.001,.10,(0,-.1712,.0) if 0 else (0,-.0005,2.3),drk,0) if 0 else None
    # a second flange outside, welded on, with its own row of rivets; plates over the corners; a black seal round the opening
    for s in (-1,1): box(.052,.030,2.20,(s*.652,-.015,1.10),stl2,.003); [bolt(s*.655,.10+i*.166,-.031,.0085) for i in range(13)]; weld([(s*.631,-.031,.01),(s*.631,-.031,2.20)],.0044,3+s); box(.016,.012,2.04,(s*.4965,-.140,1.04),rubber,.004); weld([(s*.502,-.1405,.06),(s*.502,-.1405,2.07)],.0030,9+s) if 0 else None
    box(1.356,.030,.040,(0,-.015,2.226),stl2,.003); [bolt(-.60+i*.12,2.228,-.031,.0085) for i in range(11)]; weld([(-.63,-.031,2.208),(.63,-.031,2.208)],.0044,21); box(.99,.012,.016,(0,-.140,2.074),rubber,.004)
    for s in (-1,1): extr([(s*.632,2.212),(s*.632,1.985),(s*.585,1.985),(s*.500,2.080),(s*.390,2.080),(s*.390,2.212)][::(1 if s<0 else -1)],.008,stl2,.0015,(0,-.140,0),(90,0,0),1); [nut(s*x,z,-.148,.0105) for x,z in ((.608,2.18),(.608,2.03),(.43,2.18))]; box(.15,.012,.20,(s*.565,-.146,.115),stl2,.003); [nut(s*x,z,-.152,.0105) for x in (.515,.615) for z in (.045,.185)]
    # keepers for the bolts on the right, their holes worn bright, and a sill of tread plate
    for z in (.56,1.36,1.66): box(.050,.052,.115,(.522,-.160,z),bare,.005); cyl(.0215,.003,(.4975,-.166,z),grs,(0,90,0),18); [nut(.530,z+q,-.186,.0085) for q in (-.038,.038)]
    [box(.034,.008,.0045,(-.46+i*.0385,-.085+(.035 if i%2 else -.035),.0305),bare,0,(0,0,45 if i%2 else -45)) for i in range(25)]; [box(.034,.008,.0045,(-.44+i*.0385,-.085,.0305),bare,0,(0,0,-45 if i%2 else 45)) for i in range(24)]
    # hinges on the left side: five knuckles, a pin with a head, a grease nipple, a base plate with four bolts
    for z in (.32,1.06,1.80):
        cyl(.0145,.292,(-.505,-.158,z),bare,n=16); [cyl(.031,.046,(-.505,-.158,z+q*.0500),stl2 if q%2 else bare,n=22) for q in range(-2,3)]; lathe([(0,0),(.022,0),(.022,.008),(.016,.014),(0,.015)],bare,(-.505,-.158,z+.128),(0,0,0),18); lathe([(0,0),(.0052,0),(.0040,.006),(.0056,.010),(.0030,.015),(0,.015)],brs,(-.505,-.189,z),(90,0,0),10)
        box(.125,.014,.25,(-.575,-.148,z),bare,.004); [nut(-.575+a*.040,z+b*.092,-.155,.0115) for a in (-1,1) for b in (-1,1)]; weld([(-.536,-.1555,z-.12),(-.536,-.1555,z+.12)],.004,int(z*100)); tube([(-.505+.004*math.sin(i*1.7),-.189-.0005*i,z-.02-.028*i) for i in range(5)],.0042,grs,6,.01)
    # a caged lamp on the left, its cable to the sign
    B0=-.60; box(.12,.045,.15,(B0,-.022,2.43),stl2,.008); lathe([(0,0),(.050,0),(.050,.012),(.040,.020),(.0385,.024)],bare,(B0,-.045,2.43),(90,0,0),26); lathe([(.0385,.020),(.0380,.050),(.032,.075),(.018,.089),(0,.093)],red,(B0,-.045,2.43),(90,0,0),24); [sweep([(B0+.044*math.cos(a),-.060,2.43+.044*math.sin(a)),(B0+.044*math.cos(a),-.105,2.43+.044*math.sin(a)),(B0+.030*math.cos(a),-.138,2.43+.030*math.sin(a)),(B0,-.146,2.43)],.0042,.0042,bare,2,5,None,60) for a in [pi/6+k*pi/3 for k in range(6)]]; sweep([(B0+.0445*math.cos(a),-.092,2.43+.0445*math.sin(a)) for a in np.linspace(0,2*pi,25)],.0040,.0040,bare,2,6,(0,1,0),60,False); tube([(B0+.055,-.030,2.43),(-.47,-.022,2.425),(-.428,-.030,2.42)],.0075,rubber,8,.01)
    [nut(B0+a*.047,2.43+b*.062,-.045,.006) for a in (-1,1) for b in (-1,1)]
    # a yellow plate on the wall to the left
    box(.300,.006,.400,(-1.00,-.004,1.50),bare,.002); plane(.288,.384,(-1.00,-.0078,1.50),stp); [nut(-1.00+a*.128,1.50+b*.176,-.007,.0065) for a in (-1,1) for b in (-1,1)]
    # the sign above
    box(.86,.10,.30,(0,-.05,2.42),stl2,.006); plane(.80,.25,(0,-.1012,2.42),sgn); [sweep([(-.41,-.103,2.42+s*.134),(.41,-.103,2.42+s*.134)],.014,.010,bare,3,6,(0,0,1),40) for s in (-1,1)]; [sweep([(s*.412,-.103,2.288),(s*.412,-.103,2.552)],.014,.010,bare,3,6,(1,0,0),40) for s in (-1,1)]
    # the panel
    X=.95; box(.44,.10,.80,(X,-.05,1.38),stl,.010); plane(.40,.75,(X,-.1006,1.38),pnl); [bolt(X+s*.200,1.38+t*.375,-.1006,.009) for s in (-1,1) for t in (-1,1)]
    box(.26,.030,.11,(X,-.110,1.60),drk,.006); [ (box(.040,.034,.060,(X+s*.090,-.132,1.60),brs,.003),sweep([(X+s*.090,-.150,1.572),(X+s*.090,-.164,1.578),(X+s*.090,-.168,1.60)],.034,.0028,brs,3,4,(1,0,0),40),sweep([(X+s*.090,-.150,1.628),(X+s*.090,-.164,1.622),(X+s*.090,-.168,1.60)],.034,.0028,brs,3,4,(1,0,0),40)) for s in (-1,1)]
    lathe([(0,0),(.042,0),(.042,.004),(.036,.009),(.030,.010),(0,.010)],brs,(X-.088,-.1006,1.36),(90,0,0),30); cyl(.0085,.004,(X-.088,-.1115,1.368),darkm,(90,0,0),16); box(.0075,.004,.026,(X-.088,-.1115,1.353),darkm,0)
    lathe([(0,0),(.044,0),(.044,.005),(.038,.011),(0,.012)],gld,(X+.088,-.1006,1.36),(90,0,0),30); box(.0075,.004,.050,(X+.088,-.1135,1.36),darkm,0)
    for i in range(4): x=X-.132+i*.088; lathe([(.0,0),(.026,0),(.026,.006),(.021,.012),(.0205,.006),(0,.006)],crom,(x,-.1006,1.215),(90,0,0),24)
    # hinges, a latch and glands on the panel, a box in the pipe
    [cyl(.0085,.075,(X-.222,-.085,z),bare,n=12) for z in (1.12,1.64)]; box(.022,.022,.060,(X+.228,-.080,1.40),bare,.004); lathe([(0,0),(.0075,0),(.0075,.018),(0,.020)],brs,(X+.228,-.091,1.40),(90,0,0),12); [lathe([(0,0),(.026,0),(.026,.014),(.021,.016),(.021,.030),(0,.030)],brs,(X+q,-.05,1.779),(0,0,0),6) for q in (-.10,.13)]; box(.105,.062,.115,(X+.13,-.038,2.12),stl2,.007); [bolt(X+.13+a*.040,2.12+b*.045,-.069,.006) for a in (-1,1) for b in (-1,1)]; [lathe([(0,0),(.024,0),(.024,.012),(0,.012)],bare,(X+.13,-.05,z),(0,0,0),6) for z in (2.05,2.178)]
    tube([(X+.13,-.05,1.78),(X+.13,-.05,2.0),(X+.13,-.05,2.60)],.016,bare,12,0); [box(.075,.010,.020,(X+.13,-.030,z),bare,.002) for z in (1.92,2.35)]; tube([(X-.10,-.05,1.78),(X-.10,-.05,1.90),(X-.16,-.05,2.06),(X-.34,-.05,2.10)],.012,rubber,10,.02)
@D('w_leaf',1536)
def _(): # hinge at x=0, 0.98 wide, 2.06 high, 60 mm thick, its middle plane is y=0
    box(.98,.060,2.05,(.49,0,1.045),stl,.006)
    for s in (-1,1):
        y=s*.034; [box(.94,.010,.075,(.49,y,z),stl2,.003) for z in (.075,2.015)]; [box(.075,.010,1.90,(x,y,1.045),stl2,.003) for x in (.045,.935)]; box(.86,.010,.085,(.49,y,1.045),stl2,.003); [box(1.16,.009,.060,(.49,y,z),stl2,.003,(0,a,0)) for z,a in ((.56,46.5),(.56,-46.5))] if 0 else None
        [box(.030,.012,.80,(x,y,.56),stl2,.003) for x in (.27,.49,.71)]; [bolt(x,z,s*.039,.011) if s<0 else None for x in (.045,.935) for z in (.075,.40,.72,1.045,1.38,1.70,2.015)]; [bolt(x,z,-.039,.011) if s<0 else None for x in (.27,.49,.71) for z in (.075,2.015)]
    plane(.86,.16,(.49,-.0305,1.86),haz); box(.36,.012,.36,(.49,-.036,1.36),stl2,.004); lathe([(0,0),(.115,0),(.115,.010),(.104,.016),(.060,.018),(.056,.030),(.040,.034),(.036,.050),(0,.050)],bare,(.49,-.040,1.36),(90,0,0),36); box(.026,.026,.045,(.49,-.105,1.36),bare,.002); [bolt(.49+.088*math.cos(a),1.36+.088*math.sin(a),-.054,.009) for a in (.52,1.57,2.62,3.67,4.71,5.76)]
    [ (cyl(.017,1.15 if q>0 else .92,(.49,-.052,1.36+q*(.20+(.29 if q>0 else .23)*1.0)),bare,n=14) if 0 else None) for q in (-1,1)]; [cyl(.015,z1-z0,(.49,-.048,(z0+z1)/2),bare,n=14) for z0,z1 in ((1.53,2.05),(.03,1.19))]; [box(.060,.030,.030,(.49,-.045,z),stl2,.003) for z in (1.72,.90,.30)]
    cyl(.017,.150,(.735,-.052,1.36),bare,(0,90,0),16)
    # weld along the straps
    [weld([(.085,-.0395+.006,z),(.895,-.0395+.006,z)],.0040,int(z*50)) for z in (1.0885,1.0015)]; [weld([(x,-.0335,.12),(x,-.0335,1.97)],.0040,int(x*90)) for x in (.0835,.8965)]; [weld([(.31,-.0345,z),(.67,-.0345,z)],.0036,int(z*77)) for z in (1.178,1.542)]
    # the works behind the wheel: a ring of teeth, racks on the long rods, two small gears, grease
    gear((.49,1.36),.146,.011,38,-.042,bare,.112); [gear((.49+sx*.0,1.36),.0,.0,1,0,bare) if 0 else None for sx in (0,)]; [(gear((x,z),.030,.013,11,-.043,brs),nut(x,z,-.056,.010)) for x,z in ((.49-.150,1.36+.118),(.49+.150,1.36-.118))]
    [[box(.030,.012,.0062,(.505,-.056,z0+k*.0135),bare,0) for k in range(9)] for z0 in (1.555,1.062)]; [box(.0062,.012,.030,(.690+k*.0135,-.058,1.345),bare,0) for k in range(9)]
    [tube([(.49+.128*math.cos(a+k*.09),-.0545,1.36+.128*math.sin(a+k*.09)) for k in range(6)],.0050,grs,6,.01) for a in (.35,1.9,3.3,5.1)]; [tube([(x+.003*math.sin(k*2.1),-.0385-.0006*k,1.20-.030*k) for k in range(5)],.0034,grs,6,.01) for x in (.455,.54)]
    # five bolts to the side: thick bars in housings, one long rod that moves them all
    for z in (.56,1.36,1.66): box(.150,.036,.082,(.868,-.056,z),stl2,.006); cyl(.0205,.050,(.950,-.060,z),bare,(0,90,0),20); [nut(.868+a*.056,z+b*.026,-.074,.0080) for a in (-1,1) for b in (-1,1)]; box(.036,.014,.036,(.868,-.080,z),bare,.003); lathe([(0,0),(.0095,0),(.0095,.012),(.006,.015),(0,.015)],brs,(.868,-.086,z),(90,0,0),14)
    cyl(.0085,1.16,(.868,-.092,1.11),bare,n=12); [lathe([(0,0),(.0155,0),(.0155,.020),(0,.020)],bare,(.868,-.092,z),(0,0,0),6) for z in (.80,1.16,1.50)]
    # clamps over the rods
    [(box(.092,.008,.026,(.49,-.066,z),bare,.002),[nut(.49+a*.036,z,-.069,.0078) for a in (-1,1)]) for z in (1.72,.90,.30)]
    # hinge straps, riveted across the door
    for z in (.32,1.06,1.80): extr([(-.005,-.040),(.23,-.030),(.285,-.018),(.300,0),(.285,.018),(.23,.030),(-.005,.040)],.010,bare,.002,(0,-.040,z),(90,0,0),1); [bolt(x,z,-.0495,.0105) for x in (.055,.120,.185,.245)]
    # a slit to look through, with three bars and a shutter that has been bent
    box(.225,.012,.014,(.215,-.040,1.690),bare,.003); box(.225,.012,.014,(.215,-.040,1.604),bare,.003); [box(.014,.012,.086,(x,-.040,1.647),bare,.003) for x in (.108,.322)]; plane(.200,.072,(.215,-.0312,1.647),glz); [cyl(.0045,.080,(x,-.040,1.647),bare,n=10) for x in (.162,.215,.268)]; [nut(x,z,-.045,.0058) for x in (.108,.322) for z in (1.604,1.690)]; box(.205,.004,.034,(.222,-.0475,1.586),stl2,.001,(0,4,0)); box(.040,.010,.010,(.215,-.052,1.580),bare,.002)
    # a handle to pull on, the name plate, a paper tag on a string
    sweep(curve([(.745,-.034,1.270),(.745,-.075,1.262),(.745,-.088,1.235),(.745,-.088,1.150),(.745,-.075,1.122),(.745,-.034,1.114)],6),.020,.020,bare,2,12,None,60); [(box(.050,.007,.034,(.745,-.036,z),bare,.003),[bolt(.745+a*.017,z,-.039,.0055) for a in (-1,1)]) for z in (1.270,1.114)]
    box(.170,.004,.236,(.190,-.0325,1.330),bare,.001); plane(.160,.224,(.190,-.0349,1.330),plt); [bolt(.190+a*.075,1.330+b*.108,-.0345,.0050) for a in (-1,1) for b in (-1,1)]
    tube([(.748,-.097,1.160),(.752,-.099,1.120),(.757,-.096,1.088)],.0011,rope if 'rope' in globals() else grs,6,.004); box(.062,.0012,.106,(.760,-.0945,1.036),tgl,0,(0,-5,0)); plane(.062,.106,(.760,-.0954,1.036),tgl,(0,-5,0)) if 0 else None
    # tread plate at the foot of the door, dented by kicks, and scratches at hand height
    box(.79,.003,.205,(.49,-.0318,.232),bare,.001); [box(.026,.0032,.0060,(.125+i*.0375,-.0345,.150+j*.0330),bare,0,(0,45 if (i+j)%2 else -45,0)) for i in range(20) for j in range(6) if abs(.125+i*.0375-.49)>.03]; [bolt(x,z,-.0333,.0070) for x in (.115,.38,.60,.865) for z in (.142,.322)]
@D('w_tf',1024)
def _(): # what is printed on the frame, once more and sharper: these sheets lie a hair in front of the others
    plane(.40,.75,(.95,-.1016,1.38),pnl); plane(.80,.25,(0,-.1022,2.42),sgn); plane(.288,.384,(-1.00,-.0088,1.50),stp)
@D('w_tl',768)
def _(): # and on the leaf
    plane(.160,.224,(.190,-.0359,1.330),plt); plane(.0616,.1056,(.760,-.0958,1.036),tgl,(0,-5,0))
@D('valve',768)
def _(): # the wheel for the bolts, 0.30 across, lying flat: its axis is z
    R=.140; sweep([(R*math.cos(a),R*math.sin(a),.022) for a in np.linspace(0,2*pi,49)],.026,.026,brs,8,10,(0,0,1),50,False); lathe([(.0165,0),(.036,0),(.038,.006),(.036,.030),(.030,.036),(.0165,.036)],brs,(0,0,0),(0,0,0),28); [sweep(curve([(.030*math.cos(a),.030*math.sin(a),.020),(.085*math.cos(a+.10),.085*math.sin(a+.10),.030),((R-.006)*math.cos(a+.16),(R-.006)*math.sin(a+.16),.022)],5),.024,.012,brs,4,8,(0,0,1),50) for a in (0,2*pi/5,4*pi/5,6*pi/5,8*pi/5)]; box(.0335,.0335,.004,(0,0,.004),darkm,0); [box(.004,.0335,.034,(s*.0148,0,.018),brs,0) for s in (-1,1)]
@D('fuse',384)
def _(): # a big cartridge fuse, lying along x, 0.22 long
    lathe([(0,-.062),(.0165,-.062),(.0165,.062),(0,.062)],fsl,(0,0,.018),(0,90,0),30,lab=lambda u,v,p:(math.atan2(p[1],p[2]-.018)/(2*pi)+.5,p[0]/.124+.5)) if 0 else lathe([(0,-.062),(.0165,-.062),(.0165,.062),(0,.062)],cer,(0,0,.018),(0,90,0),30); plane(.085,.030,(0,-.01665,.018),fsl); [lathe([(0,q0),(.0195,q0),(.0200,q0+.003),(.0200,q0+.029),(.0190,q0+.032),(0,q0+.032)],brs,(0,0,.018),(0,90,0),30) for q0 in (-.080,.048)]; [box(.036,.0035,.024,(s*.094,0,.018),brs,.001) for s in (-1,1)]
@D('mkey',384)
def _(): # the master key, along x, 0.13 long, with a square bow
    m=brs; tube([(-.018,0,.006),(.066,0,.006)],.0042,m,12,0); [lathe([(0,0),(.0066,0),(.0066,.004),(0,.004)],m,(x,0,.006),(0,90,0),16) for x in (-.012,-.002)]; extr(rr(.046,.046,.010,5),.0070,m,.0014,(-.042,0,.006),(0,0,0),2) if 0 else sweep([(-.042+.021*math.cos(a)*(1+.16*abs(math.sin(2*a))),.021*math.sin(a)*(1+.16*abs(math.sin(2*a))),.006) for a in np.linspace(0,2*pi,41)],.0085,.0070,m,4,8,(0,0,1),50,False); box(.026,.026,.0035,(-.042,0,.006),gld,.001); plane(.022,.022,(-.042,0,.0079),M('wm',lambda k:(k.img('way_m'),.28,[(k.sep(k.img('way_m'))[0],.5,.0006)]),1,1),(-90,0,0))
    for x,l in ((.036,.017),(.044,.022),(.052,.013),(.060,.020)): box(.0058,l,.0048,(x,-l/2-.002,.006),m,.0006)
@D('gtoken',256)
def _(): # the golden token, 44 mm
    lathe([(0,0),(.0205,0),(.0220,.0008),(.0220,.0030),(.0205,.0038),(.0192,.0038),(.0188,.0031),(0,.0031)],gld,(0,0,0),(0,0,0),40); plane(.036,.036,(0,0,.00325),M('wtok',lambda k:(k.mix(k.ramp(k.sep(k.img('way_tok'))[2],.2,.7),(168,118,38),(244,204,104)),.22,[(k.sep(k.img('way_tok'))[2],.6,.0008)]),1,1),(-90,0,0))
t_=open(HERE+'/make_items2.py').read(); exec(t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):],globals())
