"""Genera la voz en off, ajusta los tiempos y escribe los Shorts.

Para cada Short:
  1. Sintetiza la narración de cada escena con Piper (voz es_ES-davefx-medium).
  2. Calcula la duración de cada escena según lo que tarda la voz.
  3. Regenera la música con la duración total.
  4. Escribe src/shorts/<Short>.tsx y actualiza la duración en src/Root.tsx.

Uso:
  PIPER=/ruta/a/piper PIPER_MODEL=/ruta/a/es_ES-davefx-medium.onnx \
    python3 scripts/build-shorts.py

Aviso: sobrescribe src/shorts/*.tsx. Los cambios hechos en Studio a esos
archivos se pierden si vuelves a ejecutarlo; edita los textos aquí.
"""
import json
import math
import os
import re
import subprocess
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / 'public' / 'audio' / 'voz'
VOICE_DIR.mkdir(parents=True, exist_ok=True)
PIPER = os.environ['PIPER']
MODEL = os.environ['PIPER_MODEL']
FPS = 30
TRANSITION = 15  # fotogramas de cada transición
LENGTH_SCALE = '0.92'  # <1 = habla un poco más rápido (ritmo de Short)

# Cada dato: (texto en pantalla, explicación en pantalla, voz titular, voz explicación)
SHORTS = [
    {
        'key': 'espacio', 'comp': 'ShortEspacio', 'id': 'Short-01-Espacio',
        'accent': '#7c5cff', 'transition': 'fade',
        'title': 'el espacio', 'subtitle': 'que te van a volar la cabeza',
        'hook_voice': 'Tres datos sobre el espacio que te van a volar la cabeza.',
        'facts': [
            ('Un día en Venus dura más que su año',
             'Venus tarda 243 días en girar sobre sí mismo, pero solo 225 en dar la vuelta al Sol.',
             'Número uno. Un día en Venus dura más que su año.',
             'Venus tarda doscientos cuarenta y tres días en girar sobre sí mismo, pero solo doscientos veinticinco en dar la vuelta al Sol.'),
            ('La luz del Sol que ves salió hace 8\u00a0minutos',
             'Viaja a casi 300.000 km por segundo y aun así tarda unos 8 minutos y 20 segundos en llegar.',
             'Número dos. La luz del Sol que ves salió hace ocho minutos.',
             'Viaja a casi trescientos mil kilómetros por segundo, y aun así tarda unos ocho minutos y veinte segundos en llegar.'),
            ('En el espacio no se oye nada',
             'El sonido necesita aire o materia para viajar. En el vacío, una explosión sería totalmente silenciosa.',
             'Número tres. En el espacio no se oye nada.',
             'El sonido necesita aire o materia para viajar. En el vacío, una explosión sería totalmente silenciosa.'),
        ],
        'question': '¿Cuál no sabías?',
        'cta_voice': '¿Cuál no sabías? Déjamelo en los comentarios, y suscríbete para una curiosidad nueva cada día.',
    },
    {
        'key': 'animales', 'comp': 'ShortAnimales', 'id': 'Short-02-Animales',
        'accent': '#22d3a6', 'transition': 'slide',
        'title': 'animales', 'subtitle': 'que parecen inventados (pero son reales)',
        'hook_voice': 'Tres datos sobre animales que parecen inventados, pero son reales.',
        'facts': [
            ('Los pulpos tienen tres corazones',
             'Dos bombean sangre a las branquias y el tercero al resto del cuerpo. Y su sangre es azul.',
             'Número uno. Los pulpos tienen tres corazones.',
             'Dos bombean sangre a las branquias, y el tercero al resto del cuerpo. Y además, su sangre es azul.'),
            ('Las nutrias marinas duermen de la mano',
             'Se agarran entre ellas mientras flotan para que la corriente no las separe.',
             'Número dos. Las nutrias marinas duermen de la mano.',
             'Se agarran entre ellas mientras flotan, para que la corriente no las separe.'),
            ('Los flamencos no nacen rosas',
             'Nacen grises. El color rosa viene de los pigmentos de las algas y los crustáceos que comen.',
             'Número tres. Los flamencos no nacen rosas.',
             'Nacen grises. El color rosa viene de los pigmentos de las algas y los crustáceos que comen.'),
        ],
        'question': '¿Cuál te sorprendió más?',
        'cta_voice': '¿Cuál te sorprendió más? Cuéntamelo en los comentarios, y suscríbete para más curiosidades.',
    },
    {
        'key': 'cuerpo', 'comp': 'ShortCuerpo', 'id': 'Short-03-Cuerpo',
        'accent': '#ffb020', 'transition': 'fade',
        'title': 'tu cuerpo', 'subtitle': 'que nadie te contó en el colegio',
        'hook_voice': 'Tres datos sobre tu cuerpo que nadie te contó en el colegio.',
        'facts': [
            ('Naces con unos 300 huesos',
             'Muchos se van fusionando al crecer. De adulto te quedan 206.',
             'Número uno. Naces con unos trescientos huesos.',
             'Muchos se van fusionando al crecer. De adulto, te quedan doscientos seis.'),
            ('Por la mañana eres más alto',
             'Durante el día los discos de la columna se comprimen. Puedes perder hasta un centímetro.',
             'Número dos. Por la mañana eres más alto.',
             'Durante el día, los discos de la columna se comprimen. Puedes perder hasta un centímetro.'),
            ('Tu hueso más pequeño mide 3\u00a0mm',
             'Es el estribo, está dentro del oído y ayuda a transmitir el sonido.',
             'Número tres. Tu hueso más pequeño mide tres milímetros.',
             'Es el estribo. Está dentro del oído, y ayuda a transmitir el sonido.'),
        ],
        'question': '¿Lo sabías?',
        'cta_voice': '¿Lo sabías? Escríbelo en los comentarios, y suscríbete para una curiosidad nueva cada día.',
    },
]


def tts(text, name):
    path = VOICE_DIR / f'{name}.wav'
    subprocess.run(
        [PIPER, '-m', MODEL, '--length-scale', LENGTH_SCALE, '-f', str(path)],
        input=text.encode(), check=True, capture_output=True,
    )
    with wave.open(str(path)) as w:
        return w.getnframes() / w.getframerate()


def frames(sec):
    return int(math.ceil(sec * FPS))


def esc(s):
    return s.replace('"', '&quot;')


SCENE_STYLE = """style={{
						flexDirection: 'column',
						justifyContent: 'center',
						alignItems: 'center',
						padding: '120px 90px',
					}}"""


def build(short):
    k = short['key']
    lead = frames(0.25)  # silencio antes de que hable la voz
    scenes = []  # (nombre, duración, jsx, [audios relativos (nombre, archivo, from)])

    d = tts(short['hook_voice'], f'{k}-gancho')
    dur = max(frames(3.0), lead + frames(d) + frames(0.5))
    scenes.append(('Gancho', dur, f"""<HookScene
					name="Gancho"
					kicker="3 datos sobre"
					title="{esc(short['title'])}"
					subtitle="{esc(short['subtitle'])}"
					accent="{short['accent']}"
					{SCENE_STYLE}
				/>""", [('Voz gancho', f'{k}-gancho', lead)]))

    for i, (head, detail, v_head, v_detail) in enumerate(short['facts'], 1):
        dh = tts(v_head, f'{k}-dato{i}-a')
        dd = tts(v_detail, f'{k}-dato{i}-b')
        detail_from = lead + frames(dh) + frames(0.3)
        dur = detail_from + frames(dd) + frames(0.9)
        scenes.append((f'Dato {i}', dur, f"""<FactScene
					name="Dato {i}"
					number="#{i}"
					headline="{esc(head)}"
					detail="{esc(detail)}"
					accent="{short['accent']}"
					detailFrom={{{detail_from}}}
					{SCENE_STYLE}
				/>""", [(f'Voz dato {i}', f'{k}-dato{i}-a', lead),
				        (f'Voz explicación {i}', f'{k}-dato{i}-b', detail_from)]))

    d = tts(short['cta_voice'], f'{k}-cierre')
    dur = max(frames(4.0), lead + frames(d) + frames(1.2))
    scenes.append(('Cierre', dur, f"""<CtaScene
					name="Cierre"
					question="{esc(short['question'])}"
					accent="{short['accent']}"
					{SCENE_STYLE}
				/>""", [('Voz cierre', f'{k}-cierre', lead)]))

    # Inicio absoluto de cada escena (las transiciones se solapan).
    starts, t = [], 0
    for idx, (_, dur, _, _) in enumerate(scenes):
        starts.append(t)
        t += dur - (TRANSITION if idx < len(scenes) - 1 else 0)
    total = t

    pres = 'fade()' if short['transition'] == 'fade' else "slide({direction: 'from-right'})"
    seq = []
    for idx, (name, dur, jsx, _) in enumerate(scenes):
        if idx:
            seq.append(f"""			<TransitionSeries.Transition
				presentation={{{pres}}}
				timing={{linearTiming({{durationInFrames: {TRANSITION}}})}}
			/>""")
        seq.append(f"""			<TransitionSeries.Sequence name="{name}" durationInFrames={{{dur}}}>
				{jsx}
			</TransitionSeries.Sequence>""")

    voices = []
    for idx, (_, _, _, auds) in enumerate(scenes):
        for (aname, file, rel) in auds:
            voices.append(f"""				<Audio name="{aname}" src={{staticFile('audio/voz/{file}.wav')}} from={{{starts[idx] + rel}}} volume={{0.72}} />""")

    whooshes = [f"""				<Audio name="Whoosh {i}" src={{staticFile('audio/whoosh.wav')}} from={{{starts[i] - 10}}} volume={{0.4}} />""" for i in range(1, len(scenes))]
    pops = [f"""				<Audio name="Pop título" src={{staticFile('audio/pop.wav')}} from={{{8}}} volume={{0.5}} />"""]
    pops += [f"""				<Audio name="Pop dato {i}" src={{staticFile('audio/pop.wav')}} from={{{starts[i] + 6}}} volume={{0.5}} />""" for i in range(1, 4)]
    pops.append(f"""				<Audio name="Ding suscribirse" src={{staticFile('audio/ding.wav')}} from={{{starts[4] + 24}}} volume={{0.5}} />""")

    imp = 'fade' if short['transition'] == 'fade' else 'slide'
    src = f"""// Archivo generado por scripts/build-shorts.py. Edita los textos allí.
import {{Audio}} from '@remotion/media';
import {{linearTiming, TransitionSeries}} from '@remotion/transitions';
import {{{imp}}} from '@remotion/transitions/{imp}';
import {{staticFile, Track}} from 'remotion';
import {{Background}} from '../scenes/Background';
import {{CtaScene}} from '../scenes/CtaScene';
import {{FactScene}} from '../scenes/FactScene';
import {{HookScene}} from '../scenes/HookScene';
import {{ProgressBar}} from '../scenes/ProgressBar';

export const {short['comp']} = () => {{
	return (
		<>
			<Background accent="{short['accent']}" />
			<TransitionSeries>
{chr(10).join(seq)}
			</TransitionSeries>
			<Track name="Voz">
{chr(10).join(voices)}
			</Track>
			<Track name="Música">
				<Audio
					name="Música de fondo"
					src={{staticFile('audio/music-{k}.wav')}}
					volume={{0.18}}
				/>
			</Track>
			<Track name="Transiciones">
{chr(10).join(whooshes)}
			</Track>
			<Track name="Efectos">
{chr(10).join(pops)}
			</Track>
			<ProgressBar accent="{short['accent']}" />
		</>
	);
}};
"""
    (ROOT / 'src' / 'shorts' / f"{short['comp']}.tsx").write_text(src)

    root = (ROOT / 'src' / 'Root.tsx').read_text()
    root = re.sub(
        rf'(id="{short["id"]}"\s+component={{{short["comp"]}}}\s+durationInFrames={{)\d+(}})',
        rf'\g<1>{total}\g<2>', root)
    (ROOT / 'src' / 'Root.tsx').write_text(root)
    return total


totals = {s['key']: build(s) for s in SHORTS}
for k, v in totals.items():
    print(f'{k}: {v} fotogramas ({v / FPS:.1f} s)')
subprocess.run(
    ['python3', str(ROOT / 'scripts' / 'generate-audio.py'),
     json.dumps({k: v / FPS + 0.5 for k, v in totals.items()})],
    check=True)
