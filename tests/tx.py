"""Do the pictures the headset uses (.tx) show the same, the same way up, as the ones a computer uses (.jpg)?  python3 tests/tx.py"""
import struct,os,sys,numpy as np; from PIL import Image; from astc_encoder import ASTCConfig,ASTCContext,ASTCImage,ASTCProfile,ASTCSwizzle,ASTCType
Image.MAX_IMAGE_PIXELS=None; D=os.path.dirname(os.path.abspath(__file__))+'/../public/tex/'; bad=0
for f in sorted(os.listdir(D)):
    if not f.endswith('.tx'): continue
    n=f[:-3]; b=open(D+f,'rb').read(); W,H,k,L=struct.unpack('<4I',b[4:20]); p=20; lv=[]
    for i in range(L): s,=struct.unpack('<I',b[p:p+4]); lv.append(b[p+4:p+4+s]); p+=4+s
    i=next(i for i in range(L) if max(W>>i,H>>i)<=256); w,h=max(1,W>>i),max(1,H>>i); im=ASTCImage(ASTCType.U8,w,h,1); ASTCContext(ASTCConfig(ASTCProfile.LDR,k,k,1,40)).decompress(lv[i],im,ASTCSwizzle.from_str('rgba')); a=np.frombuffer(im.data,'u1').reshape(h,w,4)[...,:3].astype('f4')
    j=D+n+('.png' if n in('decals','person_h') else '.jpg'); q=np.array(Image.open(j).convert('RGB').resize((w,h),Image.BOX)).astype('f4'); want=q if n.startswith('props') else q[::-1]; e=abs(a-want).mean(); o=abs(a-want[::-1]).mean(); ok=e<16 and e<o*.75; bad+=not ok; print('ok ' if ok else 'BAD',n,W,H,'%.1f against %.1f upside down'%(e,o))
sys.exit(bad>0)
