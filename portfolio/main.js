const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* navigation */
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", open); menu.classList.toggle("open", open);
});
$$("#menu a").forEach(a => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", false); menu.classList.remove("open"); }));

/* lien actif dans le menu */
const links = $$("#menu a");
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = $(a.getAttribute("href")); if (s) so.observe(s); });

/* apparitions au défilement */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .14 });
$$(".reveal").forEach(el => io.observe(el));

/* compteurs */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function count(el) {
  const to = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), d = 1200;
  if (reduce) { el.textContent = to + suf; return; }
  const step = t => { const p = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } }), { threshold: .6 });
$$("[data-count]").forEach(el => co.observe(el));

/* copier l'e-mail */
const toast = $("#toast");
function say(t) { toast.textContent = t; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove("show"), 2200); }
$("#copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("sarraouada6@gmail.com"); say("Adresse e-mail copiée"); }
  catch { say("sarraouada6@gmail.com"); }
});
