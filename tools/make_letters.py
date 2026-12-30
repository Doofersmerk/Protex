"""The white plastic letters of the board: real letters, 3 mm deep with a rounded edge and two pins behind.  python3 tools/make_letters.py"""
import bpy, os, json, math
F=os.environ.get('FONTS','/home/claude/work/f'); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','mod')
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; font=bpy.data.fonts.load(F+'/archivo-narrow-600.ttf'); adv={}; made=[]
def width(t):
    c=bpy.data.curves.new('w','FONT'); c.font=font; c.body=t; o=bpy.data.objects.new('w',c); S.collection.objects.link(o); bpy.context.view_layer.update(); w=o.dimensions.x; bpy.data.objects.remove(o); return w
base=width('HH')
for ch in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:-/\'&>+!?':
    c=bpy.data.curves.new('g','FONT'); c.font=font; c.body=ch; c.extrude=.030; c.bevel_depth=.012; c.bevel_resolution=1; c.resolution_u=3; c.offset=-.006; o=bpy.data.objects.new('L%d'%ord(ch),c); S.collection.objects.link(o); bpy.context.view_layer.update(); w=width('H'+ch+'H')-base+ (width('HH')-2*width('H')); adv[ch]=round(width('H'+ch+'H')-width('HH'),4)
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.convert(target='MESH'); o=bpy.context.view_layer.objects.active; me=o.data; 
    m=o.modifiers.new('d','DECIMATE'); m.decimate_type='DISSOLVE'; m.angle_limit=math.radians(3); bpy.ops.object.modifier_apply(modifier='d'); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40)); xs=[v.co.x for v in me.vertices]; x0=min(xs); adv[ch]=[adv[ch],round(x0,4),round(max(xs),4)]; made.append(o)
for o in S.objects: o.select_set(o in made); 
bpy.ops.export_scene.gltf(filepath=OUT+'/letters.glb',use_selection=True,export_yup=True,export_materials='NONE',export_texcoords=False,export_animations=False); json.dump(adv,open(OUT+'/letters.json','w')); print(len(made),os.path.getsize(OUT+'/letters.glb')//1024,'KB',sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in made)//len(made),'triangles each',adv['A'],adv['I'])
