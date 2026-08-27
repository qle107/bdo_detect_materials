# Controlled test: can CLIP even self-ID clean DB icons after realistic screenshot-style degradation?
import numpy as np, json, glob, os
from PIL import Image, ImageFilter
import torch, open_clip
model,_,preprocess=open_clip.create_model_and_transforms('ViT-B-32',pretrained='openai'); model.eval()
E=np.load('dbcache/clip_emb.npy'); meta=json.load(open('dbcache/clip_meta.json',encoding='utf-8'))
ids=meta['ids']; names=meta['names']
def pad(im):
    w,h=im.size;s=max(w,h);bg=Image.new('RGB',(s,s),(0,0,0));bg.paste(im,((s-w)//2,(s-h)//2));return bg
def emb(imgs):
    xs=torch.stack([preprocess(pad(i)) for i in imgs])
    with torch.no_grad(): f=model.encode_image(xs);f=f/f.norm(dim=-1,keepdim=True)
    return f.numpy()
paths=sorted(glob.glob('dbcache/icons/*.webp'))
import random; random.seed(1); sample=random.sample(paths,40)
degr=[]; sid=[]
for p in sample:
    iid=int(os.path.splitext(os.path.basename(p))[0])
    im=Image.open(p).convert('RGB'); w,h=im.size; ins=int(w*0.08)
    art=im.crop((ins,ins,w-ins,int(h*0.66)))
    # degrade: shrink to 34px then back (screenshot-like), slight blur
    d=art.resize((34,34)).resize((64,64)).filter(ImageFilter.GaussianBlur(0.5))
    degr.append(d); sid.append(iid)
D=emb(degr); sims=D@E.T
top1=sum(1 for i in range(len(sid)) if ids[int(np.argmax(sims[i]))]==sid[i])
top5=sum(1 for i in range(len(sid)) if sid[i] in [ids[j] for j in np.argsort(-sims[i])[:5]])
print(f'CLIP self-ID on degraded clean icons: top1={top1}/40  top5={top5}/40')
print('mean top-1 sim', float(np.mean([sims[i].max() for i in range(40)])))
