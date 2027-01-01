# Does any hair come out through any hat? The same squeezing as in the game (src/net/people.js), measured with rays from the middle of the head.
import struct,json,numpy as np
import bpy; from mathutils import Vector; from mathutils.bvhtree import BVHTree
b=open('public/mod/person.bin','rb').read(); l=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+l]); N=h['n']; o=4+l
def take(t,k):
    global o
    s=np.dtype(t).itemsize; a=np.frombuffer(b,t,N*k,o).reshape(N,k); o+=(N*k*s+3)//4*4; return a
P=take('<f4',3).astype(float); take('i1',3); take('<u2',2); bi=take('u1',4); take('u1',4); part=take('u1',1)[:,0]; I=np.frombuffer(b,'<u2',h['i'],o).astype(int); ey=(np.array(h['ex']['eyeL'])+np.array(h['ex']['eyeR']))/2 if 'eyeL' in h['ex'] else (np.array(h['at']['eyeL'])+np.array(h['at']['eyeR']))/2
hc=ey+np.array((0,.030,.0765)); tri=lambda k:I[h['hair'][k][0]:sum(h['hair'][k][:2])].reshape(-1,3)
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
import re
RIM={k:(float(a),float(c)) for k,a,c in re.findall(r"(\w+): \[1, (-?[\d.]+), (-?[\d.]+)\]",open('src/net/people.js').read())}; bad=0
def press(hat): f,c=RIM[hat]; ln=ey[1]+f+(c-f)*np.clip((P[:,2]-ey[2])/.17,0,1); return hc+(P-hc)*(1+(bi[:,3:]/255.-1)*smooth(ln-.016,ln+.004,P[:,1])[:,None])
for hat in ('beanie','ball','bucket','cowboy','top'):
    Q=press(hat); H=tri(hat); T=BVHTree.FromPolygons([tuple(p) for p in P],[tuple(map(int,t)) for t in H]); r=[]
    for hair in ('short','swept','parted','bob','long','curls','tail'):
        t=tri(hair); q=Q[t]; S=np.vstack([q.reshape(-1,3),q.mean(1),(q[:,0]+q[:,1])/2,(q[:,1]+q[:,2])/2,(q[:,2]+q[:,0])/2]); n=0; w=0
        for p in S:
            d=Vector(p-hc); L=d.length; d.normalize(); x=T.ray_cast(Vector(hc)+d*.45,-d,.449); far=.45-x[3] if x[0] else None
            if far is not None and L>far+.0004: n+=1; w=max(w,L-far)
        r.append(f'{hair} {n} ({w*1000:.0f} mm)' if n else f'{hair} ok'); bad+=n
    print(f'{hat:8}',', '.join(r))
print('points outside a hat:',bad)
