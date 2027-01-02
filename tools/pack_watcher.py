"""The Watcher into its own atlas: public/mod/watcher.glb, public/tex/props_watcher_c/_n.  python3 tools/pack_watcher.py   then make_astc.py props_watcher_c props_watcher_n
   Each part twice: as it is, and with few corners (name ends in _f) for when it stands far off."""
import os; s=open(os.path.dirname(os.path.abspath(__file__))+'/pack_props.py').read(); s=s.replace('HOT=0','HOT=1').replace("('/items_a.blend','/items_c.blend','/items_d.blend','/items_e.blend','/items_h.blend','/items_i.blend')","()").replace("/props.blend')","/items_nw.blend')").replace("for more in ('/props2.blend','/props3.blend','/props4.blend','/props6.blend','/props5.blend'):","for more in ():").replace("for more in ('/items_h.blend',):","for more in ():").replace("os.path.exists(f'{W}/{o.name}.npz')]","os.path.exists(f'{W}/{o.name}.npz') and o.name.startswith('n_')]").replace("AW,AH=4096,4096","AW,AH=2560,2560").replace("/tex/props_c.jpg","/tex/props_watcher_c.jpg").replace("/tex/props_n.jpg","/tex/props_watcher_n.jpg").replace("/mod/props.glb","/mod/watcher.glb")
import re; s=re.sub(r"SM=\{[^}]*\}","SM={}",s)
far='''
for o in list(obs):
    n=sum(len(p.vertices)-2 for p in o.data.polygons); k={'n_head':1900,'n_chest':1100,'n_pelvis':420,'n_spine':300,'n_neck':220}.get(o.name,170)
    f=o.copy(); f.data=o.data.copy(); f.name=o.name+'_f'; bpy.context.scene.collection.objects.link(f)
    if n>k: m=f.modifiers.new('d','DECIMATE'); m.ratio=k/n; bpy.context.view_layer.objects.active=f; bpy.ops.object.modifier_apply(modifier='d')
    obs.append(f); q={'n_head':10500,'n_chest':5200,'n_pelvis':2200,'n_shut':700}.get(o.name)
    if q and n>q: m=o.modifiers.new('d','DECIMATE'); m.ratio=q/n; bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='d')
'''
i=s.index("for o in bpy.data.objects: o.select_set"); s=s[:i]+far.lstrip('\n')+s[i:]
exec(s.replace('__file__','"'+os.path.abspath(__file__)+'"'))
