"""The tape that plays in the menu: an original slow lounge piece, written here note by note and then worn out: wow, flutter, dull heads, hiss, drop-outs.  python3 tools/make_music.py"""
import numpy as np, subprocess, os
from scipy import signal as sg
SR=48000; g=np.random.default_rng(1978); BPM=63.; B=60/BPM; BARS=36; N=int((BARS*4*B+6)*SR); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','snd')
L={k:np.zeros(N) for k in ('ep','bass','pad','mel','brush')}
hz=lambda m:440*2**((m-69)/12)
def add(ch,t,x,k=1.): i=int(t*SR); n=min(len(x),N-i); L[ch][i:i+n]+=x[:n]*k
def ep(m,d,v):                                                            # electric piano: a tine that rings over a softer body
    T=np.arange(int((d+1.6)*SR))/SR; f=hz(m); e=np.exp(-T*(.55+f/900))*np.minimum(1,T/.003); rel=np.where(T>d,np.exp(-(T-d)*7),1); idx=(1.7*v+.25)*np.exp(-T*5.5); return (np.sin(2*np.pi*f*T+idx*np.sin(2*np.pi*f*T))+.22*v*np.sin(2*np.pi*f*T*1.0+.9*np.exp(-T*16)*np.sin(2*np.pi*f*14*T))+.10*np.sin(2*np.pi*f*2*T)*np.exp(-T*3))*e*rel*v
def bass(m,d,v): T=np.arange(int((d+.25)*SR))/SR; f=hz(m); e=np.minimum(1,T/.012)*np.exp(-T*1.1)*np.where(T>d,np.exp(-(T-d)*22),1); return (np.sin(2*np.pi*f*T)+.28*np.sin(4*np.pi*f*T)*np.exp(-T*5)+.10*np.sin(6*np.pi*f*T)*np.exp(-T*9))*e*v
def pad(ms,d):
    T=np.arange(int((d+1.8)*SR))/SR; e=np.interp(T,[0,1.3,d,d+1.8],[0,1,.85,0]); x=0
    for m in ms:
        for dt in (-.06,.0,.07): x=x+sg.sawtooth(2*np.pi*hz(m+dt)*T+g.random()*6)
    return sg.sosfilt(sg.butter(2,850,'low',fs=SR,output='sos'),x)*e
def mel(m,d,v):                                                           # vibraphone, soft mallets, motor on
    T=np.arange(int((d+2.6)*SR))/SR; f=hz(m); e=np.exp(-T*1.15)*np.minimum(1,T/.004); trem=1-.32*(.5+.5*np.sin(2*np.pi*4.3*T)); return (np.sin(2*np.pi*f*T)+.17*np.sin(2*np.pi*f*3.98*T)*np.exp(-T*6)+.05*np.sin(2*np.pi*f*9.9*T)*np.exp(-T*20))*e*trem*np.where(T>d+1,np.exp(-(T-d-1)*2.4),1)*v
# D flat. (bass, voicing)
C={'Db9':(37,[53,56,60,63]),'Bbm9':(34,[53,56,60,61]),'Ebm9':(39,[54,58,61,65]),'Absus':(32,[54,58,61,63]),'Ab7':(32,[54,58,60,65]),'F7':(41,[51,54,57,63]),'Gb7':(42,[53,56,58,61]),'Gbm6':(42,[51,57,61,63]),'DbAb':(44,[53,56,61,65]),'Fm7':(41,[51,56,60,63]),'Bb7':(34,[50,56,59,65]),'Db6':(37,[53,56,58,63]),'E9':(40,[56,59,62,66]),'Aaug':(33,[55,61,65,67])}
A1=['Db9','Bbm9','Ebm9','Absus','Db9','F7','Gb7','Gbm6']; A2=['DbAb','Bbm9','Ebm9','Ab7','Fm7','Bb7',('Ebm9','Ab7'),'Db6']; Bp=['Gb7','Gbm6','Fm7','Bb7','Ebm9','E9',('Ebm9','Aaug'),'Ab7']; form=['Db9','Gbm6','Db9','Gbm6']+A1+A2+Bp+A2
assert len(form)==BARS
# melody: (bar, beat, note, length, loudness); long silences on purpose
M=[(4,1,72,1.5,.8),(4,3,75,1,.6),(5,0,73,2.5,.8),(6,1.5,70,.5,.6),(6,2,72,.5,.6),(6,2.5,73,1.5,.75),(7,2,70,2,.7),(8,1,72,1.5,.8),(8,3,77,1,.7),(9,0,75,1,.7),(9,1.5,73,.5,.55),(9,2,72,2,.7),(10,1,70,1,.7),(10,2.5,68,1.5,.65),(11,1,69,3,.7),
 (12,1,68,1,.65),(12,2,73,1,.7),(12,3,77,1,.75),(13,0,80,3,.85),(14,1,78,.5,.65),(14,1.5,77,.5,.6),(14,2,73,2,.75),(15,1.5,72,.5,.6),(15,2,75,2,.7),(16,0,75,1.5,.75),(16,2,72,1,.65),(16,3,68,1,.6),(17,0,71,3,.7),(18,0,70,1,.7),(18,1,73,1,.7),(18,2.5,72,1.5,.7),(19,0,73,4,.75),
 (20,2,82,1,.55),(20,3,80,1,.5),(21,0,81,3,.6),(22,2,80,1,.55),(22,3,75,1,.5),(23,0,77,3,.6),(24,1,78,1,.6),(24,2,77,1,.55),(24,3,73,1,.55),(25,0,74,3,.6),(26,1,73,1,.55),(26,2.5,71,1.5,.6),(27,0,72,3,.6),
 (28,1,68,1,.6),(28,2,73,1,.65),(28,3,77,1,.7),(29,0,80,3,.75),(30,2,73,2,.65),(31,2,75,2,.6),(32,0,75,2,.6),(33,0,71,3,.6),(34,0,70,1.5,.55),(34,2.5,72,1.5,.55),(35,0,73,4,.6)]
hum=lambda s=.012:g.normal()*s
for b,c in enumerate(form):
    parts=[(c,0,4)] if isinstance(c,str) else [(c[0],0,2),(c[1],2,2)]
    for name,st,ln in parts:
        lo,v=C[name]; t0=(b*4+st)*B; add('bass',t0+abs(hum(.006)),bass(lo,ln*B*(.62 if ln>2 else .9),.9)); 
        if ln>2 and b>3: add('bass',t0+2.5*B+hum(),bass(lo+7 if g.random()<.6 else lo+12,1.3*B,.55))
        pat=[(0,1.),(1.5,.55),(2.5,.62)] if ln>2 else [(0,.9),(1.5,.5)]
        for q,(o,k) in enumerate(pat):
            for j,m in enumerate(v):
                if q and j==0 and g.random()<.5: continue
                add('ep',t0+o*B+j*.016+abs(hum(.010)),ep(m,(1.35 if q else 1.4)*B,.42*k*(.85+.3*g.random())))
        add('pad',t0,pad([v[0],v[1],v[3]],ln*B),.030)
    if b>=4:
        for q in range(4): x=sg.sosfilt(sg.butter(2,[2200,7000],'band',fs=SR,output='sos'),g.normal(size=int(.34*SR)))*np.interp(np.arange(int(.34*SR))/SR,[0,.06 if q%2==0 else .008,.34],[0,1,0]); add('brush',(b*4+q)*B+hum(.006),x,.030 if q%2 else .018)
for b,q,m,d,v in M: add('mel',(b*4+q)*B+hum(.016)+.012,mel(m,d*B,v*.5))
def room(x,d,wet,lo,s): q=np.random.default_rng(s); n=int(d*SR); ir=q.normal(size=n)*np.exp(-np.arange(n)/SR/(d/5)); ir=sg.sosfilt(sg.butter(1,[180,lo],'band',fs=SR,output='sos'),ir); ir[:int(.012*SR)]=0; ir/=np.sqrt((ir**2).sum()); return x*(1-wet)+sg.fftconvolve(x,ir)[:len(x)]*wet
x=room(L['ep']*.55+L['pad'],2.2,.34,3200,1)+L['bass']*.42+room(L['mel']*.62,3.0,.42,4200,2)+L['brush']
# the tape
n=len(x); T=np.arange(n)/SR; slow=sg.sosfilt(sg.butter(1,.35,'low',fs=SR,output='sos'),g.normal(size=n)); slow/=np.abs(slow).max(); d=.0022*np.sin(2*np.pi*.55*T)+.0005*np.sin(2*np.pi*1.7*T+1)+.00012*np.sin(2*np.pi*8.6*T)+.006*slow; x=np.interp(np.arange(n)+d*SR,np.arange(n),x)
x/=np.abs(x).max(); x=np.tanh(x*2.1)/np.tanh(2.1); x=sg.sosfilt(sg.butter(2,[95,4300],'band',fs=SR,output='sos'),x); dr=np.ones(n)
for _ in range(16): i=int(g.random()*n); w=int((.03+.16*g.random())*SR); dr[i:i+w]*=np.interp(np.arange(len(dr[i:i+w]))/w,[0,.2,.8,1],[1,.35+.4*g.random(),.35+.4*g.random(),1])
dr=sg.sosfilt(sg.butter(1,40,'low',fs=SR,output='sos'),dr); hiss=sg.sosfilt(sg.butter(1,[1500,9000],'band',fs=SR,output='sos'),g.normal(size=n))*.0055; x=x*dr*.8+hiss+.004*np.sin(2*np.pi*120*T)
Ln=int(BARS*4*B*SR); y=x[:Ln].copy(); tail=x[Ln:]; y[:len(tail)]+=(tail-0)*np.linspace(1,.0,len(tail)); y=y/np.abs(y).max()*.8; y=np.concatenate([y,y[:int(.25*SR)]])
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libopus','-b:a','64k',OUT+'/tape.ogg'],stdin=subprocess.PIPE); p.communicate(y.astype('<f4').tobytes()); print(round(Ln/SR,1),'s',os.path.getsize(OUT+'/tape.ogg')//1024,'KB'); np.save('/tmp/tape.npy',y[::4])
