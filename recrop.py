import os
from PIL import Image
XS=[0.0115,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.00175,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]
img=Image.open('img.png').convert('RGB'); W,H=img.size
os.makedirs('slots',exist_ok=True)
# clean icon-art crop: skip top (prev-row number tail + frame), stop before own number, inset sides for frame
def art(r,c):
    x0=XS[c]*W;x1=XS[c+1]*W;y0=YS[r]*H;y1=YS[r+1]*H;cw=x1-x0;ch=y1-y0
    return img.crop((int(x0+cw*0.15),int(y0+ch*0.13),int(x1-cw*0.15),int(y0+ch*0.66)))
for r in range(10):
    for c in range(9):
        None; 
def _art(r,c):
    x0=XS[c]*W;x1=XS[c+1]*W;y0=YS[r]*H;y1=YS[r+1]*H;cw=x1-x0;ch=y1-y0
    return img.crop((int(x0+cw*0.15),int(y0+ch*0.16),int(x1-cw*0.15),int(y0+ch*0.60)))
#((64,64),Image.LANCZOS).save(f'slots/{r}_{c}.png')
mont=Image.new('RGB',(9*66,10*66),(20,20,20))
for r in range(10):
    for c in range(9):
        mont.paste(Image.open(f'slots/{r}_{c}.png'),(c*66+1,r*66+1))
mont.save('slots_clean.png'); print('saved',mont.size)
