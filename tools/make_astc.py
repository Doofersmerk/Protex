"""The pictures of the game as the headset's chip keeps them (ASTC, all sizes ready made): a tenth of the memory, nothing to unpack while loading. The .jpg stay for everything that has no ASTC.
   pip install astc-encoder-py pillow; python3 tools/make_astc.py [names]      writes public/tex/<name>.tx: 'HRTX', width, height, block, levels (uint32), then each level: size (uint32), data"""
import sys, os, struct, numpy as np; from PIL import Image; from astc_encoder import ASTCConfig, ASTCContext, ASTCImage, ASTCProfile, ASTCSwizzle, ASTCType
Image.MAX_IMAGE_PIXELS=None; D=os.path.dirname(os.path.abspath(__file__))+'/../public/tex/'
#      name: (block, colour?, turned upside down?)
L={**{f'op_{k}_c':(8,1,1) for k in ('lino','paint','ctile','oak','steel','wtile','mos','rug','denim')},**{f'op_{k}_n':(6,0,1) for k in ('lino','paint','ctile','oak','steel','wtile','mos','rug','denim')},'op_lab_c':(6,1,1),'op_light':(6,0,1),'op_ref_hall':(6,0,1),'op_ref_room':(6,0,1),'gaunt_c':(6,1,1),'gaunt_n':(5,0,1),**{k:(5,k[-1]=='c',1) for k in ('ho_hall_c','ho_lob_c','ho_orn_c','ho_mar_c','ho_dam','ho_room')},**{k:(5,k[-1]=='c',1) for k in ('wall_c','wall_n','carpet_c','carpet_n','ceil_c','ceil_n')},'wall_g':(6,0,1),'props_way_c':(5,1,0),'props_way_n':(6,0,0),'props_wood_c':(6,1,0),'props_food_c':(6,1,0),'props_food_n':(6,0,0),'props_wood_n':(6,0,0),'wood_g':(6,0,1),'props_more_c':(6,1,0),'props_more_n':(6,0,0),'props_pure_c':(6,1,0),'props_pure_n':(6,0,0),'props_gun_c':(6,1,0),'props_gun_n':(6,0,0),'props_syr_c':(6,1,0),'props_hill_c':(5,1,0),'props_hill_n':(6,0,0),'props_syr_n':(6,0,0),'arc_art_c':(5,1,1),'arc_scr_c':(4,1,1),'arc_car0_c':(5,1,1),'arc_car1_c':(5,1,1),'arc_mur_c':(6,1,1),'arc_sign':(5,0,1),'props_c':(6,1,0),'props_arc_c':(6,1,0),'props_arc_n':(6,0,0),'props_n':(5,0,0),'props_hotel_c':(6,1,0),'props_dimmer_c':(6,1,0),'props_watcher_c':(6,1,0),'props_watcher_n':(6,0,0),'props_dimmer_n':(6,0,0),'props_hotel_n':(6,0,0),'person_c':(6,1,1),'person_n':(6,0,1),'person_h':(5,1,1),'decals':(5,1,1)}
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
for n,(b,c,flip) in L.items():
    if len(sys.argv)>1 and n not in sys.argv[1:]: continue
    f=D+n+('.png' if n in('decals','person_h') else '.jpg'); im=np.array(Image.open(f).convert('RGBA')).astype('f4')/255; im=im[::-1] if flip else im
    if c: im[...,:3]=lin(im[...,:3])
    ctx=ASTCContext(ASTCConfig(ASTCProfile.LDR_SRGB if c else ASTCProfile.LDR,b,b,1,40),threads=2); H,W=im.shape[:2]; out=[]
    while True:
        h,w=im.shape[:2]; q=im.copy(); q[...,:3]=srgb(q[...,:3]) if c else q[...,:3]; raw=(np.clip(q,0,1)*255+.5).astype('u1').tobytes(); out.append(ctx.compress(ASTCImage(ASTCType.U8,w,h,1,raw),ASTCSwizzle.from_str('rgba')))
        if w==1 and h==1: break
        a=im[:h//2*2 or 1,:w//2*2 or 1]; a=a if a.shape[0]==1 else (a[::2]+a[1::2])/2; im=a if a.shape[1]==1 else (a[:,::2]+a[:,1::2])/2
    open(D+n+'.tx','wb').write(b'HRTX'+struct.pack('<4I',W,H,b,len(out))+b''.join(struct.pack('<I',len(o))+o for o in out)); print(n,W,H,b,len(out),os.path.getsize(D+n+'.tx')>>10,'KB',flush=True)
