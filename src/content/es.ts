import type { Copy } from "./pt";

/** Texto do site em espanhol da Espanha, com "tú". Mesma estrutura de pt.ts. */
export const es: Copy = {
  brand: "MZ4 Ateliê",
  tagline: "Mobiliario con esencia.",

  header: {
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    home: "Inicio",
    pieces: "Piezas",
    specialist: "Habla con nuestro especialista",
    language: "Idioma",
  },

  ui: {
    nav: "Principal",
    slogan: ["Mobiliario", "con esencia."],
    phrases: ["Madera nativa", "Hecho a mano", "Por encargo", "Para durar generaciones"],
    manifesto: "Manifiesto",
    wood: "La madera",
    woodAlt: "Veta de madera nativa",
    craft: "El oficio",
    craftAlt: "Sillón esculpido en madera nativa, en una sala de estar",
    atelier: "El taller",
    delivered: "Piezas entregadas",
    since: "Desde",
    making: "Haciendo muebles",
    years: "Años vinculados a la construcción",
    collection: "La colección",
    see: "Ver",
    order: "El encargo",
    orderTitle: ["Cómo funciona", "el encargo"],
    questions: "Dudas",
    faqTitle: ["Preguntas", "frecuentes"],
    closingTitle: ["Cuéntanos qué", "pide tu espacio"],
    categories: "Categorías",
    all: "Todas",
    enlarge: "Ampliar",
    alsoToOrder: "También por encargo",
    sawPiece: "¿Has visto una pieza que encaja en tu espacio? Cuéntaselo a nuestro especialista.",
    previous: "Foto anterior",
    next: "Foto siguiente",
    illustrative: "Ambientación ilustrativa",
    photosNote: "Piezas reales del taller. Parte de las fotos tiene ambientación ilustrativa.",
  },

  whatsapp: {
    first: "¡Hola! Vengo de la web de MZ4 Ateliê y me gustaría hablar con el especialista sobre una pieza.",
    hello: "¡Hola! Vengo de la web de MZ4 Ateliê. Me llamo {nome}.",
    looking: "Busco: {tipos}.",
  },

  buttons: {
    seePieces: "Ver las piezas",
    seeAllPieces: "Ver todas las piezas",
    specialist: "Habla con nuestro especialista",
    goHome: "Ir al inicio",
  },

  form: {
    title: "Habla con nuestro especialista",
    intro: "Deja tus datos y continúa la conversación con el especialista por WhatsApp.",
    types: "¿Qué tipo de pieza buscas? (opcional)",
    name: "Nombre",
    phone: "Teléfono con prefijo del país",
    email: "Correo electrónico (opcional)",
    message: "Cuéntanos sobre la pieza o el espacio (opcional)",
    consentBefore: "He leído y acepto el ",
    consentLink: "Aviso legal y privacidad",
    consentAfter: ".",
    submit: "Hablar con el especialista",
    sending: "Abriendo WhatsApp",
    close: "Cerrar",
    successTitle: "Datos recibidos",
    successText: "Ahora solo tienes que continuar la conversación con nuestro especialista en WhatsApp.",
    successButton: "Continuar en WhatsApp",
    errorText: "No se han podido enviar los datos. Inténtalo de nuevo o escríbenos directamente por WhatsApp.",
    errorButton: "Abrir WhatsApp",
    invalidName: "Escribe tu nombre.",
    invalidPhone: "Escribe un teléfono con prefijo del país.",
    invalidEmail: "Revisa el correo electrónico.",
    invalidConsent: "Tienes que aceptar para enviar.",
  },

  home: {
    seo: {
      title: "MZ4 Ateliê | Mobiliario de autor en madera nativa",
      description:
        "Mobiliario de autor en madera nativa y sostenible, hecho a mano y por encargo en Brasil. Piezas únicas con origen, esencia y significado, hechas para durar.",
    },
    hero: {
      h1: "Mobiliario con esencia.",
      support: "Piezas de autor en madera nativa y sostenible, hechas a mano y por encargo, para durar generaciones.",
    },
    manifesto: [
      "Toda pieza empieza en un lugar. Nuestro trabajo es respetar la forma que el tiempo le dio.",
      "Cada proyecto es personalizado y hecho a mano, del primer trazo al último acabado. Cada detalle forma parte de la pieza y la moldea. Siempre orgánico. Para nosotros, el oficio siempre acompaña a la madera.",
      "MZ4 trabaja con los valores de la familia: respeto, unión y pertenencia. Están en cada unión y en cada acabado.",
      "Por eso cada pieza es única y está pensada para durar. Llega a tu espacio como parte de él y se queda para quien venga después.",
    ],
    essences: {
      title: "Dos esencias en cada pieza",
      items: [
        {
          title: "Esencia del lugar",
          text: "La madera nativa da origen e identidad a la pieza. Llega a tu espacio y pasa a pertenecer a él.",
        },
        {
          title: "Esencia del oficio",
          text: "El trabajo es manual, del primer trazo al último acabado, siempre acompañando a la madera.",
        },
      ],
    },
    pillars: [
      {
        key: "lugar",
        title: "El lugar",
        text: "Madera nativa y sostenible, con forma e historia propias.",
      },
      {
        key: "mao",
        title: "La mano",
        text: "Cada proyecto es personalizado y hecho a mano, del dibujo al acabado.",
      },
      {
        key: "detalhe",
        title: "El detalle",
        text: "Forma, ensamblaje, textura y acabado decididos juntos. Carácter natural con acabado de alta gama.",
      },
    ],
    forWho: {
      title: "Para quien quiere un mobiliario único",
      text: "Con origen, esencia y significado.",
    },
    pieces: {
      title: "Cada pieza, por encargo",
      support: "Enviamos a todo Brasil, Portugal y España. Coste de envío a convenir.",
    },
    process: {
      title: "Cómo funciona el encargo",
      steps: [
        { title: "Sesión con el especialista", text: "Hablamos sobre tu espacio y lo que pide." },
        { title: "Visita del especialista", text: "Cuando es necesario." },
        { title: "Presupuesto y aprobación", text: "Recibes el presupuesto y apruebas el encargo." },
        { title: "Elaboración", text: "La pieza se hace a mano." },
        { title: "Revisión final", text: "La pieza pasa por una revisión final antes del envío." },
        { title: "Envío", text: "La pieza viaja a tu dirección, con instalación cuando es necesario." },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Cómo empiezo un proyecto?",
          a: "Con el formulario de la web, que te lleva a una sesión con nuestro especialista.",
        },
        {
          q: "¿Cuál es el plazo?",
          a: "El plazo depende del encargo y de la disponibilidad del especialista.",
        },
        {
          q: "¿Enviáis fuera de Brasil?",
          a: "Enviamos a todo Brasil, Portugal y España. El coste del envío es a convenir.",
        },
        {
          q: "¿Hacéis la instalación?",
          a: "Cuando es necesaria, la instalación está incluida y es gratuita en todo el estado de Rio Grande do Sul, en Brasil. Para otros lugares, a convenir.",
        },
        {
          q: "¿Qué madera usáis?",
          a: "Madera nativa y sostenible.",
        },
      ],
    },
    closing: {
      title: "Cuéntanos qué pide tu espacio",
      text: "Habla con nuestro especialista y empieza el proyecto de tu pieza.",
    },
  },

  products: {
    seo: {
      title: "Muebles de madera nativa por encargo | MZ4 Ateliê",
      description:
        "Sillones, aparadores, bancos, mesas, espejos, esculturas y objetos de autor en madera nativa y sostenible. Hechos a mano y por encargo, con envío a Brasil, Portugal y España.",
    },
    h1: "Piezas que pertenecen.",
    h2: "Mobiliario de autor en madera nativa y sostenible, hecho a mano y por encargo. Cada pieza es única y está trabajada especialmente para ti.",
    items: [
      {
        slug: "poltronas",
        title: "Sillones",
        text: "Hechos a mano a partir de la forma de la madera, para ocupar el espacio con presencia y comodidad.",
      },
      {
        slug: "aparadores",
        title: "Aparadores",
        text: "Apoyo y presencia en la misma pieza, hechos a mano a partir de la forma de la madera.",
      },
      {
        slug: "bancos",
        title: "Bancos",
        text: "Bancos de autor que siguen la forma original de la madera y se adaptan a tu espacio.",
      },
      {
        slug: "mesas-de-jantar",
        title: "Mesas de comedor",
        text: "La mesa que reúne la casa. Cada tablero es único y está hecho a medida para tu espacio.",
      },
      {
        slug: "mesas-de-centro",
        title: "Mesas de centro",
        text: "El centro del ambiente, con origen y significado. Cada mesa es única y hecha por encargo.",
      },
      {
        slug: "mesas-laterais",
        title: "Mesas auxiliares",
        text: "Apoyo discreto, con la misma esencia de las piezas grandes. Hechas una a una.",
      },
      {
        slug: "espelhos",
        title: "Espejos",
        text: "Marcos de madera nativa que llevan la textura de la veta a la pared.",
      },
      {
        slug: "pecas-de-mesa",
        title: "Piezas de mesa",
        text: "Piezas para la mesa, en la misma madera y con el mismo cuidado que los muebles.",
      },
      {
        slug: "objetos-decorativos",
        title: "Objetos decorativos",
        text: "Objetos de autor en madera nativa, para completar el ambiente con origen y significado.",
      },
      {
        slug: "esculturas",
        title: "Esculturas",
        text: "Piezas en las que la madera es la propia forma. Cada escultura es única.",
      },
    ],
    empty: {
      title: "Por encargo",
      text: "Cada proyecto nace de la conversación con el especialista.",
    },
    cta: {
      title: "Hablemos de tu pieza",
      text: "Habla con nuestro especialista y cuéntanos qué pide tu espacio.",
    },
  },

  footer: {
    contact: "Contacto",
    follow: "Instagram",
    legal: "Legal",
    cookies: "Política de cookies",
    notice: "Aviso legal y privacidad",
    rights: "Todos los derechos reservados.",
  },

  notFound: {
    title: "Página no encontrada",
    text: "Esta página no está por aquí. Vuelve al inicio o descubre las piezas.",
  },

  legal: {
    seo: {
      title: "Aviso legal y privacidad | MZ4 Ateliê",
      description:
        "Identificación de la empresa, condiciones de uso de la web y cómo trata MZ4 Ateliê tus datos personales.",
    },
    h1: "Aviso legal y privacidad",
    updated:
      "Última actualización: 18/12/2026. Este texto es una traducción. Si hay alguna diferencia, prevalece la versión en portugués.",
    sections: [
      {
        title: "1. Identificación",
        paragraphs: [
          "Esta web pertenece a MZ4 DECOR e CONSTRUÇÃO, que opera como MZ4 Ateliê. Registro de empresa en Brasil (CNPJ): 55.549.997/0001-25. Dirección: Estrada dos Calegari, 5100, Pains, Santa Maria/RS, CEP 97140-000, Brasil. Correo electrónico: atelie@mz4atelie.com.br. WhatsApp: +55 55 99965-7668.",
        ],
      },
      {
        title: "2. Objeto de la web",
        paragraphs: [
          "La web presenta la marca y las piezas del taller, todas hechas por encargo. No realiza ventas ni pagos en línea. El presupuesto y la aprobación del encargo se hacen en contacto directo con nuestro especialista.",
        ],
      },
      {
        title: "3. Información sobre las piezas",
        paragraphs: [
          "Las piezas se hacen a mano en madera nativa y cada una es única. Las fotografías son ilustrativas y la pieza final puede presentar variaciones naturales de la madera. Los precios, los plazos y el envío se definen en el presupuesto.",
        ],
      },
      {
        title: "4. Propiedad intelectual",
        paragraphs: [
          "Los textos, las imágenes, las fotografías, la marca y el diseño de esta web pertenecen a MZ4 o se usan con autorización. La reproducción, total o parcial, requiere autorización previa por escrito.",
        ],
      },
      {
        title: "5. Responsabilidad",
        paragraphs: [
          "Procuramos mantener la información actualizada, pero puede cambiar sin previo aviso. No nos hacemos responsables de la indisponibilidad temporal de la web ni del contenido de webs de terceros a las que enlaza, como Instagram y WhatsApp.",
        ],
      },
      {
        title: "6. Privacidad y datos personales",
        items: [
          {
            label: "Quién cuida de tus datos",
            text: "MZ4 DECOR e CONSTRUÇÃO, CNPJ 55.549.997/0001-25, responsable de esta web.",
          },
          {
            label: "Qué datos recogemos",
            text: "Los que nos facilitas al hablar con el taller: nombre, teléfono, correo electrónico y la información de tu encargo.",
          },
          {
            label: "Para qué los usamos",
            text: "Para responder a tu mensaje, preparar el presupuesto y hacer el seguimiento de tu encargo.",
          },
          {
            label: "Con quién los compartimos",
            text: "Solo con proveedores que nos ayudan a operar la web, como alojamiento, base de datos y envío de correo. Estos proveedores pueden almacenar datos fuera de Brasil.",
          },
          {
            label: "Cuánto tiempo los guardamos",
            text: "El tiempo necesario para atenderte y para cumplir obligaciones legales.",
          },
          {
            label: "Tus derechos",
            text: "Según la Ley General de Protección de Datos de Brasil (Ley 13.709/2018), puedes pedir la confirmación del tratamiento, el acceso, la corrección, la eliminación y la portabilidad de tus datos, y revocar tu consentimiento. Si estás en Portugal o en España, también se aplica el Reglamento General de Protección de Datos (RGPD).",
          },
          {
            label: "Cómo pedirlo",
            text: "Escribe a atelie@mz4atelie.com.br.",
          },
        ],
      },
      {
        title: "7. Ley aplicable y jurisdicción",
        paragraphs: [
          "Este aviso se rige por la legislación brasileña. Son competentes los tribunales de la Comarca de Santa Maria, RS, Brasil, sin perjuicio de los derechos del consumidor previstos por la ley.",
        ],
      },
    ],
  },

  cookies: {
    seo: {
      title: "Política de cookies | MZ4 Ateliê",
      description: "Cómo usa cookies la web de MZ4 Ateliê y cómo puedes gestionarlas.",
    },
    h1: "Política de cookies",
    updated:
      "Última actualización: 25/12/2026. Este texto es una traducción. Si hay alguna diferencia, prevalece la versión en portugués.",
    sections: [
      {
        title: "1. Qué son las cookies",
        paragraphs: ["Son pequeños archivos que la web guarda en tu navegador para funcionar y recordar tus elecciones."],
      },
      {
        title: "2. Cookies que usamos",
        items: [
          {
            label: "Esenciales",
            text: "Necesarias para que la web funcione, como la que recuerda el idioma elegido en el menú. No requieren consentimiento.",
          },
          {
            label: "Análisis y marketing",
            text: "Esta web no usa cookies de análisis ni de marketing.",
          },
        ],
      },
      {
        title: "3. Cómo gestionarlas",
        paragraphs: [
          "Puedes borrar o bloquear las cookies en los ajustes de tu navegador. Bloquear las cookies esenciales puede afectar al funcionamiento de la web.",
        ],
      },
      {
        title: "4. Cambios",
        paragraphs: ["Esta política puede actualizarse. La versión vigente es siempre la publicada en esta página."],
      },
      {
        title: "5. Contacto",
        paragraphs: ["Dudas: atelie@mz4atelie.com.br."],
      },
    ],
  },
};
