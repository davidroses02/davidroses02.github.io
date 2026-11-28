/**
 * Portfolio de David Rosas
 * Pinta los proyectos a partir de data/projects.json.
 * Para añadir o actualizar un proyecto, edita solo ese JSON.
 */

const STATUS = {
  "planificado": "Planificado",
  "en-desarrollo": "En desarrollo",
  "publicado": "Publicado",
};

/** Crea un elemento con clase y texto. Usa textContent, nunca innerHTML. */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(href, text) {
  const a = el("a", "link", text);
  a.href = href;
  return a;
}

function renderSerie(projects, list) {
  list.replaceChildren();

  projects.forEach((p, i) => {
    const item = el("li", "project");
    item.id = p.id;

    item.append(el("p", "project__step", `${i + 1} de ${projects.length}`));

    const body = el("div", "project__body");
    const head = el("div", "project__head");
    head.append(el("h3", "project__title", p.title));
    const status = el("span", `status status--${p.status}`, STATUS[p.status] ?? p.status);
    head.append(status);
    body.append(head);

    body.append(el("p", "project__summary", p.summary));
    body.append(el("p", "project__stack", p.stack.join(", ")));

    const links = el("p", "project__links");
    if (p.demo) links.append(link(p.demo, "Abrir la demo"));
    if (p.repo) links.append(link(p.repo, "Ver el código"));
    if (links.childElementCount) body.append(links);

    item.append(body);
    list.append(item);
  });
}

function renderAnteriores(projects, list) {
  list.replaceChildren();

  projects.forEach((p) => {
    const item = el("li", "archive__item");
    const title = el("p", "archive__title");
    const href = p.demo ?? p.repo;
    title.append(href ? link(href, p.title) : el("span", "", p.title));
    item.append(title);
    item.append(el("p", "archive__summary", p.summary));
    item.append(el("p", "archive__year", String(p.year)));
    list.append(item);
  });
}

async function loadProjects() {
  const serie = document.getElementById("serie");
  const anteriores = document.getElementById("anteriores");

  try {
    const res = await fetch("data/projects.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderSerie(data.serie, serie);
    renderAnteriores(data.anteriores, anteriores);
  } catch (err) {
    console.error("No se pudieron cargar los proyectos:", err);
    serie.replaceChildren(
      el("li", "loading", "No se han podido cargar los proyectos. Puedes verlos en GitHub: github.com/davidroses02")
    );
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
loadProjects();

// Animación de entrada de la regla YARA-L (una sola vez, respeta reduced-motion vía CSS)
const rule = document.querySelector(".rule");
if (rule) {
  rule.querySelectorAll(".l").forEach((line, i) => line.style.setProperty("--i", i));
  rule.classList.add("rule--play");
}
