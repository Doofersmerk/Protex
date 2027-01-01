"""The blade of the saw bench in wood: half a second, laid end over end while it cuts.  python3 tools/make_sounds8.py"""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:11]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(81)
d=.62; T=t(d); n=len(T); f=930*(1+.012*lp(N(d+.1)[:n],9)*6); ph=2*np.pi*np.cumsum(f)/SR; tone=sum(np.sin(ph*k+k)*v for k,v in ((1,.5),(2,.42),(3,.25),(4,.16),(5.02,.10))); rough=bp(N(d+.1)[:n],1400,7800)*(.55+.45*np.sin(ph*.5)); body=bp(N(d+.1)[:n],160,620)*.5; hum=np.sin(2*np.pi*118*T)*.14+np.sin(2*np.pi*236*T)*.08
e=np.interp(T,[0,.07,d-.16,d],[0,1,1,0])**.8; save('saw',(tone*.20+rough*.62+body+hum)*e*(.86+.14*np.sin(2*np.pi*17*T)),.55)
