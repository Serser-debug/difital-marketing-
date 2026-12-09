/* Damna — démo pédagogique : tout est simulé dans le navigateur, avec des donneurs fictifs. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg";
const svgEl = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; };
const fmt = (n, d = 1) => Number(n).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

/* ---------- règles (code, pas IA) ---------- */
const GROUPS = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];
const label = g => g.replace("-", "−");
const COMPAT = { "O-": ["O-"], "O+": ["O-", "O+"], "A-": ["O-", "A-"], "A+": ["O-", "O+", "A-", "A+"], "B-": ["O-", "B-"], "B+": ["O-", "O+", "B-", "B+"], "AB-": ["O-", "A-", "B-", "AB-"], "AB+": GROUPS };
const MIN_DAYS = 90; // délai minimal entre deux dons : paramètre de démonstration, fixé en réalité par le centre
const KM_PER_PX = 0.05;

/* ---------- carte schématique ---------- */
const CENTRE = { x: 285, y: 200 };
const ZONES = [["Ariana", 262, 112], ["La Soukra", 340, 92], ["La Marsa", 425, 108], ["La Goulette", 492, 228], ["Tunis centre", 336, 240], ["Bardo", 232, 214], ["Manouba", 132, 204], ["Ben Arous", 372, 300], ["El Mourouj", 300, 356], ["Radès", 470, 292], ["Ennasr", 205, 140]];
const HOSP = [
  { n: "Hôpital Charles Nicolle", x: 306, y: 214, p: true }, { n: "Hôpital La Rabta", x: 288, y: 234, p: true },
  { n: "Hôpital Habib Thameur", x: 330, y: 262, p: true }, { n: "Hôpital d'enfants Béchir Hamza", x: 302, y: 246, p: true },
  { n: "Hôpital militaire de Tunis", x: 250, y: 240, p: true }, { n: "Clinique (non partenaire)", x: 190, y: 300, p: false }
];

/* ---------- donneurs fictifs ---------- */
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const ON = [ // donneurs O− écrits à la main pour le scénario
  ["D-0147", 300, 225, 160, .82, "now", 90, "yes", 2], ["D-0312", 235, 222, 200, .70, "now", 40, "no", 1],
  ["D-0589", 262, 118, 120, .76, "soir", 120, "yes", 5], ["D-0921", 368, 298, 300, .55, "now", 20, "none", 0],
  ["D-1044", 420, 112, 95, .80, "now", 70, "yes", 7], ["D-1270", 300, 352, 400, .40, "we", 200, "yes", 4],
  ["D-0068", 340, 246, 40, .9, "now", 60], ["D-0733", 135, 210, 70, .6, "soir", 30], ["D-1105", 488, 220, 25, .7, "now", 100]
];
function buildDonors() {
  const r = rng(20261209), list = [];
  ON.forEach(d => list.push({ id: d[0], g: "O-", x: d[1], y: d[2], last: d[3], rate: d[4], avail: d[5], rest: d[6], ans: d[7] || null, t: d[8] || 0, zone: nearestZone(d[1], d[2]) }));
  const W = [["O+", .36], ["A+", .30], ["B+", .17], ["AB+", .06], ["A-", .06], ["B-", .04], ["AB-", .01]];
  for (let k = 0; k < 39; k++) {
    let u = r(), g = "O+"; for (const [gg, w] of W) { if (u < w) { g = gg; break; } u -= w; }
    const z = ZONES[Math.floor(r() * ZONES.length)], x = z[1] + (r() - .5) * 56, y = z[2] + (r() - .5) * 44;
    const rate = .3 + r() * .6;
    list.push({ id: "D-" + String(1400 + k * 163).padStart(4, "0"), g, x, y, last: 10 + Math.floor(r() * 390), rate, avail: ["now", "soir", "we"][Math.floor(r() * 3)], rest: 5 + Math.floor(r() * 200), ans: r() < rate * .85 ? "yes" : (r() < .5 ? "no" : "none"), t: 1 + Math.floor(r() * 10), zone: z[0] });
  }
  return list;
}
function nearestZone(x, y) { let b = ZONES[0], bd = 1e9; ZONES.forEach(z => { const d = (z[1] - x) ** 2 + (z[2] - y) ** 2; if (d < bd) { bd = d; b = z; } }); return b[0]; }
const dist = d => Math.hypot(d.x - CENTRE.x, d.y - CENTRE.y) * KM_PER_PX;
const AV = { now: 1, soir: .6, we: .3 }, AVL = { now: "maintenant", soir: "le soir", we: "le week-end" };
function score(d) { // formule de démonstration qui imite un modèle entraîné sur l'historique
  const prox = Math.max(0, 1 - dist(d) / 20);
  return .40 * prox + .35 * d.rate + .15 * AV[d.avail] + .10 * Math.min(1, d.rest / 60);
}

/* ---------- stocks (fictifs) ---------- */
const STOCK0 = { "O-": [14, 3, 1, 8], "O+": [62, 9, 8, 30], "A-": [11, 1.5, 1, 6], "A+": [55, 8, 7, 25], "B-": [6, 1, .6, 4], "B+": [30, 4, 4, 14], "AB-": [4, .3, .2, 2], "AB+": [12, 1.5, 1.4, 5] }; // stock, conso/j, collecte/j, seuil

/* ---------- état ---------- */
let S, RUN = 0, TIMERS = [];
const BASE_MIN = 8 * 60 + 40;
function later(ms, fn) { const tok = RUN; TIMERS.push(setTimeout(() => { if (tok === RUN) fn(); }, ms)); }
const STATUS_HTML = document.getElementById("status").innerHTML;
function reset() {
  RUN++; TIMERS.forEach(clearTimeout); TIMERS = [];
  S = { group: "O-", donors: buildDonors(), req: null, stock: JSON.parse(JSON.stringify(STOCK0)), ranked: [], notified: new Set(), status: {}, confirmed: [], covered: false, clock: 0, phoneId: null, phoneState: null, phones: { "+216 2• ••• •12": 1, "+216 5• ••• •99": 5 } };
  $("#units").value = 3; $("#urg").value = "crit"; $("#hosp").value = "0"; $("#ref").value = "CN-2026-0412"; $("#phone").value = "+216 2• ••• •12";
  $("#check").hidden = true; $("#send").disabled = false;
  renderGroups(); drawMap(); renderStocks(); setClock(0);
  $("#validate").innerHTML = '<p class="muted">En attente d\'une demande…</p>';
  $("#rank tbody").innerHTML = '<tr><td colspan="9" class="muted">Le classement apparaît après validation de la demande.</td></tr>'; $("#rankInfo").textContent = "";
  $("#donorScreen").innerHTML = '<p class="muted center-t">Aucune alerte pour l\'instant.</p>';
  $("#status").innerHTML = STATUS_HTML;
  $("#pulse").classList.remove("on"); $("#pulse").setAttribute("opacity", 0);
}
function setClock(m) { S.clock = m; const t = BASE_MIN + m, h = String(Math.floor(t / 60) % 24).padStart(2, "0"), mm = String(t % 60).padStart(2, "0"); $("#clock").textContent = `${h}:${mm} · T + ${m} min`; }
function famStep(k, cls = "on") { const li = $(`#status li[data-k="${k}"]`); if (li) li.className = cls; }

/* ---------- formulaire ---------- */
function renderGroups() {
  $("#groups").innerHTML = GROUPS.map(g => `<button type="button" role="radio" aria-checked="${g === S.group}" data-g="${g}">${label(g)}</button>`).join("");
  $$("#groups button").forEach(b => b.onclick = () => { S.group = b.dataset.g; renderGroups(); });
}
$("#hosp").innerHTML = HOSP.map((h, k) => `<option value="${k}">${h.n}</option>`).join("");

function fraudCheck(req) {
  const items = [], refOk = /^[A-Z]{2,4}-\d{4}-\d{3,6}$/.test(req.ref.trim()), h = HOSP[req.h], count = S.phones[req.phone] || 0;
  let risk = 0;
  if (refOk) items.push(["ok", "Référence du bon au bon format"]); else { risk += .4; items.push(["bad", "Référence du bon absente ou invalide"]); }
  if (h.p) items.push(["ok", "Hôpital partenaire"]); else { risk += .3; items.push(["bad", "Établissement non partenaire"]); }
  if (count >= 3) { risk += .3; items.push(["bad", `${count} demandes du même numéro en 48 h`]); } else items.push(["ok", "Fréquence normale pour ce numéro"]);
  if (req.units > 4) { risk += .15; items.push(["mid", `${req.units} poches : quantité inhabituelle`]); } else items.push(["ok", "Quantité cohérente"]);
  return { risk: Math.min(1, risk), items, level: risk >= .5 ? "élevé" : risk >= .25 ? "moyen" : "faible" };
}
$("#form").onsubmit = e => { e.preventDefault(); submit(); };
function submit() {
  const req = { group: S.group, units: Math.max(1, Math.min(6, +$("#units").value || 1)), urg: $("#urg").value, h: +$("#hosp").value, ref: $("#ref").value, phone: $("#phone").value };
  S.req = req; S.phones[req.phone] = (S.phones[req.phone] || 0); $("#send").disabled = true;
  famStep("sent"); drawPins();
  const fc = fraudCheck(req); req.fc = fc;
  const box = $("#check"); box.hidden = false; box.className = "check" + (fc.level === "élevé" ? " block" : "");
  box.innerHTML = `<h4>IA anti-fraude <span class="mono">risque ${fc.level}</span></h4><div class="risk"><i style="left:0"></i></div><ul>${fc.items.map(([c, t]) => `<li class="${c === "ok" ? "" : c}">${t}</li>`).join("")}</ul>`;
  requestAnimationFrame(() => requestAnimationFrame(() => box.querySelector(".risk i").style.left = `calc(${fc.risk * 100}% - 2px)`));
  const h = HOSP[req.h], urgL = { crit: "Critique (< 6 h)", urg: "Urgente (< 24 h)", prog: "Programmée" }[req.urg];
  const dl = `<dl><dt>Groupe</dt><dd><b>${label(req.group)}</b></dd><dt>Poches</dt><dd>${req.units}</dd><dt>Hôpital</dt><dd>${h.n}</dd><dt>Référence</dt><dd class="mono">${req.ref || "—"}</dd><dt>Urgence</dt><dd>${urgL}</dd><dt>Risque IA</dt><dd>${fc.level}</dd></dl>`;
  if (fc.level === "élevé") {
    $("#validate").innerHTML = dl + '<p class="bad-t">Bloquée automatiquement : vérification manuelle (appel du service hospitalier). Aucun donneur n\'est prévenu.</p>';
    famStep("valid", "bad"); $("#status li[data-k='valid']").textContent = "En vérification par le centre";
    return;
  }
  $("#validate").innerHTML = dl + (fc.level === "moyen" ? '<p class="bad-t" style="color:var(--amber)">Vérification renforcée conseillée.</p>' : "") + '<div class="acts"><button class="btn red sm" id="ok" type="button">Valider la demande</button><button class="btn ghost sm" id="ko" type="button">Refuser</button></div>';
  $("#ok").onclick = validate;
  $("#ko").onclick = () => { $("#validate").innerHTML = dl + '<p class="bad-t">Demande refusée par le centre.</p>'; famStep("valid", "bad"); $("#status li[data-k='valid']").textContent = "Refusée par le centre"; };
}

/* ---------- validation + recommandation ---------- */
function validate() {
  const req = S.req; setClock(4);
  $("#validate").querySelector(".acts")?.remove();
  $("#validate").insertAdjacentHTML("beforeend", `<p class="ok-t">✓ Validée par le centre à ${$("#clock").textContent.slice(0, 5)}</p>`);
  famStep("valid");
  S.stock[req.group][0] = Math.max(0, S.stock[req.group][0] - req.units); renderStocks(req.group);
  const comp = S.donors.filter(d => COMPAT[req.group].includes(d.g));
  const elig = comp.filter(d => d.last >= MIN_DAYS).map(d => ({ d, s: score(d) })).sort((a, b) => b.s - a.s);
  const inel = comp.filter(d => d.last < MIN_DAYS).sort((a, b) => b.last - a.last);
  S.ranked = elig.map(e => e.d); S.scores = new Map(elig.map(e => [e.d.id, e.s])); S.inel = inel;
  S.ranked.forEach(d => S.status[d.id] = "ok"); inel.forEach(d => S.status[d.id] = "wait");
  $("#rankInfo").textContent = `${comp.length} compatibles · ${elig.length} éligibles`;
  $("#mapInfo").textContent = `${S.donors.length} donneurs fictifs · ${comp.length} compatibles`;
  $("#pulse").setAttribute("cx", CENTRE.x); $("#pulse").setAttribute("cy", CENTRE.y); $("#pulse").setAttribute("opacity", 1); $("#pulse").classList.add("on");
  paintDots(); renderRank(true);
  later(1300, () => wave(req.units + 2));
}
function wave(n) {
  if (S.covered) return;
  const next = S.ranked.filter(d => !S.notified.has(d.id)).slice(0, n);
  if (!next.length) { $("#validate").insertAdjacentHTML("beforeend", '<p class="bad-t" style="color:var(--amber)">Plus de donneurs éligibles : le centre sert le patient sur son stock et lance un appel élargi.</p>'); return; }
  const t0 = Math.max(S.clock, 5); setClock(t0);
  next.forEach(d => { S.notified.add(d.id); S.status[d.id] = "not"; });
  famStep("notif"); paintDots(); renderRank();
  const waveNo = (S.wave = (S.wave || 0) + 1);
  $("#validate").insertAdjacentHTML("beforeend", `<p class="mono small" style="color:var(--blue)">Vague ${waveNo} : ${next.length} donneurs prévenus (notification + SMS)</p>`);
  if (!S.phoneId) { S.phoneId = next[0].id; showPush(next[0]); }
  let maxT = 0;
  next.forEach(d => { const t = d.t || 1 + (d.id.charCodeAt(4) % 9); maxT = Math.max(maxT, t); later(t * 650, () => answer(d, d.ans || "none", t0 + t)); });
  later((maxT + 2) * 650, () => { if (!S.covered && next.every(d => S.status[d.id] !== "not" || d.ans === "none")) { const left = S.req.units - S.confirmed.length; if (left > 0) wave(left + 2); } });
}
function answer(d, a, t, fromPhone) {
  if (S.covered || S.status[d.id] !== "not") return;
  if (d.id === S.phoneId && S.phoneState && !fromPhone) return; // le donneur a déjà répondu sur le téléphone
  if (a === "none") return; // pas de réponse : reste « prévenu »
  setClock(Math.max(S.clock, t));
  if (a === "yes") {
    S.status[d.id] = "yes"; S.confirmed.push(d);
    const tm = BASE_MIN + 50 + (S.confirmed.length - 1) * 20; d.slot = `${String(Math.floor(tm / 60)).padStart(2, "0")}:${String(tm % 60).padStart(2, "0")}`;
    S.stock[d.g][0] += 1; renderStocks(S.req.group);
    famStep("conf"); famStep("come"); $("#confCount").textContent = `${S.confirmed.length} / ${S.req.units}`;
    if (d.id === S.phoneId) showSlot(d);
  } else { S.status[d.id] = "no"; if (d.id === S.phoneId && !fromPhone) phoneMsg("Réponse enregistrée : pas aujourd'hui. Tu ne seras pas relancé pour cette demande."); }
  paintDots(); renderRank();
  if (S.confirmed.length >= S.req.units) cover();
}
function cover() {
  S.covered = true;
  S.ranked.forEach(d => { if (S.status[d.id] === "not") S.status[d.id] = "cov"; });
  famStep("done"); paintDots(); renderRank();
  $("#pulse").classList.remove("on"); $("#pulse").setAttribute("opacity", 0);
  $("#validate").insertAdjacentHTML("beforeend", `<p class="ok-t">Besoin couvert à ${$("#clock").textContent.slice(0, 5)} : alertes arrêtées, « merci » envoyé aux autres.</p>`);
  if (S.phoneId && S.status[S.phoneId] === "cov") phoneMsg("Besoin couvert, merci ! Aucune action nécessaire. Ton aide compte pour la prochaine fois.");
}

/* ---------- rendu carte ---------- */
function drawMap() {
  const z = $("#zones"); z.innerHTML = ""; ZONES.forEach(([n, x, y]) => svgEl("text", { x, y: y - 16, class: "zone" }, z).textContent = n.toUpperCase());
  const g = $("#dots"); g.innerHTML = ""; $("#links").innerHTML = "";
  S.donors.forEach(d => { const c = svgEl("circle", { cx: d.x, cy: d.y, r: 5, class: "dot", "data-id": d.id }, g); svgEl("title", {}, c).textContent = `${d.id} · ${label(d.g)} · ${d.zone}`; });
  drawPins(); $("#mapInfo").textContent = `${S.donors.length} donneurs fictifs`;
}
function drawPins() {
  const p = $("#pins"); p.innerHTML = "";
  const c = svgEl("g", { class: "pin" }, p); svgEl("rect", { x: CENTRE.x - 9, y: CENTRE.y - 9, width: 18, height: 18, rx: 4, fill: "#E8303F" }, c); svgEl("path", { d: `M${CENTRE.x - 5} ${CENTRE.y}h10M${CENTRE.x} ${CENTRE.y - 5}v10`, stroke: "#fff", "stroke-width": 3 }, c);
  svgEl("text", { x: CENTRE.x + 13, y: CENTRE.y - 8 }, c).textContent = "Centre de transfusion";
  if (S.req) { const h = HOSP[S.req.h], hg = svgEl("g", { class: "pin" }, p); svgEl("circle", { cx: h.x, cy: h.y, r: 9, fill: "#6C8CFF" }, hg); svgEl("text", { x: h.x - 4, y: h.y + 4, style: "font-size:11px" }, hg).textContent = "H"; svgEl("text", { x: h.x + 13, y: h.y + 16, style: "font-size:10px;fill:#C9CCF5" }, hg).textContent = h.n.replace("Hôpital ", ""); }
}
function paintDots() {
  const rankIdx = new Map(S.ranked.map((d, k) => [d.id, k + 1]));
  $$("#dots .rk").forEach(e => e.remove());
  const L = $("#links"); L.innerHTML = "";
  $$("#dots circle").forEach(c => {
    const id = c.dataset.id, st = S.status[id] || (S.req && S.scores ? "nc" : "");
    c.setAttribute("class", "dot " + ({ ok: "ok", wait: "wait", not: "notified", yes: "yes", no: "refused", cov: "ok", nc: "no", "": "" }[st] ?? "no"));
    const k = rankIdx.get(id);
    if (k && k <= 9 && ["ok", "not", "yes", "no", "cov"].includes(st)) { c.setAttribute("r", 8); const t = svgEl("text", { x: c.getAttribute("cx"), y: +c.getAttribute("cy") + 3.5, class: "rk" }, $("#dots")); t.textContent = k; } else c.setAttribute("r", st === "nc" ? 4 : 5);
    if (st === "yes") svgEl("path", { d: `M${c.getAttribute("cx")} ${c.getAttribute("cy")}L${CENTRE.x} ${CENTRE.y}`, class: "lnk" }, L);
  });
}

/* ---------- classement ---------- */
const STL = { ok: ["ok", "Éligible"], not: ["not", "Prévenu…"], yes: ["yes", "Confirmé"], no: ["no", "Pas aujourd'hui"], cov: ["cov", "Besoin couvert"] };
function renderRank(first) {
  const rows = S.ranked.slice(0, 10).map((d, k) => {
    const sc = S.scores.get(d.id), st = STL[S.status[d.id]] || STL.ok;
    return `<tr class="${first ? "in" : ""}" style="animation-delay:${k * 70}ms"><td>${k + 1}</td><td class="mono">${d.id}</td><td><b>${label(d.g)}</b></td><td>${d.zone}</td><td>${fmt(dist(d))} km</td><td>il y a ${Math.round(d.last / 30)} mois</td><td>${Math.round(d.rate * 100)} %</td><td><div class="score"><i style="width:${first ? 0 : sc * 70}px" data-w="${sc * 70}"></i>${Math.round(sc * 100)}</div></td><td><span class="pill ${st[0]}">${st[1]}${S.status[d.id] === "yes" && d.slot ? " · " + d.slot : ""}</span></td></tr>`;
  });
  const inel = S.inel.slice(0, 4).map(d => `<tr class="inel"><td>–</td><td class="mono">${d.id}</td><td><b>${label(d.g)}</b></td><td>${d.zone}</td><td>${fmt(dist(d))} km</td><td>il y a ${d.last} j</td><td>${Math.round(d.rate * 100)} %</td><td>—</td><td><span class="pill wait">Éligible dans ${MIN_DAYS - d.last} j</span></td></tr>`);
  $("#rank tbody").innerHTML = rows.join("") + inel.join("") || '<tr><td colspan="9" class="muted">Aucun donneur compatible.</td></tr>';
  if (first) requestAnimationFrame(() => requestAnimationFrame(() => $$("#rank .score i").forEach(i => i.style.width = i.dataset.w + "px")));
}

/* ---------- stocks ---------- */
function renderStocks(cur) {
  const alerts = [];
  $("#stocks").innerHTML = GROUPS.map(g => {
    const [s, c, col, th] = S.stock[g], pts = [], mx = Math.max(s, th * 2, 1);
    let cross = null;
    for (let d = 0; d <= 7; d++) { const v = Math.max(0, s - (c - col) * d); if (cross === null && v <= th) cross = d; pts.push(`${(d / 7) * 120},${26 - (v / mx) * 22 - 2}`); }
    if (cross !== null) alerts.push([g, cross]);
    const ty = 26 - (th / mx) * 22 - 2;
    return `<div class="st ${cross !== null ? "alert" : ""} ${g === cur ? "cur" : ""}"><b>${label(g)}</b><svg viewBox="0 0 120 26" preserveAspectRatio="none"><line x1="0" x2="120" y1="${ty}" y2="${ty}" stroke="#FFB547" stroke-dasharray="3 3" stroke-width="1"/><polyline points="${pts.join(" ")}" fill="none" stroke="${cross !== null ? "#FF5A66" : "#3DDC97"}" stroke-width="2"/></svg><span class="n">${Math.round(s)}</span></div>`;
  }).join("") + (alerts.length ? `<div class="alertbox">${alerts.map(([g, d]) => `<b>${label(g)}</b> : seuil atteint ${d === 0 ? "aujourd'hui" : `dans ~${d} jour${d > 1 ? "s" : ""}`}`).join("<br>")}<br><span class="muted">→ IA de prévision : campagne ciblée auprès des donneurs éligibles de ces groupes.</span></div>` : "");
}

/* ---------- téléphone du donneur ---------- */
function showPush(d) {
  $("#donorScreen").innerHTML = `<p class="mono small muted">${d.id} · toi</p><div class="push"><b>🔔 Damna · urgent</b>Ton groupe (${label(d.g)}) est recherché. Le centre de transfusion est à ≈${fmt(dist(d))} km. Tu es éligible (dernier don il y a ${Math.round(d.last / 30)} mois).<br>Peux-tu venir aujourd'hui ?<div class="acts"><button class="y" type="button">Oui, je viens</button><button class="n" type="button">Pas aujourd'hui</button></div></div><p class="small muted">Aucune information sur le patient n'est partagée.</p>`;
  $("#donorScreen .y").onclick = () => { S.phoneState = "yes"; answer(d, "yes", S.clock + 1, true); };
  $("#donorScreen .n").onclick = () => { S.phoneState = "no"; answer(d, "no", S.clock + 1, true); phoneMsg("Merci de ta réponse. Tu ne seras pas relancé pour cette demande."); };
}
function showSlot(d) { $("#donorScreen").innerHTML = `<p class="mono small muted">${d.id} · toi</p><div class="slot"><b>✓ Créneau réservé : ${d.slot}</b><br>Centre de transfusion<ul><li>mange normalement avant de venir</li><li>bois de l'eau</li><li>prends ta pièce d'identité</li></ul></div><p class="small muted">Prochain don possible : dans ${MIN_DAYS} jours (règle de démonstration).</p>`; }
function phoneMsg(t) { $("#donorScreen").innerHTML = `<p class="mono small muted">${S.phoneId} · toi</p><div class="push"><b>Damna</b>${t}</div>`; }

/* ---------- scénarios ---------- */
$("#reset").onclick = reset;
$("#play").onclick = () => {
  reset(); const tok = RUN; $(".room").scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => { if (tok === RUN) submit(); }, 900);
  setTimeout(() => { if (tok === RUN && $("#ok")) validate(); }, 2900);
};
$("#fake").onclick = () => {
  reset(); S.group = "AB-"; renderGroups(); $("#units").value = 6; $("#hosp").value = "5"; $("#ref").value = ""; $("#phone").value = "+216 5• ••• •99";
  const tok = RUN; $(".room").scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => { if (tok === RUN) submit(); }, 900);
};

/* ---------- roue de compatibilité ---------- */
function wheel(pg) {
  const W = $("#wheel"); W.innerHTML = ""; const cx = 160, cy = 160, R = 120;
  GROUPS.forEach((g, k) => { const a = k / 8 * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; svgEl("line", { x1: x, y1: y, x2: cx + Math.cos(a) * 48, y2: cy + Math.sin(a) * 48, class: "arr" + (COMPAT[pg].includes(g) ? " on" : "") }, W); });
  GROUPS.forEach((g, k) => { const a = k / 8 * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, n = svgEl("g", { class: "node" + (COMPAT[pg].includes(g) ? " give" : "") }, W); svgEl("circle", { cx: x, cy: y, r: 26 }, n); svgEl("text", { x, y }, n).textContent = label(g); });
  svgEl("circle", { cx, cy, r: 44, class: "core" }, W); const t = svgEl("text", { x: cx, y: cy - 6, "text-anchor": "middle", style: "font:800 22px Bricolage Grotesque,sans-serif;fill:#fff" }, W); t.textContent = label(pg);
  svgEl("text", { x: cx, y: cy + 16, "text-anchor": "middle", style: "font:10px Azeret Mono,monospace;fill:#9C98B3" }, W).textContent = "patient";
  $("#pickTxt").textContent = `Un patient ${label(pg)} peut recevoir des globules rouges de : ${COMPAT[pg].map(label).join(", ")}.`;
  $$("#pick button").forEach(b => b.classList.toggle("on", b.dataset.g === pg));
}
$("#pick").innerHTML = GROUPS.map(g => `<button type="button" data-g="${g}">${label(g)}</button>`).join("");
$$("#pick button").forEach(b => b.onclick = () => wheel(b.dataset.g));
wheel("O-");

/* ---------- onglets des 7 étapes ---------- */
const TT = ["Problème", "Fonctionnalités", "Approche IA", "Données", "Schéma", "Scénario", "Éthique"];
$("#tabs").innerHTML = TT.map((t, k) => `<button role="tab" type="button" aria-selected="${k === 0}" data-t="${k + 1}">${k + 1} · ${t}</button>`).join("");
$$("#tabs button").forEach(b => b.onclick = () => { $$("#tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); $$("#tabpanels article").forEach(a => a.hidden = a.dataset.t !== b.dataset.t); });

reset();
