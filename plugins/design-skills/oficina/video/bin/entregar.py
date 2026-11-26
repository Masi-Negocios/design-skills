# entregar.py — copia o final para <entregas>/<dia>/<nome>.mp4
# O nome vem de "nome" no projeto.json (marca_pessoa-ou-tema_assunto_IMGxxxx).
# Se já houver entrega com esse nome (em qualquer dia), a anterior vai para
# <dia dela>/versoes-anteriores/<nome>_vN.mp4.
# E, pela regra global dele, uma cópia em <salvos>/<cliente>/reels/<pessoa> <assunto>/ (16/10: sem "reel" no nome, a pasta já diz) — SEM data no
# nome ("eu já consigo ver as datas aqui", 14/10/2026); versão nova entra na mesma subpasta com sufixo v2, v3…, sem
# apagar a anterior. "salvos" no projeto.json (caminho dentro de Salvos) manda sobre o nome montado.
# uso: .venv/bin/python bin/entregar.py projetos/<p> [arquivo.mp4]
import json, sys, shutil, datetime, re
from pathlib import Path
proj = Path(sys.argv[1])
cfg = json.loads((proj / "projeto.json").read_text())
nome = cfg.get("nome") or proj.name
src = Path(sys.argv[2]) if len(sys.argv) > 2 else max((proj / "saida").glob("*.mp4"), key=lambda p: p.stat().st_mtime)
def _cfg():
    try: return json.loads((Path.home() / ".claude/design-skills/config.json").read_text())
    except Exception: return {}
E = Path(_cfg().get("entregas") or "~/Movies/Entregas").expanduser()
hoje = datetime.date.today().isoformat()
for velho in [*E.glob(f"*/{nome}.mp4"), *E.glob(f"*/NOVOS/{nome}.mp4")]:
    dia_dir = velho.parent.parent if velho.parent.name == "NOVOS" else velho.parent
    ant = dia_dir / "versoes-anteriores"; ant.mkdir(parents=True, exist_ok=True)
    ns = [int(m.group(1)) for p in E.glob(f"*/versoes-anteriores/{nome}_v*.mp4") if (m := re.search(r"_v(\d+)\.mp4$", p.name))]
    shutil.move(str(velho), ant / f"{nome}_v{max(ns, default=0) + 1}.mp4")
dest = E / hoje / "NOVOS" / f"{nome}.mp4"      # o que ele ainda não viu fica separado
dest.parent.mkdir(parents=True, exist_ok=True)
shutil.copy2(src, dest)
print("entregue →", dest)
if not _cfg().get("salvos"): sys.exit(0)   # cópia extra só para quem configurou a pasta de arquivo ("salvos" no config.json)
S = Path(_cfg()["salvos"]).expanduser()
rel = cfg.get("salvos")
if not rel:                                # nome = marca_pessoa-ou-tema_assunto_IMGxxxx
    partes = nome.split("_")
    marca = partes[0] if len(partes) > 1 else "Outros"
    resto = [p for p in partes[1:] if not re.fullmatch(r"IMG|IMG_?\d+|\d{3,}", p, re.I)]
    rel = f"{marca}/reels/{' '.join(resto).replace('-', ' ') or nome}"
pasta = S / rel
pasta.mkdir(parents=True, exist_ok=True)
n = len(list(pasta.glob("*.mp4")))
copia = pasta / (f"{nome}.mp4" if n == 0 else f"{nome} v{n + 1}.mp4")
shutil.copy2(src, copia)
print("salvo   →", copia)
