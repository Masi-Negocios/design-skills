"""Gera, a partir de catalogo.json e de plugins/design-skills/estilos/estilos.json, a skill boas-vindas, o site/catalogo.js
e o site/estilos.js (com as prévias copiadas para site/previas/), e confere se os dois catálogos batem com o plugin.
Uso: python3 scripts/gerar.py   (na raiz do repositório)"""
import json, os, re, shutil, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLUGIN = os.path.join(RAIZ, "plugins", "design-skills")
cat = json.load(open(os.path.join(RAIZ, "catalogo.json"), encoding="utf-8"))
pasta_skills = os.path.join(PLUGIN, "skills")

# Toda skill do catálogo tem que existir no plugin, e vice-versa: o catálogo não pode mentir.
no_plugin = {d for d in os.listdir(pasta_skills) if os.path.isfile(os.path.join(pasta_skills, d, "SKILL.md"))} - {"boas-vindas"}
no_catalogo = {s["id"] for s in cat["skills"]}
if no_plugin != no_catalogo:
    sys.exit(f"Catálogo e plugin divergem. Só no plugin: {sorted(no_plugin - no_catalogo)}. Só no catálogo: {sorted(no_catalogo - no_plugin)}")
areas_invalidas = [s["id"] for s in cat["skills"] if s["area"] not in cat["areas"]]
if areas_invalidas:
    sys.exit(f"Área fora da lista em: {areas_invalidas}")
ag_plugin = {a[:-3] for a in os.listdir(os.path.join(PLUGIN, "agents")) if a.endswith(".md")}
ag_catalogo = {n for t in cat["agentes"] for n in t["nomes"]}
if ag_plugin != ag_catalogo:
    sys.exit(f"Agentes divergem. Só no plugin: {sorted(ag_plugin - ag_catalogo)}. Só no catálogo: {sorted(ag_catalogo - ag_plugin)}")

# O catálogo de estilos também não pode mentir: todo manual, molde e prévia citado tem que existir no pacote.
est = json.load(open(os.path.join(PLUGIN, "estilos", "estilos.json"), encoding="utf-8"))
LUGAR = {"<plugin>": PLUGIN, "<oficina>": os.path.join(PLUGIN, "oficina", "video"), "<carrossel>": os.path.join(PLUGIN, "oficina", "carrossel")}
ids = [e["id"] for e in est["estilos"]]
problemas = [f"id repetido: {i}" for i in set(ids) if ids.count(i) > 1]
for e in est["estilos"]:
    if e["area"] not in [a["id"] for a in est["areas"]]: problemas.append(f"{e['id']}: área {e['area']}")
    if e["tipo"] not in ("modelo", "referencia"): problemas.append(f"{e['id']}: tipo {e['tipo']}")
    for alvo in e.get("veja", []) + ([e["levaA"]] if e.get("levaA") else []):
        if alvo not in ids: problemas.append(f"{e['id']}: aponta para {alvo}, que não existe")
    if e.get("paleta") and e["paleta"] not in [p["id"] for p in est["paletas"]]: problemas.append(f"{e['id']}: paleta {e['paleta']}")
    for campo in ("manual", "molde"):
        for marca, caminho in re.findall(r"(<plugin>|<oficina>|<carrossel>)/([^\s)]+)", e.get(campo, "")):
            if not os.path.exists(os.path.join(LUGAR[marca], caminho)): problemas.append(f"{e['id']}: {campo} não existe: {marca}/{caminho}")
    for arq in (e.get("previa") or {}).values():
        if "/" in arq and not os.path.exists(os.path.join(PLUGIN, "estilos", arq)) and arq.startswith("previas/"): problemas.append(f"{e['id']}: prévia não existe: {arq}")
    if any(c not in ("claude", "after") for c in e.get("caminho", [])): problemas.append(f"{e['id']}: caminho {e['caminho']}")
if problemas:
    sys.exit("Catálogo de estilos com problema:\n  " + "\n  ".join(problemas))
n_modelos = sum(1 for e in est["estilos"] if e["tipo"] == "modelo")
n_refs = len(est["estilos"]) - n_modelos

versao = json.load(open(os.path.join(PLUGIN, ".claude-plugin", "plugin.json"), encoding="utf-8"))["version"]
linhas = []
for area in cat["areas"]:
    itens = [s for s in cat["skills"] if s["area"] == area]
    if not itens:
        continue
    linhas.append(f"   **{area}**")
    linhas += [f"   - **{s['nome']}**: {s['paraQue']}" + (f" (só no {s['onde']})" if s.get("onde") else "") for s in itens]
n_ag = len(ag_catalogo)
ag_linhas = [f"   - **{t['time']}** ({len(t['nomes'])}): {t['paraQue']}." for t in cat["agentes"]]
exemplo = next(s["exemplo"] for s in cat["skills"] if s["id"] == "landing")
boas_vindas = f"""---
name: boas-vindas
description: Confirma que as Design Skills estão instaladas e mostra o que vem no pacote, com um exemplo de pedido para cada skill. Use quando a pessoa disser "design skills", "testar as design skills", "o que tem nas design skills", "como eu uso isso", "o estúdio está funcionando?" ou pedir para ver as skills de design e de vídeo.
---

Responda em português, em tom direto e acolhedor:

1. Confirme: "As Design Skills estão instaladas e funcionando (versão {versao}), com {len(cat['skills'])} skills e {n_ag} agentes." Esse número já desconta esta skill de boas-vindas: não reconte as pastas nem corrija o total.
2. Liste as skills por área, uma linha cada:
{chr(10).join(linhas)}
3. Diga em duas linhas como o pacote trabalha:
   - As skills entram sozinhas pelo pedido: não precisa chamar pelo nome. Os {n_ag} agentes são a equipe que as skills convocam:
{chr(10).join(ag_linhas)}
   - As regras que vêm no pacote são o ponto de partida. O que a pessoa aprovar ou reprovar vira lei DELA, guardada em `~/.claude/design-skills/` (marcas, leis, acervo), e vale acima da base.
4. Conte em três linhas que a pessoa escolhe o estilo antes de começar, sem precisar descrever do zero:
   - Na hora do pedido, a skill `escolher-estilo` mostra na própria conversa algumas referências para aquele trabalho: saem dos {n_modelos} modelos prontos e das {n_refs} referências já estudadas do pacote (vídeo, arte e carrossel, landing e site) e de uma busca na internet feita na hora. Ela aponta uma, ou manda a própria referência.
   - Depois o Claude pergunta o tom, o padrão da marca, a cor e a paleta, e guarda tudo na ficha da marca: do segundo trabalho em diante ele já sabe.
   - Vídeo sai de dois jeitos, e isso tem que ser dito com clareza: {est["caminhos"]["resumo"].replace("Dá para fazer vídeo de dois jeitos. ", "")}
5. Veja se `~/.claude/design-skills/config.json` existe. Se NÃO existir, diga que falta um passo de uns minutos e ofereça: "Quer que eu configure o estúdio agora?" (skill `configurar-estudio`: cria as pastas dela e, se ela for editar vídeo, instala a oficina de vídeo). Se existir, diga em uma linha onde está a oficina de vídeo (chave `oficina_video`) ou que ela não foi instalada.
6. Termine com dois pedidos que ela pode fazer agora: "Me mostra umas referências de vídeo." e "{exemplo}"
"""
os.makedirs(os.path.join(pasta_skills, "boas-vindas"), exist_ok=True)
open(os.path.join(pasta_skills, "boas-vindas", "SKILL.md"), "w", encoding="utf-8").write(boas_vindas)

pasta_site = os.path.join(RAIZ, "site")
if os.path.isdir(pasta_site):
    campos = ("id", "nome", "area", "icone", "paraQue", "exemplo", "onde")
    skills_js = [{k: s[k] for k in campos if k in s} for s in cat["skills"]]
    js = ("// Gerado por scripts/gerar.py a partir de catalogo.json. Não edite à mão.\n"
          f"export const VERSAO = {json.dumps(versao)};\n"
          f"export const AREAS = {json.dumps(cat['areas'], ensure_ascii=False)};\n"
          f"export const SKILLS = {json.dumps(skills_js, ensure_ascii=False, indent=2)};\n"
          f"export const AGENTES = {json.dumps(cat['agentes'], ensure_ascii=False, indent=2)};\n")
    open(os.path.join(pasta_site, "catalogo.js"), "w", encoding="utf-8").write(js)
    # os estilos na página: os modelos prontos (com a prévia, quando existe) e a contagem das referências
    pasta_previas = os.path.join(pasta_site, "previas")
    if os.path.isdir(pasta_previas): shutil.rmtree(pasta_previas)
    os.makedirs(pasta_previas)
    modelos = []
    for e in est["estilos"]:
        if e["tipo"] != "modelo": continue
        m = {k: e[k] for k in ("id", "area", "nome", "resumo", "quando", "caminho") if k in e}
        if e.get("previa"):
            m["previa"] = {}
            for k in ("imagem", "video"):
                if e["previa"].get(k):
                    shutil.copy2(os.path.join(PLUGIN, "estilos", e["previa"][k]), os.path.join(pasta_previas, os.path.basename(e["previa"][k])))
                    m["previa"][k] = "previas/" + os.path.basename(e["previa"][k])
            if e["previa"].get("legenda"): m["previa"]["legenda"] = e["previa"]["legenda"]
        modelos.append(m)
    refs_por_area = {a["id"]: sum(1 for e in est["estilos"] if e["tipo"] == "referencia" and e["area"] == a["id"]) for a in est["areas"]}
    js = ("// Gerado por scripts/gerar.py a partir de plugins/design-skills/estilos/estilos.json. Não edite à mão.\n"
          f"export const CAMINHOS = {json.dumps(est['caminhos'], ensure_ascii=False, indent=2)};\n"
          f"export const AREAS_ESTILO = {json.dumps(est['areas'], ensure_ascii=False)};\n"
          f"export const MODELOS = {json.dumps(modelos, ensure_ascii=False, indent=2)};\n"
          f"export const REFERENCIAS = {json.dumps(refs_por_area, ensure_ascii=False)};\n")
    open(os.path.join(pasta_site, "estilos.js"), "w", encoding="utf-8").write(js)
print(f"ok: {len(cat['skills'])} skills, {n_ag} agentes, {n_modelos} modelos e {n_refs} referências de estilo, versão {versao}")
