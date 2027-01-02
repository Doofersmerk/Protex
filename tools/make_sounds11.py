"""What the Gaunt sounds like: a throat with too much in it, bare wet feet, and what it does to doors and people.  python3 tools/make_sounds11.py    Nothing recorded, nothing copied."""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:8]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(612)
S=lambda d:np.zeros(int(d*SR)); nb=lambda d,a,b,at,de:bp(N(d),a,b)*env(int(d*SR),at,de); wob=lambda n,f,s:lp(np.random.default_rng(s).standard_normal(n),f)*(SR/f/3)**.5
def throat(d,pitch,vow,seed,wet=.5,fry=.5,breath=.5): # pulses of two loose folds, never quite even, through a mouth whose shape changes. pitch, vow: (seconds, value) lists; vow: (t, f1, f2, f3)
    r=np.random.default_rng(seed); n=int(d*SR); T=np.arange(n)/SR; f=np.interp(T,*zip(*pitch))*(1+.035*wob(n,6,seed)+.06*fry*wob(n,38,seed+1)); ph=np.cumsum(f)/SR; u=ph%1; G=np.where(u<.62,np.sin(np.pi*u/.62)**2*(1-u*.4),0); G=np.diff(G,prepend=0)*60; sub=.5+.5*np.sign(np.sin(np.pi*ph)); G*=1-fry*.55*sub*(wob(n,4,seed+2)>-.3); ph2=np.cumsum(f*1.032+7)/SR; u2=ph2%1; G+=.6*np.diff(np.where(u2<.5,np.sin(np.pi*u2/.5)**2,0),prepend=0)*60
    br=max(v for _,v in pitch)>190; G=G+(12*np.diff(G,prepend=0) if br else 0)                # a scream is bright, a growl is not
    x=G+breath*r.standard_normal(n)*(.35+.65*(u<.6))*.9; o=np.zeros(n); B=1024; vt=[v[0] for v in vow]; win=np.hanning(B*2)
    for i in range(0,n-B*2,B): # the mouth, one short piece after the other
        t_=(i+B)/SR; seg=x[i:i+B*2]*win; Y=np.fft.rfft(seg,4096); F=np.fft.rfftfreq(4096,1/SR); A=np.zeros(len(F))
        for k,(bw,am) in enumerate(((110,.6),(170,1.5),(260,1.9)) if br else ((110,1.),(150,.75),(240,.55))): fc=np.interp(t_,vt,[v[k+1] for v in vow]); A+=am/(1+((F-fc)/bw)**2)
        A+=(.8 if br else .10)/(1+((F-3600)/700)**2); y=np.fft.irfft(Y*A*(F>60))[:4096]; m=min(4096,n-i); o[i:i+m]+=y[:m]
    k=wet; bub=S(d)
    for _ in range(int(d*46*k)): t0=r.random()*d; fb=r.uniform(260,1500); m=int(r.uniform(.006,.030)*SR); tt=np.arange(m)/SR; put(bub,np.sin(2*np.pi*(fb*tt+fb*9*tt**2))*np.exp(-tt/(m/SR/3))*np.minimum(1,tt/.001)*r.uniform(.2,1),t0)
    o/=np.abs(o).max()+1e-9; e=np.abs(sg.hilbert(lp(o,40))); return o+bub*.35*k
harsh=lambda c,k=1.8:np.tanh((c+1.7*hp(c,950,1)+1.2*hp(c,2200,1))*k)                                         # a throat that is forced: the upper half of it comes forward
def shape(x,pts): T=np.arange(len(x))/SR; return x*np.interp(T,*zip(*pts))
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None; do=lambda k:not only or k in only
if do('breath'): # in, a click, out through something that bubbles; loops
    d=6.5; x=S(d); T=t(d)
    for i,t0 in enumerate((.15,2.25,4.35)):
        a=bp(N(.95),500,3400)*np.sin(np.linspace(0,np.pi,int(.95*SR)))**1.4; w=throat(.95,[(0,62),(.95,84)],[(0,420,1300,2500),(.95,560,1500,2700)],20+i,.25,1.,1.4); m=min(len(a),len(w)); put(x,(a[:m]*.55+w[:m]*.28)*np.sin(np.linspace(0,np.pi,m)),t0); put(x,modes(.05,[700,1500],[.008,.005])*.25,t0+.99); b=throat(1.0,[(0,74),(.5,58),(1.0,46)],[(0,620,1050,2400),(1.0,380,820,2200)],40+i,1.,1.,.9); put(x,shape(b,[(0,0),(.08,1),(.5,.7),(1.,0)])*.85,t0+1.02)
    save('gau_breath',loop(x,.5),.72,True,72)
if do('call'): # it has seen somebody: starts in the chest, breaks, goes on without air
    a=throat(1.75,[(0,110),(.10,190),(.38,415),(.62,460),(.9,395),(1.25,300),(1.75,120)],[(0,380,900,2300),(.25,780,1350,2600),(.8,900,1550,2900),(1.3,720,1200,2500),(1.75,420,850,2200)],3,.5,.75,.55); b=throat(1.75,[(0,70),(.4,128),(.9,118),(1.75,52)],[(0,420,900,2300),(.6,700,1100,2400),(1.75,400,800,2100)],5,.9,1.,.5); c=harsh(a,2.4)*.8+np.tanh(b*2.)*.45; c=shape(c,[(0,0),(.03,.7),(.3,1),(.95,.95),(1.35,.5),(1.75,0)]); x=S(2.9); put(x,c,.02); put(x,shape(bp(N(.55),700,3800),[(0,0),(.1,.5),(.55,0)])*.5+0,1.72); save('gau_call',room(x,1.2,.34),.97,kb=72)
if do('sniff'):
    x=S(2.6)
    for i,t0 in enumerate((.05,.36,.62,1.35,1.62)): d=.24+.05*(i%3); w=bp(N(d),900,5200)*np.sin(np.linspace(0,np.pi,int(d*SR)))**.8*(.7+.3*np.sin(np.linspace(0,60,int(d*SR)))); put(x,w*.9,t0); put(x,nb(.03,400,2000,.002,.008)*.5,t0+d)
    put(x,shape(throat(.7,[(0,58),(.7,42)],[(0,420,900,2200),(.7,360,780,2100)],60,1.,1.,.8),[(0,0),(.1,.8),(.7,0)])*.7,1.9); save('gau_sniff',room(x,.7,.2),.75)
if do('step'):
    for i in range(3): # a bare foot on wet carpet: a slap, a squeeze, and it comes off again
        x=S(.42); put(x,lp(N(.12),220)*env(int(.12*SR),.001,.022)*3.4,0); put(x,nb(.05,500,4200,.0006,.009)*1.3,.002); r=np.random.default_rng(70+i)
        for _ in range(9): fb=r.uniform(350,1500); m=int(.018*SR); tt=np.arange(m)/SR; put(x,np.sin(2*np.pi*(fb*tt+fb*14*tt**2))*np.exp(-tt/.005)*.32*r.random(),.02+r.random()*.10)
        put(x,nb(.09,900,3600,.030,.022)*.38,.15+.02*i); save('gau_step%d'%i,room(x,.35,.14),.80)
if do('grab'):
    x=S(1.5); put(x,lp(N(.2),500)*env(int(.2*SR),.001,.03)*2.6,0); put(x,nb(.06,800,4500,.0006,.012)*1.,.004); [put(x,modes(.05,[500+200*i,1300+310*i,2700],[.007,.004,.002])*.55,.10+.045*i) for i in range(5)]; put(x,harsh(shape(throat(1.15,[(0,150),(.2,230),(.8,170),(1.15,90)],[(0,500,1000,2400),(.3,820,1300,2600),(1.15,480,900,2200)],80,1.,1.,.7),[(0,0),(.06,1),(.7,.8),(1.15,0)]),1.9)*.8,.10); save('gau_grab',room(x,.7,.2),.95)
if do('stab'): # close, and mostly inside one's own head
    x=S(1.1); put(x,lp(N(.25),320)*env(int(.25*SR),.001,.045)*4.2,0); put(x,nb(.12,300,2600,.001,.022)*1.5,.006); r=np.random.default_rng(91)
    for _ in range(46): fb=r.uniform(180,1100); m=int(r.uniform(.012,.040)*SR); tt=np.arange(m)/SR; put(x,np.sin(2*np.pi*(fb*tt+fb*8*tt**2))*np.exp(-tt/(m/SR/3))*.5*r.random(),.03+r.random()**1.4*.75)
    [put(x,modes(.06,[240+90*i,620,1500],[.014,.008,.003])*.8,.05+.06*i) for i in range(3)]; save('gau_stab',x,.95)
if do('throw'):
    x=S(1.6); put(x,shape(throat(.5,[(0,84),(.5,70)],[(0,420,900,2300),(.5,520,1000,2400)],100,.6,1.,.8),[(0,0),(.1,.5),(.5,.3)])*.6,0); put(x,harsh(shape(throat(.55,[(0,120),(.10,235),(.3,205),(.55,95)],[(0,520,1000,2400),(.15,860,1350,2700),(.55,450,900,2200)],101,.6,.9,.6),[(0,0),(.04,1),(.25,.8),(.55,0)]),1.9)*.9,.98); save('gau_throw',room(x,.8,.22),.92)
if do('whoosh'): d=.42; T=t(d); y=sum(bp(N(d),f*.7,f*1.5)*np.exp(-((T-.15-.02*i)/.07)**2)*k for i,(f,k) in enumerate(((320,1.),(700,.8),(1500,.4)))); save('gau_whoosh',y,.60)
if do('pain'):
    x=S(1.4); put(x,harsh(shape(throat(.95,[(0,260),(.05,520),(.25,470),(.6,300),(.95,140)],[(0,700,1300,2600),(.1,950,1700,2950),(.95,500,1000,2300)],110,.7,.9,.6),[(0,0),(.015,1),(.4,.85),(.95,0)]),1.9)*.9,.0); put(x,shape(throat(.6,[(0,90),(.6,60)],[(0,500,900,2300),(.6,400,820,2200)],111,1.,1.,.7),[(0,0),(.1,.6),(.6,0)])*.5,.75); save('gau_pain',room(x,.8,.24),.93)
if do('fall'):
    x=S(3.0); put(x,harsh(shape(throat(1.7,[(0,330),(.1,400),(.7,240),(1.7,58)],[(0,700,1300,2600),(.3,880,1500,2800),(1.7,380,780,2100)],120,1.,1.,.6),[(0,0),(.02,1),(.8,.8),(1.7,0)]),1.9)*.85,0); put(x,lp(N(.35),300)*env(int(.35*SR),.002,.06)*3.6,.86); put(x,nb(.12,300,2400,.002,.03)*.9,.865); put(x,lp(N(.2),400)*env(int(.2*SR),.002,.03)*1.6,1.12); [put(x,modes(.06,[420+160*i,1100,2300],[.010,.006,.003])*.4,.9+.05*i) for i in range(4)]; save('gau_fall',room(x,1.0,.28),.95)
if do('door'):
    def wood(k,d,n): r=np.random.default_rng(k); T=t(d); return sum(r.uniform(.3,1)*np.sin(2*np.pi*f*T+r.random()*6.28)*np.exp(-T/(.030*(300/f)**.5)) for f in np.exp(r.uniform(np.log(85),np.log(2400),n)))/n**.5
    x=S(.9); put(x,wood(1,.4,30)*2.2,0); put(x,lp(N(.3),180)*env(int(.3*SR),.001,.05)*3.6,0); put(x,nb(.05,700,5000,.0004,.008)*.9,0); [put(x,modes(.05,[1900+300*i,3300],[.006,.004])*.3,.05+.03*i) for i in range(4)]; save('gau_bash',room(x,.9,.3),.95)
    x=S(1.5); put(x,wood(2,.5,36)*2.4,0); put(x,lp(N(.35),170)*env(int(.35*SR),.001,.06)*4.,0); r=np.random.default_rng(3)
    for i in range(30): t0=.01+r.random()**1.8*.55; put(x,(nb(.03,900,8000,.0002,.004)*1.4+np.concatenate([wood(20+i,.03,8),S(0)])[:int(.03*SR)]*.9)*r.uniform(.2,1),t0)
    save('gau_break',room(x,1.1,.32),.98,kb=72)
print(made)
