// Gerado por scripts/gerar.py a partir de catalogo.json. Não edite à mão.
export const VERSAO = "1.2.0";
export const AREAS = ["Começar", "Design e páginas", "Marca e estratégia", "Vídeo", "Social"];
export const SKILLS = [
  {
    "id": "configurar-estudio",
    "nome": "Configurar o estúdio",
    "area": "Começar",
    "icone": "wrench",
    "paraQue": "Prepara as suas pastas (marcas, leis, acervo) e instala a oficina de vídeo com tudo o que ela precisa.",
    "exemplo": "Configurar o estúdio.",
    "onde": "Claude Code"
  },
  {
    "id": "escolher-estilo",
    "nome": "Escolher o estilo",
    "area": "Começar",
    "icone": "palette",
    "paraQue": "Na hora do pedido, mostra na conversa referências para você escolher (as do pacote e outras buscadas na internet), explica os dois jeitos de fazer vídeo, pergunta tom, cor e paleta e guarda a escolha da sua marca.",
    "exemplo": "Me mostra umas referências de vídeo.",
    "onde": "Claude Code"
  },
  {
    "id": "gosto-design",
    "nome": "Leis de design",
    "area": "Design e páginas",
    "icone": "ruler",
    "paraQue": "As leis de composição, tipografia, cor e movimento que passaram ou foram reprovadas na prática, com o teste final antes de dizer pronto.",
    "exemplo": "Revisa essa tela pelas leis de design antes de eu mostrar para o cliente."
  },
  {
    "id": "landing",
    "nome": "Landing page",
    "area": "Design e páginas",
    "icone": "layout-template",
    "paraQue": "Arquiteta a página de conversão: a ação única, a ordem das seções, a oferta, a objeção, o formulário e a UTM.",
    "exemplo": "Faz uma landing de captura para este e-book."
  },
  {
    "id": "site",
    "nome": "Site de várias páginas",
    "area": "Design e páginas",
    "icone": "panels-top-left",
    "paraQue": "Rotas, navegação, conteúdo em dados, blog e SEO de um site institucional, e como portar uma landing para dentro dele.",
    "exemplo": "Monta o site da empresa com home, sobre, serviços e blog."
  },
  {
    "id": "ux-plataforma",
    "nome": "UX de plataforma",
    "area": "Design e páginas",
    "icone": "route",
    "paraQue": "Roda o sistema, mede, desenha a jornada, diagnostica com estudo e melhora junto: app, área logada, painel, formulário longo.",
    "exemplo": "Deixa o fluxo de cadastro dessa plataforma fácil de usar."
  },
  {
    "id": "dissecar-referencia",
    "nome": "Dissecar referência",
    "area": "Design e páginas",
    "icone": "microscope",
    "paraQue": "Estuda um site, print ou vídeo que você gostou e guarda o mecanismo dele no seu acervo, pronto para reusar.",
    "exemplo": "Olha esse site, quero algo assim: o que faz ele funcionar?"
  },
  {
    "id": "anotacoes",
    "nome": "Anotações na página",
    "area": "Design e páginas",
    "icone": "pen-tool",
    "paraQue": "Você rabisca e põe pinos por cima da página rodando, e o Claude aplica cada marcação sem adivinhar.",
    "exemplo": "Anotei umas coisas na página, aplica.",
    "onde": "Claude Code"
  },
  {
    "id": "marca",
    "nome": "Ficha de marca",
    "area": "Marca e estratégia",
    "icone": "badge-check",
    "paraQue": "Guarda nome, paleta, tipografia, logo, tom e conversão de cada marca sua e cobra a ficha antes de qualquer peça.",
    "exemplo": "Monta a ficha da minha marca a partir do site e do manual."
  },
  {
    "id": "estudio",
    "nome": "Estúdio de marca",
    "area": "Marca e estratégia",
    "icone": "milestone",
    "paraQue": "Projeto de marca inteiro em 11 portões: pesquisa com fonte, SWOT cruzada, diferencial atacado, verbal, visual, peça e banca.",
    "exemplo": "Qual é o nosso diferencial? Roda o estúdio para a minha marca.",
    "onde": "Claude Code"
  },
  {
    "id": "editar-video",
    "nome": "Edição de vídeo",
    "area": "Vídeo",
    "icone": "clapperboard",
    "paraQue": "Reels com pessoa falando, filme de motion, After Effects por script, som e música, tudo medido antes de mostrar.",
    "exemplo": "Edita esse vídeo: ~/Downloads/IMG_1234.MOV",
    "onde": "Claude Code no Mac"
  },
  {
    "id": "assistir-video",
    "nome": "Assistir vídeo",
    "area": "Vídeo",
    "icone": "scan-eye",
    "paraQue": "Extrai quadros em folha de contato, lê o que aparece na tela, mede o ritmo do corte e transcreve a fala.",
    "exemplo": "Vê esse vídeo de referência e me diz como ele é editado.",
    "onde": "Claude Code"
  },
  {
    "id": "carrossel",
    "nome": "Carrossel panorâmico",
    "area": "Social",
    "icone": "gallery-horizontal",
    "paraQue": "Carrossel de Instagram de história ou de valor numa composição larga fatiada em páginas. Pede a sua biblioteca de imagens.",
    "exemplo": "Faz um carrossel contando a história da NVIDIA.",
    "onde": "Claude Code"
  }
];
export const AGENTES = [
  {
    "time": "Estúdio de marca",
    "nomes": [
      "pesquisador",
      "auditor-fontes",
      "estrategista",
      "posicionador",
      "advogado-do-diabo",
      "verbal",
      "visual",
      "executor",
      "banca"
    ],
    "paraQue": "um por portão: levanta evidência, audita fonte, monta a SWOT cruzada, define e ataca o diferencial, escreve, desenha, executa e julga"
  },
  {
    "time": "Design",
    "nomes": [
      "corregedor",
      "dissecador",
      "motion",
      "publico-sintetico",
      "engenheiro-de-prompt"
    ],
    "paraQue": "mede a página renderizada, estuda referência, projeta o movimento, simula o público e monta prompt de geração"
  },
  {
    "time": "Vídeo",
    "nomes": [
      "planejador-video",
      "executor-video",
      "sonoplasta-video",
      "regulador-video"
    ],
    "paraQue": "planeja as inserções, edita, cuida do som pela medida e revisa de forma independente antes de mostrar"
  }
];
