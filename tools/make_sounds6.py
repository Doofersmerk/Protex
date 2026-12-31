"""Sounds of the foods and the finds: peel, squeaks, radio, the sea in a shell, a spray, a toy gun, a yo-yo.  python3 tools/make_sounds6.py"""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:11]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(66)
def loop_(x,n0): y=x[:n0].copy(); m=len(x)-n0; f=np.linspace(0,1,m); y[:m]=y[:m]*np.sqrt(f)+x[n0:n0+m]*np.sqrt(1-f); return y
T=t(.55); x=bp(N(.56)[:len(T)],500,3800)*np.minimum(1,T/.05)*np.exp(-np.maximum(0,T-.25)/.08)*(.5+.5*(lp(np.abs(N(.56)[:len(T)]),40)>.02)); save('peel',x,.55)
def sq(f0,f1,d,w=.35): T=t(d); f=f0+(f1-f0)*np.sin(np.pi*np.minimum(1,T/d*1.15))**.7; p=2*np.pi*np.cumsum(f)/SR; return bp(sg.square(p,w)*.5+np.sin(p)*.6+N(d+.01)[:len(T)]*.10,500,7000)*np.minimum(1,T/.012)*np.minimum(1,np.maximum(0,d-T)/.03)
x=np.zeros(int(.42*SR)); put(x,sq(640,1250,.16),0); put(x,sq(900,560,.13)*.55,.19); save('duck',x,.7)
x=np.zeros(int(.36*SR)); put(x,lp(sq(980,1480,.15,.5),2600),0); put(x,lp(sq(1180,820,.10,.5),2200)*.4,.17); save('plush',x,.45)
D=8.; n0=int(D*SR); X=N(D+2); a=np.cumsum(N(D+2)); T=t(D+1.5); w=np.sin(2*np.pi*T*2/D); hiss=bp(X,900,5200)[:len(T)]*(.55+.25*w); hm=.10*np.sin(2*np.pi*120*T)+.05*np.sin(2*np.pi*240*T); het=np.sin(2*np.pi*np.cumsum(900+260*np.sin(2*np.pi*T*3/D)+60*np.sin(2*np.pi*T*11/D))/SR)*.10*np.maximum(0,np.sin(2*np.pi*T*2/D+1)); cr=np.zeros(len(T)); [put(cr,bp(N(.02),700,6000)*env(int(.02*SR),.0004,.004)*g.random()*1.6,g.random()*D) for _ in range(46)]; save('radio',loop_(hiss*.5+hm+het+cr,n0),.6,True)
D=4.; n0=int(D*SR); T=t(D+.5); x=np.zeros(len(T)); u=0
while u<D: put(x,bp(N(.03),300,5200)*env(int(.03*SR),.0004,.005)*(.6+.9*g.random()),u); put(x,sg.square(2*np.pi*(150+40*g.random())*t(.05))*np.exp(-t(.05)/.014)*.5,u); u+=.035+.12*g.random()**2
save('radiob',loop_(x+bp(N(D+.6)[:len(T)],400,2600)*.25,n0),.75,True)
D=9.; n0=int(D*SR); T=t(D+1.5); X=N(D+1.6)[:len(T)]; s=.5+.5*np.sin(2*np.pi*T*2/D-1.2)+.15*np.sin(2*np.pi*T*5/D); x=bp(X,180,900)*s*1.2+bp(X,900,3600)*s**2*.35+sum(sg.lfilter(*sg.iirpeak(f,18,fs=SR),X)*a for f,a in ((310,.8),(520,.5),(790,.3))); save('sea',loop_(x,n0),.55,True)
T=t(.5); x=bp(N(.51)[:len(T)],2200,11000)*np.minimum(1,T/.02)*np.exp(-np.maximum(0,T-.12)/.07); x[:int(.02*SR)]+=modes(.02,[900,2100],[.006,.004])[:int(.02*SR)]*.4; save('spray',x,.5)
x=np.zeros(int(.4*SR)); put(x,modes(.10,[170,340,760],[.03,.02,.01]),0); put(x,bp(N(.08),300,3200)*env(int(.08*SR),.001,.016)*1.2,.002); T=t(.18); put(x,np.sin(2*np.pi*(520-1400*T)*T)*np.exp(-T/.04)*.5,.004); put(x,modes(.12,[620,1330,2240],[.02,.012,.008])*.25,.07); save('foamo',x,.8)
x=np.zeros(int(.2*SR)); put(x,modes(.08,[240,520,1100],[.016,.010,.006]),0); put(x,bp(N(.03),600,4000)*env(int(.03*SR),.0005,.006)*.8,0); save('reload',x,.6)
D=1.; n0=int(D*SR); T=t(D+.3); x=bp(N(D+.31)[:len(T)],500,2600)*(.5+.5*sg.sawtooth(2*np.pi*22*T))+.25*np.sin(2*np.pi*176*T)*(.6+.4*np.sin(2*np.pi*22*T)); save('whirr',loop_(x,n0),.4,True)
