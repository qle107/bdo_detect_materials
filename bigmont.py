from PIL import Image, ImageDraw
XS=[0.0115,0.10793171806167401,0.21970484581497796,0.33366960352422914,0.44544273127753303,0.557215859030837,0.668988986784141,0.7829537444933922,0.894726872246696,1]
YS=[0.00175,0.08663023952095811,0.18969910179640725,0.2927679640718563,0.39583682634730544,0.4989056886227545,0.6019745508982036,0.7050434131736527,0.8081122754491017,0.9111811377245509,1]
img=Image.open('img.png').convert('RGB'); W,H=img.size
cell=92
mont=Image.new('RGB',(9*cell,10*cell),(25,25,25)); d=ImageDraw.Draw(mont)
for r in range(10):
  for c in range(9):
    x0=XS[c]*W;x1=XS[c+1]*W;y0=YS[r]*H;y1=YS[r+1]*H;cw=x1-x0;ch=y1-y0
    # full item view, avoid own number (stop 0.72) and prev-number (start 0.10)
    crop=img.crop((int(x0+cw*0.06),int(y0+ch*0.08),int(x1-cw*0.06),int(y0+ch*0.72))).resize((cell-6,cell-20))
    mont.paste(crop,(c*cell+3,r*cell+2))
    d.text((c*cell+3,r*cell+cell-16),f'{r+1}:{c+1}',fill=(255,220,120))
mont.save('bigmont.png'); print('saved',mont.size)
