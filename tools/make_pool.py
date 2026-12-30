"""Everything one hears in Level 37: warm water in big tiled halls, drips, wading, the glitched wall, and a slow dream of a tune. Made from nothing, like the other sounds.  python3 tools/make_pool.py"""
import os, re
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'make_sounds.py')).read().split('# --- lamps')[0]; exec(compile(src,'make_sounds.py','exec'))
g=np.random.default_rng(37)
def tiles(x,d=4.2,wet=.6,s=1): q=np.random.default_rng(s); n=int(d*SR); T=np.arange(n)/SR; ir=q.normal(size=n)*np.exp(-T/(d/5.5)); ir=.7*sg.sosfilt(sg.butter(1,[260,5200],'band',fs=SR,output='sos'),ir)+.3*lp(ir,900); ir[:int(.018*SR)]=0; ir/=np.sqrt((ir**2).sum()); x=np.asarray(x,float); y=sg.fftconvolve(x,ir); y=np.pad(y,(0,1))[:len(x)+n]; return np.concatenate([x,np.zeros(n)])*(1-wet)+y*wet
def bub(f,up=2600,d=.05,a=.004): T=t(d); return np.sin(2*np.pi*(f*T+up*T*T))*np.exp(-T/(d*.24))*np.minimum(1,T/a)
def slosh(d,lo,hi,a,r): n=int(d*SR); return bp(wn(d),lo,hi)*env(n,a,r)*(.6+.4*np.abs(lp(wn(d),22))*10)
# drips: one note, and the hall answers
for i,f in enumerate((1180,890,1430,1010)): save(f'drip{i}',tiles(at(.2,[(0,bub(f,5200,.05,.001),1),(.052,bub(f*1.6,7000,.03,.001),.35)]),3.6,.45,10+i),.6)
for i in range(4): save(f'wade{i}',tiles(at(.9,[(0,slosh(.8,240,1900,.10,.16),1),(.10,slosh(.6,900,5200,.06,.10),.28)]+[(.05+.5*g.random(),bub(330+700*g.random(),2600+2000*g.random(),.05),.20*g.random()) for _ in range(16)]),2.4,.28,20+i),.7)
for i in range(2): save(f'splash{i}',tiles(at(1.4,[(0,slosh(1.1,180,6500,.012,.13),1.),(.05,slosh(1.2,700,8500,.05,.26),.5),(0,modes(.25,[74,116],[.06]),1.1)]+[(.08+.9*g.random()**1.5,bub(260+1100*g.random(),2600,.06),.35*g.random()) for _ in range(44)]),3.8,.38,30+i),.9)
for i in range(3): save(f'tile{i}',tiles(at(.25,[(0,modes(.12,[340+50*i,720,1340],[.014,.010]),.7),(.004,bp(wn(.06),900,6500)*env(int(.06*SR),.002,.012),.5),(.03,bp(wn(.12),1800,6500)*env(int(.12*SR),.02,.03),.16)]),1.8,.30,40+i),.45)
# the bed: lapping, a pump far away, air over water
d=14.; n=int(d*SR); lap=np.zeros(n)
for _ in range(46): i=int(g.random()*(n-SR)); q=slosh(.9,220+200*g.random(),1200+900*g.random(),.16,.20)*(.25+.75*g.random()); lap[i:i+len(q)]+=q
for _ in range(70): i=int(g.random()*(n-SR)); q=bub(300+650*g.random(),1500,.06); lap[i:i+len(q)]+=q*.10*g.random()
T=t(d); bed=tiles(lap,4.5,.75,3)[:n]*.9+lp(wn(d),260)*.55+(np.sin(2*np.pi*50*T)+.5*np.sin(2*np.pi*100*T+1))*.012; save('water',loop(bed,1.2),.55,True,64)
# under the surface
T=t(8.); u=lp(wn(8.),170)*1.4; 
for _ in range(60): i=int(g.random()*(len(u)-SR)); q=bub(120+260*g.random(),900,.12,.01); u[i:i+len(q)]+=q*.16*g.random()
save('under',loop(u,.8),.6,True,48)
# the glitched wall: a sound that sticks, skips and is read at the wrong speed
def broken(d,s):
    q=np.random.default_rng(s); out=[]; T=np.arange(int(1.2*SR))/SR; base=(sg.square(2*np.pi*120*T)*.3+np.sin(2*np.pi*240*T)+.5*sg.sawtooth(2*np.pi*61*T))*.4+bp(q.normal(size=len(T)),900,5200)*.5; L=0
    while L<d*SR:
        w=int(q.choice([.012,.02,.033,.05,.08,.13])*SR); i=int(q.random()*(len(base)-w*2-10)); k=q.choice([.5,.75,1,1,1.5,2]); seg=np.interp(np.arange(w)*k,np.arange(w*2+2),base[i:i+w*2+2]); r=int(q.integers(1,7)); z=int(2**q.integers(3,7)); seg=np.round(seg*z)/z if q.random()<.6 else seg; gap=np.zeros(int(q.choice([0,0,.01,.05,.12])*SR)); b=np.concatenate([np.tile(seg*(.35+.65*q.random()),r),gap]); out.append(b); L+=len(b)
    return np.concatenate(out)[:int(d*SR)]
save('glitch',loop(lp(broken(7.,5),6500),.05),.6,True,64); T=t(2.2); sweep=np.sin(2*np.pi*np.cumsum(60+1500*(T/2.2)**3)/SR)*np.interp(T,[0,1.4,1.75,2.2],[0,1,.2,0]); save('warp',tiles(broken(1.5,9)*np.interp(np.arange(int(1.5*SR))/SR,[0,1.2,1.5],[.3,1,0])*.8+sweep[:int(1.5*SR)]*.7,4.5,.5,50),.85)
# the slide
T=t(3.); save('slide',loop(bp(wn(3.),420,2600)*(.7+.3*np.abs(lp(wn(3.),7))*20)+bp(wn(3.),2500,7000)*.2,.4),.5,True,48)
# --- the tune. F, slowly, on a music box somebody left under water, and voices that are not voices
B=60/54.; bars=20; N=int((bars*4*B+9)*SR); hz=lambda m:440*2**((m-69)/12); pad=np.zeros(N); box=np.zeros(N); low=np.zeros(N)
def put(L,tm,x,k=1.): i=int(tm*SR); m=min(len(x),N-i); L[i:i+m]+=x[:m]*k
def choir(m,d):
    T=np.arange(int((d+3)*SR))/SR; e=np.interp(T,[0,1.8,d,d+3],[0,1,.8,0])
    ph=[g.random()*6 for _ in range(4)]; vib=.0035*np.sin(2*np.pi*4.6*T+ph[0]); f=hz(m); y=sum(sg.sawtooth(2*np.pi*f*(1+k)*T+f*vib+ph[j]) for j,k in enumerate((-.0032,.0011,.0037))); return (.8*bp(y,300,760)+.45*bp(y,900,1300)+.10*bp(y,2300,2900)+.4*np.sin(2*np.pi*f*T))*e
def bell(m,v): T=np.arange(int(3.2*SR))/SR; f=hz(m)*(1+g.normal()*.0016); return (np.sin(2*np.pi*f*T)*np.exp(-T*1.5)+.32*np.sin(2*np.pi*f*2.0*T)*np.exp(-T*2.6)+.20*np.sin(2*np.pi*f*5.43*T)*np.exp(-T*9)+.10*np.sin(2*np.pi*f*8.9*T)*np.exp(-T*17))*v*np.minimum(1,T/.002)
ch=[(41,[60,64,69,72]),(38,[60,65,69,76]),(46,[62,65,69,74]),(36,[62,64,67,74]),(41,[60,64,67,72]),(45,[60,64,67,71]),(46,[62,65,69,72]),(43,[58,62,65,69]),(36,[60,65,67,70]),(41,[57,60,64,72])]
for i,(b,v) in enumerate(ch):
    for m in v: put(pad,i*8*B+g.random()*.12,choir(m,8*B),.16)
    T=np.arange(int((8*B+2)*SR))/SR; put(low,i*8*B,np.sin(2*np.pi*hz(b)*T)*np.interp(T,[0,.9,8*B,8*B+2],[0,1,.7,0]),.55)
mel=[(0,84,1),(1.5,81,.7),(2,79,.8),(4,76,.9),(5.5,77,.6),(6,79,.8),(8,81,1),(9.5,77,.6),(10,76,.7),(12,72,.8),(16,77,.9),(17,79,.6),(18,81,.8),(19,86,.9),(21,84,.7),(22,81,.6),(24,79,.9),(25.5,76,.6),(26,74,.7),(28,72,.8),(32,84,1),(33.5,81,.7),(34,79,.8),(36,76,.9),(38,88,.7),(40,86,.8),(41.5,83,.5),(42,79,.7),(44,76,.7),(48,77,.8),(49,81,.6),(50,84,.8),(51,86,.6),(53,81,.7),(56,82,.8),(57.5,81,.6),(58,77,.7),(60,74,.8),(64,76,.7),(65,77,.6),(66,79,.8),(68,82,.7),(70,79,.6),(72,81,.9),(73.5,79,.6),(74,76,.7),(76,72,.9)]
for q,m,v in mel: put(box,q*B+abs(g.normal())*.02,bell(m,v),.30); put(box,q*B+.75*B,bell(m-12 if g.random()<.4 else m,v),.07)
x=tiles(pad*.5+box*.75,7.,.62,71)[:N]+low*.30; T=np.arange(N)/SR; w=.0030*np.sin(2*np.pi*.31*T)+.0011*np.sin(2*np.pi*.83*T+1)+.00016*np.sin(2*np.pi*6.1*T); x=np.interp(np.clip(T+w,0,T[-1]),T,x); x=sg.sosfilt(sg.butter(2,[70,5200],'band',fs=SR,output='sos'),x); Ln=int(bars*4*B*SR); y=x[:Ln].copy(); tail=x[Ln:]; y[:len(tail)]+=tail*np.linspace(1,0,len(tail)); y+=lp(wn(Ln/SR+.01),3000)[:Ln]*np.abs(y).max()*.006; save('dream',y,.75,True,64)
print(len(made),'sounds',round(sum(os.path.getsize(f'{OUT}/{m}.ogg') for m in made)/1024),'KB')
