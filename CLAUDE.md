# shorts-curiosidades

Shorts de curiosidades en español para YouTube, generados con Remotion y publicados con Metricool.
El plan editorial está en `PLAN.md`: léelo antes de escribir guiones.

## Cómo está hecho

- `content/<id>.json`: guion de cada Short (fuente de verdad). `id` = número de 3 cifras + tema, p. ej. `004-oceano`.
- `scripts/setup.sh`: instala dependencias, Piper y la voz (`.venv`, `.voices`, ignorados por git).
- `scripts/build.py`: genera voz, tiempos palabra a palabra y música → `public/generated/` (ignorado) y `src/data/<id>.json`.
- `src/curiosity/`: plantilla visual (no editar para un vídeo concreto).
- `scripts/publish-video.sh <id>`: renderiza, comprueba y sube el MP4 a la rama `video/<id>`; imprime la URL pública.

## Formato de `content/<id>.json`

```json
{
  "id": "004-oceano",
  "accent": "#0ea5e9", "accent2": "#22d3ee",
  "hook": {"emoji": "🌊", "kicker": "3 datos del", "title": "océano", "say": "Frase hablada del gancho."},
  "facts": [
    {"emoji": "🐋", "headline": "Titular (máx. 8 palabras)", "detail": "Explicación (máx. 20 palabras).",
     "sayHeadline": "opcional: versión hablada si hay abreviaturas", "sayDetail": "opcional"}
  ],
  "cta": {"question": "¿Cuál no sabías?", "say": "¿Cuál no sabías? Comenta y suscríbete para más."},
  "youtube": {"title": "… #shorts", "description": "…", "tags": ["…"]},
  "sources": ["https://…"],
  "status": "draft | scheduled | published",
  "publishAt": "ISO 8601", "plannerUrl": "…"
}
```

Siempre 3 datos. Elige `accent`/`accent2` vivos y distintos de los últimos vídeos.

## Rutina diaria (2 Shorts)

1. `scripts/setup.sh`
2. Mira qué toca hoy en `PLAN.md` y qué datos ya se usaron en `content/*.json`.
3. Escribe 2 guiones nuevos con los siguientes números libres. Datos verdaderos y comprobados;
   si tienes búsqueda web, verifica cada dato y anota la fuente en `sources`.
4. `.venv/bin/python -I scripts/build.py content/<id>.json` para cada uno.
5. `npx tsc --noEmit` y `npx eslint src`.
6. Revisa 3 fotogramas de cada vídeo con `npx remotion still` (usa
   `--browser-executable=/opt/pw-browsers/chromium-*/chrome-linux64/chrome`): que el texto
   no se salga ni se solape.
7. `scripts/publish-video.sh <id>` para cada uno; guarda la URL.
8. Programa cada vídeo en Metricool (marca `9052212`, red `youtube`, `type: short`, `privacy: public`,
   `madeForKids: false`, `category: EDUCATION`, `isAiGeneratedContent: false`) a las 12:00 y 19:00
   `America/New_York` del día de hoy (si ya pasó la hora, el día siguiente).
9. Actualiza `status`, `publishAt` y `plannerUrl` en los guiones; commit y push a `main`
   (sin pull request).

Si un paso falla, no publiques ese vídeo: deja el guion en `draft` y explica el fallo en el resumen.
