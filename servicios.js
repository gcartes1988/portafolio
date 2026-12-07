/* =========================================================
   SERVICIOS — contenido de las páginas /servicios/...
   Después de editar, regenera las páginas con:  node build.js
   ---------------------------------------------------------
   slug        dirección: /servicios/<slug>/
   nombre      nombre corto (menús y tarjetas)
   title       título para Google (≈ 60 caracteres)
   description descripción para Google (≈ 155 caracteres)
   h1, lede    encabezado y bajada de la página
   incluye     lista [nombre, detalle]
   secciones   bloques extra { h2, p: [párrafos] } (admite <b>)
   proceso     true = muestra las 7 etapas de la IA
   proyectos   títulos exactos de PROYECTOS relacionados
   ========================================================= */

const SERVICIOS = [
  {
    slug: "diseno-editorial",
    letra: "A",
    nombre: "Diseño gráfico y editorial",
    title: "Diseño editorial y memorias institucionales en Concepción, Chile",
    description:
      "Diseño de libros institucionales, memorias anuales, informes técnicos y PLADECO. Sistemas editoriales legibles, de la grilla a la preprensa. Concepción y todo Chile.",
    h1: "Diseño gráfico y editorial",
    lede: "Libros, memorias, planes e informes que se leen de principio a fin: sistemas editoriales que ordenan mucha información y la vuelven clara, de la grilla a la preprensa.",
    incluye: [
      ["Libros institucionales y conmemorativos", "Portadillas, retratos, citas y fotografía que sostienen la lectura de principio a fin."],
      ["Memorias institucionales y anuales", "La historia del año, las personas y los números, con los estados financieros integrados al mismo lenguaje visual."],
      ["Informes y documentos técnicos", "Diagnósticos, matrices, mapas y árboles de problemas que se entienden a primera vista."],
      ["Planes comunales (PLADECO, PACCC)", "Documentos municipales extensos con un sistema de color por eje, gráficos y cartografía."],
      ["Identidad visual y campañas", "Marcas, paletas, sistemas de plantillas y piezas para redes, con dirección de arte."],
      ["Sellos y editoriales independientes", "Vinilos LP y EP, libros y material impreso para España, Alemania, Inglaterra, Brasil y otros países, a distancia."],
    ],
    secciones: [
      {
        h2: "Memorias institucionales y anuales",
        p: [
          "Una memoria es el documento que una organización muestra a sus socios, autoridades y patrocinadores. La diseño como una revista: un sistema editorial con titulares, fichas, fotografía e indicadores, donde los estados financieros hablan el mismo lenguaje visual que el resto.",
          "Para Deportes Concepción diseñé tres memorias seguidas —2023, 2024 y 2025, <b>282 páginas en total</b>— y la de 2025 tiene además su versión web.",
        ],
      },
      {
        h2: "Cómo trabajo",
        p: [
          "Parto por el contenido: qué hay que contar, a quién y en qué orden. Con eso armo la grilla, la tipografía y el sistema de color, y diagramo página a página hasta la preprensa.",
          "Uso IA en tareas de apoyo —ordenar antecedentes, revisar consistencia y ortografía, ajustar imágenes—; <b>el diseño, la composición y la aprobación final son míos</b>.",
        ],
      },
    ],
    proyectos: ["MINVU 60 Años", "Memorias anuales Deportes Concepción", "Planes de Desarrollo Comunal", "PACCC Nacimiento", "Aurora de Chile", "Chaos in the Sun 2025", "Kit Redes El Conce 2026"],
  },
  {
    slug: "desarrollo-web",
    letra: "B",
    nombre: "Desarrollo web",
    title: "Diseño y desarrollo web en Concepción, Chile · WordPress",
    description:
      "Sitios institucionales y comerciales, WordPress a medida, memorias web y plataformas digitales, diseñados y programados por la misma persona. Concepción y todo Chile.",
    h1: "Desarrollo digital: diseño y desarrollo web",
    lede: "Sitios y plataformas diseñados y programados por la misma persona: la interfaz y el código se piensan juntos, sin que nada se pierda en el traspaso.",
    incluye: [
      ["Sitios institucionales", "Noticias, programas, documentos y buscadores pensados para que la gente encuentre lo que necesita."],
      ["WordPress a medida", "Temas propios en PHP, sin plantillas genéricas, con una administración simple."],
      ["Memorias y manuales web", "Versiones web de memorias anuales y manuales de marca en línea."],
      ["Diseño UI/UX", "Interfaces claras para sitios y herramientas internas con roles de usuario."],
      ["Plataformas digitales", "Aplicaciones web con base de datos, formularios e integraciones."],
      ["Mantención", "Actualizaciones, contenido y mejoras continuas."],
    ],
    secciones: [
      {
        h2: "Cómo trabajo",
        p: [
          "Diseño la interfaz pensando en cómo se va a programar, y programo respetando el diseño. Cuido la accesibilidad —contraste, tamaño de texto, navegación con teclado— y que la analítica respete el consentimiento de las personas.",
          "Uso IA como asistente para escribir y revisar código; <b>la arquitectura, las pruebas y la accesibilidad las decido y reviso yo</b>.",
        ],
      },
    ],
    proyectos: ["Sitio web Seremi MINVU Biobío", "Red de Parques Urbanos Biobío", "Memoria Web El Conce", "Kit Redes El Conce 2026", "Control financiero"],
  },
  {
    slug: "ia-aplicada-al-diseno",
    letra: "C",
    nombre: "IA aplicada al diseño",
    title: "IA aplicada al diseño y a procesos creativos · Concepción, Chile",
    description:
      "Inteligencia artificial integrada al diseño, la producción y la automatización, con supervisión humana: asistentes con IA, reportes y procesos creativos más ágiles.",
    h1: "IA aplicada al diseño",
    lede: "Uso inteligencia artificial en todo el proceso, no para reemplazar el diseño sino para llegar más lejos con el mismo criterio. La IA acelera; la dirección, la validación y la responsabilidad final son mías.",
    incluye: [
      ["Investigación y análisis asistido", "Ordenar antecedentes, resumir documentos largos y comparar referentes."],
      ["Conceptualización creativa", "Explorar más alternativas de enfoque y de texto en menos tiempo."],
      ["Generación y edición de recursos visuales", "Bocetos, pruebas de composición y ajuste de imágenes, siempre con dirección de arte."],
      ["Producción de contenidos", "Borradores y variantes que reviso y edito antes de publicar."],
      ["Asistentes y reportes con IA", "Herramientas como EcoGuía, o balances semanales redactados con IA dentro de flujos n8n."],
      ["Control de calidad", "Revisión de ortografía, consistencia y datos, con aprobación final humana."],
    ],
    proceso: true,
    secciones: [
      {
        h2: "Lo que la IA no hace",
        p: [
          "No decide el concepto, no aprueba piezas y no publica sola. Todo lo que sale de una herramienta de IA pasa por mi revisión, y dejo claro qué parte de un proceso está automatizada y cuál revisa una persona.",
        ],
      },
    ],
    proyectos: ["Red de Parques Urbanos Biobío", "Panel de redes sociales", "Control financiero"],
  },
  {
    slug: "dashboards-automatizacion",
    letra: "D",
    nombre: "Dashboards y automatización",
    title: "Dashboards y automatización con n8n y API · Concepción, Chile",
    description:
      "Dashboards, reportes automáticos e integraciones por API (Meta, Nubox, Google) con flujos n8n que eliminan el trabajo repetitivo. Concepción y todo Chile.",
    h1: "Dashboards y automatización",
    lede: "Datos reunidos en un solo lugar, reportes que se arman solos y flujos que eliminan el trabajo repetitivo, diseñados para quien los usa todos los días.",
    incluye: [
      ["Dashboards", "Paneles con filtros por período, cuenta o categoría, e historial para comparar."],
      ["Integración con API", "Conexión con plataformas como Meta, Nubox, Google Sheets y Drive."],
      ["Automatización con n8n", "Flujos que mueven, clasifican y publican información sin intervención manual."],
      ["Reportes automáticos", "Balances periódicos que se generan solos, con apoyo de IA cuando aporta."],
      ["Plataformas a medida", "Aplicaciones web con roles de usuario, en PHP y MySQL."],
      ["Consultoría digital", "Diagnóstico de procesos: qué conviene automatizar y qué no."],
    ],
    secciones: [
      {
        h2: "Cómo trabajo",
        p: [
          "Empiezo por el trabajo que hoy se hace a mano: cuánto tiempo toma, dónde aparecen los errores y quién necesita la información. Automatizo solo lo que conviene, y <b>dejo a la vista lo que sigue requiriendo revisión humana</b>.",
        ],
      },
    ],
    proyectos: ["Control financiero", "Panel de redes sociales", "Red de Parques Urbanos Biobío"],
  },
  {
    slug: "fotografia-video",
    letra: "E",
    nombre: "Fotografía y audiovisual",
    title: "Fotografía institucional y producción audiovisual en Concepción",
    description:
      "Fotografía institucional, reels, video corto 4K, tomas con dron, mapas y datos animados y mini documentales. Grabación, edición y postproducción en el Biobío.",
    h1: "Fotografía y audiovisual",
    lede: "Fotografía y video para explicar información pública y contar historias: de la grabación en terreno a la edición, la gráfica animada y el subtitulado.",
    incluye: [
      ["Fotografía institucional", "Cobertura periodística, retratos y fotografía del territorio."],
      ["Reels y video corto", "Formato vertical para redes, con cámara estabilizada 4K."],
      ["Tomas aéreas con dron", "Registro del territorio, de obras y de espacios públicos."],
      ["Mapas y datos animados", "Información pública explicada con cartografía y gráficos en movimiento."],
      ["Mini documentales", "Entrevistas y testimonios con subtítulos."],
      ["Edición y postproducción", "Montaje, color, gráfica y subtitulado."],
    ],
    secciones: [
      {
        h2: "Cómo trabajo",
        p: ["Guion, grabación, edición, gráfica y animación pasan por las mismas manos, lo que mantiene una línea visual coherente de principio a fin."],
      },
    ],
    proyectos: ["Reels informativos MINVU Biobío"],
  },
];

/* Las 7 etapas de la IA (se muestran en el inicio y en /servicios/ia-aplicada-al-diseno/) */
const IA_ETAPAS = [
  ["Investigación", "Ordenar antecedentes, resumir documentos largos y comparar referentes.", "Qué información importa, y verificarla."],
  ["Conceptualización", "Explorar más alternativas de enfoque y de texto en menos tiempo.", "El concepto."],
  ["Dirección de arte", "Bocetos y pruebas rápidas de composición.", "El lenguaje visual, y descartar lo genérico."],
  ["Producción gráfica", "Edición y ajuste de imágenes, tareas repetitivas de diagramación.", "Composición, tipografía y preprensa."],
  ["Desarrollo digital", "Escribir y revisar código.", "Arquitectura, pruebas y accesibilidad."],
  ["Automatización", "Clasificar y resumir información dentro de flujos n8n.", "El diseño del flujo y la revisión de sus resultados."],
  ["Control de calidad", "Revisión de ortografía, consistencia y datos.", "La aprobación final, siempre humana."],
];

if (typeof module !== "undefined") module.exports = { SERVICIOS, IA_ETAPAS };
