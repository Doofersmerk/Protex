"""Sounds of the hotel: lift, bell, music box, piano, an old waltz from another floor, a cork, a key.  python3 tools/make_sounds3.py    Every tune in here was made up for this game."""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds.py').read().split('\n'); n=next(i for i,l in enumerate(L) if l.startswith('# --- lamps')); exec('\n'.join(L[:n]).replace('__file__','"'+H+'/make_sounds.py"'),globals())
def N(d): return g.standard_normal(int(d*SR))
def put(x,y,t): i=int(t*SR); x[i:i+len(y)]+=y[:max(0,len(x)-i)]
def ring(f,d,part): # struck metal: partials (ratio, loudness, seconds)
    T=t(d); return sum(a*np.sin(2*np.pi*f*r*T+r)*np.exp(-T/s) for r,a,s in part)
def room(x,d=.9,w=.3): # a soft tail
    k=N(d)*np.exp(-t(d)/(d*.28)); k=lp(k,3200); k/=np.sqrt((k**2).sum()); y=sg.fftconvolve(x,k)[:len(x)]; return x+y*w
x=np.zeros(int(1.9*SR)); put(x,ring(1318,1.8,[(1,1,.55),(2.01,.45,.35),(2.99,.25,.2),(4.2,.12,.09)]),.01); put(x,hp(N(.01),3000)*env(int(.01*SR),.0003,.002)*.5,.01); save('ding',room(x),.6)
x=np.zeros(int(1.6*SR)); put(x,ring(2093,1.5,[(1,1,.5),(2.76,.5,.22),(5.4,.25,.08)]),.012); put(x,bp(N(.02),1500,7000)*env(int(.02*SR),.0003,.003),.008); put(x,modes(.08,[420,900],[.012,.008])*.4,.10); save('bell',room(x,.7,.2),.8)
T=t(1.75); e=np.minimum(1,T/.12)*np.minimum(1,np.maximum(0,(1.55-T))/.16); x=bp(N(1.75)[:len(T)],140,900)*e*(.7+.3*np.sin(2*np.pi*7*T))*.5+np.sin(2*np.pi*(58+6*e)*T)*e*.35+bp(N(1.75)[:len(T)],2200,5200)*e*.05*(1+np.sin(2*np.pi*13*T)); put(x,modes(.20,[120,260,540,1100],[.05,.04,.02,.01])*1.3,1.5); put(x,bp(N(.03),700,4000)*env(int(.03*SR),.0004,.006)*.7,.02); save('liftdoor',x,.7)
D=6.; T=t(D); f=lambda k:round(k*D)/D; w=lambda k:np.sin(2*np.pi*f(k)*T); m=.5*w(49)+.3*w(98)+.16*w(147)+.07*w(294)+.05*w(392)*(.6+.4*w(3)); q=N(D); q=lp(np.concatenate([q,q[:SR]]),420)[SR//2:SR//2+len(T)]; m=m+q*.35*(1+.25*w(1.5)); [put(m,bp(N(.05),300,1800)*env(int(.05*SR),.001,.010)*.30,k*.75+.2) for k in range(7)]; save('lift',m,.6,True)
x=np.zeros(int(.55*SR)); put(x,ring(420,.2,[(1,1,.020),(1.9,.5,.012)])+0,.012); put(x,lp(N(.08),1500)*env(int(.08*SR),.0004,.014)*1.4,.01); T=t(.4); put(x,hp(N(.4)[:len(T)],3500)*np.exp(-T/.11)*.16,.03); save('pop',room(x,.4,.2),.9)
x=np.zeros(int(.7*SR)); [put(x,bp(N(.02),1800,7000)*env(int(.02*SR),.0003,.003)*(.5+.5*g.random()),u) for u in (.01,.05,.075,.11,.15,.185)]; put(x,modes(.12,[260,610,1450,2600],[.03,.02,.014,.008])*1.5,.27); put(x,bp(N(.03),500,3000)*env(int(.03*SR),.0004,.006),.27); save('key',x,.8)
x=np.zeros(int(.6*SR)); [put(x,(modes(.09,[170,390,880,1500],[.03,.02,.012,.007])+bp(N(.09),400,2600)*env(int(.09*SR),.0004,.008)*.6)*a,u) for u,a in ((.01,.8),(.11,1),(.19,.6),(.31,.8))]; save('rattle',x,.75)
T=t(.9); x=bp(N(.9)[:len(T)],900,7500)*np.minimum(1,T/.02)*np.exp(-T/.18)*1.0+lp(N(.9)[:len(T)],500)*np.minimum(1,T/.08)*np.exp(-T/.35)*.5; save('match',x,.5)
T=t(.42); f0=230+260*np.minimum(1,T/.05); x=sg.sawtooth(2*np.pi*np.cumsum(f0)/SR,.3)*np.minimum(1,T/.008)*np.exp(-T/.045); x=bp(x,300,2400); put(x,lp(N(.03),900)*env(int(.03*SR),.0004,.008)*1.2,.10); save('hiccup',x,.6)
def piano(f,d=2.6,v=1.): T=t(d); y=sum((v**(k*.25))/k**1.25*np.sin(2*np.pi*f*k*np.sqrt(1+.00035*k*k)*T+k*.7)*np.exp(-T*(1.1+.55*k)*(f/262)**.55) for k in range(1,13) if f*k<9000); y+=bp(N(d)[:len(T)],200,1400)*np.exp(-T/.012)*.18; return y*np.minimum(1,T/.002)
x=np.zeros(int(2.8*SR)); put(x,piano(261.63),.005); save('piano',room(x,1.1,.25),.75)
D=5.; T=t(D); x=lp(N(D),260)*.5; x*=1+.4*np.sin(2*np.pi*T*.6); [put(x,bp(N(.02),900,6000)*env(int(.02*SR),.0002,.002+.004*g.random())*g.random()**2*2.2,g.random()*4.9) for _ in range(75)]; save('fire',x,.6,True)
# what comes when the lamps go out: a wet tread, the buzz of its one tube, a breath through carpet, a call like a ballast dying
x=np.zeros(int(.8*SR)); put(x,lp(N(.25),240)*env(int(.25*SR),.003,.05)*2.4,.01); put(x,bp(N(.4),300,2400)*env(int(.4*SR),.03,.09)*.55,.05); put(x,bp(N(.3),1500,6000)*env(int(.3*SR),.05,.05)*.14,.22); save('dim_step',x,.85)
D=4.; T=t(D); q=N(D); q=np.concatenate([q,q[:SR//2]]); b=bp(q,180,900)[SR//4:SR//4+len(T)]*(.12+.88*np.maximum(0,np.sin(2*np.pi*.5*T))**1.6); z=sg.square(2*np.pi*120*T,.12)*.10*(1+np.sign(np.sin(2*np.pi*7*T)+np.sin(2*np.pi*3.25*T)))*.5; save('dim_breath',b*1.4+bp(z,900,7000)*.8+.10*np.sin(2*np.pi*60*T),.6,True)
D=3.2; T=t(D); f0=118*np.exp(-T*.35)*(1+.02*np.sin(2*np.pi*5*T)); ph=2*np.pi*np.cumsum(f0)/SR; x=sg.sawtooth(ph,.2)+.7*sg.square(ph*1.503,.3)+.5*np.sin(ph*.5); x*=np.minimum(1,T/.35)*np.minimum(1,np.maximum(0,D-T)/1.2)*(1-.45*(sg.square(2*np.pi*(9+14*T)*T,.3)>0)); x=bp(x,140,2600)+bp(N(D)[:len(T)],900,4200)*.35*np.minimum(1,T/.5)*np.exp(-T/1.1); save('dim_call',room(np.concatenate([x,np.zeros(SR)]),1.8,.6),.9)
x=np.zeros(int(1.1*SR)); put(x,lp(N(.3),500)*env(int(.3*SR),.001,.05)*2.2,.01); put(x,bp(N(.25),1200,8000)*env(int(.25*SR),.001,.04)*1.2,.02); [put(x,bp(N(.05),2500,11000)*env(int(.05*SR),.0004,.008)*g.random(),.05+g.random()*.5) for _ in range(28)]; put(x,modes(.3,[90,143,260],[.10,.08,.05])*1.6,.01); save('dim_hit',x,.95)
x=np.zeros(int(1.4*SR)); [put(x,bp(N(.06),700,6000)*env(int(.06*SR),.0005,.012)*(.5+g.random()),.02+i*.13+g.random()*.05) for i in range(9)]; T=t(1.2); put(x,sg.sawtooth(2*np.pi*(240*np.exp(-T*2.2))*T)*np.exp(-T/.4)*.35,.05); save('dim_eat',x,.8)
# music box: made up, in A minor, 3/4, 24 bars
A4=440.; note=lambda k:A4*2**(k/12); box=lambda f,d=1.7:ring(f,d,[(1,1,.45),(3.01,.28,.12),(5.9,.10,.05)])
mel=[(12,2),(11,1),(7,3),(8,2),(7,1),(3,3),(5,2),(7,1),(8,2),(5,1),(7,6), (12,2),(14,1),(15,3),(14,2),(12,1),(11,3),(8,2),(11,1),(14,2),(11,1),(12,6)]
bass=[[0,7,12],[0,3,7],[-4,3,8],[-9,3,7],[-7,0,5],[-5,2,8],[0,3,7],[0,7,3],[0,7,12],[-9,3,7],[-7,0,5],[-5,2,8],[-4,0,3],[-5,-1,2],[0,3,7],[0,7,12]]
beat=.36; x=np.zeros(int((48*beat*1.06+2.5)*SR)); u=.05
for k,l in mel: put(x,box(note(k+12)),u+g.random()*.012); u+=l*beat*(1+.10*max(0,u-12)/6)
for i,b in enumerate(bass):
    for j,k in enumerate(b): put(x,box(note(k))*.42,.05+(i*3+j)*beat*(1+.10*max(0,(i*3+j)*beat-12)/6)+g.random()*.012)
save('musicbox',room(x,.8,.25),.6)
# the waltz one hears through the floor: strings and a horn, an old record. Loops
B=.56; bars=16; D=bars*3*B; T=t(D+1.); x=np.zeros(len(T)+SR*2); ch=[(0,[4,7,12]),(0,[4,7,12]),(5,[5,9,12]),(5,[5,9,12]),(7,[5,7,11]),(7,[5,7,11]),(0,[4,7,12]),(0,[4,7,10]),(5,[5,9,12]),(2,[5,8,12]),(0,[4,7,12]),(9,[4,9,13]),(2,[5,9,14]),(7,[5,7,11]),(0,[4,7,12]),(0,[4,7,12])]
def string(f,d,vib=1): T=t(d); ph=2*np.pi*f*T+.10*vib*np.sin(2*np.pi*5.3*T)*np.minimum(1,T*2)*3; return sum(np.sin(ph*k+k)/k**1.3 for k in range(1,8))*np.minimum(1,T/.09)*np.minimum(1,np.maximum(0,d-T)/.14)
c4=261.63*2**(-3/12)
for i,(b,c) in enumerate(ch):
    put(x,piano(c4/2*2**((b if b<7 else b-12)/12),1.4)*.9,i*3*B)
    for j in (1,2): put(x,sum(string(c4*2**(k/12),.26) for k in c)*.13,(i*3+j)*B)
tune=[(16,3),(19,3),(21,2),(19,1),(17,3),(14,3),(17,2),(16,1),(16,3),(12,3),(17,3),(20,2),(17,1),(16,2),(14,1),(13,3),(14,3),(11,2),(14,1),(12,6)]; u=0
for k,l in tune: put(x,string(c4*2**(k/12),l*B)*.42+string(c4*2**((k-12)/12),l*B)*.2,u*B); u+=l
x=room(x,1.8,.7); n0=int(D*SR); y=x[:n0].copy(); y[:len(x)-n0]+=x[n0:n0+n0][:len(x)-n0]; y=bp(y,170,2300); wow=np.arange(n0)+SR*.0035*np.sin(2*np.pi*round(.55*D)/D*np.arange(n0)/SR); y=np.interp(wow%n0,np.arange(n0),y); y/=np.abs(y).max(); y=np.tanh(y*1.6)*.7; cr=np.zeros(n0); [put(cr,hp(N(.004),1500)*env(int(.004*SR),.0001,.0008)*g.random()**3,g.random()*(D-.1)) for _ in range(260)]; y+=lp(cr,6000)*.10+bp(N(D)[:n0],300,3000)*.010; save('waltz',y,.5,True)

# the chain, and what it lets go: a clank, a rush down the pipe, a gurgle, then the cistern filling
x=np.zeros(int(.55*SR)); [put(x,ring(2600+900*g.random(),.12,[(1,1,.018),(1.7,.6,.010)])*(.3+.5*g.random()),.01+i*.035+g.random()*.015) for i in range(8)]; put(x,modes(.2,[310,540,1200],[.04,.03,.01])*.9,.20); save('chain',x,.6)
D=9.; T=t(D); q=N(D)[:len(T)]; e=np.minimum(1,np.maximum(0,T-.12)/.25)*np.exp(-np.maximum(0,T-1.5)/.85); x=bp(q,160,1500)*e*1.1+bp(q,1500,6500)*e*.35*(1+.4*np.sin(2*np.pi*11*T+3*np.sin(T*5)))+lp(q,170)*e*1.3; put(x,modes(.3,[130,240,420],[.08,.05,.03])*1.3,.05)
for i in range(46): a=2.6+i*.052+g.random()*.05; f0=170+g.random()*330; L_=.05+g.random()*.09; u=t(L_); put(x,np.sin(2*np.pi*(f0*u+f0*2.2*u*u))*np.hanning(len(u))*.55*np.exp(-(a-2.6)/1.5),a)
x+=bp(q,2600,7800)*.085*np.minimum(1,np.maximum(0,T-1.8)/1.2)*np.minimum(1,np.maximum(0,D-.25-T)/1.6)+bp(q,500,900)*.05*np.minimum(1,np.maximum(0,T-1.8)/1.2)*np.minimum(1,np.maximum(0,D-.25-T)/1.6); save('flush',room(x,.6,.22),.85)
