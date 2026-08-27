# Benchmark matchers on a controlled self-ID task: degrade clean icons like a screenshot, measure top-1/5 over full set.
import numpy as np, json, glob, os, random
from PIL import Image, ImageFilter
random.seed(3)

paths=sorted(glob.glob('dbcache/icons/*.webp'))
man=json.load(open('dbcache/mats_low.json',encoding='utf-8')); byid={m['id']:m['name'] for m in man}
ids=[]; arts=[]
for p in paths:
    iid=int(os.path.splitext(os.path.basename(p))[0])
    try: im=Image.open(p).convert('RGB')
    except: continue
    w,h=im.size; ins=int(w*0.08)
    arts.append(im.crop((ins,ins,w-ins,int(h*0.66)))); ids.append(iid)
N=len(ids); print('refs',N)

def gray_ncc_feat(im,sz=28):
    g=np.asarray(im.convert('L').resize((sz,sz),Image.LANCZOS),dtype=np.float32)
    g=g-g.mean(); n=np.linalg.norm(g); return (g/ (n+1e-6)).reshape(-1)
def color_feat(im,grid=8):
    c=np.asarray(im.convert('RGB').resize((grid,grid),Image.LANCZOS),dtype=np.float32)/255.0
    v=c.reshape(-1); v=v-v.mean(); return v/(np.linalg.norm(v)+1e-6)
def edge_feat(im,sz=28):
    g=im.convert('L').resize((sz,sz),Image.LANCZOS).filter(ImageFilter.FIND_EDGES)
    a=np.asarray(g,dtype=np.float32); a=a-a.mean(); return (a/(np.linalg.norm(a)+1e-6)).reshape(-1)

Fg=np.stack([gray_ncc_feat(a) for a in arts])
Fc=np.stack([color_feat(a) for a in arts])
Fe=np.stack([edge_feat(a) for a in arts])

def degrade(im):
    return im.resize((36,36)).resize((56,56)).filter(ImageFilter.GaussianBlur(0.6))

idx=random.sample(range(N),60)
def evalw(wg,wc,we):
    t1=t5=0
    for i in idx:
        d=degrade(arts[i])
        qg=gray_ncc_feat(d); qc=color_feat(d); qe=edge_feat(d)
        sc=wg*(Fg@qg)+wc*(Fc@qc)+we*(Fe@qe)
        order=np.argsort(-sc)
        if order[0]==i: t1+=1
        if i in order[:5]: t5+=1
    return t1,t5
for (wg,wc,we,lbl) in [(1,0,0,'gray-NCC'),(0,1,0,'color'),(0,0,1,'edge'),(1,0.5,0,'gray+color'),(1,0.3,0.7,'gray+color+edge'),(1.2,0.2,0.9,'struct-heavy')]:
    t1,t5=evalw(wg,wc,we); print(f'{lbl:20s} top1={t1}/60 top5={t5}/60')
