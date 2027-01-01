# What a piece of cloth looks like that was torn off something: a square of 24 cm is cut out of the picture of the couch, the mattress, the chair, the hotel's bed, sofa and wing chair.
#   python3 tools/make_cloth.py     -> public/tex/cloth_k.jpg, three by two squares
import json, struct, numpy as np; from PIL import Image
Z={5121:np.uint8,5123:np.uint16,5125:np.uint32,5126:np.float32}; N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def model(f,name):
    b=open('public/mod/%s.glb'%f,'rb').read(); l=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+l]); B=b[28+l:]
    def rd(i): a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); n=N[a['type']]; d=np.frombuffer(B,Z[a['componentType']],a['count']*n,o).reshape(-1,n).astype(float); return d/{5121:255,5123:65535}.get(a['componentType'],1) if a.get('normalized') else d
    q=next(n for n in j['nodes'] if n.get('name')==name); p=j['meshes'][q['mesh']]['primitives'][0]; return rd(p['attributes']['POSITION']),rd(p['attributes']['TEXCOORD_0']),rd(p['indices']).astype(int).reshape(-1,3)
S=256; W=.24
# model, file, atlas, the way one looks (axis, sign) and the middle of the square (the two other axes)
L=[('couch','props','props_c',1,1,(.42,.05)),('mattress','props','props_c',1,1,(.175,.20)),('chair','props','props_c',1,1,(.0,.02)),('h_bed','hotel','props_hotel_c',1,1,(.25,.35)),('h_sofa','hotel','props_hotel_c',1,1,(.45,.12)),('h_wing','hotel','props_hotel_c',2,-1,(.0,.68))]
out=Image.new('RGB',(S*3,S*2))
for n,(name,f,tex,ax,sg,mid) in enumerate(L):
    P,UV,I=model(f,name); T=np.asarray(Image.open('public/tex/%s.jpg'%tex).convert('RGB')).astype(float); H,Wd=T.shape[:2]; oa=[a for a in range(3) if a!=ax]; im=np.zeros((S,S,3)); dep=np.full((S,S),-1e9); A=np.stack([(P[:,oa[0]]-mid[0])/W+.5,(P[:,oa[1]]-mid[1])/W+.5],1)*S; D=P[:,ax]*sg
    for t in I:
        a,b,c=A[t]; lo=np.maximum(0,np.floor(np.min([a,b,c],0))).astype(int); hi=np.minimum(S-1,np.ceil(np.max([a,b,c],0))).astype(int)
        if (hi<lo).any(): continue
        e=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(e)<1e-9: continue
        X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1)+.5,np.arange(lo[1],hi[1]+1)+.5); u=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/e; v=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/e; k=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6); d=D[t[0]]+u*(D[t[1]]-D[t[0]])+v*(D[t[2]]-D[t[0]]); yi,xi=Y.astype(int),X.astype(int); k&=d>dep[yi,xi]
        if not k.any(): continue
        q=UV[t[0]]+u[...,None]*(UV[t[1]]-UV[t[0]])+v[...,None]*(UV[t[2]]-UV[t[0]]); px=np.clip(q[...,0]*Wd-.5,0,Wd-1.01); py=np.clip(q[...,1]*H-.5,0,H-1.01); x0,y0=px.astype(int),py.astype(int); fx,fy=(px-x0)[...,None],(py-y0)[...,None]
        col=(T[y0,x0]*(1-fx)+T[y0,x0+1]*fx)*(1-fy)+(T[y0+1,x0]*(1-fx)+T[y0+1,x0+1]*fx)*fy; im[yi[k],xi[k]]=col[k]; dep[yi[k],xi[k]]=d[k]
    print(name,'covered %.2f'%(dep>-1e8).mean(),'mean',im.reshape(-1,3).mean(0).round(),'depth',round(float(np.median(dep)),3)); out.paste(Image.fromarray(im.clip(0,255).astype(np.uint8)),(n%3*S,n//3*S))
out.save('public/tex/cloth_k.jpg',quality=92)
P,UV,I=model('props','fabricr'); T=np.asarray(Image.open('public/tex/props_c.jpg').convert('RGB')).astype(float)/255; T=np.where(T<=.04045,T/12.92,((T+.055)/1.055)**2.4); H,Wd=T.shape[:2]; c=T[np.clip(UV[:,1]*H,0,H-1).astype(int),np.clip(UV[:,0]*Wd,0,Wd-1).astype(int)]; print('fabricr mean light',c.mean(),'size',P.min(0).round(3),P.max(0).round(3))
