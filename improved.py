import numpy as np, json, glob, os
from PIL import Image, ImageFilter, ImageDraw

XS=[0.0115,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.00175,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]

def gfeat(im,sz=28):
    g=np.asarray(im.convert('L').resize((sz,sz),Image.LANCZOS),dtype=np.float32); g=g-g.mean(); return (g/(np.linalg.norm(g)+1e-6)).reshape(-1)
def efeat(im,sz=28):
    e=im.convert('L').resize((sz,sz),Image.LANCZOS).filter(ImageFilter.FIND_EDGES); a=np.asarray(e,dtype=np.float32); a=a-a.mean(); return (a/(np.linalg.norm(a)+1e-6)).reshape(-1)
def cfeat(im,grid=8):
    c=np.asarray(im.convert('RGB').resize((grid,grid),Image.LANCZOS),dtype=np.float32)/255.0; v=c.reshape(-1); v=v-v.mean(); return v/(np.linalg.norm(v)+1e-6)

man=json.load(open('dbcache/mats_low.json',encoding='utf-8')); byid={m['id']:m['name'] for m in man}
paths=sorted(glob.glob('dbcache/icons/*.webp')); ids=[];names=[];Fg=[];Fe=[];Fc=[]
for p in paths:
    iid=int(os.path.splitext(os.path.basename(p))[0])
    try: im=Image.open(p).convert('RGB')
    except: continue
    w,h=im.size; ins=int(w*0.08); art=im.crop((ins,int(h*0.05),w-ins,int(h*0.62)))
    ids.append(iid); names.append(byid.get(iid,str(iid))); Fg.append(gfeat(art)); Fe.append(efeat(art)); Fc.append(cfeat(art))
Fg=np.stack(Fg);Fe=np.stack(Fe);Fc=np.stack(Fc); print('refs',len(ids))

img=Image.open('img.png').convert('RGB'); Wd,Hd=img.size
res=[]
for r in range(10):
  for c in range(9):
    x0=XS[c]*Wd;x1=XS[c+1]*Wd;y0=YS[r]*Hd;y1=YS[r+1]*Hd;cw=x1-x0;ch=y1-y0
    art=img.crop((int(x0+cw*0.15),int(y0+ch*0.16),int(x1-cw*0.15),int(y0+ch*0.60)))
    qg=gfeat(art);qe=efeat(art);qc=cfeat(art)
    sc=0.6*(Fe@qe)+0.4*(Fg@qg)+0.3*(Fc@qc)
    order=np.argsort(-sc); b=order[0]
    res.append({'slot':f'{r+1}:{c+1}','name':names[b],'id':int(ids[b]),'score':float(sc[b]),'margin':float(sc[b]-sc[order[1]])})
json.dump(res,open('improved_match.json','w',encoding='utf-8'))
# montage
cell=64;rowh=cell+4;mont=Image.new('RGB',(cell*2+230,rowh*30),(18,18,18));d=ImageDraw.Draw(mont)
for i in range(30):
    a=res[i];r,c=a['slot'].split(':')
    mont.paste(Image.open(f'slots/{int(r)-1}_{int(c)-1}.png').resize((cell,cell)),(0,i*rowh))
    try: mont.paste(Image.open(f'dbcache/icons/{a["id"]}.webp').convert('RGB').resize((cell,cell)),(cell+4,i*rowh))
    except: pass
    d.text((cell*2+10,i*rowh+18),f"{a['slot']} {a['name'][:24]}",fill=(150,220,150))
    d.text((cell*2+10,i*rowh+36),f"s={a['score']:.2f} m={a['margin']:.3f}",fill=(180,180,180))
mont.save('improved_montage.png')
for x in res[:12]: print(x['slot'],'%.2f'%x['score'],'m=%.3f'%x['margin'],x['name'])
print('saved improved_montage.png')
