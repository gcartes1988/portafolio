const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Utilidades ---------- */
const slug = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const thumb = (src) => src.replace(/portada\.jpg$/, "portada-800.jpg");
const ETIQUETA = { Digital: "Web y redes" }; // nombre visible = nombre del servicio
const etiqueta = (c) => ETIQUETA[c] || c;
// Videos en bucle: con "reducir movimiento" no se reproducen solos y muestran controles
const sinMovimiento = (root = document) => {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
};
const webp = (src) => src.replace(/\.jpg$/, ".webp"); // cada JPG tiene su versión WebP (más liviana)
const pagina = (p) => `/proyectos/${slug(p.serie || p.titulo)}/`; // página propia de cada proyecto

// Imagen con versión liviana (800px) y completa (1600px); el navegador elige.
function visual(p, { sizes = "(max-width: 900px) 100vw, 33vw", eager = false } = {}) {
  if (!p.imagen) {
    const corto = p.titulo.split(" ").slice(0, 2).join("<br>");
    return `<div class="ph" style="background:${p.color}"><b>${corto}</b></div>`;
  }
  const set = /portada\.jpg$/.test(p.imagen) ? `srcset="${webp(thumb(p.imagen))} 800w, ${webp(p.imagen)} 1600w" sizes="${sizes}"` : "";
  return `<img src="${webp(p.imagen)}" ${set} alt="${p.titulo} — ${p.tipo} para ${p.cliente}" width="1600" height="1200" ${eager ? "" : 'loading="lazy"'} decoding="async" style="background:${p.color}" />`;
}

let toastT;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
}
async function copiar(texto, msg) {
  try { await navigator.clipboard.writeText(texto); toast(msg); }
  catch (e) { toast(texto); }
}

/* ---------- Series: varias ediciones en una sola ficha ---------- */
PROYECTOS.forEach((p) => {
  if (!p.ediciones) return;
  const e0 = p.ediciones[0];
  p.imagen = p.imagen || e0.imagen; p.color = p.color || e0.color;
});
const edicion = (p, k = 0) => (p.ediciones ? { ...p, ...p.ediciones[k], serie: p.titulo } : p);
const piezas = PROYECTOS.reduce((n, p) => n + (p.ediciones ? p.ediciones.length : 1), 0);

/* ---------- Tema claro / oscuro ---------- */
const temaBtn = $("#tema");
const syncTema = () => temaBtn.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark");
syncTema();
temaBtn.addEventListener("click", () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("tema", html.dataset.theme); } catch (e) {}
  syncTema();
});

/* ---------- Menú ---------- */
const menu = $("#menu"), menuBtn = $("#menu-btn");
function toggleMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-hidden", !open);
  menu.inert = !open;
  if (open) $("a", menu).focus();
}
menu.inert = true;
menuBtn.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
$$("#menu a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

/* ---------- Tipografía elástica (se estira cerca del cursor) ---------- */
function splitLetters(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        if (!n.textContent.trim()) { n.remove(); return; }
        const frag = document.createDocumentFragment();
        [...n.textContent].forEach((c) => {
          const s = document.createElement("span");
          s.className = "ch"; s.textContent = c === " " ? " " : c;
          s.setAttribute("aria-hidden", "true");
          frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (!n.classList.contains("sr-only")) walk(n); // el texto para lectores de pantalla no se divide
    });
  };
  walk(el);
}
$$(".stretch").forEach(splitLetters);

if (finePointer && !reduce) {
  let mx = -9999, my = -9999, raf;
  const letters = $$(".stretch .ch");
  addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const w = 62 + 48 * Math.max(0, 1 - d / 260);
        l.style.fontVariationSettings = `"wdth" ${w.toFixed(1)}, "opsz" 12`;
      });
    });
  });
}

/* ---------- Vitrina de la portada (rota los destacados) ---------- */
const reel = $("#reel"), dest = PROYECTOS.map((p, i) => [p, i]).filter(([p]) => p.destacado && p.imagen);
let reelI = 0, reelT;
reel.innerHTML = dest.map(([p], k) => `<span class="slide${k === 0 ? " on" : ""}">${visual(p, { sizes: "(max-width: 900px) 90vw, 40vw", eager: k === 0 })}</span>`).join("");
$("#reel-dots").innerHTML = dest.map(() => "<i></i>").join("");
function reelShow(k) {
  reelI = (k + dest.length) % dest.length;
  $$(".slide", reel).forEach((s, j) => s.classList.toggle("on", j === reelI));
  $$("#reel-dots i").forEach((d, j) => d.classList.toggle("on", j === reelI));
  const [p] = dest[reelI];
  $("#reel-n").textContent = `Fig. ${String(reelI + 1).padStart(2, "0")}`;
  $("#reel-t").textContent = `${p.titulo} — ${p.cliente}`;
  reel.setAttribute("aria-label", `Ver proyecto: ${p.titulo}`);
}
const reelPausa = $("#reel-pause");
let reelPausado = false;
if (reduce || dest.length < 2) reelPausa.hidden = true; // sin rotación automática no hace falta
reelPausa.addEventListener("click", () => {
  reelPausado = !reelPausado;
  reelPausa.setAttribute("aria-pressed", reelPausado);
  reelPausa.setAttribute("aria-label", reelPausado ? "Reanudar la vitrina" : "Pausar la vitrina");
  reelPausa.firstElementChild.textContent = reelPausado ? "▶" : "❚❚";
  reelPausado ? clearInterval(reelT) : reelPlay();
});
function reelPlay() { if (!reduce && !reelPausado && dest.length > 1) { clearInterval(reelT); reelT = setInterval(() => reelShow(reelI + 1), 3800); } }
reelShow(0); reelPlay();
reel.addEventListener("click", () => abrir(dest[reelI][1]));
reel.addEventListener("mouseenter", () => clearInterval(reelT));
reel.addEventListener("mouseleave", reelPlay);
reel.addEventListener("focus", () => clearInterval(reelT));
reel.addEventListener("blur", reelPlay);

/* ---------- Proyectos ---------- */
const destacados = $("#destacados"), indice = $("#indice");
$("#total").textContent = `(${String(PROYECTOS.length).padStart(2, "0")})`;

PROYECTOS.forEach((p, i) => {
  if (p.destacado) {
    const b = document.createElement("a");
    b.href = pagina(p);
    b.className = "feat reveal"; b.dataset.cat = p.categoria; b.dataset.cursor = "Ver";
    b.innerHTML = `
      <div class="feat-media"><span class="feat-tag mono">■ ${etiqueta(p.categoria)}<span class="feat-tipo"> · ${p.tipo}</span></span>${visual(p)}</div>
      <div class="feat-foot"><div><h3>${p.titulo}</h3><p class="mono">${p.cliente} · ${p.anio}</p></div><span class="arrow" aria-hidden="true">→</span></div>`;
    b.addEventListener("click", (e) => fichaRapida(e, i));
    destacados.appendChild(b);
  }
  if (p.destacado) return;
  const li = document.createElement("li");
  li.dataset.cat = p.categoria;
  li.innerHTML = `<a class="ix-btn" href="${pagina(p)}" data-cursor="Abrir">
      <span class="ix-main"><span class="ix-name">${p.titulo}</span><span class="ix-meta mono">${p.tipo} · ${p.cliente}</span></span>
      <span class="ix-year mono">${p.anio}</span>
      <span class="ix-arrow" aria-hidden="true">→</span>
    </a>`;
  const btn = li.firstElementChild;
  btn.addEventListener("click", (e) => fichaRapida(e, i));
  btn.addEventListener("mouseenter", () => mostrarPreview(p));
  btn.addEventListener("mouseleave", ocultarPreview);
  indice.appendChild(li);
});

/* Clic normal: ficha rápida sin salir del inicio. Ctrl/Cmd/clic medio: abre la página del proyecto. */
function fichaRapida(e, i) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault(); abrir(i);
}

/* Filtros con contador + "ver todos" */
const cats = ["Todos", ...new Set(PROYECTOS.map((p) => p.categoria))];
const filtros = $("#filtros"), contador = $("#contador"), verMas = $("#ver-mas");
const VISIBLES = 6;
let catActual = "Todos", desplegado = false;
function filtrar(cat = catActual) {
  catActual = cat;
  $$("#destacados .feat, #indice li").forEach((el) => {
    el.classList.toggle("hide", !(cat === "Todos" || el.dataset.cat === cat));
  });
  const enLista = $$("#indice li:not(.hide)");
  enLista.forEach((li, k) => li.classList.toggle("extra", !desplegado && k >= VISIBLES));
  verMas.hidden = enLista.length <= VISIBLES;
  verMas.setAttribute("aria-expanded", desplegado);
  verMas.textContent = desplegado ? "Mostrar menos ↑" : `Ver los ${enLista.length} proyectos ↓`;
  $("#indice-wrap").hidden = !enLista.length;
  const n = $$("#destacados .feat:not(.hide), #indice li:not(.hide)").length;
  contador.textContent = `${n} / ${PROYECTOS.length} proyectos`;
  $$("button", filtros).forEach((b) => {
    const on = b.dataset.cat === cat;
    b.classList.toggle("active", on); b.setAttribute("aria-pressed", on);
  });
}
cats.forEach((c) => {
  const n = c === "Todos" ? PROYECTOS.length : PROYECTOS.filter((p) => p.categoria === c).length;
  const b = document.createElement("button");
  b.type = "button"; b.dataset.cat = c;
  b.innerHTML = `${etiqueta(c)}<sup aria-hidden="true">${n}</sup>`;
  b.addEventListener("click", () => filtrar(c));
  filtros.appendChild(b);
});
filtrar("Todos");
verMas.addEventListener("click", () => {
  desplegado = !desplegado;
  const primeraExtra = desplegado && $("#indice li.extra");
  filtrar();
  if (primeraExtra) $("a", primeraExtra).focus({ preventScroll: true });
  else if (!desplegado) $("#indice-wrap").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
});

/* ---------- Burbuja "Ver" + vista previa flotante ----------
   El cursor del sistema se mantiene visible; la burbuja solo aparece sobre proyectos. */
const cursor = $("#cursor"), cursorLabel = $("#cursor-label"), preview = $("#preview");
if (finePointer) {
  let x = 0, y = 0, cx = 0, cy = 0, px = 0, py = 0, running = false;
  const loop = () => {
    cx += (x - cx) * 0.3; cy += (y - cy) * 0.3;
    px += (x - px) * 0.14; py += (y - py) * 0.14;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    preview.style.transform = `translate(${px + 180}px, ${py}px) translate(-50%, -50%) rotate(-3deg)`;
    if (Math.abs(x - cx) + Math.abs(y - cy) + Math.abs(x - px) + Math.abs(y - py) > 0.5) requestAnimationFrame(loop);
    else running = false;
  };
  addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
    if (!running) { running = true; requestAnimationFrame(loop); }
  });
  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest("[data-cursor]");
    cursor.classList.toggle("big", !!t);
    cursorLabel.textContent = t ? t.dataset.cursor : "";
  });
} else {
  cursor.remove();
}
function mostrarPreview(p) { if (!finePointer) return; preview.innerHTML = visual(p, { sizes: "300px" }); preview.classList.add("show"); }
function ocultarPreview() { preview.classList.remove("show"); }

/* ---------- Ficha de proyecto (con enlace propio: #p/nombre) ---------- */
const modal = $("#modal"), sheet = $(".sheet");
let actual = 0, edActual = 0, volverFoco = null;
const mEds = $("#m-eds");
function abrir(i, { historial = "push", ed = 0 } = {}) {
  const yaAbierta = modal.classList.contains("open");
  if (!yaAbierta) volverFoco = document.activeElement;
  actual = (i + PROYECTOS.length) % PROYECTOS.length;
  const serie = PROYECTOS[actual];
  edActual = serie.ediciones ? Math.min(Math.max(ed, 0), serie.ediciones.length - 1) : 0;
  const p = edicion(serie, edActual);
  mEds.hidden = !serie.ediciones;
  mEds.innerHTML = (serie.ediciones || []).map((e, k) =>
    `<button type="button" role="tab" aria-selected="${k === edActual}" tabindex="${k === edActual ? 0 : -1}" data-k="${k}">${e.etiqueta}</button>`).join("");
  $("#m-meta").textContent = `■ Proyecto ${String(actual + 1).padStart(2, "0")} / ${String(PROYECTOS.length).padStart(2, "0")}`;
  $("#m-titulo").textContent = serie.titulo;
  $("#m-datos").innerHTML = [["Cliente", p.cliente], ["Pieza", p.tipo], ["Formato", p.formato], ["Año", p.anio]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v || "—"}</dd></div>`).join("");
  $("#m-desc").textContent = p.descripcion;
  const caso = [["El problema", p.problema], ["La solución", p.solucion], ["Mi rol", p.rol], ["Herramientas", p.tecnologias]].filter(([, v]) => v);
  const mCaso = $("#m-caso");
  mCaso.hidden = !caso.length;
  mCaso.innerHTML = caso.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join("") +
    (p.nota ? `<p class="caso-nota mono">${p.nota}</p>` : "");
  const link = $("#m-link");
  link.hidden = !p.enlace;
  if (p.enlace) {
    link.href = p.enlace;
    link.lastChild.textContent = p.enlaceTexto || (/instagram\.com/.test(p.enlace) ? "Ver en Instagram" : "Ver proyecto en vivo");
  }
  const link2 = $("#m-link2");
  link2.hidden = !p.enlace2;
  if (p.enlace2) { link2.href = p.enlace2; link2.lastChild.textContent = p.enlace2Texto || "Ver en Instagram"; }
  $("#m-page").href = pagina(serie);
  $("#m-cover").innerHTML = p.video ? `<figure class="reel-video" style="background:${p.color}"><video src="/${p.video}" poster="/${p.video.replace(/\.mp4$/, "-poster.webp")}" width="540" height="960" autoplay muted loop playsinline preload="metadata" aria-label="Fragmento animado de ${p.titulo}"></video><figcaption class="mono">Fragmento · sin sonido</figcaption></figure>` : visual(p, { sizes: "(max-width: 960px) 100vw, 900px", eager: true });
  const gal = p.video && p.imagen ? [p.imagen, ...(p.galeria || [])] : p.galeria || [];
  const nG = gal.length;
  sinMovimiento($("#m-cover"));
  $("#m-media").innerHTML = gal.map((src, k) => `<img src="${webp(src)}" alt="${p.titulo} (${p.tipo}): imagen ${k + 1} de ${nG}" width="1600" height="1200" loading="lazy" decoding="async" />`).join("");
  const prev = PROYECTOS[(actual - 1 + PROYECTOS.length) % PROYECTOS.length], next = PROYECTOS[(actual + 1) % PROYECTOS.length];
  $("#m-prev").innerHTML = `← <span>${prev.titulo}</span>`;
  $("#m-next").innerHTML = `<span>${next.titulo}</span> →`;
  sheet.scrollTop = 0;
  const hash = `#p/${slug(serie.titulo)}${serie.ediciones ? "/" + slug(p.etiqueta) : ""}`;
  if (historial === "push" && !yaAbierta) history.pushState({ ficha: true }, "", hash);
  else if (historial === "replace") history.replaceState(yaAbierta ? history.state : { ficha: true }, "", hash);
  else if (location.hash !== hash) history.replaceState(history.state, "", hash); // enlace antiguo → dirección actual
  document.title = `${p.titulo} — Gustavo Cartes Escobar`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); modal.inert = false;
  document.body.style.overflow = "hidden";
  ocultarPreview(); clearInterval(reelT);
  if (!yaAbierta) $("#m-cerrar").focus({ preventScroll: true });
}
const tituloBase = document.title;
function cerrar({ historial = true } = {}) {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); modal.inert = true;
  document.body.style.overflow = "";
  document.title = tituloBase;
  if (historial && location.hash.startsWith("#p/")) {
    if (history.state && history.state.ficha) history.back();
    else history.replaceState(null, "", location.pathname + location.search);
  }
  if (volverFoco) volverFoco.focus({ preventScroll: true });
  reelPlay();
}
// Enlaces: #p/proyecto, #p/serie/edicion y los antiguos #p/memoria-dcc-2024 (llevan a su serie)
function buscar(ruta) {
  const [a, b] = ruta.split("/");
  for (let i = 0; i < PROYECTOS.length; i++) {
    const p = PROYECTOS[i];
    if (slug(p.titulo) === a) return [i, p.ediciones && b ? Math.max(0, p.ediciones.findIndex((e) => slug(e.etiqueta) === b)) : 0];
    const k = (p.ediciones || []).findIndex((e) => slug(e.titulo) === a);
    if (k >= 0) return [i, k];
  }
  return null;
}
function desdeHash() {
  const m = location.hash.match(/^#p\/(.+)$/);
  const r = m && buscar(decodeURIComponent(m[1]));
  if (r) abrir(r[0], { historial: "none", ed: r[1] });
  else cerrar({ historial: false });
}
addEventListener("popstate", desdeHash);
if (location.hash.startsWith("#p/")) desdeHash();

$("#m-cerrar").addEventListener("click", () => cerrar());
mEds.addEventListener("click", (e) => {
  const b = e.target.closest("[data-k]");
  if (b) { abrir(actual, { historial: "replace", ed: +b.dataset.k }); $(`[data-k="${edActual}"]`, mEds).focus({ preventScroll: true }); }
});
mEds.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  e.preventDefault(); e.stopPropagation();
  const n = PROYECTOS[actual].ediciones.length;
  abrir(actual, { historial: "replace", ed: (edActual + (e.key === "ArrowRight" ? 1 : -1) + n) % n });
  $(`[data-k="${edActual}"]`, mEds).focus({ preventScroll: true });
});
$("#m-prev").addEventListener("click", () => abrir(actual - 1, { historial: "replace" }));
$("#m-next").addEventListener("click", () => abrir(actual + 1, { historial: "replace" }));
$("#m-share").addEventListener("click", () => copiar(location.origin + pagina(PROYECTOS[actual]), "Enlace del proyecto copiado"));
modal.addEventListener("click", (e) => { if (e.target === modal) cerrar(); });
addEventListener("keydown", (e) => {
  const open = modal.classList.contains("open");
  if (e.key === "Escape") { if (open) cerrar(); else if (menu.classList.contains("open")) { toggleMenu(false); menuBtn.focus(); } }
  if (open && e.key === "ArrowRight" && !e.target.matches("input, textarea")) abrir(actual + 1, { historial: "replace" });
  if (open && e.key === "ArrowLeft" && !e.target.matches("input, textarea")) abrir(actual - 1, { historial: "replace" });
  // mantener el foco dentro de la ficha
  if (open && e.key === "Tab") {
    const f = $$("a[href]:not([hidden]), button", sheet).filter((el) => el.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});

/* ---------- Contacto: copiar correo ---------- */
$("#copiar").addEventListener("click", (e) => copiar(e.currentTarget.dataset.mail, "Correo copiado ✓"));

/* ---------- Formulario: validación amable y envío sin salir de la página ---------- */
const form = $(".form"), estado = $("#form-status"), enviar = $("#enviar");
form.noValidate = true;
$$(".field input, .field textarea", form).forEach((el) => {
  el.addEventListener("blur", () => el.closest(".field").classList.toggle("bad", !el.checkValidity()));
  el.addEventListener("input", () => { if (el.checkValidity()) el.closest(".field").classList.remove("bad"); });
});
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const malos = $$(".field input, .field textarea", form).filter((el) => !el.checkValidity());
  $$(".field", form).forEach((f) => f.classList.remove("bad"));
  if (malos.length) {
    malos.forEach((el) => el.closest(".field").classList.add("bad"));
    malos[0].focus();
    estado.textContent = "Revisa los campos marcados.";
    return;
  }
  enviar.disabled = true; $(".btn-txt", enviar).textContent = "Enviando…"; estado.textContent = "";
  try {
    const r = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: (() => {
        // varias casillas "servicio" marcadas → un solo campo legible en Netlify
        const fd = new FormData(form), serv = fd.getAll("servicio");
        fd.delete("servicio"); fd.append("servicio", serv.join(", ") || "Sin especificar");
        return new URLSearchParams(fd).toString();
      })(),
    });
    if (!r.ok) throw new Error(r.status);
    form.reset();
    form.classList.add("sent");
    estado.innerHTML = "<b>¡Mensaje enviado!</b> Te respondo en menos de 48 horas.";
  } catch (err) {
    estado.innerHTML = 'No se pudo enviar. Escríbeme directo a <a href="mailto:gustavocartes@gmail.com">gustavocartes@gmail.com</a> o por <a href="https://wa.me/56965783741" target="_blank" rel="noopener">WhatsApp</a>.';
  } finally {
    enviar.disabled = false; $(".btn-txt", enviar).textContent = "Enviar mensaje";
  }
});

/* ---------- Aparición, contadores y CTA fijo ---------- */
$$(".work-head, .acc details, .manifesto, .stats, .contact-grid, .services-intro").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.classList.contains("stats")) contar(e.target);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => io.observe(el));

function contar(box) {
  $$("dd[data-count]", box).forEach((dd) => {
    const fin = +dd.dataset.count, t0 = performance.now(), dur = reduce ? 1 : 1400;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur);
      dd.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  });
}

const sticky = $("#sticky"), contacto = $("#contacto"), trabajo = $("#trabajo");
addEventListener("scroll", () => {
  const pasado = scrollY > innerHeight * 0.8;
  const enContacto = contacto.getBoundingClientRect().top < innerHeight * 0.8;
  const t = trabajo.getBoundingClientRect();
  const enTrabajo = t.top < innerHeight * 0.6 && t.bottom > innerHeight * 0.4;
  sticky.classList.toggle("show", pasado && !enContacto && !enTrabajo);
  ocultarPreview();
  if (finePointer) cursor.classList.remove("big");
}, { passive: true });

/* ---------- Pie: año, años de experiencia y hora local ---------- */
$("#anio").textContent = new Date().getFullYear();
$("#stat-anios").textContent = new Date().getFullYear() - 2009;
$("#stat-proyectos").textContent = piezas;
function reloj() {
  const h = new Intl.DateTimeFormat("es-CL", { timeZone: "America/Santiago", hour: "2-digit", minute: "2-digit" }).format(new Date());
  $("#reloj").textContent = `Concepción ${h}`;
}
reloj(); setInterval(reloj, 30000);
