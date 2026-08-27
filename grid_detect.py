import numpy as np
from PIL import Image
img=np.asarray(Image.open('img.png').convert('L'),dtype=np.float32)
H,W=img.shape
print('image',W,'x',H)
# BDO slots separated by dark gaps. Find gaps via row/col mean brightness minima.
col_mean=img.mean(axis=0)   # per-column brightness
row_mean=img.mean(axis=1)
# gaps = local minima in brightness (dark separators). Smooth then find valleys.
def valleys(v, ncells):
    # expected period
    period=len(v)/ncells
    # find local minima spaced ~period
    from scipy.signal import find_peaks
    peaks,_=find_peaks(-v, distance=period*0.6)
    return peaks, period
try:
    import scipy
    cp,pc=valleys(col_mean,9); rp,pr=valleys(row_mean,10)
    print('col period~%.1f'%pc,'col valleys',len(cp), cp.tolist())
    print('row period~%.1f'%pr,'row valleys',len(rp), rp.tolist())
except ImportError:
    print('no scipy; manual valley detection')
    def valleys2(v,ncells):
        period=len(v)/ncells; res=[]
        for k in range(1,ncells):
            c=int(round(k*period)); lo=max(0,c-int(period*0.35)); hi=min(len(v),c+int(period*0.35))
            res.append(lo+int(np.argmin(v[lo:hi])))
        return res,period
    cp,pc=valleys2(col_mean,9); rp,pr=valleys2(row_mean,10)
    print('col period~%.1f'%pc,'interior col lines',cp)
    print('row period~%.1f'%pr,'interior row lines',rp)
# derive full boundaries assuming uniform from detected interior lines
print('--- brightness profile sample (cols every 10) ---')
print([int(col_mean[i]) for i in range(0,W,10)])
