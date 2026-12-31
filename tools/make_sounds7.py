"""A stomach that has had too much wall.  python3 tools/make_sounds7.py"""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:11]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(67)
for n in (1,2): # gas and water moving about: short falling bubbles, muffled
    x=np.zeros(int(1.7*SR)); u=.03
    while u<1.35: d=.05+.10*g.random(); T=t(d); f=70+90*g.random(); put(x,np.sin(2*np.pi*(f*T+f*(.9*g.random()-.2)*T*T/d))*np.sin(np.pi*T/d)**1.2*(.4+.6*g.random()),u); u+=d*(.45+.6*g.random())
    x=lp(x,420)+lp(N(1.8)[:len(x)],160)*.15*np.sin(np.pi*np.arange(len(x))/len(x)); save('gurgle%d'%n,x,.6)
T=t(1.0); f=np.interp(T,[0,.12,.5,1],[95,150,120,80]); s=sg.sawtooth(2*np.pi*np.cumsum(f*(1+.05*lp(N(1.1)[:len(T)],30)*8))/SR); e=np.interp(T,[0,.10,.30,.42,.55,.8,1],[0,.9,.7,.25,.8,.35,0]); x=sum(bp(s,a,b)*v for a,b,v in ((380,620,1),(850,1200,.6),(2200,2900,.2)))*e+bp(N(1.1)[:len(T)],500,2600)*e*.35; save('retch',x,.6)
