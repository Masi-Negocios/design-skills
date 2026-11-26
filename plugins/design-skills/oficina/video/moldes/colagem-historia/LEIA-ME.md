# Molde · historinha de colagem de papel (After)

Copiado do "Como nasceu o Claude" v6 (06/10/2026, aprovado: "as transições estão boas", câmera "melhorou muito").
Manual do estilo: `<plugin>/skills/editar-video/references/estilos/colagem-historia.md` (ler antes).

| arquivo | faz |
|---|---|
| `src/lib.jsx` | peças: `camera()` dois nulos + foco que segue o assunto, `troca()` papel na lente, `colagem()` pessoa que ferve, `folha/rajada/orbita` papel voando, `grupoDeTras`, `txt3d/tintaImpressa/chave/chaveTela`, `traco` (círculo/seta à mão), `brilhoNoVidro`, `vida()` |
| `src/a.jsx` | uma tira inteira de exemplo (corredor): chaves CA/CB, TROCA, pessoas, papel, texto, troca para a próxima |
| `src/filme.jsx` | junta as tiras e põe o acabamento (papel 15 qps em Multiplicar, retícula, grão, saturação −15, vinheta) |
| `motor.sh` / `amostra.sh` | rodar script sem a interface do After / folha de quadros pelo aerender |
| `som.py` | narração + música + efeitos, −14 LUFS |
| `prep/recorte_papel.py` | 4 variantes de recorte com borda de tesoura (a pessoa que ferve) |
| `prep/folhas.py` | as folhas impressas que voam |
| `prep/tempo_v6.py` · `narracao/ritmo-v6.py` | corte de silêncio pela energia + 1,12x e o remapeamento suave das tiras |

Para começar um filme: copiar a pasta para o projeto novo, trocar `RAIZ` no topo de `lib.jsx`, `filme.jsx` e o caminho
do projeto/scratchpad em `motor.sh`; uma tira por ambiente (copiar `a.jsx`), o `filme.jsx` lista as tiras.
