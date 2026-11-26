"""Gera, a partir de catalogo.json, a skill boas-vindas e o site/catalogo.js, e confere se o catálogo bate com o plugin.
Uso: python3 scripts/gerar.py   (na raiz do repositório)"""
import json, os, sys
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
4. Veja se `~/.claude/design-skills/config.json` existe. Se NÃO existir, diga que falta um passo de uns minutos e ofereça: "Quer que eu configure o estúdio agora?" (skill `configurar-estudio`: cria as pastas dela e, se ela for editar vídeo, instala a oficina de vídeo). Se existir, diga em uma linha onde está a oficina de vídeo (chave `oficina_video`) ou que ela não foi instalada.
5. Termine com um exemplo de pedido que ela pode fazer agora: "{exemplo}"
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
print(f"ok: {len(cat['skills'])} skills, {n_ag} agentes, versão {versao}")
