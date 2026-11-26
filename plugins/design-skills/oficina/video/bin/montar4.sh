#!/bin/zsh
# montar4.sh <proj> <saida.mp4> — quadros + voz (do cru cortado) + efeitos
cd "$(dirname $0)/.."
P=$1
mkdir -p $(dirname $2)
AUD=$P/cru-cortado.mp4
.venv/bin/python bin/som.py $P >/dev/null
ffmpeg -v error -y -framerate 30 -i $P/render/%05d.jpg -i $AUD -i $P/efeitos.wav \
  -filter_complex "[1:a]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6[voz];[2:a]volume=0.4[fx];[voz][fx]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]" \
  -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 21 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -profile:v high \
  -c:a aac -b:a 192k -movflags +faststart -shortest $2
ls -la $2
