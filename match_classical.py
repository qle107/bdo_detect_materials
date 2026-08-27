import json, os, glob
from PIL import Image
import numpy as np
import imagehash

XS=[0.0115,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.00175,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]

img=Image.open('img.png').convert('RGB'); W,H=img.size

def crop_art(im, frac_top, inset):
    w,h=im.size
    return im.crop((int(w*inset),int(h*0.03),int(w*(1-inset)),int(h*frac_top)))

def slot_art(r,c):
    x0=XS[c]*W;x1=XS[c+1]*W;y0=YS[r]*H;y1=YS[r+1]*H;cw=x1-x0;ch=y1-y0
    return img.crop((int(x0+cw*0.13),int(y0+ch*0.03),int(x1-cw*0.13),int(y0+ch*0.64)))

def feat(im):
    a=im.convert('RGB').resize((40,40),Image.LANCZOS)
    arr=np.asarray(a,dtype=np.float32)/255.0
    g=arr.mean(axis=2)
    g=(g-g.mean())/(g.std()+1e-6)                 # structural, contrast-normalized
    # spatial color: 8x8 grid mean per channel
    col=a.resize((8,8),Image.LANCZOS)
    cvec=(np.asarray(col,dtype=np.float32)/255.0).reshape(-1)
    cvec=cvec-cvec.mean()
    return np.concatenate([g.reshape(-1)*1.0, cvec*3.0])

def ph(im):
    return imagehash.phash(im.convert('L').resize((32,32)))

# DB refs
refs=[]
man=json.load(open('dbcache/mats_low.json',encoding='utf-8'))
byid={m['id']:m['name'] for m in man}
for p in glob.glob('dbcache/icons/*.webp'):
    iid=int(os.path.splitext(os.path.basename(p))[0])
    try:
        im=Image.open(p).convert('RGB')
    except: continue
    art=crop_art(im,0.64,0.09)
    refs.append({'id':iid,'name':byid.get(iid,str(iid)),'f':feat(art),'ph':ph(art)})
F=np.stack([r['f'] for r in refs]); F=F/ (np.linalg.norm(F,axis=1,keepdims=True)+1e-9)
print('refs',len(refs))

# match slots
mont=Image.new('RGB',(3*70, 90*70),(15,15,15))
from PIL import ImageDraw, ImageFont
d=ImageDraw.Draw(mont)
results=[]
for r in range(10):
  for c in range(9):
    s=slot_art(r,c)
    fv=feat(s); fv=fv/(np.linalg.norm(fv)+1e-9)
    sims=F@fv
    sp=ph(s)
    phd=np.array([ (sp - rf['ph']) for rf in refs])  # hamming dist
    phsim=1 - phd/64.0
    score = 0.6*sims + 0.4*phsim
    order=np.argsort(-score)
    best=order[0]; second=order[1]
    results.append({'slot':f'{r+1}:{c+1}','name':refs[best]['name'],'score':float(score[best]),'margin':float(score[best]-score[second]),'id':refs[best]['id']})
# print summary
for x in results[:18]:
    print(x['slot'], round(x['score'],3), 'm=%.3f'%x['margin'], x['name'])
json.dump(results,open('match_classical.json','w',encoding='utf-8'))
