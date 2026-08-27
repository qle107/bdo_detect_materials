import numpy as np
from PIL import Image, ImageDraw
from scipy.signal import find_peaks
gray=np.asarray(Image.open('img.png').convert('L'),dtype=np.float32); H,W=gray.shape
def bounds(v,ncells):
    period=len(v)/ncells
    pk,_=find_peaks(-v,distance=period*0.6)
    # keep the ncells+1 strongest valleys, sorted
    if len(pk)>ncells+1:
        pk=pk[np.argsort(v[pk])[:ncells+1]]
    pk=np.sort(pk)
    # robust: fit uniform line from first to last
    first,last=pk[0],pk[-1]
    return np.linspace(first,last,ncells+1)
xb=bounds(gray.mean(axis=0),9); yb=bounds(gray.mean(axis=1),10)
print('X boundaries',[round(x,1) for x in xb])
print('Y boundaries',[round(y,1) for y in yb])
print('X norm',[round(x/W,4) for x in xb])
print('Y norm',[round(y/H,4) for y in yb])
im=Image.open('img.png').convert('RGB'); d=ImageDraw.Draw(im)
for x in xb: d.line([(x,0),(x,H)],fill=(0,255,0),width=1)
for y in yb: d.line([(0,y),(W,y)],fill=(0,255,0),width=1)
im.save('grid_overlay.png'); print('saved grid_overlay.png')
