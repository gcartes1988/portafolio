/* Páginas interiores: tema claro/oscuro (el inicio usa script.js) */
const temaBtn = document.getElementById("tema");
const syncTema = () => temaBtn.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark");
syncTema();
temaBtn.addEventListener("click", () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("tema", html.dataset.theme); } catch (e) {}
  syncTema();
});
document.getElementById("anio").textContent = new Date().getFullYear();
