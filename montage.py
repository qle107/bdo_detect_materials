import json
from PIL import Image, ImageDraw
cl=json.load(open('match_classical.json',encoding='utf-8'))
cp=json.load(open('clip_match.json',encoding='utf-8'))
cpd={x['slot']:x for x in cp}
cell=64; pad=2; rowh=cell+pad; cols_w=cell*3+240
mont=Image.new('RGB',(cols_w, rowh*30),(18,18,18))
d=ImageDraw.Draw(mont)
def icon(iid):
    try: return Image.open(f'dbcache/icons/{iid}.webp').convert('RGB').resize((cell,cell))
    except: return Image.new('RGB',(cell,cell),(40,40,40))
y=0
for i in range(30):  # first 30 slots
    a=cl[i]; b=cpd[a['slot']]
    s=Image.open(f'slots/{a["slot"].replace(":","_").replace("1_1","0_0")}.png') if False else None
    # slot crop from slots/ dir uses r_c 0-indexed
    r,c=a['slot'].split(':'); sc=Image.open(f'slots/{int(r)-1}_{int(c)-1}.png').resize((cell,cell))
    mont.paste(sc,(0,y))
    mont.paste(icon(a['id']),(cell+4,y))
    mont.paste(icon(b['id']),(cell*2+8,y))
    d.text((cell*3+14,y+6),f"{a['slot']}",fill=(255,255,255))
    d.text((cell*3+14,y+22),f"CL: {a['name'][:22]} {a['score']:.2f}",fill=(150,220,150))
    d.text((cell*3+14,y+40),f"CLIP: {b['name'][:22]} {b['score']:.2f}",fill=(150,180,240))
    y+=rowh
mont.save('compare_montage.png'); print('saved', mont.size)
