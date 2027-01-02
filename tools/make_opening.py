"""The place where the opening scene happens: a hallway in an ordinary building, a side office with the sun in it, and the restroom at the end. Built, lit and baked here.  python3 tools/make_opening.py [look|bake|pano]
   x right, y ahead, z up, metres; in the game that is x, -z, y. The eyes start at 0,0 and go along y. Every surface is made of pictures that repeat (uv 'T', metres divided by the size of the picture) and one map of the light (uv 'L')."""
import bpy,bmesh,sys,os,math,json,random; import numpy as np; from mathutils import Vector,Matrix,Euler
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=HERE+'/../public/'; W='/home/dev/work/op/'; LAB=json.load(open(W+'lab.json')); mode=sys.argv[1] if len(sys.argv)>1 else 'look'; rnd=random.Random(4)
bpy.ops.wm.read_factory_settings(use_empty=True); SC=bpy.context.scene; col=SC.collection
# material: size of its picture in metres, colour it has on average (linear, for the light that it sends on)
MAT={'lino':(1.2,(.33,.305,.25)),'paint':(1.6,(.86,.86,.86)),'ctile':(.6,(.74,.74,.74)),'oak':(1.0,(.27,.13,.05)),'steel':(.5,(.45,.45,.44)),'wtile':(.8,(.68,.71,.68)),'mos':(.6,(.34,.35,.33)),'rug':(.9,(.05,.06,.07)),'lab':(0,(.5,.5,.48)),'plain':(1,(1,1,1)),'metal':(1,(.5,.5,.5)),'lamp':(1,(.9,.9,.9)),'glass':(1,(.5,.5,.5)),'mirror':(1,(.7,.7,.7)),'out':(0,(.5,.5,.5))}
G={k:{'v':[],'f':[],'t':[],'c':[],'s':[]} for k in ('set','door','phone','thigh','shin','shoe','torso','sleeve')}; cur='set'; X0=Matrix.Identity(4)
lin=lambda c:tuple((v/255/12.92 if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for v in c)
class at: # everything inside stands there
    def __init__(s,loc=(0,0,0),rot=(0,0,0)): s.m=Matrix.Translation(loc)@Euler([math.radians(a) for a in rot],'XYZ').to_matrix().to_4x4()
    def __enter__(s): global X0; s.o=X0; X0=X0@s.m
    def __exit__(s,*a): global X0; X0=s.o
def poly(P,m,c=(1,1,1),r=.5,uv=None,smooth=0): # counter clockwise seen from where it is seen; c linear; r roughness
    g=G[cur]; i=len(g['v']); Q=[X0@Vector(p) for p in P]; g['v']+=[tuple(q) for q in Q]; g['f'].append((tuple(range(i,i+len(P))),m,smooth)); s=MAT[m][0]
    if uv is None:
        n=(Q[1]-Q[0]).cross(Q[-1]-Q[0]); n.normalize(); a=max(range(3),key=lambda k:abs(n[k])); uv=[((q.y,q.z) if a==0 else (q.x,q.z) if a==1 else (q.x,q.y)) for q in Q]; uv=[(u/s,v/s) for u,v in uv] if s else [(0,0)]*len(P)
    g['t'].append(uv); g['c'].append((*c[:3],r))
def quad(p0,p1,p2,p3,m,**k): poly([p0,p1,p2,p3],m,**k)
def box(x0,y0,z0,x1,y1,z1,m,c=(1,1,1),r=.5,skip='',bev=0,swap=0): # skip: faces that nobody sees: l r f b u d (left right front(-y) back up down)
    if bev: return bbox(x0,y0,z0,x1,y1,z1,m,c,r,bev,swap)
    A=(x0,y0,z0);B=(x1,y0,z0);C=(x1,y1,z0);D=(x0,y1,z0);E=(x0,y0,z1);F=(x1,y0,z1);H=(x1,y1,z1);I=(x0,y1,z1)
    for k,q in (('f',(A,B,F,E)),('b',(C,D,I,H)),('l',(D,A,E,I)),('r',(B,C,H,F)),('u',(E,F,H,I)),('d',(D,C,B,A))):
        if k not in skip: poly(q,m,c,r,uv=[((p[2]/MAT[m][0]),(p[0]+p[1])/MAT[m][0]) for p in q] if swap and MAT[m][0] else None)
def bbox(x0,y0,z0,x1,y1,z1,m,c,r,bev,swap=0):
    b=bmesh.new(); bmesh.ops.create_cube(b,size=1); [setattr(v,'co',Vector(((x0+x1)/2+v.co.x*(x1-x0),(y0+y1)/2+v.co.y*(y1-y0),(z0+z1)/2+v.co.z*(z1-z0)))) for v in b.verts]; bmesh.ops.bevel(b,geom=b.edges[:],offset=min(bev,(x1-x0)*.45,(y1-y0)*.45,(z1-z0)*.45),segments=2,affect='EDGES',profile=.6); emit(b,m,c,r,1,swap)
def emit(b,m,c,r,smooth=1,swap=0):
    for f in b.faces:
        P=[v.co.copy() for v in f.verts]; uv=None
        if swap and MAT[m][0]: n=f.normal; a=max(range(3),key=lambda k:abs(n[k])); uv=[((p.z/MAT[m][0]),((p.x if a==1 else p.y))/MAT[m][0]) if a!=2 else (p.y/MAT[m][0],p.x/MAT[m][0]) for p in P]
        poly(P,m,c,r,uv=uv,smooth=smooth)
    b.free()
def lathe(P,m,c=(1,1,1),r=.5,n=24,a0=0,a1=6.28318): # (radius, height) from below, seen from outside
    full=abs(a1-a0)>6.28; A=[a0+(a1-a0)*i/n for i in range(n+1)]
    for (r0,z0),(r1,z1) in zip(P,P[1:]):
        for a,b in zip(A,A[1:]):
            q=[(r0*math.cos(a),r0*math.sin(a),z0),(r0*math.cos(b),r0*math.sin(b),z0),(r1*math.cos(b),r1*math.sin(b),z1),(r1*math.cos(a),r1*math.sin(a),z1)]
            if r0<1e-5: q=q[1:]
            elif r1<1e-5: q=q[:3]
            poly(q,m,c,r,smooth=1)
def tube(P,rad,m,c=(1,1,1),r=.5,n=10,caps=1):
    P=[Vector(p) for p in P]; R=rad if isinstance(rad,(list,tuple)) else [rad]*len(P); s=None; L=[]
    for i,p in enumerate(P):
        t=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized(); s=(s if s is not None else (Vector((0,0,1)) if abs(t.z)<.9 else Vector((1,0,0))).cross(t)); s=(s-t*s.dot(t)).normalized(); u=t.cross(s); L.append([p+s*R[i]*math.cos(a)+u*R[i]*math.sin(a) for a in [6.28318*k/n for k in range(n)]])
    for a,b in zip(L,L[1:]): [poly([a[k],a[(k+1)%n],b[(k+1)%n],b[k]],m,c,r,smooth=1) for k in range(n)]
    if caps: poly(L[0][::-1],m,c,r); poly(L[-1],m,c,r)
def label(k,a,b,c,d,m='lab',r=.45): # corners: low left, low right, up right, up left
    x,y,w,h=LAB[k]; e=1.; u0,u1,v1,v0=(x+e)/2048,(x+w-e)/2048,1-(y+e)/2048,1-(y+h-e)/2048; poly([a,b,c,d],m,r=r,uv=[(u0,v0),(u1,v0),(u1,v1),(u0,v1)])
def wall(a,b,z0,z1,m,c=(1,1,1),r=.5,cut=1.2): # a to b with the room on the left hand... seen from the side where a is on the left
    a,b=Vector((*a,0)),Vector((*b,0)); n=max(1,round((b-a).length/cut)); k=max(1,round((z1-z0)/cut))
    for i in range(n):
        for j in range(k): p=a.lerp(b,i/n); q=a.lerp(b,(i+1)/n); u=z0+(z1-z0)*j/k; v=z0+(z1-z0)*(j+1)/k; quad((p.x,p.y,u),(q.x,q.y,u),(q.x,q.y,v),(p.x,p.y,v),m,c=c,r=r)
def slab(x0,y0,x1,y1,z,m,up=1,c=(1,1,1),r=.5,cut=1.2):
    n=max(1,round((x1-x0)/cut)); k=max(1,round((y1-y0)/cut))
    for i in range(n):
        for j in range(k): a,b,p,q=x0+(x1-x0)*i/n,x0+(x1-x0)*(i+1)/n,y0+(y1-y0)*j/k,y0+(y1-y0)*(j+1)/k; P=[(a,p,z),(b,p,z),(b,q,z),(a,q,z)]; poly(P if up else P[::-1],m,c,r)
CREAM=lin((226,220,204)); SAGE=lin((128,146,138)); WHITE=lin((236,236,230)); DARK=lin((34,34,36)); GREY=lin((120,122,122)); FRAME=lin((78,76,74)); RED=lin((176,26,20)); CHR=(.62,.63,.64); POR=lin((240,240,236)); GREEN=lin((96,122,110)); BLUE=lin((44,86,118))
HX,HZ,Y0,Y1=1.15,2.6,-4.3,7.6            # the hallway: half its width, its height, where it begins and ends
# ================================================================ hallway: floor with a darker border, walls in two colours with a rail of oak between
slab(-HX+.30,Y0,HX-.30,Y1,0,'lino',r=.2); [slab(a,Y0,b,Y1,0,'lino',c=(.52,.60,.66),r=.2) for a,b in ((-HX,-HX+.30),(HX-.30,HX))]
def side(s,holes): # a long wall with openings [(y0,y1,z1)]
    x=s*HX; seg=[]; y=Y0
    for a,b,z in sorted(holes): seg.append((y,a,0)); seg.append((a,b,z)); y=b
    seg.append((y,Y1,0))
    for a,b,z in seg:
        if b-a<.001: continue
        A,B=((x,b),(x,a)) if s<0 else ((x,a),(x,b))
        A,B=((x,a),(x,b)) if s<0 else ((x,b),(x,a))
        if z: wall(A,B,z,HZ,'paint',CREAM); continue
        wall(A,B,.10,.92,'paint',SAGE,.45); wall(A,B,1.06,HZ,'paint',CREAM); wall(A,B,.92,1.06,'paint',SAGE,.45); t=.035
        with at(): box(min(x,x-s*t),a,.925,max(x,x-s*t),b,1.055,'oak',bev=.012,swap=1) if b-a>.1 else 0
        box(min(x,x-s*.012),a,0,max(x,x-s*.012),b,.10,'plain',c=lin((52,48,46)),r=.42,skip='d'+('l' if s<0 else 'r'))
side(-1,[(3.30,4.26,2.10)]); side(1,[(1.30,2.55,2.10)])
# the ceiling: boards in a grid of white metal, three lamps
LAMPS=[(-2.4,1.2),(2.10,1.2),(5.70,1.2)]; GX=[-HX,-.90,-.30,.30,.90,HX]; gy=[Y0+.35+.6*i for i in range(20)]; gy=[Y0]+[v for v in gy if v<Y1-.05]+[Y1]
isl=lambda x,y:any(abs(y-l)<.62 and abs(x)<.31 for l,_ in LAMPS)
LAMPS=[(min(gy,key=lambda v:abs(v-l)),w) for l,w in LAMPS]
for a,b in zip(GX,GX[1:]):
    for p,q in zip(gy,gy[1:]):
        if isl((a+b)/2,(p+q)/2): continue
        quad((a,q,HZ),(b,q,HZ),(b,p,HZ),(a,p,HZ),'ctile',r=.93)
for x in GX[1:-1]: box(x-.012,Y0,HZ-.008,x+.012,Y1,HZ+.002,'plain',c=WHITE,r=.4,skip='ufb')
for y in gy[1:-1]:
    for a,b in zip(GX,GX[1:]):
        if not isl((a+b)/2,y): box(a+.012,y-.012,HZ-.007,b-.012,y+.012,HZ+.002,'plain',c=WHITE,r=.4,skip='ulr')
def troffer(x,y,w=.6,l=1.2,z=HZ,m='lamp',dim=1):
    a,b,c,d=x-w/2+.012,x+w/2-.012,y-l/2+.012,y+l/2-.012; h=.055
    for P in (((a,c,z),(a,d,z),(a+.03,d-.03,z+h),(a+.03,c+.03,z+h)),((b,d,z),(b,c,z),(b-.03,c+.03,z+h),(b-.03,d-.03,z+h)),((b,c,z),(a,c,z),(a+.03,c+.03,z+h),(b-.03,c+.03,z+h)),((a,d,z),(b,d,z),(b-.03,d-.03,z+h),(a+.03,d-.03,z+h))): poly(P,'plain',WHITE,.35)
    a+=.03;b-=.03;c+=.03;d-=.03; poly([(a,d,z+h),(b,d,z+h),(b,c,z+h),(a,c,z+h)],m,(dim,dim,dim),.3,uv=[(0,1),(1,1),(1,0),(0,0)])
[troffer(0,y) for y,_ in LAMPS]
def sprinkler(x,y,z=HZ): 
    with at((x,y,z)): lathe([(.0,-.045),(.016,-.045),(.016,-.041),(.005,-.038),(.005,-.012),(.030,-.008),(.034,0)][::1],'metal',CHR,.2,16)
sprinkler(.6,.1); sprinkler(-.6,4.3)
with at((-.6,-1.1,HZ)): lathe([(0,-.045),(.042,-.045),(.060,-.030),(.064,0)],'plain',WHITE,.45,24); lathe([(0,-.0465),(.006,-.0465),(.006,-.044)],'plain',lin((220,20,14)),.3,8)
with at((.6,3.9,HZ)): # the grille of the air
    box(-.29,-.29,-.012,.29,.29,0,'plain',c=WHITE,r=.4,skip='u'); [box(-.25,-.25+i*.05,-.028,.25,-.225+i*.05,-.010,'plain',c=lin((200,200,196)),r=.4,skip='u') for i in range(10)]
# the back: a double door with wired glass and daylight behind it, EXIT over it
def frame(w,h,d,c=FRAME,t=.055,out=.018): # a steel frame in a wall: opening from -w/2 to w/2, the wall from y=0 to y=d
    for s in (-1,1): box(min(s*w/2,s*(w/2+t)),-out,0,max(s*w/2,s*(w/2+t)),d+out,h+t,'plain',c=c,r=.38,skip='d',bev=.004)
    box(-w/2,-out,h,w/2,d+out,h+t,'plain',c=c,r=.38,bev=.004)
wall((HX,Y0),(-HX,Y0),2.2,HZ,'paint',CREAM); [wall(a,b,.10,2.2,'paint',CREAM) for a,b in (((HX,Y0),(.92,Y0)),((-.92,Y0),(-HX,Y0)))]
with at((0,Y0,0),(0,0,180)):
    frame(1.72,2.1,.14)
    for s in (-1,1):
        x0,x1=(0.004,.855) if s>0 else (-.855,-.004); z0,z1=.95,1.95; a,b=x0+.12,x1-.12
        for q in ((x0,0,x1,z0),(x0,z1,x1,2.09),(x0,z0,a,z1),(b,z0,x1,z1)): box(q[0],.045,q[1],q[2],.09,q[3],'oak',skip='b',swap=0)
        poly([(a,.07,z0),(b,.07,z0),(b,.07,z1),(a,.07,z1)],'glass',(1.,.94,.82),.1,uv=[(0,0),(1,0),(1,1),(0,1)]); [box(a+(b-a)*i/14-.0008,.064,z0,a+(b-a)*i/14+.0008,.066,z1,'plain',c=GREY,skip='bud') for i in range(1,14)]; [box(a,.064,z0+(z1-z0)*i/22-.0008,b,.066,z0+(z1-z0)*i/22+.0008,'plain',c=GREY,skip='blr') for i in range(1,22)]
        tube([(x0+.06,.0,.98),(x1-.06,.0,.98)],.014,'metal',CHR,.25); [box(v-.012,0,.968,v+.012,.045,.992,'metal',c=CHR,r=.25) for v in (x0+.1,x1-.1)]
with at((0,Y0+.10,2.36),(0,0,180)): box(-.19,-.018,-.085,.19,.018,.085,'plain',c=WHITE,r=.4,bev=.006); label('exit',(-.18,-.0185,-.075),(.18,-.0185,-.075),(.18,-.0185,.075),(-.18,-.0185,.075),r=.3); tube([(-.1,0,.085),(-.1,0,.24)],.005,'plain',WHITE,.4,6,0); tube([(.1,0,.085),(.1,0,.24)],.005,'plain',WHITE,.4,6,0)
# left: the door to 114, shut; a board with papers; the extinguisher in its box
with at((-HX,3.78,0),(0,0,90)): # faces +x: local x along +y, local y into the wall
    frame(.96,2.10,.12); box(-.475,.05,0,-.22+.04,.09,2.09,'oak',skip='bd',swap=0); box(-.06,.05,0,.475,.09,2.09,'oak',skip='bd',swap=0); box(-.18,.05,0,-.06,.09,1.0,'oak',skip='bd',swap=0); box(-.18,.05,1.85,-.06,.09,2.09,'oak',skip='bd',swap=0); box(-.19,.046,.99,-.05,.05,1.86,'plain',c=FRAME,r=.4,skip='b'); poly([(-.18,.0455,1.0),(-.06,.0455,1.0),(-.06,.0455,1.85),(-.18,.0455,1.85)],'glass',(.10,.10,.095),.08,uv=[(0,0),(1,0),(1,1),(0,1)])
    with at((.395,.05,1.02)): lathe([(0,0)],'metal') if 0 else None; box(-.022,-.006,-.09,.022,0,.09,'metal',c=CHR,r=.25,bev=.003); tube([(0,-.006,0),(0,-.055,0)],.010,'metal',CHR,.2); tube([(0,-.050,0),(-.03,-.056,0),(-.115,-.056,0)],.0095,'metal',CHR,.2)
    label('p114',(.60,-.004,1.50),(.82,-.004,1.50),(.82,-.004,1.596),(.60,-.004,1.596),r=.3); box(.60,-.003,1.50,.82,0,1.596,'plain',c=DARK,skip='bf')
with at((-HX,.55,1.55),(0,0,90)): # the board
    box(-.62,-.022,-.42,.62,0,.42,'oak',skip='b',bev=.006,swap=1); poly([(-.585,-.0225,-.385),(.585,-.0225,-.385),(.585,-.0225,.385),(-.585,-.0225,.385)],'plain',lin((172,124,78)),.95)
    for k,x,z,w,a in (('n1',-.40,.10,.24,-2),('n2',.02,.06,.25,3),('cal',-.13,-.22,.20,0),('n4',.36,.20,.18,4),('n5',.42,-.14,.16,-7),('n3',-.42,-.25,.19,5)):
        h=w*LAB[k][3]/LAB[k][2]
        with at((x,-.0245-rnd.random()*.002,z),(0,a,0)):
            n=6; x_,y_,w_,h_=LAB[k]; cv=rnd.uniform(.004,.012)
            for i in range(n):
                u0,u1=i/n,(i+1)/n; d0,d1=cv*(u0*2-1)**2,cv*(u1*2-1)**2; P=[(-w/2+w*u0,-d0,-h/2),(-w/2+w*u1,-d1,-h/2),(-w/2+w*u1,-d1*.3,h/2),(-w/2+w*u0,-d0*.3,h/2)]; poly(P,'lab',r=.8,uv=[((x_+1+(w_-2)*u)/2048,1-(y_+1+(h_-2)*(1-v))/2048) for u,v in ((u0,0),(u1,0),(u1,1),(u0,1))],smooth=1)
            with at((0,-.004,h/2-.018),(90,0,0)): lathe([(0,.012),(.0045,.011),(.0055,.006),(.003,.004),(.0062,.001),(.0062,0)][::-1],'plain',(RED,BLUE,lin((228,180,40)))[rnd.randrange(3)],.3,10)
with at((-HX,5.55,0),(0,0,90)):
    box(-.17,-.10,.55,.17,0,1.28,'plain',c=RED,r=.35,skip='b',bev=.012); poly([(-.13,-.1005,.62),(.13,-.1005,.62),(.13,-.1005,1.14),(-.13,-.1005,1.14)],'plain',lin((60,18,16)),.12); label('ext',(-.12,-.101,1.15),(.12,-.101,1.15),(.12,-.101,1.25),(-.12,-.101,1.25)) if 0 else None
    with at((0,-.045,.60)): lathe([(.055,0),(.058,.02),(.058,.36),(.045,.41),(.018,.43),(.018,.47)],'plain',RED,.22,20)
    label('ext',(-.10,-.002,1.42),(.10,-.002,1.42),(.10,-.002,1.67),(-.10,-.002,1.67),r=.5)
with at((-HX,2.98,1.15),(0,0,90)): box(-.036,-.006,-.058,.036,0,.058,'plain',c=WHITE,r=.3,bev=.003); box(-.008,-.014,-.014,.008,-.005,.014,'plain',c=WHITE,r=.3)
# right: the water, two pictures
with at((HX,4.72,0),(0,0,-90)): # faces -x
    box(-.23,-.30,.62,.23,0,.90,'steel',r=.25,skip='b',bev=.018); box(-.16,-.20,.10,.16,0,.62,'steel',r=.3,skip='b',bev=.01)
    with at((0,-.16,.9005)): lathe([(.0,-.055),(.06,-.050),(.105,-.030),(.125,-.004),(.138,.004),(.150,0)][::-1],'metal',CHR,.14,28)
    tube([(.10,-.06,.90),(.10,-.06,.945),(.095,-.085,.965),(.085,-.11,.960)],.009,'metal',CHR,.12); box(-.05,-.307,.72,.05,-.298,.76,'metal',c=CHR,r=.2,bev=.004); box(-.23,-.012,.93,.23,0,1.25,'steel',skip='b',r=.3)
def picture(k,y,s,z=1.62,w=.56):
    h=w*LAB[k][3]/LAB[k][2]
    with at((s*HX,y,z),(0,0,-90*s)): t=.022; [box(*q,'plain',c=DARK,r=.3,skip='b') for q in ((-w/2-t,-.024,-h/2-t,w/2+t,0,-h/2),(-w/2-t,-.024,h/2,w/2+t,0,h/2+t),(-w/2-t,-.024,-h/2,-w/2,0,h/2),(w/2,-.024,-h/2,w/2+t,0,h/2))]; label(k,(-w/2,-.008,-h/2),(w/2,-.008,-h/2),(w/2,-.008,h/2),(-w/2,-.008,h/2),r=.12)
picture('art1',6.25,1); picture('art2',-1.2,-1); picture('art2',3.45,1) if 0 else None; picture('art1',-2.3,1)
with at((HX,.72,1.50),(0,0,-90)): label('p112',(-.11,-.004,0),(.11,-.004,0),(.11,-.004,.096),(-.11,-.004,.096),r=.3)
# a plant beside the water
def plant(x,y,h=1.15,n=17):
    with at((x,y,0)):
        lathe([(.11,0),(.125,.02),(.155,.28),(.165,.285),(.165,.31),(.150,.31),(.145,.27),(0,.265)],'plain',lin((196,190,178)),.55,24); 
        for i in range(n):
            a=i*2.39996; l=h*(.55+.45*rnd.random()); lean=.12+.34*rnd.random(); w=.045+.02*rnd.random(); P=[]
            for k in range(7): t=k/6; P.append(Vector((math.cos(a)*(lean*t*t+.02),math.sin(a)*(lean*t*t+.02),.26+l*t-.25*lean*t**3)))
            s=Vector((-math.sin(a),math.cos(a),0)); nn=Vector((math.cos(a),math.sin(a),0)); W_=[.35,.8,1,.95,.75,.42,.02]; c=lin((52+rnd.randrange(22),92+rnd.randrange(26),44)) 
            for sd in (1,-1):
                for k in range(6): a0,a1=w*W_[k],w*W_[k+1]; q=[P[k]-s*a0+nn*a0*.5,P[k]-nn*a0*.1,P[k+1]-nn*a1*.1,P[k+1]-s*a1+nn*a1*.5]; q2=[P[k]-nn*a0*.1,P[k]+s*a0+nn*a0*.5,P[k+1]+s*a1+nn*a1*.5,P[k+1]-nn*a1*.1]; [poly(z if sd>0 else z[::-1],'plain',c,.38,smooth=1) for z in (q,q2)]
plant(HX-.24,5.42); 
# ================================================================ the office at the side: sun through blinds
OX0,OX1,OY0,OY1=HX+.14,4.7,-.2,4.4
with at((HX,1.925,0),(0,0,-90)): frame(1.25,2.10,.14)
slab(OX0,OY0,OX1,OY1,0,'rug',r=.97); slab(HX,1.30,OX0,2.55,.001,'steel',r=.3); slab(OX0,OY0,OX1,OY1,HZ,'ctile',up=0,r=.93)
def rwall(a,b,z0,z1,c=CREAM): wall(a,b,z0,z1,'paint',c)
rwall((OX0,OY0),(OX0,1.30),0,HZ); rwall((OX0,2.55),(OX0,OY1),0,HZ); rwall((OX0,1.30),(OX0,2.55),2.1,HZ); rwall((OX0,OY1),(OX1,OY1),0,HZ,lin((176,150,110))); rwall((OX1,OY0),(OX0,OY0),0,HZ)
WY0,WY1,WZ0,WZ1=.3,3.9,.85,2.25; rwall((OX1,WY0),(OX1,OY0),0,HZ); rwall((OX1,OY1),(OX1,WY1),0,HZ); rwall((OX1,WY1),(OX1,WY0),0,WZ0); rwall((OX1,WY1),(OX1,WY0),WZ1,HZ)
with at((OX1,(WY0+WY1)/2,0),(0,0,-90)): 
    L=(WY1-WY0)/2; [box(-L+i*2*L/3-.03,-.01,WZ0,-L+i*2*L/3+.03,.07,WZ1,'plain',c=WHITE,r=.4,skip='b') for i in range(4)]; box(-L,-.06,WZ0-.03,L,.07,WZ0,'plain',c=WHITE,r=.35); box(-L,-.01,WZ1-.05,L,.07,WZ1,'plain',c=WHITE,r=.4)
    for i in range(3): # blinds, half shut
        a=-L+i*2*L/3+.04; b=a+2*L/3-.08; z=WZ1-.06; box(a,-.05,z,b,-.015,z+.045,'plain',c=WHITE,r=.4)
        for k in range(20 if i<2 else 11):
            zz=z-.05*(k+1); 
            for sd in (0,1): P=[(a,-.052,zz+.004),(b,-.052,zz+.004),(b,-.016,zz-.002),(a,-.016,zz-.002)]; poly(P if sd else P[::-1],'plain',lin((226,222,210)),.45)
poly([(OX1+.5,WY1+2.2,-.6),(OX1+.5,WY0-2.2,-.6),(OX1+.5,WY0-2.2,3.2),(OX1+.5,WY1+2.2,3.2)][::1],'out',uv=[((LAB['outside'][0]+4+(LAB['outside'][2]-8)*u)/2048,1-(LAB['outside'][1]+4+(LAB['outside'][3]-8)*(1-v))/2048) for u,v in ((0,0),(1,0),(1,1),(0,1))])
with at((3.35,3.30,0)): # a desk, a screen with numbers, a chair pushed back
    box(-.8,-.38,.70,.8,.38,.735,'oak',bev=.005,swap=1); [box(x,-.34,0,x+.04,.34,.70,'plain',c=GREY,r=.4,skip='d') for x in (-.76,.72)]; box(.30,-.30,.12,.70,.30,.70,'plain',c=lin((150,150,146)),r=.45)
    with at((-.12,.16,.735)): box(-.12,-.09,0,.12,.09,.012,'plain',c=DARK,r=.35,bev=.004); box(-.02,.02,.01,.02,.05,.22,'plain',c=DARK,r=.35); box(-.29,-.005,.12,.29,.03,.49,'plain',c=DARK,r=.3,bev=.006); label('screen',(-.275,-.0055,.135),(.275,-.0055,.135),(.275,-.0055,.475),(-.275,-.0055,.475),r=.1)
    box(-.36,-.26,.735,.10,-.12,.752,'plain',c=lin((52,52,54)),r=.5,bev=.004); box(.18,-.24,.735,.24,-.14,.765,'plain',c=lin((40,40,42)),r=.3,bev=.01)
    with at((.45,-.05,.735)): lathe([(0,.006),(.034,.006),(.037,0),(.040,.09),(.036,.09),(.033,.012),(0,.012)][1:],'plain',lin((214,92,40)),.2,20)
    with at((-.55,.0,.735),(0,0,12)): [box(-.11,-.15,.006*i,.11,.15,.006*i+.005,'plain',c=lin((236-6*i%18,234-6*i%18,226)),r=.8,skip='d') for i in range(7)]
    with at((-.25,-.80,0),(0,0,200)):
        box(-.24,-.24,.44,.24,.24,.51,'plain',c=lin((46,58,70)),r=.9,bev=.03); box(-.22,.20,.60,.22,.26,1.02,'plain',c=lin((46,58,70)),r=.9,bev=.03); tube([(0,0,.10),(0,0,.44)],.025,'metal',CHR,.25); box(-.03,.22,.45,.03,.245,.62,'plain',c=DARK)
        for i in range(5): a=i*1.2566; tube([(0,0,.11),(math.cos(a)*.28,math.sin(a)*.28,.065)],[.022,.014],'plain',DARK,.35,8); box(math.cos(a)*.28-.02,math.sin(a)*.28-.02,0,math.cos(a)*.28+.02,math.sin(a)*.28+.02,.055,'plain',c=DARK,bev=.01)
plant(OX1-.45,.35,1.35)
with at((OX0+.4,4.05,0)): box(-.35,-.28,0,.35,.3,1.32,'plain',c=lin((132,136,132)),r=.4,skip='d',bev=.006); [box(-.33,-.292,.04+.32*i,.33,-.28,.34+.32*i,'plain',c=lin((142,146,142)),r=.38,bev=.004) or box(-.06,-.31,.17+.32*i,.06,-.29,.20+.32*i,'metal',c=CHR,r=.25,bev=.003) for i in range(4)]
# ================================================================ the end: the way into the restroom
DW,DH=.94,2.08; YB=Y1+.16; [wall(a,b,z0,z1,m,c) for a,b,z0,z1,m,c in (((-HX,Y1),(-DW/2,Y1),.10,.92,'paint',SAGE),((-HX,Y1),(-DW/2,Y1),1.06,HZ,'paint',CREAM),((DW/2,Y1),(HX,Y1),.10,.92,'paint',SAGE),((DW/2,Y1),(HX,Y1),1.06,HZ,'paint',CREAM),((-HX,Y1),(-DW/2,Y1),.92,1.06,'paint',SAGE),((DW/2,Y1),(HX,Y1),.92,1.06,'paint',SAGE),((-DW/2,Y1),(DW/2,Y1),DH,HZ,'paint',CREAM))]
[box(a,Y1-.035,.925,b,Y1,1.055,'oak',bev=.012,swap=1) for a,b in ((-HX,-DW/2-.055),(DW/2+.055,HX))]; [box(a,Y1-.012,0,b,Y1,.10,'plain',c=lin((52,48,46)),r=.42,skip='bd') for a,b in ((-HX,-DW/2-.055),(DW/2+.055,HX))]
with at((0,Y1,0)): frame(DW,DH,.16,t=.06,out=.022); box(-DW/2,-.02,0,DW/2,.18,.016,'steel',r=.28,skip='d',bev=.006); [box(-DW/2+.02,-.005+.022*i,.016,DW/2-.02,.004+.022*i,.0185,'metal',c=(.40,.40,.40),r=.35,skip='d') for i in range(8)]      # the step of the frame: here it happens
with at((.80,Y1-.004,1.58)): box(-.115,-.004,-.153,.115,.004,.153,'plain',c=BLUE,r=.3,skip='b'); label('plaque',(-.11,-.0045,-.147),(.11,-.0045,-.147),(.11,-.0045,.147),(-.11,-.0045,.147),r=.28)
with at((0,Y1,2.37),(90,0,0)): lathe([(.118,0),(.128,.006),(.128,.030),(.116,.036),(.112,.030),(.112,.024)],'plain',DARK,.3,40); x,y,w,h=LAB['clock']; n=40; [poly([(0,0,.0245),(.112*math.cos(a),.112*math.sin(a),.0245),(.112*math.cos(b),.112*math.sin(b),.0245)],'lab',r=.3,uv=[((x+w*(.5+u*.5))/2048,1-(y+h*(.5-v*.5))/2048) for u,v in ((0,0),(math.cos(a),math.sin(a)),(math.cos(b),math.sin(b)))]) for a,b in [(6.28318*i/n,6.28318*(i+1)/n) for i in range(n)]]
# ================================================================ the restroom
BX0,BX1,BY1,BZ=-1.75,2.45,11.5,2.5; slab(BX0,YB,BX1,BY1,0,'mos',r=.25,cut=1.05)
def bw(a,b,z0=0,z1=BZ): wall(a,b,z0,1.60 if z1>1.6 else z1,'wtile',r=.1); z1>1.6 and (wall(a,b,1.60,1.70,'wtile',BLUE and (.20,.40,.52),.1),wall(a,b,1.70,z1,'paint',lin((222,226,220))))
bw((BX0,YB),(BX0,BY1)); bw((BX0,BY1),(BX1,BY1)); bw((BX1,BY1),(BX1,YB)); bw((BX1,YB),(DW/2,YB)); bw((-DW/2,YB),(BX0,YB)); wall((DW/2,YB),(-DW/2,YB),DH,BZ,'paint',lin((222,226,220)))
bg=[BX0+.0+.6*i for i in range(8)]; bh=[YB+.6*i for i in range(7)]; bg=[v for v in bg if v<BX1-.1]+[BX1]; bh=[v for v in bh if v<BY1-.1]+[BY1]; BL=[(1,1),(1,4),(4,1),(4,4)]
for i,(a,b) in enumerate(zip(bg,bg[1:])):
    for j,(p,q) in enumerate(zip(bh,bh[1:])):
        if (i,j) in BL: troffer((a+b)/2,(p+q)/2,.6,.6,BZ,dim=.55 if (i,j)==(4,4) else 1); continue
        quad((a,q,BZ),(b,q,BZ),(b,p,BZ),(a,p,BZ),'ctile',r=.93)
[box(x-.012,YB,BZ-.008,x+.012,BY1,BZ+.002,'plain',c=WHITE,r=.4,skip='ufb') for x in bg[1:-1]]; [box(BX0,y-.012,BZ-.007,BX1,y+.012,BZ+.002,'plain',c=WHITE,r=.4,skip='ulr') for y in bh[1:-1]]
# basins in a counter along the left wall, a long mirror over them
CY0,CY1=8.55,10.85; B_=[8.95,9.70,10.45]
ctr=lin((74,78,82)); CX=BX0+.56
def hole(cx,cy,rx,ry,x0,x1,y0,y1,z,n=28): # a plate with an oval hole
    A=[6.28318*i/n for i in range(n)]; 
    for a,b in zip(A,A[1:]+[6.28318]):
        def edge(t): c,s=math.cos(t),math.sin(t); k=min((x1-cx)/c if c>1e-6 else (x0-cx)/c if c<-1e-6 else 1e9,(y1-cy)/s if s>1e-6 else (y0-cy)/s if s<-1e-6 else 1e9); return (cx+c*k,cy+s*k,z)
        P=[(cx+rx*math.cos(a),cy+ry*math.sin(a),z),edge(a),edge(b),(cx+rx*math.cos(b),cy+ry*math.sin(b),z)]; poly(P,'plain',ctr,.18)
        for cn in ((x1,y1),(x0,y1),(x0,y0),(x1,y0)):
            t=math.atan2(cn[1]-cy,cn[0]-cx)%6.28318
            if a<t<b: poly([edge(a),(cn[0],cn[1],z),edge(b)],'plain',ctr,.18)
        for (r0,z0),(r1,z1) in zip([(1,0),(.98,-.03),(.88,-.09),(.60,-.13),(.12,-.142)],[(.98,-.03),(.88,-.09),(.60,-.13),(.12,-.142),(0,-.142)]):
            q=[(cx+rx*r0*math.cos(a),cy+ry*r0*math.sin(a),z+z0),(cx+rx*r0*math.cos(b),cy+ry*r0*math.sin(b),z+z0),(cx+rx*r1*math.cos(b),cy+ry*r1*math.sin(b),z+z1),(cx+rx*r1*math.cos(a),cy+ry*r1*math.sin(a),z+z1)]; poly(q if r1 else q[:3],'plain',POR,.08,smooth=1)
Z=.84; cuts=[CY0,9.325,10.075,CY1]
for y,a,b in zip(B_,cuts,cuts[1:]):
    hole(BX0+.29,y,.17,.22,BX0,CX,a,b,Z)
    with at((BX0+.07,y,Z)): lathe([(.026,0),(.026,.006),(.014,.010),(.013,.11),(.013,.14)],'metal',CHR,.1,16); tube([(0,0,.125),(.03,0,.150),(.08,0,.150),(.115,0,.125),(.118,0,.110)],.0105,'metal',CHR,.1,12); box(-.006,-.006,.14,.006,.05,.152,'metal',c=CHR,r=.1,bev=.002)
    with at((BX0+.10,y+.19,Z)): lathe([(.022,0),(.022,.10),(.016,.115),(.006,.118),(.006,.145)],'plain',lin((236,232,224)),.3,14); tube([(0,0,.145),(.0,0,.155),(.035,0,.150)],.004,'metal',CHR,.15,8)
quad((CX,CY0,Z-.11),(CX,CY1,Z-.11),(CX,CY1,Z),(CX,CY0,Z),'plain',c=ctr,r=.2); [box(BX0,y0,Z-.11,CX,y1,Z,'plain',c=ctr,r=.2,skip=s) for y0,y1,s in ((CY0,CY0+.001,'budlr'),(CY1-.001,CY1,'fudlr'))]; box(BX0,CY0,Z,BX0+.018,CY1,Z+.09,'plain',c=ctr,r=.2,skip='ld')
[tube([(BX0+.29,y,Z-.13),(BX0+.29,y,.50),(BX0+.26,y,.46),(BX0+.20,y,.47),(BX0+.18,y,.52),(BX0+.01,y,.53)],.019,'metal',CHR,.18,12) for y in B_]; [box(BX0,y-.02,.55,CX-.06,y+.02,Z-.11,'plain',c=WHITE,r=.4,skip='lu') for y in (CY0+.08,9.325,10.075,CY1-.08)]
quad((BX0+.012,CY0+.05,1.02),(BX0+.012,CY1-.05,1.02),(BX0+.012,CY1-.05,1.94),(BX0+.012,CY0+.05,1.94),'mirror',r=.02); [box(BX0,a,b,BX0+.018,c,d,'metal',c=CHR,r=.2,skip='l') for a,b,c,d in ((CY0+.03,1.0,CY1-.03,1.02),(CY0+.03,1.94,CY1-.03,1.96),(CY0+.03,1.0,CY0+.05,1.96),(CY1-.05,1.0,CY1-.03,1.96))]
# stalls on the right
SX=1.02; SY=[8.92,9.78,10.64,BY1]; pc=GREEN; 
[box(SX+.02,y-.013,.20,BX1,y+.013,1.98,'plain',c=pc,r=.35,skip='r') for y in SY[:-1]]
for i,(a,b) in enumerate(zip(SY,SY[1:])):
    for y0,y1 in ((a-.013,a+.12),(b-.12,b+(.013 if i==2 else -.013+.013))): box(SX,y0,0.16,SX+.03,min(y1,BY1),2.02,'plain',c=pc,r=.35,bev=.002)
    for y in (a+.05,b-.06): box(SX+.008,y-.016,0,SX+.022,y+.016,.16,'metal',c=CHR,r=.25,skip='du')
    op=(.12,0.,.95)[i]; hy=a+.125; w=(b-.125)-hy
    with at((SX+.015,hy,0),(0,0,-math.degrees(op)*1.)): box(-.013,0,.20,.013,w,1.93,'plain',c=pc,r=.35,bev=.002); tube([(-.03,w-.06,1.05),(-.03,w-.06,1.15)],.007,'metal',CHR,.2,8); box(-.016,w-.10,1.00,-.012,w-.03,1.20,'metal',c=CHR,r=.25)
    with at((BX1-.38,(a+b)/2,0)): lathe([(.10,0),(.095,.02),(.085,.12),(.13,.30),(.185,.385),(.190,.40),(.13,.40),(.10,.34),(.04,.22),(0,.20)],'plain',POR,.08,28); lathe([(.125,.402),(.19,.402),(.192,.418),(.125,.418)],'plain',lin((232,232,228)),.15,28); tube([(.30,0,.62),(.30,0,.95)],.019,'metal',CHR,.12,12); tube([(.30,0,.75),(.22,0,.75)],.012,'metal',CHR,.12,8); tube([(.30,0,.62),(.30,0,.52),(.12,0,.38)],.022,'metal',CHR,.12,12)
    with at((BX1-.75,b-.03,.72),(0,0,0)): tube([(0,-.11,0),(0,0,0)],.006,'metal',CHR,.2,8); 
box(SX,SY[0]-.013,2.0,SX+.03,BY1,2.04,'metal',c=CHR,r=.25)
# the far wall: high window of frosted glass, a dryer, a bin, a poster; and the sign that the floor is wet
with at((-.35,BY1,0)): 
    box(-.52,-.02,1.78,.52,0,2.32,'plain',c=WHITE,r=.4,skip='b'); [poly([(a,-.0205,1.82),(b,-.0205,1.82),(b,-.0205,2.28),(a,-.0205,2.28)],'glass',(.82,.95,1.),.2,uv=[(0,0),(1,0),(1,1),(0,1)]) for a,b in ((-.48,-.02),(.02,.48))]
with at((-1.15,BY1,0)): box(-.13,-.14,1.02,.13,0,1.30,'plain',c=WHITE,r=.25,skip='b',bev=.03); tube([(0,-.10,1.03),(0,-.13,.985)],.028,'metal',CHR,.15,16); box(-.015,-.147,1.19,.015,-.139,1.22,'metal',c=CHR,r=.2)
with at((.42,BY1,1.36)): label('wash',(-.20,-.003,-.15),(.20,-.003,-.15),(.20,-.003,.15),(-.20,-.003,.15),r=.3)
with at((.62,BY1-.22,0)): lathe([(.13,0),(.15,.01),(.165,.55),(.172,.56),(.172,.58),(.155,.58),(.145,.52),(0,.50)],'steel',(1,1,1),.25,28)
with at((-1.15,YB,0),(0,0,180)): box(-.14,-.11,1.05,.14,0,1.45,'plain',c=lin((222,222,218)),r=.25,skip='b',bev=.012); label('towel',(-.10,-.1115,1.07),(.10,-.1115,1.07),(.10,-.1115,1.13),(-.10,-.1115,1.13)); box(-.08,-.10,1.0,.08,-.085,1.05,'plain',c=(.9,.9,.88),r=.9)
with at((.56,9.55,0),(0,0,24)):
    for s in (-1,1):
        with at((0,0,0),(13*s,0,0)):
            f=1 if s<0 else -1; P=[(-.155,0,0),(.155,0,0),(.12,0,.60),(-.12,0,.60)]; k=LAB['caution']; uv=[((k[0]+2+(k[2]-4)*u)/2048,1-(k[1]+2+(k[3]-4)*(1-v))/2048) for u,v in ((0,0),(1,0),(.89,1),(.11,1))]
            o=(0,-.125*1,0) if 0 else (0,0,0)
    a=.15; 
    for s in (-1,1): y=lambda z:s*(a*(1-z/.60)+.012); P=[(-.155,y(0),0),(.155,y(0),0),(.12,y(.6),.60),(-.12,y(.6),.60)]; Q=[(p[0]*-s,p[1],p[2]) for p in P] if s>0 else P; poly(Q,'lab',r=.4,uv=uv); poly([(q[0],q[1]-s*.006,q[2]) for q in Q][::-1],'plain',lin((230,186,24)),.45)
with at((.0,9.9,.001)): lathe([(.0,.002),(.055,.002),(.06,0)][::-1],'metal',(.35,.35,.35),.3,24); [box(-.045+.0,-.042+.014*i,.0021,.045,-.037+.014*i,.0026,'plain',c=(.01,.01,.01),skip='d') for i in range(7)]
# ================================================================ what moves. The door: its hinge at 0, it goes to -x, 91 cm
cur='door'
with at(): w=.925; box(-w,-.022,.012,0,.022,DH-.006,'oak',bev=.003,swap=0); [box(-w+.02,s*.0225-.0008,.03,-.02,s*.0225+.0008,.24,'steel',r=.3) for s in (-1,1)]; box(-w+.045,-.0245,.96,-w+.145,-.022,1.34,'steel',r=.25,bev=.001); label('door',(-w/2-.13,-.0228,1.50),(-w/2+.13,-.0228,1.50),(-w/2+.13,-.0228,1.695),(-w/2-.13,-.0228,1.695),r=.35); tube([(-w+.09,.022,1.0),(-w+.09,.07,1.02),(-w+.09,.07,1.26),(-w+.09,.022,1.28)],.010,'metal',CHR,.2,10); box(-.30,.024,DH-.11,-.06,.075,DH-.05,'plain',c=GREY,r=.35,bev=.005); [box(-.006,-.012,z-.05,.008,.030,z+.05,'metal',c=CHR,r=.25) for z in (.25,1.04,1.82)]
cur='phone' # lies flat: screen up, its top ahead
box(-.0355,-.0745,0,.0355,.0745,.0078,'plain',c=(.012,.013,.016),r=.22,bev=.0034); label('phone',(-.0335,-.0725,.0080),(.0335,-.0725,.0080),(.0335,.0725,.0080),(-.0335,.0725,.0080),r=.05); box(-.030,.040,-.0012,-.006,.066,.0005,'plain',c=(.02,.02,.022),r=.3,bev=.002)
[lathe([(0,-.0016),(.0042,-.0016),(.0046,-.0010)],'plain',(.01,.01,.02),.05,12) or None for _ in (0,)]
JEAN=(1,1,1); MAT['denim']=(.34,(.02,.03,.06)); MAT['cloth']=(.34,(.2,.03,.03))
def limb(P,R,m,n=16,fold=.006,seed=0): # cloth over a leg: P centre line, R radii (across, along y)
    Q=[]; r=random.Random(seed)
    for i,(p,(a,b)) in enumerate(zip(P,R)): Q.append([Vector((p[0]+a*math.cos(t)*(1+min(fold/a,.2)*math.sin(i*2.1+2*t+seed)),p[1]+b*math.sin(t)*(1+min(fold/b,.2)*math.sin(i*1.7+3*t+seed)),p[2])) for t in [6.28318*k/n for k in range(n)]])
    for j,(a,b) in enumerate(zip(Q,Q[1:])):
        for k in range(n): poly([a[k],a[(k+1)%n],b[(k+1)%n],b[k]][::-1] if P[j+1][2]<P[j][2] else [a[k],a[(k+1)%n],b[(k+1)%n],b[k]],m,JEAN,.9,uv=[((k+u)/n*1.6,(j+v)*.22) for u,v in ((0,0),(1,0),(1,1),(0,1))][::1],smooth=1)
# joints: hip 0, knee -.43; knee 0, ankle -.43
cur='thigh'; limb([(0,0,.10-.06*i) for i in range(10)],[(.098-.0036*i,.104-.0036*i) for i in range(10)],'denim',seed=1)
cur='shin'; limb([(0,-.004*math.sin(i*.5),.045-.052*i) for i in range(10)],[(.064,.066),(.063,.065),(.061,.067),(.060,.068),(.058,.065),(.057,.062),(.057,.061),(.058,.062),(.060,.064),(.063,.068)],'denim',fold=.007,seed=3); [tube([(.063*math.cos(a),.068*math.sin(a),-.425) for a in np.linspace(0,6.283,17)],.004,'denim',JEAN,.9,6,0)]
cur='shoe' # the ankle is at 0, the sole at -.085; the toe ahead
def loft(S,m,c,r,n=20,cap=1): # S: (y, half width, z low, z high, squareness)
    Q=[]
    for y,w,a,b,e in S: Q.append([Vector((w*math.copysign(abs(math.cos(t))**e,math.cos(t)),y,(a+b)/2+(b-a)/2*math.copysign(abs(math.sin(t))**e,math.sin(t)))) for t in [6.28318*k/n for k in range(n)]])
    for a,b in zip(Q,Q[1:]): [poly([a[k],b[k],b[(k+1)%n],a[(k+1)%n]],m,c,r,smooth=1) for k in range(n)]
    if cap: poly(Q[0],m,c,r); poly(Q[-1][::-1],m,c,r)
sole=lin((226,222,210)); up=lin((44,48,54)); loft([(-.085,.020,-.085,-.050,.7),(-.078,.032,-.085,-.048,.6),(-.04,.037,-.085,-.050,.5),(.03,.036,-.085,-.054,.5),(.09,.044,-.085,-.056,.5),(.14,.046,-.083,-.056,.5),(.180,.038,-.079,-.054,.6),(.200,.022,-.074,-.055,.7)],'plain',sole,.6)
loft([(-.080,.020,-.055,-.005,.8),(-.070,.031,-.055,.022,.8),(-.035,.036,-.055,.030,.85),(.0,.037,-.056,.026,.9),(.035,.037,-.057,.004,.9),(.075,.041,-.058,-.016,.9),(.115,.044,-.058,-.026,.85),(.150,.042,-.058,-.032,.85),(.180,.034,-.057,-.038,.85),(.196,.018,-.057,-.046,.9)],'plain',up,.75); loft([(.150,.0435,-.060,-.030,.8),(.180,.036,-.060,-.036,.8),(.199,.021,-.060,-.045,.85)],'plain',sole,.55); [tube([(-.022+.001*i,.045+.019*i,.004-.0075*i),(0,.046+.019*i,.0105-.0078*i),(.022-.001*i,.045+.019*i,.004-.0075*i)],.0032,'plain',lin((234,232,226)),.7,6) for i in range(5)]; [tube([(0,.044,.011),(s*.018,.050,.022),(s*.030,.052,.012),(s*.010,.048,.011)],.0026,'plain',lin((234,232,226)),.7,6) for s in (-1,1)]
cur='torso' # from the belt (0) up: the lower part of a shirt, open jacket none
limb([(0,0,h) for h in (-.10,-.04,.02,.08,.14,.20,.26,.31,.345,.37,.385,.392)],[(.158,.108),(.156,.108),(.153,.109),(.152,.110),(.154,.112),(.157,.111),(.159,.107),(.155,.100),(.135,.088),(.095,.066),(.045,.035),(.0006,.0006)],'cloth',n=32,fold=.005,seed=5)
cur='sleeve' # from the elbow (0) to the shoulder (30 cm up)
limb([(0,0,h) for h in (-.034,-.018,.0,.03,.07,.11,.15,.19,.23,.265,.29,.302,.306)],[(.034,.044),(.0425,.054),(.0450,.0560),(.0465,.0565),(.0475,.0565),(.048,.056),(.049,.056),(.051,.057),(.052,.058),(.048,.053),(.036,.040),(.016,.018),(.0006,.0006)],'cloth',n=24,fold=.004,seed=7)
# ================================================================ into Blender
for k in MAT: m=bpy.data.materials.new(k); m.use_nodes=True; m.use_backface_culling=True
OB={}
for k,g in G.items():
    if not g['f']: continue
    me=bpy.data.meshes.new(k); me.from_pydata(g['v'],[],[f[0] for f in g['f']]); names=list(MAT); used=sorted({f[1] for f in g['f']},key=names.index); [me.materials.append(bpy.data.materials[n]) for n in used]; uv=me.uv_layers.new(name='T'); ca=me.color_attributes.new('Col','FLOAT_COLOR','CORNER'); li=0
    for p,f,t,c in zip(me.polygons,g['f'],g['t'],g['c']):
        p.material_index=used.index(f[1]); p.use_smooth=bool(f[2])
        for j in range(len(f[0])): uv.data[li].uv=t[j]; ca.data[li].color=c; li+=1
    o=bpy.data.objects.new(k,me); col.objects.link(o); OB[k]=o; b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=2e-5); b.to_mesh(me); b.free(); me.set_sharp_from_angle(angle=math.radians(38))
print({k:len(o.data.polygons) for k,o in OB.items()})
OB['door'].location=(DW/2-.006,Y1+.10,0)
exec(open(HERE+'/bake_opening.py').read())
