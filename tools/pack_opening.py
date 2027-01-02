"""Packs the place of the opening for the game: public/mod/open.bin (json, then corners and triangles of every part), its light op_light, the two reflections op_ref_hall / op_ref_room, and in the json what falls on a hand.  python3 tools/pack_opening.py [geo]"""
import bpy,sys,os,json,struct,ctypes,numpy as np
H=os.path.dirname(os.path.abspath(__file__)); OUT=H+'/../public/'; W='/home/dev/work/op/'; from PIL import Image
bpy.ops.wm.open_mainfile(filepath=W+'opening.blend'); D=bpy.data.objects; MV=('phone','thigh','shin','shoe','torso','sleeve'); [bpy.data.objects.remove(D[k]) for k in MV if k in D]
for m in bpy.data.meshes: m.name='old_'+m.name if m.name in MV else m.name
with bpy.data.libraries.load(W+'parts.blend') as (a,b): b.objects=list(MV)
K=float(os.environ.get('EXPO','1')); TOP=6.0
def clean(a): # the noise of the light taken out
    import oidn; a=np.ascontiguousarray(a[...,:3].astype('f4')); o=np.zeros_like(a); d=oidn.NewDevice(); oidn.CommitDevice(d); f=oidn.NewFilter(d,'RT'); h,w=a.shape[:2]; oidn.SetSharedFilterImage(f,'color',a,oidn.FORMAT_FLOAT3,w,h); oidn.SetSharedFilterImage(f,'output',o,oidn.FORMAT_FLOAT3,w,h); p=os.path.dirname(oidn.__file__)+'/lib.linux.x64/'; l=ctypes.CDLL(p+[q for q in os.listdir(p) if q.startswith('libOpenImage')][0]); l.oidnSetFilter1b.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_bool]; l.oidnSetFilter1b(f,b'hdr',True)
    oidn.CommitFilter(f); oidn.ExecuteFilter(f); print('denoise',oidn.GetDeviceError(d)); return o
enc=lambda a:(np.clip(np.sqrt(np.clip(a*K/TOP,0,1)),0,1)*255+.5).astype('u1')
if 'geo' not in sys.argv[1:]:
    a=np.load(W+'lm.npy'); m=a[...,3]>0; b=clean(a)
    # the cracks between the pieces take the colour of what is next to them
    c=b*m[...,None]; w=m.astype('f4'); import cv2
    for s in (3,7,17,41): cc=cv2.blur(c,(s,s)); ww=cv2.blur(w,(s,s)); q=(w<=0)&(ww>1e-4); c[q]=cc[q]/ww[q][...,None]; w[q]=1
    Image.fromarray(enc(c)[::-1]).save(OUT+'tex/op_light.jpg',quality=95,subsampling=0); print('light',[round(float(np.percentile(b[m].mean(1)*K,q)),3) for q in (5,25,50,75,95,99.5)])
    for k in ('hall','room'):
        f=W+f'pano_{k}.exr'
        if os.path.exists(f): i=bpy.data.images.load(f); p=np.empty(i.size[0]*i.size[1]*4,'f4'); i.pixels.foreach_get(p); p=p.reshape(i.size[1],i.size[0],4)[...,:3]; Image.fromarray(enc(p)[::-1]).save(OUT+f'tex/op_ref_{k}.jpg',quality=93,subsampling=0); print(k,p.shape)
pr=np.load(W+'probe.npy')[...,:3]; pr=np.clip(pr,0,np.percentile(pr,99.9)); q=np.zeros((64,64,3)); [q.__setitem__((slice(None),slice(None),i),pr[...,i].reshape(64,2,64,2).mean((1,3))) for i in range(3)]
js={'parts':{},'top':TOP,'probe':[int(v) for v in np.clip(np.sqrt(q.mean(2)[::-1]*K/2),0,1).ravel()*255]}; V=[];I=[];nv=ni=0
for k in ('set','outside','door','phone','thigh','shin','shoe','torso','sleeve'):
    o=D[k]; me=o.data; me.calc_loop_triangles(); t=np.empty(len(me.loop_triangles)*3,'i4'); me.loop_triangles.foreach_get('loops',t); mi=np.empty(len(me.loop_triangles),'i4'); me.loop_triangles.foreach_get('material_index',mi); n=len(me.loops); vi=np.empty(n,'i4'); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[vi]; nn=np.empty(n*3,'f4'); me.corner_normals.foreach_get('vector',nn); nn=nn.reshape(-1,3)
    uv=np.empty(n*2,'f4'); me.uv_layers['T'].data.foreach_get('uv',uv); uv=uv.reshape(-1,2); ul=np.zeros(n*2,'f4'); 'L' in me.uv_layers and k!='outside' and me.uv_layers['L'].data.foreach_get('uv',ul); ul=ul.reshape(-1,2); ca=np.empty(n*4,'f4'); me.color_attributes['Col'].data.foreach_get('color',ca); ca=ca.reshape(-1,4)
    P=co[:,[0,2,1]]*[1,1,-1]; NN=nn[:,[0,2,1]]*[1,1,-1]; rec=np.zeros(n,dtype=[('p','<f4',3),('t','<f4',2),('n','i1',4),('l','<u2',2),('c','u1',4)]); rec['p']=P; rec['t']=uv; rec['n'][:,:3]=np.round(NN*127); rec['l']=np.round(np.clip(ul,0,1)*65535); rec['c'][:,:3]=np.round(np.sqrt(np.clip(ca[:,:3],0,1))*255); rec['c'][:,3]=np.round(np.clip(ca[:,3],0,1)*255)
    u,inv=np.unique(rec.view('V'+str(rec.itemsize)),return_inverse=True); u=u.view(rec.dtype); t=inv[t].reshape(-1,3); G=[]; idx=[]; at=0
    for j,m in enumerate(me.materials):
        s=t[mi==j]
        if len(s): G.append([m.name.split('.')[0],at,len(s)*3]); idx.append(s.ravel()); at+=len(s)*3
    idx=np.concatenate(idx); js['parts'][k]={'v':nv,'n':len(u),'i':ni,'m':len(idx),'g':G}; V.append(u.tobytes()); I.append(idx.astype('<u4' if 0 else '<u2' if len(u)<65536 else '<u4').tobytes()); assert len(u)<65536,(k,len(u)); nv+=len(u); ni+=len(idx); print(k,len(u),len(idx)//3,G)
a=json.dumps(js,separators=(',',':')).encode(); a+=b' '*(-len(a)%4); v=b''.join(V); i=b''.join(I); open(OUT+'mod/open.bin','wb').write(struct.pack('<4I',len(a),nv,ni,rec.itemsize)+a+v+i); print(os.path.getsize(OUT+'mod/open.bin')>>10,'KB')
