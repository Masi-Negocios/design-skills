#!/bin/zsh
# novo_projeto.sh <caminho.prproj> : salva e fecha o projeto aberto no Premiere e cria/abre outro (armadilha: com dois
# abertos o app.project continua o antigo)
D="${0:A:h}"
"$D/pr.sh" -e "for (var i = app.projects.numProjects - 1; i >= 0; i--) { app.projects[i].closeDocument(0, 0); } var f = new File('$1'); var ok = f.exists ? app.openDocument('$1', true, true, true) : app.newProject('$1'); 'aberto: ' + ok + ' | ' + (app.project ? app.project.path : 'nenhum') + ' | ' + app.projects.numProjects + ' projeto(s)'"
