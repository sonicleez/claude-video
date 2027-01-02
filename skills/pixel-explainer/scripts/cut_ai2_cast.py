# Cut casting-B characters out of cast/round1/B_2D_mem.jpg. Step 1 (once): rembg isnet-anime -> bfull_rembg.png; step 2: this script cleans leftover cream background and splits the four characters into remotion/public/cast/ai2/.
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
im=Image.open('bfull_rembg.png'); a=np.asarray(im).copy()
src=np.asarray(Image.open('/home/user/claude-video/skills/pixel-explainer/cast/round1/B_2D_mem.jpg').convert('RGB')).astype(int)
al=a[...,3].astype(float)
bg=np.median(np.concatenate([src[:20].reshape(-1,3),src[-20:].reshape(-1,3)]),axis=0)
d=np.sqrt(((src-bg)**2).sum(-1))
flat=ndi.uniform_filter(((src-ndi.uniform_filter(src.astype(float),size=(5,5,1)))**2).sum(-1),5)
kill=(d<14)&(flat<6)
lab,n=ndi.label(kill); sz=ndi.sum(kill,lab,range(1,n+1))
al[np.isin(lab,[i+1 for i,s in enumerate(sz) if s>150])]=0
H=a.shape[0]; c2=(d<28)&(al>0); c2[:int(H*0.55)]=False
lab,n=ndi.label(c2); objs=ndi.find_objects(lab)
for i,o in enumerate(objs):
    hh=o[0].stop-o[0].start; ww=o[1].stop-o[1].start
    if hh*ww>40 and (hh>2.5*ww or ww>2.5*hh):
        m=lab[o]==i+1; sub=al[o]; sub[ndi.binary_dilation(m,iterations=1)]=0
x0,x1=667,942; y1=int(H*0.30); W=x1-x0
reg=src[:y1,x0:x1]; mx=reg.max(-1); mn=reg.min(-1)
g=(mn>150)&((mx-mn)<30)
xs=np.arange(W)[None,:]; side=(xs<W*0.26)|(xs>W*0.76)
g=g&side; g=ndi.binary_dilation(g,iterations=2)&side
al[:y1,x0:x1][g]=0
al=ndi.grey_erosion(al,size=(2,2))
a[...,3]=np.clip(al,0,255).astype('uint8')
edge=(a[...,3]>0)&(a[...,3]<230); a[...,:3][edge]=(a[...,:3][edge]*0.85).astype('uint8')
m=a[...,3]>40
runs=[(317,607),(667,942),(997,1365),(1418,1770)]
D='/home/user/claude-video/skills/pixel-explainer/remotion/public/cast/ai2/'
out=Image.fromarray(a)
for nm,(x0,x1) in zip(['me','lan','hung','bo'],runs):
    rows=np.where(m[:,x0:x1+1].any(1))[0]
    out.crop((x0-6,rows[0]-6,x1+7,rows[-1]+7)).save(D+nm+'.png')
p=Image.open(D+'lan.png'); c=Image.new('RGB',(p.width,300),(30,30,40)); q=p.crop((0,0,p.width,300)); c.paste(q,(0,0),q); c.resize((p.width*2,600)).save('lanz.jpg')

# Final pass: remove light fringe pixels next to transparency (and the hung arm gaps)
for nm in ['me','lan','hung','bo']:
    a=np.asarray(Image.open(D+nm+'.png')).copy(); h=a.shape[0]; rgb=a[...,:3].astype(int); al=a[...,3]
    dd=np.sqrt(((rgb-np.array([250,243,231]))**2).sum(-1)); tr=al<20
    halo=ndi.binary_dilation(tr,iterations=4)&~tr&(dd<55)
    if nm=='hung':
        c=(dd<34)&~tr; c[:int(h*0.22)]=False; lab,k=ndi.label(c); sz=ndi.sum(c,lab,range(1,k+1))
        halo|=ndi.binary_dilation(np.isin(lab,[i+1 for i,s in enumerate(sz) if s>8]),iterations=2)&(dd<60)
    al[halo]=0; tr=al<20; near=ndi.binary_dilation(tr,iterations=2)&~tr
    al[near&(rgb.min(-1)>185)&((rgb.max(-1)-rgb.min(-1))<45)]=0
    if nm=='hung': al=ndi.grey_erosion(al,size=(2,2))
    a[...,3]=al; Image.fromarray(a).save(D+nm+'.png')
