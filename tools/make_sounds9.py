"""What the Dimmer sounds like when it is shot.  python3 tools/make_sounds9.py   (the pistol itself: make_sounds10.py)"""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:11]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(91)
S=lambda d:np.zeros(int(d*SR)); nb=lambda d,a,b,at,de:bp(N(d),a,b)*env(int(d*SR),at,de)
# ---- what it sounds like when that thing is hurt: the hum of a lamp that breaks, with a throat under it
def cry(d,f0,f1,seed,rough): # a voice that slides
    r=np.random.default_rng(seed); T=t(d); n=len(T); f=np.interp(T,[0,.06,d*.45,d],[f0*.7,f0,f0*.86,f1])*(1+.035*np.sin(2*np.pi*23*T)+.05*lp(r.standard_normal(n),7)*5); ph=2*np.pi*np.cumsum(f)/SR; v=sum(np.sin(ph*k+k*1.7)/k**.75 for k in range(1,15)); v=bp(v,300,1500)*1.1+bp(v,1900,3600)*.7; br=bp(r.standard_normal(n),900,5200)*.55*(.5+.5*np.sin(ph*.5)); return (np.tanh(v*rough)*.8+br)*np.minimum(1,T/.018)*np.interp(T,[0,d*.55,d],[1,.8,0])
def lamp(d): T=t(d); z=np.sign(np.sin(2*np.pi*120*T))*.5+np.sin(2*np.pi*240*T); return bp(z*(.4+.6*(lp(g.standard_normal(len(T)),30)*6>.2)),200,6000)*np.exp(-T/(d*.4))
x=S(1.35); put(x,cry(1.05,690,330,5,1.4),.02); put(x,cry(.9,233,140,6,2.2)*.55,.03); put(x,lamp(.9)*.35,.0); put(x,nb(.05,2000,11000,.0003,.007)*.8,.0); save('dim_pain',room(x,.9,.34),.92)
x=S(2.3); put(x,cry(1.7,520,118,8,2.0),.0); put(x,cry(1.5,176,74,9,2.6)*.7,.05); put(x,lamp(1.9)*.45,.0); put(x,lp(N(.4),320)*env(int(.4*SR),.002,.07)*3.4,.62); put(x,modes(.3,[64,118,205],[.10,.07,.04])*1.6,.62); [put(x,modes(.06,[480+300*g.random(),1100],[.012,.008])*.5,.66+j*.07+g.random()*.05) for j in range(7)]; save('dim_fall',room(x,1.1,.36),.95)
