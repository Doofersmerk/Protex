"""Sounds of the ARCADE: a room full of games that play to nobody, the buzz of neon, slow music of a closed mall, four machines' voices, and what one hears when one plays.  python3 tools/make_sounds4.py    Every tune in here was made up for this game."""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:11]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(64)
sq=lambda f,d,w=.5:sg.square(2*np.pi*f*t(d),w); tr=lambda f,d:sg.sawtooth(2*np.pi*f*t(d),.5); hz=lambda k:440*2**(k/12)
def nt(k,d,w=.5,dec=.18,v=.5): T=t(d); return sq(hz(k),d,w)*np.exp(-T/dec)*np.minimum(1,T/.003)*np.minimum(1,np.maximum(0,d-T)/.004)*v
def sweep_(f0,f1,d,w=.5,c=1.): T=t(d); f=f0*(f1/f0)**((T/d)**c); return sg.square(2*np.pi*np.cumsum(f)/SR,w)
def loop_(x,n0): y=x[:n0].copy(); m=len(x)-n0; y[:m]+=x[n0:n0+m]; return y
crush=lambda x,b=5:np.round(x*2**b)/2**b
# four machines that call for players: a few bars each, thin and bright, out of a paper cone. They loop
def seq(mel,bass,beat,w=.5,lead=0,arp=None):
    n=sum(l for _,l in mel)*beat; N0=int(n*SR); x=np.zeros(N0+SR); u=0
    for k,l in mel:
        if k is not None: put(x,nt(k+lead,min(l*beat*.92,.5),w,.22),u)
        u+=l*beat
    b=beat*.5
    for i in range(int(round(n/b))):
        k=bass[(i//4)%len(bass)]; put(x,tr(hz(k-24+(12 if i%4==2 else 0)),b*.8)*env(int(b*.8*SR)+0,.003,.12)[:len(t(b*.8))]*.55,i*b)
        if arp: put(x,nt(k+arp[i%len(arp)],b*.5,.125,.06,.18),i*b+b*.5)
        if i%2==1: put(x,hp(N(.03),5000)*env(int(.03*SR),.0005,.008)*.25,i*b)
    y=loop_(x,N0); return crush(bp(y/np.abs(y).max(),220,5200),6)
save('arc_t0',seq([(0,1),(3,1),(7,1),(12,1),(10,1),(7,1),(8,2),(5,1),(8,1),(12,1),(15,1),(14,2),(11,2),(0,1),(3,1),(7,1),(12,1),(15,1),(14,1),(12,2),(8,1),(7,1),(5,1),(2,1),(3,4)],[0,-4,-7,-5,0,-4,-7,-5],.17,.25,0,[0,7,12,7]),.6,True)
save('arc_t1',seq([(4,2),(4,1),(7,1),(9,2),(7,2),(12,2),(9,1),(7,1),(4,4),(2,2),(2,1),(4,1),(7,2),(4,2),(2,2),(0,1),(-3,1),(0,4)],[0,0,5,5,-3,-3,-5,-5],.15,.5,0,[0,4,7,12]),.6,True)
save('arc_t2',seq([(12,1),(None,1),(12,1),(None,1),(15,1),(12,1),(10,1),(7,1),(8,1),(None,1),(8,1),(None,1),(12,1),(8,1),(7,1),(3,1),(5,1),(7,1),(8,1),(10,1),(12,2),(15,2),(14,1),(12,1),(11,1),(8,1),(7,4)],[0,0,-4,-4,-7,-7,-5,-5],.125,.125,0,None),.55,True)
save('arc_t3',seq([(-12,2),(-9,2),(-5,2),(0,4),(-1,2),(-4,2),(-5,2),(-7,2),(-4,2),(0,2),(3,4),(2,2),(-1,2),(-5,2)],[-12,-16,-19,-17],.21,.5,12,[0,3,7,3]),.55,True)
# the bed: many of them at once, far off, through walls and carpet; blips, falling whistles, a crowd of nobody
D=24.; n0=int(D*SR); x=np.zeros(n0+4*SR)
from scipy.io import wavfile
for i in range(120): u=g.random()*D; k=g.integers(-6,30); w=(.125,.25,.5)[g.integers(3)]; q=g.random(); put(x,(nt(k,.09,w,.05)*.5 if q<.5 else (sweep_(hz(k+12),hz(k-14),.35,w)*np.exp(-t(.35)/.2)*.25 if q<.7 else (sweep_(hz(k-8),hz(k+16),.22,w)*.2 if q<.85 else lp(N(.4),1400)*env(int(.4*SR),.002,.12)*1.1)))*(.2+.8*g.random()),u)
for r_ in range(9):
    u0=g.random()*D; st=g.choice([.11,.125,.16]); ks=g.integers(-5,20,8); v=.12+.2*g.random()
    for i in range(g.integers(16,48)): put(x,nt(ks[i%8]+(12 if i%16>7 else 0),st*.8,.25,.07)*v,(u0+i*st)%D)
x=room(x,2.4,1.1); y=loop_(x,n0); y=bp(y,150,1500); y/=np.abs(y).max(); q=lp(np.resize(N(D+1),n0),160); q/=np.abs(q).max(); save('arc_bed',y+.16*q,.6,True)
# neon: mains hum with its thirds, the crackle of an old transformer
D=6.; T=t(D); f=lambda k:round(k*D)/D; w=lambda k,p=0:np.sin(2*np.pi*f(k)*T+p); z=.5*w(120)+.34*w(240,1)+.22*w(360,2)+.18*w(600)+.12*w(1080)+.07*w(2280)*(.7+.3*w(.5)); q=np.resize(N(D+1),len(T)); z+=bp(q,2600,7000)*.05*(sg.square(2*np.pi*f(120)*T,.2)>0); [put(z,hp(N(.004),3000)*env(int(.004*SR),.0002,.001)*g.random()*.8,g.random()*5.9) for _ in range(16)]; save('arc_buzz',z,.5,True)
# the mall's own music, long after closing: an electric piano and a string pad on a tape that runs too slowly
beat=.82; bars=16; D=bars*4*beat; T=t(D+3.); x=np.zeros(len(T)+SR)
CH=[(0,[4,7,11,14]),(-3,[3,7,10,14]),(5,[4,7,11,14]),(7,[4,7,10,14]),(4,[3,7,10,14]),(-3,[4,7,10,13]),(2,[3,7,10,14]),(7,[4,9,10,14])]*2
def ep(k,d,v): T=t(d); f=261.63*2**((k-4)/12); return (np.sin(2*np.pi*f*T+1.1*np.sin(2*np.pi*f*T)*np.exp(-T/.5)+.35*np.sin(2*np.pi*f*7*T)*np.exp(-T/.05))*np.exp(-T/1.5)*np.minimum(1,T/.004)*np.minimum(1,np.maximum(0,d-T)/.2))*v
def pad(k,d,v): T=t(d); f=261.63*2**((k-4)/12); return sum(sg.sawtooth(2*np.pi*f*(1+q)*T+p) for q,p in ((-.003,0),(.0027,2),(.0006,4)))*np.minimum(1,T/1.1)*np.minimum(1,np.maximum(0,d-T)/1.2)*v
for i,(r_,c) in enumerate(CH):
    u=i*4*beat; put(x,ep(r_-12,3.4*beat,.5),u); put(x,ep(r_-12+7,1.4*beat,.25),u+2.5*beat); [put(x,ep(r_+k,2.6*beat,.24),u+j*.03+(0 if i%2 else .5*beat)) for j,k in enumerate(c)]; [put(x,ep(r_+k,1.5*beat,.15),u+2.5*beat+j*.02) for j,k in enumerate(c[1:])]; [put(x,lp(pad(r_+k-12,4*beat+1.2,.05),900),u) for k in c]
for k,b,l in ((14,1,1.5),(16,2.5,1),(19,3.5,2),(18,8,1),(14,9,2.5),(11,13,2),(14,16.5,1),(16,17.5,1),(21,18.5,3),(19,24,2),(16,26,1),(14,27,3),(12,32.5,1.5),(14,34,1),(16,35,3),(19,40,1),(18,41,1),(14,42,3),(11,48,2),(9,50,1),(11,51,3),(14,56,2),(12,58,2),(11,60,3)): put(x,ep(k,l*beat+.8,.34),b*beat)
x=room(x,3.2,.9); n0=int(D*SR); y=x[:n0].copy(); m=min(len(x)-n0,n0); y[:m]+=x[n0:n0+m]; wow=np.arange(n0)+SR*(.0060*np.sin(2*np.pi*round(.33*D)/D*np.arange(n0)/SR)+.0012*np.sin(2*np.pi*round(4.1*D)/D*np.arange(n0)/SR)); y=np.interp(wow%n0,np.arange(n0),y); y=bp(y,110,2600); y/=np.abs(y).max(); save('arc_mall',np.tanh(y*1.4)*.8+bp(N(D)[:n0],400,4000)*.006,.5,True)
# playing: the coin goes in, a button, a shot, something bursts, it is over, a prize, a step
x=np.zeros(int(.75*SR)); put(x,nt(14,.08,.5,.09),0); put(x,nt(19,.08,.5,.09),.075); put(x,nt(26,.55,.25,.22),.15); save('arc_coin',x,.6)
x=np.zeros(int(.10*SR)); put(x,modes(.06,[1400,2600,4100],[.008,.005,.003])*.8,.002); put(x,modes(.05,[900,1900],[.006,.004])*.5,.045); save('arc_btn',x,.45)
save('arc_shot',crush(sweep_(1900,260,.16,.25)*np.exp(-t(.16)/.09)),.4); x=crush(lp(N(.5),3200),3)[:int(.5*SR)]*np.exp(-t(.5)/.13)+sweep_(300,50,.5)*np.exp(-t(.5)/.10)*.4; save('arc_boom',x,.6)
x=np.zeros(int(1.7*SR)); [put(x,nt(k,.30,.5,.3)+0,i*.20) for i,k in enumerate((7,6,5,4))]; put(x,sweep_(hz(3),hz(-14),.8,.5)*np.exp(-t(.8)/.5)*.4,.82); save('arc_lose',room(x,.6,.2),.6)
x=np.zeros(int(1.5*SR)); [put(x,nt(k,.14,.25,.14),i*.085) for i,k in enumerate((0,4,7,12,7,12,16,19,24))]; put(x,nt(24,.5,.25,.35)+nt(16,.5,.25,.35)*.6,.80); save('arc_win',room(x,.6,.2),.6)
save('arc_tick',nt(19,.045,.125,.025),.35); save('arc_jump',crush(sweep_(280,900,.17,.5,.7)*np.exp(-t(.17)/.14)),.4)
