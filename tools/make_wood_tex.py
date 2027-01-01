"""The grain of the eight woods in one tiling picture, 1.28 m along the grain by .64 m across: public/tex/wood_g.jpg
   red: the year rings as a saw shows them; green: fibres and pores; blue: above half a knot, below half the dark dashes of birch.   then make_astc.py wood_g"""
import numpy as np, os; from PIL import Image
N=1024; g=np.random.default_rng(41); fu=np.fft.fftfreq(N)[None,:]*N; fv=np.fft.fftfreq(N)[:,None]*N    # waves per picture: u along, v across. Made of whole waves only, so it repeats without a seam
def field(su,sv,p=2.): # soft noise, su and sv waves long and across at most
    w=np.exp(-((np.abs(fu)/su)**p+(np.abs(fv)/sv)**p)); w[0,0]=0; f=np.real(np.fft.ifft2(np.fft.fft2(g.normal(size=(N,N)))*w)); return f/f.std()
U,V=np.meshgrid(np.arange(N)/N,np.arange(N)/N); wrap=lambda d:(d+.5)%1-.5
D=5*V+field(1.6,3.2)*1.15+field(5,7)*.16+field(14,26)*.030; knots=np.zeros((N,N))
K=[(.17,.22,.016),(.63,.71,.022),(.86,.38,.011),(.40,.52,.009)]
for x,y,r in K: # the rings flow round a knot
    dx,dy=wrap(U-x)*2,wrap(V-y); q=np.hypot(dx*.62,dy); D+=1.5*np.exp(-(q/(r*2.1))**2)+.5*np.exp(-(q/(r*5))**2); knots=np.maximum(knots,np.clip(1.25-q/r,0,1))
t=(D*4.6)%1; ring=np.clip(t/.80,0,1)**2.1*np.clip((1-t)/.17,0,1); ring=ring*(.62+.38*np.clip(.5+.5*field(4,9),0,1)); broad=np.clip(.5+.22*field(2.2,6),0,1); R=np.clip(.12+.66*ring+.30*broad,0,1); R=np.maximum(R,knots*(.55+.45*((knots*5)%1)))
fib=.5+.16*field(11,330,1.6)+.10*field(40,420,1.4); po=field(36,300,1.4); G=np.clip(fib+.34*np.clip(po-1.75,0,1),0,1)
B=.5+.5*np.clip(knots*1.5,0,1)
for i in range(74): # birch: short dark dashes across the grain, thick in the middle, and a few long ones
    x,y=g.random(2); l=(.018+.050*g.random()**2)*(2.2 if i%11==0 else 1); w=.0016+.0026*g.random(); dx,dy=wrap(U-x),wrap(V-y); b=.16*l*(g.random()-.5); e=np.clip(1-np.abs(dy)/l,0,1)**.5; d=np.clip((w*e-np.abs(dx-b*(dy/l)**2))/.0009+.5,0,1)*(np.abs(dy)<l); B=np.minimum(B,.5-.5*d*(.55+.45*g.random()))
Image.fromarray((np.dstack([R,G,B])*255+.5).astype('u1')).save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/tex/wood_g.jpg'),quality=92,subsampling=0)
print('R',R.mean(),'G',G.mean(),'B',B.mean())
