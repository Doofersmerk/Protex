"""The syringe: a prick, the spring of it, and what is in it going in through a thin needle.   python3 tools/make_sounds12.py   Nothing recorded."""
import os; H=os.path.dirname(os.path.abspath(__file__)); s=open(H+'/make_sounds10.py').read(); exec(compile(s[:s.index('def blast(')],H+'/make_sounds10.py','exec'),globals()); g=np.random.default_rng(512); made.clear()
x=S(1.0); put(x,band(N(.03),1800,9000)*np.exp(-t(.03)/.004)*1.1,0); put(x,modes(.06,[2900,4700,6100],[.010,.006,.004])*.5,.001); put(x,lp(N(.05),420)*np.exp(-t(.05)/.014)*1.6,.006)
T=t(.52); h=band(N(.52),2600,8200)*np.minimum(1,T/.05)*np.minimum(1,(.52-T)/.10)*(.30+.06*np.sin(T*2*np.pi*23)); put(x,h,.07); put(x,modes(.05,[1400,2300],[.009,.005])*.8,.60); put(x,band(N(.03),900,5200)*np.exp(-t(.03)/.005)*.7,.60); save('jab',x,.72,kb=72)
print(made)
