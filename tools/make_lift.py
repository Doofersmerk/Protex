"""The buttons of the hotel's lifts: the plate inside, the plate outside, and every button on its own.  python3 tools/make_lift.py labels   then PART=lf python3 tools/make_lift.py   then pack_hotel.py"""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); LB=[str(i) for i in range(1,9)]
if len(sys.argv)>1 and sys.argv[1]=='labels':
    from PIL import Image,ImageDraw,ImageFont; F='/home/claude/work/f/'; O='/home/claude/work/lab/'
    def cap(n,fn,bg=(228,216,184)): im=Image.new('RGB',(512,512),bg); d=ImageDraw.Draw(im); [d.ellipse((256-r,256-r,256+r,256+r),outline=(150,128,84),width=w) for r,w in ((226,7),(212,3))]; fn(d); im.save(O+n+'.png')
    I=(34,24,16); T=lambda t,s=330,y=250:(lambda d:d.text((256,y),t,font=ImageFont.truetype(F+'oswald-700.ttf',s),fill=I,anchor='mm'))
    for t in LB: cap('lb_'+t,T(t),(228,216,184) if t<'7' else (214,170,84))
    tri=lambda d,P:d.polygon(P,fill=I); cap('lb_open',lambda d:(tri(d,[(222,150),(222,362),(110,256)]),tri(d,[(290,150),(290,362),(402,256)]))); cap('lb_shut',lambda d:(tri(d,[(120,150),(120,362),(232,256)]),tri(d,[(392,150),(392,362),(280,256)]))); cap('lb_up',lambda d:tri(d,[(256,130),(372,350),(140,350)])); cap('lb_dn',lambda d:tri(d,[(256,382),(372,162),(140,162)]))
    def bell(d): d.pieslice((156,130,356,330),180,360,fill=(250,240,220)); d.polygon([(156,228),(356,228),(392,340),(120,340)],fill=(250,240,220)); d.ellipse((226,330,286,390),fill=(250,240,220)); d.ellipse((240,104,272,136),fill=(250,240,220))
    cap('lb_bell',bell,(170,30,26))
    im=Image.new('RGB',(960,2160),(150,112,54)); d=ImageDraw.Draw(im); t=lambda x,y,s,z,f='oswald-600':d.text((x,y),s,font=ImageFont.truetype(F+f+'.ttf',z),fill=(40,26,12),anchor='mm'); t(480,60,'FLOOR',58); t(480,2092,'8 PERSONS   630 KG',40); im.save(O+'lb_plate.png'); sys.exit()
s_=open(HERE+'/make_hotel.py').read(); exec(s_[:s_.index("def _mahd(k)")].replace('__file__','"'+HERE+'/make_hotel.py"'),globals()); model_defs=[]
def eng(k): # brass with the engraving of the label in it
    im=k.img('lb_plate'); c=k.mix(k.ramp(k.noise(140,3,k.st(1,.03,1)),.3,.7),(140,102,48),(176,134,70)); c=k.mix(k.m('MULTIPLY',k.ramp(k.noise(9,5),.48,.78),.45),c,(96,66,30)); return k.mix(k.ramp(k.sep(im)[0],.05,.12),(196,150,80),k.mix(k.ramp(k.noise(140,3,k.st(1,.03,1)),.3,.7),(30,22,14),(44,33,21))),k.ramp(k.noise(30),.3,.7,.24,.42),[(k.noise(200,3,k.st(1,.03,1)),.12,.0004),(k.sep(im)[0],.5,.0010)]
engr=M('engr',eng,1); dkb=solid('dkb',(84,58,26),.40,1,(150,110,56),.0010,.1); scr=lambda x,z,y=-.0045:(lathe([(0,0),(.0052,0),(.0052,.0010),(.0036,.0024),(0,.0027)],brassm,(x,y,z),(90,0,0),14),box(.0082,.0012,.0011,(x,y-.0024,z),darkm,0,(0,(x*900+z*700)%90,0)))
ring_=lambda x,z,y=-.0050,r=.0270:lathe([(r-.0050,.0),(r-.0046,.0046),(r-.0030,.0062),(r-.0008,.0052),(r,.0022),(r+.0004,0)],brassm,(x,y,z),(90,0,0),30)
POS=[((-1 if i%2==0 else 1)*.052,-.085+i//2*.066) for i in range(8)]+[(-.052,-.157),(.052,-.157),(0,-.214)]
@D('h_liftp',512)
def _(): # 0.24 x 0.54; its back is y=0
    extr(rr(.240,.540,.012,5),.0050,brassm,.0014,(0,-.0025,0),(90,0,0),2); plane(.228,.528,(0,-.00515,0),engr); [ring_(x,z) for x,z in POS]; [scr(s*.107,t*.257) for s in (-1,1) for t in (-1,1)]
    box(.132,.0090,.066,(0,-.0092,.196),dkb,.0022); box(.112,.004,.048,(0,-.0133,.196),glzk,.0006); [sweep([(-.062,-.0145,.196+s*.0285),(.062,-.0145,.196+s*.0285)],.006,.004,brassm,3,6,(0,0,1),40) for s in (-1,1)]; [sweep([(s*.0605,-.0145,.169),(s*.0605,-.0145,.223)],.006,.004,brassm,3,6,(1,0,0),40) for s in (-1,1)]
    [cyl(.0022,.002,(-.048+i%9*.012,-.0052,.146+i//9*.009),darkm,(90,0,0),8) for i in range(18)]; lathe([(.0052,0),(.0100,0),(.0096,.003),(.0052,.0034)],brassm,(.088,-.005,-.214),(90,0,0),18); box(.0022,.002,.0085,(.088,-.0062,-.214),darkm,0)
glzk=solid('glzk',(10,5,3),.05,0,(20,10,6),.0004,.01,10,.02,.1)
@D('h_call',384)
def _(): # outside: 0.10 x 0.24, on a wooden block
    box(.122,.012,.262,(0,-.006,0),mahx,.004); extr(rr(.098,.236,.008,4),.0045,brassm,.0012,(0,-.0142,0),(90,0,0),2); [ring_(0,z,-.0162,.0275) for z in (.034,-.034)]; [scr(s*.038,t*.107,-.0162) for s in (-1,1) for t in (-1,1)]; [box(.052,.0008,.0016,(0,-.0166,z),darkm,0) for z in (.080,-.080)]; lathe([(.0040,0),(.0078,0),(.0074,.0026),(.0040,.003)],brassm,(0,-.0162,-.092),(90,0,0),16)
def capm(n): # a button: ivory, its sign cut into it; it shines when it is asked for. Its back is y=0, 7 mm high
    m=GLW(n)
    o=grid(lambda u,v:(lambda q,a:(q[0]*math.cos(a),-q[1],q[0]*math.sin(a)))([(.0208,0),(.0206,.0040),(.0196,.0062),(.0168,.0072),(.0100,.0068),(0,.0064)][round(v*5)],-6.28319*u),30,5,m,cu=True,smooth=50,lab=lambda u,v,p:(p[0]/.0425+.5,p[2]/.0425+.5)); return o
def GLW(n):
    def fn(k): im=k.img('lb_'+n); c=k.mix(k.m('MULTIPLY',k.ramp(k.noise(60,5),.5,.8),.25),im,(110,84,50)); return c,.24,[(k.sep(im)[0],.35,.0008)]
    return M('cap_'+n,fn,0,0,.5)
for n_ in LB+['open','shut','up','dn','bell']: D('h_lb'+n_,128)(lambda n=n_:capm(n))
t_=open(HERE+'/make_items2.py').read(); exec(t_[t_.index("# ================================================================ build, unwrap, bake\nnames=[]"):],globals())
