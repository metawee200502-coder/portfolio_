"""Synthesises the Midnight Radio loop from scratch (no samples). Run: python make-radio-loop.py out.wav"""
import sys, wave
import numpy as np

SR, BEAT = 44100, 60 / 66
rng = np.random.default_rng(11)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
BARS = [(38, [53, 57, 60, 64]), (43, [53, 57, 59, 64]), (36, [52, 55, 59, 62]), (45, [52, 55, 60, 64]),
        (38, [53, 57, 60, 65]), (43, [53, 56, 59, 64]), (36, [52, 55, 59, 62]), (33, [55, 59, 61, 64])]
MELODY = {0: [(2, 76), (3, 74)], 1: [(1.5, 71)], 2: [(2, 74), (3.5, 79)], 4: [(1, 72), (2.5, 77)], 5: [(2, 76)], 6: [(1.5, 71), (3, 67)]}
total = int(len(BARS) * 2 * 4 * BEAT * SR)
mix = np.zeros((total, 2))

def add(sig, at, pan, gain):
    idx = (int(at * SR) + np.arange(len(sig))) % total  # tails wrap, so the loop is seamless
    np.add.at(mix[:, 0], idx, sig * gain * np.cos(pan * np.pi / 2))
    np.add.at(mix[:, 1], idx, sig * gain * np.sin(pan * np.pi / 2))

def keys(m, dur, bright=1.0):
    t = np.arange(int((dur + 2.2) * SR)) / SR
    f = hz(m)
    mod = np.sin(2 * np.pi * f * t) * 1.1 * bright * np.exp(-t * 2.4) + 0.25 * np.sin(2 * np.pi * f * 14 * t) * np.exp(-t * 16)
    env = np.minimum(t / 0.012, 1) * np.exp(-t * 0.85) * np.clip((dur + 2.2 - t) / 1.6, 0, 1)
    return np.sin(2 * np.pi * f * t + mod) * env * (1 + 0.12 * np.sin(2 * np.pi * 4.6 * t))

def bass(m, dur):
    t = np.arange(int(dur * SR)) / SR
    return (np.sin(2 * np.pi * hz(m) * t) + 0.18 * np.sin(4 * np.pi * hz(m) * t)) * np.minimum(t / 0.03, 1) * np.exp(-t * 0.7) * np.clip((dur - t) / 0.2, 0, 1)

for rep in range(2):
    for b, (root, chord) in enumerate(BARS):
        start = (rep * len(BARS) + b) * 4 * BEAT
        for i, n in enumerate(chord):
            add(keys(n, 3.2 * BEAT), start + i * 0.035 + rng.uniform(0, 0.012), 0.35 + 0.1 * i, 0.15)
            add(keys(n, 0.9 * BEAT, 0.6), start + 2.5 * BEAT + i * 0.02, 0.6 - 0.07 * i, 0.06)
        add(bass(root, 2.4 * BEAT), start, 0.5, 0.3)
        add(bass(root + 7, 1.2 * BEAT), start + 2.5 * BEAT, 0.5, 0.18)
        if rep or b % 4 == 2:
            for beat, n in MELODY.get(b, []):
                add(keys(n, 1.4 * BEAT, 0.8), start + beat * BEAT, 0.64, 0.11)

spec = np.fft.rfft(mix, axis=0)
f = np.fft.rfftfreq(total, 1 / SR)[:, None]
mix = np.fft.irfft(spec / (1 + (f / 3400) ** 4) ** 0.5, total, axis=0)
hiss = np.fft.irfft(np.fft.rfft(rng.normal(size=(total, 2)), axis=0) * (f > 500) / (1 + (f / 2600) ** 2), total, axis=0)
mix += hiss / np.abs(hiss).max() * 0.012
for at in rng.integers(0, total - 200, 260):
    mix[at:at + 60] += (rng.normal(size=(60, 1)) * np.exp(-np.arange(60) / 9)[:, None]) * rng.uniform(0.004, 0.03)
mix = np.tanh(mix / np.abs(mix).max() * 1.15) * 0.72
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
