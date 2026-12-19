#!/usr/bin/env bash
# Renderiza un Short y lo sube a su propia rama video/<id> para que tenga una
# URL pública (la que se pasa a Metricool). Imprime esa URL al final.
#
# Uso: scripts/publish-video.sh 004-oceano
set -euo pipefail
cd "$(dirname "$0")/.."
id="$1"
repo="dennistor26-sys/shorts-curiosidades"
mkdir -p out

browser=()
for c in /opt/pw-browsers/chromium-*/chrome-linux64/chrome; do
  [ -x "$c" ] && browser=(--browser-executable="$c") && break
done

npx remotion render "Short-$id" "out/$id.mp4" "${browser[@]}" --log=error

# Comprobaciones básicas: duración entre 15 y 59 s y audio presente.
dur=$(npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$id.mp4" 2>/dev/null | tail -1)
streams=$(npx remotion ffprobe -v error -show_entries stream=codec_type -of csv=p=0 "out/$id.mp4" 2>/dev/null | tr '\n' ' ')
echo "Duración: ${dur}s · pistas: ${streams}"
python3 -c "import sys; d=float('$dur'); sys.exit(0 if 15 <= d <= 59 else 1)" || { echo "Duración fuera de rango"; exit 1; }
[[ "$streams" == *audio* ]] || { echo "Falta la pista de audio"; exit 1; }

tmp=$(mktemp -d)
git -C "$tmp" init -q -b "video/$id"
cp "out/$id.mp4" "$tmp/"
git -C "$tmp" add "$id.mp4"
git -C "$tmp" -c user.name="dennistor26-sys" -c user.email="dennistor26-sys@users.noreply.github.com" commit -q -m "Vídeo $id"
git -C "$tmp" push -q --force "https://github.com/$repo" "HEAD:refs/heads/video/$id"
rm -rf "$tmp"

url="https://raw.githubusercontent.com/$repo/video/$id/$id.mp4"
size=$(curl -sSL -o /dev/null -w '%{size_download}' "$url")
[ "$size" = "$(stat -c %s "out/$id.mp4")" ] || { echo "La URL pública no coincide con el archivo"; exit 1; }
echo "URL: $url"
