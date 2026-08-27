import numpy as np, json, glob, os
from PIL import Image, ImageFilter
XS=[0.0115,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.00175,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]

def fg_bbox(im, thr=32):
    a=np.asarray(im.convert('RGB'),dtype=np.int16); h,w,_=a.shape
    corners=np.concatenate([a[:3,:3].reshape(-1,3),a[:3,-3:].reshape(-1,3),a[-3:,:3].reshape(-1,3),a[-3:,-3:].reshape(-1,3)])
    bg=np.median(corners,axis=0)
    d=np.sqrt(((a-bg)**2).sum(axis=2))
    mask=d>thr
    ys,xs=np.where(mask)
    if len(xs)<8: return im
    x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
    pad=2
    return im.crop((max(0,x0-pad),max(0,y0-pad),min(w,x1+pad),min(h,y1+pad)))

def feats(im):
    im=fg_bbox(im).resize((40,40),Image.LANCZOS)
    g=np.asarray(im.convert('L'),dtype=np.float32); g=g-g.mean(); g=g/(np.linalg.norm(g)+1e-6)
    e=np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES),dtype=np.float32); e=e-e.mean(); e=e/(np.linalg.norm(e)+1e-6)
    c=np.asarray(im.convert('RGB').resize((8,8)),dtype=np.float32).reshape(-1)/255.0; c=c-c.mean(); c=c/(np.linalg.norm(c)+1e-6)
    return g.reshape(-1),e.reshape(-1),c

man=json.load(open('dbcache/mats_low.json',encoding='utf-8')); byid={m['id']:m['name'] for m in man}
paths=sorted(glob.glob('dbcache/icons/*.webp')); ids=[];G=[];E=[];C=[]
for p in paths:
    iid=int(os.path.splitext(os.path.basename(p))[0])
    try: im=Image.open(p).convert('RGB')
    except: continue
    w,h=im.size; im=im.crop((int(w*0.06),int(h*0.04),int(w*0.94),int(h*0.94)))  # remove frame only
    g,e,c=feats(im); ids.append(iid);G.append(g);E.append(e);C.append(c)
G=np.stack(G);E=np.stack(E);C=np.stack(C)
img=Image.open('img.png').convert('RGB');W,H=img.size
def slot(r,c):
    x0=XS[c]*W;x1=XS[c+1]*W;y0=YS[r]*H;y1=YS[r+1]*H;cw=x1-x0;ch=y1-y0
    return img.crop((int(x0+cw*0.12),int(y0+ch*0.12),int(x1-cw*0.12),int(y0+ch*0.68)))
# test strawberry slot 1:6
qg,qe,qc=feats(slot(0,5))
sc=0.4*(G@qg)+0.6*(E@qe)+0.3*(C@qc)
order=np.argsort(-sc); si=ids.index(7304)
print('FG-normalized: Strawberry score=%.3f rank=%d'%(sc[si],list(order).index(si)))
print('Top5:',[(byid[ids[o]],round(float(sc[o]),3)) for o in order[:5]])
