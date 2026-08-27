import numpy as np, json, glob, os
from PIL import Image, ImageFilter
XS=[0.0115,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.00175,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]
def gfeat(im,sz=28):
    g=np.asarray(im.convert('L').resize((sz,sz),Image.LANCZOS),dtype=np.float32);g=g-g.mean();return (g/(np.linalg.norm(g)+1e-6)).reshape(-1)
def efeat(im,sz=28):
    e=im.convert('L').resize((sz,sz),Image.LANCZOS).filter(ImageFilter.FIND_EDGES);a=np.asarray(e,dtype=np.float32);a=a-a.mean();return (a/(np.linalg.norm(a)+1e-6)).reshape(-1)
def cfeat(im,grid=8):
    c=np.asarray(im.convert('RGB').resize((grid,grid),Image.LANCZOS),dtype=np.float32)/255.0;v=c.reshape(-1);v=v-v.mean();return v/(np.linalg.norm(v)+1e-6)
man=json.load(open('dbcache/mats_low.json',encoding='utf-8')); byid={m['id']:m['name'] for m in man}
paths=sorted(glob.glob('dbcache/icons/*.webp')); ids=[];Fg=[];Fe=[];Fc=[]
for p in paths:
    iid=int(os.path.splitext(os.path.basename(p))[0])
    try: im=Image.open(p).convert('RGB')
    except: continue
    w,h=im.size;ins=int(w*0.08);art=im.crop((ins,int(h*0.05),w-ins,int(h*0.62)))
    ids.append(iid);Fg.append(gfeat(art));Fe.append(efeat(art));Fc.append(cfeat(art))
Fg=np.stack(Fg);Fe=np.stack(Fe);Fc=np.stack(Fc)
img=Image.open('img.png').convert('RGB');W,H=img.size
r,c=0,5  # slot 1:6
x0=XS[c]*W;x1=XS[c+1]*W;y0=YS[r]*H;y1=YS[r+1]*H;cw=x1-x0;ch=y1-y0
slot=img.crop((int(x0+cw*0.15),int(y0+ch*0.16),int(x1-cw*0.15),int(y0+ch*0.60)))
slot.resize((80,80)).save('diag_slot16.png')
qg=gfeat(slot);qe=efeat(slot);qc=cfeat(slot)
sc=0.6*(Fe@qe)+0.4*(Fg@qg)+0.3*(Fc@qc)
order=np.argsort(-sc)
straw_i=ids.index(7304)
print('Strawberry(7304) score=%.3f rank=%d'%(sc[straw_i], list(order).index(straw_i)))
print('Top5:', [(byid[ids[o]], round(float(sc[o]),3)) for o in order[:5]])
# save strawberry ref crop
im=Image.open('dbcache/icons/7304.webp').convert('RGB');w,h=im.size;ins=int(w*0.08)
im.crop((ins,int(h*0.05),w-ins,int(h*0.62))).resize((80,80)).save('diag_straw_ref.png')
# side by side
sb=Image.new('RGB',(170,90),(30,30,30));sb.paste(Image.open('diag_slot16.png'),(2,5));sb.paste(Image.open('diag_straw_ref.png'),(86,5));sb.save('diag_sidebyside.png')
