# fazer.py — do cenas.js ao filme conferido num comando só.
#
#   1. verificador (se acusar qualquer coisa, PARA: corrigir a cena antes de gastar render)
#   2. render dos quadros
#   3. montagem com voz, efeitos e música (a versão anterior vira saida/final-vN.mp4)
#   4. conferência (CONFERENCIA.md + SOM.md + folhas)
# O caminho do mp4 é impresso assim que a montagem acaba: mostrar a ele já, a conferência corre em seguida.
#
# uso (de dentro de <oficina>/):
#   .venv/bin/python bin/fazer.py projetos/<p>              tudo
#   .venv/bin/python bin/fazer.py projetos/<p> --som        só refaz som + montagem + conferência (não mexeu na imagem)
#   .venv/bin/python bin/fazer.py projetos/<p> --forcar     renderiza mesmo com o verificador acusando
#   .venv/bin/python bin/fazer.py projetos/<p> --entregar   se a conferência passar, copia para EDITADOS (bin/entregar.py)
import json, os, re, subprocess, sys, time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ENV = {**os.environ, "PATH": f"{Path.home()}/.local/node/bin:{Path.home()}/.local/bin:" + os.environ.get("PATH", "")}
proj = Path(sys.argv[1]).resolve()
PY = sys.executable
tempos, T0 = [], time.time()
def etapa(nome, cmd, **kw):
    t = time.time()
    r = subprocess.run(cmd, cwd=RAIZ, env=ENV, **kw)
    tempos.append((nome, time.time() - t))
    return r

if not (proj / "cenas.js").exists(): sys.exit(f"sem {proj / 'cenas.js'}")
if not (proj / "quadros-video").exists(): sys.exit("projeto não preparado: rode bin/preparar.py primeiro")
cfg = json.loads((proj / "projeto.json").read_text())
if not cfg.get("nome"):
    print("AVISO: projeto.json sem \"nome\" (marca_pessoa-ou-tema_assunto_IMGxxxx): a entrega sairia com o nome da pasta.")

so_som = "--som" in sys.argv
# o verificador roda sempre: além de caçar defeito, é ele que regrava sons.json e eventos.json
r = etapa("verificador", ["node", "bin/render4.mjs", str(proj), "--verificar"], capture_output=True, text=True)
achados = [l for l in r.stdout.strip().splitlines() if l.strip() and l.strip() != "nada encontrado"]
erros = [l for l in r.stderr.splitlines() if "[página]" in l]
if r.returncode != 0:
    print("A CENA QUEBROU (a página não chegou a montar):"); print("\n".join((erros or r.stderr.splitlines())[-12:])); sys.exit(1)
if erros:
    print("avisos da página (conferir; aviso do GSAP costuma ser alvo que não existe):"); print("\n".join(erros[:8]))
if achados:
    print(f"verificador acusou {len(achados)}:"); print("\n".join("  " + a for a in achados))
    if "--forcar" not in sys.argv and not so_som:
        print("Parado antes do render. Corrija o cenas.js (ou marque data-sobre=\"1\" no que é proposital) e rode de novo.")
        sys.exit(1)
else:
    print(f"verificador: nada encontrado ({tempos[-1][1]:.0f} s)")
if not so_som:
    r = etapa("render", ["node", "bin/render4.mjs", str(proj)])
    if r.returncode: sys.exit("render falhou")
    if (proj / "pos.py").exists():   # efeito que o navegador não faz (distorção por pixel etc.) mexe nos quadros prontos
        r = etapa("pós", [PY, str(proj / "pos.py"), str(proj)])
        if r.returncode: sys.exit("pós falhou")
elif not (proj / "render").exists():
    sys.exit("--som pede um render já feito")

saida = proj / "saida"; saida.mkdir(exist_ok=True)
final = saida / "final.mp4"
if final.exists():
    ns = [int(m.group(1)) for p in saida.glob("final-v*.mp4") if (m := re.search(r"-v(\d+)\.mp4$", p.name))]
    final.rename(saida / f"final-v{max(ns, default=0) + 1}.mp4")
r = etapa("montagem", [PY, "bin/montar4.py", str(proj), str(final)])
if r.returncode: sys.exit("montagem falhou")
print(f"\nFILME → {final}   ({time.time() - T0:.0f} s até aqui)\n", flush=True)

r = etapa("conferência", [PY, "bin/conferir.py", str(proj), str(final)])
passou = r.returncode == 0
linha = " · ".join(f"{n} {s:.0f}s" for n, s in tempos) + f" · total {time.time() - T0:.0f}s"
print(linha)
with open(proj / "tempos.log", "a") as f: f.write(time.strftime("%d/%m %H:%M  ") + linha + "\n")
if "--entregar" in sys.argv:
    if passou: subprocess.run([PY, "bin/entregar.py", str(proj), str(final)], cwd=RAIZ, env=ENV)
    else: print("Não entregue: a conferência não passou. Leia CONFERENCIA.md.")
else:
    print("Próximo: ler CONFERENCIA.md, abrir as folhas listadas e, estando bom, "
          f".venv/bin/python bin/entregar.py {proj.relative_to(RAIZ) if proj.is_relative_to(RAIZ) else proj}")
sys.exit(0 if passou else 2)
