"""The pistol, what it hits, and the Dimmer when it is hit.  python3 tools/make_sounds9.py"""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds3.py').read().split('\n'); exec('\n'.join(L[1:11]).replace('__file__','"'+H+'/make_sounds3.py"'),globals()); g=np.random.default_rng(91)
S=lambda d:np.zeros(int(d*SR)); nb=lambda d,a,b,at,de:bp(N(d),a,b)*env(int(d*SR),at,de)
# ---- a shot in a carpeted room: the crack, the blow of air, the action, and then the corridors give it back, duller each time
x=S(2.3); put(x,hp(N(.02),2500)*env(int(.02*SR),.00015,.0022)*2.2,.004); put(x,nb(.30,180,5200,.0003,.021)*3.0,.004); put(x,lp(N(.45),260)*env(int(.45*SR),.0012,.060)*5.0,.005); T=t(.35); put(x,np.sin(2*np.pi*(150-170*T)*T)*np.exp(-T/.055)*1.6,.004); put(x,modes(.10,[1450,2380,3900],[.010,.007,.004])*.35,.030); put(x,modes(.10,[980,1850,3200],[.012,.008,.005])*.45,.062)
dry=np.tanh(x*1.5); k=N(1.9); tk=t(1.9); k=lp(k,2600)*np.exp(-tk/.20)*.55+lp(k,900)*np.exp(-tk/.52)*.75; k[:int(.008*SR)]=0
for d,a,c in ((.021,.5,3000),(.034,.42,2400),(.055,.3,1900),(.095,.26,1300),(.160,.18,900),(.270,.13,650)): i=int(d*SR); b=lp(N(.03),c)*env(int(.03*SR),.0006,.006); k[i:i+len(b)]+=b*a*9
k/=np.sqrt((k**2).sum()); wet=sg.fftconvolve(dry,k)[:len(x)]; save('gun_shot',np.tanh((dry+wet*.62)*1.15),.99)
# ---- its parts
x=S(.34); put(x,nb(.10,900,5200,.006,.030)*.55,.0); put(x,modes(.10,[640,1380,2650,4100],[.020,.013,.009,.006])*.9,.085); put(x,nb(.02,2000,9000,.0003,.003)*.9,.085); save('gun_back',room(x,.25,.10),.62)
x=S(.34); put(x,nb(.05,1100,6000,.004,.016)*.5,.0); put(x,modes(.16,[420,930,1910,3300,5200],[.030,.020,.014,.009,.006])*1.3,.042); put(x,nb(.03,1400,9500,.0002,.005)*1.5,.042); save('gun_fwd',room(x,.25,.12),.80)
x=S(.34); put(x,modes(.04,[1900,3300],[.006,.004])*.8,.0); put(x,nb(.14,700,3800,.020,.050)*.45,.02); put(x,modes(.06,[520,1240],[.012,.008])*.4,.15); save('gun_out',x,.55)
x=S(.34); put(x,nb(.09,800,3600,.010,.030)*.45,.0); put(x,modes(.12,[330,760,1620,3000],[.026,.018,.010,.006])*1.3,.085); put(x,nb(.02,1500,8500,.0002,.004)*1.2,.085); save('gun_in',room(x,.2,.10),.72)
x=S(.16); put(x,modes(.06,[1250,2700,4700],[.010,.007,.004]),.0); put(x,nb(.01,2500,9500,.0002,.0016)*1.0,.0); put(x,modes(.05,[620],[.010])*.3,.004); save('gun_dry',x,.50)
x=S(.20); put(x,nb(.05,1500,6500,.006,.014)*.4,.0); put(x,modes(.06,[1500,2850,5100],[.010,.007,.004])*.9,.045); save('gun_round',x,.45)
for i,f in enumerate((4150,4720,3820)): # brass on carpet: it rings, hops and lies still
    x=S(.75); tt=.0; a=1.; [put(x,(ring(f*(1+.01*j),.30,[(1,1,.055/(1+j*.3)),(1.52,.6,.035),(2.27,.35,.02)])*.8+np.concatenate([nb(.03,600,3000,.0006,.008)*.7,S(.27)]))*a*(.75**j),tt_) for j,tt_ in enumerate((.0,.155+.01*i,.262+.02*i,.335+.02*i,.380+.02*i))]; save('gun_case%d'%i,x,.34)
# ---- where it goes in
for i in range(2): x=S(.50); put(x,nb(.05,500,5200,.0003,.008)*1.8,.0); put(x,modes(.14,[155+30*i,330,690],[.040,.022,.012])*1.2,.0); [put(x,bp(N(.02),1400,6000)*env(int(.02*SR),.0006,.004)*.45*g.random(),.03+g.random()*.32) for _ in range(20)]; save('gun_wall%d'%i,room(x,.3,.12),.72)
for i in range(2): x=S(.9); put(x,nb(.02,2500,12000,.0002,.003)*1.6,.0); put(x,ring(880+210*i,.85,[(1,1,.16),(1.83,.7,.11),(2.74,.5,.07),(4.1,.35,.045),(5.9,.2,.03)]),.0); save('gun_metal%d'%i,room(x,.4,.14),.72)
for i in range(2): x=S(.7); put(x,nb(.02,2500,11000,.0002,.003)*1.3,.0); T=t(.62); f=(3300-420*i)*np.exp(-T*(1.5+.5*i))+900; put(x,np.sin(2*np.pi*np.cumsum(f*(1+.018*np.sin(2*np.pi*31*T)))/SR)*np.exp(-T/.15)*np.minimum(1,T/.012)*.55,.012); put(x,bp(N(.6),1500,5200)*np.exp(-t(.6)/.11)*.20,.01); save('gun_ric%d'%i,room(x,.5,.20),.55)
x=S(.45); put(x,lp(N(.16),900)*env(int(.16*SR),.0008,.022)*2.6,.0); put(x,modes(.10,[92,176],[.034,.020])*1.2,.0); [put(x,nb(.03,500,2600,.002,.007)*.6*g.random(),.02+g.random()*.14) for _ in range(9)]; save('gun_flesh',x,.72)
# ---- what it sounds like when that thing is hurt: the hum of a lamp that breaks, with a throat under it
def cry(d,f0,f1,seed,rough): # a voice that slides
    r=np.random.default_rng(seed); T=t(d); n=len(T); f=np.interp(T,[0,.06,d*.45,d],[f0*.7,f0,f0*.86,f1])*(1+.035*np.sin(2*np.pi*23*T)+.05*lp(r.standard_normal(n),7)*5); ph=2*np.pi*np.cumsum(f)/SR; v=sum(np.sin(ph*k+k*1.7)/k**.75 for k in range(1,15)); v=bp(v,300,1500)*1.1+bp(v,1900,3600)*.7; br=bp(r.standard_normal(n),900,5200)*.55*(.5+.5*np.sin(ph*.5)); return (np.tanh(v*rough)*.8+br)*np.minimum(1,T/.018)*np.interp(T,[0,d*.55,d],[1,.8,0])
def lamp(d): T=t(d); z=np.sign(np.sin(2*np.pi*120*T))*.5+np.sin(2*np.pi*240*T); return bp(z*(.4+.6*(lp(g.standard_normal(len(T)),30)*6>.2)),200,6000)*np.exp(-T/(d*.4))
x=S(1.35); put(x,cry(1.05,690,330,5,1.4),.02); put(x,cry(.9,233,140,6,2.2)*.55,.03); put(x,lamp(.9)*.35,.0); put(x,nb(.05,2000,11000,.0003,.007)*.8,.0); save('dim_pain',room(x,.9,.34),.92)
x=S(2.3); put(x,cry(1.7,520,118,8,2.0),.0); put(x,cry(1.5,176,74,9,2.6)*.7,.05); put(x,lamp(1.9)*.45,.0); put(x,lp(N(.4),320)*env(int(.4*SR),.002,.07)*3.4,.62); put(x,modes(.3,[64,118,205],[.10,.07,.04])*1.6,.62); [put(x,modes(.06,[480+300*g.random(),1100],[.012,.008])*.5,.66+j*.07+g.random()*.05) for j in range(7)]; save('dim_fall',room(x,1.1,.36),.95)
