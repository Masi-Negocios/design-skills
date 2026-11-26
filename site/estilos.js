// Gerado por scripts/gerar.py a partir de plugins/design-skills/estilos/estilos.json. Não edite à mão.
export const CAMINHOS = {
  "resumo": "Dá para fazer vídeo de dois jeitos. Com o After Effects o acabamento é melhor. Só com o Claude é mais fácil e mais rápido, e o resultado sai um pouco diferente: mais gráfico, sem lente e sem os efeitos de plugin.",
  "after": {
    "nome": "Com o After Effects",
    "paraQuem": "Para quem já usa o After ou quer o vídeo com o melhor acabamento.",
    "sai": "O projeto .aep nasce de um script e fica aberto para você mexer: câmera 3D de dois nulos, foco de lente, desfoque de movimento, colagem em camadas, texto dentro da cena e os plugins que você tiver.",
    "precisa": "After Effects instalado e aberto (testado no 2026), com a permissão de script ligada.",
    "limite": "Leva mais tempo, depende do After aberto e você precisa saber abrir e renderizar o projeto."
  },
  "claude": {
    "nome": "Só com o Claude",
    "paraQuem": "Para quem não tem o After ou quer o caminho mais fácil.",
    "sai": "O Claude monta e renderiza sozinho: reels com legenda palavra por palavra, texto, box, cortes e som; e filme de motion tipográfico feito numa página e gravado quadro a quadro, com desfoque de movimento de verdade.",
    "precisa": "Node, ffmpeg e o Chromium que a oficina instala. Nada da Adobe.",
    "limite": "O visual é mais limpo e gráfico. Não tem profundidade de campo de lente, brilho e luz de plugin, rotoscopia fina nem a colagem de papel em camadas."
  }
};
export const AREAS_ESTILO = [{"id": "video", "nome": "Vídeo"}, {"id": "arte", "nome": "Arte e carrossel"}, {"id": "pagina", "nome": "Landing e site"}];
export const MODELOS = [
  {
    "id": "reels-fala",
    "area": "video",
    "nome": "Reels com pessoa falando",
    "resumo": "Legenda palavra por palavra, texto em tela cheia nas frases fortes, box com a pessoa em cartão, cortes de respiro, efeitos de som e música que abaixa na fala.",
    "quando": "Vídeo cru de alguém falando para a câmera: reels, anúncio, corte de podcast.",
    "caminho": [
      "claude",
      "after"
    ],
    "previa": {
      "imagem": "previas/reels-fala.jpg",
      "video": "previas/reels-fala.mp4",
      "legenda": "Trecho de 3 s de um reels do autor, montado no After Effects (faixa central do vídeo em pé)."
    }
  },
  {
    "id": "filme-pagina",
    "area": "video",
    "nome": "Filme de motion tipográfico",
    "resumo": "Tipografia grande, chips e formas chapadas num mundo só. A câmera viaja com o pico em cima da batida, corta pico com pico e entra no elemento.",
    "quando": "Manifesto, anúncio animado, abertura ou vinheta sem pessoa, quando não há After ou a pressa é grande.",
    "caminho": [
      "claude"
    ],
    "previa": {
      "imagem": "previas/filme-pagina.jpg",
      "video": "previas/filme-pagina.mp4",
      "legenda": "Trecho de 8 s de um filme do autor feito em página, só com o Claude. A marca do cliente não aparece."
    }
  },
  {
    "id": "filme-after",
    "area": "video",
    "nome": "Filme de motion no After, por script",
    "resumo": "O filme nasce como projeto .aep: câmera de dois nulos com curva em toda chave, textos nativos, pronto para receber os seus efeitos. O molde traz um exemplo de 11 s para começar.",
    "quando": "Filme de marca ou produto em que o acabamento importa e você quer o projeto aberto para ajustar à mão.",
    "caminho": [
      "after"
    ],
    "previa": {
      "imagem": "previas/filme-after.jpg",
      "video": "previas/filme-after.mp4",
      "legenda": "O mesmo trecho do mesmo filme, montado no After Effects por script."
    }
  },
  {
    "id": "colagem-papel",
    "area": "video",
    "nome": "Colagem de papel, história narrada",
    "resumo": "História real contada por voz num mundo de papel impresso em camadas: a câmera pousa e desliza, a pessoa é um recorte que ferve, o texto mora na cena e a troca de ambiente passa atrás de um papel rente à lente.",
    "quando": "História de marca, de tecnologia ou de uma pessoa, no formato explicativo de documentário curto.",
    "caminho": [
      "after"
    ],
    "previa": {
      "imagem": "previas/colagem-papel.jpg",
      "video": "previas/colagem-papel.mp4",
      "legenda": "Trecho de 3 s de um filme do autor neste estilo. A marca do cliente não aparece."
    }
  },
  {
    "id": "motion-produto",
    "area": "video",
    "nome": "Motion de produto: interface, orbe e morph",
    "resumo": "Filme vertical de marca ou produto sem pessoa. Um protagonista que nunca para (bola, orbe, pílula), o mesmo elemento virando ponto, cartão e tela, a câmera entrando nas aberturas e a interface real do produto.",
    "quando": "Apresentar um produto digital, uma função ou a marca em 9:16.",
    "caminho": [
      "after"
    ],
    "previa": {
      "imagem": "previas/motion-produto.jpg",
      "video": "previas/motion-produto.mp4",
      "legenda": "Trecho de 7 s de um filme horizontal do autor neste estilo. A marca do cliente não aparece."
    }
  },
  {
    "id": "carrossel-historia",
    "area": "arte",
    "nome": "Carrossel de história com virada",
    "resumo": "12 telas numa composição larga fatiada em páginas: uma história real de tecnologia que termina na oferta, com capa de impacto.",
    "quando": "Conteúdo de Instagram que conta uma história e vende no fim."
  },
  {
    "id": "carrossel-valor",
    "area": "arte",
    "nome": "Carrossel panorâmico de valor",
    "resumo": "Lista, mitos, passos ou linha do tempo no mesmo sistema panorâmico: o desenho atravessa a emenda entre uma página e a outra.",
    "quando": "Conteúdo de valor para salvar e compartilhar."
  }
];
export const REFERENCIAS = {"video": 9, "arte": 5, "pagina": 10};
