# shorts-curiosidades

Shorts de curiosidades en español para YouTube, hechos con [Remotion](https://www.remotion.dev)
y publicados automáticamente con Metricool.

- **Plan de contenido:** [`PLAN.md`](PLAN.md)
- **Cómo funciona y rutina diaria:** [`CLAUDE.md`](CLAUDE.md)
- **Guiones:** [`content/`](content/)
- **Vídeos:** cada uno en su rama `video/<id>`, p. ej. `video/002-animales`.

## Uso rápido

```bash
scripts/setup.sh
.venv/bin/python -I scripts/build.py content/002-animales.json
npm run dev                          # vista previa en Remotion Studio
scripts/publish-video.sh 002-animales
```

Voz: [Piper](https://github.com/rhasspy/piper), modelo `es_ES-davefx-medium`.
Música y efectos: sintetizados desde cero en `scripts/synth.py` (sin derechos de terceros).
