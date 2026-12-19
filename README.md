# shorts-curiosidades

Shorts de curiosidades para YouTube, hechos con [Remotion](https://www.remotion.dev).

## Vídeos

Los MP4 finales (1080×1920, con voz en off, música y efectos) están en [`videos/`](videos/):

| Archivo | Tema | Duración |
|---|---|---|
| `Short-01-Espacio.mp4` | 3 datos sobre el espacio | 39,8 s |
| `Short-02-Animales.mp4` | 3 datos sobre animales | 36,4 s |
| `Short-03-Cuerpo.mp4` | 3 datos sobre tu cuerpo | 34,0 s |

## Proyecto

- `src/scenes/`: escenas reutilizables (gancho, dato, cierre, fondo y barra de progreso).
- `src/shorts/`: los tres Shorts. **Se generan** con `scripts/build-shorts.py`.
- `scripts/build-shorts.py`: guion de la narración y textos en pantalla. Genera la voz con [Piper](https://github.com/rhasspy/piper) (voz `es_ES-davefx-medium`), calcula los tiempos y reescribe `src/shorts/`.
- `scripts/generate-audio.py`: música y efectos de sonido sintetizados desde cero (sin derechos de terceros).
- `public/audio/`: audio generado por los scripts.

## Uso

```bash
npm install
npm run dev   # abre Remotion Studio
```

Para exportar un Short:

```bash
npx remotion render Short-01-Espacio out/Short-01-Espacio.mp4
```

Para cambiar textos o voz, edita `scripts/build-shorts.py` y ejecútalo con las variables `PIPER` (ruta al ejecutable de `piper`, de `pip install piper-tts`) y `PIPER_MODEL` (ruta al modelo `.onnx` de la voz).
