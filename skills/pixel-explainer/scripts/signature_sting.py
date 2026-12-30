"""Synthesize the channel's original sound logo -> signature_sting.wav (warm 3-note bell + soft low hum, ~1.8 s).
Used at the outro of every "Chuyện nhà Lan & Hùng" episode. Usage: python3 signature_sting.py out.wav"""
import sys, wave, numpy as np
SR = 48000; T = 1.8; t = np.arange(int(SR * T)) / SR; x = np.zeros_like(t)
def bell(f, start, amp):
    tt = np.clip(t - start, 0, None); on = (t >= start).astype(float)
    env = on * np.exp(-tt * 3.2) * np.minimum(1, tt * 200)
    return amp * env * (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2.01 * f * tt) + 0.12 * np.sin(2 * np.pi * 3.02 * f * tt))
for f, s, a in [(783.99, 0.00, 0.30), (987.77, 0.16, 0.28), (1174.66, 0.32, 0.30), (1567.98, 0.50, 0.16)]: x += bell(f, s, a)
hum = np.sin(2 * np.pi * 196 * t) * np.exp(-t * 1.6) * np.minimum(1, t * 8) * 0.18; x += hum
x *= np.minimum(1, (T - t) * 3); x /= np.max(np.abs(x)) * 1.25
st = np.stack([x, np.roll(x, 240) * 0.92], 1)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok")
