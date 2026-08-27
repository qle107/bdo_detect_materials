import json, os, glob
from PIL import Image
import numpy as np

XS=[0.011500000000000003,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.0017500000000000224,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]

img=Image.open('img.png').convert('RGB')
W,H=img.size
os.makedirs('slots',exist_ok=True)
# crop icon-art region of each cell: horizontal inset to drop frame, vertical top portion to drop number
def slot_art(r,c):
    x0=XS[c]*W; x1=XS[c+1]*W; y0=YS[r]*H; y1=YS[r+1]*H
    cw=x1-x0; ch=y1-y0
    ax0=x0+cw*0.11; ax1=x1-cw*0.11
    ay0=y0+ch*0.05; ay1=y0+ch*0.70   # top 70% = icon art, excludes bottom number
    return img.crop((int(ax0),int(ay0),int(ax1),int(ay1)))

for r in range(10):
    for c in range(9):
        slot_art(r,c).resize((64,64),Image.LANCZOS).save(f'slots/{r}_{c}.png')
print('saved 90 slot crops')

# montage of raw slots for visual verification
mont=Image.new('RGB',(9*66,10*66),(20,20,20))
for r in range(10):
    for c in range(9):
        mont.paste(Image.open(f'slots/{r}_{c}.png'),(c*66+1,r*66+1))
mont.save('slots_montage.png')
print('montage saved', mont.size)
