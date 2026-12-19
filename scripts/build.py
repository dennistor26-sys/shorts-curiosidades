"""Convierte un guion de content/<id>.json en un Short listo para renderizar.

Para cada guion:
  1. Sintetiza la voz de cada escena con Piper.
  2. Estima cuándo se dice cada palabra (para los subtítulos palabra a palabra).
  3. Calcula la duración de cada escena y del vídeo.
  4. Genera una música original para ese vídeo.
  5. Escribe src/data/<id>.json y regenera src/data/index.ts.

Uso (con el entorno de scripts/setup.sh):
  .venv/bin/python scripts/build.py content/004-oceano.json [...]
  .venv/bin/python scripts/build.py --all
"""
import json
import re
import sys
import wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import synth  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
MODEL = ROOT / '.voices' / 'es_ES-davefx-medium.onnx'
GEN = ROOT / 'public' / 'generated'
DATA = ROOT / 'src' / 'data'
FPS = 30
TRANSITION = 8
LENGTH_SCALE = 0.88  # <1 = más rápido, ritmo de Short
VOICE_VOLUME = 0.75

_voice = None


def voice():
    global _voice
    if _voice is None:
        from piper import PiperVoice
        _voice = PiperVoice.load(str(MODEL))
    return _voice


def synthesize(text, path):
    from piper import SynthesisConfig
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), 'wb') as w:
        voice().synthesize_wav(text, w, syn_config=SynthesisConfig(length_scale=LENGTH_SCALE))
    with wave.open(str(path)) as w:
        sr = w.getframerate()
        samples = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2') / 32768
    return samples, sr


def phoneme_count(word):
    ph = voice().phonemize(word)
    n = sum(1 for sent in ph for p in sent if p not in ('ˈ', 'ˌ', ' ', '.', ',', '?', '!', '¿', '¡'))
    return max(n, 1)


def word_timings(text, samples, sr):
    """Devuelve [(palabra, inicio_s, fin_s)] estimado a partir de la energía del audio."""
    words = text.split()
    hop = int(sr * 0.01)
    rms = np.array([np.sqrt(np.mean(samples[i:i + hop] ** 2)) for i in range(0, len(samples) - hop, hop)])
    thr = max(rms.max() * 0.06, 1e-4)
    voiced = rms > thr
    idx = np.where(voiced)[0]
    if len(idx) == 0:
        return [(w, 0.0, len(samples) / sr) for w in words]
    start, end = idx[0], idx[-1] + 1

    # Pausas internas de al menos 120 ms.
    pauses, i = [], start
    while i < end:
        if not voiced[i]:
            j = i
            while j < end and not voiced[j]:
                j += 1
            if j - i >= 12:
                pauses.append((i, j))
            i = j
        else:
            i += 1

    # Grupos de palabras separados por puntuación.
    groups, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r'[,.;:?!…]$', w):
            groups.append(cur)
            cur = []
    if cur:
        groups.append(cur)

    if len(pauses) == len(groups) - 1:
        bounds, s = [], start
        for (p0, p1) in pauses:
            bounds.append((s, p0))
            s = p1
        bounds.append((s, end))
    else:
        bounds = None

    weights = [phoneme_count(w) for w in words]
    out = []
    if bounds:
        k = 0
        for g, (s, e) in zip(groups, bounds):
            gw = weights[k:k + len(g)]
            tot = sum(gw)
            t = s
            for w, wt in zip(g, gw):
                d = (e - s) * wt / tot
                out.append((w, t * 0.01, (t + d) * 0.01))
                t += d
            k += len(g)
    else:
        tot = sum(weights)
        t = start
        for w, wt in zip(words, weights):
            d = (end - start) * wt / tot
            out.append((w, t * 0.01, (t + d) * 0.01))
            t += d
    return out


def frames(sec):
    return int(round(sec * FPS))


def voice_clip(text, name, vid, offset):
    path = GEN / vid / f'{name}.wav'
    samples, sr = synthesize(text, path)
    dur = len(samples) / sr
    words = [{'text': w, 'start': offset + frames(s), 'end': offset + frames(e)}
             for (w, s, e) in word_timings(text, samples, sr)]
    return {'src': f'generated/{vid}/{name}.wav', 'from': offset,
            'durationInFrames': frames(dur) + 1, 'words': words}, frames(dur)


def display_words(display, spoken_words):
    """Asigna a cada palabra del texto en pantalla el tiempo de la palabra hablada equivalente."""
    disp = display.split(" ")
    n, m = len(disp), len(spoken_words)
    out = []
    for i, w in enumerate(disp):
        a = min(m - 1, i * m // n)
        b = max(a, min(m - 1, -(-(i + 1) * m // n) - 1))
        out.append({'text': w, 'start': spoken_words[a]['start'], 'end': spoken_words[b]['end']})
    return out


def build(content_path):
    c = json.loads(Path(content_path).read_text())
    vid = c['id']
    scenes, sfx = [], []
    lead = 3

    # Gancho
    hv, d = voice_clip(c['hook']['say'], 'hook', vid, lead)
    dur = max(frames(2.2), lead + d + 8)
    scenes.append({'type': 'hook', 'durationInFrames': dur, 'emoji': c['hook']['emoji'],
                   'kicker': c['hook']['kicker'], 'title': c['hook']['title'], 'voice': hv})

    for i, f in enumerate(c['facts'], 1):
        say_h = f.get('sayHeadline', f['headline'])
        say_d = f.get('sayDetail', f['detail'])
        h, dh = voice_clip(say_h, f'f{i}a', vid, lead + 4)
        detail_from = lead + 4 + dh + 5
        dv, dd = voice_clip(say_d, f'f{i}b', vid, detail_from)
        dur = detail_from + dd + 12
        scenes.append({'type': 'fact', 'n': i, 'durationInFrames': dur, 'emoji': f['emoji'],
                       'headline': display_words(f['headline'], h['words']),
                       'detail': display_words(f['detail'], dv['words']),
                       'detailFrom': detail_from, 'voices': [h, dv]})

    cv, dc = voice_clip(c['cta']['say'], 'cta', vid, lead)
    dur = lead + dc + 30
    scenes.append({'type': 'cta', 'durationInFrames': dur, 'question': c['cta']['question'],
                   'voice': cv})

    starts, t = [], 0
    for k, s in enumerate(scenes):
        starts.append(t)
        t += s['durationInFrames'] - (TRANSITION if k < len(scenes) - 1 else 0)
    total = t

    for k in range(1, len(scenes)):
        sfx.append({'src': 'generated/sfx/whoosh.wav', 'from': max(0, starts[k] - 8), 'volume': 0.35})
    sfx.append({'src': 'generated/sfx/boom.wav', 'from': 0, 'volume': 0.5})
    for k in range(1, len(scenes) - 1):
        sfx.append({'src': 'generated/sfx/pop.wav', 'from': starts[k] + 3, 'volume': 0.5})
        sfx.append({'src': 'generated/sfx/pop.wav', 'from': starts[k] + scenes[k]['detailFrom'], 'volume': 0.3})
    sfx.append({'src': 'generated/sfx/riser.wav', 'from': max(0, starts[-1] - 24), 'volume': 0.25})
    sfx.append({'src': 'generated/sfx/ding.wav', 'from': starts[-1] + 20, 'volume': 0.45})

    synth.music(GEN / vid / 'music.wav', total / FPS + 0.5, vid)

    data = {'id': vid, 'accent': c['accent'], 'accent2': c['accent2'], 'fps': FPS,
            'transition': TRANSITION, 'durationInFrames': total, 'voiceVolume': VOICE_VOLUME,
            'music': f'generated/{vid}/music.wav', 'scenes': scenes, 'sfx': sfx}
    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / f'{vid}.json').write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
    print(f'{vid}: {total} fotogramas ({total / FPS:.1f} s)')


def write_index():
    files = sorted(DATA.glob('*.json'))
    lines = ['// Archivo generado por scripts/build.py. No lo edites a mano.']
    names = []
    for i, f in enumerate(files):
        names.append(f'd{i}')
        lines.append(f"import d{i} from './{f.name}';")
    lines.append("import type {ShortData} from '../curiosity/types';")
    lines.append('')
    lines.append(f"export const shorts: ShortData[] = [{', '.join(names)}] as ShortData[];")
    (DATA / 'index.ts').write_text('\n'.join(lines) + '\n')


if __name__ == '__main__':
    if not (GEN / 'sfx' / 'whoosh.wav').exists():
        synth.write_sfx(GEN / 'sfx')
    args = sys.argv[1:]
    paths = sorted((ROOT / 'content').glob('*.json')) if args == ['--all'] else args
    for p in paths:
        build(p)
    write_index()
