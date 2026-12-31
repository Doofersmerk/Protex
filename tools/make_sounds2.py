"""Sounds of the glow stick and the instant camera.  python3 tools/make_sounds2.py"""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds.py').read().split('\n'); n=next(i for i,l in enumerate(L) if l.startswith('# --- lamps')); exec('\n'.join(L[:n]).replace('__file__','"'+H+'/make_sounds.py"'),globals())
def N(d): return g.standard_normal(int(d*SR))
def put(x,y,t): i=int(t*SR); x[i:i+len(y)]+=y[:len(x)-i]
x=np.zeros(int(.5*SR)); c=N(.05); c=hp(c,1800)*env(len(c),.0004,.006); put(x,c,.01); c=N(.09); c=bp(c,700,4200)*env(len(c),.0004,.014); put(x,c*.9,.034); [put(x,bp(N(.02),2500,9000)*env(int(.02*SR),.0003,.003)*.35*g.random(),.06+g.random()*.22) for _ in range(16)]; save('snap',x,.8)
x=np.zeros(int(.7*SR)); put(x,bp(N(.03),1200,6500)*env(int(.03*SR),.0003,.005),.01); put(x,modes(.10,[310,790,1430],[.02,.014,.008])*.8,.012); put(x,bp(N(.05),500,3800)*env(int(.05*SR),.0004,.010)*.9,.085); T=t(.5); put(x,np.sin(2*np.pi*(5200+2600*T)*T)*np.exp(-T/.22)*.05,.10); save('shutter',x,.85)
T=t(1.25); mot=(sg.sawtooth(2*np.pi*(92+10*np.minimum(1,T*8))*T,.4)*.5+bp(N(1.25)[:len(T)],600,3400)*(.55+.45*np.sin(2*np.pi*46*T)))*np.minimum(1,T/.05)*np.minimum(1,(1.25-T)/.09); x=bp(mot,180,4200); put(x,bp(N(.04),900,5000)*env(int(.04*SR),.0004,.008)*2.2,1.16); save('eject',x,.55)
