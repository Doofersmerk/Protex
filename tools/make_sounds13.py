"""Level 94 and who lives there: old beams under load, a heavy foot on grass, knocks at a door, fingers on glass, wind chimes, a ball.  python3 tools/make_sounds13.py    Nothing recorded, nothing copied."""
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:8]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(94)
S=lambda d:np.zeros(int(d*SR)); nb=lambda d,a,b,at,de:bp(N(d),a,b)*env(int(d*SR),at,de); wob=lambda n,f,s:lp(np.random.default_rng(s).standard_normal(n),f)*(SR/f/3)**.5
def shape(x,pts): T=np.arange(len(x))/SR; return x*np.interp(T,*zip(*pts))
def ring(e,F,Q): # a body of wood: what goes in comes out as its own notes
    o=np.zeros(len(e))
    for f,q,a in zip(F,Q,(1,.8,.6,.45,.3,.2)): b,c=sg.iirpeak(f,q,SR); o+=a*sg.lfilter(b,c,e)
    return o
def creak(d,rate,body,seed,dirt=.3): # fibres that hold and let go, faster or slower. rate: (seconds, times a second)
    r=np.random.default_rng(seed); n=int(d*SR); T=np.arange(n)/SR; f=np.interp(T,*zip(*rate))*(1+.18*wob(n,7,seed)+.10*wob(n,31,seed+1)); ph=np.cumsum(np.maximum(3,f))/SR; k=np.diff(np.floor(ph),prepend=0)>0; e=np.zeros(n); i=np.nonzero(k)[0]; e[i]=r.uniform(.35,1.,len(i))*np.where(r.random(len(i))<.10,1.9,1); e=sg.lfilter([1],[1,-.86],e); e+=dirt*.05*r.standard_normal(n)*np.interp(T,*zip(*rate))/60
    return ring(e,[b*(1+.02*seed%1*.1) for b in body],(14,20,24,26,22,16))
def thump(d,f,seed): n=int(d*SR); T=t(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.5*np.exp(-T*55)))/SR)*np.exp(-T*13)+lp(np.random.default_rng(seed).standard_normal(n),420)*env(n,.002,.045)*2.2
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None; do=lambda k:not only or k in only; fin=lambda x,d:x*np.minimum(1,np.maximum(0,(len(x)/SR-np.arange(len(x))/SR)/d))
if do('creak'): # four long groans, each other
    for i,(d,rt,b) in enumerate([(2.3,[(0,22),(.5,58),(1.2,34),(1.9,70),(2.3,40)],(190,330,610,1010,1630,2500)),(1.7,[(0,90),(.4,46),(1.1,28),(1.7,18)],(150,270,480,880,1400,2100)),(2.9,[(0,14),(1.0,24),(1.7,88),(2.2,120),(2.9,60)],(230,410,700,1230,1900,2900)),(1.2,[(0,40),(.3,105),(.7,140),(1.2,70)],(280,520,930,1500,2300,3300))]):
        x=shape(creak(d,rt,b,11+i*3),[(0,0),(.08,.5),(d*.45,1),(d*.8,.7),(d,0)]); save('w_creak'+str(i),room(x,.9,.22),.72)
if do('step'): # a beam comes down on turf; what it carries settles
    for i in range(3): x=S(1.05); put(x,thump(.5,46-4*i,70+i)*.95,.0); put(x,nb(.30,1200,5200,.012,.07)*.20,.015); put(x,shape(creak(.62,[(0,60+14*i),(.62,24)],(210+20*i,390,720,1150,1800,2700),80+i),[(0,0),(.05,1),(.62,0)])*.55,.10); put(x,ring(np.eye(1,int(.2*SR),3)[0]*20,(160,310,520,900,1300,1900),(8,9,9,9,9,9))*.4,.03); save('w_step'+str(i),x,.80)
if do('knock'): # knuckles of wood at a door: three, slow
    x=S(2.5)
    for j,t0 in enumerate((.05,.72,1.42)): e=np.zeros(int(.45*SR)); e[:60]=np.hanning(60)*(1,.9,1.1)[j]; put(x,ring(e,(98,176,305,520,860,1400),(9,10,11,10,9,8))*1.2+thump(.45,84,90+j)*.35,t0)
    save('w_knock',room(x,1.1,.26),.85)
if do('tap'): # finger ends on a pane, one after the other
    x=S(1.5); r=np.random.default_rng(5)
    for t0 in (.03,.10,.18,.27,.74,.80,.89,.97): e=np.zeros(int(.12*SR)); e[:14]=np.hanning(14); put(x,ring(e,(1450,2380,3620,5200,7100,9000),(18,22,24,24,20,18))*r.uniform(.6,1),t0+r.uniform(-.01,.01)); put(x,nb(.03,500,1800,.0008,.006)*.5,t0)
    save('w_tap',room(x,.5,.15),.62)
if do('call'): # every shutter and door it has, and something low behind them
    d=3.1; x=S(d); r=np.random.default_rng(8)
    for k in range(26): t0=.05+1.9*(k/26)**1.5+r.uniform(-.02,.02); e=np.zeros(int(.3*SR)); e[:40]=np.hanning(40); put(x,ring(e,(140*r.uniform(.8,1.3),290,540*r.uniform(.8,1.2),980,1600,2600),(7,8,9,9,8,8))*r.uniform(.3,1.)*(.4+.6*(1-k/26)),t0)
    T=t(d); f=np.interp(T,(0,.5,1.4,d),(38,61,52,30))*(1+.02*wob(len(T),9,3)); ph=2*np.pi*np.cumsum(f)/SR; lo=np.tanh((np.sin(ph)+.7*np.sin(2.01*ph)+.5*np.sin(3.03*ph+.5*np.sin(ph*.5)))*2.2)*(1+.5*np.sign(np.sin(ph*.5))*.5); x+=shape(lo,[(0,0),(.35,.8),(1.4,1),(2.3,.5),(d,0)])*.42; put(x,shape(creak(2.4,[(0,30),(.8,150),(1.4,190),(2.4,40)],(210,370,660,1180,1850,2800),31),[(0,0),(.4,1),(1.6,.8),(2.4,0)])*.9,.3); save('w_call',room(np.tanh(x*1.4),1.3,.25),.92)
if do('hit'): # a beam against somebody
    x=S(.9); put(x,thump(.5,62,40)*1.1,.0); put(x,nb(.22,200,1800,.001,.035)*1.0,0); e=np.zeros(int(.4*SR)); e[:30]=np.hanning(30); put(x,ring(e,(130,260,430,760,1220,2000),(8,8,8,8,8,8))*.9,.004); put(x,shape(creak(.5,[(0,150),(.5,40)],(220,400,760,1300,2000,3100),44),[(0,1),(.5,0)])*.35,.08); save('w_hit',np.tanh(x*1.3),.95)
if do('fall'): # it comes apart at the knees
    x=S(2.6); r=np.random.default_rng(12); put(x,shape(creak(.9,[(0,40),(.9,160)],(170,300,560,990,1500,2400),51),[(0,0),(.3,1),(.9,.6)])*.8,0)
    for k,t0 in enumerate((.62,.80,.95,1.02,1.20,1.33,1.58,1.9)): e=np.zeros(int(.35*SR)); e[:36]=np.hanning(36); put(x,ring(e,(90*r.uniform(.9,1.5),210*r.uniform(.8,1.2),390,720,1180,1900),(7,8,8,8,8,7))*r.uniform(.5,1.1)*(1 if k<5 else .5)+thump(.35,50+6*k,60+k)*.5*(1 if k<5 else .3),t0)
    save('w_fall',room(x,.9,.18),.92)
if do('bang'): # both hands flat against the wall, from outside
    x=S(1.6)
    for t0,a in ((.02,1),(.10,.8)): e=np.zeros(int(.6*SR)); e[:70]=np.hanning(70); put(x,ring(e,(72,128,210,360,610,1020),(8,9,9,9,8,8))*1.3*a+thump(.6,58,33)*.7*a,t0)
    r=np.random.default_rng(6)
    for k in range(14): e=np.zeros(int(.1*SR)); e[:12]=np.hanning(12); put(x,ring(e,(1900,2900,4300,5600,7000,8800),(20,20,20,20,18,16))*r.uniform(.1,.4),.06+r.random()*.35)
    save('w_bang',room(x,.8,.24),.95)
if do('turn'): # a house that is not any more what it was: far down, and the wood of it answers
    d=2.6; T=t(d); x=np.sin(2*np.pi*np.cumsum(np.interp(T,(0,1.2,d),(44,31,26)))/SR)*np.interp(T,(0,.5,1.5,d),(0,1,.6,0))*.8; x[:int(2.2*SR)]+=shape(creak(2.2,[(0,10),(.9,38),(1.5,96),(2.2,20)],(160,300,520,940,1480,2300),61),[(0,0),(.6,.7),(1.5,1),(2.2,0)])*.6; save('w_turn',room(x,1.2,.3),.72)
tube=lambda f,d,v,s: sum(a*np.sin(2*np.pi*f*q*t(d)*(1+.0004*s*i)+i)*np.exp(-t(d)*k) for i,(q,a,k) in enumerate(((1,1,1.1),(2.756,.55,2.0),(5.404,.28,3.8),(8.933,.10,6.5))))*v*np.minimum(1,t(d)/.0012)
if do('chime'): # five tubes; only one of the three ways they ring has the wrong note in it
    for i,seq in enumerate([((0,0,.9),(.16,2,.6),(.42,4,.7),(.80,1,.5),(1.30,3,.35)),((0,3,.8),(.21,1,.7),(.36,0,.55),(.92,2,.5)),((0,4,1),(.07,0,.9),(.15,5,1),(.24,2,.8),(.31,5,.9),(.43,1,.8),(.52,5,.8),(.70,3,.7),(.84,5,.6),(1.05,0,.5))]):
        x=S(4.2)
        for t0,n,v in seq: put(x,tube((1046.5,1174.7,1396.9,1568.,1760.,1108.7)[n],3.0,v*.5,i+n),t0+.01); put(x,nb(.012,3000,9000,.0006,.003)*.12*v,t0+.01)
        save('chime'+str(i),fin(room(x,1.,.12),.4),.62 if i<2 else .8)
if do('ball'): # cork and leather on a board, on turf; into a hand
    x=S(.35); put(x,modes(.3,[420,910,1580,2600],[.030,.018,.010,.006])*.9,0); put(x,nb(.05,700,5000,.0006,.008)*.8,0); save('ball_hit',x,.85); x=S(.3); put(x,thump(.25,88,7)*.8,0); put(x,nb(.10,900,4200,.003,.022)*.4,0); save('ball_turf',x,.6)
if do('ceram'): # a gnome that is set down
    x=S(.4); put(x,modes(.35,[980,1720,2610,3900],[.05,.03,.02,.012])*.8,0); put(x,nb(.04,500,2600,.0008,.008)*.6,0); save('ceram',x,.6)
if do('knob'): # brass on brass: it goes onto its spindle, and turns
    x=S(.9); put(x,modes(.5,[1320,2240,3510,5230],[.09,.06,.04,.02])*.5,0); put(x,nb(.06,600,3200,.001,.012)*.7,.0); put(x,modes(.3,[890,1630,2750],[.03,.02,.01])*.8,.34); put(x,nb(.05,400,2400,.001,.014)*.9,.35); save('knob',x,.75)
if do('low'): # near it: a house with nobody in it, humming; loops
    d=9.; T=t(d); x=sum(a*np.sin(2*np.pi*round(f*d)/d*T+f)*(1+.35*np.sin(2*np.pi*k/d*T+f)) for f,a,k in ((48.2,1,2),(49.1,.8,3),(96.7,.35,5),(146.,.16,4),(193.4,.07,7))); w=bp(N(d),70,330)*.5; x=x*.5+w*(.6+.4*np.sin(2*np.pi*3/d*T))
    for t0 in (1.7,4.9,7.2): put(x,shape(creak(1.1,[(0,12),(1.1,26)],(170,300,520,900,1400,2100),int(t0*10)),[(0,0),(.4,1),(1.1,0)])*.22,t0)
    save('w_low',loop(x,.6),.60,True,64)
