"""Nhạc nền Tết tự tổng hợp (ngũ cung, không dùng mẫu của ai) -> public/songni/bed.wav"""
import numpy as np, wave
SR=44100;rng=np.random.default_rng(27);bpm=104;b=60/bpm;L=int(16*4*b*SR);mix=np.zeros(L+SR*3)
f=lambda m:440*2**((m-69)/12)
def add(x,t,g):
    i=int(t*SR);mix[i:i+len(x)]+=x*g
def pluck(m,d=1.3):
    n=int(SR*d);t=np.arange(n)/SR;v=f(m)
    return sum(np.sin(2*np.pi*v*h*t*(1+0.0004*h))*np.exp(-t*(2.6+h*1.7))/h**1.15 for h in range(1,7))*np.minimum(t/0.003,1)
t=np.arange(int(SR*.45))/SR;drum=np.sin(2*np.pi*(62+70*np.exp(-t*30))*t)*np.exp(-t*9)
t=np.arange(int(SR*.06))/SR;wood=np.sin(2*np.pi*1150*t)*np.exp(-t*90)
mel=[74,None,76,79,81,None,79,76, 74,76,None,71,69,None,71,None, 67,None,69,71,74,None,76,74, 79,None,76,74,76,None,None,None]
mel2=[81,None,83,81,79,None,76,None, 79,81,None,79,76,74,None,None, 71,None,74,76,79,None,76,74, 74,71,69,71,67,None,None,None]
seq=mel+mel2+mel+mel2; root=[43,40,43,45,43,40,38,43]*2
for i,m in enumerate(seq):
    if m: add(pluck(m),i*b/2,.20); 
for bar in range(16):
    r=root[bar]
    for k,n in enumerate([r,r+12,r+19,r+12]): add(pluck(n,1.6),(bar*4+k)*b,.22)
    for k in(0,2.5): add(drum,(bar*4+k)*b,.42)
    for k in(1,3,3.5): add(wood,(bar*4+k)*b,.10)
x=mix[:L].copy();x[:SR*3]+=mix[L:L+SR*3]
x=np.tanh(x*1.2);x=x/abs(x).max()*.8
with wave.open("public/songni/bed.wav","wb") as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
print(len(x)/SR)
