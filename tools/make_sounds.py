"""Every sound of the game, made from noise, tones and resonances (nothing recorded, nothing licensed).  python3 tools/make_sounds.py   needs scipy and ffmpeg"""
import numpy as np, subprocess, os, sys
from scipy import signal as sg
SR=48000; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','snd'); g=np.random.default_rng(88); made=[]
t=lambda d:np.arange(int(d*SR))/SR
wn=lambda d:g.normal(size=int(d*SR))
def bp(x,a,b,o=2): return sg.sosfilt(sg.butter(o,[a,min(b,SR*.49)],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sg.sosfilt(sg.butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sg.sosfilt(sg.butter(o,f,'high',fs=SR,output='sos'),x)
def res(x,f,q): b,a=sg.iirpeak(f,q,fs=SR); return sg.lfilter(b,a,x)
def env(n,a,d,p=1.): i=np.arange(n)/SR; return np.minimum(1,i/max(a,1e-4))*np.exp(-np.maximum(0,i-a)/d)**p
def at(L,parts):
    o=np.zeros(int(L*SR))
    for s,x,k in parts: i=int(s*SR); n=min(len(x),len(o)-i); o[i:i+n]+=x[:n]*k if n>0 else 0
    return o
def modes(d,F,D,A=None,hit=.002): T=t(d); x=sum((A[i] if A else 1/(1+i*.6))*np.sin(2*np.pi*f*T+g.random()*6)*np.exp(-T/D[i%len(D)]) for i,f in enumerate(F)); x[:int(hit*SR)]*=np.linspace(0,1,int(hit*SR)); return x
def room(x,d=1.4,wet=.5,lo=2600,pre=.012,seed=1):                 # endless low rooms with carpet: dark, dense, a little too long
    q=np.random.default_rng(seed); n=int(d*SR); ir=q.normal(size=n)*np.exp(-np.arange(n)/SR/(d/5)); ir=lp(ir,lo,1); ir=hp(ir,90,1); ir[:int(.004*SR)]=0; ir/=np.sqrt((ir**2).sum()); y=sg.fftconvolve(np.concatenate([x,np.zeros(n)]),ir); y=np.roll(y,int(pre*SR))[:len(x)+n]; return np.concatenate([x,np.zeros(n)])*(1-wet)+y*wet
def loop(x,f=.5): n=int(f*SR); w=np.sqrt(np.linspace(0,1,n)); y=x[:-n].copy(); y[:n]=y[:n]*w+x[-n:]*w[::-1]; return y
def save(n,x,pk=.8,lp_=False,kb=56):
    x=np.asarray(x,float); x=x-x.mean() if lp_ else x; x=x/np.max(np.abs(x)+1e-9)*pk
    if not lp_: k=int(.004*SR); x[-k:]*=np.linspace(1,0,k)
    if lp_: x=np.concatenate([x,x[:int(.25*SR)]])                          # some more of itself behind the end: the player loops inside
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libopus','-b:a',f'{kb}k','-vbr','on',f'{OUT}/{n}.ogg'],stdin=subprocess.PIPE); p.communicate(x.astype('<f4').tobytes()); made.append(n)

# --- lamps
T=t(8.5); a=1+.05*lp(wn(8.5),1.2)*30; hum=sum(k*np.sin(2*np.pi*f*T+p) for f,k,p in ((120,1,0),(240,.55,1),(360,.32,2),(480,.20,.4),(600,.10,1.1),(720,.09,2),(960,.05,3),(1200,.035,.5),(60,.22,0)))*(1+.10*np.sin(2*np.pi*.5*T)+.05*np.sin(2*np.pi*1.25*T)); air=lp(wn(8.5),420)*.55+bp(wn(8.5),2400,5200)*.035
save('hum',loop(hum*.6+air,.5),.55,True,72)
T=t(4.5); sq=sg.sawtooth(2*np.pi*120*T,.5)*(1+.4*sg.square(2*np.pi*120*T,.12)); save('buzz',loop(bp(sq,900,6500)*(.6+.4*np.abs(lp(wn(4.5),9))*18)+bp(wn(4.5),3000,9000)*.10,.5),.5,True)
for i in range(3): save(f'tick{i}',at(.35,[(.004+k*g.random()*.06,bp(wn(.02),1800,9000)*env(960,.0004,.003)+modes(.02,[3100+300*i,5200],[.004]),.5+.5*g.random()) for k in range(2+i)]),.6)
save('powerdown',room(at(1.6,[(0,modes(.5,[62,97,143],[.12,.08]),1),(.0,bp(wn(.05),200,3000)*env(2400,.001,.01),.6),(.02,np.sin(2*np.pi*np.cumsum(120*np.exp(-t(1.4)*1.7))/SR)*np.exp(-t(1.4)*2.4),.5)]),1.6,.5),.8); save('powerup',room(at(1.2,[(0,modes(.4,[88,131],[.1]),1)]+[(.12+.14*k+g.random()*.05,bp(wn(.03),1500,8000)*env(1440,.0005,.004),.5) for k in range(6)]),1.2,.45),.8)
# --- steps: heel, then sole, fibres, on carpet over concrete
for i in range(8):
    n=.42; h=modes(.16,[58+g.random()*14,92+g.random()*20,140],[.030,.022,.015]); s=lp(wn(.20),900+300*g.random())*env(int(.2*SR),.010,.035); f=bp(wn(.26),1400,4200)*env(int(.26*SR),.030,.050); save(f'step{i}',at(n,[(.0,h,.9),(.004,s,.55),(.055+.02*g.random(),s*.6,.5),(.03,f,.085)]),.7)
for i in range(4):
    sq=bp(wn(.22),500,3400)*env(int(.22*SR),.03,.045); b=sum(modes(.08,[f],[.012])*0+0 for f in (1,)); bub=[(.03+g.random()*.13,np.sin(2*np.pi*np.cumsum(420+600*g.random()+3000*t(.03))/SR)*env(int(.03*SR),.003,.008),.25*g.random()) for _ in range(9)]; save(f'wet{i}',at(.45,[(0,modes(.16,[62,100],[.03,.02]),.7),(.008,sq,.40)]+bub),.7)
# --- furniture
def rail(d,up): n=int(d*SR); x=bp(wn(d),260,2600)*(.5+.5*np.abs(lp(wn(d),26))*9); x+=res(wn(d),640+80*g.random(),18)*.8+res(wn(d),1730,25)*.35; e=np.interp(np.arange(n)/n,[0,.1,.7,1],[0,.7,1,.3] if up else [.2,.9,1,.8]); return x*e
def clunk(f=(130,212,388,760,1340),d=.09,k=1.): return modes(.5,[x*k for x in f],[d,d*.7,d*.5,d*.35,d*.3])+bp(wn(.5),300,5000)*env(int(.5*SR),.0008,.008)*.6
save('drawer',room(at(.75,[(0,clunk(k=1.4),.25),(.02,rail(.5,1),.5),(.50,clunk(),.5)]),.5,.18),.8); save('drawerclose',room(at(.8,[(0,rail(.34,0),.4),(.34,clunk(),1)]),.6,.2),.85); save('locker',room(at(1.0,[(0,clunk((96,171,263,540,1120,2210),.16),.9),(.10,res(wn(.6),410,40)*env(int(.6*SR),.05,.2),.4)]),.9,.25),.85); save('box',at(.5,[(0,lp(wn(.35),1500)*env(int(.35*SR),.03,.07)*(.6+.4*np.abs(lp(wn(.35),40))*8),1),(.12,bp(wn(.2),700,3600)*env(int(.2*SR),.02,.04),.5)]),.7)
def creak(d,f0,f1,sd): q=np.random.default_rng(sd); n=int(d*SR); f=np.interp(np.arange(n)/n,[0,.3,.7,1],[f0,f1,(f0+f1)/2,f1*.9])*(1+.03*lp(q.normal(size=n),6)*12); ph=np.cumsum(f)/SR; x=np.zeros(n); k=np.flatnonzero(np.diff(np.floor(ph))>0); x[k]=.6+.4*q.random(len(k)); y=sum(res(x,F,Q)*A for F,Q,A in ((520,14,1),(870,18,.8),(1420,20,.6),(2300,24,.35))); return y*np.interp(np.arange(n)/n,[0,.08,.8,1],[0,1,.8,0])
save('dooropen',room(at(1.5,[(0,clunk((210,460,980,1900),.03),.5),(.12,creak(1.2,38,72,4),1.1)]),.9,.3),.75); save('doorclose',room(at(.9,[(0,creak(.25,60,40,6),.4),(.24,modes(.5,[74,118,196,320],[.10,.07,.05]),1.2),(.25,clunk((330,810,1700),.03),.5)]),1.0,.3),.85); save('hinge',at(.8,[(0,creak(.7,55,85,9),1)]),.5)
# --- hands
save('grab',at(.2,[(0,lp(wn(.12),2400)*env(int(.12*SR),.006,.018),1),(.01,modes(.06,[170,260],[.012]),.4)]),.5); save('put',at(.25,[(0,modes(.15,[110,190,330],[.025,.018]),1),(0,lp(wn(.1),1800)*env(int(.1*SR),.001,.012),.7)]),.6); save('thud',at(.35,[(0,modes(.25,[70,112,188],[.05,.03]),1),(0,lp(wn(.15),900)*env(int(.15*SR),.001,.02),.8)]),.7); save('clink',at(.4,[(0,modes(.35,[1850,2960,4400,6100],[.06,.04,.03]),1),(.0,bp(wn(.02),2000,9000)*env(960,.0005,.003),.4)]),.4)
save('zip',bp(wn(.42),2200,8000)*(.5+.5*sg.square(2*np.pi*np.cumsum(np.linspace(70,150,int(.42*SR)))/SR,.4))*np.interp(np.arange(int(.42*SR))/(.42*SR),[0,.1,.8,1],[0,1,.8,0]),.5); save('paper',at(.5,[(g.random()*.28,bp(wn(.1),1400,8500)*env(int(.1*SR),.008,.02),.4+.6*g.random()) for _ in range(9)]),.45); save('wrapper',at(.6,[(g.random()*.42,bp(wn(.04),3000,12000)*env(int(.04*SR),.001,.006),g.random()) for _ in range(34)]),.5)
save('cap',at(.35,[(k*.035,bp(wn(.02),1600,8000)*env(960,.0003,.003),.5+.5*g.random()) for k in range(6)]),.45); save('canopen',at(.9,[(0,modes(.1,[2100,3300,5200],[.01]),.8),(.02,hp(wn(.28),2500)*env(int(.28*SR),.004,.05),.6),(.16,res(wn(.5),1900,9)*np.interp(np.arange(int(.5*SR))/(.5*SR),[0,.1,.8,1],[0,1,.8,0])*(1+.5*np.sin(2*np.pi*31*t(.5))),.9),(.66,modes(.2,[1400,2600,4100],[.03]),.8)]),.6)
for i in range(3): save(f'crunch{i}',lp(at(.5,[(abs(g.normal())*.10,bp(wn(.03),500+900*g.random(),6500)*env(int(.03*SR),.0006,.005),g.random()) for _ in range(28)]+[(.26+abs(g.normal())*.06,lp(wn(.05),1500)*env(2400,.004,.01),.4*g.random()) for _ in range(9)]),5200),.6)
for i in range(2): save(f'chew{i}',at(.6,[(k*.19+g.random()*.03,lp(wn(.11),900+400*g.random())*env(int(.11*SR),.02,.025)+bp(wn(.11),1200,3000)*env(int(.11*SR),.01,.012)*.4,.8) for k in range(3)]),.5)
for i in range(3): f=np.concatenate([np.linspace(240+30*i,170,int(.05*SR)),np.linspace(170,420,int(.05*SR))]); save(f'gulp{i}',at(.4,[(.02,np.sin(2*np.pi*np.cumsum(f)/SR)*np.hanning(len(f)),1),(0,lp(wn(.22),700)*env(int(.22*SR),.05,.04),.35),(.16,bp(wn(.12),900,2600)*env(int(.12*SR),.01,.02),.12)]),.6)
x=np.zeros(int(3.5*SR))
for _ in range(620): i=int(g.random()*(len(x)-4000)); n=int((.012+.03*g.random())*SR); f=400+1600*g.random()**2; q=t(n/SR); q=q[:n]; x[i:i+len(q)]+=np.sin(2*np.pi*(f*q+f*3*q*q))*np.exp(-q*110)*g.random()
save('pour',loop(x+bp(wn(3.5),900,6000)*.12,.5),.5,True)
for nme,lo,hi,r in (('chalkw',1300,6500,1.),('pencilw',2400,9000,.5)): d=2.5; save(nme,loop(bp(wn(d),lo,hi)*(.35+.65*np.abs(lp(wn(d),18))*11),.4),.45*r+.1,True)
# --- interface: a felt letterboard, plastic letters, a paper form
save('uihover',at(.06,[(0,modes(.04,[900,1500],[.006]),1),(0,bp(wn(.02),1200,5000)*env(960,.0004,.002),.5)]),.22); save('uiclick',at(.14,[(0,modes(.08,[420,780,1650],[.014,.010]),1),(.0,bp(wn(.03),900,6000)*env(1440,.0004,.004),.6),(.05,modes(.05,[640,1200],[.008]),.35)]),.42); save('uiback',at(.14,[(0,modes(.08,[320,560],[.016]),1),(0,lp(wn(.03),2500)*env(1440,.0004,.005),.5)]),.4); save('saved',at(.7,[(0,modes(.3,[250,430,1100],[.02]),.6),(.16,modes(.3,[250,430,1300],[.02]),.8),(.18,bp(wn(.25),1500,6000)*env(int(.25*SR),.04,.05),.25)]),.4)
# --- machines
save('coin',at(1.1,[(0,modes(.5,[3150,5230,7400],[.10,.07]),.8),(.14,modes(.3,[2500,4100],[.05]),.5),(.27,modes(.3,[2100,3600],[.05]),.45),(.42,clunk((180,320,700),.05),.7)]),.5); T=t(1.7); m=bp(sg.sawtooth(2*np.pi*52*T)+.6*sg.sawtooth(2*np.pi*104.6*T),120,1700)*np.interp(T,[0,.08,1.45,1.6],[0,1,1,0]); save('vend',room(at(2.6,[(0,m,.45),(1.62,modes(.4,[84,130,240,410],[.09,.05]),1.4),(1.80,modes(.3,[120,230],[.05]),.5)]),.5,.15),.8); T=t(5.5); save('fridge',loop(sum(k*np.sin(2*np.pi*f*T+f) for f,k in ((59.3,1),(118.6,.7),(177.9,.4),(237,.25),(355,.12)))*(1+.06*np.sin(2*np.pi*.8*T))+lp(wn(5.5),600)*.5,.5),.5,True); save('dud',at(.3,[(0,modes(.1,[240,300],[.02]),1),(.09,modes(.1,[240,300],[.02]),.6)]),.4)
rg=np.zeros(int(2.2*SR)); [rg.__setitem__(slice(int(k*SR/21),int(k*SR/21)+len(q)),rg[int(k*SR/21):int(k*SR/21)+len(q)]+q*(1 if k%2 else .9)) for k in range(40) for q in [modes(.28,[1180 if k%2 else 1420,2660,3900],[.10,.05,.03])] if int(k*SR/21)+len(q)<len(rg)]; save('ring',room(rg,1.0,.25),.55); save('line',at(3.,[(0,bp(wn(3.),300,3200)*.12+.0*wn(3.),1),(0,bp(sum(np.sin(2*np.pi*f*t(3.)) for f in (350,440)),300,3200)*np.interp(t(3.),[0,.02,2.,2.02],[1,1,1,0]),.25)]),.4)
# --- far away. Each is an ordinary sound that has gone through a great many rooms
far=lambda x,s,lo=900,d=3.4:room(lp(x,lo,2),d,.93,lo*1.2,.03,s)
save('far_thud',far(at(.8,[(0,modes(.6,[46,71,103],[.16,.1]),1)]),2),.7); save('far_door',far(at(1.2,[(0,creak(.4,45,60,3),.3),(.4,modes(.5,[66,104,170],[.10,.06]),1.2)]),3,1100),.7); save('far_knock',far(at(1.6,[(k*.29+.02*g.random(),modes(.2,[150,236,390],[.03,.02]),1-.1*k) for k in range(3)]),4,1300),.6)
sx=lambda i:at(.42,[(0,modes(.16,[60+g.random()*12,95],[.03,.022]),.9),(.004,lp(wn(.2),900)*env(int(.2*SR),.01,.035),.5)]); save('far_steps',far(at(6.5,[(k*.56+.03*g.random(),sx(k),.5+.5*np.sin(np.pi*(k+1)/12)) for k in range(11)]),5,1000,2.6),.6); save('far_metal',far(at(2.2,[(0,modes(2.,[212,327,505,790,1210],[.7,.5,.35,.2]),1),(.7,modes(1.2,[198,310,488],[.4,.3]),.4)]),6,1500,3.8),.55); save('far_roll',far(at(3.4,[(0,bp(wn(3.2),70,340)*np.interp(t(3.2),[0,.6,2.2,3.2],[0,1,.7,0])*(1+.5*np.sin(2*np.pi*7*t(3.2))),1)]),7,700),.5); save('far_pipe',far(at(2.4,[(k,modes(.5,[f,f*2.4,f*4.1],[.10,.06]),a) for k,f,a in ((0,310,1),(.18,310,.6),(.9,276,.8),(1.7,310,.4))]),8,1700,3.),.5)
T=t(7.); v=np.zeros(len(T)); f0=118*(1+.02*np.sin(2*np.pi*.7*T)+.015*lp(wn(7.),3)*9); src=sg.sawtooth(2*np.pi*np.cumsum(f0)/SR)*.6+wn(7.)*.25
for a,b,F in ((.3,1.6,(480,1100,2400)),(1.9,3.1,(620,1000,2500)),(3.6,4.1,(320,2100,2900)),(4.3,6.2,(520,900,2350))): v+=sum(res(src,x,9)*w for x,w in zip(F,(1,.5,.2)))*np.interp(T,[a,a+.15,b-.3,b],[0,1,.7,0])
save('far_voice',far(v,9,1000,3.8),.45); T=t(12.5); dr=sum(np.sin(2*np.pi*(f+.15*np.sin(2*np.pi*.05*T+f))*T)*k for f,k in ((41,1),(55.3,.6),(82.4,.35),(109,.15)))*(.7+.3*np.sin(2*np.pi*.08*T)); save('drone',loop(dr+lp(wn(12.5),130)*3,.5),.6,True,48); T=t(9.5); save('air',loop(lp(wn(9.5),320)*(.7+.3*np.sin(2*np.pi*.21*T))+bp(wn(9.5),500,1500)*.10,.5),.5,True,48)
save('breath',at(2.4,[(0,bp(wn(1.),500,2600)*np.hanning(SR),.6),(1.15,bp(wn(1.1),300,1700)*np.hanning(int(1.1*SR)),.8)]),.4); save('heart',at(.9,[(0,modes(.25,[42,63],[.05]),1),(.27,modes(.25,[46,70],[.04]),.7)]),.6); save('mile',at(1.6,[(0,modes(1.4,[392,784.6,1177],[.5,.3,.2]),.5),(.16,modes(1.3,[523.2,1047],[.5,.3]),.4)]),.3)
# --- taking walls apart, putting things together
for i in range(3): save(f'punch{i}',room(at(.4,[(0,modes(.3,[74+i*9,121+i*8,196,287],[.055,.035,.022]),1.2),(.0,lp(wn(.12),1100)*env(int(.12*SR),.001,.016),.9),(.012,bp(wn(.1),300,1600)*env(int(.1*SR),.002,.02),.4)]),.35,.15),.8)
for i in range(3): save(f'crack{i}',at(.55,[(abs(g.normal())*.05,bp(wn(.03),500+1500*g.random(),7500)*env(int(.03*SR),.0004,.006),.5+.5*g.random()) for _ in range(9)]+[(.08+g.random()*.35,bp(wn(.02),1200,7000)*env(int(.02*SR),.0004,.004),.25*g.random()) for _ in range(16)]+[(.0,lp(wn(.2),700)*env(int(.2*SR),.002,.04),.5)]),.7)
save('collapse',room(at(1.8,[(abs(g.normal())*.22,modes(.3,[90+90*g.random(),190+120*g.random(),340],[.05,.03]),.5+.4*g.random()) for _ in range(9)]+[(g.random()**2*1.2,bp(wn(.05),400,6000)*env(int(.05*SR),.0006,.009),.5*g.random()) for _ in range(60)]+[(.02,lp(wn(1.2),900)*env(int(1.2*SR),.04,.28),.5)]),.9,.25),.85)
save('clunk',room(at(.4,[(0,modes(.3,[210,402,690,1130],[.03,.022,.015]),1),(0,bp(wn(.04),900,6000)*env(int(.04*SR),.0004,.005),.7)]),.4,.15),.8); save('knock',at(.4,[(0,modes(.3,[232,398,655],[.045,.03,.02]),1),(0,lp(wn(.05),2400)*env(int(.05*SR),.0005,.007),.6)]),.8)
save('ripwall',at(.9,[(g.random()**1.4*.5,bp(wn(.04),600,7000)*env(int(.04*SR),.0008,.008),.3+.7*g.random()) for _ in range(40)]+[(0,bp(wn(.5),900,5200)*env(int(.5*SR),.03,.14)*(.4+.6*np.abs(lp(wn(.5),30))*9),.7),(.34,modes(.3,[120,240],[.04]),.7)]),.75); save('studpull',room(at(1.0,[(0,creak(.45,70,130,21),1.2),(.42,modes(.4,[190,331,560,980],[.05,.035,.02]),1),(.43,bp(wn(.05),700,6500)*env(int(.05*SR),.0006,.01),.7)]),.5,.18),.8)
save('build',room(at(1.7,[(k*.30+.03*g.random(),modes(.25,[260+30*g.random(),470,930,2400],[.03,.022,.012,.02]),.7+.3*g.random()) for k in range(5)]+[(k*.30+.03*g.random(),bp(wn(.03),1500,9000)*env(int(.03*SR),.0003,.003),.6) for k in range(5)]),.6,.2),.8); save('unscrew',at(1.2,[(k*.10,bp(wn(.06),900,4500)*env(int(.06*SR),.006,.014),.6) for k in range(9)]+[(.98,modes(.2,[230,410],[.03]),.8)]),.6); save('switch',at(.12,[(0,modes(.08,[900,1700,3100],[.006]),1),(0,bp(wn(.02),1500,9000)*env(960,.0003,.002),.8)]),.5)
T=t(.085); save('beep',sg.square(2*np.pi*4096*T)*np.interp(T,[0,.003,.07,.085],[0,1,1,0]),.3)
print(len(made),'sounds', round(sum(os.path.getsize(f'{OUT}/{m}.ogg') for m in made)/1024),'KB')
