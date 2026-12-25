/**
 * Todo o texto do site em português (fonte: doc copy-pt-site.md do projeto).
 * en.ts e es.ts seguem a mesma estrutura: texto novo aqui precisa entrar nos três.
 */
export const copy = {
  brand: "MZ4 Ateliê",
  tagline: "Mobiliário com essência.",

  header: {
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    home: "Início",
    pieces: "Peças",
    specialist: "Falar com o nosso especialista",
    language: "Idioma",
  },

  ui: {
    nav: "Principal",
    slogan: ["Mobiliário", "com essência."],
    phrases: ["Madeira nativa", "Feita à mão", "Sob encomenda", "Para durar por gerações"],
    manifesto: "Manifesto",
    wood: "A madeira",
    woodAlt: "Veio de madeira nativa",
    craft: "O ofício",
    craftAlt: "Poltrona esculpida em madeira nativa, em uma sala de estar",
    atelier: "O ateliê",
    delivered: "Peças entregues",
    since: "Desde",
    making: "Fazendo móveis",
    years: "Anos envolvidos com construção",
    collection: "A coleção",
    see: "Ver",
    order: "O pedido",
    orderTitle: ["Como funciona", "o pedido"],
    questions: "Dúvidas",
    faqTitle: ["Perguntas", "frequentes"],
    closingTitle: ["Conte o que o", "seu espaço pede"],
    categories: "Categorias",
    all: "Todas",
    enlarge: "Ampliar",
    alsoToOrder: "Também sob encomenda",
    sawPiece: "Viu uma peça que combina com o seu espaço? Conte para o nosso especialista.",
    previous: "Foto anterior",
    next: "Próxima foto",
    illustrative: "Ambientação ilustrativa",
    photosNote: "Peças reais do ateliê. Parte das fotos tem ambientação ilustrativa.",
  },

  whatsapp: {
    first: "Olá! Vim pelo site da MZ4 Ateliê e gostaria de conversar com o especialista sobre uma peça.",
    hello: "Olá! Vim pelo site da MZ4 Ateliê. Meu nome é {nome}.",
    looking: "Procuro: {tipos}.",
  },

  buttons: {
    seePieces: "Ver as peças",
    seeAllPieces: "Ver todas as peças",
    specialist: "Falar com o nosso especialista",
    goHome: "Ir para o início",
  },

  form: {
    title: "Fale com o nosso especialista",
    intro: "Deixe seus dados e continue a conversa com o especialista pelo WhatsApp.",
    types: "Que tipo de peça você procura? (opcional)",
    name: "Nome",
    phone: "Telefone com DDD",
    email: "E-mail (opcional)",
    message: "Conte sobre a peça ou o espaço (opcional)",
    consentBefore: "Li e concordo com o ",
    consentLink: "Aviso legal e privacidade",
    consentAfter: ".",
    submit: "Falar com o especialista",
    sending: "Abrindo o WhatsApp",
    close: "Fechar",
    successTitle: "Dados recebidos",
    successText: "Agora é só continuar a conversa com o nosso especialista no WhatsApp.",
    successButton: "Continuar no WhatsApp",
    errorText: "Não foi possível enviar agora. Tente novamente ou fale direto pelo WhatsApp.",
    errorButton: "Abrir o WhatsApp",
    invalidName: "Informe o seu nome.",
    invalidPhone: "Informe um telefone com DDD.",
    invalidEmail: "Confira o e-mail informado.",
    invalidConsent: "É preciso concordar para enviar.",
  },

  home: {
    seo: {
      title: "MZ4 Ateliê | Mobiliário autoral em madeira nativa",
      description:
        "Mobiliário autoral em madeira nativa e sustentável, feito à mão e sob encomenda. Peças únicas com origem, essência e significado, feitas para durar.",
    },
    hero: {
      h1: "Mobiliário com essência.",
      support:
        "Peças autorais em madeira nativa e sustentável, feitas à mão e sob encomenda, para durar por gerações.",
    },
    manifesto: [
      "Toda peça começa em um lugar. Nosso trabalho é respeitar a forma que o tempo deu a ela.",
      "Cada projeto é personalizado e feito à mão, do primeiro traço ao último acabamento. Cada detalhe participa da peça e a molda. Sempre orgânico. Para nós, o ofício sempre acompanhando a madeira.",
      "O ateliê MZ4 trabalha com os valores da família: respeito, união e pertencimento. Eles estão em cada junção e em cada acabamento.",
      "Por isso cada peça é única e foi pensada para durar. Ela chega ao seu espaço como parte dele e fica para quem vier depois.",
    ],
    essences: {
      title: "Duas essências em cada peça",
      items: [
        {
          title: "Essência do lugar",
          text: "A madeira nativa dá origem e identidade à peça. Ela chega ao seu espaço e passa a pertencer a ele.",
        },
        {
          title: "Essência do ofício",
          text: "O trabalho é manual, do primeiro traço ao último acabamento, sempre acompanhando a madeira.",
        },
      ],
    },
    pillars: [
      {
        key: "lugar" as const,
        title: "O lugar",
        text: "Madeira nativa e sustentável, com forma e história próprias.",
      },
      {
        key: "mao" as const,
        title: "A mão",
        text: "Cada projeto é personalizado e feito à mão, do desenho ao acabamento.",
      },
      {
        key: "detalhe" as const,
        title: "O detalhe",
        text: "Forma, encaixe, textura e acabamento decididos juntos. Rusticidade com alto padrão.",
      },
    ],
    forWho: {
      title: "Para quem quer uma mobília única",
      text: "Com origem, essência e significado.",
    },
    pieces: {
      title: "Cada peça, sob encomenda",
      support: "Enviamos para todo o Brasil, Portugal e Espanha. Frete a combinar.",
    },
    process: {
      title: "Como funciona o pedido",
      steps: [
        { title: "Sessão com o especialista", text: "Conversamos sobre o seu espaço e o que ele pede." },
        { title: "Visita do especialista", text: "Quando necessário." },
        { title: "Orçamento e aprovação", text: "Você recebe o orçamento e aprova o pedido." },
        { title: "Confecção", text: "A peça é feita à mão." },
        { title: "Avaliação final", text: "A peça passa por uma avaliação final antes do envio." },
        { title: "Envio", text: "A peça segue para o seu endereço, com instalação quando necessário." },
      ],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        {
          q: "Como começo um projeto?",
          a: "Pelo formulário do site, que leva você a uma sessão com o nosso especialista.",
        },
        {
          q: "Qual é o prazo?",
          a: "O prazo depende do pedido e da disponibilidade do especialista.",
        },
        {
          q: "Vocês enviam para fora do Brasil?",
          a: "Enviamos para todo o Brasil, Portugal e Espanha. O frete é a combinar.",
        },
        {
          q: "Vocês fazem a instalação?",
          a: "Quando necessária, a instalação está incluída e é gratuita em todo o Rio Grande do Sul. Para outras localidades, a combinar.",
        },
        {
          q: "Que madeira vocês usam?",
          a: "Madeira nativa e sustentável.",
        },
      ],
    },
    closing: {
      title: "Conte o que o seu espaço pede",
      text: "Fale com o nosso especialista e comece o projeto da sua peça.",
    },
  },

  products: {
    seo: {
      title: "Peças e móveis em madeira nativa sob encomenda | MZ4 Ateliê",
      description:
        "Poltronas, aparadores, bancos, mesas, espelhos, esculturas e objetos autorais em madeira nativa e sustentável. Feitos à mão e sob encomenda, com envio para o Brasil, Portugal e Espanha.",
    },
    h1: "Peças que pertencem.",
    h2: "Mobiliário autoral em madeira nativa e sustentável, feito à mão e sob encomenda. Cada peça é única e trabalhada especialmente para você.",
    items: [
      {
        slug: "poltronas",
        title: "Poltronas",
        text: "Feitas à mão a partir da forma da madeira, para ocupar o espaço com presença e conforto.",
      },
      {
        slug: "aparadores",
        title: "Aparadores",
        text: "Apoio e presença na mesma peça, feitos à mão a partir da forma da madeira.",
      },
      {
        slug: "bancos",
        title: "Bancos",
        text: "Bancos autorais que acompanham a forma original da madeira e se adaptam ao seu espaço.",
      },
      {
        slug: "mesas-de-jantar",
        title: "Mesas de jantar",
        text: "A mesa que reúne a casa. Cada tampo é único e feito sob medida para o seu espaço.",
      },
      {
        slug: "mesas-de-centro",
        title: "Mesas de centro",
        text: "O centro do ambiente com origem e significado. Cada mesa é única e feita sob encomenda.",
      },
      {
        slug: "mesas-laterais",
        title: "Mesas laterais",
        text: "Apoio discreto, com a mesma essência das peças maiores. Feitas uma a uma.",
      },
      {
        slug: "espelhos",
        title: "Espelhos",
        text: "Molduras em madeira nativa que levam a textura do veio para a parede.",
      },
      {
        slug: "pecas-de-mesa",
        title: "Peças de mesa",
        text: "Peças para a mesa, na mesma madeira e com o mesmo cuidado dos móveis.",
      },
      {
        slug: "objetos-decorativos",
        title: "Objetos decorativos",
        text: "Objetos autorais em madeira nativa, para compor o ambiente com origem e significado.",
      },
      {
        slug: "esculturas",
        title: "Esculturas",
        text: "Peças em que a madeira é a própria forma. Cada escultura é única.",
      },
    ],
    empty: {
      title: "Sob encomenda",
      text: "Cada projeto nasce da conversa com o especialista.",
    },
    cta: {
      title: "Vamos conversar sobre a sua peça",
      text: "Fale com o nosso especialista e conte o que o seu espaço pede.",
    },
  },

  footer: {
    contact: "Contato",
    follow: "Instagram",
    legal: "Legal",
    cookies: "Política de cookies",
    notice: "Aviso legal e privacidade",
    rights: "Todos os direitos reservados.",
  },

  notFound: {
    title: "Página não encontrada",
    text: "Esta página não está por aqui. Volte ao início ou conheça as peças.",
  },

  legal: {
    seo: {
      title: "Aviso legal e privacidade | MZ4 Ateliê",
      description:
        "Identificação da empresa, condições de uso do site e como a MZ4 Ateliê trata os seus dados pessoais.",
    },
    h1: "Aviso legal e privacidade",
    updated: "Última atualização: 18/12/2026",
    sections: [
      {
        title: "1. Identificação",
        paragraphs: [
          "Este site pertence à MZ4 DECOR e CONSTRUÇÃO, que atua como MZ4 Ateliê. CNPJ: 55.549.997/0001-25. Endereço: Estrada dos Calegari, 5100, Pains, Santa Maria/RS, CEP 97140-000. E-mail: atelie@mz4atelie.com.br. WhatsApp: +55 55 99965-7668.",
        ],
      },
      {
        title: "2. Objeto do site",
        paragraphs: [
          "O site apresenta a marca e as peças do ateliê, todas feitas sob encomenda. Ele não realiza vendas nem pagamentos online. Orçamento e aprovação do pedido acontecem em contato direto com o nosso especialista.",
        ],
      },
      {
        title: "3. Informações sobre as peças",
        paragraphs: [
          "As peças são feitas à mão em madeira nativa e cada uma é única. As fotografias são ilustrativas e a peça final pode apresentar variações naturais da madeira. Valores, prazos e frete são definidos no orçamento.",
        ],
      },
      {
        title: "4. Propriedade intelectual",
        paragraphs: [
          "Textos, imagens, fotografias, marca e design deste site pertencem à MZ4 ou são usados com autorização. A reprodução, total ou parcial, depende de autorização prévia por escrito.",
        ],
      },
      {
        title: "5. Responsabilidade",
        paragraphs: [
          "Procuramos manter as informações atualizadas, mas elas podem mudar sem aviso. Não nos responsabilizamos por indisponibilidade temporária do site nem pelo conteúdo de sites de terceiros para os quais ele aponte, como Instagram e WhatsApp.",
        ],
      },
      {
        title: "6. Privacidade e dados pessoais",
        items: [
          {
            label: "Quem cuida dos seus dados",
            text: "A MZ4 DECOR e CONSTRUÇÃO, CNPJ 55.549.997/0001-25, responsável por este site.",
          },
          {
            label: "Quais dados coletamos",
            text: "Os que você nos informa ao falar com o ateliê: nome, telefone, e-mail e as informações do seu pedido.",
          },
          {
            label: "Para que usamos",
            text: "Para responder à sua mensagem, preparar o orçamento e acompanhar o seu pedido.",
          },
          {
            label: "Com quem compartilhamos",
            text: "Apenas com prestadores que nos ajudam a operar o site, como hospedagem, banco de dados e envio de e-mail. Esses prestadores podem armazenar dados fora do Brasil.",
          },
          {
            label: "Por quanto tempo guardamos",
            text: "Pelo tempo necessário para o atendimento e para cumprir obrigações legais.",
          },
          {
            label: "Seus direitos",
            text: "Conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir confirmação do tratamento, acesso, correção, eliminação e portabilidade dos seus dados, e revogar o seu consentimento. Se você está em Portugal ou na Espanha, também se aplica o Regulamento Geral de Proteção de Dados (RGPD).",
          },
          {
            label: "Como pedir",
            text: "Escreva para atelie@mz4atelie.com.br.",
          },
        ],
      },
      {
        title: "7. Lei aplicável e foro",
        paragraphs: [
          "Este aviso é regido pela legislação brasileira. Fica eleito o foro da Comarca de Santa Maria, RS, ressalvados os direitos do consumidor previstos em lei.",
        ],
      },
    ],
  },

  cookies: {
    seo: {
      title: "Política de cookies | MZ4 Ateliê",
      description: "Como o site da MZ4 Ateliê usa cookies e como você pode gerenciá-los.",
    },
    h1: "Política de cookies",
    updated: "Última atualização: 25/12/2026",
    sections: [
      {
        title: "1. O que são cookies",
        paragraphs: [
          "São pequenos arquivos que o site grava no seu navegador para funcionar e lembrar suas escolhas.",
        ],
      },
      {
        title: "2. Cookies que usamos",
        items: [
          {
            label: "Essenciais",
            text: "Necessários para o site funcionar, como o que lembra o idioma escolhido no menu. Não precisam de consentimento.",
          },
          {
            label: "Análise e marketing",
            text: "Este site não usa cookies de análise nem de marketing.",
          },
        ],
      },
      {
        title: "3. Como gerenciar",
        paragraphs: [
          "Você pode apagar ou bloquear cookies nas configurações do seu navegador. Bloquear os cookies essenciais pode afetar o funcionamento do site.",
        ],
      },
      {
        title: "4. Alterações",
        paragraphs: [
          "Esta política pode ser atualizada. A versão em vigor é sempre a publicada nesta página.",
        ],
      },
      {
        title: "5. Contato",
        paragraphs: ["Dúvidas: atelie@mz4atelie.com.br."],
      },
    ],
  },
};

export type Copy = typeof copy;
