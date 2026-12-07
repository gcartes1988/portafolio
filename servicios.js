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
   proyectos   títulos exactos de PROYECTOS relacionados
   ========================================================= */

const SERVICIOS = [
  {
    slug: "diseno-editorial",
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
      ["Con IA, como herramienta", "Investigación y síntesis de antecedentes, exploración de referencias, edición de imágenes y revisión de consistencia."],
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
      ["Con IA, como herramienta", "Asistencia en desarrollo de código y producción de contenidos, con revisión de arquitectura, pruebas y accesibilidad."],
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
    slug: "dashboards-automatizacion",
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
        p: [
          "Guion, grabación, edición, gráfica y animación pasan por las mismas manos, lo que mantiene una línea visual coherente de principio a fin.",
          "Uso IA como apoyo en la edición de recursos visuales y en la organización del material; <b>el guion, la mirada y el montaje final son míos</b>.",
        ],
      },
    ],
    proyectos: ["Reels informativos MINVU Biobío"],
  },
];

/* Las 8 etapas de la IA en el proceso (se muestran en el inicio, sección #ia) */
const IA_ETAPAS = [
  ["Investigación", "Análisis y síntesis de información.", "Qué información importa, y verificarla."],
  ["Definición", "Organización de requerimientos.", "El problema y los objetivos del proyecto."],
  ["Ideación", "Exploración de alternativas.", "El concepto y la dirección creativa."],
  ["Diseño", "Prototipado y recursos visuales.", "El lenguaje visual, la composición y la tipografía."],
  ["Desarrollo", "Asistencia en programación.", "Arquitectura, pruebas y accesibilidad."],
  ["Producción", "Automatización de tareas.", "El diseño de cada flujo y la revisión de sus resultados."],
  ["Validación", "Apoyo en pruebas y detección de errores.", "Qué se corrige y la aprobación final, siempre humana."],
  ["Entrega", "Documentación y generación de reportes.", "Lo que se entrega y su calidad final."],
];

if (typeof module !== "undefined") module.exports = { SERVICIOS, IA_ETAPAS };
