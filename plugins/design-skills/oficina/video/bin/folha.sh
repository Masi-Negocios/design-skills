#!/bin/zsh
# folha.sh <proj> "t1,t2,..." — espia os instantes e junta numa tira só
cd "$(dirname $0)/.."
mkdir -p $1/espiadas
node bin/render4.mjs $1 --espiar $2 >/dev/null 2>$1/espiadas/erros.txt
cd $1/espiadas
ins=(); n=0
for t in ${(s:,:)2}; do ins+=(-i "t$(printf %.2f $t).jpg"); n=$((n+1)); done
ffmpeg -v error -y $ins -filter_complex "hstack=$n,scale=$((n*270)):-1" folha.jpg
cat erros.txt | head -5
