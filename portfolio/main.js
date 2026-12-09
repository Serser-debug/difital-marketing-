/* départ de course (une fois par session) */
(async () => {
  const st = document.getElementById("start"), call = document.getElementById("call"), L = [...st.querySelectorAll(".lights i")];
  if (sessionStorage.getItem("started") || matchMedia("(prefers-reduced-motion: reduce)").matches) { st.classList.add("gone"); return; }
  document.body.style.overflow = "hidden"; const w = ms => new Promise(r => setTimeout(r, ms));
  await w(350); L[0].classList.add("red"); await w(450); call.textContent = "Prêts…"; L[1].classList.add("red"); await w(450); L[2].classList.add("red"); await w(500);
  L.forEach(l => { l.classList.remove("red"); l.classList.add("green"); }); call.textContent = "Partez !"; call.classList.add("go"); st.classList.add("go");
  sessionStorage.setItem("started", "1"); document.body.style.overflow = ""; await w(900); st.classList.add("gone");
})();

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* lettres du nom (étirables au survol) */
let i = 0;
$$(".stretch .row").forEach(r => { r.innerHTML = [...r.dataset.word].map(c => `<span class="ch" style="--i:${i++}" aria-hidden="true">${c}</span>`).join(""); });

/* bandeau défilant */
const words = ["Tech Lead junior", "Python", "JavaScript", "Leadership", "Power BI", "Podium", "Damna", "SQL", "Aisance à l'oral", "GitHub"];
$("#ticker").innerHTML = [...words, ...words].map(w => `<span>${w}</span>`).join("");

/* apparition au défilement */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); } }), { threshold: .18 });
$$(".reveal").forEach(el => io.observe(el));

/* barre de progression, lien actif, coureur sur la piste */
const links = $$(".nav nav a"), secs = links.map(a => $(a.getAttribute("href")));
function onScroll() {
  const h = document.documentElement, p = h.scrollTop / (h.scrollHeight - h.clientHeight);
  $("#prog").style.width = (p * 100) + "%";
  let cur = 0; secs.forEach((s, k) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = k; });
  links.forEach((a, k) => a.classList.toggle("on", k === cur && scrollY > 300));
  const lanes = $("#lanes"), r = lanes.getBoundingClientRect(), t = Math.min(1, Math.max(0, (innerHeight * .8 - r.top) / (r.height + innerHeight * .3)));
  $("#runner").style.left = `calc(70px + ${t} * (100% - 90px))`;
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* sprint board */
const TASKS = [
  ["Comprendre le besoin des familles et du centre", "Sara"], ["Choisir la stack : HTML, CSS, JavaScript", "Sara"],
  ["Règles de compatibilité sanguine", "Équipe"], ["Score de recommandation des donneurs", "Équipe"],
  ["Carte radar des donneurs", "Équipe"], ["Tests du scénario O−", "Sara"], ["Déploiement de la démo", "Équipe"]
];
const COLS = ["todo", "doing", "review", "done"];
let state;
function resetBoard() { state = TASKS.map((t, k) => ({ id: k, txt: t[0], who: t[1], col: k < 4 ? "todo" : k < 6 ? "doing" : "review" })); renderBoard(); }
function renderBoard() {
  COLS.forEach(c => {
    const col = $(`.col[data-col="${c}"]`), list = state.filter(t => t.col === c);
    col.querySelector("h4 span").textContent = list.length;
    col.querySelector(".drop").innerHTML = list.map(t => `<div class="task" draggable="true" tabindex="0" data-id="${t.id}" data-who="${t.who}" role="button" aria-label="${t.txt}, ${c}. Activer pour avancer">${t.txt}<small>${t.who}</small></div>`).join("");
  });
  const pct = Math.round(state.filter(t => t.col === "done").length / state.length * 100);
  $("#pct").textContent = pct + "%"; $("#bar").style.width = pct + "%";
  const done = pct === 100; if (done && $("#doneMsg").hidden) confetti(); $("#doneMsg").hidden = !done;
  $$(".task").forEach(el => {
    el.addEventListener("dragstart", e => { el.classList.add("dragging"); e.dataTransfer.setData("text/plain", el.dataset.id); });
    el.addEventListener("dragend", () => el.classList.remove("dragging"));
    const adv = () => { const t = state[+el.dataset.id], k = COLS.indexOf(t.col); t.col = COLS[(k + 1) % COLS.length]; renderBoard(); };
    el.addEventListener("click", adv);
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); adv(); } });
  });
}
$$(".col").forEach(col => {
  col.addEventListener("dragover", e => { e.preventDefault(); col.classList.add("over"); });
  col.addEventListener("dragleave", () => col.classList.remove("over"));
  col.addEventListener("drop", e => { e.preventDefault(); col.classList.remove("over"); const id = +e.dataTransfer.getData("text/plain"); if (state[id]) { state[id].col = col.dataset.col; renderBoard(); } });
});
$("#shuffle").onclick = resetBoard;
resetBoard();
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cs = ["#2340FF", "#FF6A1F", "#121318", "#9AA6FF"];
  for (let k = 0; k < 70; k++) { const c = document.createElement("i"); c.className = "confetti"; c.style.left = Math.random() * 100 + "vw"; c.style.background = cs[k % 4]; c.style.animationDuration = 1.6 + Math.random() * 1.8 + "s"; c.style.animationDelay = Math.random() * .4 + "s"; document.body.append(c); setTimeout(() => c.remove(), 4200); }
}

/* copier l'e-mail */
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); }
$("#copyMail").onclick = async e => { const m = e.currentTarget.dataset.mail; try { await navigator.clipboard.writeText(m); toast("E-mail copié ✓"); } catch { location.href = "mailto:" + m; } };
