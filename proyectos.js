/* =========================================================
   PROYECTOS — edita solo este archivo para cambiar el portafolio
   ---------------------------------------------------------
   titulo      Nombre del proyecto (se muestra en grande en el índice)
   categoria   Editorial · Digital · Marca ... (los filtros se arman solos)
   tipo        Etiqueta chica: "Memoria anual", "Libro", "Plan comunal", "Sitio web"...
   cliente     Institución o marca
   formato     Ej: "130 págs." o "Web responsive"
   anio        Año
   destacado   true = aparece arriba como tarjeta grande (ideal: 3)
   imagen      Imagen principal (portada) → "img/carpeta/portada.jpg"
   galeria     Imágenes extra para la ficha
   enlace      (opcional) link al proyecto publicado
   color       Color de respaldo mientras carga la imagen
   descripcion Texto de la ficha
   problema    (opcional) Qué había que resolver
   solucion    (opcional) Qué se hizo
   rol         (opcional) Mi participación / modalidad
   tecnologias (opcional) Herramientas usadas
   nota        (opcional) Aclaración al pie de la ficha
   ediciones   (opcional) Serie: lista de ediciones { titulo, etiqueta, ...campos } que se muestran como pestañas en una sola ficha
   ========================================================= */

const g = (carpeta, n) => Array.from({ length: n }, (_, i) => `img/${carpeta}/${String(i + 1).padStart(2, "0")}.jpg`);

const PROYECTOS = [
  {
    titulo: "Red de Parques Urbanos Biobío",
    categoria: "Digital",
    tipo: "Estrategia + marca + web + IA",
    cliente: "Seremi MINVU Biobío",
    formato: "Estrategia, identidad, redes y sitio",
    anio: 2026,
    destacado: true,
    imagen: "img/parques-biobio/portada.jpg",
    galeria: ["img/parques-biobio/sitio-01.jpg", "img/parques-biobio/sitio-02.jpg", "img/parques-biobio/presentacion.jpg", ...g("parques-biobio", 6)],
    enlace: "https://parques.minvubiobio.cl/",
    color: "#174D38",
    descripcion:
      "«Tres parques, una sola red viva». Estrategia comunicacional para unir Cerro Caracol, Humedal Los Batros y Parque del Carbón en una sola red, con una cuenta de Instagram, el sitio web como fuente oficial y EcoGuía, un asistente con IA que responde las 24 horas.",
    problema:
      "La ciudadanía preguntaba mucho y no recibía respuesta: en un año de mensajes directos, el 39 % de las conversaciones de Cerro Caracol y el 28 % de las de Los Batros quedaron sin respuesta, con esperas típicas de 8 a 13 horas y casi un tercio de las preguntas fuera del horario de oficina.",
    solucion:
      "Un ecosistema donde cada canal tiene un rol: el sitio con estado en vivo, agenda con inscripción y preguntas frecuentes; @parquesurbanosbiobio como voz de la red, creciendo con publicaciones colaborativas; EcoGuía para la atención inmediata; y un panel donde el coordinador abre o cierra un parque y la historia de Instagram se publica sola. Incluye marca, paleta, fauna nativa ilustrada, plantillas, línea editorial, plan de lanzamiento de seis semanas y metas medibles.",
    rol: "Proyecto institucional, desde el área digital de la Seremi. Diagnóstico, estrategia, identidad visual, piezas para redes, sitio web, EcoGuía y automatización.",
    tecnologias: "Análisis de datos · Identidad visual · Ilustración · Desarrollo web · IA (EcoGuía) · Automatización",
    decisiones: [
      {
        decision: "Una voz común para la red, sin apagar las cuentas de cada parque.",
        porque: "Cada parque atendía sus mensajes por separado y muchos quedaban sin respuesta. @parquesurbanosbiobio concentra la comunicación de la red y suma a las cuentas de cada parque con publicaciones colaborativas.",
      },
      {
        decision: "El sitio web como fuente oficial.",
        porque: "Horarios, estado, agenda y preguntas frecuentes se actualizan en un solo lugar. Las redes y EcoGuía remiten ahí en vez de repetir información que puede quedar desactualizada.",
      },
      {
        decision: "Un asistente con IA para la primera respuesta.",
        porque: "Las esperas típicas eran de 8 a 13 horas y casi un tercio de las preguntas llegaba fuera del horario de oficina. EcoGuía responde al instante, a cualquier hora, con la información del sitio.",
      },
      {
        decision: "Abrir o cerrar un parque con un solo gesto.",
        porque: "Un cierre por mantención o por un imprevisto tiene que avisarse de inmediato. Si depende de diseñar y subir una pieza a mano, el aviso llega tarde.",
      },
    ],
    flujo: {
      titulo: "Flujo: un parque cambia de estado",
      pasos: [
        { quien: "Coordinador", paso: "Abre o cierra el parque desde el panel." },
        { quien: "Sitio web", paso: "Actualiza el estado en vivo en la portada y en la ficha del parque." },
        { quien: "Instagram", paso: "Se publica sola la historia con el aviso." },
        { quien: "EcoGuía", paso: "Responde con el estado del día a quien pregunte." },
      ],
    },
    demo: {
      src: "img/parques-biobio/demo.mp4",
      alt: "Recorrido por el sitio de la Red de Parques: estado en vivo de cada parque y consulta a EcoGuía sobre el horario de Cerro Caracol.",
      pie: "Interacción real en parques.minvubiobio.cl · sin sonido",
    },
  },
  {
    titulo: "Sitio web Seremi MINVU Biobío",
    categoria: "Digital",
    tipo: "Sitio institucional",
    cliente: "Seremi MINVU Biobío",
    formato: "WordPress · tema a medida",
    anio: 2026,
    destacado: false,
    imagen: "img/minvu-biobio-web/portada.jpg",
    galeria: g("minvu-biobio-web", 3),
    enlace: "https://minvubiobio.cl/",
    color: "#0A132D",
    descripcion:
      "Sitio oficial de la Secretaría Regional de Vivienda y Urbanismo del Biobío: noticias, programas ministeriales, biblioteca de documentos, cuentas públicas y autoridades, con la línea gráfica de Gobierno de Chile.",
    problema:
      "La información de la Seremi estaba repartida entre noticias, programas y documentos técnicos, y a la gente le costaba encontrar lo que le tocaba a su comuna o el trámite que necesitaba.",
    solucion:
      "Un buscador como puerta de entrada («Busca noticias, programas, documentos o tu comuna») con accesos a las consultas frecuentes; una sección Territorio que filtra por provincia y comuna y junta en una sola vista las noticias, programas y documentos de ese lugar; noticias por área temática; y opciones de accesibilidad (alto contraste y tamaño de texto). La analítica solo se activa si la persona la acepta.",
    rol: "Proyecto institucional, desde el área digital de la Seremi. Diseño, desarrollo del tema WordPress y administración del sitio.",
    tecnologias: "WordPress · Tema a medida (PHP) · Design tokens · Accesibilidad · Analítica con consentimiento",
  },
  {
    titulo: "Kit Redes El Conce 2026",
    categoria: "Digital",
    tipo: "Kit gráfico + manual web",
    cliente: "Deportes Concepción",
    formato: "Plantillas Canva + sitio web",
    anio: 2026,
    destacado: false,
    imagen: "img/kit-2026/portada.jpg",
    galeria: ["img/kit-2026/01.jpg", "img/kit-2026/02.jpg"],
    enlace: "https://elconce.cl/kit2026/",
    color: "#140A22",
    descripcion:
      "Kit gráfico para redes sociales de la temporada 2026, el año de los 60 años del club y su regreso a Primera División. Incluye un sistema de plantillas en Canva para el día de partido (Próximo partido, Hoy juega el Conce, Comenzó el partido, Medio tiempo, Fin del partido, Jugador destacado) y un manual estratégico web de 14 capítulos: relato, tono de voz, fotografía, paleta (lila, blanco y un dorado reservado para los hitos), tipografía, motion, protocolo de crisis y checklist de publicación. Está pensado para que cualquier persona del club publique con coherencia, aunque no sea diseñadora.",
    problema:
      "El club volvió a Primera División en su aniversario 60 y publica a diario con un equipo sin formación en diseño.",
    solucion:
      "Un sistema en Canva organizado en cuatro capas editoriales (Informativa, Épica, Identidad e Institucional), cada una con su tono, criterio fotográfico y plantilla maestra, más reglas de color y tipografía, texturas, catálogo de piezas y protocolos de publicación y de crisis.",
    rol: "Freelance. Diseño del sistema completo y redacción del manual de uso.",
    tecnologias: "Canva · Sistemas de diseño · Identidad visual · Motion para reels y stories · HTML/CSS",
  },
  {
    titulo: "Reels informativos MINVU Biobío",
    categoria: "Video",
    tipo: "Serie · 6 reels",
    cliente: "Seremi MINVU Biobío",
    formato: "Video vertical 9:16",
    anio: 2026,
    destacado: false,
    rol: "Proyecto institucional, desde el área de comunicaciones de la Seremi. Guion, edición, gráfica y animación.",
    ediciones: [
      {
        titulo: "Reel desvíos Esmeralda",
        etiqueta: "Desvíos Esmeralda",
        tipo: "Mapa animado",
        formato: "Reel · 58 s",
        anio: 2026,
        imagen: "img/reels/esmeralda-portada.jpg",
        galeria: ["img/reels/esmeralda-01.jpg"],
        video: "img/reels/esmeralda-clip.mp4",
        enlace: "https://www.instagram.com/p/DgNaL4HzhV8/",
        color: "#0E1A33",
        descripcion:
          "Los cambios de tránsito por las obras de emergencia en el paso sobre nivel Esmeralda, en Concepción, explicados día por día sobre un mapa animado: vías cortadas en rojo, vías habilitadas en turquesa y sentidos únicos en amarillo, con vehículos que recorren los nuevos trazados. Publicado en colaboración con Serviu Biobío.",
        tecnologias: "Cartografía OpenStreetMap · Motion graphics · Edición de video",
      },
      {
        titulo: "Reel ciclovías del Biobío",
        etiqueta: "Ciclovías",
        tipo: "Datos animados",
        formato: "Reel · 55 s",
        anio: 2026,
        imagen: "img/reels/ciclovias-portada.jpg",
        galeria: ["img/reels/ciclovias-01.jpg"],
        video: "img/reels/ciclovias-clip.mp4",
        enlace: "https://www.instagram.com/p/DfCm2cezAZn/",
        color: "#1460BF",
        descripcion:
          "«¿Por dónde pedalea más gente en Concepción?». Los 139,9 km de ciclovías de la región y los datos de 23 contadores de viajes convertidos en un reel: ranking de las ciclovías más usadas, curva de horas punta y tomas en terreno, cerrando con una pregunta para abrir conversación en comentarios.",
        tecnologias: "Visualización de datos · Motion graphics · Grabación y edición",
      },
      {
        titulo: "Reel Quidico",
        etiqueta: "Quidico",
        tipo: "Mini documental",
        formato: "Reel · 2 min",
        anio: 2026,
        imagen: "img/reels/quidico-portada.jpg",
        galeria: ["img/reels/quidico-01.jpg"],
        video: "img/reels/quidico-clip.mp4",
        enlace: "https://www.instagram.com/p/Db9L9ELiVKF/",
        color: "#2B2F33",
        descripcion:
          "«Quidico: mujeres que mantienen viva su identidad». Historia de la primera Red de Mujeres Artesanas de Quidico, impulsada por el Programa para Pequeñas Localidades: testimonios con subtítulos, detalle de tejidos y artesanías, y el paisaje de la costa de Arauco. Parte de la serie #HistoriasDelBiobío.",
        tecnologias: "Grabación en terreno · Entrevistas · Edición y subtitulado",
      },
      {
        titulo: "Reel Taller de Alfabetización Digital",
        etiqueta: "Alfabetización digital",
        tipo: "Testimonios",
        formato: "Reel · 52 s",
        anio: 2026,
        imagen: "img/reels/alfabetizacion-portada.jpg",
        galeria: ["img/reels/alfabetizacion-01.jpg"],
        video: "img/reels/alfabetizacion-clip.mp4",
        enlace: "https://www.instagram.com/reel/De6-JxmBfaE/",
        color: "#23206B",
        descripcion:
          "«Ahora lo puedo hacer todo yo sola». Gema y Marta, vecinas de Pedro del Río Zañartu, cuentan cómo aprendieron a usar WhatsApp, Google Lens y otras herramientas digitales por su cuenta en el Taller de Alfabetización Digital, parte del Programa de Capacitación en Sostenibilidad Urbana que el MINVU desarrolla con vecinos y vecinas de Ribera Norte, en Concepción.",
        tecnologias: "Grabación en terreno · Entrevistas · Edición y subtitulado",
      },
      {
        titulo: "Reels Plataforma BLOQUS",
        etiqueta: "BLOQUS",
        tipo: "2 reels · entrevista + gráfica",
        formato: "Reels · 1 min y 1 min 20 s",
        anio: 2026,
        imagen: "img/reels/bloqus-portada.jpg",
        galeria: ["img/reels/bloqus-01.jpg", "img/reels/madera-portada.jpg", "img/reels/madera-01.jpg"],
        video: "img/reels/bloqus-clip.mp4",
        enlace: "https://www.instagram.com/p/DgQZy_phBzq/",
        enlaceTexto: "Reel 1: el proyecto",
        enlace2: "https://www.instagram.com/p/DgdRljSBdv9/",
        enlace2Texto: "Reel 2: casa de madera",
        color: "#2A1660",
        descripcion:
          "Dos reels sobre Plataforma BLOQUS, iniciativa de la Escuela de Arquitectura de la Universidad San Sebastián financiada por Corfo y con el MINVU como mandante: vivienda industrializada en madera, fabricada por una cadena de pymes locales. En el primero, el director explica cómo nace el proyecto; en el segundo, «¿Y si tu casa propia fuera de madera?», una académica presenta la vivienda DS49 de dos pisos, ampliable en ambos niveles, y el prototipo que se montará en el campus. Entrevistas con subtítulos, renders y maquetas, y gráficas animadas que resumen las ideas clave.",
        tecnologias: "Grabación y entrevista · Motion graphics · Edición y subtitulado",
      },
    ],
  },
  {
    titulo: "Control financiero",
    categoria: "Dashboards",
    tipo: "Plataforma web + n8n",
    cliente: "Deportes Concepción",
    formato: "App web con roles",
    anio: 2025,
    destacado: true,
    imagen: "img/finanzas/portada.jpg",
    galeria: ["img/finanzas/01.jpg", "img/finanzas/02.jpg", "img/finanzas/03.jpg", "img/finanzas/04.jpg"],
    color: "#140A22",
    descripcion:
      "Plataforma de control financiero y conciliación bancaria para el club: de las planillas sueltas a una vista única del presupuesto.",
    problema:
      "El club conciliaba movimientos bancarios y rendiciones de gastos a mano, en planillas separadas. Clasificar cada movimiento tomaba tiempo y no había una vista clara del presupuesto.",
    solucion:
      "Una plataforma web con acceso por roles. Carga las cartolas del banco, detecta duplicados y categoriza cada movimiento con reglas. El dashboard resume resultado, liquidez y las tareas de la semana; la conciliación cruza cada giro con las facturas de Nubox y sugiere coincidencias; la caja proyectada anticipa semana a semana cuándo el saldo quedaría en rojo. Además compara el gasto con el presupuesto anual, recibe rendiciones desde el celular y ofrece un asistente con IA para consultar los datos.",
    rol: "Freelance. Diseño, desarrollo y mantención completos, desde la base de datos hasta la interfaz y las automatizaciones.",
    tecnologias: "PHP · MySQL · JavaScript · n8n · Integración Nubox · Google Sheets y Drive · API de IA",
    nota: "Herramienta interna: capturas reales de la app con cifras, nombres y RUT cambiados.",
  },
  {
    titulo: "Panel de redes sociales",
    categoria: "Dashboards",
    tipo: "Dashboard + reportes automáticos",
    cliente: "Seremi MINVU Biobío",
    formato: "Panel web interno",
    anio: 2025,
    destacado: false,
    imagen: "img/redes-meta/portada.jpg",
    galeria: ["img/redes-meta/01.jpg", "img/redes-meta/02.jpg", "img/redes-meta/03.jpg"],
    color: "#16233F",
    descripcion:
      "Panel de seguimiento que reúne las métricas de las cuentas institucionales, guarda su historial y genera reportes sin trabajo manual.",
    problema:
      "La institución gestiona varias cuentas. Medir cada publicación implicaba revisar cada plataforma por separado y armar reportes a mano, sin historial para comparar períodos.",
    solucion:
      "Un panel que reúne las métricas mediante la API de Meta y guarda el historial desde abril para ver tendencias. Filtra por cuenta, período y plataforma; muestra alcance semanal, publicaciones destacadas, el mejor día y horario para publicar y el estado de cada cuenta. Además sigue los hashtags de campañas, rankea barrios y localidades por cobertura, compara con cuentas de referencia y redacta con IA un balance semanal.",
    rol: "Proyecto institucional. Diseño y desarrollo completos, desde la integración de datos hasta los reportes.",
    tecnologias: "Meta Graph API · PHP · MySQL · n8n · Gemini",
    nota: "Herramienta interna: capturas reales del panel con las cuentas renombradas.",
  },
  {
    titulo: "Memoria Web El Conce",
    categoria: "Digital",
    tipo: "Sitio web",
    cliente: "Deportes Concepción",
    formato: "Web responsive",
    anio: 2025,
    destacado: false,
    imagen: "img/memoria-web-2025/portada.jpg",
    galeria: [],
    enlace: "https://elconce.cl/memoria2025/",
    color: "#1A0B33",
    descripcion:
      "Versión web de la Memoria Anual 2025 de Deportes Concepción: la temporada del ascenso a Primera División contada en un sitio con cifras destacadas, logros, planteles, área comercial, institucionalidad y estados financieros, más la memoria en PDF hojeable.",
    rol: "Freelance. Diagramación del PDF y desarrollo de la versión web.",
    tecnologias: "Diagramación editorial · HTML · CSS · JavaScript",
  },
  {
    titulo: "MINVU 60 Años",
    categoria: "Editorial",
    tipo: "Libro",
    cliente: "Seremi MINVU Biobío",
    formato: "98 págs.",
    anio: 2025,
    destacado: true,
    imagen: "img/minvu-60/portada.jpg",
    galeria: g("minvu-60", 4),
    color: "#1F3C9C",
    descripcion:
      "«Viviendo la ciudad, transformando el futuro urbano». Libro que registra los seminarios y conversatorios que la Seremi MINVU Biobío realizó junto a universidades en el marco de los 60 años del Ministerio de Vivienda y Urbanismo.",
    problema: "Los seminarios y conversatorios de los 60 años del Ministerio debían quedar respaldados más allá de cada jornada, como archivo histórico del proceso.",
    solucion: "Un libro que ordena el ciclo por capítulos, con portadillas numeradas, retratos de entrevistados, citas destacadas, fotografía urbana a página completa y cartografía.",
    rol: "Proyecto institucional, desde el área de comunicaciones de la Seremi. Diseño, diagramación y gran parte de la fotografía.",
  },
  {
    titulo: "Chaos in the Sun 2025",
    categoria: "Editorial",
    tipo: "Photobook",
    cliente: "Chaos in the Sun · España",
    formato: "104 págs.",
    anio: 2025,
    destacado: false,
    imagen: "img/chaos-2025/portada.jpg",
    galeria: g("chaos-2025", 6),
    color: "#141414",
    descripcion:
      "Photobook del festival Oi! más grande de España: tres días —pre party, viernes y sábado— y bandas de Inglaterra, Alemania, Japón, Australia, Estados Unidos, Suecia, Canadá y España. Un lenguaje de collage con fotos superpuestas, etiquetas de papel rasgado para cada banda, blanco y negro de alto contraste y color reservado para los momentos clave.",
    rol: "Proyecto internacional a distancia. Diseño y diagramación del libro.",
    tecnologias: "InDesign · Photoshop · Tratamiento fotográfico · Preprensa",
  },
  {
    titulo: "Memorias anuales Deportes Concepción",
    categoria: "Editorial",
    tipo: "Serie · 3 memorias",
    cliente: "Deportes Concepción",
    formato: "282 págs. en total",
    anio: "2023–2025",
    destacado: false,
    rol: "Freelance. Diseño y diagramación, tres temporadas seguidas.",
    ediciones: [
      {
        titulo: "Memoria DCC 2025",
        etiqueta: "2025",
        tipo: "Memoria anual",
        formato: "130 págs.",
        anio: 2025,
        imagen: "img/dcc-2025/portada.jpg",
        galeria: g("dcc-2025", 4),
        color: "#24123F",
        descripcion:
          "Memoria anual de la temporada del ascenso. Sistema editorial con titulares condensados, fichas de plantel, fotografía deportiva a sangre y una sección financiera integrada a la misma identidad lila del club.",
      },
      {
        titulo: "Memoria DCC 2024",
        etiqueta: "2024",
        tipo: "Memoria anual",
        formato: "105 págs.",
        anio: 2024,
        imagen: "img/dcc-2024/portada.jpg",
        galeria: g("dcc-2024", 4),
        color: "#4A2A86",
        descripcion:
          "Memoria del año del título de Segunda División y el ascenso a Primera B. Infografías de redes sociales y diversidad, páginas de figura del plantel y una portada fotográfica de alto impacto.",
      },
      {
        titulo: "Memoria DCC 2023",
        etiqueta: "2023",
        tipo: "Memoria anual",
        formato: "47 págs. · horizontal",
        anio: 2023,
        imagen: "img/dcc-2023/portada.jpg",
        galeria: g("dcc-2023", 4),
        color: "#C8B9E6",
        descripcion:
          "Memoria anual en formato apaisado: historia del club, plantel por línea, organigrama y gestión comercial, con duotonos lila sobre la fotografía de archivo.",
      },
    ],
  },
  {
    titulo: "Planes de Desarrollo Comunal",
    categoria: "Editorial",
    tipo: "Serie · 3 PLADECO",
    cliente: "Universidad del Bío-Bío (consultora) · Municipalidades de Coronel, Penco y Los Ángeles",
    formato: "270 págs. en total",
    anio: "2019–2022",
    destacado: false,
    rol: "Freelance para la consultora de la Universidad del Bío-Bío. Diseño y diagramación.",
    ediciones: [
      {
        titulo: "PLADECO Coronel",
        etiqueta: "Coronel",
        tipo: "Plan comunal",
        cliente: "Municipalidad de Coronel · Universidad del Bío-Bío",
        formato: "116 págs. · horizontal",
        anio: 2022,
        imagen: "img/pladeco-coronel/portada.jpg",
        galeria: g("pladeco-coronel", 4),
        color: "#F0A15A",
        descripcion:
          "Plan de Desarrollo Comunal 2022–2026. Un documento técnico extenso hecho legible: degradados naranja–violeta como sistema de color, árboles de problemas diagramados, tablas y fotografía documental del territorio.",
      },
      {
        titulo: "PLADECO Penco",
        etiqueta: "Penco",
        tipo: "Plan comunal",
        cliente: "Municipalidad de Penco · Universidad del Bío-Bío",
        formato: "72 págs. · horizontal",
        anio: 2020,
        imagen: "img/pladeco-penco/portada.jpg",
        galeria: g("pladeco-penco", 4),
        color: "#E6E2DA",
        descripcion:
          "Plan de Desarrollo Comunal 2020–2027. Cada eje estratégico tiene su propio color, con mapas de iniciativas, gráficos de diagnóstico y fotografía de la comunidad.",
      },
      {
        titulo: "PLADECO Los Ángeles",
        etiqueta: "Los Ángeles",
        tipo: "Plan comunal",
        cliente: "Municipalidad de Los Ángeles · Universidad del Bío-Bío",
        formato: "82 págs. · horizontal",
        anio: 2019,
        imagen: "img/pladeco-los-angeles/portada.jpg",
        galeria: g("pladeco-los-angeles", 5),
        color: "#FF8300",
        descripcion:
          "Plan de Desarrollo Comunal 2019–2024, elaborado por la Universidad del Bío-Bío para la Municipalidad de Los Ángeles. Diagramado sobre la identidad municipal (azul Pantone 300, naranja Pantone 151 y Open Sans): fotografía aérea de la comuna, mapas y gráficos de caracterización, un diagrama del sistema de desarrollo comunal, matrices de planificación con un color por lineamiento y mapas de iniciativas para cada delegación territorial.",
      },
    ],
  },
  {
    titulo: "PACCC Nacimiento",
    categoria: "Editorial",
    tipo: "Plan comunal",
    cliente: "Municipalidad de Nacimiento · Universidad del Bío-Bío",
    formato: "131 págs.",
    anio: 2025,
    destacado: false,
    imagen: "img/paccc-2025/portada.jpg",
    galeria: g("paccc-2025", 3),
    color: "#0C5DA8",
    descripcion:
      "Plan de Acción Comunal de Cambio Climático 2025–2030. Diagramación de un documento científico-técnico: mapas de riesgo, series climáticas, gráficos y matrices de medidas de mitigación y adaptación.",
    rol: "Freelance para la consultora de la Universidad del Bío-Bío. Diseño y diagramación.",
  },
  {
    titulo: "Aurora de Chile",
    categoria: "Editorial",
    tipo: "Libro",
    cliente: "Seremi MINVU Biobío",
    formato: "86 págs. · horizontal",
    anio: 2018,
    destacado: false,
    imagen: "img/aurora-de-chile/portada.jpg",
    galeria: g("aurora-de-chile", 4),
    color: "#D8D3C8",
    descripcion:
      "«Tras 100 años de su nacimiento». Libro sobre la historia y la regeneración urbana de la población Aurora de Chile en Concepción. Testimonios de vecinos, retratos, capitulares en negro y diagramas del plan de intervención.",
    rol: "Proyecto institucional, desde el área de comunicaciones de la Seremi. Diseño y diagramación.",
  },
];
