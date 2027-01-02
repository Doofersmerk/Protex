"""The opening: trainers on a waxed floor, a door with a closer, a toe at a step, a telephone on tiles, and what it sounds like when a floor is not there.  python3 tools/make_sounds14.py    Nothing recorded, nothing copied."""
import os,sys; H=os.path.dirname(os.path.abspath(__file__)); L=open(H+'/make_sounds13.py').read().split('\n'); i=next(k for k,l in enumerate(L) if l.startswith('only=')); exec('\n'.join(L[1:i]).replace('__file__','"'+H+'/make_sounds13.py"'),globals()); g=np.random.default_rng(1600)
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None; do=lambda k:not only or k in only; end=lambda x,d:x*np.minimum(1,np.maximum(0,(len(x)/SR-np.arange(len(x))/SR)/d))
def hall(x,d=.55,w=.5,c=4200): # a short, hard room
    k=N(d)*np.exp(-t(d)/(d*.20)); k=lp(k,c); k[:int(.004*SR)]=0
    for a,b in ((.0062,.5),(.0101,.42),(.0153,.34),(.0219,.25)): k[int(a*SR)]+=b*6
    k/=np.sqrt((k**2).sum()); return x+sg.fftconvolve(x,k)[:len(x)]*w
def knock(d,F,Q,w=40): e=np.zeros(int(d*SR)); e[:w]=np.hanning(w); return ring(e,F,Q)
def sole(r,hard=1.,scuff=.3): # the heel lands, the sole rolls down, rubber lets go
    x=S(.62); put(x,thump(.16,92*r,int(r*100))*.55,0); put(x,knock(.10,(210*r,430*r,900*r,1900,3100,4700),(5,6,7,7,6,6),30)*.9*hard,.0005); put(x,nb(.05,700,4200,.001,.010)*.35*hard,0)
    put(x,thump(.10,130*r,int(r*77))*.30,.085); put(x,nb(.05,900,5200,.003,.014)*.24*hard,.085); put(x,nb(.10,1600,6000,.03,.03)*scuff*.12,.10); return x
def squeak(d,f0,f1,seed): # rubber on wax: it sticks and slips, a few hundred times a second
    n=int(d*SR); T=t(d); f=np.interp(T,[0,d*.3,d],[f0,f1,f1*.93])*(1+.02*wob(n,40,seed)); p=2*np.pi*np.cumsum(f)/SR; return sum(np.sin(k*p)*a for k,a in ((1,1),(2,.55),(3,.4),(4,.18),(5,.14)))*env(n,.012,d*.35)*(1+.5*wob(n,90,seed+1))
if do('step'):
    for i,(r,h,s) in enumerate(((1,1,.3),(1.07,.85,.6),(.95,1.1,.2),(1.02,.95,.5))): x=S(.9); put(x,sole(r,h,s),.004); (put(x,squeak(.075,1250,1640,3)*.045,.155) if i==1 else None); save('op_step'+str(i),end(hall(x,.6,.42),.2),.62)
if do('door'): # a hand on the plate, the latch gives, the leaf swings, the closer breathes
    x=S(2.1); put(x,nb(.06,300,2600,.002,.016)*.5,.0); put(x,knock(.22,(150,290,520,980,1700,2900),(8,9,9,8,7,7),60)*.9,.008); put(x,knock(.12,(1250,2100,3300,4700,6100,7600),(20,22,22,20,18,16),16)*.35,.05); put(x,shape(creak(.9,[(0,55),(.35,120),(.9,75)],(420,760,1180,1900,2700,3600),21,.15),[(0,0),(.10,.6),(.5,1),(.9,0)])*.16,.12); put(x,shape(bp(N(1.6),500,3600),[(0,0),(.2,1),(.7,.55),(1.6,0)])*.055,.14); put(x,shape(lp(N(1.0),260),[(0,0),(.25,1),(1,0)])*.8,.06); save('op_door',end(hall(x,.9,.35),.4),.66)
if do('trip'): # rubber cap against a metal strip; the other foot comes down far too hard, twice
    x=S(1.9); put(x,knock(.30,(310,640,1180,2050,3400,5200),(16,20,22,20,16,14),22)*1.2,.005); put(x,thump(.2,118,5)*1.0,.004); put(x,squeak(.13,820,1380,8)*.16,.03); put(x,sole(.9,1.5,1.2)*1.4,.24); put(x,squeak(.10,1500,1250,9)*.10,.33); put(x,sole(.84,1.6,1.4)*1.5,.56); put(x,squeak(.20,980,1700,10)*.17,.62); put(x,shape(bp(N(.5),900,5200),[(0,0),(.1,1),(.5,0)])*.10,.60); save('op_trip',end(hall(x,.8,.45),.3),.84)
if do('cloth'): # sleeves, a jacket, somebody throws up both arms
    x=S(.9); [put(x,nb(.20,900+300*i,6500,.05,.07)*(1,.8,.55)[i],(.02,.16,.33)[i]) for i in range(3)]; save('op_cloth',end(x,.2),.30)
if do('gasp'): # breath pulled in through an open mouth, and then held
    d=.62; n=int(d*SR); T=t(d); e=shape(N(d),[(0,0),(.05,.5),(.20,1),(.33,.9),(.40,.05),(d,0)]); x=sum(bp(e,f*.84,f*1.19)*a for f,a in ((640,1),(1180,.85),(2450,.6),(3500,.35),(5200,.22))); v=np.sin(2*np.pi*np.cumsum(np.interp(T,[0,.33,.4,d],[190,265,240,200]))/SR); x+=bp(sg.sawtooth(2*np.pi*np.cumsum(np.interp(T,[0,.33,d],[150,215,190]))/SR),300,2600)*shape(np.ones(n),[(0,0),(.12,.10),(.30,.16),(.38,0),(d,0)]); y=S(.9); put(y,x,.01); save('op_gasp',end(hall(y,.5,.22),.2),.55)
if do('phone'): # glass and aluminium on tiles: once on a corner, then faster and flatter, then it slides
    x=S(1.5); q=0.; gap=.21; a=1.
    for k in range(7): [put(x,y*a,q+.004) for y in (knock(.16,(820+60*k,1730,2950,4300,6100,8200),(13,17,20,20,18,16),12)*1.1,knock(.1,(260,520,1010,1500,2300,3600),(7,8,8,8,7,7),26)*.7,nb(.02,2500,9000,.0006,.004)*.6)]; q+=gap; gap*=.60; a*=.72
    put(x,shape(bp(N(.42),1400,7000)*(1+.6*wob(int(.42*SR),60,4)),[(0,0),(.04,1),(.42,0)])*.10,q-.02); save('op_phone',end(hall(x,.9,.40),.3),.62)
if do('buzz'): # the telephone in the hand says that somebody wrote
    x=S(.62); T=t(.19); [put(x,(np.sin(2*np.pi*168*T)+.5*np.sin(2*np.pi*336*T)+.3*np.sin(2*np.pi*504*T)+.14*np.sin(2*np.pi*1180*T))*env(len(T),.02,.5)*np.minimum(1,(.19-T)/.03),q) for q in (.01,.28)]; save('op_buzz',x,.24)
if do('room'): # four in the afternoon: lamps, air from a grille, somebody types two doors on, a printer further away
    d=11.5; n=int(d*SR); T=t(d); x=lp(N(d),240)*1.5+bp(N(d),240,1400)*.16*(1+.3*wob(n,.6,2)); x+=sum(np.sin(2*np.pi*f*T+f)*a for f,a in ((120,.055),(240,.030),(360,.013),(600,.006),(59.8,.03))); k=S(d); r=np.random.default_rng(7); q=.3
    while q<d-.4: put(k,knock(.05,(700*r.uniform(.9,1.1),1500,2500,3900,5200,6900),(7,8,9,9,8,8),14)*r.uniform(.5,1),q); q+=r.choice([.09,.12,.14,.17,.22,.9],p=[.2,.25,.22,.15,.1,.08])*r.uniform(.85,1.15)
    k=lp(k,1500); x+=sg.fftconvolve(k,np.exp(-t(.4)/.07)*np.random.default_rng(3).standard_normal(int(.4*SR))*.06)[:n]*1.1; save('op_room',loop(x,.5),.34,True,64)
if do('tear'): # the floor is not there: everything that could be heard is pulled down and away, and the last of it comes apart
    d=1.9; n=int(d*SR); T=t(d); f=540*np.exp(-T*2.6)+24; p=2*np.pi*np.cumsum(f)/SR; x=(np.sin(p)+.5*np.sin(2.01*p)+.33*sg.sawtooth(1.5*p))*shape(np.ones(n),[(0,0),(.006,1),(.5,.8),(1.9,0)])*.55; b=bp(N(d),300,7000)*shape(np.ones(n),[(0,0),(.004,1),(.10,.35),(.35,.9),(.42,0),(d,0)]); hold=np.interp(T,[0,.45],[2,42]).astype(int).clip(1); i=np.arange(n); b=b[(i//hold)*hold]; x+=b*.5; gate=(np.sin(2*np.pi*np.cumsum(np.interp(T,[0,.4],[34,9]))/SR)>-.35)|(T>.42); x*=.25+.75*gate; put(x,thump(1.2,38,6)*1.4*1.,.02); save('op_tear',end(lp(x,9000),.5),.85)
if do('wind'): # falling through nothing
    d=6.5; n=int(d*SR); w=.55+.45*wob(n,1.7,5)*.5; x=bp(N(d),90,520)*1.5*w+bp(N(d),500,1700)*.55*(.6+.4*wob(n,3.1,6)*.5)+bp(N(d),1700,5200)*.14*(1+.5*wob(n,5,8)); save('op_wind',loop(x,.6),.66,True,64)
