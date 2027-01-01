"""Second half of make_props.py: puts the baked pictures into two atlases and writes public/mod/props.glb.  python3 tools/pack_props.py"""
import bpy, numpy as np, os, sys; HOT=0; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from pack_food import FOODS # they have a pack of their own
from PIL import Image
W='/home/dev/work/bake'; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public'); bpy.ops.wm.open_mainfile(filepath=W+'/props.blend')
for more in ('/props2.blend','/props3.blend','/props4.blend','/props6.blend','/props5.blend'):
    if os.path.exists(W+more):
        with bpy.data.libraries.load(W+more) as (a,b): b.objects=[n for n in a.objects if n not in bpy.data.objects]
        for o in b.objects: bpy.context.scene.collection.objects.link(o)
for more in ('/items_a.blend','/items_c.blend','/items_d.blend','/items_e.blend','/items_h.blend','/items_i.blend','/items_b2.blend'):                                 # the better edition replaces what has the same name
    if os.path.exists(W+more):
        with bpy.data.libraries.load(W+more) as (a,b): names=[n for n in a.objects if not n.startswith('h_')]
        for n in names:
            if n in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[n])
        with bpy.data.libraries.load(W+more) as (a,b): b.objects=names
        for o in b.objects: bpy.context.scene.collection.objects.link(o)
obs=[o for o in bpy.data.objects if o.type=='MESH' and (HOT or not o.name.startswith('h_') and o.name not in FOODS) and os.path.exists(f'{W}/{o.name}.npz')]; D={o.name:np.load(f'{W}/{o.name}.npz' if HOT or not os.path.exists(f'{W}/{o.name}.props.npz') else f'{W}/{o.name}.props.npz') for o in obs}; size={n:d['c'].shape[0] for n,d in D.items()}; AW,AH=4096,4096
SM={'c_lode':512,'trunk':768,'open_choco':384,'mbox':384,'couch':512,'desk':384,'cabinet':384,'locker':384,'shelf':384,'mattress':512,'box_open':384,'chair':384,'cooler':384,'fountain':384,'door':512,'radio':512,'vending':768,'pack':768,'satchel':512,'c_tub':512,'c_tbench':512,'c_couch':384,'c_bed':384,'c_bed2':384,'c_armchair':384,'c_workbench':384,'open_peaches':384,'open_soup':384,'open_beans':384,'open_ration':384,'bar_o1':384,'bar_o2':256,'open_fruit':384,'open_crisps':384,'open_crackers':384,'open_aid':384,'ration':384,'cookies':384,'bar':384,'fruit':384,'crisps':384,'crowbar':384,'scrap':384,'wire':384,'insul':384,'fabricr':384,'concrete':384,'watch':256,'camera':384,'c_tiles':384,'c_tilew':384,'c_tlight':384,'c_door':256,'c_window':256,'c_stairs':256,'map':384,'compass':384,'torch':384}
for n in size: size[n]=min(size[n],SM.get(n,9999))
pos={}; sky=np.zeros(AW//64,int)                                                    # lowest place first, in steps of 64
for n in sorted(size,key=lambda n:-size[n]):
    w=size[n]//64; y,x=min((sky[i:i+w].max(),i) for i in range(len(sky)-w+1)); pos[n]=(x*64,int(y)); sky[x:x+w]=y+size[n]
print('atlas used to row',sky.max(),'of',AH)
if sky.max()>AH: raise SystemExit('atlas is full')
C=np.zeros((AH,AW,3)); N=np.zeros((AH,AW,3)); N[...,:2]=.5; N[...,2]=.7; C[:]=.4
enc=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.clip(x,1e-9,1)**(1/2.4)-.055)
def fitto(a,s):
    if a.shape[0]==s: return a
    return np.dstack([np.asarray(Image.fromarray(a[...,k].astype('f4')).resize((s,s),Image.LANCZOS)) for k in range(a.shape[2])])
for n,(x,y) in pos.items():
    d=D[n]; s=size[n]; c=d['c'].astype('f4'); ao=d['ao'].astype('f4'); c=c*(.34+.66*np.clip(ao,0,1)**.8); c=c*(.88 if n.startswith('c_') or n.startswith('stud') else 1); c=c*(np.array([.74,.56,.40]) if n in ('box','box_open') else (.55 if n[:5] in ('a_cab','a_cla','a_hoc') else 1)); r=d['r'].astype('f4'); nm=d['n'].astype('f4'); c,r,nm=fitto(c,s),fitto(r,s),fitto(nm,s); C[y:y+s,x:x+s]=c; N[y:y+s,x:x+s,:2]=nm[...,:2]; N[y:y+s,x:x+s,2]=r[...,0]   # rows from the bottom, as uv
Image.fromarray((np.clip(enc(np.clip(C[::-1],0,1)),0,1)*255+.5).astype('uint8')).save(OUT+'/tex/props_c.jpg',quality=90,subsampling=0); Image.fromarray((np.clip(N[::-1],0,1)*255+.5).astype('uint8')).resize((AW//2,AH//2),Image.LANCZOS).save(OUT+'/tex/props_n.jpg',quality=90,subsampling=0)
for o in obs:
    x,y=pos[o.name]; s=size[o.name]; uv=o.data.uv_layers['UV']; a=np.empty(len(uv.data)*2,'f4'); uv.data.foreach_get('uv',a); a=a.reshape(-1,2); a[:,0]=(x+a[:,0]*s)/AW; a[:,1]=(y+a[:,1]*s)/AH; uv.data.foreach_set('uv',a.ravel())
    for l in list(o.data.uv_layers):
        if l.name!='UV': o.data.uv_layers.remove(l)
    o.data.uv_layers.active=o.data.uv_layers['UV']; ca=o.data.color_attributes.get('Col'); o.data.color_attributes.active_color=ca; m=bpy.data.materials.get('one') or bpy.data.materials.new('one'); o.data.materials.clear(); o.data.materials.append(m); o.hide_render=False; [setattr(p,'material_index',0) for p in o.data.polygons]
for o in bpy.data.objects: o.select_set(o in obs)
bpy.ops.export_scene.gltf(filepath=OUT+'/mod/props.glb',use_selection=True,export_yup=True,export_apply=False,export_texcoords=True,export_normals=True,export_tangents=False,export_materials='NONE',export_vertex_color='ACTIVE',export_animations=False,export_all_vertex_colors=False)
print(len(obs),'models',{o.name:sum(len(p.vertices)-2 for p in o.data.polygons) for o in obs}); print(os.path.getsize(OUT+'/mod/props.glb')//1024,'KB')
