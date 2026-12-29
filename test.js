/* Test de personnalité : « Quel personnage de Fybilis Requiem es-tu ? »
   Chaque réponse donne 3, 2 et 1 point à trois personnages ; le résultat est le personnage le plus proche de son score maximal possible. */
export const CHARS = {
  shadow: { n: "Shadow", t: "Le sarcastique au cœur de l'ombre", c: "#a58cff", img: 1, q: "On dirait que l'entraînement est devenu réel.", go: "fybilis-perso-shadow",
    d: "Tu te moques de tout le monde, et c'est ta façon de dire que tu les aimes bien. On te croit distrait, avec tes blagues que personne ne comprend, mais dès que ça tourne mal, c'est ta voix qui remet le groupe sur les rails." },
  lya: { n: "Lya", t: "La lumière qui explose", c: "#ffd76a", img: 1, q: "Je vais finir par me casser de ce roman.", go: "fybilis-perso-lya",
    d: "Tu as peur avant, tu trembles pendant, et tu y vas quand même. Tu as de la répartie, très peu de patience et un volume sonore impressionnant. Et quand tout le monde te croit à terre, c'est là que tu brilles le plus." },
  fubuki: { n: "Fubuki", t: "La mentor aux neuf queues", c: "#ff9d5c", img: 1, q: "Bon, vu que tu as décidé de te foutre dans la merde, je vais t'aider.", go: "fybilis-perso-fubuki",
    d: "Tu parles peu, tu sais beaucoup, et tu as l'air d'avoir déjà tout vu. Tu recadres les gens que tu aimes, puis tu te mets devant eux sans hésiter. Et tu n'oublies jamais ce qu'on te doit, même après des millions d'années." },
  bloom: { n: "Bloom", t: "La flamme du Dragon", c: "#ff6a45", img: 1, q: "Tu rêves. Winx, en formation !", go: "fybilis-perso-bloom",
    d: "Tu fonces. Ta détermination entraîne tout le monde, et tu comprends souvent la vérité avant les autres. Tu es d'une curiosité sans fin, même quand les blagues te passent complètement au-dessus de la tête." },
  ocillia: { n: "Ocillia", t: "La chef qui garde la tête froide", c: "#8fe3ff", img: 1, q: "Formation offensive !", go: "fybilis-perso-ocillia",
    d: "On te suit naturellement. Tu analyses, tu organises, tu encaisses les coups à la place des autres. Mais mets-toi en face de ton idole, et toute cette dignité disparaît en une demi-seconde." },
  anna: { n: "Anna", t: "Celle qui joue avec tout le monde", c: "#c76bff", img: 1, q: "Vous êtes faibles. Mais… divertissantes.", go: "fybilis-perso-anna",
    d: "Pour toi, tout est un jeu, et tu connais déjà la fin. Tu observes, tu testes, tu laisses les autres se fatiguer. Très peu de gens t'impressionnent, et ceux qui y arrivent devraient s'inquiéter." },
  amy: { n: "Amy", t: "La force tranquille", c: "#7fd8a6", q: "Sérieusement ?", go: "fybilis-t1-c6",
    d: "On peut t'abattre deux marteaux géants sur la tête : tu clignes des yeux. Rien ne te presse, rien ne t'énerve vraiment, et tu n'as jamais besoin d'élever la voix. Quand tu décides d'aider, tu le fais sans cérémonie." },
  feixiao: { n: "Feixiao", t: "Le vent qui ne s'arrête jamais", c: "#7ff0dc", q: "Probablement.", go: "fybilis-t1-c5",
    d: "Tu réfléchis en courant. On te met au sol, tu te relèves, et tu reviens plus vite et plus fort. La célébrité ne te monte pas à la tête : pour toi, un autographe ou un seigneur ravageur, c'est juste un mardi." },
  aventurine: { n: "Aventurine", t: "Le joueur", c: "#e8c65a", q: "Alors la mise monte.", go: "fybilis-t1-c5",
    d: "Tu mises gros, avec le sourire, et personne ne sait si tu as un plan ou si tu bluffes. Tu apparais quand tu le décides, jamais quand on te cherche. Derrière l'assurance, il y a des choses que tu ne racontes pas." },
  alphard: { n: "Alphard", t: "La patronne aux deux katanas", c: "#b884ff", q: "Mes abdos ont des abdos.", go: "fybilis-t1-c7",
    d: "Tu gères. Toujours. Tu donnes ta parole et tu la tiens, tu ne demandes pas d'aide et tu fais semblant de ne pas rougir. Sous l'armure, il y a encore quelqu'un qui faisait des cupcakes pour se faire des amis." },
  fadia: { n: "Fadia", t: "L'inventrice qui flaire les bonnes idées", c: "#5fb8ff", q: "Je vais breveter ça et devenir riche.", go: "fybilis-t1-c7",
    d: "Le bizarre te passionne. Là où les autres voient un danger, tu vois une découverte, un prototype, et peut-être un brevet. Tu poses mille questions, et si quelqu'un a une bonne idée, tu l'embauches avant qu'il ait fini sa phrase." },
  menthe: { n: "Menthe", t: "Le courage qui bégaie", c: "#8ff0b0", q: "Je... je suis pas en train de perdre !!", go: "fybilis-t1-c7",
    d: "Tu doutes de toi à peu près tout le temps, et pourtant tu es là, en première ligne, avec les autres. Tu t'excuses de ne pas en faire assez alors que tu viens de tout donner. C'est toi, le vrai courage du groupe." },
  zankhou: { n: "Zankhou", t: "L'épéiste aux pâtes au beurre", c: "#ff7f8f", q: "Je suis ici pour m'acheter des pâtes au beurre.", go: "fybilis-t1-c7",
    d: "Tu as un talent écrasant et une seule priorité : le dîner. Tu dis exactement ce que tu penses, y compris quand il ne faudrait pas. Et si l'histoire devient trop absurde, tu t'en vas. C'est ton droit." },
  asat: { n: "Asat Pramad", t: "Le seigneur du hasard", c: "#ff8fe0", q: "C'était vraiment amusant de jouer avec vous.", go: "fybilis-t1-c8",
    d: "Pourquoi courir quand on peut marcher et arriver le premier ? Le chaos t'amuse, les règles aussi, surtout quand elles se cassent. Tu as parfois l'air de parler à quelqu'un que personne d'autre ne voit. Coucou." },
  unissouhait: { n: "Unissouhait", t: "L'inéluctable", c: "#ff5a5a", q: "Je suis inéluctable.", go: "fybilis-t1-c9",
    d: "Tu vois grand, très grand, et tu n'attends la permission de personne. Tes plans ont des plans, et ton sourire ne bouge pas quand on te contredit. Attention quand même : même l'inéluctable peut tomber sur un groupe d'idiots motivés." },
  darcie: { n: "Darcie", t: "Le calme avant la malédiction", c: "#b26bd6", img: 1, q: "Vous sous-estimez toujours notre ingéniosité.", go: "persos-darcie",
    d: "Pendant que les autres crient, tu prépares. Ton calme fait plus peur que n'importe quelle menace, et tu gardes toujours une carte dans la manche, ou un canon dans un portail. On te sous-estime une fois. Jamais deux." }
};
/* [texte de la réponse, 3 points, 2 points, 1 point] */
export const QS = [
  ["7 h 30. Ton réveil sonne.", [
    ["Ça fait deux heures que je travaille.", "alphard", "ocillia", "fubuki"],
    ["Je l'écrase d'une main et je me rendors.", "amy", "zankhou", "shadow"],
    ["Cinq alarmes plus tard, je cours en hurlant.", "lya", "menthe", "bloom"],
    ["Je l'ai éteint à 7 h 29. Tout se passe comme prévu.", "unissouhait", "darcie", "anna"]]],
  ["Quelqu'un traverse le mur de ta chambre comme s'il n'existait pas.", [
    ["J'attaque. Les questions, c'est pour après.", "bloom", "feixiao", "ocillia"],
    ["« Attends, comment tu fais ça ? Et est-ce que c'est breveté ? »", "fadia", "asat", "shadow"],
    ["Je crie, puis je me cache derrière mon oreiller.", "menthe", "lya", "fadia"],
    ["Le quelqu'un, c'est moi.", "anna", "asat", "fubuki"]]],
  ["Dans ton groupe d'amis, c'est toi qui…", [
    ["organises tout, sinon rien ne se fait.", "ocillia", "alphard", "bloom"],
    ["chambres tout le monde, surtout ceux que tu préfères.", "shadow", "zankhou", "aventurine"],
    ["parles peu, mais quand tu parles, on t'écoute.", "fubuki", "amy", "darcie"],
    ["te demandes encore si on voulait vraiment t'inviter.", "menthe", "lya", "unissouhait"]]],
  ["Soirée jeux de société. Ta stratégie ?", [
    ["Tout miser au premier tour, avec le sourire.", "aventurine", "feixiao", "shadow"],
    ["J'ai lu les règles. Et trouvé la faille.", "darcie", "fadia", "unissouhait"],
    ["Je laisse les autres croire qu'ils gagnent.", "anna", "asat", "fubuki"],
    ["Je retourne la table au bout de dix minutes.", "lya", "bloom", "zankhou"]]],
  ["On t'insulte devant tout le monde.", [
    ["Je réponds dix fois pire, très calmement.", "zankhou", "shadow", "darcie"],
    ["J'explose. On m'entend depuis l'autre bout de la planète.", "lya", "bloom", "alphard"],
    ["Je cligne des yeux. C'était censé me faire quelque chose ?", "amy", "feixiao", "anna"],
    ["Je souris, et je note son nom quelque part.", "unissouhait", "darcie", "aventurine"]]],
  ["Choisis un pouvoir.", [
    ["Un feu que rien ne peut éteindre.", "bloom", "fubuki", "lya"],
    ["Absorber les coups destinés aux autres.", "ocillia", "menthe", "amy"],
    ["Voir toutes les probabilités à l'avance.", "asat", "aventurine", "fadia"],
    ["La vitesse et la fureur du vent.", "feixiao", "zankhou", "alphard"]]],
  ["Ton plus gros défaut ?", [
    ["Je dis que tout va bien. Tout ne va pas bien.", "aventurine", "alphard", "feixiao"],
    ["Je m'excuse même quand on me marche sur le pied.", "menthe", "ocillia", "fadia"],
    ["Je vois un peu les gens comme des pions.", "anna", "unissouhait", "asat"],
    ["Quand ça m'ennuie, je m'en vais. Sans prévenir.", "zankhou", "amy", "fubuki"]]],
  ["Ton samedi soir idéal ?", [
    ["Un feu de camp, des légendes et des amis qui n'y comprennent rien.", "shadow", "bloom", "ocillia"],
    ["Une salle d'arcade ou un casino. Que le hasard décide.", "asat", "aventurine", "shadow"],
    ["Mon atelier, une découverte bizarre et aucune limite.", "fadia", "darcie", "unissouhait"],
    ["Un bon plat, du calme, et qu'on me laisse tranquille.", "amy", "zankhou", "fubuki"]]],
  ["Ton plan vient de tomber à l'eau.", [
    ["J'improvise. C'est là que je suis au meilleur de ma forme.", "feixiao", "shadow", "bloom"],
    ["« On s'adapte. » Deuxième plan, tout de suite.", "alphard", "ocillia", "fadia"],
    ["Tombé à l'eau ? C'était justement ça, le plan.", "darcie", "unissouhait", "anna"],
    ["Enfin ! Ça devenait trop prévisible.", "asat", "anna", "aventurine"]]],
  ["Quelqu'un que tu aimes est en danger.", [
    ["Je fonce avant même d'avoir réfléchi.", "bloom", "lya", "feixiao"],
    ["Je me place devant et j'encaisse. J'ai peur, mais je reste.", "ocillia", "menthe", "amy"],
    ["Je le sauve, puis je l'engueule.", "fubuki", "alphard", "shadow"],
    ["Je propose un marché à l'ennemi. Un marché très risqué.", "aventurine", "darcie", "fadia"]]],
  ["Qu'est-ce qui te fait vraiment vibrer ?", [
    ["Un adversaire enfin à ma hauteur.", "feixiao", "anna", "zankhou"],
    ["Comprendre un truc que personne n'a jamais compris.", "fadia", "fubuki", "darcie"],
    ["Prouver que je mérite ma place.", "lya", "menthe", "alphard"],
    ["Changer le monde, qu'il soit d'accord ou non.", "unissouhait", "anna", "asat"]]],
  ["Une porte scellée. Dessus : « Ne surtout pas ouvrir ». Tu…", [
    ["l'ouvres. Évidemment.", "shadow", "asat", "lya"],
    ["montes la garde : personne n'entre, personne ne sort.", "alphard", "fubuki", "menthe"],
    ["la démontes pour voir comment elle marche.", "fadia", "aventurine", "bloom"],
    ["la regardes, hausses les épaules et vas manger.", "zankhou", "amy", "asat"]]]
];
const MAX = {}; for (const k in CHARS) MAX[k] = QS.reduce((s, [, A]) => s + Math.max(...A.map(a => a[1] === k ? 3 : a[2] === k ? 2 : a[3] === k ? 1 : 0)), 0);
export function score(ans) {
  const s = {}, m = {}; for (const k in CHARS) s[k] = m[k] = 0;
  ans.forEach((a, i) => { const r = QS[i][1][a]; s[r[1]] += 3; s[r[2]] += 2; s[r[3]] += 1; m[r[1]]++; });
  return Object.keys(CHARS).map(k => ({ k, p: s[k] / MAX[k], m: m[k], s: s[k] })).sort((a, b) => b.p - a.p || b.m - a.m || b.s - a.s);
}

/* Emblèmes des personnages qui n'ont pas de portrait sur le site */
const EM = {
  amy: '<path d="M100 38 L152 60 V104 C152 138 128 158 100 170 C72 158 48 138 48 104 V60 Z"/><path d="M100 62 V146 M70 92 H130"/>',
  feixiao: '<path d="M34 82 H124 C150 82 150 48 126 48 C112 48 106 60 112 68"/><path d="M34 104 H156 C178 104 176 138 154 138 C142 138 136 128 142 120"/><path d="M50 126 H108 C126 126 124 154 106 154 C96 154 92 146 96 140"/>',
  aventurine: '<rect x="52" y="52" width="62" height="92" rx="7" transform="rotate(-14 83 98)"/><rect x="90" y="54" width="62" height="92" rx="7" transform="rotate(12 121 100)"/><path d="M121 82 L136 102 L121 122 L106 102 Z" transform="rotate(12 121 100)"/>',
  alphard: '<path d="M48 44 C88 70 124 108 148 154"/><path d="M152 44 C112 70 76 108 52 154"/><path d="M126 142 L146 122 M74 142 L54 122"/><path d="M148 154 L158 168 M52 154 L42 168"/>',
  fadia: '<circle cx="100" cy="100" r="22"/><circle cx="100" cy="100" r="46"/><path d="M100 54 V36 M100 164 V146 M54 100 H36 M164 100 H146 M67.5 67.5 L55 55 M132.5 132.5 L145 145 M132.5 67.5 L145 55 M67.5 132.5 L55 145"/>',
  menthe: '<path d="M100 166 C100 130 100 100 100 78"/><path d="M100 110 C70 112 48 92 44 58 C80 56 100 78 100 110 Z"/><path d="M100 130 C130 130 152 112 156 80 C122 78 100 98 100 130 Z"/><path d="M58 70 L88 98 M142 92 L112 118"/>',
  zankhou: '<path d="M40 102 H160 C160 138 134 160 100 160 C66 160 40 138 40 102 Z"/><path d="M58 102 C60 84 74 84 78 100 C82 80 98 80 100 100 C104 80 118 80 122 100 C126 84 140 84 142 102"/><path d="M76 68 C70 58 82 52 76 40 M100 66 C94 56 106 50 100 36 M124 68 C118 58 130 52 124 40"/>',
  asat: '<path d="M100 38 L154 68 V130 L100 162 L46 130 V68 Z"/><path d="M46 68 L100 100 L154 68 M100 100 V162"/><circle cx="100" cy="69" r="5"/><circle cx="66" cy="100" r="5"/><circle cx="80" cy="130" r="5"/><circle cx="120" cy="108" r="5"/><circle cx="127" cy="122" r="5"/><circle cx="134" cy="136" r="5" transform="translate(0 -12)"/>',
  unissouhait: '<path d="M100 166 V118"/><path d="M100 118 C62 118 50 80 66 48 C82 58 92 70 100 88 C108 70 118 58 134 48 C150 80 138 118 100 118 Z"/><path d="M100 88 V118 M100 88 C94 70 94 56 100 38 C106 56 106 70 100 88"/><path d="M100 148 C84 148 74 140 70 128 M100 156 C116 156 126 148 130 136"/>'
};
const CSS = `
.quiz { max-width: 760px; margin: 0 auto; padding: 48px max(16px, 4vw) 120px; }
.quiz h1, .quiz h2 { font-family: var(--display); font-weight: 400; line-height: 1.12; margin: 0; text-wrap: balance; outline: none; }
.quiz h1 { font-size: clamp(34px, 6vw, 54px); } .quiz h2 { font-size: clamp(26px, 4.6vw, 38px); }
.quiz .lead { font-size: 20px; color: var(--muted); max-width: 56ch; margin: 18px 0 28px; }
.quiz .qbtn { font-family: var(--ui); font-weight: 600; font-size: 17px; letter-spacing: .05em; padding: 12px 24px; border-radius: 999px; border: 1px solid var(--accent); background: none; color: var(--ink); cursor: pointer; text-decoration: none; display: inline-block; }
.quiz .qbtn:hover { background: color-mix(in srgb, var(--accent) 18%, transparent); }
.quiz .qbtn.main { background: var(--accent); color: var(--bg); } .quiz .qbtn.main:hover { filter: brightness(1.12); }
.quiz .last { margin-top: 24px; color: var(--muted); font-size: 17px; } .quiz .last button { font: inherit; background: none; border: 0; padding: 4px 0; color: var(--accent); text-decoration: underline; cursor: pointer; }
.qbar { display: grid; grid-template-columns: repeat(12, 1fr); gap: 5px; margin: 0 0 30px; } .qbar i { height: 4px; border-radius: 2px; background: var(--line); transition: background .3s; } .qbar i.on { background: var(--accent); }
.qans { display: grid; gap: 12px; margin: 28px 0 22px; }
.qans button { font-family: var(--body); font-size: 19px; line-height: 1.4; text-align: left; color: var(--ink); background: color-mix(in srgb, var(--surface) 90%, transparent); border: 1px solid var(--line); border-radius: 12px; padding: 16px 20px; min-height: 60px; cursor: pointer; transition: border-color .15s, transform .15s, background .15s; }
@media (hover: hover) { .qans button:hover { border-color: var(--accent); transform: translateX(4px); } } .qans button.pick { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 24%, var(--surface)); }
.qnav { display: flex; justify-content: space-between; align-items: center; font-family: var(--ui); font-size: 16px; color: var(--muted); min-height: 44px; } .qnav button { font: inherit; background: none; border: 0; color: var(--muted); padding: 10px 0; cursor: pointer; } .qnav button:hover { color: var(--ink); }
.qres { display: grid; grid-template-columns: 270px minmax(0, 1fr); gap: 20px 40px; align-items: start; }
.qcard { perspective: 1200px; width: 270px; aspect-ratio: 2 / 3; } .qcard > div { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; }
.qcard .f { position: absolute; inset: 0; border-radius: 16px; overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden; border: 2px solid var(--qc); background: radial-gradient(90% 70% at 50% 38%, color-mix(in srgb, var(--qc) 34%, #0a0d18) 0%, #070a13 78%); }
.qcard .b { transform: rotateY(180deg); border-color: #ff3d3d; } .qcard .b svg { width: 100%; height: 100%; display: block; }
.qcard img { width: 100%; height: 100%; object-fit: cover; display: block; }
.qcard .em { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 18px; font-family: var(--display); font-size: 27px; color: var(--ink); text-align: center; } .qcard .em svg { width: 200px; fill: none; stroke: var(--qc); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.qtxt h1 { color: var(--qc); } .qtxt .ti { font-family: var(--display); font-size: 21px; margin: 6px 0 18px; } .qtxt .you { color: var(--muted); margin: 0 0 4px; }
.qtxt blockquote { margin: 0 0 18px; padding: 0; font-style: italic; font-size: 21px; line-height: 1.4; } .qtxt p { margin: 0 0 16px; }
.qaff { grid-column: 1 / -1; margin-top: 14px; } .qaff h2 { font-size: 24px; margin-bottom: 14px; }
.qaff .r { display: grid; grid-template-columns: 9.5em 1fr 3em; gap: 14px; align-items: center; padding: 6px 0; font-size: 18px; } .qaff .r span:last-child { text-align: right; font-variant-numeric: tabular-nums; color: var(--muted); } .qaff .t { height: 8px; border-radius: 4px; background: var(--line); overflow: hidden; } .qaff .t i { display: block; height: 100%; border-radius: 4px; }
.qaff .op { color: var(--muted); margin: 14px 0 0; }
.qacts { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; }
@media (max-width: 700px) { .quiz { padding-top: 32px; } .qres { grid-template-columns: 1fr; } .qcard { margin: 0 auto; width: min(250px, 70vw); } .qacts .qbtn { flex: 1 1 100%; text-align: center; } .qaff .r { grid-template-columns: 7.5em 1fr 2.8em; font-size: 17px; } }
@media (prefers-reduced-motion: reduce) { .qans button { transition: none; } .qans button:hover { transform: none; } }
`;
const KEY = "mc-test", URL_ = "https://shi26cm.github.io/Mon-cerveau/#test";
export function initTest(root, { SFX, backSVG }) {
  if (!document.getElementById("quizcss")) { const s = document.createElement("style"); s.id = "quizcss"; s.textContent = CSS; document.head.appendChild(s); }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate;
  let ans = [], busy = false;
  const saved = () => { try { const a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) && a.length === QS.length && a.every(x => x >= 0 && x < 4) ? a : null; } catch (e) { return null; } };
  const top = () => { const h = root.querySelector("h1,h2"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } window.scrollTo(0, 0); };
  const slide = () => { if (!calm) root.firstElementChild.animate([{ opacity: 0, transform: "translateX(28px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" }); };
  function start() {
    const old = saved(), k = old && score(old)[0].k;
    root.innerHTML = `<div><h1>Quel personnage de Fybilis Requiem es-tu ?</h1>
      <p class="lead">12 questions, 16 personnages du Tome 1, héros comme antagonistes. Réponds vite, sans mentir : Fubuki le saura.</p>
      <button type="button" class="qbtn main" data-go>Commencer le test</button>
      ${k ? `<p class="last">La dernière fois, tu étais ${CHARS[k].n}. <button type="button" data-old>Revoir mon résultat</button></p>` : ""}</div>`;
    root.querySelector("[data-go]").onclick = () => { ans = []; SFX.card(0, 1); ask(); };
    const o = root.querySelector("[data-old]"); if (o) o.onclick = () => { ans = old; result(); };
  }
  function ask() {
    const i = ans.length, [q, A] = QS[i]; busy = false;
    root.innerHTML = `<div><div class="qbar" aria-hidden="true">${QS.map((_, j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("")}</div>
      <h2>${q}</h2><div class="qans">${A.map((a, j) => `<button type="button" data-a="${j}">${a[0]}</button>`).join("")}</div>
      <div class="qnav"><button type="button" data-back>← ${i ? "Question précédente" : "Retour"}</button><span>${i + 1} sur ${QS.length}</span></div></div>`;
    root.querySelector("[data-back]").onclick = () => { if (busy) return; if (!i) return start(); ans.pop(); ask(); };
    root.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { if (busy) return; busy = true; b.classList.add("pick"); SFX.card(0, 1);
      setTimeout(() => { if (!root.isConnected) return; ans.push(+b.dataset.a); if (ans.length < QS.length) return ask(); try { localStorage.setItem(KEY, JSON.stringify(ans)); } catch (e) {} result(); }, calm ? 0 : 240); });
    slide(); top();
  }
  function result() {
    const R = score(ans), c = CHARS[R[0].k], k = R[0].k, op = CHARS[R[R.length - 1].k], pc = r => Math.round(r.p * 100);
    root.innerHTML = `<div class="qres" style="--qc:${c.c}"><div class="qcard"><div>
        <div class="f">${c.img ? `<img src="img/${k}.webp" alt="Portrait de ${c.n}">` : `<div class="em"><svg viewBox="0 0 200 200" aria-hidden="true">${EM[k]}</svg>${c.n}</div>`}</div><div class="f b" aria-hidden="true">${backSVG()}</div></div></div>
      <div class="qtxt"><p class="you">Tu es…</p><h1>${c.n}</h1><p class="ti">${c.t}</p><blockquote>« ${c.q} »</blockquote><p>${c.d}</p></div>
      <div class="qaff"><h2>Tes affinités</h2>${R.slice(0, 4).map(r => `<div class="r"><span>${CHARS[r.k].n}</span><span class="t"><i style="width:${pc(r)}%;background:${CHARS[r.k].c}"></i></span><span>${pc(r)} %</span></div>`).join("")}
        <p class="op">Ton exact opposé : ${op.n}. Évitez de partir en mission ensemble.</p></div>
      <div class="qacts"><button type="button" class="qbtn main" data-copy>Copier mon résultat</button><a class="qbtn" href="#${c.go}">${c.go.includes("-t1-") ? "Lire son chapitre" : "Voir sa fiche"}</a><button type="button" class="qbtn" data-re>Refaire le test</button></div></div>`;
    root.querySelector("[data-re]").onclick = () => { ans = []; ask(); };
    const cp = root.querySelector("[data-copy]"), txt = `Je suis ${c.n} (${c.t}) à ${pc(R[0])} % dans le test de Fybilis Requiem ! Et toi ?\n${URL_}`;
    cp.onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { const t = document.createElement("textarea"); t.value = txt; t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); t.select(); try { ok = document.execCommand("copy"); } catch (e2) {} t.remove(); }
      cp.textContent = ok ? "Résultat copié !" : "Copie impossible ici"; setTimeout(() => { if (cp.isConnected) cp.textContent = "Copier mon résultat"; }, 2200); };
    top();
    if (!calm) { SFX.whoosh(0, .8); SFX.card(.75, 1.2); [523, 784, 1046].forEach((f, i) => SFX.chime(.9 + i * .12, f));
      root.querySelector(".qcard > div").animate([{ transform: "translateY(60px) rotateY(180deg) scale(.7)", opacity: 0 }, { transform: "rotateY(180deg) scale(1)", opacity: 1, offset: .35 }, { transform: "rotateY(180deg) scale(1.03)", offset: .5 }, { transform: "rotateY(360deg)" }], { duration: 1500, easing: "ease-in-out" });
      root.querySelectorAll(".qtxt, .qaff, .qacts").forEach((e, i) => e.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 1000 + i * 160, fill: "backwards", easing: "ease-out" })); }
  }
  start();
}
