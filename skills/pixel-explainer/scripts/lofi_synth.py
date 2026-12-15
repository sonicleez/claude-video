import numpy as np, wave
SR=48000; BPM=90; beat=60/BPM; DUR=80
n=int(SR*DUR); L=np.zeros(n); R=np.zeros(n)
t_all=np.arange(n)/SR
def note(f,start,length,amp,pan=0.5,bright=3):
    i=int(start*SR); m=min(int(length*SR),n-i)
    if m<=0: return
    t=np.arange(m)/SR
    env=np.minimum(1,t/0.01)*np.exp(-t*2.2)
    s=sum((0.6**h)*np.sin(2*np.pi*f*(h+1)*t) for h in range(bright))
    s*=env*amp
    L[i:i+m]+=s*(1-pan); R[i:i+m]+=s*pan
def midi(m): return 440*2**((m-69)/12)
prog=[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,65]]  # Am7 Fmaj7 Cmaj7 G7
bar=4*beat; t=0; k=0
while t<DUR:
    ch=prog[k%4]
    for j in range(2):  # two bars per chord
        tb=t+j*bar
        for q,m in enumerate(ch): note(midi(m),tb+q*0.02,bar*0.95,0.055,0.35+0.1*q,3)
        note(midi(ch[0]-12),tb,bar*0.9,0.09,0.5,2)
        # melody pentatonic sparse
        rng=np.random.default_rng(int(tb*10))
        for b in [1.5,2.5,3.0]:
            if rng.random()<0.55: note(midi(rng.choice([69,72,74,76,79])),tb+b*beat,beat*1.5,0.035,0.65,2)
    t+=2*bar; k+=1
# drums
for b in range(int(DUR/beat)):
    tb=b*beat; i=int(tb*SR)
    if b%2==0:  # kick on 1,3
        m=int(0.25*SR); tt=np.arange(m)/SR; f=55+60*np.exp(-tt*30)
        s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*12)*0.32
        if i+m<n: L[i:i+m]+=s; R[i:i+m]+=s
    else:  # soft snare/rim
        m=int(0.12*SR); s=np.random.default_rng(b).normal(0,1,m)*np.exp(-np.arange(m)/SR*35)*0.07
        if i+m<n: L[i:i+m]+=s; R[i:i+m]+=s
    for h in (0,0.5):
        j=int((tb+h*beat)*SR); m=int(0.04*SR); s=np.random.default_rng(b*7).normal(0,1,m)*np.exp(-np.arange(m)/SR*120)*0.025
        if j+m<n: L[j:j+m]+=s*0.8; R[j:j+m]+=s
# vinyl crackle + lowpass-ish smoothing
cr=np.random.default_rng(1).normal(0,0.004,n); L+=cr; R+=cr
x=np.stack([L,R],1)
k=np.ones(6)/6; x=np.stack([np.convolve(x[:,c],k,'same') for c in (0,1)],1)
fade=np.ones(n); fi=int(1.5*SR); fade[:fi]=np.linspace(0,1,fi); fade[-int(3*SR):]=np.linspace(1,0,int(3*SR)); x*=fade[:,None]
x/=np.abs(x).max()*1.12
w=wave.open(__import__('sys').argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
