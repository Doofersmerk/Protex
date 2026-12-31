"""Sounds of the way out: wind at a height, a steel door with four bolts, its wheel, lamps, a golden token, and the ground.  python3 tools/make_sounds5.py"""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:11]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(65)
def loop_(x,n0):
    y=x[:n0].copy(); m=len(x)-n0; f=np.linspace(0,1,m); y[:m]=y[:m]*np.sqrt(f)+x[n0:n0+m]*np.sqrt(1-f); return y
# wind past the ears: a broad roar whose colour wanders, gusts, and a thin whistle in it
D=10.; n0=int(D*SR); T=t(D+1.5); X=N(D+2)[:len(T)]; sl=lambda f,s:sum(np.sin(2*np.pi*k/D*T+s*k)*a for k,a in f)
gust=1+.30*sl([(1,1),(2,.6),(5,.4)],1.3)+.16*sl([(11,1),(17,.7),(23,.5)],2.1); lo=bp(X,70,380); mid=bp(X,380,1300); hi=bp(X,1300,5200); nm=lambda q:q/np.sqrt((q**2).mean()); w=nm(lo)*.9*gust+nm(mid)*.55*gust**2+nm(hi)*.16*gust**3
ph=2*np.pi*np.cumsum(620+70*sl([(1,1),(3,.5)],.7))/SR; w+=np.sin(ph)*lp(np.abs(N(D+2)[:len(T)]),3)*.10*np.maximum(0,gust-1)**1
save('wind',loop_(w,n0),.75,True)
fl=nm(bp(X,28,120))*(1+.5*sl([(13,1),(19,.8),(31,.6)],.4)); save('wind_low',loop_(fl,n0),.8,True)
def clank(d,fs,v=1): x=modes(d,fs,[.22/(1+i*.6) for i in range(len(fs))]); return x/np.abs(x).max()*v
def scrape(d,a,b): T=t(d); return bp(N(d)[:len(T)],a,b)*(.6+.4*np.sin(2*np.pi*23*T+3*np.sin(2*np.pi*3*T)))
# four bolts, one after the other, then a heavy one
x=np.zeros(int(1.9*SR))
for i,u in enumerate((.02,.17,.31,.46)): put(x,clank(.5,[92+8*i,214,389,711,1240],.8),u); put(x,bp(N(.03),500,5000)*env(int(.03*SR),.0004,.006)*1.0,u)
put(x,scrape(.32,180,1400)*.35,.60); put(x,clank(.9,[54,121,243,402,880],1.3),.92); put(x,bp(N(.05),200,3000)*env(int(.05*SR),.0005,.012)*1.4,.92); save('way_bolt',room(x,1.6,.5),.9)
# the leaf: dry hinges, half a ton, and the air that comes in
D=4.2; T=t(D); f=np.cumsum(118+26*np.sin(2*np.pi*.35*T)+9*np.sin(2*np.pi*2.3*T)+4*lp(N(D+.1)[:len(T)],9)*60)/SR; st=sg.sawtooth(2*np.pi*f); e=np.minimum(1,T/.25)*np.minimum(1,np.maximum(0,3.3-T)/.7); cr=sum(bp(st,a,b)*v for a,b,v in ((300,460,1),(820,1060,.7),(1700,2150,.35)))*e*(.55+.45*np.sin(2*np.pi*1.1*T+1)); air=bp(N(D+.1)[:len(T)],110,900)*np.minimum(1,T/1.6)*np.minimum(1,np.maximum(0,D-T)/1.0); x=cr/np.abs(cr).max()*.55+air/np.abs(air).max()*.75+lp(N(D+.1)[:len(T)],70)*e*1.6; put(x,clank(.8,[61,133,270,520],.9),3.35); save('way_door',room(x,1.8,.35),.9)
x=np.zeros(int(.14*SR)); put(x,clank(.12,[310,940,2100],.8),.002); put(x,bp(N(.02),1200,7000)*env(int(.02*SR),.0003,.003)*.7,.0); save('way_click',x,.7)
x=np.zeros(int(.8*SR)); put(x,clank(.4,[260,720,1480],.7),.03); put(x,bp(N(.02),900,7000)*env(int(.02*SR),.0003,.004),.03); put(x,clank(.4,[210,560,1300],.9),.16); put(x,bp(N(.02),900,7000)*env(int(.02*SR),.0003,.004),.16); T=t(.5); put(x,np.sin(2*np.pi*100*T+1.2*np.sin(2*np.pi*200*T))*np.exp(-T/.16)*.25,.18); save('way_fuse',room(x,.6,.2),.8)
x=np.zeros(int(1.3*SR)); put(x,scrape(.22,300,2600)*.4,.0); put(x,clank(1.,[98,231,466,905,1710],1.),.20); put(x,bp(N(.04),300,4000)*env(int(.04*SR),.0004,.008),.20); put(x,clank(.5,[180,520,1100],.4),.42); save('way_wheel',room(x,1.1,.35),.85)
T=t(.9); x=np.sin(2*np.pi*784*T)*np.exp(-T/.28)*np.minimum(1,T/.004)*.5+np.sin(2*np.pi*1568*T)*np.exp(-T/.12)*.15; put(x,bp(N(.01),1500,6000)*env(int(.01*SR),.0003,.002)*.6,0); save('way_lamp',room(x,.6,.2),.5)
x=np.zeros(int(2.4*SR)); [put(x,ring(f_,1.2,[(1,1,.4),(2.0,.3,.2),(3.01,.12,.1)])*.5,u) for f_,u in ((1046.5,0),(1318.5,.10),(1568,.20),(2093,.30))]; [put(x,ring(2650+90*i,.7,[(1,1,.16),(1.51,.6,.11),(2.4,.3,.06)])*v,u) for i,(u,v) in enumerate(((.75,1),(.90,.7),(1.01,.5),(1.09,.35),(1.15,.25)))]; save('way_token',room(x,.8,.22),.8)
T=t(1.1); x=bp(N(1.2)[:len(T)],160,1700)*np.minimum(1,T/.35)*np.minimum(1,np.maximum(0,1.1-T)/.5); x+=lp(N(1.2)[:len(T)],120)*np.minimum(1,T/.5)*np.minimum(1,np.maximum(0,1.1-T)/.4)*2; save('way_step',x,.8)
# the ground
x=np.zeros(int(2.2*SR)); T=t(1.4); put(x,np.sin(2*np.pi*(34*T+22*.05*(1-np.exp(-T/.05))))*np.exp(-T/.30)*1.6,0); put(x,lp(N(.5),500)*env(int(.5*SR),.0006,.06)*9,0); put(x,bp(N(.05),600,6000)*env(int(.05*SR),.0003,.008)*1.2,0); put(x,lp(N(1.2),160)*env(int(1.2*SR),.004,.30)*4,.02); x=np.tanh(x*1.5); save('way_slam',x,.98)
T=t(5.); x=(np.sin(2*np.pi*3130*T)+.5*np.sin(2*np.pi*3143*T)+.25*np.sin(2*np.pi*5210*T))*np.minimum(1,T/.35)*np.exp(-np.maximum(0,T-1.2)/1.1)*.5+lp(N(5.1)[:len(T)],90)*np.exp(-T/1.2)*1.0; save('way_ring',x,.35)
