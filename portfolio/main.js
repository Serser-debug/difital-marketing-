const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* titre découpé en lettres */
$$("[data-split]").forEach(el => {
  let i = 0;
  el.innerHTML = el.innerHTML.split(/(<br>)/).map(part => {
    if (part === "<br>") return part;
    const em = part.match(/^<em>(.*)<\/em>$/);
    const txt = em ? em[1] : part;
    const html = [...txt].map(c => `<span class="ch" style="transition-delay:${(i++) * 45}ms">${c}</span>`).join("");
    return `<span class="ln">${em ? `<em>${html}</em>` : html}</span>`;
  }).join("");
});
const ready = () => document.body.classList.add("ready");
requestAnimationFrame(() => requestAnimationFrame(ready));
setTimeout(ready, 120);

/* mots qui défilent + code tapé */
const words = ["site web", "plateforme sportive", "application", "boutique en ligne", "projet d'équipe"];
const rot = $("#rotator"); let k = 0;
if (!reduce) setInterval(() => {
  rot.classList.add("out");
  setTimeout(() => { k = (k + 1) % words.length; rot.textContent = words[k]; rot.classList.remove("out"); rot.classList.add("in"); setTimeout(() => rot.classList.remove("in"), 450); }, 350);
}, 2600);
const code = [
  ["c", "// sprint de l'équipe"],
  ["k", "const "], ["", "equipe = ["], ["s", "\"front\", \"back\", \"data\""], ["", "];\n"],
  ["", "equipe.forEach(dev =>\n  assigner(dev, tache));\n"],
  ["k", "await "], ["", "livrer("], ["s", "\"v1.0\""], ["", "); "], ["s", "// ✓"]
];
const hc = $("#heroCode");
(async function type() {
  hc.innerHTML = "";
  for (const [cls, str] of code) {
    const span = document.createElement("span"); if (cls) span.className = cls; hc.append(span);
    if (cls === "c") { span.textContent = str + "\n"; continue; }
    for (const ch of str) { span.textContent += ch; await sleep(reduce ? 0 : 30); }
  }
  await sleep(4200); type();
})();

/* apparitions + compteurs */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in-view");
  e.target.querySelectorAll("[data-count]").forEach(n => {
    const end = +n.dataset.count; let v = 0;
    if (reduce) return;
    n.textContent = "0";
    const step = () => { v++; n.textContent = v; if (v < end) setTimeout(step, 700 / end); };
    step();
  });
  io.unobserve(e.target);
}), { threshold: .16 });
$$(".reveal").forEach(el => io.observe(el));

/* barre de progression + menu actif + menu mobile */
const links = $$("#menu a");
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - innerHeight)})`;
  let cur = "";
  links.forEach(a => { const s = $(a.getAttribute("href")); if (s && s.getBoundingClientRect().top < 180) cur = a.getAttribute("href"); });
  links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === cur));
}, { passive: true });
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", open); menu.classList.toggle("open", open);
});
links.forEach(a => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", false); menu.classList.remove("open"); }));

/* curseur, boutons magnétiques, cartes inclinables */
if (matchMedia("(hover:hover)").matches && !reduce) {
  const c = $("#cursor"); let x = -100, y = -100, cx = -100, cy = -100;
  addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; });
  (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
  $$("a,button,input,.card").forEach(el => { el.addEventListener("pointerenter", () => c.classList.add("big")); el.addEventListener("pointerleave", () => c.classList.remove("big")); });
  $$(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener("pointerleave", () => b.style.transform = "");
  });
  $$(".tilt").forEach(card => {
    card.addEventListener("pointermove", e => { const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; card.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`; });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  });
} else { $("#cursor").remove(); }

/* ---------- atelier : du besoin à la solution ---------- */
const NEEDS = {
  vitrine: { label: "site vitrine", front: "HTML + CSS + JavaScript", back: "aucun (site statique)", data: "formulaire de contact → e-mail", key: "Pages et contenu" },
  sport: { label: "plateforme sportive", front: "JavaScript", back: "API en Python", data: "SQL : membres, matchs, réservations", key: "Réservation de matchs" },
  boutique: { label: "boutique en ligne", front: "thème personnalisé (HTML, CSS)", back: "CMS e-commerce existant", data: "SQL : catalogue, commandes", key: "Catalogue et panier" }
};
const ROLES = ["front", "back", "data", "design", "tests", "contenu"];
let need = "vitrine";
function solution() {
  const n = NEEDS[need], delai = $("#cDelai").checked, debut = $("#cDebut").checked, users = $("#cUsers").checked, data = $("#cData").checked, team = +$("#team").value;
  const s = { ...n };
  if (need === "sport" && debut) s.front = "JavaScript, sans framework";
  if (need === "sport" && delai) s.back = "service de base de données hébergé (pas d'API à coder)";
  s.host = users ? "Vercel + base de données gérée" : "Vercel";
  if (need === "vitrine" && users) s.host = "Vercel (CDN, le site statique tient la charge)";
  s.extra = data ? "tableau de bord Power BI relié à la base" : null;
  if (data && need === "vitrine") s.data = "formulaire + tableur des demandes";
  s.team = ROLES.slice(0, team);
  if (need === "vitrine") s.team = s.team.map(r => r === "back" ? "intégration" : r === "data" && !data ? "design" : r);
  const nb = delai ? 2 : 3, dur = delai ? "une semaine" : need === "vitrine" ? "une semaine" : "deux semaines";
  s.method = `${nb} sprints de ${dur}`;
  const sp = [];
  sp.push({ t: "Sprint 1 · Cadrer et poser la base", d: `Reformuler le besoin, maquette, ${need === "boutique" ? "installer le CMS et le thème" : "structure du projet sur GitHub"}${debut ? ", binômes et revue de code" : ""}.` });
  if (delai) sp.push({ t: "Sprint 2 · Livrer l'essentiel", d: `${n.key} uniquement (MVP), tests rapides, mise en ligne. Le reste passe en version 2.` });
  else {
    sp.push({ t: "Sprint 2 · Construire", d: `${n.key}${need === "sport" ? ", suivi des calories" : need === "boutique" ? ", paiement" : ", formulaire"}${data ? ", collecte des données" : ""}.` });
    sp.push({ t: "Sprint 3 · Tester et livrer", d: `Tests${users ? " de charge" : ""}, corrections${data ? ", tableau de bord" : ""}, mise en ligne et démo au client.` });
  }
  const risks = [];
  if (delai && need !== "vitrine") risks.push("délai court : périmètre réduit au MVP");
  if (debut) risks.push("équipe débutante : solutions simples et revue de code systématique");
  if (users) risks.push("beaucoup d'utilisateurs : prévoir les tests de charge");
  if (team <= 2 && (data || need !== "vitrine")) risks.push("petite équipe : chacun porte plusieurs rôles");
  if (team >= 5) risks.push("grande équipe : plus de coordination, un point quotidien de 10 min");
  s.sprints = sp; s.risk = risks.length ? "Points d'attention : " + risks.join(" ; ") + "." : "Aucun risque majeur : besoin et moyens sont alignés.";
  return s;
}
const q = v => `<span class="s">"${v}"</span>`;
function renderLab() {
  const s = solution();
  $("#teamV").textContent = $("#team").value;
  const lines = [
    `<span class="c">// fiche technique · ${s.label}</span>`,
    `<span class="k">const</span> projet = {`,
    `  besoin:      ${q(s.label)},`,
    `  front:       ${q(s.front)},`,
    `  back:        ${q(s.back)},`,
    `  donnees:     ${q(s.data)},`,
    s.extra ? `  pilotage:    ${q(s.extra)},` : null,
    `  hebergement: ${q(s.host)},`,
    `  equipe:      [${s.team.map(r => `<span class="s">"${r}"</span>`).join(", ")}],`,
    `  methode:     ${q(s.method)}`,
    `};`,
    ``,
    `<span class="c">// règle d'or : la solution la plus simple</span>`,
    `<span class="c">// qui répond vraiment au besoin.</span>`
  ].filter(l => l !== null);
  const codeEl = $("#lCode");
  codeEl.innerHTML = lines.join("\n");
  const pre = codeEl.parentElement; pre.classList.remove("flash"); void pre.offsetWidth; pre.classList.add("flash");
  $("#sprints").innerHTML = s.sprints.map(p => `<li><b>${p.t}</b><small>${p.d}</small></li>`).join("");
  $("#risk").textContent = s.risk;
}
$$("#needs button").forEach(b => b.addEventListener("click", () => {
  need = b.dataset.n; $$("#needs button").forEach(x => x.classList.toggle("on", x === b)); renderLab();
}));
["#cDelai", "#cDebut", "#cUsers", "#cData", "#team"].forEach(s => $(s).addEventListener("input", renderLab));
renderLab();

/* copier l'e-mail */
$("#copyMail").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("sarraouada6@gmail.com"); toast("E-mail copié ✓"); } catch { toast("sarraouada6@gmail.com"); }
});
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2200); }
