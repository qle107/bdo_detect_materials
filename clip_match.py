import json, os, glob, sys
from PIL import Image
import numpy as np
import torch, open_clip

XS=[0.0115,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.00175,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]

dev='cpu'
model,_,preprocess=open_clip.create_model_and_transforms('ViT-B-32',pretrained='openai')
model.eval().to(dev)
print('CLIP loaded')

def pad_square(im):
    w,h=im.size; s=max(w,h); bg=Image.new('RGB',(s,s),(0,0,0)); bg.paste(im,((s-w)//2,(s-h)//2)); return bg

def embed(imgs):
    xs=torch.stack([preprocess(pad_square(im)) for im in imgs]).to(dev)
    with torch.no_grad():
        f=model.encode_image(xs); f=f/f.norm(dim=-1,keepdim=True)
    return f.cpu().numpy()

# DB refs: crop frame + top portion
man=json.load(open('dbcache/mats_low.json',encoding='utf-8'))
byid={m['id']:m['name'] for m in man}
paths=sorted(glob.glob('dbcache/icons/*.webp'))
ref_ids=[]; ref_names=[]; ref_imgs=[]
for p in paths:
    iid=int(os.path.splitext(os.path.basename(p))[0])
    try: im=Image.open(p).convert('RGB')
    except: continue
    w,h=im.size; ins=int(w*0.08)
    art=im.crop((ins,ins,w-ins,int(h*0.66)))
    ref_ids.append(iid); ref_names.append(byid.get(iid,str(iid))); ref_imgs.append(art)
print('db icons',len(ref_imgs))
E=[]
for i in range(0,len(ref_imgs),64):
    E.append(embed(ref_imgs[i:i+64])); print('embedded',min(i+64,len(ref_imgs)),end='\r')
E=np.concatenate(E); print('\ndb embeddings',E.shape)
np.save('dbcache/clip_emb.npy',E)
json.dump({'ids':ref_ids,'names':ref_names},open('dbcache/clip_meta.json','w',encoding='utf-8'))

# slots
img=Image.open('img.png').convert('RGB'); Wd,Hd=img.size
slot_imgs=[]; slot_lbl=[]
for r in range(10):
  for c in range(9):
    x0=XS[c]*Wd;x1=XS[c+1]*Wd;y0=YS[r]*Hd;y1=YS[r+1]*Hd;cw=x1-x0;ch=y1-y0
    art=img.crop((int(x0+cw*0.12),int(y0+ch*0.03),int(x1-cw*0.12),int(y0+ch*0.66)))
    slot_imgs.append(art); slot_lbl.append(f'{r+1}:{c+1}')
S=embed(slot_imgs)
sims=S@E.T
res=[]
for i,lbl in enumerate(slot_lbl):
    order=np.argsort(-sims[i]); b=order[0]; s2=order[1]
    res.append({'slot':lbl,'name':ref_names[b],'id':ref_ids[b],'score':float(sims[i,b]),'margin':float(sims[i,b]-sims[i,s2]),
                'top3':[f'{ref_names[o]} {sims[i,o]:.3f}' for o in order[:3]]})
json.dump(res,open('clip_match.json','w',encoding='utf-8'))
for x in res[:12]: print(x['slot'], '%.3f'%x['score'], 'm=%.3f'%x['margin'], x['name'])
print('DONE')
