"""Genera la música y los efectos de sonido originales de los Shorts.

Todo el audio se sintetiza aquí desde cero (sin samples de terceros), así que
no tiene problemas de derechos de autor. Uso: python3 scripts/generate-audio.py
"""
import wave
from pathlib import Path

import numpy as np

SR = 48000
OUT = Path(__file__).resolve().parent.parent / 'public' / 'audio'
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)


def write(name, x, peak=0.89):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    data = (x * 32767).astype('<i2')
    with wave.open(str(OUT / name), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


def t_axis(sec):
    return np.arange(int(sec * SR)) / SR


def lowpass(x, cutoff):
    # Filtro de un polo, suficiente para suavizar sintetizadores.
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


# ---------- Efectos de sonido ----------

def whoosh():
    t = t_axis(0.7)
    n = rng.standard_normal(len(t))
    env = np.sin(np.pi * np.clip(t / 0.7, 0, 1)) ** 2
    # Barrido: mezcla de ruido filtrado bajo y alto que cambia con el tiempo.
    lo = lowpass(n, 600)
    hi = n - lowpass(n, 2500)
    mix = lo * (1 - t / 0.7) + hi * (t / 0.7) * 0.6
    return mix * env


def pop():
    t = t_axis(0.25)
    f = 900 * np.exp(-t * 18) + 180
    phase = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(phase) * np.exp(-t * 22)


def ding():
    t = t_axis(1.6)
    x = np.zeros_like(t)
    for mult, amp in [(1, 1.0), (2.76, 0.35), (5.4, 0.15)]:
        x += amp * np.sin(2 * np.pi * midi(88) * mult * t) * np.exp(-t * (2.5 + mult))
    return x * (1 - np.exp(-t * 400))


write('whoosh.wav', whoosh(), 0.7)
write('pop.wav', pop(), 0.8)
write('ding.wav', ding(), 0.7)


# ---------- Música de fondo ----------

def saw(freq, t):
    return 2 * ((freq * t) % 1.0) - 1


def music(name, progression, bpm, root_shift, duration=27.0):
    t_total = int(duration * SR)
    out = np.zeros(t_total)
    beat = 60 / bpm
    bar = beat * 4
    n_bars = int(np.ceil(duration / bar))

    for b in range(n_bars):
        chord = [n + root_shift for n in progression[b % len(progression)]]
        start = int(b * bar * SR)
        t = t_axis(bar)
        # Pad: sierras desafinadas y filtradas.
        pad = sum(saw(midi(n) * d, t) for n in chord for d in (0.997, 1.003))
        pad = lowpass(pad, 1200) * 0.06
        pad *= np.minimum(1, t / 0.3) * np.minimum(1, (bar - t) / 0.3)
        # Bajo: seno en la fundamental, en cada pulso.
        bass = np.zeros_like(t)
        for k in range(4):
            tt = t - k * beat
            m = tt >= 0
            bass[m] += np.sin(2 * np.pi * midi(chord[0] - 12) * tt[m]) * np.exp(-tt[m] * 3)
        bass *= 0.35
        # Arpegio pluck en corcheas.
        arp = np.zeros_like(t)
        notes = chord + [chord[1] + 12]
        for k in range(8):
            tt = t - k * beat / 2
            m = tt >= 0
            f = midi(notes[k % len(notes)] + 12)
            arp[m] += (np.sin(2 * np.pi * f * tt[m]) + 0.3 * np.sin(4 * np.pi * f * tt[m])) * np.exp(-tt[m] * 9)
        arp *= 0.12
        seg = pad + bass + arp
        end = min(start + len(seg), t_total)
        out[start:end] += seg[: end - start]

    # Batería: bombo en cada pulso, hi-hat en contratiempo.
    n_beats = int(duration / beat)
    for k in range(n_beats):
        s = int(k * beat * SR)
        t = t_axis(0.35)
        f = 120 * np.exp(-t * 30) + 45
        kick = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * 0.55
        e = min(s + len(kick), t_total)
        out[s:e] += kick[: e - s]
        hs = int((k + 0.5) * beat * SR)
        th = t_axis(0.06)
        hat = rng.standard_normal(len(th))
        hat = (hat - lowpass(hat, 6000)) * np.exp(-th * 70) * 0.12
        e = min(hs + len(hat), t_total)
        if hs < t_total:
            out[hs:e] += hat[: e - hs]

    t = np.arange(t_total) / SR
    out *= np.minimum(1, t / 0.5) * np.minimum(1, (duration - t) / 2.0)
    # Pequeño eco estéreo para dar amplitud.
    d = int(0.18 * SR)
    left = out.copy()
    right = out.copy()
    right[d:] += out[:-d] * 0.25
    left[2 * d:] += out[: -2 * d] * 0.18
    write(name, np.stack([left, right], axis=1), 0.85)


# La duración de cada música la decide scripts/build-shorts.py según la voz.
import json, sys

durations = {'espacio': 27.0, 'animales': 27.0, 'cuerpo': 27.0}
if len(sys.argv) > 1:
    durations.update(json.loads(sys.argv[1]))

# Progresiones (notas MIDI). Cada Short tiene su propio carácter.
music('music-espacio.wav', [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], 100, 0, durations['espacio'])
music('music-animales.wav', [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]], 118, 2, durations['animales'])
music('music-cuerpo.wav', [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]], 108, 0, durations['cuerpo'])
print('Audio generado en', OUT)
