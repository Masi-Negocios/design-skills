#!/bin/zsh
# pr.sh <arquivo.jsx | -e 'codigo'> : roda ExtendScript no Premiere aberto pela ponte (painel com.exemplo.ponte, porta 47823)
if [ "$1" = "-e" ]; then curl -s -m 600 --data-binary "$2" http://127.0.0.1:47823/; else curl -s -m 600 --data-binary @"$1" http://127.0.0.1:47823/; fi; echo
