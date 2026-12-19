"""Síntesis de música y efectos de sonido originales (sin samples de terceros)."""
import hashlib
import wave
from pathlib import Path

import numpy as np

SR = 44100


def write(path, x, peak=0.89):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype('<i2').tobytes())


def t_axis(sec):
    return np.arange(int(sec * SR)) / SR


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    # Filtro de un polo vectorizado con scipy-free lfilter equivalente.
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def saw(freq, t):
    return 2 * ((freq * t) % 1.0) - 1


# ---------- Efectos ----------

def whoosh(rng):
    t = t_axis(0.5)
    n = rng.standard_normal(len(t))
    env = np.sin(np.pi * np.clip(t / 0.5, 0, 1)) ** 2
    lo = lowpass(n, 700)
    hi = n - lowpass(n, 3000)
    return (lo * (1 - t / 0.5) + hi * (t / 0.5) * 0.6) * env


def pop():
    t = t_axis(0.22)
    f = 1100 * np.exp(-t * 20) + 200
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 24)


def boom():
    t = t_axis(0.9)
    f = 90 * np.exp(-t * 6) + 38
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5)
    click = np.random.default_rng(3).standard_normal(len(t)) * np.exp(-t * 90) * 0.4
    return body + click


def ding():
    t = t_axis(1.4)
    x = np.zeros_like(t)
    for mult, amp in [(1, 1.0), (2.76, 0.35), (5.4, 0.15)]:
        x += amp * np.sin(2 * np.pi * midi(88) * mult * t) * np.exp(-t * (2.5 + mult))
    return x * (1 - np.exp(-t * 400))


def riser():
    t = t_axis(0.8)
    f = 300 + 1500 * (t / 0.8) ** 2
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR)
    n = np.random.default_rng(5).standard_normal(len(t))
    return (tone * 0.4 + (n - lowpass(n, 2000)) * 0.3) * (t / 0.8) ** 2


def write_sfx(out_dir):
    rng = np.random.default_rng(7)
    out = Path(out_dir)
    write(out / 'whoosh.wav', whoosh(rng), 0.7)
    write(out / 'pop.wav', pop(), 0.8)
    write(out / 'boom.wav', boom(), 0.85)
    write(out / 'ding.wav', ding(), 0.7)
    write(out / 'riser.wav', riser(), 0.6)


# ---------- Música ----------

PROGRESSIONS = [
    [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],  # Am F C G
    [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]],  # C G Am F
    [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]],  # Dm Bb F C
    [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57]],  # Em C G D
    [[45, 48, 52], [53, 57, 60], [48, 52, 55], [52, 56, 59]],  # Am F C E
]


def music(path, duration, seed_text):
    h = int(hashlib.sha256(seed_text.encode()).hexdigest(), 16)
    progression = PROGRESSIONS[h % len(PROGRESSIONS)]
    bpm = 112 + (h // 7) % 16
    shift = (h // 131) % 5 - 2
    rng = np.random.default_rng(h % (2**32))

    total = int(duration * SR)
    out = np.zeros(total)
    beat = 60 / bpm
    bar = beat * 4
    for b in range(int(np.ceil(duration / bar))):
        chord = [n + shift for n in progression[b % len(progression)]]
        start = int(b * bar * SR)
        t = t_axis(bar)
        pad = sum(saw(midi(n) * d, t) for n in chord for d in (0.996, 1.004))
        pad = lowpass(pad, 1400) * 0.05
        pad *= np.minimum(1, t / 0.2) * np.minimum(1, (bar - t) / 0.2)
        bass = np.zeros_like(t)
        for k in range(8):
            tt = t - k * beat / 2
            m = tt >= 0
            bass[m] += np.sin(2 * np.pi * midi(chord[0] - 12) * tt[m]) * np.exp(-tt[m] * 6)
        bass *= 0.3
        arp = np.zeros_like(t)
        notes = chord + [chord[1] + 12, chord[2] + 12]
        for k in range(16):
            tt = t - k * beat / 4
            m = tt >= 0
            f = midi(notes[(k * 3) % len(notes)] + 12)
            arp[m] += (np.sin(2 * np.pi * f * tt[m]) + 0.3 * np.sin(4 * np.pi * f * tt[m])) * np.exp(-tt[m] * 14)
        arp *= 0.09
        seg = pad + bass + arp
        end = min(start + len(seg), total)
        out[start:end] += seg[: end - start]

    for k in range(int(duration / beat)):
        s = int(k * beat * SR)
        t = t_axis(0.3)
        f = 130 * np.exp(-t * 30) + 45
        kick = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10) * 0.6
        e = min(s + len(kick), total)
        out[s:e] += kick[: e - s]
        if k % 2 == 1:  # palmada en 2 y 4
            tc = t_axis(0.15)
            clap = rng.standard_normal(len(tc))
            clap = (clap - lowpass(clap, 1500)) * np.exp(-tc * 30) * 0.25
            e = min(s + len(clap), total)
            out[s:e] += clap[: e - s]
        hs = int((k + 0.5) * beat * SR)
        th = t_axis(0.05)
        hat = rng.standard_normal(len(th))
        hat = (hat - lowpass(hat, 7000)) * np.exp(-th * 80) * 0.12
        if hs < total:
            e = min(hs + len(hat), total)
            out[hs:e] += hat[: e - hs]

    t = np.arange(total) / SR
    out *= np.minimum(1, t / 0.2) * np.minimum(1, (duration - t) / 1.0)
    d = int(0.16 * SR)
    left, right = out.copy(), out.copy()
    right[d:] += out[:-d] * 0.22
    left[2 * d:] += out[: -2 * d] * 0.16
    write(path, np.stack([left, right], axis=1), 0.85)
