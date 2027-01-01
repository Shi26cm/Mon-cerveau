/* Reprise de lecture, trophées et secrets du site. Tout reste dans le navigateur du visiteur. */
const CSS = `
.brand { touch-action: manipulation; }
.trolink { order: 0; display: inline-flex; align-items: center; gap: 7px; min-height: 34px; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); text-decoration: none; font-family: var(--ui); font-weight: 600; font-size: 15px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.trolink:hover, .trolink[aria-current="true"] { border-color: #f0c96a; }
.resume { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 24px; align-items: center; padding: 20px 28px; border-radius: 14px; border: 1px solid #35587a; background: linear-gradient(100deg, #12324d 0%, #0c1726 70%); color: #e8f4ff; text-decoration: none; }
.resume:hover { border-color: #8fd2ff; }
.resume .rk { font-family: var(--ui); font-size: 15px; color: #a9dcff; }
.resume h2 { font-family: var(--display); font-weight: 400; font-size: clamp(21px, 3vw, 28px); line-height: 1.2; margin: 0; grid-column: 1; text-wrap: balance; }
.resume .rg { grid-column: 1; font-size: 16px; opacity: .8; }
.resume .rb { grid-column: 1; height: 5px; border-radius: 9px; background: rgba(255,255,255,.14); overflow: hidden; margin-top: 8px; }
.resume .rb i { display: block; height: 100%; border-radius: 9px; background: #8fd2ff; }
.resume .go { grid-area: 1 / 2 / 5 / 3; font-family: var(--ui); font-weight: 600; font-size: 17px; letter-spacing: .05em; color: #07111d; background: #8fd2ff; padding: 12px 20px; border-radius: 999px; }
@media (max-width: 620px) { .resume { grid-template-columns: minmax(0, 1fr); padding: 18px 20px; } .resume .go { grid-area: auto; justify-self: start; margin-top: 10px; } }
.tro { max-width: 980px; margin: 0 auto; padding: 48px max(16px, 3vw) 120px; }
.tro h1 { font-family: var(--display); font-weight: 400; font-size: clamp(34px, 5vw, 52px); line-height: 1.1; margin: 0 0 8px; }
.tro .lead { color: var(--muted); margin: 0 0 22px; max-width: 60ch; }
.tro .tbar { height: 10px; border-radius: 99px; background: var(--surface); border: 1px solid var(--line); overflow: hidden; margin-bottom: 34px; }
.tro .tbar i { display: block; height: 100%; background: #f0c96a; border-radius: 99px; }
.tro h2 { font-family: var(--display); font-weight: 400; font-size: 25px; margin: 34px 0 12px; }
.tlist { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 10px; }
.tlist li { display: grid; grid-template-columns: 52px minmax(0, 1fr); gap: 2px 14px; align-items: center; padding: 14px 16px; border-radius: 12px; border: 1px solid var(--line); background: var(--surface); }
.tlist .ti { grid-row: 1 / 4; width: 52px; height: 52px; display: grid; place-items: center; font-size: 27px; border-radius: 50%; border: 2px solid var(--line); filter: grayscale(1); opacity: .55; }
.tlist b { font-family: var(--ui); font-weight: 600; font-size: 18px; line-height: 1.25; color: var(--muted); }
.tlist span.td { font-size: 16px; line-height: 1.4; color: var(--muted); }
.tlist span.tp { font-family: var(--ui); font-size: 14px; color: var(--muted); font-variant-numeric: tabular-nums; }
.tlist li.ok { border-color: #a98635; background: linear-gradient(100deg, rgba(240,201,106,.17), rgba(240,201,106,.04)), var(--surface); }
.tlist li.ok .ti { filter: none; opacity: 1; border-color: #f0c96a; background: rgba(240,201,106,.16); }
.tlist li.ok b { color: var(--ink); } .tlist li.ok .tp { color: #f0c96a; }
.tro .treset { margin-top: 36px; font: inherit; font-family: var(--ui); font-size: 15px; min-height: 44px; padding: 8px 16px; border-radius: 10px; border: 1px solid var(--line); background: none; color: var(--muted); cursor: pointer; }
.finchap { font-family: var(--ui); font-size: 16px; color: var(--muted); margin: 40px 0 0; font-variant-numeric: tabular-nums; } .finchap.ok { color: #f0c96a; font-weight: 600; } .finchap + .pager { margin-top: 16px; }
#trotoast { position: fixed; left: 50%; top: calc(var(--hh, 61px) + 12px); transform: translateX(-50%); z-index: 90; width: max-content; max-width: min(92vw, 420px); pointer-events: none; }
#trotoast a { pointer-events: auto; display: grid; grid-template-columns: 50px minmax(0, 1fr); gap: 0 14px; align-items: center; padding: 12px 20px 12px 12px; border-radius: 16px; border: 1px solid #f0c96a; background: #1b1730; color: #fff; text-decoration: none; box-shadow: 0 16px 40px -14px #000; }
#trotoast .ti { grid-row: 1 / 3; width: 50px; height: 50px; display: grid; place-items: center; font-size: 27px; border-radius: 50%; background: rgba(240,201,106,.2); }
#trotoast small { font-family: var(--ui); font-size: 14px; color: #f0c96a; } #trotoast b { font-family: var(--ui); font-weight: 600; font-size: 18px; line-height: 1.25; }
#chat { position: fixed; bottom: -14px; z-index: 0; width: 96px; height: 92px; pointer-events: none; opacity: .5; color: color-mix(in srgb, var(--accent) 34%, var(--bg)); }
#chat svg { display: block; width: 100%; height: 100%; overflow: visible; }
#chat .oeil { fill: #ffe27a; transform-box: fill-box; transform-origin: center; animation: cligne 5.2s infinite; }
#chat .queue { transform-box: fill-box; transform-origin: 10% 100%; animation: queue 3.4s ease-in-out infinite alternate; }
@keyframes cligne { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.08); } }
@keyframes queue { from { transform: rotate(-9deg); } to { transform: rotate(13deg); } }
#papillon { position: fixed; left: 0; top: 0; z-index: 12; width: 48px; height: 48px; padding: 8px; border: 0; background: none; cursor: pointer; opacity: .62; }
#papillon svg { display: block; width: 32px; height: 32px; overflow: visible; }
#papillon .ag, #papillon .ad { transform-box: fill-box; animation: bat .34s ease-in-out infinite alternate; } #papillon .ag { transform-origin: 100% 50%; } #papillon .ad { transform-origin: 0 50%; }
@keyframes bat { from { transform: scaleX(1); } to { transform: scaleX(.3); } }
body.bordel main > * { animation: bordel .5s ease-in-out 6 alternate; }
body.bordel .world:nth-child(odd), body.bordel .resume { animation: bordel2 .6s ease-in-out 5 alternate; } body.bordel .world:nth-child(even), body.bordel .testcard { animation: bordel3 .7s ease-in-out 4 alternate; }
@keyframes bordel { from { transform: rotate(-.8deg); } to { transform: rotate(.8deg); } }
@keyframes bordel2 { from { transform: none; } to { transform: rotate(-5deg) translateY(12px); } }
@keyframes bordel3 { from { transform: none; } to { transform: rotate(6deg) translateY(-10px); } }
@media (prefers-reduced-motion: reduce) { #chat *, #papillon *, body.bordel * { animation: none !important; } }
`;
const WORKS = ["fybilis-tome-1", "fybilis-special", "fybilis-error-404", "fybilis-god-in-the-city", "rixia-histoire"], SKIP = ["fybilis-god-e0"];
const SONGS = ["fybilis-t1-c5", "fybilis-t1-c7", "fybilis-t1-c8"];          // chapitres qui contiennent une chanson : en ajouter un ici suffit
const TABS = ["fybilis", "dcu", "persos", "mods", "carte", "test", "rixia"];
/* n : objectif ; v : progression ; secret : description cachée tant qu'il n'est pas gagné, seul l'indice s'affiche */
const TRO = [
  { id: "un", g: "Lecture", i: "📖", t: "Premier pas dans le bordel", d: "Terminer un chapitre.", n: 1, v: s => s.fin.length },
  { id: "cinq", g: "Lecture", i: "📚", t: "Accro au bordel", d: "Terminer 5 chapitres.", n: 5, v: s => s.fin.length },
  { id: "dix", g: "Lecture", i: "👑", t: "Dévoreur de chapitres", d: "Terminer 10 chapitres.", n: 10, v: s => s.fin.length },
  { id: "chanson", g: "Lecture", i: "🎵", t: "Plot armor", d: "Terminer un chapitre qui contient une chanson. Interdiction d'attaquer pendant le refrain.", n: 1, v: s => s.fin.filter(x => SONGS.includes(x)).length },
  { id: "herta", g: "Lecture", i: "🎓", t: "Premier de la classe", d: "Lire tous les cours de madame Herta.", n: 7, v: s => s.cours.length },
  { id: "touriste", g: "Exploration", i: "🧳", t: "Touriste du grand tout", d: "Ouvrir les 7 onglets du site.", n: 7, v: s => s.tabs.length },
  { id: "anords", g: "Exploration", i: "📞", t: "Appel longue distance", d: "Déranger 5 Anords sur la carte.", n: 5, v: s => s.anords.length },
  { id: "test", g: "Exploration", i: "🎭", t: "Crise d'identité", d: "Découvrir quel personnage tu es.", n: 1, v: s => s.test },
  { id: "de", g: "Exploration", i: "🎲", t: "Le destin décide", d: "Utiliser « Surprends-moi » 5 fois.", n: 5, v: s => s.de },
  { id: "deco", g: "Exploration", i: "🎨", t: "Décorateur d'intérieur", d: "Essayer 10 fonds d'écran.", n: 10, v: s => s.fonds.length },
  { id: "chat", g: "Secrets", i: "🐈‍⬛", t: "Chat trouvé !", d: "Attraper le chat caché derrière les pages.", secret: "Deux yeux jaunes t'observent parfois depuis le bas de l'écran.", n: 1, v: s => s.chat },
  { id: "papillon", g: "Secrets", i: "🦋", t: "Aussi doux que du satin", d: "Attraper le papillon de Rixia.", secret: "Quelque chose de rose volette dans un univers où tout le monde est majeur.", n: 1, v: s => s.papillon },
  { id: "gueux", g: "Secrets", i: "💸", t: "Pauvre gueux", d: "Essayer de payer le premium 10 fois.", secret: "Insiste. Ta carte finira bien par passer.", n: 10, v: s => s.payer },
  { id: "bordel", g: "Secrets", i: "🌀", t: "Un gros bordel", d: "Secouer le nom du site jusqu'à tout mettre de travers.", secret: "Le nom du site n'aime pas qu'on le tapote 7 fois de suite.", n: 1, v: s => s.bordel },
  { id: "tout", g: "Le dernier", i: "🏆", t: "Maître du grand tout", d: "Obtenir les 14 autres trophées.", n: 14, v: s => Object.keys(s.tro).filter(k => k !== "tout").length }
];
const CHAT = `<svg viewBox="0 0 96 92" aria-hidden="true"><g fill="currentColor"><path class="queue" d="M70 88 C92 84 94 62 84 50 C80 45 87 41 91 47 C102 64 96 92 72 96 Z"/><path d="M20 92 C14 66 26 52 46 52 C66 52 78 66 74 92 Z"/><path d="M22 16 L30 30 C40 25 52 25 62 30 L70 16 C74 28 74 36 72 44 C70 58 58 64 46 64 C34 64 22 58 20 44 C18 36 18 28 22 16 Z"/></g><ellipse class="oeil" cx="36" cy="44" rx="5.4" ry="6.4"/><ellipse class="oeil" cx="56" cy="44" rx="5.4" ry="6.4"/><path d="M36 39.5v9M56 39.5v9" stroke="#14101f" stroke-width="2.4" stroke-linecap="round"/><path d="M43.5 53h5l-2.5 2.8z" fill="#ff9fb8"/></svg>`;
const PAP = `<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#ff7ac8" stroke="#ffd0ea" stroke-width=".8"><g class="ag"><path d="M15 15C10 3 1 4 2 11c.6 5 7 6 13 5z"/><path d="M15 17C8 17 4 21 6 25c2 4 8 1 9-7z" fill="#e65bb0"/></g><g class="ad"><path d="M17 15C22 3 31 4 30 11c-.6 5-7 6-13 5z"/><path d="M17 17c7 0 11 4 9 8-2 4-8 1-9-7z" fill="#e65bb0"/></g></g><path d="M16 10v13" stroke="#3a1030" stroke-width="2" stroke-linecap="round"/></svg>`;

export function initTrophees({ SFX, DATA, index, esc, app }) {
  const KEY = "mc-trophees", KL = "mc-lecture", calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const EMPTY = () => ({ tro: {}, fin: [], cours: [], tabs: [], anords: [], fonds: [], test: 0, de: 0, chat: 0, papillon: 0, payer: 0, bordel: 0, temps: {} });
  const load = () => { const o = EMPTY(), r = read(KEY); if (r && typeof r === "object") for (const k in o) if (r[k] != null && typeof r[k] === typeof o[k] && Array.isArray(r[k]) === Array.isArray(o[k])) o[k] = r[k]; return o; };
  let S = load(), last = read(KL); if (!last || typeof last.id !== "string") last = null;
  const all = Object.values(index).flat(), by = Object.fromEntries(all.map(s => [s.id, s]));
  const isChap = s => !!(s && s.gref.id && WORKS.includes(s.gref.id) && !SKIP.includes(s.id)), isCours = s => !!(s && s.gref.id === "fybilis-herta"), readable = s => !!(s && !s.locked && s.gref.id);
  const css = document.createElement("style"); css.textContent = CSS; document.head.appendChild(css);
  const link = document.createElement("a"); link.className = "trolink"; link.href = "#trophees"; document.querySelector(".brand").after(link);
  const count = () => Object.keys(S.tro).length;
  const upd = () => { link.innerHTML = `<span aria-hidden="true">🏆</span>${count()}/${TRO.length}`; link.setAttribute("aria-label", `Trophées : ${count()} sur ${TRO.length}`); };

  /* ---- gagner un trophée ---- */
  const box = document.createElement("div"); box.id = "trotoast"; box.setAttribute("role", "status"); document.body.appendChild(box);
  const queue = []; let showing = false;
  const covered = () => document.getElementById("gate") || document.getElementById("intro") || document.getElementById("unifx") || document.getElementById("cardfx") || document.getElementById("roulette");
  function pop() {
    if (showing || !queue.length) return; if (covered()) { setTimeout(pop, 500); return; }
    showing = true; const t = queue.shift();
    box.innerHTML = `<a href="#trophees"><span class="ti" aria-hidden="true">${t.i}</span><small>${t.id === "tout" ? "Tous les trophées obtenus !" : "Trophée obtenu"}</small><b>${esc(t.t)}</b></a>`;
    (t.id === "tout" ? [523, 659, 784, 1046, 1318] : [659, 880, 1174.7]).forEach((f, i) => SFX.chime(i * .11, f));
    const el = box.firstElementChild, done = () => { box.innerHTML = ""; showing = false; setTimeout(pop, 250); };
    if (!calm()) el.animate([{ opacity: 0, transform: "translateY(-24px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,1.3,.4,1)" });
    setTimeout(() => { if (calm()) return done(); el.animate([{ opacity: 1 }, { opacity: 0, transform: "translateY(-14px)" }], { duration: 260, fill: "forwards" }).onfinish = done; }, t.id === "tout" ? 6500 : 4200);
  }
  function check() {
    for (const t of TRO) if (!S.tro[t.id] && t.v(S) >= t.n) { S.tro[t.id] = Date.now(); queue.push(t); }
    write(KEY, S); upd(); pop(); if (location.hash === "#trophees") paint();
  }
  const add = (k, v) => { if (!S[k].includes(v)) { S[k].push(v); check(); } }, inc = k => { S[k]++; check(); };

  /* ---- lecture : position, temps passé, chapitre terminé ---- */
  let cur = null, here = 0, goTo = null;
  const content = () => app.querySelector(".content"), head = () => document.querySelector("header.top").offsetHeight + 18;
  const need = s => Math.max(4, Math.min(15, s.text.length / 2000));   // quelques secondes minimum sur la page (15 au plus) avant qu'un chapitre compte
  function spot() { const c = content(); if (!c) return null; const y = head(), k = c.children; let a = 0, b = k.length - 1;
    while (a < b) { const m = (a + b) >> 1; k[m].getBoundingClientRect().bottom > y ? b = m : a = m + 1; }
    const r = k[a] && k[a].getBoundingClientRect(), C = c.getBoundingClientRect();
    return { i: a, o: r ? Math.max(0, Math.min(1, (y - r.top) / (r.height || 1))) : 0, p: Math.max(0, Math.min(1, (innerHeight - C.top) / (C.height || 1))), bas: C.bottom <= innerHeight + 30 }; }
  function save() { if (!cur || !content()) return; const q = spot(); if (!q) return;
    if (here >= 6 || scrollY > 500) { last = { id: cur.id, i: q.i, o: +q.o.toFixed(3), p: +q.p.toFixed(3), fini: q.bas }; write(KL, last); } return q; }
  /* petit mot en bas du chapitre : on sait tout de suite s'il compte */
  const mot = () => { const n = app.querySelector(".pager"), k = isChap(cur) ? "fin" : isCours(cur) ? "cours" : null; if (!n || !k) return; let e = app.querySelector(".finchap"); if (!e) { e = document.createElement("p"); e.className = "finchap"; e.setAttribute("role", "status"); n.before(e); }
    const ok = S[k].includes(cur.id), t = ok ? (k === "fin" ? "✓ Chapitre terminé" : "✓ Cours terminé") + (k === "fin" ? ` · ${S.fin.length} au total` : ` · ${S.cours.length} sur 7`) : `Encore ${Math.max(1, Math.ceil(need(cur) - (S.temps[cur.id] || 0)))} s avant qu'il compte comme lu`;
    if (e.textContent !== t) e.textContent = t; e.classList.toggle("ok", ok); };
  setInterval(() => { if (!cur || document.hidden || covered()) return; here++;
    const q = save(); if (!q) return; if (q.bas) mot(); const suivi = isChap(cur) ? "fin" : isCours(cur) ? "cours" : null; if (!suivi || S[suivi].includes(cur.id)) return;
    S.temps[cur.id] = (S.temps[cur.id] || 0) + 1; if (S.temps[cur.id] % 10 === 0) write(KEY, S);
    if (q.bas && S.temps[cur.id] >= need(cur)) { delete S.temps[cur.id]; add(suivi, cur.id); mot(); } }, 1000);
  addEventListener("pagehide", () => { save(); write(KEY, S); }); document.addEventListener("visibilitychange", () => { if (document.hidden) { save(); write(KEY, S); } });
  const around = s => { const host = s.after ? by[s.after] : s, L = (host || s).gref.sections.flatMap(x => [x, ...all.filter(y => y.after === x.id)]); return L[L.indexOf(s) + 1]; };
  function resume() {
    let s = last && by[last.id]; if (!readable(s)) return ""; let p = last.p || 0, k = "Reprends ta lecture", go = "Continuer", keep = true;
    if (last.fini) { const n = around(s); if (!n || n.locked) return ""; s = n; p = 0; k = "Tu as fini le précédent. La suite t'attend"; go = "Lire la suite"; keep = false; }
    const pc = Math.round(p * 100);
    return `<a class="resume" href="#${s.id}"${keep ? " data-reprise" : ""}><span class="rk">${k}</span><h2>${esc(s.title)}</h2><span class="rg">${esc(s.part || s.gref.name)}${keep ? ` · ${pc} % lu` : ""}</span>${keep ? `<span class="rb"><i style="width:${pc}%"></i></span>` : ""}<span class="go">${go}</span></a>`;
  }
  function restore() { const t = goTo; goTo = null; const put = () => { const c = content(), e = c && c.children[t.i]; if (!e) return; const r = e.getBoundingClientRect(); window.scrollTo(0, scrollY + r.top + r.height * t.o - head() + 1); };
    put(); let moved = false; const stop = () => { moved = true; }; ["wheel", "touchstart", "keydown"].forEach(x => addEventListener(x, stop, { once: true, passive: true }));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!moved && cur && cur.id === t.id) put(); }); }

  /* ---- page des trophées ---- */
  function paint() {
    const groups = [...new Set(TRO.map(t => t.g))], n = count();
    app.innerHTML = `<section class="tro"><h1>Trophées</h1><p class="lead">${n === TRO.length ? "Tu les as tous. Même Asat n'avait pas prévu ça." : `${n} sur ${TRO.length}. Ils sont gardés dans ce navigateur, sur cet appareil.`}</p><div class="tbar" role="img" aria-label="${n} trophées sur ${TRO.length}"><i style="width:${n / TRO.length * 100}%"></i></div>`
      + groups.map(g => `<h2>${g}</h2><ul class="tlist">` + TRO.filter(t => t.g === g).map(t => { const ok = S.tro[t.id], hid = t.secret && !ok, v = Math.min(t.n, t.v(S));
        return `<li class="${ok ? "ok" : ""}"><span class="ti" aria-hidden="true">${hid ? "❔" : t.i}</span><b>${hid ? "???" : esc(t.t)}</b><span class="td">${esc(hid ? t.secret : t.d)}</span><span class="tp">${ok ? "Obtenu le " + new Date(ok).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : hid ? "Secret" : t.n > 1 ? `${v} sur ${t.n}` : "À obtenir"}</span></li>`; }).join("") + `</ul>`).join("")
      + `<button type="button" class="treset">Effacer ma progression</button></section>`;
    const b = app.querySelector(".treset"); let sure = false;
    b.onclick = () => { if (!sure) { sure = true; b.textContent = "Toucher encore pour tout effacer"; setTimeout(() => { if (b.isConnected && sure) { sure = false; b.textContent = "Effacer ma progression"; } }, 4000); return; } S = EMPTY(); last = null; write(KEY, S); write(KL, null); upd(); paint(); };
  }

  /* ---- les secrets ---- */
  let chat = null, sans = 0, pap = null;
  function lacher() { if (chat) chat.remove(); chat = null; }
  function poserChat() { lacher(); chat = document.createElement("div"); chat.id = "chat"; chat.innerHTML = CHAT; const w = innerWidth; chat.style.left = (w > 900 ? 340 + Math.random() * (w - 560) : 10 + Math.random() * (w - 190)) + "px"; document.body.insertBefore(chat, document.querySelector("header.top"));
    if (!calm()) chat.animate([{ transform: "translateY(96px)" }, { transform: "none" }], { duration: 1400, delay: 1500, fill: "backwards", easing: "cubic-bezier(.2,1,.3,1)" }); }
  const miaou = () => { SFX.meow && SFX.meow(); };
  function attraper() { const c = chat; chat = null; miaou(); if (!S.chat) inc("chat"); if (!c) return; if (calm()) return c.remove(); c.style.opacity = 1; c.animate([{ transform: "none" }, { transform: "translateY(-26px) rotate(-7deg)", offset: .35 }, { transform: "translateY(110px)" }], { duration: 900, easing: "ease-in-out", fill: "forwards" }).onfinish = () => c.remove(); }
  document.addEventListener("click", e => { if (!chat || covered() || e.target.closest("a, button, input, summary, textarea, canvas.c3d")) return; const r = chat.getBoundingClientRect(); if (e.clientX >= r.left - 6 && e.clientX <= r.right + 6 && e.clientY >= r.top - 6) attraper(); });
  let tape = ""; addEventListener("keydown", e => { if (e.key.length !== 1 || e.target.closest("input, textarea")) return; tape = (tape + e.key.toLowerCase()).slice(-5); if (tape === "miaou") { tape = ""; attraper(); } });
  function poserPapillon() { if (pap) return; pap = document.createElement("button"); pap.type = "button"; pap.id = "papillon"; pap.setAttribute("aria-label", "Un papillon rose"); pap.innerHTML = PAP; document.body.appendChild(pap);
    const P = () => ({ x: 10 + Math.random() * (innerWidth - 130), y: 130 + Math.random() * Math.max(80, innerHeight - 290) }); let a = P(); pap.style.transform = `translate(${a.x}px,${a.y}px)`; const me = pap;
    const vole = () => { if (pap !== me || calm()) return; const b = P(), m = { x: (a.x + b.x) / 2, y: Math.max(90, Math.min(a.y, b.y) - 50) }, r = b.x > a.x ? 16 : -16, d = 3200 + Math.random() * 2200;
      me.animate([{ transform: `translate(${a.x}px,${a.y}px)` }, { transform: `translate(${m.x}px,${m.y}px) rotate(${r}deg)` }, { transform: `translate(${b.x}px,${b.y}px)` }], { duration: d, easing: "ease-in-out", fill: "forwards" }); a = b; setTimeout(vole, d + 900 + Math.random() * 1800); }; setTimeout(vole, 1200);
    me.onclick = () => { [1046, 1318, 1568, 2093].forEach((f, i) => SFX.chime(i * .07, f)); if (!S.papillon) inc("papillon"); pap = null; if (calm()) return me.remove(); const k = getComputedStyle(me).transform; me.animate([{ transform: k, opacity: 1 }, { transform: k + " scale(2.6) rotate(40deg)", opacity: 0 }], { duration: 650, fill: "forwards" }).onfinish = () => me.remove(); }; }
  let taps = []; document.querySelector(".brand").addEventListener("click", () => { const n = performance.now(); taps = taps.filter(t => n - t < 5000).concat(n); if (taps.length < 7) return; taps = [];
    if (!S.bordel) inc("bordel"); SFX.riffle(0, 24, .05, 1); SFX.thud(.5, .8); document.body.classList.remove("bordel"); void document.body.offsetWidth; document.body.classList.add("bordel"); setTimeout(() => document.body.classList.remove("bordel"), 3200); });
  app.addEventListener("click", e => { if (e.target.closest("button.pay")) inc("payer"); const r = e.target.closest("a[data-reprise]"); if (r && last && !e.ctrlKey && !e.metaKey) goTo = last; });
  addEventListener("mc-anord", e => add("anords", e.detail)); addEventListener("mc-test", () => { if (!S.test) inc("test"); });
  { const t = read("mc-test35"); if (!S.test && Array.isArray(t) && t.length) S.test = 1; }
  upd(); setTimeout(check, 1500);

  return {
    resume, page: paint,
    de() { inc("de"); }, fond(k) { if (k) add("fonds", k); },
    avant() { save(); cur = null; },
    route(h, u) {
      const s = by[h]; cur = readable(s) ? s : null; here = 0; link.setAttribute("aria-current", String(h === "trophees")); if (cur) mot();
      if (TABS.includes(u)) add("tabs", u);
      if (goTo) { if (cur && goTo.id === h) restore(); else goTo = null; }
      if (h === "carte" || h === "test") lacher(); else if (++sans >= (S.chat ? 9 : 5) || Math.random() < (S.chat ? .1 : .22)) { sans = 0; poserChat(); } else lacher();
      if (u === "rixia") poserPapillon(); else if (pap) { pap.remove(); pap = null; }
    }
  };
}
