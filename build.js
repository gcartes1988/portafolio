/* =========================================================
   build.js — genera las páginas estáticas del portafolio
   Uso:  node build.js
   Lee proyectos.js y servicios.js y escribe:
     /proyectos/index.html y /proyectos/<slug>/index.html
     /servicios/index.html y /servicios/<slug>/index.html
     /404.html, /sitemap.xml
   Sin dependencias. Los archivos generados se suben al repositorio,
   así Netlify publica la carpeta tal cual (sin paso de compilación).
   ========================================================= */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const BASE = "https://gustavocartes.netlify.app";
const HOY = new Date().toISOString().slice(0, 10);

/* ---------- Datos ---------- */
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "proyectos.js"), "utf8") + "\nthis.PROYECTOS = PROYECTOS;", ctx);
const PROYECTOS = ctx.PROYECTOS;
const { SERVICIOS } = require("./servicios.js");

/* ---------- Utilidades ---------- */
const slug = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const esc = (t = "") => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (src) => "/" + src.replace(/^\//, "");
const webp = (src) => abs(src).replace(/\.jpg$/, ".webp");
const thumb = (src) => src.replace(/portada\.jpg$/, "portada-800.jpg");
const recorta = (t, n = 155) => {
  t = t.replace(/\s+/g, " ").trim();
  if (t.length <= n) return t;
  const c = t.slice(0, n - 1);
  return c.slice(0, c.lastIndexOf(" ")).replace(/[,;:—-]$/, "") + "…";
};
const escribir = (rel, html) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
};

// Series (memorias, PLADECO, reels): imagen y color de la primera edición
PROYECTOS.forEach((p) => {
  p.slug = slug(p.titulo);
  if (p.ediciones) { p.imagen = p.imagen || p.ediciones[0].imagen; p.color = p.color || p.ediciones[0].color; }
});
const porTitulo = Object.fromEntries(PROYECTOS.map((p) => [p.titulo, p]));
const SERV_DE_CAT = { Editorial: "diseno-editorial", Digital: "desarrollo-web", Dashboards: "dashboards-automatizacion", Video: "fotografia-video" };
const servicio = (s) => SERVICIOS.find((x) => x.slug === s);

function img(p, { sizes = "(max-width: 700px) 100vw, 33vw", eager = false, alt } = {}) {
  if (!p.imagen) return `<div class="ph" style="background:${p.color}"><b>${esc(p.titulo)}</b></div>`;
  const set = /portada\.jpg$/.test(p.imagen) ? ` srcset="${webp(thumb(p.imagen))} 800w, ${webp(p.imagen)} 1600w" sizes="${sizes}"` : "";
  const a = alt || `${p.titulo}: ${p.tipo} para ${p.cliente}`;
  return `<img src="${webp(p.imagen)}"${set} alt="${esc(a)}" width="1600" height="1200"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async" style="background:${p.color}" />`;
}

/* ---------- Plantilla ---------- */
function pagina({ ruta, title, description, cuerpo, ld = [], ogImage = "/img/og.jpg", noindex = false, actual = "" }) {
  const url = BASE + ruta;
  const cur = (r) => (actual === r ? ' aria-current="page"' : "");
  const graph = ld.length ? `\n  <script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": ld }, null, 2)}\n  </script>` : "";
  return `<!DOCTYPE html>
<html lang="es" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
${noindex ? '  <meta name="robots" content="noindex" />\n' : `  <link rel="canonical" href="${url}" />\n`}  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <meta name="theme-color" content="#121212" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="es_CL" />
  <meta property="og:site_name" content="Gustavo Cartes Escobar" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${BASE + ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${BASE + ogImage}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Martian+Mono:wdth,wght@75..112.5,300..500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
  <script>try { const t = localStorage.getItem("tema"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}</script>${graph}
</head>
<body>
  <a class="skip" href="#contenido">Saltar al contenido</a>
  <header class="nav">
    <a href="/" class="logo"><span class="mono-mark">GC</span><span class="logo-txt">Gustavo<br />Cartes</span></a>
    <nav class="subnav mono" aria-label="Principal">
      <a class="opt" href="/proyectos/"${cur("/proyectos/")}>Proyectos</a>
      <a href="/servicios/"${cur("/servicios/")}>Servicios</a>
      <a class="opt" href="/#como-trabajo">Cómo trabajo</a>
      <a href="/#contacto">Contacto</a>
      <button class="theme" id="tema" aria-label="Modo oscuro" aria-pressed="true"><span class="sun">☼</span><span class="moon">☾</span></button>
    </nav>
  </header>

  <main id="contenido" class="page">
${cuerpo}
  </main>

  <section class="dark page-end">
    <h2 class="page-h2">¿Tienes un proyecto<span class="accent">?</span></h2>
    <p>Cuéntame qué necesitas y lo conversamos. Respondo en menos de 48 horas. Trabajo presencial en Concepción y remoto en todo Chile y Latinoamérica.</p>
    <a href="/#contacto" class="btn"><span class="btn-ico">→</span>Hablemos de tu proyecto</a>
    <nav class="footer-nav mono" aria-label="Servicios">
      ${SERVICIOS.map((s) => `<a href="/servicios/${s.slug}/">${esc(s.nombre)}</a>`).join("")}<a href="/proyectos/">Todos los proyectos</a>
    </nav>
    <footer class="footer mono">
      <span>© <span id="anio">${new Date().getFullYear()}</span> Gustavo Cartes Escobar</span>
      <span>Concepción, Chile</span>
      <a href="/">Inicio ↑</a>
    </footer>
  </section>
  <script src="/pagina.js"></script>
</body>
</html>
`;
}

const migas = (items) => `    <nav class="crumbs mono" aria-label="Ruta"><ol>${items
  .map(([t, r], k) => (k === items.length - 1 ? `<li aria-current="page">${esc(t)}</li>` : `<li><a href="${r}">${esc(t)}</a></li>`))
  .join("")}</ol></nav>`;
const ldMigas = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([t, r], k) => ({ "@type": "ListItem", position: k + 1, name: t, item: BASE + r })),
});
const PERSONA = { "@id": `${BASE}/#person` };

function tarjeta(p) {
  return `<a class="card" href="/proyectos/${p.slug}/"><div class="card-img">${img(p)}</div><h3>${esc(p.titulo)}</h3><p class="mono">${esc(p.tipo)} · ${esc(p.cliente)} · ${esc(p.anio)}</p></a>`;
}

/* ---------- Páginas de proyecto ---------- */
const urls = [["/", "1.0"]];

function bloqueCaso(p) {
  const caso = [["El problema", p.problema], ["La solución", p.solucion], ["Mi rol", p.rol], ["Herramientas", p.tecnologias]].filter(([, v]) => v);
  if (!caso.length && !p.nota) return "";
  return `<dl class="sheet-caso">${caso.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${esc(v)}</dd></div>`).join("")}${p.nota ? `<p class="caso-nota mono">${esc(p.nota)}</p>` : ""}</dl>`;
}
function enlaces(p) {
  let h = "";
  if (p.enlace) h += `<a class="btn sheet-link" href="${esc(p.enlace)}" target="_blank" rel="noopener"><span class="btn-ico">↗</span>${esc(p.enlaceTexto || (/instagram\.com/.test(p.enlace) ? "Ver en Instagram" : "Ver proyecto en vivo"))}</a>`;
  if (p.enlace2) h += `<a class="btn sheet-link" href="${esc(p.enlace2)}" target="_blank" rel="noopener"><span class="btn-ico">↗</span>${esc(p.enlace2Texto || "Ver en Instagram")}</a>`;
  return h;
}
function datos(p) {
  return `<dl class="sheet-data mono">${[["Cliente", p.cliente], ["Pieza", p.tipo], ["Formato", p.formato], ["Año", p.anio]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v || "—")}</dd></div>`).join("")}</dl>`;
}
function decisiones(p) {
  if (!p.decisiones?.length) return "";
  return `<section class="caso-sec" aria-labelledby="dec-t"><h2 class="page-h2" id="dec-t">Decisiones clave</h2><ol class="decisiones">${p.decisiones.map((d) => `<li><h3>${esc(d.decision)}</h3><p><b class="mono">Por qué</b>${esc(d.porque)}</p></li>`).join("")}</ol></section>`;
}
function flujo(p) {
  if (!p.flujo?.pasos?.length) return "";
  return `<section class="caso-sec" aria-labelledby="flu-t"><h2 class="page-h2" id="flu-t">${esc(p.flujo.titulo || "Flujo")}</h2><ol class="flujo">${p.flujo.pasos.map((x) => `<li><span class="flujo-quien mono">${esc(x.quien)}</span>${esc(x.paso)}</li>`).join("")}</ol></section>`;
}
function demo(p) {
  if (!p.demo) return "";
  return `<section class="caso-sec" aria-labelledby="demo-t"><h2 class="page-h2" id="demo-t">En uso</h2><figure class="demo"><video src="/${p.demo.src}" poster="/${p.demo.src.replace(/\.mp4$/, "-poster.webp")}" width="960" height="600" autoplay muted loop playsinline preload="metadata" aria-label="${esc(p.demo.alt)}"></video><figcaption class="mono">${esc(p.demo.pie)}</figcaption></figure></section>`;
}
function video(p) {
  return `<figure class="reel-video" style="background:${p.color}"><video src="/${p.video}" poster="/${p.video.replace(/\.mp4$/, "-poster.webp")}" width="540" height="960" autoplay muted loop playsinline preload="metadata" aria-label="Fragmento animado de ${p.titulo}"></video><figcaption class="mono">Fragmento · sin sonido</figcaption></figure>`;
}
function portadaOVideo(p, opts) {
  return p.video ? video(p) : `<div class="sheet-cover">${img(p, opts)}</div>`;
}
function galeria(p) {
  const g = p.video && p.imagen ? [p.imagen, ...(p.galeria || [])] : p.galeria || [];
  if (!g.length) return "";
  return `<div class="sheet-media">${g.map((src, k) => `<img src="${webp(src)}" alt="${esc(`${p.titulo} (${p.tipo}): imagen ${k + 1} de ${g.length}`)}" width="1600" height="1200" loading="lazy" decoding="async" />`).join("")}</div>`;
}

PROYECTOS.forEach((serie, i) => {
  const ruta = `/proyectos/${serie.slug}/`;
  const serv = servicio(SERV_DE_CAT[serie.categoria]);
  const prev = PROYECTOS[(i - 1 + PROYECTOS.length) % PROYECTOS.length];
  const next = PROYECTOS[(i + 1) % PROYECTOS.length];
  const desc0 = serie.descripcion || serie.ediciones[0].descripcion;
  const items = [["Inicio", "/"], ["Proyectos", "/proyectos/"], [serie.titulo, ruta]];

  let cuerpo = `${migas(items)}
    <article class="page-narrow" style="padding:0">
      <p class="page-kicker mono">■ ${esc(serie.categoria === "Digital" ? "Web y redes" : serie.categoria)} · ${esc(serie.tipo)}</p>
      <h1 class="sheet-title">${esc(serie.titulo)}</h1>`;
  if (!serie.ediciones) {
    cuerpo += `
      ${datos(serie)}
      <div class="sheet-cover">${img(serie, { sizes: "(max-width: 960px) 100vw, 960px", eager: true })}</div>
      <p class="sheet-desc">${esc(serie.descripcion)}</p>
      ${bloqueCaso(serie)}
      ${decisiones(serie)}
      ${flujo(serie)}
      ${demo(serie)}
      ${enlaces(serie)}
      ${galeria(serie)}`;
  } else {
    cuerpo += `
      <p class="sheet-desc">${esc(serie.tipo)} para ${esc(serie.cliente || "")}${serie.formato ? ` · ${esc(serie.formato)}` : ""}. ${serie.ediciones.map((e) => esc(e.etiqueta)).join(" · ")}.</p>
      ${serie.rol ? `<dl class="sheet-caso"><div><dt class="mono">Mi rol</dt><dd>${esc(serie.rol)}</dd></div></dl>` : ""}`;
    serie.ediciones.forEach((e, k) => {
      const p = { ...serie, ...e, serie: serie.titulo };
      cuerpo += `
      <section class="ed" id="${slug(e.etiqueta)}">
        <h2 class="page-h2">${esc(e.titulo)}</h2>
        ${datos(p)}
        ${portadaOVideo(p, { sizes: "(max-width: 960px) 100vw, 960px", eager: k === 0 })}
        <p class="sheet-desc">${esc(p.descripcion)}</p>
        ${e.problema || e.solucion || e.tecnologias || e.nota ? bloqueCaso({ ...e }) : ""}
        ${enlaces(e)}
        ${galeria(p)}
      </section>`;
    });
  }
  cuerpo += `
      <p class="page-sec"><a class="link-u" href="/servicios/${serv.slug}/">Servicio relacionado: ${esc(serv.nombre)} →</a></p>
      <nav class="pager mono" aria-label="Otros proyectos">
        <a class="link-u" href="/proyectos/${prev.slug}/">← ${esc(prev.titulo)}</a>
        <a class="link-u" href="/proyectos/${next.slug}/">${esc(next.titulo)} →</a>
      </nav>
    </article>`;

  const imagen = serie.imagen ? BASE + abs(serie.imagen) : undefined;
  const ld = [
    {
      "@type": "CreativeWork",
      "@id": `${BASE}${ruta}#obra`,
      name: serie.titulo,
      description: recorta(desc0, 300),
      url: BASE + ruta,
      image: imagen,
      genre: serie.tipo,
      dateCreated: typeof serie.anio === "number" ? String(serie.anio) : undefined,
      creator: PERSONA,
      inLanguage: "es",
      hasPart: serie.ediciones ? serie.ediciones.map((e) => ({ "@type": "CreativeWork", name: e.titulo, dateCreated: String(e.anio), description: recorta(e.descripcion, 200) })) : undefined,
    },
    ldMigas(items),
  ];
  escribir(`proyectos/${serie.slug}/index.html`, pagina({
    ruta,
    title: `${serie.titulo} — ${serie.tipo} · Gustavo Cartes`,
    description: recorta(desc0),
    ogImage: serie.imagen ? abs(serie.imagen) : "/img/og.jpg",
    cuerpo,
    ld,
  }));
  urls.push([ruta, "0.7"]);
});

/* ---------- Índice de proyectos ---------- */
{
  const ruta = "/proyectos/";
  const items = [["Inicio", "/"], ["Proyectos", ruta]];
  const cuerpo = `${migas(items)}
    <p class="page-kicker mono">■ ${PROYECTOS.length} proyectos</p>
    <h1 class="page-h1">Proyectos de diseño, web y datos</h1>
    <p class="page-lede">Libros, memorias, planes comunales, sitios web, dashboards y video. Cada ficha indica si fue un proyecto institucional, desde mi cargo, o un trabajo independiente.</p>
    <section class="page-sec"><h2 class="sr-only">Todos los proyectos</h2><div class="cards">
      ${PROYECTOS.map(tarjeta).join("\n      ")}
    </div></section>`;
  escribir("proyectos/index.html", pagina({
    ruta, actual: ruta,
    title: "Proyectos — Gustavo Cartes, diseñador gráfico integral",
    description: "Portafolio de Gustavo Cartes: libros institucionales, memorias anuales, PLADECO, sitios web, dashboards, automatización y video para instituciones y clubes de Chile.",
    cuerpo,
    ld: [{ "@type": "CollectionPage", name: "Proyectos", url: BASE + ruta, about: PERSONA, hasPart: PROYECTOS.map((p) => ({ "@id": `${BASE}/proyectos/${p.slug}/#obra` })) }, ldMigas(items)],
  }));
  urls.push([ruta, "0.8"]);
}

/* ---------- Páginas de servicio ---------- */
SERVICIOS.forEach((s) => {
  const ruta = `/servicios/${s.slug}/`;
  const items = [["Inicio", "/"], ["Servicios", "/servicios/"], [s.nombre, ruta]];
  const proys = s.proyectos.map((t) => porTitulo[t]).filter(Boolean);
  const faltan = s.proyectos.filter((t) => !porTitulo[t]);
  if (faltan.length) console.warn(`⚠ ${s.slug}: proyectos no encontrados → ${faltan.join(", ")}`);
  const cuerpo = `${migas(items)}
    <p class="page-kicker mono">■ Servicio</p>
    <h1 class="page-h1">${esc(s.h1)}</h1>
    <p class="page-lede">${esc(s.lede)}</p>
    <section class="page-sec">
      <h2 class="page-h2">Qué incluye</h2>
      <ul class="incl">${s.incluye.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>
    </section>
${s.secciones.map((x) => `    <section class="page-sec">
      <h2 class="page-h2">${esc(x.h2)}</h2>
      ${x.p.map((t) => `<p>${t}</p>`).join("\n      ")}
    </section>`).join("\n")}
    <p class="page-sec"><a class="link-u" href="/#como-trabajo">Cómo trabajo →</a></p>
    <section class="page-sec">
      <h2 class="page-h2">Proyectos relacionados</h2>
      <div class="cards">${proys.map(tarjeta).join("")}</div>
    </section>`;
  escribir(`servicios/${s.slug}/index.html`, pagina({
    ruta, actual: ruta,
    title: `${s.title} — Gustavo Cartes`,
    description: s.description,
    cuerpo,
    ld: [
      { "@type": "Service", name: s.nombre, description: s.description, url: BASE + ruta, provider: PERSONA, areaServed: [{ "@type": "City", name: "Concepción" }, { "@type": "Country", name: "Chile" }], serviceType: s.nombre },
      ldMigas(items),
    ],
  }));
  urls.push([ruta, "0.9"]);
});

/* ---------- Índice de servicios ---------- */
{
  const ruta = "/servicios/";
  const items = [["Inicio", "/"], ["Servicios", ruta]];
  const cuerpo = `${migas(items)}
    <p class="page-kicker mono">■ Diseño, comunicación y tecnología</p>
    <h1 class="page-h1">Servicios de diseño gráfico integral</h1>
    <p class="page-lede">Diseño, comunicación visual y soluciones digitales para instituciones, organizaciones y empresas: de la publicación impresa a la web, el dashboard y el video.</p>
    <section class="page-sec">
      <h2 class="sr-only">Líneas de servicio</h2>
      <ul class="incl">${SERVICIOS.map((s) => `<li><b><a class="link-u" href="/servicios/${s.slug}/">${esc(s.nombre)} →</a></b><span>${esc(s.lede)}</span></li>`).join("")}</ul>
    </section>`;
  escribir("servicios/index.html", pagina({
    ruta, actual: ruta,
    title: "Servicios de diseño gráfico integral en Concepción, Chile — Gustavo Cartes",
    description: "Diseño editorial, memorias, planes e informes, desarrollo web, dashboards y automatización, fotografía y video. Presencial en Concepción y remoto en todo Chile.",
    cuerpo,
    ld: [{ "@type": "ItemList", name: "Servicios", itemListElement: SERVICIOS.map((s, k) => ({ "@type": "ListItem", position: k + 1, name: s.nombre, url: `${BASE}/servicios/${s.slug}/` })) }, ldMigas(items)],
  }));
  urls.push([ruta, "0.9"]);
}

/* ---------- 404 ---------- */
escribir("404.html", pagina({
  ruta: "/404.html",
  noindex: true,
  title: "Página no encontrada — Gustavo Cartes",
  description: "La página que buscas no existe o cambió de dirección.",
  cuerpo: `    <p class="page-kicker mono">■ Error 404</p>
    <h1 class="page-h1">Esta página no existe<span class="accent">.</span></h1>
    <p class="page-lede">Puede que la dirección haya cambiado. Prueba desde el <a class="link-u" href="/">inicio</a>, los <a class="link-u" href="/proyectos/">proyectos</a> o los <a class="link-u" href="/servicios/">servicios</a>.</p>`,
}));

/* ---------- Sitemap ---------- */
escribir("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([r, pr]) => `  <url><loc>${BASE}${r}</loc><lastmod>${HOY}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);

console.log(`✓ ${urls.length} URL en el sitemap · ${PROYECTOS.length} proyectos · ${SERVICIOS.length} servicios`);
