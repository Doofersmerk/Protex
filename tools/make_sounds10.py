"""The pistol again, this time from how a shot really goes: a blast wave that is there in an instant and shuts again, burning gas behind it, a microphone that cannot take it, and a room with hard walls that throws all of it back.
   python3 tools/make_sounds10.py   Nothing recorded. gun_shot*: one's own, in stereo, no place. gun_hear*: somebody's in the room. gun_far: somebody's, corridors away."""
import os; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds.py').read().split('\n'); n=next(i for i,l in enumerate(L) if l.startswith('# --- lamps')); exec('\n'.join(L[:n]).replace('__file__','"'+H+'/make_sounds.py"'),globals()); g=np.random.default_rng(410)
N=lambda d:g.standard_normal(int(d*SR)); S=lambda d:np.zeros(int(d*SR))
def put(x,y,t): i=int(t*SR); x[i:i+len(y)]+=y[:max(0,len(x)-i)]; return x
def e2(d,at,*dk): T=t(d); return np.minimum(1,T/at)*sum(a*np.exp(-T/s) for a,s in dk)                       # falls fast, then slowly
def band(x,a,b): return bp(x,a,b,2)
def save2(n,x,pk=.99,kb=96): # two ears
    x=np.asarray(x); x=x/np.abs(x).max()*pk; k=int(.03*SR); x[:,-k:]*=np.linspace(1,0,k); p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libopus','-b:a',f'{kb}k','-vbr','on',f'{OUT}/{n}.ogg'],stdin=subprocess.PIPE); p.communicate(x.T.astype('<f4').tobytes()); made.append(n)
def blast(T1,a=1.): # Friedlander: up at once, down through nothing, a longer suck after it
    T=t(.02); return a*(1-T/T1)*np.exp(-1.1*T/T1)
def walls(room_,src,ear,hard,rt,order=9): # every echo of a box of a room, as mirrors of it, in five bands because carpet and ceiling tiles eat the top first
    R_=np.array(room_); o=np.arange(-order,order+1); q=np.array(np.meshgrid(o,o,o,indexing='ij')).reshape(3,-1).T; out=np.zeros(int(rt*SR)); B=[(60,250),(250,800),(800,2400),(2400,6500),(6500,15000)]; im=np.where(q%2==0,q*R_+src,(q+1)*R_-src); im=im+g.normal(size=im.shape)*.05*np.abs(q).sum(1,keepdims=True)**.5; d=np.sqrt(((im-ear)**2).sum(1)); k=np.abs(q).sum(1); m=k>0
    for (a,b),h in zip(B,hard):
        ir=np.zeros(len(out)); i=(d/343*SR).astype(int); ok=m&(i<len(out)); np.add.at(ir,i[ok],h**k[ok]/d[ok]*np.where(g.random(ok.sum())<.5,1,-1)**(k[ok]>2)); out+=bp(ir,a,b,1)
    return out
def halls(rt,cut,pre): # and what the corridors make of it afterwards
    T=t(rt); y=sum(band(N(rt),a,b)*np.exp(-T/s)*k for a,b,s,k in ((70,260,rt*.20,1.1),(260,900,rt*.17,1.0),(900,2600,rt*.125,.8),(2600,7000,rt*.075,.55)) if a<cut); y[:int(pre*SR)]*=np.linspace(0,1,int(pre*SR))**2; return y/np.sqrt((y**2).sum())
def shot(v): # without any room
    x=S(.42); put(x,blast(.00034+.00004*v)*3.4,.003); put(x,blast(.0011)*1.5,.0033)                          # the wave, and the gas after it
    put(x,hp(N(.05),1800)*e2(.05,.00005,(1.9,.0016),(.55,.009)),.0031); put(x,band(N(.16),420,4600)*e2(.16,.0001,(2.4,.007),(.8,.030)),.0031); put(x,band(N(.16),260,1300)*e2(.16,.0002,(4.2,.010),(1.5,.036)),.0031); put(x,band(N(.25),90,420)*e2(.25,.0006,(3.4,.016),(1.1,.045)),.0032)
    T=t(.16); f=62+95*np.exp(-T/.018); put(x,np.sin(2*np.pi*np.cumsum(f)/SR+.6)*np.exp(-T/.038)*np.minimum(1,T/.0015)*1.35,.0035)                                                              # what one feels in the chest: short
    return x
thrown=lambda d:hp(d,420,1)-hp(d,3200,1)*.18                                                                        # low notes go through a plaster wall, the rest comes back
def clack(seed,d,lo=520,hi=9500,n=46,dk=.016,body=.5,hits=((0,1),),grit=.6): # steel on steel: dozens of small dull tones at once and no clear one, struck more than once
    r=np.random.default_rng(seed); T=t(d); F=np.exp(r.uniform(np.log(lo),np.log(hi),n)); y=sum(r.uniform(.3,1)*(1400/max(f,1400))**.35*np.sin(2*np.pi*f*T+r.random()*6.28)*np.exp(-T/(dk*(1100/f)**.42*r.uniform(.6,1.5))) for f in F)/n**.5; y+=sum(body*a*np.sin(2*np.pi*f*T)*np.exp(-T/s) for f,a,s in ((185,.8,.014),(330,.7,.011),(560,.5,.008)))
    nz=hp(r.standard_normal(len(T)),1500)*np.exp(-T/.0016)*grit+band(r.standard_normal(len(T)),900,6000)*np.exp(-T/.007)*grit*.35; x=np.zeros(len(T))
    for a,k in hits: put(x,(y+nz)*k,a)
    return x
def scrape(d,lo,hi,a,b): T=t(d); u=np.linspace(0,1,len(T)); rough=.45+.55*np.clip(lp(N(d),190)*6+.4,0,1.6); return band(N(d),lo,hi)*rough*np.minimum(1,u/a)*np.minimum(1,(1-u)/b) # a slide on its rails
def near(x,w=.16,rt=.5): k=halls(rt,7000,.004); y=sg.fftconvolve(hp(np.concatenate([x,S(.22)]),650,1),k)[:len(x)+int(.22*SR)]; return np.concatenate([x,S(.22)])+y*w*1.6
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None; do=lambda k:not only or k in only
HARD=(.90,.88,.84,.76,.62)
if do('shot'):
    for v in range(3):
        d=shot(v); dry=np.tanh(d*1.7); act=S(.42); put(act,clack(40+v,.12,700,9000,40,.010,.25),.034); put(act,clack(50+v,.14,480,8000,40,.014,.5),.071+.003*v); LR=[]; W=1.55
        for s in (-1,1):
            ir=walls((4.3,5.6,2.7),np.array([2.0,2.35,1.45]),np.array([2.0+s*.10,1.75,1.62]),HARD,.50); ir/=np.sqrt((ir**2).sum()); far=halls(1.45,7000,.030)
            y=S(W); put(y,dry,0); put(y,sg.fftconvolve(thrown(d),ir)*.95,.0); put(y,sg.fftconvolve(thrown(d),far)*.40,.006); put(y,act*.55,0)
            y=np.tanh(y*1.25)+y*.12; y=hp(y+hp(y,2600,1)*.18,48,2); LR.append(np.tanh(y*1.05))
        save2('gun_shot%d'%v,LR)
if do('hear'):
    for v in range(2): # across the room or the next one: more of the walls in it
        d=shot(v+1); ir=walls((5.1,7.4,2.7),np.array([1.2,1.6,1.45]),np.array([3.4,6.0,1.62]),HARD,.6); ir/=np.sqrt((ir**2).sum()); y=S(1.6); put(y,np.tanh(d*1.5)*.85,0); put(y,sg.fftconvolve(thrown(d),ir)*1.1,.001); put(y,sg.fftconvolve(thrown(d),halls(1.5,7000,.03))*.55,.008); y=hp(np.tanh(y*1.2),60,2); save('gun_hear%d'%v,y+hp(y,2400,1)*.25,.99,kb=72)
if do('far'): # no crack left: a slam, and then the slam again from every corner
    d=lp(shot(0),1500,1); y=S(2.3); put(y,np.tanh(d)*.55,0); [put(y,lp(d,c,1)*a,s) for s,a,c in ((.019,.5,1500),(.046,.42,1200),(.083,.34,1000),(.131,.27,800),(.214,.18,640),(.33,.11,500))]; put(y,sg.fftconvolve(hp(d,350,1)+d*.12,halls(2.0,2600,.05))*.62,.01); save('gun_far',hp(np.tanh(y*1.15),55,2),.95,kb=64)
if do('hand'):
    x=S(.30); put(x,scrape(.085,900,7500,.25,.15)*.50,0); put(x,clack(3,.16,600,9000,46,.012,.28,((0,1),(.0052,.55))),.080); save('gun_back',near(x),.80,kb=72)          # drawn back to the stop
    x=S(.30); put(x,scrape(.038,1100,8500,.1,.1)*.55,0); put(x,clack(5,.20,430,9500,52,.017,.42,((0,1),(.0031,.7),(.0118,.35)),.9),.036); save('gun_fwd',near(x),.97,kb=72)    # and let go
    x=S(.30); put(x,clack(9,.06,1400,8000,24,.005,.1)*.55,0); put(x,scrape(.13,700,5200,.12,.4)*.42,.016); put(x,clack(10,.06,700,5000,24,.008,.2)*.30,.150); save('gun_out',near(x,.10),.66,kb=72)
    x=S(.30); put(x,scrape(.085,700,5600,.2,.1)*.42,0); put(x,clack(12,.18,330,7800,48,.014,.60,((0,1),(.0068,.8)),.8),.084); save('gun_in',near(x),.92,kb=72)               # the heel of the hand, and the catch
    x=S(.14); put(x,clack(14,.10,900,9500,34,.008,.45,((0,1),(.0021,.5)),.8),0); save('gun_dry',near(x,.10),.72,kb=72)
    x=S(.16); put(x,scrape(.05,1800,8500,.2,.2)*.28,0); put(x,clack(16,.09,1300,9800,30,.007,.15,((0,1),(.0035,.5)),.5),.044); save('gun_round',near(x,.08),.55,kb=72)
    for i,f in enumerate((5350,5980,4870)): # an empty case is a little tube: it sings high, and does so again at every hop
        x=S(.85); tt=0.
        for j in range(6):
            T=t(.22); r=sum(a*np.sin(2*np.pi*f*q*T+j)*np.exp(-T/s) for q,a,s in ((1,1,.030),(1.07,.6,.024),(1.94,.55,.014),(2.71,.3,.008)))*(1-.07*j)+np.concatenate([band(N(.02),700,5200)*env(int(.02*SR),.0002,.0035)*.9,S(.20)])[:len(T)]; put(x,r*.72**j*np.random.default_rng(i*9+j).uniform(.75,1.1),tt); tt+=.170*.70**j*(1+.1*i)
        save('gun_case%d'%i,near(x,.10),.36,kb=72)
if do('hit'):
    for i in range(2): # plaster: a smack, a hole behind it, crumbs
        x=S(.55); put(x,blast(.0005)*1.6,0); put(x,band(N(.10),500,7500)*e2(.10,.0001,(2.4,.004),(.5,.018)),0); put(x,band(N(.16),110,480)*e2(.16,.0006,(2.6,.014),(.7,.035)),0); [put(x,band(N(.02),1700,7800)*env(int(.02*SR),.0004,.003)*.30*g.random(),.03+g.random()**1.5*.42) for _ in range(34)]; save('gun_wall%d'%i,near(np.tanh(x*1.3),.22),.90,kb=72)
    for i in range(2): x=S(.8); put(x,clack(60+i,.7,820+190*i,9000,44,.075,.35,((0,1),),1.1),0); put(x,blast(.0003)*1.2,0); save('gun_metal%d'%i,near(np.tanh(x*1.1),.25),.90,kb=72)
    for i in range(2): # what glances off tumbles away and whirrs
        d=.62; T=t(d); f=(2900-500*i)*np.exp(-T*(1.9+.6*i))+720; spin=34-9*i; ph=2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*spin*T)))/SR; v=(np.sin(ph)+.5*np.sin(2.01*ph)+.25*np.sin(3.02*ph))*(.55+.45*np.sin(2*np.pi*spin*T+1)); x=S(.75); put(x,v*np.exp(-T/.16)*np.minimum(1,T/.006)*.42,.006); put(x,band(N(d),1300,6000)*np.exp(-T/.12)*(.5+.5*np.sin(2*np.pi*spin*T+1))*.30,.006); put(x,clack(70+i,.1,1500,9500,24,.006,.1)*.9,0); save('gun_ric%d'%i,near(x,.28),.66,kb=72)
    x=S(.45); put(x,lp(N(.14),1100)*e2(.14,.0006,(3.,.010),(.8,.030)),0); put(x,band(N(.05),900,4200)*e2(.05,.0002,(1.6,.0035),(.3,.012)),0); T=t(.12); put(x,np.sin(2*np.pi*(70+60*np.exp(-T/.02))*T)*np.exp(-T/.03)*.9,0); [put(x,band(N(.03),450,2400)*env(int(.03*SR),.002,.007)*.45*g.random(),.02+g.random()*.15) for _ in range(12)]; save('gun_flesh',np.tanh(x*1.2),.84,kb=72)
print(made)
