# Assets livres para o mundo do cliente de IA (pilares, estátuas, mármore, céu, poeira, luz)

Fontes de elementos com uso comercial liberado. Prioridade: **CC0 / domínio público** (sem crédito
obrigatório, sem risco). Licença "própria" (Pexels, Unsplash, Mixkit) permite uso comercial mas proíbe
revender o arquivo "como está" e, às vezes, usar marca/pessoa identificável — ok para fundo/elemento
de anúncio. **Nunca**: CC BY-NC, "editorial use only", "free for personal use", ou licença incerta.
Regra: cada arquivo baixado entra em `../assets-livres/LICENCAS.md` com origem, licença e autor.

## Já baixados (em `../assets-livres/`, todos CC0 — detalhe em `LICENCAS.md`)
- 5 cabeças de estátua do Met em fundo neutro (atleta em mármore branco 7622×9391, Constantino,
  filósofo, rainha ptolemaica, governante helenístico) — recortar (birefnet) e usar em paralaxe.
- 2 colunas do Met: coluna coríntia inteira estriada (vertical, fundo neutro, ótima para recorte) e a
  coluna jônica monumental de Sardis.
- 2 fotos CC0 do Commons: coluna dórica dos Propileus (vertical, céu azul — trocar o céu por café) e o
  Templo de Poseidon em Sounion (colunata em perspectiva = cenário/plano de fundo).
- 3 texturas: mármore branco (ambientCG Marble021), mármore preto com veio branco (Marble016), blocos
  de mármore bege (Poly Haven marble_01).
- 1 HDRI de céu (Poly Haven, .hdr 2K) + a versão JPG para fundo.

## Fontes, por tipo

### Estátuas e colunas (fotos de museu) — CC0
| fonte | link | licença | o que tem | como achar rápido |
|---|---|---|---|---|
| **The Met Open Access** | https://www.metmuseum.org/art/collection/search?showOnly=openAccess | **CC0** (só itens com o selo "OA"/`isPublicDomain`) | milhares de estátuas, cabeças, bustos, capitéis e colunas gregas/romanas fotografados em fundo cinza/preto limpo, muitas em 3000–9000 px | API sem chave: `collectionapi.metmuseum.org/public/collection/v1/search?departmentId=13&hasImages=true&q=marble head` (13 = Greek and Roman Art); objeto → `primaryImage` é o original. Mandar User-Agent. |
| **Smithsonian Open Access** | https://www.si.edu/openaccess | **CC0** (itens marcados CC0) | menos escultura clássica; bom para moldes de gesso, arquitetura, 3D (3d.si.edu tem modelos CC0) | filtro "CC0" na busca; API api.si.edu com chave gratuita |
| **Art Institute of Chicago** | https://www.artic.edu/collection?is_public_domain=1 | **CC0** (public domain) | esculturas clássicas, gravuras de arquitetura | API aberta api.artic.edu |
| **Rijksmuseum / Cleveland Museum of Art Open Access** | https://www.clevelandart.org/open-access | **CC0** | escultura e desenhos de ordens arquitetônicas | filtro Open Access |
| **Wikimedia Commons** | https://commons.wikimedia.org | **varia por arquivo** — aceitar só CC0 / "Public domain"; CC BY exige crédito; **CC BY-SA** obriga a obra derivada a ter a mesma licença (evitar em anúncio) | fotos de templos (Partenon, Sounion, Paestum), colunas, estátuas, gravuras antigas das "cinco ordens" (domínio público) | conferir na página do arquivo, bloco "Licensing"; a API dá `extmetadata.LicenseShortName` (feito assim aqui) |

### Estátuas e colunas em 3D (modelos escaneados)
| fonte | link | licença | o que tem | atenção |
|---|---|---|---|---|
| **Scan the World (MyMiniFactory)** | https://www.myminifactory.com/scantheworld/ | **varia por modelo**: muitos CC0, alguns **não comerciais** | maior acervo de esculturas escaneadas (Vênus de Milo, Davi, bustos, capitéis) em STL/OBJ | conferir a licença NA PÁGINA de cada objeto; STL não tem textura (aplicar mármore procedural/ambientCG) |
| **Sketchfab (filtro CC0)** | https://sketchfab.com/search?features=downloadable&licenses=7c23a1ba438d4306920229c12afcb5f9&type=models | **CC0** quando filtrado assim (o id é o da CC0) | scans de museus (vários museus publicam em CC0: ex. Statens Museum for Kunst, Smithsonian) com textura | não confundir com CC BY-NC (muitos) — olhar o selo de licença no modelo; decimar antes de importar no AE |
| **Smithsonian 3D** | https://3d.si.edu | CC0 (itens marcados) | modelos 3D de acervo | poucos clássicos |
| **Poly Haven Models** | https://polyhaven.com/models | **CC0** | poucas estátuas/elementos, mas com PBR perfeito | — |

### Texturas de mármore e pedra — CC0
| fonte | link | licença | o que tem |
|---|---|---|---|
| **ambientCG** | https://ambientcg.com/list?q=marble | **CC0** | ~25 mármores (Marble001–025), Onyx, Travertine, 1K–8K, PBR (Color, Normal, Roughness, Displacement); API `ambientcg.com/api/v2/full_json?q=marble` e download `ambientcg.com/get?file=Marble021_4K-JPG.zip` |
| **Poly Haven Textures** | https://polyhaven.com/textures | **CC0** | marble_01, marble_tiles, marble_mosaic_tiles, marble_cliff_01–06, pedras; API `api.polyhaven.com/files/<id>` |
| **Texturelabs** | https://texturelabs.org | licença própria: uso comercial ok, sem crédito, sem revender a textura | grão de filme, poeira, riscos, papel, light leaks em foto, vazamentos — ótimo para overlay (§1.4 das gambiarras) — conferir termos atuais antes |

### Céu, névoa e HDRI — CC0
| fonte | link | licença | o que tem |
|---|---|---|---|
| **Poly Haven HDRIs** | https://polyhaven.com/hdris | **CC0** | céus (categoria "skies", versões "puresky" só com céu), interiores, estúdio — até 16K; também JPG tonemapped para fundo |
| **ambientCG HDRIs** | https://ambientcg.com/list?type=hdri | **CC0** | céus e ambientes |

### Vídeo: poeira, partículas, fumaça, light leak, grão
| fonte | link | licença | o que tem | atenção |
|---|---|---|---|---|
| **Pexels Videos** | https://www.pexels.com/search/videos/dust%20particles/ | Pexels License: uso comercial livre, sem crédito; proibido vender o arquivo sem alterar e usar pessoa identificável de forma ofensiva/endosso | poeira em luz, fumaça em fundo preto, light leak, bokeh, céus em timelapse | escolher os filmados em FUNDO PRETO (compor em Tela) |
| **Pixabay Videos** | https://pixabay.com/videos/search/particles/ | Pixabay Content License: comercial ok, sem crédito; não revender "como está" | partículas, fumaça, overlays | alguns são gerados por IA (ruins); conferir |
| **Mixkit** | https://mixkit.co/free-stock-video/ | Mixkit **Free License** (ok em anúncio, sem crédito) **ou Restricted** (não comercial) — ver o selo de cada item | light leaks, fumaça, partículas, céu | Mixkit não é CC; conferir que o item diz "Free License" |
| **Unsplash** (foto) | https://unsplash.com/s/photos/greek-columns | Unsplash License: comercial ok, sem crédito; proibido compilar para serviço concorrente | fotos de templos, estátuas, mármore, céu | imagens "Unsplash+" são pagas — ignorar |
| **Gerar no próprio AE** | — | — | grão (Ruído), poeira (CC Particle World), fumaça/névoa (Ruído fractal), light leak (sólidos difusos) — ver `gambiarras.md` | zero risco de licença, zero peso de arquivo |

### Formas vetoriais (ícones, ornamentos)
- **Wikimedia Commons SVG** (filtrar CC0/PD): gregas, meandros, capitéis em linha.
- **SVG Repo** (https://www.svgrepo.com) — cada ícone tem licença própria (muitos CC0/MIT; alguns CC BY) —
  conferir no ícone.
- Gravuras antigas das "cinco ordens" (Commons, domínio público) = colunas em traço para HUD/blueprint.

## Regras de uso na marca
- Estátua de museu vem com a **base/pino** do museu: recortar acima (ou usar a base como pedestal).
- Nudez: bustos e cabeças são seguros para Meta Ads; estátua de corpo inteiro nu pode ser reprovada
  pela política de anúncios (e já deu problema em take gerado — ver memória do cliente de IA). Preferir cabeças.
- Cor: foto de museu é mármore amarelado/bege; para creme `#FBF8F5` usar Tonalidade/Curvas; para
  estátua em café, Colorama ou Tonalidade (preto→café, branco→pêssego claro).
- Céu azul das fotos de templo NÃO combina com café/pêssego: trocar o céu (Keylight no azul ou máscara)
  por gradiente café + névoa.
- Registrar todo arquivo novo em `LICENCAS.md` (arquivo, origem, licença, autor). Licença duvidosa = não usa.

## Fontes consultadas
- [Met — Open Access policy](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access) e API `collectionapi.metmuseum.org` (campo `isPublicDomain` conferido por objeto)
- [Scan The World — FAQ (licença varia por modelo)](https://www.myminifactory.com/scantheworld/faq/)
- [MyMiniFactory — object licensing](https://www.myminifactory.com/object-licensing)
- [Mixkit — Terms](https://mixkit.co/terms/) e [Mixkit — informação oficial](https://mixkit.co/llm-info/)
- Poly Haven (https://polyhaven.com/license) e ambientCG (https://docs.ambientcg.com/license/): CC0 por política
- Wikimedia Commons API (`extmetadata.LicenseShortName` conferido para os 2 arquivos baixados)
