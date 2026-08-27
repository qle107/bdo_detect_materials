import numpy as np, json, glob, os
from PIL import Image, ImageFilter
BX,BY,CW,CH=5,12,451,503
def cell(img,r,c):
    x0=BX+CW*c/9; x1=BX+CW*(c+1)/9; y0=BY+CH*r/10; y1=BY+CH*(r+1)/10; cw=x1-x0; ch=y1-y0
    return img.crop((int(x0+cw*0.13),int(y0+ch*0.08),int(x1-cw*0.13),int(y0+ch*0.58)))
def fg_bbox(im,thr=30):
    a=np.asarray(im.convert('RGB'),dtype=np.int16);h,w,_=a.shape
    cor=np.concatenate([a[:2,:2].reshape(-1,3),a[:2,-2:].reshape(-1,3),a[-2:,:2].reshape(-1,3),a[-2:,-2:].reshape(-1,3)])
    bg=np.median(cor,axis=0);d=np.sqrt(((a-bg)**2).sum(2));m=d>thr;ys,xs=np.where(m)
    if len(xs)<8:return im
    return im.crop((max(0,xs.min()-1),max(0,ys.min()-1),min(w,xs.max()+2),min(h,ys.max()+2)))
def feats(im):
    im=fg_bbox(im).resize((40,40),Image.LANCZOS)
    g=np.asarray(im.convert('L'),dtype=np.float32);g-=g.mean();g/=(np.linalg.norm(g)+1e-6)
    e=np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES),dtype=np.float32);e-=e.mean();e/=(np.linalg.norm(e)+1e-6)
    c=np.asarray(im.convert('RGB').resize((8,8)),dtype=np.float32).reshape(-1)/255.;c-=c.mean();c/=(np.linalg.norm(c)+1e-6)
    return g.reshape(-1),e.reshape(-1),c
man=json.load(open('dbcache/mats_low.json',encoding='utf-8'));byid={m['id']:m['name'] for m in man}
paths=sorted(glob.glob('dbcache/icons/*.webp'));ids=[];G=[];E=[];C=[]
for p in paths:
    iid=int(os.path.splitext(os.path.basename(p))[0])
    try:im=Image.open(p).convert('RGB')
    except:continue
    w,h=im.size;im=im.crop((int(w*0.07),int(h*0.05),int(w*0.93),int(h*0.78)))  # icon art incl most of item
    g,e,c=feats(im);ids.append(iid);G.append(g);E.append(e);C.append(c)
G=np.stack(G);E=np.stack(E);C=np.stack(C)
img=Image.open('img.png').convert('RGB')
# strawberry slot 1:6
qg,qe,qc=feats(cell(img,0,5))
sc=0.4*(G@qg)+0.6*(E@qe)+0.3*(C@qc);order=np.argsort(-sc);si=ids.index(7304)
print('Strawberry rank=%d score=%.3f'%(list(order).index(si),sc[si]))
print('slot1:6 top5:',[(byid[ids[o]],round(float(sc[o]),3)) for o in order[:5]])
