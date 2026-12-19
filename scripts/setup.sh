#!/usr/bin/env bash
# Prepara todo lo necesario para generar Shorts en una máquina nueva:
# dependencias de Node, entorno de Python con Piper y el modelo de voz.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d node_modules ] || npm ci --no-audit --no-fund --loglevel=error

if [ ! -x .venv/bin/python ]; then
  python3 -m venv .venv
  .venv/bin/pip install -q --disable-pip-version-check piper-tts numpy
fi

if [ ! -f .voices/es_ES-davefx-medium.onnx ]; then
  mkdir -p .voices
  tmp=$(mktemp -d)
  curl -sSfL -o "$tmp/voice.tar.bz2" \
    https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-es_ES-davefx-medium.tar.bz2
  tar -xjf "$tmp/voice.tar.bz2" -C "$tmp"
  cp "$tmp"/vits-piper-es_ES-davefx-medium/es_ES-davefx-medium.onnx* .voices/
  rm -rf "$tmp"
fi
echo "Listo."
