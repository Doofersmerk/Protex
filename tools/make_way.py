"""The way out: the steel door in Level 0, its panel, and the four parts that open it.  python3 tools/make_way.py labels   then PART=wy python3 tools/make_way.py   then pack_way.py, make_astc.py props_way_c props_way_n"""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__))
if len(sys.argv)>1 and sys.argv[1]=='labels':
    from PIL import Image,ImageDraw,ImageFont,ImageFilter; import numpy as np; F='/home/claude/work/f/'; O='/home/claude/work/lab/'; T=lambda d,x,y,s,z,c,f='oswald-600',a='mm':d.text((x,y),s,font=ImageFont.truetype(F+f+'.ttf',z),fill=c,anchor=a)
    def worn(im,sd,k=.5): g=np.random.default_rng(sd); a=np.asarray(im.convert('RGB')).astype('f4'); h,w=a.shape[:2]; n=np.asarray(Image.fromarray((g.random((h//6,w//6))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255; n2=np.asarray(Image.fromarray((g.random((h//60+2,w//60+2))*255).astype('u1')).resize((w,h),Image.BICUBIC)).astype('f4')/255; m=np.clip((n*.6+n2*.7-.86)*5,0,1)[...,None]*k; return Image.fromarray((a*(1-m)+np.array([96,84,66])*m).astype('u1'))
    im=Image.new('RGB',(800,1500),(196,190,170)); d=ImageDraw.Draw(im); K=(30,28,26); d.rectangle((16,16,784,1484),outline=K,width=6); T(d,400,96,'OUTSIDE',118,(150,24,20),'oswald-700'); d.rectangle((60,170,740,176),fill=K); T(d,400,470,'POWER   60 A',64,K); T(d,230,988,'MASTER',54,K); T(d,570,988,'TOKEN',54,K); T(d,400,1260,'ALL FOUR LAMPS',56,K); T(d,400,1330,'THEN TURN THE WHEEL',56,K); T(d,400,1430,'no return',52,(110,30,26),'barlow-condensed-600'); worn(im,2).save(O+'way_panel.png')
    im=Image.new('RGB',(1200,400),(16,40,24)); d=ImageDraw.Draw(im); T(d,600,205,'WAY OUT',300,(236,240,226),'oswald-700'); worn(im,4,.35).save(O+'way_sign.png')
    im=Image.new('RGB',(1024,512),(206,160,30)); d=ImageDraw.Draw(im); [d.polygon([(x,0),(x+90,0),(x-160,512),(x-250,512)],fill=(24,22,20)) for x in range(0,1400,180)]; worn(im,5,.7).save(O+'way_haz.png')
    im=Image.new('RGB',(512,256),(228,222,204)); d=ImageDraw.Draw(im); d.rectangle((0,0,512,40),fill=(170,30,24)); T(d,256,112,'60 A',96,(30,28,26),'oswald-700'); T(d,256,200,'250 V  SLOW',44,(30,28,26)); worn(im,7,.4).save(O+'way_fuse.png')
    im=Image.new('RGB',(512,512),(120,84,22)); d=ImageDraw.Draw(im); d.ellipse((20,20,492,492),outline=(250,240,200),width=14); d.ellipse((52,52,460,460),outline=(250,240,200),width=5); d.pieslice((150,120,390,360),40,320,fill=(250,240,200)); d.pieslice((205,120,425,340),40,320,fill=(120,84,22)); T(d,256,416,'ONE WAY',58,(250,240,200),'oswald-700'); [d.regular_polygon((x,y,16),5,fill=(250,240,200)) for x,y in ((330,190),(360,250),(320,300))]; im.save(O+'way_tok.png'); im=Image.new('RGB',(256,256),(120,84,22)); d=ImageDraw.Draw(im); T(d,128,124,'M',190,(250,240,200),'oswald-700'); im.save(O+'way_m.png'); sys.exit()
s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]
def paint_(n,c,rust=.42,chip=.62): # old paint on steel: runs of rust, chips down to the metal
    def fn(k): a=k.m('MULTIPLY',k.ramp(k.noise(3.4,6),1-rust-.05,1-rust+.18),k.ramp(k.noise(26,5),.36,.66)); b=k.ramp(k.noise(60,4),chip,chip+.05); base=k.mix(k.ramp(k.noise(8,5,k.st(1,1,.12)),.3,.7),c,tuple(int(v*.76) for v in c)); q=k.mix(a,base,k.mix(k.ramp(k.noise(80,4),.35,.65),(74,38,18),(128,70,32))); q=k.mix(b,q,(120,118,112)); return q,k.ramp(k.noise(30,4),.3,.7,.34,.66),[(k.noise(70,4),.35,.0012),(b,-.5,.0006),(a,.4,.0010)]
    return M(n,fn)
stl=paint_('wstl',(92,104,100)); stl2=paint_('wstl2',(64,72,70),.50); bare=solid('wbare',(140,138,132),.34,1,(104,78,54),.0014,.25,120,.3,.6); drk=solid('wdrk',(18,18,19),.5,0,(60,52,44),.0014,.08); brs=solid('wbrs',(188,140,62),.26,1,(120,84,40),.0008,.18,140,.16); gld=solid('wgld',(226,176,70),.20,1,(170,120,46),.0006,.10,160,.1); cer=solid('wcer',(216,206,186),.30,0,(150,132,104),.0008,.10); crom=solid('wcrm',(190,190,188),.14,1,(140,130,116),.0005,.06)
lab=lambda n,file,r=.42,mt=0,d=.0004:M(n,lambda k:(lambda im:(im,r,[(k.sep(im)[0],.4,d)]))(k.img(file)),1,mt) if 0 else M(n,lambda k:(k.img(file),r,[(k.noise(60),.2,.0004)]),1)
pnl=lab('wpnl','way_panel'); sgn=lab('wsgn','way_sign'); haz=lab('whaz','way_haz',.5); fsl=lab('wfsl','way_fuse',.36)
bolt=lambda x,z,y,r=.013,m=bare:lathe([(0,0),(r*1.25,0),(r*1.25,r*.22),(r,r*.24),(r*.96,r*.62),(r*.72,r*.80),(0,r*.86)],m,(x,y,z),(90,0,0),6,smooth=False) if 0 else lathe([(0,0),(r*1.25,0),(r*1.25,r*.22),(r,r*.24),(r*.96,r*.62),(r*.72,r*.80),(0,r*.86)],m,(x,y,z),(90,0,0),10)
@D('w_frame',1536)
def _(): # its back is y=0, the opening is 1.0 x 2.08; the panel hangs to the right of it
    for s in (-1,1): box(.13,.14,2.21,(s*.565,-.07,1.105),stl,.006); box(.035,.05,2.09,(s*.4825+s*.0,-.025,1.045),stl2,.004); [bolt(s*.565,z,-.141,.015) for z in (.14,.55,.96,1.37,1.78,2.12)]; box(.020,.03,2.05,(s*.622,-.15,1.03),bare,.003) if 0 else None
    box(1.26,.14,.13,(0,-.07,2.145),stl,.006); [bolt(x,2.145,-.141,.015) for x in (-.36,-.12,.12,.36)]; box(1.0,.17,.030,(0,-.085,.015),bare,.004); box(.98,.001,.10,(0,-.1712,.0) if 0 else (0,-.0005,2.3),drk,0) if 0 else None
    # hinges on the left side
    for z in (.32,1.06,1.80): cyl(.026,.20,(-.505,-.150,z),bare,n=20); [cyl(.030,.012,(-.505,-.150,z+q),bare,n=20) for q in (-.105,.105)]; box(.10,.012,.15,(-.565,-.146,z),bare,.003)
    # the sign above
    box(.86,.10,.30,(0,-.05,2.42),stl2,.006); plane(.80,.25,(0,-.1012,2.42),sgn); [sweep([(-.41,-.103,2.42+s*.134),(.41,-.103,2.42+s*.134)],.014,.010,bare,3,6,(0,0,1),40) for s in (-1,1)]; [sweep([(s*.412,-.103,2.288),(s*.412,-.103,2.552)],.014,.010,bare,3,6,(1,0,0),40) for s in (-1,1)]
    # the panel
    X=.95; box(.44,.10,.80,(X,-.05,1.38),stl,.010); plane(.40,.75,(X,-.1006,1.38),pnl); [bolt(X+s*.200,1.38+t*.375,-.1006,.009) for s in (-1,1) for t in (-1,1)]
    box(.26,.030,.11,(X,-.110,1.60),drk,.006); [ (box(.040,.034,.060,(X+s*.090,-.132,1.60),brs,.003),sweep([(X+s*.090,-.150,1.572),(X+s*.090,-.164,1.578),(X+s*.090,-.168,1.60)],.034,.0028,brs,3,4,(1,0,0),40),sweep([(X+s*.090,-.150,1.628),(X+s*.090,-.164,1.622),(X+s*.090,-.168,1.60)],.034,.0028,brs,3,4,(1,0,0),40)) for s in (-1,1)]
    lathe([(0,0),(.042,0),(.042,.004),(.036,.009),(.030,.010),(0,.010)],brs,(X-.088,-.1006,1.36),(90,0,0),30); cyl(.0085,.004,(X-.088,-.1115,1.368),darkm,(90,0,0),16); box(.0075,.004,.026,(X-.088,-.1115,1.353),darkm,0)
    lathe([(0,0),(.044,0),(.044,.005),(.038,.011),(0,.012)],gld,(X+.088,-.1006,1.36),(90,0,0),30); box(.0075,.004,.050,(X+.088,-.1135,1.36),darkm,0)
    for i in range(4): x=X-.132+i*.088; lathe([(.0,0),(.026,0),(.026,.006),(.021,.012),(.0205,.006),(0,.006)],crom,(x,-.1006,1.215),(90,0,0),24)
    tube([(X+.13,-.05,1.78),(X+.13,-.05,2.0),(X+.13,-.05,2.60)],.016,bare,12,0); [box(.075,.010,.020,(X+.13,-.030,z),bare,.002) for z in (1.92,2.35)]; tube([(X-.10,-.05,1.78),(X-.10,-.05,1.90),(X-.16,-.05,2.06),(X-.34,-.05,2.10)],.012,rubber,10,.02)
@D('w_leaf',1536)
def _(): # hinge at x=0, 0.98 wide, 2.06 high, 60 mm thick, its middle plane is y=0
    box(.98,.060,2.05,(.49,0,1.045),stl,.006)
    for s in (-1,1):
        y=s*.034; [box(.94,.010,.075,(.49,y,z),stl2,.003) for z in (.075,2.015)]; [box(.075,.010,1.90,(x,y,1.045),stl2,.003) for x in (.045,.935)]; box(.86,.010,.085,(.49,y,1.045),stl2,.003); [box(1.16,.009,.060,(.49,y,z),stl2,.003,(0,a,0)) for z,a in ((.56,46.5),(.56,-46.5))] if 0 else None
        [box(.030,.012,.80,(x,y,.56),stl2,.003) for x in (.27,.49,.71)]; [bolt(x,z,s*.039,.011) if s<0 else None for x in (.045,.935) for z in (.075,.40,.72,1.045,1.38,1.70,2.015)]; [bolt(x,z,-.039,.011) if s<0 else None for x in (.27,.49,.71) for z in (.075,2.015)]
    plane(.86,.16,(.49,-.0305,1.86),haz); box(.36,.012,.36,(.49,-.036,1.36),stl2,.004); lathe([(0,0),(.115,0),(.115,.010),(.104,.016),(.060,.018),(.056,.030),(.040,.034),(.036,.050),(0,.050)],bare,(.49,-.040,1.36),(90,0,0),36); box(.026,.026,.045,(.49,-.105,1.36),bare,.002); [bolt(.49+.088*math.cos(a),1.36+.088*math.sin(a),-.054,.009) for a in (.52,1.57,2.62,3.67,4.71,5.76)]
    [ (cyl(.017,1.15 if q>0 else .92,(.49,-.052,1.36+q*(.20+(.29 if q>0 else .23)*1.0)),bare,n=14) if 0 else None) for q in (-1,1)]; [cyl(.015,z1-z0,(.49,-.048,(z0+z1)/2),bare,n=14) for z0,z1 in ((1.53,2.05),(.03,1.19))]; [box(.060,.030,.030,(.49,-.045,z),stl2,.003) for z in (1.72,.90,.30)]
    cyl(.015,.27,(.80,-.048,1.36),bare,(0,90,0),14); box(.030,.030,.060,(.84,-.045,1.36),stl2,.003)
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
