# second half of make_opening.py: the light
import time
def em(name,strength,c=(1,1,1),vc=0): # a surface that shines
    m=bpy.data.materials[name]; n=m.node_tree; n.nodes.clear(); o=n.nodes.new('ShaderNodeOutputMaterial'); e=n.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*c,1); e.inputs[1].default_value=strength
    if vc: a=n.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'; x=n.nodes.new('ShaderNodeVectorMath'); x.operation='SCALE'; x.inputs[3].default_value=1; n.links.new(a.outputs[0],x.inputs[0]); n.links.new(x.outputs[0],e.inputs[0])
    n.links.new(e.outputs[0],o.inputs[0]); return m
TEX=OUT+'tex/'
def surf(name,look): 
    m=bpy.data.materials[name]; n=m.node_tree; n.nodes.clear(); o=n.nodes.new('ShaderNodeOutputMaterial'); b=n.nodes.new('ShaderNodeBsdfPrincipled'); n.links.new(b.outputs[0],o.inputs[0]); a=n.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'; mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; n.links.new(a.outputs[0],mx.inputs[6]); f=TEX+f'op_{name}_c.jpg'
    if os.path.exists(f): uv=n.nodes.new('ShaderNodeUVMap'); uv.uv_map='T'; i=n.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(f,check_existing=True); n.links.new(uv.outputs[0],i.inputs[0]); n.links.new(i.outputs[0],mx.inputs[7]); i.name='pic'
    else: mx.inputs[7].default_value=(*MAT[name][1],1) if name!='plain' and name!='metal' else (1,1,1,1)
    n.links.new(mx.outputs[2],b.inputs['Base Color']); n.links.new(a.outputs[1],b.inputs['Roughness']); b.inputs['Metallic'].default_value=1 if name in ('metal','mirror','steel') and look else 0
    if name=='mirror': mx.inputs[7].default_value=(.9,.9,.9,1)
    return m
LAMPC=(1,.955,.87)
def lights(look=1):
    [surf(k,look) for k in MAT if k not in('lamp','glass','out')]; em('lamp',11.5,LAMPC); em('glass',5.5,vc=1); m=surf('out',0); n=m.node_tree; e=n.nodes.new('ShaderNodeEmission'); i=n.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(TEX+'op_lab_c.jpg',check_existing=True); uv=n.nodes.new('ShaderNodeUVMap'); uv.uv_map='T'; n.links.new(uv.outputs[0],i.inputs[0]); n.links.new(i.outputs[0],e.inputs[0]); e.inputs[1].default_value=9; n.links.new(e.outputs[0],[q for q in n.nodes if q.type=='OUTPUT_MATERIAL'][0].inputs[0])
    for m in ('glass','out','lamp'): pass
    l=bpy.data.lights.new('sun','SUN'); l.energy=26; l.color=(1,.80,.52); l.angle=.012; s=bpy.data.objects.new('sun',l); col.objects.link(s); s.rotation_euler=Vector((-1,-.10,-.44)).to_track_quat('-Z','Y').to_euler()
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); md=bpy.data.meshes.new('lid'); bm.to_mesh(md); bm.free(); ld=bpy.data.objects.new('lid',md); col.objects.link(ld); ld.location=(1.4,3.6,2.9); ld.scale=(7.4,17,.3); ld.visible_camera=ld.visible_diffuse=ld.visible_glossy=False  # nothing of the sun comes in between the boards of the ceiling
    OB['set'].visible_shadow=True; wd=bpy.data.worlds.new('w'); SC.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[1].default_value=0
    # the picture of outside does not keep the sun out
    me=OB['set'].data; oi=[i for i,m in enumerate(me.materials) if m.name=='out'][0]; b=bmesh.new(); b.from_mesh(me); F=[f for f in b.faces if f.material_index==oi]; me2=bpy.data.meshes.new('outside'); b2=b.copy(); bmesh.ops.delete(b2,geom=[f for f in b2.faces if f.material_index!=oi],context='FACES'); b2.to_mesh(me2); [me2.materials.append(m) for m in me.materials]; o2=bpy.data.objects.new('outside',me2); col.objects.link(o2); o2.visible_shadow=False; OB['outside']=o2; bmesh.ops.delete(b,geom=F,context='FACES'); b.to_mesh(me); b.free()
SC.render.engine='CYCLES'; SC.cycles.device='CPU'; SC.cycles.use_denoising=True; SC.cycles.max_bounces=7; SC.cycles.diffuse_bounces=6; SC.view_settings.view_transform='AgX'; SC.view_settings.look='None'
[setattr(OB[k],'hide_render',True) for k in ('phone','thigh','shin','shoe','torso','sleeve')]
def cam(loc,at_,fov=90,res=(900,560),name='c'): c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); col.objects.link(c); c.location=loc; c.rotation_euler=(Vector(at_)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.data.angle=math.radians(fov); c.data.clip_start=.02; SC.camera=c; SC.render.resolution_x,SC.render.resolution_y=res; SC.render.filepath=f'/tmp/ad/op_{name}.png'; bpy.ops.render.render(write_still=True)
if mode=='look':
    lights(1); SC.cycles.samples=40; V=sys.argv[2] if len(sys.argv)>2 else 'ab'
    if 'a' in V: cam((0,0,1.6),(0,7,1.35),85,name='a')
    if 'b' in V: OB['door'].rotation_euler=(0,0,-1.5); SC.cycles.samples=24; cam((0,7.3,1.55),(.1,11,1.1),95,name='b')
    if 'c' in V: cam((0,3.5,1.6),(0,-4,1.3),85,name='c')
    if 'd' in V: SC.cycles.samples=24; cam((-.3,7.9,1.6),(-.1,11,.2),100,name='d')
    if 'e' in V: cam((-.3,6.2,1.5),(.1,7.7,1.1),80,name='e')
import struct
def unwrap(names):
    bpy.ops.object.select_all(action='DESELECT')
    for k in names: o=OB[k]; o.select_set(True); bpy.context.view_layer.objects.active=o; l=o.data.uv_layers.new(name='L'); o.data.uv_layers.active=l; l.active_render=False
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(50),island_margin=.0,area_weight=0,correct_aspect=False,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    me=OB['set'].data; uv=me.uv_layers['L'].data
    for p in me.polygons: # the side office is only seen from the door: a smaller share of the map
        c=p.center; k=.62 if c.x>HX+.13 and c.y<5 else .8 if c.y<-1.5 else 1.
        if k!=1:
            for i in p.loop_indices: uv[i].uv=uv[i].uv*k
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.0011,margin_method='FRACTION',rotate=True,scale=True); bpy.ops.object.mode_set(mode='OBJECT')
def target(img):
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        n=m.node_tree; i=n.nodes.get('goal') or n.nodes.new('ShaderNodeTexImage'); i.name='goal'; i.image=img; n.nodes.active=i; [setattr(q,'select',q==i) for q in n.nodes]
def bake(o,img,clear=True,margin=6):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; target(img); o.data.uv_layers.active=o.data.uv_layers['L']; bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=margin,margin_type='EXTEND',use_clear=clear,uv_layer='L')
def arr(img): a=np.empty(img.size[0]*img.size[1]*4,'f4'); img.pixels.foreach_get(a); return a.reshape(img.size[1],img.size[0],4)
if mode=='bake':
    SPP=int(sys.argv[2]); N=int(sys.argv[3]); t0=time.time(); unwrap(['set','door']); lights(0); [setattr(OB[k],'hide_render',True) for k in ('door',)]
    SC.cycles.samples=SPP; SC.cycles.use_denoising=False; SC.cycles.sample_clamp_indirect=6
    empty=lambda k:(lambda i:(i.pixels.foreach_set(np.zeros(N*N*4,'f4')),i)[1])(bpy.data.images.new(k,N,N,alpha=True,float_buffer=True)); im=empty('lm'); bake(OB['set'],im,False); print('set',time.time()-t0,flush=True); OB['door'].hide_render=False; im2=empty('lm2'); bake(OB['door'],im2,False); A=arr(im); B=arr(im2); w=(B[...,3:]>0)&~((A[...,3:]>0)&(B[...,:3].sum(-1,keepdims=True)<=0)); A=np.where(w,B,A); np.save(W+'lm.npy',A)
    # what falls on a hand at the height of a hand: 16 by 16 metres round 0,4
    OB['door'].hide_render=True; me=bpy.data.meshes.new('probe'); me.from_pydata([(-8,-4,1.15),(8,-4,1.15),(8,12,1.15),(-8,12,1.15)],[],[(0,1,2,3)]); u=me.uv_layers.new(name='L'); [setattr(u.data[i],'uv',q) for i,q in enumerate(((0,0),(1,0),(1,1),(0,1)))]; me.materials.append(bpy.data.materials['plain']); me.color_attributes.new('Col','FLOAT_COLOR','CORNER'); o=bpy.data.objects.new('probe',me); col.objects.link(o); [setattr(o,k,False) for k in ('visible_diffuse','visible_glossy','visible_shadow','visible_camera')]; im3=bpy.data.images.new('pr',128,128,float_buffer=True); bake(o,im3,margin=0); np.save(W+'probe.npy',arr(im3)); bpy.data.objects.remove(o)
    bpy.ops.wm.save_as_mainfile(filepath=W+'opening.blend'); print('baked',time.time()-t0,flush=True)
if mode=='pano':
    lights(1); SC.cycles.samples=int(sys.argv[2]); SC.view_settings.view_transform='Raw'; SC.render.image_settings.file_format='OPEN_EXR'; SC.render.image_settings.color_depth='16'
    for k,loc,res,hid in [q for q in (('hall',(0,2.6,1.35),(1024,512),0),('room',(-.1,9.6,1.35),(1536,768),1)) if len(sys.argv)<4 or q[0] in sys.argv[3]]:
        OB['door'].hide_render=bool(hid); c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); col.objects.link(c); c.location=loc; c.rotation_euler=(math.pi/2,0,0); c.data.type='PANO'; c.data.panorama_type='EQUIRECTANGULAR'; SC.camera=c; SC.render.resolution_x,SC.render.resolution_y=res; SC.render.filepath=W+f'pano_{k}.exr'; bpy.ops.render.render(write_still=True); print('pano',k,flush=True)
if mode=='parts': bpy.ops.wm.save_as_mainfile(filepath=W+'parts.blend') # what moves takes no part in the light: this is all it needs
