"""Everything to eat into its own atlas: public/mod/food.glb, public/tex/props_food_c/_n.
   python3 tools/pack_food.py ; npm i --no-save meshoptimizer ; node tools/lean.mjs public/mod/food.glb ; python3 tools/make_astc.py props_food_c props_food_n"""
import os,re,sys; sys.dont_write_bytecode=True; H=os.path.dirname(os.path.abspath(__file__)); names=FOODS=sorted({a for t in re.findall(r"(?:\bD\('(\w+)',\d+\)|(?:bag3|obar3)\('(\w+)')",open(H+'/make_food.py').read()) for a in t if a})
if __name__=='__main__':
    s=open(H+'/pack_arcade.py').read(); B=[f for f in ('/items_fo5.blend','/items_fo4.blend','/items_fo3.blend','/items_fo2.blend','/items_fo.blend') if os.path.exists('/home/dev/work/bake'+f)]; s=s.replace("/items_ar.blend",B[0]).replace("o.name.startswith('a_')","o.name in "+repr(set(names))).replace('AW,AH=4096,2048")','AW,AH=4096,4480")').replace('props_arc_','props_food_').replace('/mod/arcade.glb','/mod/food.glb')
    def less(t): n={768:640,704:640,640:512,576:512,512:448,448:384}; return n[t]
    src=open(H+'/make_food.py').read(); SM={}
    for a,z in re.findall(r"\bD\('(\w+)',(\d+)\)",src)+re.findall(r"bag3\('(\w+)'(?:(?!bag3).)*,(\d+)\)",src)+re.findall(r"obar3\('(\w+)',[.\d]+,(\d+)\)",src): SM[a]=less(int(z)) if int(z) in (768,704,640,576,512,448) else int(z)
    s=s.replace('"for more in ():")','"for more in '+repr(tuple(B[1:]))+':")',1); exec_=exec; exec=lambda q: exec_(q.replace("exec(s.replace","s=s.replace(\"c=d['c'].astype('f4');\",\"c=d['c'].astype('f4'); c=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);\"); exec(s.replace"),globals()) # the baked picture is already in the curve of a screen
    s=re.sub(r"\"SM=\{.*?\}\"",lambda m:repr('SM='+repr(SM)),s); exec(s)
