"""Cold howling wind, synthesized: python wind.py out.wav (needs numpy). Filtered noise whose centre pitch and strength drift like gusts."""
import sys, wave, numpy as np
R, L, N = 48000, 44, 4096; H = N // 4; g = np.random.default_rng(7); n = R * L; out = np.zeros((n + N, 2)); w = np.hanning(N); f = np.fft.rfftfreq(N, 1 / R) + 1
for i in range(n // H):
    t = i * H / R; gust = .5 + .28 * np.sin(t * .83) + .22 * np.sin(t * 1.9 + 1.3); c = 330 + 430 * gust + 60 * np.sin(t * 3.1)
    band = lambda c, q: np.exp(-(np.log2(f / c) * q) ** 2)
    shape = band(c, 3.2) * (.35 + gust) + .5 * band(c * 2.02, 9) * gust ** 2 + .28 * band(c * 1.33, 11) * gust + .5 * band(110, 1.6) + .05 * band(3800, 1.3) * gust ** 2
    a = np.random.default_rng(i + 99).standard_normal((N, 2)); a[:, 1] = .55 * a[:, 0] + .83 * a[:, 1]
    out[i * H:i * H + N] += np.fft.irfft(np.fft.rfft(a * w[:, None], axis=0) * (shape / np.sqrt(f / 200 + .3))[:, None], N, axis=0) * w[:, None]
o = out[:n]; e = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (R * .5))[:, None]; o = o / np.abs(o).max() * .85 * e
with wave.open(sys.argv[1], "wb") as W: W.setnchannels(2); W.setsampwidth(2); W.setframerate(R); W.writeframes((o * 32767).astype("<i2").tobytes())
