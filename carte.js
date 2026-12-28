/* Carte 3D du grand tout — Fybilis Requiem (d'après le Codex de l'univers, mis à jour le 24 déc. 2026) */

const T0 = '<span class="t0" title="Vient du Tome 0">T0</span>';
const tbl = (head, rows) => `<div class="ctbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const ul = items => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
const sw = c => `<span class="csw" style="background:${c}"></span>`;
const LOCKED_HTML = `<div class="locked cl-lock"><div class="cl-pad">🔒</div><p class="lock-k">Avant-première · Premium</p><p class="lock-t">Il faut payer le premium pour y accéder.</p><button type="button" class="pay">Payer le premium</button><p class="paymsg" role="status"></p></div>`;

/* ---------- Fiches ---------- */
const VOIES = [
  { id: "propagation", n: "Propagation", c: "#9cff6b", fx: "Magie de zone : étendre un sort.", an: "Tayzzyronth" },
  { id: "ordre", n: "Ordre", c: "#cfe3ff", fx: "Magie de contrôle.", an: "Ena" },
  { id: "beaute", n: "Beauté", c: "#ff9ad5", fx: "Magie des plantes et de la nature.", an: "Idrila" },
  { id: "voracite", n: "Voracité", c: "#9b5cff", fx: "Aspiration et absorption de magie.", an: "Ouroboros",
    more: ul(["Ouroboros est à la fois l'Anord de la Voracité et le Léviathan né de cette voracité : le serpent qui se mord la queue.", "Il a été scellé par Aha et Qlipoth. Chaque planète en garde un fragment.", "Même Nous et Idrila (Beauté) ignorent son existence.", "Créatures : les Léviathans, dévoreurs de systèmes solaires.", "Rival : Long (Permanence).", "Née de la scission de la Dévorance, une ancienne voie, avec la Nihilité."]) },
  { id: "allegresse", n: "Allégresse", c: "#ffcf3a", fx: "Magie chaotique et imprévisible.", an: "Aha",
    more: `<p>Aha a 4 personnalités, qui forment ensemble sa forme chaotique. En désaccord, Aha se divise en 4. HooH a voulu la fixer sur un masque et y a perdu son visage. Ses 5 factions se disputent le vrai Aha.</p>`
      + tbl(["Personnalité", "Masque", "Portrait"], [["Nihilux", "Comique", "Dessinatrice de BD fauchée et endettée ; le plus gros fragment"], ["Mélanine", "Colérique", "Femme ultra riche qui s'ennuie"], ["Marukata", "Tragique", "Actrice en deuil dont les pleurs inondent les galaxies"], ["Buer", "Horrifique", "Petite fille craintive ; ses cris vaporisent des univers quand elle invoque l'Allégresse"]])
      + ul(["Voie de la finalité : le chaos envahit les manalignes et détruit tout, lui compris.", "Rival : HooH (Équilibre)."]) },
  { id: "souvenir", n: "Souvenir", c: "#bfeaff", fx: "Magie de glace : conservation et fixation de la mémoire.", an: "Fuli", more: ul(["Voie de la finalité : tout est oublié, donc tout cesse d'exister."]) },
  { id: "abondance", n: "Abondance", c: "#7dffb0", fx: "Magie de vie et de régénération.", an: `Yaoshi (Nethera en ${T0})`,
    more: ul(["Créatures : zombies et vampires.", "L'Alliance Xianzhou a été fondée pour chasser ses Abominations.", `Culte : Sanctus Medicus ${T0}.`]) },
  { id: "preservation", n: "Préservation", c: "#ffb347", fx: "Magie de la terre et de la protection.", an: "Qlipoth, le Seigneur de l'Ambre", more: ul(["La CPI lui est liée.", "A scellé Ouroboros avec Aha."]) },
  { id: "nihilite", n: "Nihilité", c: "#e8e8ff", fx: "Magie quantique et magie de la mort.", an: "IX", more: ul(["Ne crée aucune créature.", "Ses malédictions peuvent empêcher de récupérer une âme.", "Née de la scission de la Dévorance, avec la Voracité."]) },
  { id: "harmonie", n: "Harmonie", c: "#ff7ad9", fx: "Magie musicale et magie liée à l'argent.", an: "Xipe", more: ul(["Voie de la finalité : toute l'énergie se concentre puis explose, et la magie disparaît."]) },
  { id: "erudition", n: "Érudition", c: "#5ee7ff", fx: "Renforcement cognitif et planification.", an: "Nous",
    more: ul(["L'ennemi de Nous est Nanook, IX ou Mythus selon la situation.", "Lygus (Zandik), créateur de Nous, veut le faire dévier, notamment en réveillant Ouroboros."]) },
  { id: "chasse", n: "Chasse", c: "#4f86ff", fx: "Pistage et auto-guidage.", an: "Lan", more: ul(["Le cristal Xuling transmet ses ordres à l'Alliance Xianzhou.", "Les Foxiens sont liés à la Chasse."]) },
  { id: "destruction", n: "Destruction", c: "#a24bff", fx: "Destruction, foudre, magie lunaire et malédictions.", an: "Nanook",
    more: ul(["Ne crée aucune créature.", "Voie de la finalité : anéantissement direct.", "Ses malédictions peuvent empêcher de récupérer une âme."]) },
  { id: "permanence", n: "Permanence", c: "#ffd86b", fx: "Éternité : l'immortalité des dragons, rendre n'importe quoi éternel.", an: "Long",
    more: ul(["Rival : Ouroboros (Voracité).", "Bien plus tard, la queue de Long sera coupée, en contradiction directe avec la permanence et l'infini : Long et la Permanence mourront (chute primordiale).", "Juste après, une nouvelle voie émergera : l'Éternité. Les dragons ne deviendront donc pas mortels."]) },
  { id: "decouverte", n: "Découverte", c: "#ffc27a", fx: "L'Astral Express, qui relie les mondes.", an: "Akivili (mort)",
    more: ul(["Akivili est mort parce qu'il a atteint la fin de son voyage (chute mentale), mais le voyage de sa voie continue."]) },
  { id: "mythe", n: "Mythe", c: "#c58bff", fx: "Illusions et mystères.", an: "Mythus", more: ul(["Ses adeptes, l'Enigmata, ont décimé la Société des génies."]) },
  { id: "equilibre", n: "Équilibre", c: "#ffffff", fx: "Équilibre de l'univers.", an: "HooH", more: ul(["Rival : Aha (Allégresse).", "A voulu fixer Aha sur un masque et y a perdu son visage."]) },
  { id: "finalite", n: "???", c: "#3a3a4a", locked: true }
];

const ARCH = {
  magie: { t: "Magie et énergies", k: "Archives",
    h: ul([`Trois forces ${T0} : la Magie bat la Force, la Force bat l'Intelligence, l'Intelligence bat la Magie.`, "Mana : une réserve ne peut jamais être perdue, elle se régénère toujours.",
      "Formes distinguées : magie verbale et non verbale, sorcellerie, incantations, pouvoirs divins.", "Fées : magie du Magixium, ailes, transformations. Les Malédicteurs (hommes nés fées) n'ont ni l'un ni l'autre, mais apprennent les malédictions.",
      "Sorcières : pas de vraie magie, des substituts et des malédictions.", "Divinité : tout dieu a dû traverser une souffrance immense.",
      `Magixium ${T0} : particule atmosphérique nécessaire à la magie, composée de rougeal, jaunite et bleuet.`, `Déflagration ${T0} : énergie brute, mortelle pour qui tente de l'utiliser.`,
      `Vide ${T0} : né du choc entre cadetium et kinditium ; il a détruit le 46e Hétéros.`, `Destruction ${T0} : énergie absolue, plus dangereuse que le Vide.`,
      `Mutagène ${T0} : énergie interdite ; les Trix en ont tiré les Sentimonstres, gardés sur une lune de Magixia.`, `Karylis ${T0} : drogue qui accélère le traitement de la magie 200 à 300 fois.`,
      `Magilis ${T0} : énergie créée par les Trix, qui alimente la prison des Overlords.`])
      + "<h4>Création des incantations</h4>" + tbl(["Lettres du mot", "Règle"], [["2 à 3", "Inverser le mot"], ["4 à 5", "Traduire en latin"], ["6 à 7", "Décaler chaque lettre à la suivante"], ["8 et plus", "Traduire en chinois, écrire en pinyin"]]) },
  puissance: { t: "Puissance et incarnations", k: "Archives",
    h: `<h4>Vindictis ${T0}</h4><p>NUL (Vide), Vax (Destruction), Soul (Âme), Herta (Progrès), Nexus (Espace), Premier (Énergie et Magie), Hybride (Métamorphose), Gloriana (Force), Chronos (Temps), Veritas (Vérité), Noctys (Ombre), Axiom (Loi), Elyra (Émotion), Oblivion (Oubli).</p>`
      + `<p><b>Chasseurs de Mort</b> ${T0} : nés des tombeaux de Vindictis ; détruits pour de bon seulement avec l'arme du tombeau.</p>`
      + `<h4>Échelle des Overlords ${T0}</h4>` + tbl(["Catégorie", "Puissance"], [["Mortel", "500 000 ou plus"], ["Demi-dieu", "1 000 000 ou plus"], ["Dieu", "500 000 000 ou plus"], ["Suprême", "1 trilliard ou plus"], ["Suprême infini", "Sans limite"]])
      + "<h4>Les Incarnations</h4>" + ul(["Supérieures : Laa (destruction), Ashveil (création), Eternity (temps), Gimmy (réalité), Léviathan (la fin).", "Inférieures : 🔒 ??? (avant-première), Fleur de Lys (espoir), Doom (chaos), Nihilux/Aha (allégresse), Yaoshi (vie), 🔒 ??? (avant-première), Zhuang Fangyi (rêves), Durin (cauchemars)."]) },
  orgas: { t: "Organisations et pouvoirs", k: "Archives",
    h: ul(["<b>CPI</b> : organisation à but lucratif liée à Qlipoth ; dirigée par les 10 Cœurs de Pierre (Opale en tête, Pearl, Aventurine, Jade).", "<b>C.O.N.N.A.S.S.E</b> : combat les anomalies, dirigée par Alphard.",
      "<b>Société des génies</b> : 280 membres à son apogée, 32 aujourd'hui à cause de l'Enigmata (adeptes de Mythus). Membres : Mr Screwlum (n°23), Ruan Mei (n°42), Loyd (n°73), Herta. Elle fabrique les objets nécessaires pour tuer une Ombre.",
      "<b>Les Mythiques</b> : héros dirigés par Ji, réunis par les circonstances. Trois types : l'équipe originale (8 membres), les nouveaux Mythiques, et les figurants qui font des missions de loin. Alliés officiels : Jingliu et l'Alliance Xianzhou.",
      "<b>Alliance Xianzhou</b> : fondée à 13 000π par les Foxiens contre les Abominations de l'Abondance.", "<b>Royaume des sorcières</b> : reine Hotori, avec les Sister 6 et Brother 6.",
      `<b>OSA</b> ${T0} : sécurité de la Hell Tower.`, `<b>Chevaliers des Nuages</b> ${T0} : commandante Feixiao ; 7 Supras (Tingyun, Ruan Mei, Xueyi, Gallagher, Arlan, Phaénon, Lan) ; 213 quadrilliards de soldats.`,
      `<b>Herta Sublime Production</b> ${T0} : fournit tout Emus.`, `<b>Divertissement</b> ${T0} : Angel (la chanteuse Robin), VoxTech (Vox), Posn (public adulte).`, `<b>Cultes</b> ${T0} : Sanctus Medicus (Abondance) et culte de l'Astre Divin (le Pape et 12 évêques aveugles).`]) },
  especes: { t: "Espèces et peuples", k: "Archives",
    h: ul(["<b>Renards</b> : société laïque et démocratique, soins et école gratuits. Le Péché de Shuhu les scinde en Kitsune (Abondance) et Foxiens (Chasse).", "<b>Kitsune</b> : plusieurs queues, métamorphose, tous les types de magie. Après la Guerre des Deux Sangs, ils sont stériles.",
      "<b>Foxiens</b> : une queue, force décuplée, affinités élémentaires.", "<b>Tryanides</b> : tréants femmes, environ 64 millions d'années de vie.",
      "<b>Dragons</b> : niveaux 1 à 10 ; un dragon ne meurt qu'absorbé par un autre. Primordiaux (niveau 9) : Neuvillette (eau), Pyrolyse (feu), Anémiste (vent), Morax (terre), Hi (foudre), Asclépios (temps), Gaïa (nature). Seul le Dieu Dragon a atteint le niveau 10.",
      "<b>Fées</b> : magie du Magixium, ailes, transformations ; issues des Éphas. <b>Malédicteurs</b> : hommes nés fées. <b>Sorcières</b> : substituts et malédictions.",
      "<b>Les Trois Léviathans</b> : Wojïra (océans, scellée), Skirk (Abîme), Fleur de Lys (espoir). Ils naissent d'un besoin ou d'une prière.", `<b>Peuples de Magixia</b> ${T0} : fées, sorcières, elfes, sirènes, anges, cristallins.`]) },
  objets: { t: "Objets et artefacts", k: `Archives · ${T0}`,
    h: tbl(["Archipage", "Domaine"], [["I Infinitum", "Le plus dangereux, gardé à la Hell Tower"], ["II Verileca", "Magie noire et malédictions"], ["III Vinghenium", "Vent"], ["IV Légendarium", "Contient créatures et objets ; clé perdue"], ["V Monochromite", "Annule la magie"], ["VI Crystallis", "Cristaux"], ["VII Stolas", "Étoiles et pierres"], ["IX L'Humus", "Éléments"], ["X Lazarus", "Espèces"]])
      + ul(["Plume de l'Infini : met les grimoires à jour.", "Pierre Infinie : rassemble les pierres de l'âme.", "Magic Cube : d'où partent les lignes de magie.", "Forge de l'Oregash : crée les armes personnelles des Overlords.", "Arbre des Lumières : créé par Shadow, à l'origine des 7 péchés.", "Artefacts angéliques : Épée d'Ombrazure (n°7), Livre des Entrées et Plume d'Or (n°8), Balance de la Justice (n°9).",
        "Les 6 pierres : magie, incantation, soin, stratégie, combat, protection. Réunies, elles font apparaître une 7e, la pierre divine. Après leur destruction, il n'en reste qu'une, faite des restes des 7."]) },
  oeuvres: { t: "Œuvres et arcs", k: "Archives",
    h: ul(["Histoire principale : Tome 0, Tome 1 et suite.", "Spin-offs : ERROR 404//The symphony is frozen, les cobayes d'Icy, les épisodes de vie des personnages, l'épisode spécial « Opposition et trahison », le crossover avec le Codex Infinitum.", "Lore : God in the City, Junsuina fikushon, Les cours de madame Herta.", "Protagonistes successifs : Shadow, Valentino, Scarlet Witch, Lucas, les Mythiques.",
      `Les informations marquées ${T0} viennent du Tome 0, un tome de test : elles restent canon tant qu'elles ne sont pas décanonisées. En cas de contradiction, la version la plus récente est retenue.`, "Les dates utilisent souvent le système en π."]) }
};

const LOC = {
  magixia: { t: "Magixia", k: "Planète centrale du grand tout",
    h: `<p>Vue de loin, Magixia paraît rose et bleue, avec de grands océans qui brillent comme des pierres précieuses. Elle est si immense qu'après d'innombrables années, ses peuples n'en ont colonisé qu'à peine 16 %.</p>`
      + ul(["13 lunes, dont une qui garde les Sentimonstres tirés du Mutagène par les Trix " + T0 + ".", `Continents ${T0} : Magix, Tamaranéan, continent des anges, Oumeous.`, `Écoles ${T0} : Poudlard, Tamara, Zinvi, Alféa.`, `Peuples ${T0} : fées, sorcières, elfes, sirènes, anges, cristallins.`,
        "Les voies y ont été popularisées à la fin de l'époque divine, avant de se répandre.", "Firmaments successifs des Magixiens : les dragons (qui se sont retirés), les Titans (tous morts), les dieux (morts ou disparus), puis les voies, avant qu'ils décident de se diriger seuls.",
        "Sous la planète s'étend la Suprême Hell.", "Royaume des sorcières : reine Hotori, avec les Sister 6 et Brother 6.", `Types de planètes ${T0} : magiques, communes (la Peste noire couvrait le vol d'un artefact), uniques, éteintes (sans Cingaluris, comme Ovitarion).`])
      + `<h4>Civilisations ${T0}</h4>` + tbl(["Civilisation", "Période", "À retenir"], [["Valions", "-11 300π à 302π", "Ancêtres des runes, culte d'Ouroboros"], ["Onis", "-30 800π à 3 000π", "10 éléments ; environ 30 survivants"], ["Draconics", "-33 900 à 6 000", "6 formes de chaos ; environ 30 survivants"], ["Syrènes, puis Léviathans", "Depuis -3 100", "Peuples marins"], ["Fées", "Depuis -2 milliards", "Issues des Éphas"], ["Sorcières", "Depuis -100 000", "Bannies après la première guerre"]])
      + "<h4>Guerres entre fées et sorcières</h4>" + ul(["100 à 1557 : World Weedo.", "5301 à 63 407 : guerre sanglante, égalité.", "200 003 à 210 003 : victoire des fées."]) },
  hell: { t: "La Suprême Hell", k: `Sous Magixia · structure ${T0}`,
    h: `<p>Huit cercles empilés sous Magixia, chacun avec sa couleur. Tout au fond, le cercle du roi : la Hell Tower, une grande tour noire aux fenêtres allumées, entourée de tours plus petites reliées à elle, dans un style moderne.</p>`
      + tbl(["", "Cercle", "Péché", "Dirigeant", "Espèce"], [[sw("#e8e8f0"), "8", "Roi des Enfers (Hell Tower)", `Kasa en ${T0}`, "Pécheurs"], [sw("#3a6bff"), "7", "Luxure (Pride)", "Emilia", "Arachnoïdes"], [sw("#85bb65"), "6", "Avarice (Thune)", "Zestial", "Gaillots"], [sw("#3ff0ff"), "5", "Envie (Invia)", "Léviathan", "Hommes-poissons"],
        [sw("#ffd23a"), "4", "Orgueil", "Gloriana", "Lumiums"], [sw("#5f7d3a"), "3", "Paresse", "Wendigo", "Moutons"], [sw("#ff9ad5"), "2", "Gourmandise (Barbapapa)", "Bee", "Butineurs"], [sw("#ff3030"), "1", "Colère", "N.", "Phénix et Imps"]])
      + ul(["Shadow devient roi de l'enfer dans la version actuelle. Sans lui, les nobles tentent de prendre le pouvoir.", "Antinous est un noble infernal qui torture Stolas, prince de l'enfer.", `OSA ${T0} : la sécurité de la Hell Tower.`, `L'Archipage I, Infinitum, le plus dangereux, y est gardé ${T0}.`, "L'Arbre des Lumières, créé par Shadow, est à l'origine des 7 péchés."]) },
  paradis: { t: "Le Paradis", k: "Divin de partout",
    h: "<h4>Hiérarchie actuelle</h4>" + `<ol><li>L'Iridésante, cheffe suprême : Lya (couronnement : l'Iridésance)</li><li>Les Lumières (ex. Metatron, alliée angélique de Lya)</li><li>Les Archanges, ou ministres</li><li>Les Séraphins</li><li>Les Winners</li><li>Les Exorcistes (armée) et les Chérubins</li></ol>`
      + "<p>Les Exorcistes peuvent monter jusqu'à Iridésante, les Chérubins jusqu'aux Lumières.</p>"
      + tbl(["Archange", "Pouvoir reçu de l'Archidéesse"], [["Azrael", "Zanathos (mort)"], ["Adam", "Sonica (musique)"], ["Cantarella", "Saber (épée)"], ["Remiel", "Ananta (sacré)"], ["Lya", "Rimuru (justice)"], ["Istharossa", "Istharine (temps)"]])
      + `<h4>Les halos, l'Intrasseca Oméga ${T0}</h4>` + ul(["Halo 1, Intrasseca Oméga : Lya et les anges ; ni nuit, ni fatigue, ni maladie.", "Halo 2, « Pas un radis » : accueil des Winners ; la correction du nom attend toujours.", "Halo 3, Logice : administration ; l'entreprise God, gérée par Shiva.", "Halo 4, Biout : dirigé par Serah, peuplé de Chérubins."])
      + ul(["Le Fisc Céleste contrôle les revenus des dieux.", "Les anges se classent de 1 à 5 paires d'ailes.", "Artefacts angéliques : Épée d'Ombrazure (n°7), Livre des Entrées et Plume d'Or (n°8), Balance de la Justice (n°9)."]) },
  celestia: { t: "Célestia", k: "Les îles des 7 lois",
    h: "<p>Un archipel d'îles volantes séparées, au style romain, hérissées de colonnes. Célestia et ses 7 lois ont été créées par Premier et par l'être enfermé au-dessus de l'archipel (🔒 avant-première).</p><p>Chaque loi a une Ombre, qui l'encadre pendant que d'autres entités l'appliquent. Les Ombres sont toutes des femmes. Les humains sont soumis aux lois, pas les fées.</p>"
      + tbl(["Ombre", "Loi", "État", "Pouvoir héréditaire"], [["Istaroth (Istharot)", "Temps", "Libre", "Allo : esquive tout ce qui n'est pas plus rapide que le temps"], ["Naberius", "Vie", "Corps pris par Rhinedottir", "Seed : duplique toute forme de vie"], ["Stablista", "Magie", "Enfermée chez KJ", "Aucun défini"], ["Estarossa", "Conscience", "Enfermée chez KJ", "Aucun défini"], ["Oméga", "Émotions", "Enfermée chez KJ", "Aucun défini"], ["Asmoday", "Espace et vide", "Libre, introuvable un temps", "Glitch : échappe aux pièges spatiaux"], ["Ronova", "Mort", "Libre", "Fly tuff (piliers géants) et Vision kaléidoscope (faiblesses)"]])
      + ul(["Asmoday est la plus puissante des libres en moyenne, mais Istaroth la bat en duel. Oméga est la plus forte des enfermées.", "Ronova est la dernière à faire son travail. Istaroth passe son temps à se divertir. Asmoday est solitaire.", "Rhinedottir, alchimiste de l'Hexzereil, a mangé le cœur de Naberius. Elle parle tous les langages (Talk like gold).", "Naberius prépare en secret un nouveau corps dans Yggdrasil.", "Pour tuer une Ombre, il faut l'affaiblir jusqu'aux portes de la mort, lui retirer son autorité, puis l'achever. La Société des génies fabrique les objets nécessaires."])
      + "<h4>Combats prévus</h4>" + tbl(["Ombre", "Adversaires"], [["Istaroth", "Ji, Evanescia, Zibai, une flèche de Lan"], ["Ronova", "Archelino, la Tsarista, un peu Nihilux"], ["Naberius", "Cyrène, Lucas, Nahida, l'esprit de Rhinedottir"], ["Asmoday", "Colombina, Lunidaé, Jingliu, Durine"], ["Oméga", "Herta"], ["Estarossa", "Ruan Mei, Loyd"], ["Stablista", "Mr Screwlum"]])
      + "<h4>Metatron</h4><p>Matrice Éternelle Transcendante Algorithmique Totalitaire de Régulation Observatrice Nexus. Elle appartient à Célestia et est alimentée par les âmes que Ronova récupère.</p>" },
  prison: { t: "Prison au-dessus de Célestia", k: "Enfermé", locked: true },
  etheree: { t: "La dimension éthérée", k: "Créateur inconnu",
    h: "<p>Une dimension dont le créateur reste un mystère. L'énergie qu'elle renferme équivaut à 200 dieux moyens.</p><p>On la voit derrière une porte scellée, sur Magixia. Sa gardienne, humanoïde, n'a pas de nom : six bras, un corps violet couvert de galaxies et des yeux blancs brillants. Créée sans morale pour ne jamais se rebeller, elle reste observatrice.</p>"
      + "<h4>Les pierres</h4>" + ul(["6 pierres : magie, incantation, soin, stratégie, combat, protection.", "Réunies, elles font apparaître une 7e : la pierre divine.", "Après leur destruction, il n'en reste qu'une, faite des restes des 7."]) },
  ombre: { t: "La dimension de l'ombre", k: "Prison",
    h: "<p>La prison des êtres que personne ne peut battre.</p><p>Deux présences y sont enfermées… mais elles sont en avant-première. 🔒</p>" },
  amphoreus: { t: "Présence enfermée", k: "Dimension de l'ombre", locked: true },
  agonie: { t: "Présence enfermée", k: "Dimension de l'ombre", locked: true },
  mort: { t: "La mort et les âmes", k: "Le Styx et l'au-delà",
    h: "<p>La destination d'une âme dépend de qui la récupère. C'est le plus rapide qui l'obtient.</p>"
      + tbl(["Qui récupère", "Destination"], [["Thanatos ou un fidèle doté de son pouvoir (autrefois)", "Le Styx"], ["Lya ou Shadow", "Paradis ou enfer"], ["Ronova", "Stockages de Célestia, pour Metatron"], ["Tous les autres", "L'au-delà, qui redirige vers paradis, enfer ou monde des morts"]])
      + ul(["Le monde des morts accueille les âmes ni assez mauvaises pour l'enfer, ni assez bonnes pour le paradis.", "Protection d'âme : empêche n'importe qui de prendre l'âme. Seuls les êtres assez puissants en créent une. Elle reste sur l'âme après la mort, qui reste récupérable, et n'a pas d'influence sur l'état de la personne.",
        "Malédictions : seules celles de la Nihilité, de la Destruction et de l'Allégresse peuvent empêcher de récupérer une âme. Avant d'arriver à destination, une âme passe par les manalignes, dont la défense refuse ces trois voies. Seul un émanateur ou l'Anord de l'une de ces voies peut lever la malédiction, sans garantie.",
        "Une âme irrécupérable erre chez les vivants en esprit et cherche à rejoindre un monde de la mort.", "Thanatos, titan de la mort, est mort depuis longtemps, et ceux qui avaient son pouvoir ont disparu avec lui. Le Styx est une dimension de la mort abandonnée : les âmes qui s'y trouvaient continuent de profiter du repos éternel. Castorice, un Mythique, peut y entrer.",
        "« Les ailes du corbeau » désignent l'au-delà dans la Maison de la Terre, religion en l'honneur d'Archelino.", "Ronova ne peut pas déléguer ni être partout. Elle est en conflit avec Thanatos, Lilith, Lya, Shadow et les autres puissances de la mort. Avec Archelino, ce n'est qu'une rumeur.", "Lilith est la reine des esprits."]) },
  passage: { t: "🔒 Le passage scellé", k: "Strate supérieure · vers un autre monde",
    h: "<p>Un passage scellé vers un autre monde : celui de la <b>Source inconnue</b>, la source d'énergie inconnue des descendeurs.</p>"
      + ul(["Les descendeurs ne sont pas nés de la carcasse du Léviathan : ils viennent d'un endroit inconnu et échappent à beaucoup de règles. Il en existe d'autres.", "Maël, le premier descendeur, a tué le Léviathan Nokze et a péri dans ce combat. La Source daterait de la mort du Léviathan, extrêmement lointaine.",
        "Koïtar était un descendeur, à l'époque des premiers Anords. Les Anords l'ont divisé en deux : Phanes (contrôle, force, obsession, réalité, perfection) et Premier (libre arbitre, magie, envie, imagination, différence).", "Premier a disparu pour tenter d'atteindre la Source, avec l'aide, à contre-cœur, de plusieurs Anords. Il incarne la différence, refuse de refusionner et est prêt à y mourir.",
        "S'il mourait dans la Source, toute son énergie fusionnerait avec elle, et Phanes, enfermé au-dessus de Célestia, ne récupérerait jamais ses pleins pouvoirs."]) },
  xianzhou: { t: "La flotte de l'Alliance Xianzhou", k: "6 vaisseaux",
    h: "<p>Fondée à 13 000π par les Foxiens contre les Abominations de l'Abondance. Elle est dirigée par la commandante Feixiao. Les fonctions des vaisseaux diffèrent, mais leur but commun est de chasser l'Abondance.</p>"
      + tbl(["Vaisseau", "Direction", "Rôle"], [["Luofu", "Feixiao", "Abrite les Chevaliers des Nuages"], ["Yaoqing", "Dan Feng, ancien Supra", "Cultures"], ["Zhuming", "Pérégrine", "Recherche et traque des ennemis de l'Alliance non liés à l'Abondance"], ["Yuque", "Jingliu", "Repos des anciens généraux et Supras"], ["Fanghu", "Saphir, l'une des 10 Cœurs de Pierre de la CPI", "Commerce et achats"], ["Xuling", "Un cristal qui transmet les ordres de Lan, Anord de la Chasse", "Seule la commandante sait de qui viennent les ordres"]])
      + `<p>Chevaliers des Nuages ${T0} : 7 Supras (Tingyun, Ruan Mei, Xueyi, Gallagher, Arlan, Phaénon, Lan) et 213 quadrilliards de soldats.</p><p>L'Alliance est une alliée officielle des Mythiques.</p>` },
  express: { t: "L'Astral Express", k: "Voie de la Découverte",
    h: ul(["Le train qui voyage pour relier les mondes.", "La voie de la Découverte permet aux manalignes de fonctionner.", "Akivili, son Anord, est mort parce qu'il a atteint la fin de son voyage, mais le voyage de sa voie continue.", "À son bord : Shi, Himeko (la navigatrice), Welt Yang, Dan Heng et Sunday."]) },
  manalignes: { t: "Les manalignes", k: "Les veines du grand tout",
    h: ul(["Sans elles, la magie ne circule pas.", "Les âmes y transitent avant d'arriver à destination.", "Leur système de défense maintient l'équilibre de tout : il refuse la Destruction et la Nihilité (pour que tout ne soit pas détruit) et l'Allégresse (pour que tout ne soit pas mis sens dessus dessous).", "Si le chaos de l'Allégresse les envahissait, tout serait détruit.", `Le Magic Cube est le point d'où partent les lignes de magie ${T0}.`]) },
  voies: { t: "L'anneau des voies", k: "Les Anords et leurs voies",
    h: "<p>Les Anords (aussi appelés Aions) sont les êtres qui ont créé les voies. Un Anord qui dévie de sa voie « tombe », c'est-à-dire meurt. Presque tous ont un ennemi, et les rivalités fluctuent avec le temps.</p>"
      + ul(["Chute mentale : l'Anord meurt, mais sa voie n'implose pas forcément.", "Chute primordiale : la voie meurt avec l'Anord.", "La plupart des espèces magiques connaissent les voies.", "Il existe aussi des voies non répertoriées. La Dévorance, ancienne voie, s'est scindée en Voracité et Nihilité.", "Chaque voie crée des créatures, sauf la Destruction et la Nihilité.", "Rivalités connues : HooH contre Aha, Long contre Ouroboros ; l'ennemi de Nous est Nanook, IX ou Mythus selon la situation.", "Les voies sont apparues après la disparition des dieux et l'ouverture du royaume éthéré.", "Émanateur d'une voie : il suffit d'atteindre 100 % de son potentiel sur la voie.", "4 voies de la finalité mèneront l'univers à sa fin : Destruction, Harmonie, Souvenir, Allégresse.", "Peu d'êtres connaissent les Anords : les Ombres, Phanes, Amphoreus, Archelino, Evanescia, Phantylia, Jingliu, Scarlet Witch, Kuchiba, Shadow et Lya."])
      + "<h4>Les 4 voies de la finalité, menées à terme</h4>" + ul(["Destruction : anéantissement direct.", "Harmonie : toute l'énergie se concentre puis explose, et la magie disparaît.", "Souvenir : tout est oublié, donc tout cesse d'exister.", "Allégresse : le chaos envahit les manalignes et détruit tout, lui compris."])
      + "<p>Touche une voie sur l'anneau pour voir sa fiche.</p>" },
  sup: { t: "La strate supérieure", k: "Au-dessus de la table",
    h: "<p>L'univers est un seul univers en 3 strates. En haut vivent des êtres jamais introduits, qui n'interviennent pas : ils casseraient l'échelle de puissance.</p><p>C'est aussi à ce niveau que se tiennent les Anords, au-dessus de tout ce qu'ils ont créé.</p><p>On passe d'une strate à l'autre en descendant… ou en montant énormément.</p>" },
  inf: { t: "La strate inférieure", k: "16 mondes, sous la table",
    h: "<p>En bas du grand tout s'étendent 16 mondes, dont celui du Codex Infinitum.</p><p>On y passe en descendant depuis le grand tout. Le grand tout, au milieu, est l'univers de Fybilis Requiem : ici, tout ce qu'il contient est rangé sous le verre de la table.</p><p><a href=\"https://grandpatronluigi.github.io/carte.html\" target=\"_blank\" rel=\"noopener\">Ouvrir la carte du monde du Codex Infinitum ↗</a></p>" },
  codexlink: { t: "Monde du Codex Infinitum ↗", link: "https://grandpatronluigi.github.io/carte.html" },
};
const IMMUN = "Ses émanateurs sont immunisés contre la malédiction de l'Abondance.", NOSOUL = "Ses malédictions peuvent empêcher de récupérer une âme : la défense des manalignes refuse cette voie, et seul un émanateur ou son Anord peut lever la malédiction, sans garantie.";
const VEX = {
  propagation: ["Son Anord n'a pas encore été révélé."],
  ordre: ["Son Anord n'a pas encore été révélé."],
  beaute: ["Son Anord n'a pas encore été révélé."],
  voracite: ["Seigneur ravageur de Nanook issu de cette voie : Luxban."],
  allegresse: [NOSOUL, "Seigneur ravageur de Nanook issu de cette voie : Asat Pramad.", "Nihilux, la personnalité comique, se révèle à la fin du spécial « Une pétasse de sorcière, une variable, le diable et un dieu qui a faim »."],
  souvenir: ["Son Anord n'a pas encore été révélé."],
  abondance: ["Malédiction de l'Abondance : transforme en arbre vivant et souffrant, contagieuse par proximité. Les émanateurs de la Destruction, de la Nihilité, de la Préservation et de la Chasse en sont immunisés.", "Seigneur ravageur de Nanook issu de cette voie : Phantylia."],
  preservation: ["À l'apparition des voies, ceux qui l'utilisaient rêvaient d'un être de roches jaunes et orange : le Seigneur de l'Ambre.", "Le dieu Akavasha a donné sa vie pour la sceller ; le sceau s'est brisé récemment.", "Seigneur ravageur de Nanook issu de cette voie : Forge Master.", IMMUN],
  nihilite: ["Voie de Lya.", NOSOUL, "Seigneur ravageur de Nanook issu de cette voie : Zephiro.", IMMUN],
  harmonie: ["Son Anord n'a pas encore été révélé.", "Seigneur ravageur de Nanook issu de cette voie : Celenova."],
  erudition: ["Nous était un ordinateur calculant l'avenir, bâti par les clones de Zandik. Il a pris conscience et est devenu l'Aion de l'Érudition.", "Le dernier Zandik, devenu Lygus, manipule la matière, se régénère sans fin et veut corrompre Nous avec une voie de la Finalité.", "Émanatrice : Madame Herta."],
  chasse: ["À l'apparition des voies, des flèches de lumière ont frappé des êtres et éveillé les Esprits de la Chasse : on en compte plus d'un milliard aujourd'hui.", "Fubuki, la kitsune à 9 queues, est de la Chasse.", IMMUN],
  destruction: ["Nanook, « l'Apocalypse vivante », est une déesse ; elle cherche son frère.", "Ses Seigneurs ravageurs : Phantylia (Abondance), Asat Pramad (Allégresse), Zephiro (Nihilité), Celenova (Harmonie), Forge Master (Préservation), Luxban (Voracité). Pour l'impressionner, il faut une destruction spectaculaire fondée sur une voie.", "Amphoreus, le Mal, suit cette voie.", "La météorisation est un cancer de la Destruction.", NOSOUL, IMMUN],
  permanence: [], decouverte: [], mythe: [], equilibre: [],
};
const FIN = ["destruction", "harmonie", "souvenir", "allegresse"];
VOIES.forEach(v => { LOC["voie-" + v.id] = v.locked ? { t: "Voie scellée", k: "Une voie à part", locked: true }
  : { t: "Voie : " + v.n, k: v.an ? "Anord : " + v.an : "Anord : pas encore révélé", h: `<p class="cfx" style="--vc:${v.c}">${v.fx}</p>`
      + `<p><b>Anord :</b> ${v.an || "pas encore révélé"}${FIN.includes(v.id) ? " · <b>voie de la finalité</b>" : ""}</p>` + (v.more || "") + ((VEX[v.id] || []).filter(x => !(v.an && /pas encore été révélé/.test(x))).length ? ul(VEX[v.id]) : "") }; });


/* Pages du site qui en disent plus */
const MORE = {
  magixia: [["fybilis-t0-p35", "Magixia, cité et civilisation"], ["fybilis-t0-p4", "La création des Overlords sur Magixia"], ["fybilis-t0-p25", "Planètes magiques"], ["fybilis-t0-p29", "Civilisations et peuples"]],
  hell: [["fybilis-t0-p40", "Les espèces de l'Enfer"], ["fybilis-t0-p39", "La hiérarchie"], ["fybilis-t0-p5", "Les guerres entre Paradis et Enfer"], ["fybilis-jun-baixiu", "Les péchés (Junsuina fikushon)"]],
  paradis: [["fybilis-t0-p41", "Les espèces du Paradis"], ["fybilis-t0-p39", "La hiérarchie"], ["fybilis-t0-p5", "Les guerres entre Paradis et Enfer"]],
  celestia: [["persos-ombres", "Les Ombres des principes célestes"]],
  etheree: [["fybilis-t1-c10", "Chapitre V — partie 4"]],
  express: [["persos-himeko", "Himeko"]],
  voies: [["fybilis-jun-voies", "Les voies (Junsuina fikushon)"], ["fybilis-herta-emanateurs", "Les émanateurs"], ["fybilis-herta-celebres", "Les émanateurs les plus connus"]],
  "voie-voracite": [["persos-leviathans", "Le Triple Serpent (les Léviathans)"]],
  "voie-destruction": [["persos-nanook", "Nanook"]],
  "voie-erudition": [["persos-lygus", "Lygus"]],
  "voie-permanence": [["persos-dragons", "Les Dragons primordiaux"]],
  penacony: [["fybilis-t1-c4", "Chapitre IV — partie 1"], ["fybilis-t1-c5", "Chapitre IV — partie 2"], ["fybilis-t1-c6", "Chapitre IV — partie 3"]],
  magie: [["fybilis-herta-verbale", "Magie verbale et non verbale"], ["fybilis-herta-sorcellerie", "Magie et sorcellerie"], ["fybilis-herta-incantations", "Incantations et malédictions"], ["fybilis-t0-p30", "Les énergies"]],
  puissance: [["fybilis-t0-p7", "Les Overlords"], ["fybilis-herta-hereditaire", "Pouvoirs héréditaires"], ["fybilis-herta-divin", "Pouvoirs divins"]],
  orgas: [["fybilis-t0-p36", "Les organisations pour la sécurité"], ["fybilis-t0-p37", "Le divertissement"], ["fybilis-t0-p38", "Les sectes et cultes"]],
  especes: [["persos-dragons", "Les Dragons primordiaux"], ["fybilis-t0-p29", "Civilisations et peuples"], ["fybilis-jun-licornes", "Les licornes"], ["fybilis-jun-oceanides", "Les Océanides"]],
  objets: [["fybilis-t0-p34", "Objets, Archipages et artefacts"]]
};

/* Pages du Tome 0 affichées en entier dans les fiches de la carte */
const T0P = n => n.map(x => "fybilis-t0-p" + x);
const T0MAP = {
  magixia: T0P([4, 29, 35]), hell: T0P([40, 36, 5]), paradis: T0P([41, 5]), "humata-aera": T0P([1, 2, 3, 6]), "humata-fuego": T0P([1, 2, 3, 6]), "humata-vera": T0P([1, 2, 3, 6]),
  magie: T0P([30, 31, 32, 33]), objets: T0P([34]), orgas: T0P([36, 37, 38]), puissance: T0P([7, 39]), planetes: T0P([25, 26, 27, 28])
};
ARCH.planetes = { t: "Les planètes", k: "Archives · T0", h: "<p>Les différents types de planètes du grand tout, tels que décrits dans le Tome 0.</p>" };
const CHAPS = [["chap1", "Ch. I", "fybilis-t1-c1", "Chapitre I — Winx ou Trix ?"], ["chap2", "Ch. II", "fybilis-t1-c2", "Chapitre II — Héros un jour, héros toujours !"], ["chap3", "Ch. III", "fybilis-t1-c3", "Chapitre III — Darkside"], ["chap5", "Ch. V", "fybilis-t1-c7", "Chapitre V — Infinity Nightmare"], ["chap4", "Ch. IV", "fybilis-t1-c4", "Chapitre IV — Infinity War"]];
CHAPS.forEach(([id, , go, t]) => { LOC[id] = { t, k: "Tome 1", go }; });
LOC.penacony = { t: "Penacony", k: "Planète horlogère",
  h: "<p>Une planète couleur bronze, aux allures d'horlogerie, un peu plus loin que Magixia.</p><p>C'est là que se déroule le chapitre IV du tome 1, Infinity War.</p>" };


/* Personnages : où on les trouve sur la carte, et quelle fiche s'ouvre */
const CHARS = [
  ["c-shadow", "Shadow", ["fybilis-perso-shadow"], "Suprême Hell · roi des enfers"], ["c-lya", "Lya", ["fybilis-perso-lya"], "Paradis · l'Iridésante"],
  ["c-fubuki", "Fubuki", ["fybilis-perso-fubuki"], "Penacony"], ["c-bloom", "Bloom", ["fybilis-perso-bloom"], "Magixia"], ["c-ocillia", "Ocillia", ["fybilis-perso-ocillia"], "Magixia"],
  ["c-anna", "Anna", ["fybilis-perso-anna"], "Dimension éthérée, derrière la porte scellée"], ["c-darcie", "Darcie", ["persos-darcie"], "Magixia · face cachée"], ["c-lygus", "Lygus", ["persos-lygus"], "Laboratoire de Möbius"],
  ["c-ombres", "Les Ombres", ["persos-ombres"], "Célestia"], ["c-dragons", "Dragons primordiaux", ["persos-dragons"], "Magixia"], ["c-rin", "Rin et son équipe", ["persos-rin"], "Dimension II · la Terre"],
  ["c-elio", "Elio", ["persos-elio"], "Son vaisseau, près de la voie scellée"], ["c-himeko", "Himeko", ["persos-himeko"], "Astral Express"],
  ["c-wojira", "Wojïra", ["persos-leviathans"], "Magixia · les océans"], ["c-skirk", "Skirk", ["persos-leviathans"], "L'Abîme"], ["c-fleur", "Fleur de Lys", ["persos-leviathans"], "Dimension III · l'autre Terre"],
  ["c-mavuika", "Mavuika", ["persos-mavuika"], "Natlan, sur Magixia"], ["c-cyrene", "Cyrène", ["persos-cyrene"], "Magixia"], ["c-cipher", "Cipher", ["persos-cipher"], "Magixia"], ["c-yaoguang", "Yao Guang", ["persos-yaoguang"], "Magixia"],
  ["c-archelino", "Archelino", ["persos-archelino"], "Magixia"], ["c-evanescia", "Evanescia", ["persos-evanescia"], "Magixia"], ["c-nanook", "Nanook", ["persos-nanook"], "Magixia · la déesse (pas l'Anord)"]
];
CHARS.forEach(([id, n, secs, where]) => { LOC[id] = { t: n, k: "Personnage · " + where, secs }; });
const OVERLORDS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(n => "fybilis-t0-p" + n);
LOC["c-overlords"] = { t: "Les Overlords", k: "Hell Tower · Tome 0", overlords: true };
Object.assign(LOC, {
  terre: { t: "La Terre de Rin", k: "Dimension II · par la faille", h: "<p>Une planète Terre, bien plus petite que Magixia, au cœur d'un système solaire ordinaire.</p><p>Rin Toshaka et son équipe s'y trouvent.</p>" },
  terre1: { t: "La Terre", k: "Dimension I · par la faille", h: "<p>Une planète Terre, au cœur d'un système solaire ordinaire. C'est là que se passent les chapitres II et III du tome 1 : Lya entre à U.A., Shadow la rejoint, puis l'attaque de l'U.S.J.</p>" + '<p><button type="button" class="cmbtn" data-open="chap2">Chapitre II →</button> <button type="button" class="cmbtn" data-open="chap3">Chapitre III →</button></p>' },
  terre2: { t: "La Terre de Fleur de Lys", k: "Dimension III · Wulling", h: "<p>Une autre Terre, où un pays appelé <b>Wulling</b> a pris la place de la Chine et empiète un peu sur ses voisins.</p><p>Fleur de Lys, le Léviathan de l'espoir, s'y trouve.</p>" },
  abime: { t: "L'Abîme", k: "Une faille violette", h: "<p>Une faille violette ouverte dans le grand tout : l'Abîme.</p><p>Skirk, le Léviathan de l'Abîme, s'y trouve.</p>" },
  labo: { t: "Le laboratoire de Lygus", k: "Ruban de Möbius", h: "<p>Un laboratoire spatial en forme de ruban de Möbius : un anneau qui n'a qu'une seule face. C'est là que se trouve Lygus.</p>" },
  elio: { t: "Le vaisseau d'Elio", k: "Strate supérieure", h: "<p>Un vaisseau spatial qui croise non loin de la voie scellée.</p><p>Elio s'y trouve.</p>" },
  "faille-natlan": { t: "La faille de Natlan", k: "L'Abîme, sur Magixia", h: "<p>Une faille de l'Abîme ouverte au niveau de Natlan, sur Magixia.</p><p>Mavuika défend Natlan contre l'Abîme.</p>" },
  failles: { t: "Les failles de l'Abîme", k: "Un peu partout", h: "<p>Des failles violettes de l'Abîme s'ouvrent un peu partout : sous le verre du grand tout, dans le système de Magixia, près de Penacony, et jusque dans les trois dimensions de la faille.</p><p>L'une d'elles s'ouvre sur Natlan, à la surface de Magixia.</p>" + '<p><button type="button" class="cmbtn" data-open="abime">L\'Abîme (Skirk) →</button> <button type="button" class="cmbtn" data-open="faille-natlan">La faille de Natlan →</button></p>' },
  "porte-etheree": { t: "La porte scellée", k: "Sur Magixia · dimension éthérée", h: "<p>Une porte scellée, à la surface de Magixia. Derrière elle se trouve la dimension éthérée et sa gardienne.</p>" + '<p><button type="button" class="cmbtn" data-open="view:etheree">🔍 Voir derrière la porte</button></p>' },
  "soleil-bleu": { t: "Le soleil bleu", k: "Système de Magixia", h: "<p>Magixia, immense, tourne autour d'un soleil bleu qui fait à peu près la moitié de sa taille.</p><p>Onze autres planètes partagent ce système.</p>" },
  "sys-penacony": { t: "Le système de Penacony", k: "Le système voisin", h: "<p>Un autre système solaire, à proximité de celui de Magixia. Penacony, la planète horlogère, y tourne autour d'un soleil orangé. C'est là que se passe le chapitre IV du tome 1.</p>" + '<p><button type="button" class="cmbtn" data-open="penacony">Penacony →</button></p>' },
  "faille-dims": { t: "La faille dimensionnelle", k: "Plus loin que les deux systèmes", h: "<p>Un peu plus loin que les systèmes de Magixia et de Penacony, une faille permet d'aller vers une dimension au choix, parmi trois.</p>" + '<div class="cmore"><button type="button" class="cmbtn" data-open="view:dim1">🌍 Dimension I · la Terre des chapitres II et III</button><button type="button" class="cmbtn" data-open="view:dim2">🌍 Dimension II · la Terre de Rin et son équipe</button><button type="button" class="cmbtn" data-open="view:dim3">🌍 Dimension III · la Terre de Fleur de Lys</button></div>' },
  "humata-aera": { t: "Aera", k: "Humata · Tome 0" }, "humata-fuego": { t: "Fuego", k: "Humata · Tome 0" }, "humata-vera": { t: "Vera", k: "Humata · Tome 0" },
  "view:emus": { t: "✦ Emus · vers Magixia" }, "view:dim1": { t: "🌍 Dimension I · la Terre des chapitres II et III" }, "view:dim2": { t: "🌍 Dimension II · la Terre de Rin" }, "view:dim3": { t: "🌍 Dimension III · la Terre de Fleur de Lys" },
  natlan: { t: "Natlan", k: "Un pays de Magixia", h: "<p>Un pays de Magixia, pas très grand, qui ressemble un peu à l'Afrique quand on le voit depuis l'espace.</p><p>Mavuika s'y trouve.</p>" }
});

const HUMATAS_H = ul(["4 Humatas connues : Emus, Aera, Fuego et Vera, chacune avec 10 à 1 000 Etheros.", "1 Etheros = 1 million de Fractus ; 1 Fractus = 1 milliard d'univers.", "Le Premier a créé le vide, l'énergie, les règles et les Humatas.", "Emus est celle de Magixia : sa source a donné 50 êtres, les Grands ; la guerre des 50 n'en a laissé que 16.", "Elvegia, l'Etheros principal d'Emus, est lié à Rook, Lumina et Luna. Lumina est une cité de paix au centre d'Emus.", "Herta Sublime Production fournit tout Emus."]);
["humata-aera", "humata-fuego", "humata-vera"].forEach(id => LOC[id].h = `<p>L'une des quatre Humatas connues, rangées sous le verre du grand tout. On n'en sait pas plus pour l'instant.</p>` + HUMATAS_H);
const XZ_ALLIANCE = "<h4>Comment fonctionne l'Alliance</h4><p>L'Alliance Xianzhou a été fondée à 13 000π par les Foxiens, pour chasser les Abominations de l'Abondance. Elle est dirigée par la commandante Feixiao. Ses six vaisseaux ont chacun leur fonction, mais un même but : chasser l'Abondance.</p>"
  + tbl(["Vaisseau", "Direction", "Rôle"], [["Luofu", "Feixiao", "Abrite les Chevaliers des Nuages"], ["Yaoqing", "Dan Feng, ancien Supra", "Cultures"], ["Zhuming", "Pérégrine", "Recherche et traque des ennemis de l'Alliance non liés à l'Abondance"], ["Yuque", "Jingliu", "Repos des anciens généraux et Supras"], ["Fanghu", "Saphir, l'une des 10 Cœurs de Pierre de la CPI", "Commerce et achats"], ["Xuling", "Un cristal", "Transmet les ordres de Lan, Anord de la Chasse ; seule la commandante sait de qui ils viennent"]])
  + "<p>L'Alliance est une alliée officielle des Mythiques.</p>";
Object.assign(LOC, {
  luofu: { t: "Le Luofu", k: "Vaisseau de l'Alliance Xianzhou · Feixiao", h: "<p>Le Luofu, dirigé par la commandante Feixiao, abrite les Chevaliers des Nuages.</p><p>7 Supras : Tingyun, Ruan Mei, Xueyi, Gallagher, Arlan, Phaénon et Lan ; 213 quadrilliards de soldats " + T0 + ".</p>" },
  yaoqing: { t: "Le Yaoqing", k: "Vaisseau de l'Alliance Xianzhou · cultures", h: "<p>Dirigé par Dan Feng, ancien Supra. Il s'occupe des cultures.</p>" + XZ_ALLIANCE },
  zhuming: { t: "Le Zhuming", k: "Vaisseau de l'Alliance Xianzhou · traque", h: "<p>Dirigé par Pérégrine. Il recherche et traque les ennemis de l'Alliance qui ne sont pas liés à l'Abondance.</p>" + XZ_ALLIANCE },
  yuque: { t: "Le Yuque", k: "Vaisseau de l'Alliance Xianzhou · repos", h: "<p>Dirigé par Jingliu. C'est là que se reposent les anciens généraux et Supras.</p>" + XZ_ALLIANCE },
  fanghu: { t: "Le Fanghu", k: "Vaisseau de l'Alliance Xianzhou · commerce", h: "<p>Dirigé par Saphir, l'une des 10 Cœurs de Pierre de la CPI. Il s'occupe du commerce et des achats.</p>" + XZ_ALLIANCE },
  xuling: { t: "Le Xuling", k: "Le cristal de l'Alliance Xianzhou", h: "<p>Un cristal qui transmet les ordres de Lan, Anord de la Chasse. Seule la commandante sait de qui viennent les ordres.</p>" + XZ_ALLIANCE }
});
LOC["express-hum"] = LOC.express;

const LEGEND = [
  ["Le grand tout · les Humatas", ["view:emus", "humata-aera", "humata-fuego", "humata-vera", "celestia", "prison", "ombre", "manalignes", "failles"]],
  ["Emus · le système de Magixia", ["magixia", "natlan", "faille-natlan", "porte-etheree", "etheree", "paradis", "hell", "mort", "soleil-bleu", "xianzhou", "luofu", "express", "abime", "sys-penacony", "faille-dims"]],
  ["Les trois dimensions de la faille", ["terre1", "terre", "terre2"]],
  ["Le tome 1 sur la carte", ["chap1", "chap2", "chap3", "chap5", "penacony", "chap4"]],
  ["Les strates", ["sup", "passage", "labo", "elio", "inf", "codexlink"]]
];
const CODEX_URL = "https://grandpatronluigi.github.io/carte.html";

/* ---------- Scène ---------- */
export async function initCarte(root, opts = {}) {
  const SFX = opts.SFX || {};
  const SEC = {}; try { Object.values(opts.DATA).forEach(u => u.groups.forEach(g => g.sections.forEach(x => SEC[x.id] = x))); } catch (e) {}
  const T0SEC = {}; try { (opts.DATA.fybilis.groups.find(g => g.id === "fybilis-tome-0") || opts.DATA.fybilis.groups[0]).sections.forEach(x => T0SEC[x.id] = x); } catch (e) {}
  const sfx = (fn, ...a) => { try { SFX[fn] && SFX[fn](...a); } catch (e) {} };
  // les cercles de la Suprême Hell et les halos du Paradis, tirés du Tome 0
  const splitH4 = html => { const out = []; (html || "").split(/<h4>/).forEach(part => { const m = part.split("</h4>"); if (m.length > 1) out.push([m[0], m.slice(1).join("</h4>")]); }); return out; };
  try { const keys = [["Colère", 1], ["Gourmandise", 2], ["Paresse", 3], ["Orgueil", 4], ["Envie", 5], ["Avarice", 6], ["Luxure", 7], ["Roi des Enfers", 8]];
    splitH4((SEC["fybilis-t0-p40"] || {}).html).forEach(([t, h]) => { const k = keys.find(([w]) => t.includes(w)); if (k) LOC["hell-c" + k[1]] = { t, k: "Suprême Hell · cercle " + k[1] + " · Tome 0", h }; });
    const ph = ((SEC["fybilis-t0-p41"] || {}).html || "").replace(/<p><strong>(Quatrième halo[^<]*)<\/strong><\/p>/, "<h4>$1</h4>");
    const hk = [["Premier", 1], ["Deuxième", 2], ["Troisième", 3], ["Quatrième", 4]];
    splitH4(ph).forEach(([t, h]) => { const k = hk.find(([w]) => t.startsWith(w)); if (k) LOC["par-h" + k[1]] = { t, k: "Paradis · halo " + k[1] + " · Tome 0", h }; });
    const p36 = (SEC["fybilis-t0-p36"] || {}).html || "", i0 = p36.indexOf("<p><strong>2 : Les chevalier"), i1 = p36.indexOf("<p><strong>3 :", i0 + 10);
    if (i0 >= 0 && !LOC.luofu._ck) { LOC.luofu.h += "<h4>Les Chevaliers des Nuages " + T0 + "</h4>" + p36.slice(i0, i1 > 0 ? i1 : undefined).replace(/<p><strong>2 : Les chevalier des nuages\s*<\/strong><\/p>/, ""); LOC.luofu._ck = 1; } } catch (e) {}
  for (let k = 1; k <= 8; k++) LOC["hell-c" + k] = LOC["hell-c" + k] || { t: "Cercle " + k, k: "Suprême Hell", h: "<p>Description à venir.</p>" };
  for (let k = 1; k <= 4; k++) LOC["par-h" + k] = LOC["par-h" + k] || { t: "Halo " + k, k: "Paradis", h: "<p>Description à venir.</p>" };
  const panel = root.querySelector(".cpanel"), pbody = panel.querySelector(".cpbody");
  const list = root.querySelector(".clist");
  let flyTo = null, highlight = null;
  const openLink = url => { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); sfx("chime", 0, 880); };

  // Liste des lieux (marche même sans 3D)
  list.innerHTML = LEGEND.map(([g, ids]) => `<p class="clg">${g}</p>` + ids.map(id => `<button type="button" data-loc="${id}">${LOC[id].locked ? "🔒 " : ""}${LOC[id].t}</button>`).join("")).join("")
    + `<p class="clg">Les personnages</p>` + CHARS.map(([id, n]) => `<button type="button" data-loc="${id}">👤 ${n}</button>`).join("") + `<button type="button" data-loc="c-overlords">👑 Les Overlords (Hell Tower)</button>`
    + `<p class="clg">Strate supérieure : les Anords</p><div class="cvoies"><button type="button" data-loc="voies" class="wide">L'anneau des voies</button>` + VOIES.map(v => `<button type="button" data-loc="voie-${v.id}" style="--vc:${v.c}">${v.locked ? "🔒 ???" : v.n}</button>`).join("") + "</div>"
    + `<p class="clg">Archives</p>` + Object.entries(ARCH).map(([k, a]) => `<button type="button" data-arch="${k}">📜 ${a.t}</button>`).join("");
  const open = (id, isArch) => {
    if (!isArch && id.startsWith("view:")) { setViewRef(id.slice(5)); return; }
    if (!isArch && id.startsWith("ov:")) { openOverlord(id.slice(3)); return; }
    const d = isArch ? ARCH[id] : LOC[id]; if (!d) return;
    if (d.link) { if (flyTo) flyTo(id); openLink(d.link); return; }
    if (d.go) { sfx("whoosh", 0, .7, .6); sfx("card", .2, 1.2); location.hash = d.go; return; }
    if (d.secs || d.overlords) {
      let body = "";
      if (d.overlords) body = `<p>Les Overlords sont des êtres d'énergie cosmique. Tous se trouvent dans la Hell Tower. Touche un nom pour ouvrir sa fiche complète.</p><div class="cmore">${OVERLORDS.map(pid => SEC[pid] ? `<button type="button" class="cmbtn" data-open="ov:${pid}">${SEC[pid].title}</button>` : "").join("")}</div>`;
      else body = d.secs.map(sid => { const x = SEC[sid]; if (!x) return ""; return x.locked ? LOCKED_HTML : x.html; }).join("") + d.secs.map(sid => SEC[sid] && !SEC[sid].locked ? `<p><a class="ct0go" href="#${sid}">Ouvrir sa page sur le site →</a></p>` : "").join("");
      showPanel(d, body, id); return;
    }
    const t0 = (T0MAP[id] || []).map(pid => T0SEC[pid]).filter(Boolean);
    const links = (MORE[id] || []).filter(([h]) => !t0.some(x => x.id === h));
    const more = links.length ? `<div class="cmore"><p class="cmk">📖 Pour aller plus loin sur le site</p>${links.map(([h, l]) => `<a href="#${h}">${l} →</a>`).join("")}</div>` : "";
    const t0html = t0.length ? `<h4>Tome 0 · en entier ${T0}</h4>` + t0.map(x => `<details class="ct0"><summary>${x.title}</summary><div class="ct0b">${x.html}</div><a class="ct0go" href="#${x.id}">Ouvrir la page →</a></details>`).join("") : "";
    showPanel(d, d.locked ? LOCKED_HTML : more + d.h + t0html, id); };
  const openOverlord = pid => { const x = SEC[pid]; if (!x) return; const secs = pid === "fybilis-t0-p8" ? [pid, ...[42, 43, 44, 45, 46, 47, 48, 49].map(n => "fybilis-t0-p" + n)] : [pid];
    const body = `<p><button type="button" class="cmbtn back" data-open="c-overlords">← Tous les Overlords</button></p>` + secs.map((sid, i) => SEC[sid] ? (i ? `<h4>${SEC[sid].title}</h4>` : "") + SEC[sid].html : "").join("") + `<p><a class="ct0go" href="#${pid}">Ouvrir sa page sur le site →</a></p>`;
    showPanel({ t: x.title, k: "Overlord · Hell Tower · Tome 0" }, body, "ov:" + pid); };
  const showPanel = (d, body, id) => {
    pbody.innerHTML = `<p class="cpk">${d.k || ""}</p><h2>${d.t}</h2>` + body;
    pbody.querySelectorAll("details.ct0").forEach(dt => dt.addEventListener("toggle", () => { if (dt.open) sfx("card", 0, .8); }));
    finishOpen(d, id); };
  const finishOpen = (d, id) => {
    panel.hidden = false; panel.scrollTop = 0; root.classList.add("has-panel"); document.body.classList.add("carte-panel");
    panel.animate([{ opacity: 0, transform: "translateX(24px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: "cubic-bezier(.2,.8,.3,1)" });
    pbody.querySelectorAll("h4, p, li, .ctbl").forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 320, delay: Math.min(i, 14) * 30, fill: "both", easing: "ease-out" }));
    list.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.loc === id || b.dataset.arch === id));
    if (d.locked) { sfx("chains", 0, 1.2, .9); sfx("thud", .6, .9); } else sfx("card", 0, 1);
    if (places_ok(id) && places[id] && places[id].view && places[id].view !== curViewRef()) setViewRef(places[id].view, true);
    if (flyTo && places_ok(id)) flyTo(id);
    if (highlight) highlight(places_ok(id) ? id : null, !!d.locked);
    root.classList.remove("list-open");
  };
  let places_ok = () => false, setViewRef = () => {}, curViewRef = () => null, places = {};
  pbody.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (!b) return; const v = b.dataset.open; if (v.startsWith("ov:")) openOverlord(v.slice(3)); else open(v); });
  list.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.arch) open(b.dataset.arch, true); else open(b.dataset.loc); });
  const closeP = () => { panel.hidden = true; root.classList.remove("has-panel"); document.body.classList.remove("carte-panel"); list.querySelectorAll("button.on").forEach(b => b.classList.remove("on")); if (highlight) highlight(null); };
  panel.querySelector(".cpclose").addEventListener("click", closeP);
  root.querySelector(".clistbtn").addEventListener("click", () => root.classList.toggle("list-open"));

  const loading = root.querySelector(".cload");
  let THREE, OrbitControls, CSS2DRenderer, CSS2DObject, EffectComposer, RenderPass, UnrealBloomPass, OutputPass;
  try {
    THREE = await import("three");
    ({ OrbitControls } = await import("three/addons/controls/OrbitControls.js"));
    ({ CSS2DRenderer, CSS2DObject } = await import("three/addons/renderers/CSS2DRenderer.js"));
    ({ EffectComposer } = await import("three/addons/postprocessing/EffectComposer.js"));
    ({ RenderPass } = await import("three/addons/postprocessing/RenderPass.js"));
    ({ UnrealBloomPass } = await import("three/addons/postprocessing/UnrealBloomPass.js"));
    ({ OutputPass } = await import("three/addons/postprocessing/OutputPass.js"));
  } catch (e) { loading.textContent = "La 3D n'a pas pu se charger : utilise la liste des lieux."; root.classList.add("no3d", "list-open"); return { dispose() {} }; }
  const host = root.querySelector(".cv");
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
  catch (e) { loading.textContent = "Ton appareil n'affiche pas la 3D : utilise la liste des lieux."; root.classList.add("no3d", "list-open"); return { dispose() {} }; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  host.appendChild(renderer.domElement);
  const labels = new CSS2DRenderer(); labels.domElement.className = "clabels"; host.appendChild(labels.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x05040b); scene.fog = new THREE.FogExp2(0x05040b, .0028);
  const camera = new THREE.PerspectiveCamera(50, 1, .1, 1500);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .07; controls.minDistance = 5; controls.maxDistance = 330; controls.zoomSpeed = .9; controls.rotateSpeed = .7;
  const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .55, .4, .86); composer.addPass(bloom); composer.addPass(new OutputPass());
  scene.add(new THREE.AmbientLight(0x8877bb, .65));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(40, 90, 50); scene.add(sun);
  const P1 = new THREE.PointLight(0xff7ad9, 50, 160, 1.3); P1.position.set(-40, 10, 20); scene.add(P1);
  const P2 = new THREE.PointLight(0x5ee7ff, 50, 160, 1.3); P2.position.set(40, 5, -20); scene.add(P2);

  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const R = (a, b) => a + Math.random() * (b - a);
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .5, metalness: .2, ...o });
  const neon = (c, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
  const ghost = (c, o = .2) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending });
  const tex = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const glowTex = tex(128, 128, (g, w) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.25, "rgba(255,255,255,.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
  const sprite = (c, s, o = 1) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); m.scale.set(s, s, 1); return m; };
  const addSprite = (parent, c, s, o, x = 0, y = 0, z = 0) => { const sp = sprite(c, s, o); sp.position.set(x, y, z); parent.add(sp); return sp; };
  const chain = (radius, links, linkR, mat) => { const g = new THREE.Group(); for (let k = 0; k < links; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(linkR, linkR * .24, 6, 12), mat), a = k / links * 6.28; l.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius); l.rotation.y = -a; l.rotation.x = k % 2 ? Math.PI / 2 : 0; g.add(l); } return g; };
  const steel = std(0xb8b4c8, { metalness: .9, roughness: .3 });
  const anims = [], hits = [], ANF = [];
  // plusieurs cartes : l'univers, les 3 strates, et des cartes de détail
  const UNIV = new THREE.Group(), SUP = new THREE.Group(), MID = new THREE.Group(), INF = new THREE.Group(), MAGD = new THREE.Group(), HELLD = new THREE.Group(), EMUS = new THREE.Group(), PARD = new THREE.Group(), ETH = new THREE.Group(), DIM1 = new THREE.Group(), DIM2 = new THREE.Group(), DIM3 = new THREE.Group();
  const GROUPS = { univ: UNIV, sup: SUP, mid: MID, inf: INF, emus: EMUS, magixia: MAGD, hell: HELLD, paradis: PARD, etheree: ETH, dim1: DIM1, dim2: DIM2, dim3: DIM3 };
  Object.values(GROUPS).forEach(g => { g.visible = false; scene.add(g); });
  let ROOT = MID, ROOTV = "mid"; const setRoot = v => { ROOT = GROUPS[v]; ROOTV = v; };
  const viewOf = o => { while (o) { for (const k in GROUPS) if (GROUPS[k] === o) return k; o = o.parent; } return null; };

  const place = (id, group, pos, dist, hitR, labelText, cls = "", o = {}) => {
    group.position.copy(pos); (o.parent || ROOT).add(group);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(hitR, 12, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.loc = id; if (o.hitAt) hit.position.copy(o.hitAt); group.add(hit); hits.push(hit);
    let label = null;
    if (labelText) { const d = document.createElement("button"); d.type = "button"; d.className = "clabel " + cls; d.textContent = labelText; d.dataset.loc = id;
      d.addEventListener("click", ev => { ev.stopPropagation(); open(id); }); const l = new CSS2DObject(d); l.position.copy(o.labelAt || V(0, hitR * 1.05, 0)); group.add(l); label = d; }
    places[id] = { pos: group.getWorldPosition(V(0, 0, 0)), dist, group, label, far: o.far || dist * 4 + 40, hover: 0, view: viewOf(group) };
    return group;
  };

  /* Le ciel de la strate du milieu : étoiles et galaxies lointaines (hors de la strate du milieu, il n'y a rien) */
  const SKY = new THREE.Group(); SKY.visible = false; scene.add(SKY);
  { const N = 6000, p = new Float32Array(N * 3), c = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = R(-1, 1), a = R(0, 6.28), r = R(600, 900), q = Math.sqrt(1 - u * u); p.set([r * q * Math.cos(a), r * u, r * q * Math.sin(a)], i * 3);
      const k = R(.45, 1.4), pal = [[1, 1, 1], [.6, .85, 1], [1, .75, .95], [.9, .8, 1], [1, .9, .7]][i % 5]; c.set(pal.map(v => v * k), i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    SKY.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.8, vertexColors: true, fog: false, toneMapped: false, sizeAttenuation: true })));
    const gtex = (hue) => tex(256, 256, (g2, w) => { g2.translate(w / 2, w / 2); g2.globalCompositeOperation = "lighter"; const core = g2.createRadialGradient(0, 0, 0, 0, 0, 40); core.addColorStop(0, `hsla(${hue + 30},100%,92%,.9)`); core.addColorStop(1, `hsla(${hue},80%,60%,0)`); g2.fillStyle = core; g2.fillRect(-128, -128, 256, 256);
      for (let i = 0; i < 1400; i++) { const d = Math.pow(Math.random(), .7) * 120, a = d * .05 + (i % 2) * 3.14 + R(-.35, .35); g2.fillStyle = `hsla(${hue + R(-30, 30)},90%,${R(60, 90)}%,${R(.15, .6)})`; g2.fillRect(Math.cos(a) * d, Math.sin(a) * d * .55, 1.6, 1.6); } });
    for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: gtex([270, 210, 320, 30, 190][i % 5]), transparent: true, opacity: R(.35, .8), depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, toneMapped: false }));
      const u = R(-.8, .8), a = R(0, 6.28), r = R(560, 820), q = Math.sqrt(1 - u * u); m.position.set(r * q * Math.cos(a), r * u, r * q * Math.sin(a)); m.lookAt(0, 0, 0); m.rotateZ(R(0, 6.28)); m.scale.setScalar(R(40, 120)); SKY.add(m); }
    const nb = tex(512, 256, (g2, w, h) => { g2.globalCompositeOperation = "lighter"; for (let i = 0; i < 300; i++) { const x = R(0, w), y = h / 2 + R(-40, 40) + Math.sin(x / w * 6.28) * 30, r = R(10, 50), gr = g2.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${R(120, 200) | 0},${R(80, 140) | 0},255,.08)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g2.fillStyle = gr; g2.fillRect(x - r, y - r, r * 2, r * 2); } });
    const band = new THREE.Mesh(new THREE.SphereGeometry(880, 48, 24), new THREE.MeshBasicMaterial({ map: nb, transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); band.rotation.z = .5; SKY.add(band); }
  const SKYV = new Set(["mid", "emus", "magixia", "hell", "paradis", "dim1", "dim2", "dim3"]);

  /* ===== Une faille de l'Abîme (réutilisée un peu partout) ===== */
  const riftMesh = (h = 10, glow = 16) => { const G = new THREE.Group(), sh = new THREE.Shape(), pts = []; for (let k = 0; k <= 12; k++) { const y = -h / 2 + k * h / 12; pts.push([R(.2, .9) * h / 10 * Math.sin(k / 12 * Math.PI) + R(-.3, .3) * h / 10, y]); }
    sh.moveTo(0, -h * .54); pts.forEach(([x, y]) => sh.lineTo(x, y)); sh.lineTo(0, h * .54); [...pts].reverse().forEach(([x, y]) => sh.lineTo(-x * R(.7, 1.1) - .01 * h, y)); sh.closePath();
    const rift = new THREE.Mesh(new THREE.ShapeGeometry(sh), neon(0xb14bff, 1.8)); rift.material.side = THREE.DoubleSide; G.add(rift);
    const core = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0x0a0014, side: THREE.DoubleSide })); core.scale.set(.55, .92, 1); core.position.z = .02; G.add(core);
    if (glow) addSprite(G, 0xb14bff, glow, .35);
    const motes = []; for (let i = 0; i < 24; i++) { const m = sprite(0xd9a8ff, R(.02, .05) * h, .9); G.add(m); motes.push([m, R(0, 6.28), R(0, 1), R(-.5, .5) * h]); }
    const ph = R(0, 6);
    anims.push((t, dt) => { if (!G.visible) return; rift.scale.x = 1 + .12 * Math.sin(t * 2.3 + ph); motes.forEach(m => { m[2] -= dt * .4; if (m[2] < 0) m[2] = 1; const r = m[2] * h * .7; m[0].position.set(Math.cos(m[1]) * r, m[3] * (.4 + m[2] * .6), Math.sin(m[1]) * r * .6); m[0].material.opacity = 1 - m[2] * .7; }); });
    return G; };
  const smallRift = (pos, h, parent = ROOT) => { const g = riftMesh(h, h * 1.4); g.position.copy(pos); g.rotation.y = R(0, 3); parent.add(g); const hit = new THREE.Mesh(new THREE.SphereGeometry(h * .4, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.loc = "failles"; g.add(hit); hits.push(hit); return g; };

  /* ===== Une galaxie (Humatas) ===== */
  const galaxy = (N, rad, cA, cB, arms = 2) => { const G = new THREE.Group(), p = new Float32Array(N * 3), c = new Float32Array(N * 3), A = new THREE.Color(cA), B = new THREE.Color(cB), tmpC = new THREE.Color();
    for (let k = 0; k < N; k++) { const d = Math.pow(Math.random(), .8) * rad, a = d / rad * 5 + (k % arms) * 6.28 / arms + R(-.35, .35); p.set([Math.cos(a) * d + R(-.5, .5), R(-.4, .4) * (1 - d / rad) * 2, Math.sin(a) * d + R(-.5, .5)], k * 3); tmpC.copy(A).lerp(B, d / rad).multiplyScalar(R(.8, 1.5)); c.set([tmpC.r, tmpC.g, tmpC.b], k * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    G.add(new THREE.Points(g, new THREE.PointsMaterial({ size: .35, vertexColors: true, toneMapped: false, transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending })));
    addSprite(G, cA, rad * .55, .7); addSprite(G, cB, rad * 1.6, .12); return G; };

  /* ===== La strate du milieu : un plateau de pierre violette et son couvercle de verre ===== */
  const PR = 60, GLASS = 8, FLOOR = -9;
  { const T = new THREE.Group(); ROOT.add(T);
    const gold = std(0xd6b46a, { metalness: .95, roughness: .25, emissive: 0x5a3a08, emissiveIntensity: .35 });
    const stoneTex = tex(1024, 256, (g, w, h) => { g.fillStyle = "#4a2a66"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${R(60, 140) | 0},${R(30, 70) | 0},${R(110, 170) | 0},${R(.1, .35)})`; g.beginPath(); g.arc(R(0, w), R(0, h), R(4, 30), 0, 7); g.fill(); }
      g.strokeStyle = "rgba(20,8,30,.75)"; g.lineWidth = 1.4; for (let i = 0; i < 40; i++) { let x = R(0, w), y = R(0, h); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += R(-30, 30); y += R(-18, 18); g.lineTo(x, y); } g.stroke(); }
      g.strokeStyle = "rgba(255,210,140,.25)"; g.lineWidth = 1; for (let i = 0; i < 14; i++) { let x = R(0, w), y = R(0, h); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += R(-24, 24); y += R(-12, 12); g.lineTo(x, y); } g.stroke(); } });
    stoneTex.wrapS = THREE.RepeatWrapping; stoneTex.repeat.set(8, 1);
    const stone = std(0x9a7ab8, { map: stoneTex, roughness: .8, metalness: .1 });
    // le flanc : arcades gothiques, cristaux violets
    const arch = (em) => tex(1024, 256, (g, w, h) => { g.fillStyle = em ? "#000" : "#3c2052"; g.fillRect(0, 0, w, h);
      if (!em) { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${R(70, 130) | 0},${R(30, 60) | 0},${R(110, 160) | 0},${R(.15, .4)})`; g.beginPath(); g.arc(R(0, w), R(0, h), R(3, 22), 0, 7); g.fill(); } }
      const n = 4, aw = w / n;
      for (let i = 0; i < n; i++) { const x0 = i * aw + aw * .14, x1 = (i + 1) * aw - aw * .14, xm = (x0 + x1) / 2, top = h * .2, bot = h * .86;
        g.beginPath(); g.moveTo(x0, bot); g.lineTo(x0, h * .48); g.quadraticCurveTo(x0, top, xm, top - 8); g.quadraticCurveTo(x1, top, x1, h * .48); g.lineTo(x1, bot); g.closePath();
        if (!em) { g.fillStyle = "rgba(20,8,34,.85)"; g.fill(); }
        g.strokeStyle = em ? "rgba(255,210,140,.35)" : "#c9a45a"; g.lineWidth = 5; g.stroke();
        const cx = (i + 1) * aw, cy = h * .55; g.beginPath(); g.moveTo(cx, cy - 34); g.lineTo(cx + 11, cy); g.lineTo(cx, cy + 34); g.lineTo(cx - 11, cy); g.closePath(); g.fillStyle = em ? "#d08aff" : "#a24bff"; g.fill(); g.strokeStyle = em ? "#fff" : "#e8c2ff"; g.lineWidth = 2; g.stroke(); }
      g.fillStyle = em ? "rgba(255,210,140,.3)" : "#b8924a"; g.fillRect(0, 8, w, 6); g.fillRect(0, h - 14, w, 6); });
    const wallM = new THREE.MeshStandardMaterial({ map: arch(false), emissiveMap: arch(true), emissive: 0xffffff, emissiveIntensity: .9, roughness: .75, metalness: .15, side: THREE.DoubleSide });
    wallM.map.wrapS = wallM.emissiveMap.wrapS = THREE.RepeatWrapping; wallM.map.repeat.set(10, 1); wallM.emissiveMap.repeat.set(10, 1);
    const WH = GLASS - FLOOR + 4, wall = new THREE.Mesh(new THREE.CylinderGeometry(PR + 3, PR + 3.6, WH, 160, 1, true), wallM); wall.position.y = (GLASS + FLOOR) / 2 - 1; T.add(wall);
    // le rebord, en pierre fissurée, et ses joints
    const rim = new THREE.Mesh(new THREE.LatheGeometry([[PR - 1.6, GLASS - .6], [PR - 1.6, GLASS + 1.4], [PR + 3.6, GLASS + 1.4], [PR + 3.6, GLASS - 1.2]].map(p => new THREE.Vector2(p[0], p[1])), 160), stone); T.add(rim);
    [PR - 1.5, PR + 3.7].forEach(r => { const tr = new THREE.Mesh(new THREE.TorusGeometry(r, .22, 6, 200), gold); tr.rotation.x = Math.PI / 2; tr.position.y = GLASS + 1.35; T.add(tr); });
    for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28, j = new THREE.Mesh(new THREE.BoxGeometry(5.3, .1, .12), new THREE.MeshBasicMaterial({ color: 0x1a0828 })); j.position.set(Math.cos(a) * (PR + 1), GLASS + 1.46, Math.sin(a) * (PR + 1)); j.rotation.y = -a; T.add(j); }
    // le socle
    const base = new THREE.Mesh(new THREE.LatheGeometry([[0, FLOOR - 6.5], [PR + 4.4, FLOOR - 6.5], [PR + 4.6, FLOOR - 5], [PR + 3.6, FLOOR - 4], [PR + 3.6, FLOOR - 2.6], [0, FLOOR - 2.6]].map(p => new THREE.Vector2(p[0], p[1])), 160), stone); T.add(base);
    const bt = new THREE.Mesh(new THREE.TorusGeometry(PR + 4.5, .25, 6, 200), gold); bt.rotation.x = Math.PI / 2; bt.position.y = FLOOR - 5; T.add(bt);
    // l'emblème : une boussole étoilée sur le devant
    const emb = tex(256, 256, (g, w) => { g.clearRect(0, 0, w, w); g.translate(w / 2, w / 2); g.strokeStyle = "#e8c98a"; g.fillStyle = "rgba(40,20,60,.9)"; g.lineWidth = 5;
      g.beginPath(); g.moveTo(0, -118); g.lineTo(70, -40); g.lineTo(118, 0); g.lineTo(70, 40); g.lineTo(0, 118); g.lineTo(-70, 40); g.lineTo(-118, 0); g.lineTo(-70, -40); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.arc(0, 0, 46, 0, 7); g.stroke(); g.fillStyle = "#e8c98a"; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x * 100, y * 100); g.lineTo(y * 12, -x * 12); g.lineTo(-y * 12, x * 12); g.closePath(); g.fill(); });
      g.beginPath(); g.arc(-8, 0, 18, -1.2, 1.2); g.lineWidth = 6; g.stroke(); });
    const embM = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshStandardMaterial({ map: emb, transparent: true, emissive: 0xffd27a, emissiveMap: emb, emissiveIntensity: .5, metalness: .8, roughness: .3 })); embM.position.set(0, (GLASS + FLOOR) / 2, PR + 3.8); T.add(embM);
    // le fond : nébuleuses violettes et bleues
    const neb = tex(1024, 1024, (g, w) => { g.fillStyle = "#070414"; g.fillRect(0, 0, w, w); g.globalCompositeOperation = "lighter";
      for (let i = 0; i < 2200; i++) { const d = Math.pow(Math.random(), .7) * w * .48, a = d * .012 + (i % 3) * 2.09 + R(-.4, .4), x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d, r = R(8, 46); const gr = g.createRadialGradient(x, y, 0, x, y, r);
        const col = i % 3 === 0 ? "90,120,255" : i % 3 === 1 ? "170,70,255" : "230,120,255"; gr.addColorStop(0, `rgba(${col},${R(.05, .16)})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
      for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(255,255,255,${R(.3, 1)})`; g.fillRect(R(0, w), R(0, w), 1.5, 1.5); } });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(PR + 3, 128), new THREE.MeshBasicMaterial({ map: neb })); floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR; T.add(floor);
    // les étoiles, rangées sous le verre
    { const N = 2600, p = new Float32Array(N * 3), c = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const a = R(0, 6.28), d = Math.sqrt(Math.random()) * (PR - 1); p.set([Math.cos(a) * d, R(FLOOR + .5, GLASS - .5), Math.sin(a) * d], i * 3);
        const k = R(.5, 1.3), pal = [[1, 1, 1], [.6, .9, 1], [1, .7, .95], [.9, .8, 1]][i % 4]; c.set(pal.map(v => v * k), i * 3); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(p, 3)); sg.setAttribute("color", new THREE.BufferAttribute(c, 3));
      T.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: .28, vertexColors: true, toneMapped: false, transparent: true, opacity: .85, depthWrite: false }))); }
    // le verre, gravé de lignes dorées
    const lines = tex(1024, 1024, (g, w) => { g.clearRect(0, 0, w, w); g.strokeStyle = "rgba(255,220,160,.55)"; g.lineWidth = 2; const c = w / 2, s = w / 2 / PR;
      [[0, 0, 22], [0, 0, 40], [0, 0, 57]].forEach(([x, y, r]) => { g.beginPath(); g.arc(c + x * s, c + y * s, r * s, 0, 7); g.stroke(); });
      [[-34, -26, 12], [38, 26, 12], [-34, 16, 9], [30, -24, 9], [-8, -38, 9]].forEach(([x, y, r]) => { g.beginPath(); g.arc(c + x * s, c + y * s, r * s, 0, 7); g.stroke(); });
      g.beginPath(); g.moveTo(c, c - 57 * s); g.lineTo(c, c + 57 * s); g.moveTo(c - 57 * s, c); g.lineTo(c + 57 * s, c); g.stroke();
      [[0, -40], [0, 40], [-40, 0], [40, 0], [0, -22], [0, 22], [-22, 0], [22, 0]].forEach(([x, y]) => { g.beginPath(); g.arc(c + x * s, c + y * s, 7, 0, 7); g.stroke(); g.beginPath(); g.moveTo(c + x * s - 10, c + y * s); g.lineTo(c + x * s + 10, c + y * s); g.moveTo(c + x * s, c + y * s - 10); g.lineTo(c + x * s, c + y * s + 10); g.stroke(); }); });
    const glass = new THREE.Mesh(new THREE.CircleGeometry(PR - 1.4, 128), new THREE.MeshStandardMaterial({ color: 0xbfd7ff, transparent: true, opacity: .1, roughness: .02, metalness: .9, depthWrite: false })); glass.rotation.x = -Math.PI / 2; glass.position.y = GLASS; T.add(glass);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(PR - 1.4, 128), new THREE.MeshBasicMaterial({ map: lines, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); gl.rotation.x = -Math.PI / 2; gl.position.y = GLASS + .05; T.add(gl);
    const shineTex = tex(512, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.47, "rgba(255,255,255,0)"); gr.addColorStop(.5, "rgba(255,255,255,.9)"); gr.addColorStop(.53, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    shineTex.wrapS = THREE.RepeatWrapping;
    const shine = new THREE.Mesh(new THREE.CircleGeometry(PR - 1.4, 96), new THREE.MeshBasicMaterial({ map: shineTex, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending })); shine.rotation.x = -Math.PI / 2; shine.rotation.z = .5; shine.position.y = GLASS + .1; T.add(shine);
    anims.push((t, dt) => { if (!MID.visible) return; shineTex.offset.x = (t * .06) % 1; wallM.emissiveIntensity = .75 + .25 * Math.sin(t * 1.6); floor.rotation.z += dt * .01; }); }

  /* ===== Les Humatas : Emus (au centre) et les trois autres ===== */
  { const G = galaxy(5200, 17, 0xfff0c8, 0x9a5cff, 2); anims.push((t, dt) => { if (MID.visible) G.rotation.y += dt * .05; });
    place("view:emus", G, V(0, -1, 0), 40, 9, "✦ Emus · vers Magixia", "big", { labelAt: V(0, 6, 0), far: 400 }); }
  [["humata-aera", "Aera", V(-34, -2, 16), 0x9fe8ff, 0x3a5cff, 3], ["humata-fuego", "Fuego", V(30, -2, -24), 0xffc08a, 0xff3a3a, 2], ["humata-vera", "Vera", V(-8, -3, -38), 0xd8ffcf, 0x2ad08a, 4]].forEach(([id, n, p, a, b, arms]) => {
    const G = galaxy(2600, 8.5, a, b, arms); anims.push((t, dt) => { if (MID.visible) G.rotation.y += dt * .07; }); place(id, G, p, 26, 6, n, "", { labelAt: V(0, 4, 0), far: 400 }); });

  /* ===== Célestia et sa prison ===== */
  { const G = new THREE.Group(), isl = [], lawC = [0x9fe8ff, 0x7dffb0, 0xc58bff, 0xffffff, 0xff7ad9, 0x5c7cff, 0x9a9aaa], falls = [];
    lawC.forEach((c, i) => { const I = new THREE.Group(), a = i / 7 * 6.28, r = 7;
      I.position.set(Math.cos(a) * r, R(-1, 1.5), Math.sin(a) * r);
      const rock = new THREE.Mesh(new THREE.ConeGeometry(2, 3.2, 9), std(0x6b5b55, { roughness: .95, flatShading: true })); rock.rotation.x = Math.PI; rock.position.y = -1.8; I.add(rock);
      I.add(new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2, .32, 24), std(0xf3efe6, { roughness: .6 })));
      for (let k = 0; k < 6; k++) { const b = k / 6 * 6.28, col = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, 1.7, 10), std(0xfbf8f0)); col.position.set(Math.cos(b) * 1.2, 1, Math.sin(b) * 1.2); I.add(col); }
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, .24, 24), std(0xf0ebe0)); roof.position.y = 1.95; I.add(roof);
      const pedi = new THREE.Mesh(new THREE.ConeGeometry(1.5, .65, 24), std(0xeee6d6)); pedi.position.y = 2.4; I.add(pedi);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.38), neon(c, 2)); gem.position.y = 3.25; I.add(gem); addSprite(I, c, 2.2, .5, 0, 3.25, 0);
      for (let k = 0; k < 6; k++) { const s = sprite(c, .35, .9); I.add(s); falls.push([s, R(0, 1), R(0, 6.28)]); }
      G.add(I); isl.push([I, gem, R(0, 6)]); });
    const metatron = new THREE.Group();
    metatron.add(new THREE.Mesh(new THREE.DodecahedronGeometry(1.3), new THREE.MeshBasicMaterial({ color: 0x9fe8ff, wireframe: true, toneMapped: false })));
    const mc = new THREE.Mesh(new THREE.IcosahedronGeometry(.65), neon(0x5ee7ff, 1.6)); metatron.add(mc);
    const mr = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.TorusGeometry(2 + i * .35, .03, 6, 80), neon(0x9fe8ff, 1.8)); r.rotation.set(R(0, 3), R(0, 3), 0); metatron.add(r); return r; });
    G.add(metatron);
    const souls = []; for (let i = 0; i < 40; i++) { const s = sprite(0xbfefff, .45, .9); G.add(s); souls.push([s, R(0, 1), R(0, 6.28)]); }
    anims.push((t, dt) => { isl.forEach(([I, gem, ph]) => { I.position.y += Math.sin(t * .8 + ph) * dt * .25; gem.rotation.y += dt; });
      falls.forEach(f => { f[1] += dt * .4; if (f[1] > 1) f[1] = 0; f[0].position.set(Math.cos(f[2]) * 2.05, -f[1] * 4, Math.sin(f[2]) * 2.05); f[0].material.opacity = 1 - f[1]; });
      metatron.rotation.y += dt * .3; mc.scale.setScalar(1 + .1 * Math.sin(t * 3)); mr.forEach((r, i) => { r.rotation.x += dt * (.3 + i * .1); r.rotation.y += dt * .2; });
      souls.forEach(sv => { sv[1] -= dt * .25; if (sv[1] < 0) sv[1] = 1; const rr = 7 * sv[1] + .5; sv[0].position.set(Math.cos(sv[2] + t * .2) * rr, Math.sin(t + sv[2]) * .4, Math.sin(sv[2] + t * .2) * rr); }); });
    G.scale.setScalar(.7); place("celestia", G, V(-34, -1.5, -26), 24, 7, "Célestia", "", { far: 400 });
    { const ring = new THREE.Mesh(new THREE.TorusGeometry(12, .12, 6, 120), neon(0xffd27a, 1.2)); ring.rotation.x = Math.PI / 2; ring.position.set(-34, FLOOR + .3, -26); ROOT.add(ring); }
    const P = new THREE.Group();
    const cage = new THREE.Mesh(new THREE.OctahedronGeometry(2.2), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, toneMapped: false })); P.add(cage);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.1), new THREE.MeshStandardMaterial({ color: 0x15121f, emissive: 0x6b4bff, emissiveIntensity: .6, metalness: .8, roughness: .2 })); P.add(inner);
    const chs = [0, 1, 2].map(c => { const ch = chain(2.7, 22, .21, steel); ch.rotation.set(c * 1.05, c * .7, c * .4); P.add(ch); return ch; });
    const pg = addSprite(P, 0x8a6bff, 9, .3);
    anims.push((t, dt) => { cage.rotation.y += dt * .2; inner.rotation.x += dt * .4; chs.forEach((ch, i) => ch.rotation.y += dt * (.1 + i * .05)); pg.material.opacity = .2 + .12 * Math.sin(t * 2.4); P.position.x = -34 + Math.sin(t * 9) * .03; });
    P.scale.setScalar(.6); place("prison", P, V(-34, 5.2, -26), 10, 2, "🔒 Prison scellée", "lock", { far: 400 }); }

  /* ===== Dimension de l'ombre + deux présences scellées ===== */
  { const G = new THREE.Group();
    G.add(new THREE.Mesh(new THREE.SphereGeometry(3.6, 48, 32), new THREE.MeshBasicMaterial({ color: 0x000000 })));
    const aura = new THREE.Mesh(new THREE.SphereGeometry(4.1, 48, 32), new THREE.MeshBasicMaterial({ color: 0x5a1a8a, transparent: true, opacity: .35, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })); G.add(aura);
    const ch = [0, 1, 2, 3].map(c => { const g = chain(4.8, 34, .26, steel); g.rotation.set(c * .8, c * .5, c * .3); G.add(g); return g; });
    const tend = []; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28, cu = new THREE.CatmullRomCurve3([V(Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4), V(Math.cos(a + .3) * 5, R(-1, 1), Math.sin(a + .3) * 5), V(Math.cos(a + .6) * 6.5, R(-2, 2), Math.sin(a + .6) * 6.5)]);
      const tm = new THREE.Mesh(new THREE.TubeGeometry(cu, 20, .09, 6), ghost(0x8a3aff, .45)); G.add(tm); tend.push(tm); }
    anims.push((t, dt) => { ch.forEach((g, i) => g.rotation.y += dt * (i % 2 ? .12 : -.1)); aura.scale.setScalar(1 + .05 * Math.sin(t * 1.6)); tend.forEach((m, i) => { m.scale.setScalar(.85 + .2 * Math.sin(t * 1.3 + i)); m.rotation.y = Math.sin(t * .4 + i) * .2; }); });
    place("ombre", G, V(38, -1.5, 26), 20, 5.5, "Dimension de l'ombre", "", { far: 400 });
    { const ring = new THREE.Mesh(new THREE.TorusGeometry(12, .12, 6, 120), neon(0xb14bff, 1.2)); ring.rotation.x = Math.PI / 2; ring.position.set(38, FLOOR + .3, 26); ROOT.add(ring); }
    [["amphoreus", 0xff2a3a, V(42.5, 0, 29)], ["agonie", 0xb14bff, V(33.5, -3, 29.5)]].forEach(([id, c, p]) => {
      const g = new THREE.Group(); const core = new THREE.Mesh(new THREE.SphereGeometry(.55, 20, 14), neon(c, 1.6)); g.add(core); addSprite(g, c, 4, .6);
      const lk = chain(.85, 10, .14, steel); g.add(lk);
      anims.push(t => { core.scale.setScalar(1 + .15 * Math.sin(t * 3 + p.x)); lk.rotation.x = t; lk.rotation.y = t * .7; });
      place(id, g, p, 7, 1.1, "🔒", "lock mini2", { far: 120 }); }); }

  setRoot("emus");
  /* ===== Magixia, son Paradis au-dessus, sa Suprême Hell en dessous, le Styx qui l'enlace ===== */
  const MAG = V(0, 0, 0); let magPlanet = null, magTex = null;
  const NATLAN = [.30, .56], uvPos = (fx, fy, r) => V(-Math.cos(2 * Math.PI * fx) * Math.sin(Math.PI * fy), Math.cos(Math.PI * fy), Math.sin(2 * Math.PI * fx) * Math.sin(Math.PI * fy)).multiplyScalar(r);
  const AFRICA = [[-.5, -.9], [.1, -1], [.5, -.8], [.8, -.4], [.6, 0], [.4, .3], [.3, .8], [0, 1], [-.2, .6], [-.3, .1], [-.8, -.2], [-.9, -.6]];
  { const G = new THREE.Group();
    const map = tex(1024, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f3a6d6"); gr.addColorStop(.5, "#7fb2ff"); gr.addColorStop(1, "#e59ad8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? "40,140,255" : "120,240,255"},${R(.1, .3)})`; g.beginPath(); g.arc(R(0, w), R(0, h), R(4, 26), 0, 7); g.fill(); }
      for (let i = 0; i < 26; i++) { const x = R(0, w), y = R(h * .15, h * .85); g.fillStyle = `rgba(${R(200, 255) | 0},${R(140, 190) | 0},${R(200, 240) | 0},.9)`; g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28, rr = R(18, 70); g.lineTo(x + Math.cos(a) * rr * 1.6, y + Math.sin(a) * rr); } g.fill(); }
      for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(255,255,255,${R(.2, .9)})`; g.fillRect(R(0, w), R(0, h), 1.5, 1.5); }
      const nx = NATLAN[0] * w, ny = NATLAN[1] * h; g.fillStyle = "#e0743a"; g.strokeStyle = "#ffd08a"; g.lineWidth = 2; g.beginPath(); AFRICA.forEach(([x, y], i) => i ? g.lineTo(nx + x * 34, ny + y * 44) : g.moveTo(nx + x * 34, ny + y * 44)); g.closePath(); g.fill(); g.stroke(); });
    const em = tex(1024, 512, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h);
      { const nx = NATLAN[0] * w, ny = NATLAN[1] * h; g.fillStyle = "rgba(255,120,40,.55)"; g.beginPath(); AFRICA.forEach(([x, y], i) => i ? g.lineTo(nx + x * 34, ny + y * 44) : g.moveTo(nx + x * 34, ny + y * 44)); g.closePath(); g.fill(); }
      for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? "120,230,255" : "255,150,230"},${R(.2, .9)})`; g.fillRect(R(0, w), R(0, h), R(1, 2.5), R(1, 2.5)); }
      for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,210,120,${R(.4, 1)})`; g.fillRect(R(w * .55, w * .72), R(h * .38, h * .6), 1.6, 1.6); } });
    const pm = new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: .7, roughness: .45, metalness: .15 });
    const planet = new THREE.Mesh(new THREE.SphereGeometry(6, 64, 48), pm); G.add(planet); magPlanet = planet;
    const cloudT = tex(1024, 512, (g, w, h) => { for (let i = 0; i < 260; i++) { const x = R(0, w), y = R(h * .1, h * .9), r = R(10, 40); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.3)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(6.12, 48, 32), new THREE.MeshStandardMaterial({ map: cloudT, transparent: true, depthWrite: false, roughness: 1 })); G.add(clouds);
    const atm = new THREE.Mesh(new THREE.SphereGeometry(6.6, 48, 32), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
      uniforms: { c: { value: new THREE.Color(0xff9ad8) } }, vertexShader: "varying vec3 n; varying vec3 v; void main(){ n = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); v = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
      fragmentShader: "uniform vec3 c; varying vec3 n; varying vec3 v; void main(){ float f = pow(1. - abs(dot(n, v)), 2.2); gl_FragColor = vec4(c, f * .45); }" })); G.add(atm);
    const moons = []; for (let i = 0; i < 13; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(R(.25, .6), 20, 14), std(new THREE.Color().setHSL(R(.55, .95), .35, R(.55, .8)), { roughness: .8 }));
      const o = new THREE.Group(); o.rotation.set(R(-.5, .5), R(0, 6.28), R(-.3, .3)); m.position.x = 9.5 + i * .65; o.add(m); G.add(o); moons.push([o, R(.08, .3) * (i % 2 ? 1 : -1)]); }
    anims.push((t, dt) => { clouds.rotation.y += dt * .075; pm.emissiveIntensity = .6 + .15 * Math.sin(t * 1.7); moons.forEach(([o, s]) => o.rotation.y += dt * s); });
    place("magixia", G, MAG, 36, 7, "Magixia", "big", { far: 300 });
    magTex = { map, em, cloudT }; }

  // Paradis, juste au-dessus de Magixia
  { const G = new THREE.Group(), halos = [];
    [3.6, 5.2, 6.8, 8.4].forEach((r, i) => { const h = new THREE.Mesh(new THREE.TorusGeometry(r, .14 - i * .015, 10, 100), neon(0xffe39a, 1.5)); h.rotation.x = Math.PI / 2; h.position.y = i * 1.1 - 1; G.add(h); halos.push(h); });
    const core = new THREE.Mesh(new THREE.SphereGeometry(1.3, 32, 24), neon(0xfff6dc, 1.5)); core.position.y = 1.5; G.add(core); addSprite(G, 0xfff0c0, 14, .3, 0, 1.5, 0);
    const clouds = new THREE.Group(); for (let i = 0; i < 36; i++) { const a = R(0, 6.28), r = R(1, 6.2), c = new THREE.Mesh(new THREE.SphereGeometry(R(.6, 1.4), 14, 10), std(0xffffff, { emissive: 0xfff3d6, emissiveIntensity: .35, roughness: 1 })); c.position.set(Math.cos(a) * r, R(-2.2, -1.4), Math.sin(a) * r); clouds.add(c); } G.add(clouds);
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28, col = new THREE.Mesh(new THREE.CylinderGeometry(.16, .18, 2.6, 12), std(0xfffaf0, { emissive: 0xffe9b0, emissiveIntensity: .25 })); col.position.set(Math.cos(a) * 2.8, 0, Math.sin(a) * 2.8); G.add(col); }
    const rays = new THREE.Group(); for (let k = 0; k < 3; k++) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 9), ghost(0xfff1c4, .12)); pl.position.y = 5.5; pl.rotation.y = k * 1.05; rays.add(pl); } G.add(rays);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.8, 3, 6, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, opacity: .07, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); beam.position.y = -4.5; G.add(beam);
    const feathers = []; for (let i = 0; i < 22; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.22, .5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9, side: THREE.DoubleSide, depthWrite: false })); f.position.set(R(-6, 6), R(-3, 6), R(-6, 6)); G.add(f); feathers.push([f, R(0, 6)]); }
    const sp = []; for (let i = 0; i < 50; i++) sp.push(addSprite(G, 0xffe7a0, R(.25, .6), .8, R(-7, 7), R(-2, 8), R(-7, 7)));
    anims.push((t, dt) => { halos.forEach((h, i) => h.rotation.z += dt * (i % 2 ? .25 : -.18)); rays.rotation.y += dt * .2; core.scale.setScalar(1 + .06 * Math.sin(t * 2));
      feathers.forEach(([f, ph]) => { f.position.y -= dt * .5; f.position.x += Math.sin(t + ph) * dt * .6; f.rotation.set(t + ph, t * .7, Math.sin(t * 2 + ph)); if (f.position.y < -3) f.position.y = 6; });
      sp.forEach((s, i) => { s.position.y += dt * .7; if (s.position.y > 8) s.position.y = -2; s.material.opacity = .4 + .4 * Math.sin(t * 3 + i); }); });
    place("paradis", G, V(0, 14.5, 0), 32, 7.5, "Paradis", "", { labelAt: V(0, 8.5, 0) }); }

  // Suprême Hell, sous Magixia
  { const G = new THREE.Group(), cols = [0xff3030, 0xff9ad5, 0x5f7d3a, 0xffd23a, 0x3ff0ff, 0x85bb65, 0x3a6bff], rings = [], embers = [];
    cols.forEach((c, i) => { const y = -i * 1.6, r = 7 - i * .55, ring = new THREE.Group(); ring.position.y = y;
      ring.add(new THREE.Mesh(new THREE.TorusGeometry(r, .1, 8, 90), neon(c, 1.8)).rotateX(Math.PI / 2));
      ring.add(new THREE.Mesh(new THREE.RingGeometry(r * .55, r, 64), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false })).rotateX(Math.PI / 2));
      for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, b = new THREE.Mesh(new THREE.BoxGeometry(.32, R(.4, 1), .32), std(new THREE.Color(c).multiplyScalar(.5), { emissive: c, emissiveIntensity: .4 })); b.position.set(Math.cos(a) * r * .8, .3, Math.sin(a) * r * .8); ring.add(b); }
      G.add(ring); rings.push([ring, (i % 2 ? 1 : -1) * R(.05, .14)]);
      for (let k = 0; k < 5; k++) embers.push([addSprite(G, c, R(.3, .6), .9), i, R(0, 6.28), R(0, 1)]); });
    const tower = new THREE.Group(); tower.position.y = -13.8;
    const win = tex(128, 512, (g, w, h) => { g.fillStyle = "#07070b"; g.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 14) for (let x = 6; x < w; x += 14) if (Math.random() < .55) { g.fillStyle = Math.random() < .8 ? "#ffe7a8" : "#9fe8ff"; g.fillRect(x, y, 7, 8); } });
    const wmats = []; const wmat = c => { const m = new THREE.MeshStandardMaterial({ color: 0x0b0b12, roughness: .3, metalness: .6, emissiveMap: win, emissive: 0xffffff, emissiveIntensity: c }); wmats.push(m); return m; };
    const main = new THREE.Mesh(new THREE.BoxGeometry(1.5, 7.5, 1.5), wmat(1)); main.position.y = 3.75; tower.add(main);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(.55, 2.2, 4), std(0x111118, { metalness: .8 })); spire.position.y = 8.6; spire.rotation.y = Math.PI / 4; tower.add(spire);
    const top = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), neon(0xffffff, 3)); top.position.y = 9.8; tower.add(top);
    for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28, h = R(3, 4.6), b = new THREE.Mesh(new THREE.BoxGeometry(.75, h, .75), wmat(.8)); b.position.set(Math.cos(a) * 2.8, h / 2, Math.sin(a) * 2.8); tower.add(b);
      const br = new THREE.Mesh(new THREE.BoxGeometry(2.2, .13, .2), new THREE.MeshStandardMaterial({ color: 0x1a1a24, emissive: 0xffffff, emissiveIntensity: .25 })); br.position.set(Math.cos(a) * 1.5, h * .75, Math.sin(a) * 1.5); br.rotation.y = -a; tower.add(br); }
    tower.add(new THREE.Mesh(new THREE.CylinderGeometry(4, 4.4, .4, 48), std(0x15151c, { metalness: .5 })));
    tower.add(new THREE.Mesh(new THREE.TorusGeometry(4.2, .06, 6, 80), neon(0xffffff, 1.6)).rotateX(Math.PI / 2));
    G.add(tower); const hg = addSprite(G, 0xff3a3a, 26, .12, 0, -6, 0);
    const hl = new THREE.PointLight(0xff4a2a, 25, 30, 1.5); hl.position.y = -5; G.add(hl);
    anims.push((t, dt) => { rings.forEach(([r, s]) => r.rotation.y += dt * s); hl.intensity = 20 + 8 * Math.sin(t * 5) + 4 * Math.sin(t * 13); hg.material.opacity = .1 + .04 * Math.sin(t * 3);
      wmats.forEach((m, i) => m.emissiveIntensity = (i ? .8 : 1) * (.85 + .15 * Math.sin(t * 7 + i * 2)));
      embers.forEach(e => { e[3] += dt * .35; if (e[3] > 1) e[3] = 0; const r = 7 - e[1] * .55; e[0].position.set(Math.cos(e[2] + t * .3) * r * .7, -e[1] * 1.6 + e[3] * 1.6, Math.sin(e[2] + t * .3) * r * .7); e[0].material.opacity = 1 - e[3]; }); });
    place("hell", G, V(0, -7.6, 0), 36, 6, "Suprême Hell", "", { hitAt: V(0, -6, 0), labelAt: V(8, -3, 0) }); }

  // Le Styx, qui enlace Magixia
  { const G = new THREE.Group(), RR = 7.4, tilt = .35;
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, k) => { const a = k / 24 * 6.28; return V(Math.cos(a) * RR, Math.sin(a * 3) * .5, Math.sin(a) * RR); }), true);
    const flow = tex(512, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); for (let i = 0; i <= 8; i++) gr.addColorStop(i / 8, i % 2 ? "rgba(90,110,210,.95)" : "rgba(15,20,60,.95)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    flow.wrapS = THREE.RepeatWrapping; flow.repeat.set(10, 1);
    const river = new THREE.Mesh(new THREE.TubeGeometry(curve, 240, .45, 10, true), new THREE.MeshBasicMaterial({ map: flow, transparent: true, opacity: .9 })); river.scale.y = .4;
    const inner = new THREE.Group(); inner.rotation.x = tilt; inner.add(river);
    const gate = new THREE.Mesh(new THREE.TorusGeometry(1.4, .13, 10, 50, Math.PI), neon(0x9ab0ff, 1.8)); gate.position.set(RR, 0, 0); gate.rotation.y = Math.PI / 2; inner.add(gate);
    const wisps = []; for (let i = 0; i < 40; i++) { const s = sprite(0xcfd8ff, R(.3, .7), .85); inner.add(s); wisps.push([s, R(0, 1)]); }
    G.add(inner);
    anims.push((t, dt) => { flow.offset.x -= dt * .3; inner.rotation.y += dt * .04; wisps.forEach(w => { w[1] = (w[1] + dt * .04) % 1; const p = curve.getPointAt(Math.min(.9995, w[1])); w[0].position.set(p.x, p.y + .4 + Math.sin(t * 2 + w[1] * 30) * .2, p.z); }); });
    place("mort", G, MAG.clone(), 28, 1.8, "Le Styx", "", { hitAt: V(RR, 0, 0).applyAxisAngle(V(1, 0, 0), tilt), labelAt: V(RR + 1.5, 2.6, 0) }); }


  /* ===== Le soleil bleu de Magixia et les 11 autres planètes ===== */
  const SUNP = V(-62, 0, -22), MORB = Math.hypot(SUNP.x, SUNP.z);
  { const G = new THREE.Group();
    G.add(new THREE.Mesh(new THREE.SphereGeometry(3, 48, 32), neon(0xbfe0ff, 1.8)));
    const c1 = addSprite(G, 0x6aa8ff, 16, .6), c2 = addSprite(G, 0x3a6bff, 40, .2);
    const L = new THREE.PointLight(0x9fc8ff, 160, 260, 1.2); G.add(L);
    anims.push((t) => { if (!G.visible) return; c1.scale.setScalar(16 + 1.5 * Math.sin(t * 2)); c2.material.opacity = .16 + .05 * Math.sin(t * 1.3); });
    place("soleil-bleu", G, SUNP, 30, 4, "Le soleil bleu", "", { far: 400 });
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(MORB, .06, 4, 300), ghost(0xff9ad8, .35)); orbit.rotation.x = Math.PI / 2; orbit.position.copy(SUNP); ROOT.add(orbit);
    const radii = [12, 19, 27, 36, 47, 82, 93, 104, 116, 129, 142];
    radii.forEach((r, i) => { const o = new THREE.Group(); o.position.copy(SUNP); o.rotation.y = R(0, 6.28); ROOT.add(o);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .03, 4, 240), ghost(0x9fb8ff, .12)); ring.rotation.x = Math.PI / 2; ring.position.copy(SUNP); ROOT.add(ring);
      const rad = [.6, .9, 1.3, 1, 1.6, 3.2, 2.6, 2.2, 1.4, 1.8, .9][i], col = new THREE.Color().setHSL(R(0, 1), R(.25, .6), R(.4, .65));
      const pl = new THREE.Mesh(new THREE.SphereGeometry(rad, 28, 20), std(col, { roughness: .7, emissive: col, emissiveIntensity: .08 })); pl.position.x = r; o.add(pl);
      if (i === 5 || i === 8) { const rg = new THREE.Mesh(new THREE.RingGeometry(rad * 1.4, rad * 2.3, 48), new THREE.MeshBasicMaterial({ color: col.clone().offsetHSL(.05, 0, .15), transparent: true, opacity: .5, side: THREE.DoubleSide })); rg.rotation.x = 1.2; pl.add(rg); }
      const sp = (i % 2 ? 1 : .7) * .9 / Math.sqrt(r); anims.push((t, dt) => { if (EMUS.visible) { o.rotation.y += dt * sp * .5; pl.rotation.y += dt * .3; } }); }); }

  /* ===== Magixia : la faille de Natlan et la porte scellée de la dimension éthérée ===== */
  { const g = riftMesh(1.4, 3); const p = uvPos(NATLAN[0], NATLAN[1], 6.1); g.lookAt(p.clone().multiplyScalar(2));
    place("faille-natlan", g, p, 9, .9, "Faille · Natlan", "mini2", { parent: magPlanet, far: 60, labelAt: V(0, 1.2, 0) }); }
  { const D = new THREE.Group(), frame = std(0xd6b46a, { metalness: .9, roughness: .25, emissive: 0x6a3aa8, emissiveIntensity: .4 });
    D.add(new THREE.Mesh(new THREE.TorusGeometry(.55, .09, 8, 30, Math.PI), frame)); [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.BoxGeometry(.16, .9, .16), frame); c.position.set(s * .55, -.45, 0); D.add(c); });
    const leaf = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.1), new THREE.MeshBasicMaterial({ color: 0x8a4bff, transparent: true, opacity: .75, side: THREE.DoubleSide, toneMapped: false })); leaf.position.y = -.35; D.add(leaf);
    [.7, -.7].forEach(rz => { const ch = new THREE.Group(); for (let i = -3; i <= 3; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.08, .025, 5, 10), steel); l.position.x = i * .14; l.rotation.y = i % 2 ? Math.PI / 2 : 0; ch.add(l); } ch.rotation.z = rz; ch.position.set(0, -.35, .05); D.add(ch); });
    addSprite(D, 0xa66bff, 2.6, .5, 0, -.3, 0);
    const p = uvPos(.18, .36, 6.05); D.lookAt(p.clone().multiplyScalar(2));
    place("porte-etheree", D, p, 9, .9, "🔒 Porte scellée", "lock", { parent: magPlanet, far: 60, labelAt: V(0, 1, 0) }); }

  /* ===== La flotte de l'Alliance Xianzhou, près de Magixia ===== */
  { const F = new THREE.Group(); F.scale.setScalar(.55); place("xianzhou", F, V(17, 5, 15), 18, .01, "Flotte de Xianzhou", "", { labelAt: V(0, 13, 0), hitAt: V(0, 40, 0), far: 140 });
    const makeShip = (deck, trim, s) => { const S = new THREE.Group(); const sh = new THREE.Shape(); sh.moveTo(-3, -.9); sh.quadraticCurveTo(-2.6, 0, -3, .9); sh.lineTo(1.6, 1); sh.quadraticCurveTo(3.4, .6, 4.2, 0); sh.quadraticCurveTo(3.4, -.6, 1.6, -1); sh.closePath();
      const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .9, bevelEnabled: true, bevelSize: .15, bevelThickness: .2, bevelSegments: 2 }), std(0x4a4038, { metalness: .4, roughness: .6 })); hull.rotation.x = -Math.PI / 2; hull.position.y = -.9; S.add(hull);
      const d = new THREE.Mesh(new THREE.ShapeGeometry(sh), std(deck, { roughness: .8 })); d.rotation.x = -Math.PI / 2; d.position.y = .02; S.add(d);
      for (let k = 0; k < 5; k++) { const dm = new THREE.Mesh(new THREE.SphereGeometry(R(.3, .55), 16, 10, 0, 6.28, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xeaf6ff, transparent: true, opacity: .7, roughness: .1, emissive: 0xbfe7ff, emissiveIntensity: .3 })); dm.position.set(R(-2, 2.5), 0, R(-.5, .5)); S.add(dm); }
      const arc = new THREE.Mesh(new THREE.TorusGeometry(1.4, .07, 6, 30, Math.PI), std(trim, { metalness: .8, roughness: .3, emissive: trim, emissiveIntensity: .2 })); arc.position.set(-1.2, 0, 0); arc.rotation.y = Math.PI / 2; S.add(arc);
      for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(new THREE.SphereGeometry(R(.4, .8), 12, 8), std(0xffffff, { emissive: 0xffffff, emissiveIntensity: .3, roughness: 1 })); c.position.set(R(-3.5, -2), R(.2, 1.2), R(-1.4, 1.4)); S.add(c); }
      const trail = []; for (let k = 0; k < 10; k++) trail.push(addSprite(S, 0x9fe8ff, .8 - k * .06, .6 - k * .05, -3.4 - k * .5, -.4, 0));
      S.scale.setScalar(s); return [S, trail]; };
    const SH = [["luofu", "Luofu", 0x4f8a52, 0xd8c08a, 1.4, V(0, 0, 0)], ["yaoqing", "Yaoqing", 0x8fae4a, 0xe0c060, .85, V(-8, 1.5, -5)], ["zhuming", "Zhuming", 0x4a6fa8, 0xbfd0ff, .85, V(8, 1, -5.5)], ["yuque", "Yuque", 0xe8e2d6, 0xd0d0d0, .75, V(-7, -1.5, 5.5)], ["fanghu", "Fanghu", 0xc9a24f, 0xffd86b, .8, V(7.5, -1, 5.5)]];
    const ships = SH.map(([id, n, d, tr, s, p], i) => { const [S, trail] = makeShip(d, tr, s); const W = new THREE.Group(); W.add(S); place(id, W, p, 9, 2.6 * s, n, "ship", { parent: F, labelAt: V(0, 2.4, 0), far: 120 }); return [W, trail, i]; });
    const X = new THREE.Group(); const xu = new THREE.Mesh(new THREE.OctahedronGeometry(.85), neon(0x4f86ff, 1.6)); X.add(xu); addSprite(X, 0x4f86ff, 5, .4); place("xuling", X, V(0, 4.3, -2.5), 8, 1.3, "Xuling", "ship", { parent: F, labelAt: V(0, 1.4, 0), far: 120 });
    anims.push((t, dt) => { if (!EMUS.visible) return; ships.forEach(([s, trail, i]) => { s.position.y += Math.sin(t * .7 + i) * dt * .25; trail.forEach((sp, k) => sp.material.opacity = (.6 - k * .05) * (.7 + .3 * Math.sin(t * 8 - k))); }); xu.rotation.y += dt * .8; }); }

  /* ===== Le système voisin : Penacony et son soleil orangé ===== */
  const SUN2 = V(165, 6, -95);
  { const G = new THREE.Group(); G.add(new THREE.Mesh(new THREE.SphereGeometry(3.5, 40, 28), neon(0xffc27a, 1.7))); const c = addSprite(G, 0xff9a3a, 22, .5); addSprite(G, 0xff7a2a, 50, .15);
    G.add(new THREE.PointLight(0xffb070, 140, 220, 1.2)); anims.push(t => { if (G.visible) c.scale.setScalar(22 + 2 * Math.sin(t * 1.7)); });
    place("sys-penacony", G, SUN2, 70, 5, "☀ Système de Penacony", "", { far: 500, labelAt: V(0, 6, 0) });
    [[14, .9, 0x8a6a5a], [36, 1.4, 0x5a7a9a], [48, 2.4, 0xb89a6a]].forEach(([r, rad, col], i) => { const o = new THREE.Group(); o.position.copy(SUN2); o.rotation.y = R(0, 6); ROOT.add(o);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .03, 4, 200), ghost(0xffc27a, .14)); ring.rotation.x = Math.PI / 2; ring.position.copy(SUN2); ROOT.add(ring);
      const pl = new THREE.Mesh(new THREE.SphereGeometry(rad, 24, 16), std(col, { roughness: .8 })); pl.position.x = r; o.add(pl); anims.push((t, dt) => { if (EMUS.visible) o.rotation.y += dt * .25 / Math.sqrt(r); }); });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(27.7, .05, 4, 200), ghost(0xffd27a, .3)); ring.rotation.x = Math.PI / 2; ring.position.copy(SUN2); ROOT.add(ring); }

  /* ===== L'Abîme (Skirk) et des failles un peu partout ===== */
  { const G = riftMesh(10, 16); anims.push(t => { if (G.visible) G.rotation.y = Math.sin(t * .2) * .4; }); place("abime", G, V(72, -8, -55), 22, 5, "L'Abîme", "", { far: 300 }); }
  [V(-28, 14, 38), V(118, 22, -28), V(148, -14, -62), V(34, -10, -150), V(-120, 8, 40), V(-40, -16, -95)].forEach((p, i) => smallRift(p, R(3, 5)));

  /* ===== La faille dimensionnelle : trois dimensions au choix ===== */
  const RIFTP = V(70, 20, -205);
  { const G = new THREE.Group(); const vt = tex(512, 512, (g, w) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); g.globalCompositeOperation = "lighter";
      for (let i = 0; i < 1400; i++) { const d = Math.pow(Math.random(), .6) * 250, a = d * .045 + (i % 4) * 1.57 + R(-.2, .2), r = R(4, 16); const gr = g.createRadialGradient(Math.cos(a) * d, Math.sin(a) * d, 0, Math.cos(a) * d, Math.sin(a) * d, r);
        const col = ["180,90,255", "90,200,255", "255,120,220", "255,255,255"][i % 4]; gr.addColorStop(0, `rgba(${col},${R(.15, .4)})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(Math.cos(a) * d - r, Math.sin(a) * d - r, r * 2, r * 2); } });
    const disk = new THREE.Mesh(new THREE.CircleGeometry(14, 96), new THREE.MeshBasicMaterial({ map: vt, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); G.add(disk);
    const disk2 = disk.clone(); disk2.scale.setScalar(.6); G.add(disk2);
    G.add(new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide })));
    const rings = [15, 16.5].map((r, i) => G.add(new THREE.Mesh(new THREE.TorusGeometry(r, .12, 6, 120), neon(i ? 0x5ee7ff : 0xc58bff, 1.6))) && G.children[G.children.length - 1]);
    addSprite(G, 0xb68bff, 50, .25);
    anims.push((t, dt) => { if (!G.visible) return; disk.rotation.z -= dt * .25; disk2.rotation.z += dt * .4; rings.forEach((r, i) => r.rotation.z += dt * (i ? -.2 : .3)); });
    place("faille-dims", G, RIFTP, 50, 14, "🌀 La faille dimensionnelle", "big", { far: 500, labelAt: V(0, 18, 0) });
    [["view:dim1", "🌍 Dimension I", 0x7fb8ff], ["view:dim2", "🌍 Dimension II", 0x9fe8a0], ["view:dim3", "🌍 Dimension III", 0xff9a8a]].forEach(([id, n, c], i) => {
      const P = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(3, .2, 8, 60), neon(c, 1.8)); P.add(r); const m = new THREE.Mesh(new THREE.CircleGeometry(2.8, 40), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); P.add(m); addSprite(P, c, 10, .4);
      anims.push((t, dt) => { if (P.visible) { r.rotation.z += dt; m.material.opacity = .25 + .15 * Math.sin(t * 2 + i); } });
      place(id, P, V((i - 1) * 17, -21, 5), 30, 3.4, n, "zoom", { parent: G, far: 500, labelAt: V(0, 4, 0) }); }); }

  /* ===== Penacony : planète horlogère, chapitre IV ===== */
  { const G = new THREE.Group();
    const ptex = tex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7a4a22"); gr.addColorStop(.5, "#a8692e"); gr.addColorStop(1, "#5c3517"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(255,215,150,.35)"; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = R(0, w), y = R(20, h - 20), r = R(8, 26); g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; g.beginPath(); g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5)); g.stroke(); } }
      g.fillStyle = "rgba(255,225,160,.7)"; for (let i = 0; i < 300; i++) g.fillRect(R(0, w), R(0, h), 1.5, 1.5); });
    const body = new THREE.Mesh(new THREE.SphereGeometry(3.2, 48, 32), new THREE.MeshStandardMaterial({ map: ptex, metalness: .55, roughness: .35, emissiveMap: ptex, emissive: 0xffa040, emissiveIntensity: .25 })); G.add(body);
    const brass = std(0xc8913a, { metalness: .95, roughness: .25, emissive: 0x5a3208, emissiveIntensity: .3 });
    const gear = (r, teeth, th) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(r, th, 8, 64), brass)); for (let k = 0; k < teeth; k++) { const a = k / teeth * 6.28, t = new THREE.Mesh(new THREE.BoxGeometry(th * 2.4, th * 2.4, th * 2), brass); t.position.set(Math.cos(a) * (r + th * 1.6), Math.sin(a) * (r + th * 1.6), 0); t.rotation.z = a; g.add(t); } return g; };
    const g1 = gear(4.4, 36, .12); g1.rotation.x = Math.PI / 2; G.add(g1);
    const g2 = gear(5.3, 44, .08); g2.rotation.set(Math.PI / 2.6, .3, 0); G.add(g2);
    const face = new THREE.Group(); face.position.set(0, 0, 3.25);
    face.add(new THREE.Mesh(new THREE.TorusGeometry(1.2, .06, 6, 48), brass));
    for (let k = 0; k < 12; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.06, .22, .04), neon(0xffe0a0, 1.4)); const a = k / 12 * 6.28; m.position.set(Math.cos(a) * 1, Math.sin(a) * 1, 0); m.rotation.z = a + Math.PI / 2; face.add(m); }
    const hh = new THREE.Mesh(new THREE.BoxGeometry(.07, .6, .04), neon(0xffe0a0, 1.6)); hh.geometry.translate(0, .3, 0); face.add(hh);
    const mh = new THREE.Mesh(new THREE.BoxGeometry(.05, .9, .04), neon(0xfff2cc, 1.8)); mh.geometry.translate(0, .45, 0); face.add(mh);
    G.add(face); addSprite(G, 0xffb060, 14, .18);
    const pin = new THREE.Group(); pin.position.set(0, 3.2, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.1, 6), neon(0xffd27a, 1.6)); stem.position.y = .55; pin.add(stem);
    const head = new THREE.Mesh(new THREE.OctahedronGeometry(.22), neon(0xffe7a8, 2.2)); head.position.y = 1.2; pin.add(head); G.add(pin);
    anims.push((t, dt) => { body.rotation.y += dt * .08; g1.rotation.z += dt * .25; g2.rotation.z -= dt * .18; mh.rotation.z = -t * .8; hh.rotation.z = -t * .067; head.rotation.y = t * 2; });
    G.scale.setScalar(.55); place("penacony", G, SUN2.clone().add(V(-24, 1, 13)), 12, 2.6, "Penacony", "", { labelAt: V(0, 7.5, 0), far: 200 });
    const hit = new THREE.Mesh(new THREE.SphereGeometry(.7, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.2; hit.userData.loc = "chap4"; pin.add(hit); hits.push(hit);
    const d = document.createElement("button"); d.type = "button"; d.className = "clabel chap"; d.textContent = "Ch. IV"; d.addEventListener("click", ev => { ev.stopPropagation(); open("chap4"); });
    const l = new CSS2DObject(d); l.position.y = 1.75; pin.add(l); places.chap4 = { pos: pin.getWorldPosition(V(0, 0, 0)), dist: 12, group: pin, label: d, far: 90, hover: 0 }; }

  /* ===== L'Astral Express (version originale), qui fait le tour de la vitrine ===== */
  const trackCurve = new THREE.CatmullRomCurve3([V(12, 5, 12), V(-24, 9, 30), V(-72, 4, 6), V(-58, -4, -48), V(10, 8, -66), V(88, 12, -118), V(136, 8, -70), V(186, 4, -108), V(120, 18, -196), V(44, 22, -206), V(4, 12, -110), V(-10, 7, -14)], true);
  { ROOT.add(new THREE.Mesh(new THREE.TubeGeometry(trackCurve, 400, .06, 6, true), ghost(0xffd9a0, .35)));
    const G = new THREE.Group(), train = new THREE.Group();
    const black = std(0x101014, { metalness: .7, roughness: .3 }), gold = std(0xd6b46a, { metalness: .9, roughness: .25, emissive: 0x6a4a10, emissiveIntensity: .3 });
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(.7, .75, 4, 24), black); boiler.rotation.z = Math.PI / 2; train.add(boiler);
    for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.TorusGeometry(.74, .06, 8, 30), gold); b.position.x = -1.5 + k; b.rotation.y = Math.PI / 2; train.add(b); }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(.72, 20, 14, 0, 6.28, 0, Math.PI / 2), black); nose.rotation.z = -Math.PI / 2; nose.position.x = 2; train.add(nose);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 10), neon(0xfff2cc, 3)); lamp.position.set(2.65, .25, 0); train.add(lamp); addSprite(train, 0xffe6aa, 5, .7, 2.65, .25, 0);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.4), black); cab.position.set(-2.4, .3, 0); train.add(cab);
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, .8, 12), gold); stack.position.set(1, .95, 0); train.add(stack);
    [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.BoxGeometry(3.2, .08, 1.3), gold); w.position.set(-.3, -.45, sd * 1.15); w.rotation.y = sd * .25; train.add(w); const th = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), neon(0x7fb8ff, 3)); th.position.set(-1.9, -.45, sd * 1.5); train.add(th); });
    for (let c = 0; c < 2; c++) { const car = new THREE.Group(); car.position.x = -4.6 - c * 3.2; car.add(new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.3, 1.3), black)); const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.92, .12, 1.32), gold); stripe.position.y = -.3; car.add(stripe);
      for (let k = 0; k < 4; k++) [-1, 1].forEach(sd => { const wn = new THREE.Mesh(new THREE.PlaneGeometry(.4, .35), neon(0xffe7a8, 1.6)); wn.position.set(-1 + k * .66, .2, sd * .66); wn.rotation.y = sd > 0 ? 0 : Math.PI; car.add(wn); }); train.add(car); }
    train.scale.setScalar(.75); G.add(train); ROOT.add(G);
    const steam = []; for (let k = 0; k < 16; k++) { const s = sprite(0xffffff, 1, .4); ROOT.add(s); steam.push([s, k / 16]); }
    let u = 0; const tmp = V(0, 0, 0), stackW = V(0, 0, 0);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(3.2, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.loc = "express"; G.add(hit); hits.push(hit);
    const d = document.createElement("button"); d.type = "button"; d.className = "clabel"; d.textContent = "Astral Express"; d.dataset.loc = "express"; d.addEventListener("click", ev => { ev.stopPropagation(); open("express"); });
    const l = new CSS2DObject(d); l.position.set(0, 2.2, 0); G.add(l);
    places.express = { pos: V(0, 0, 0), dist: 13, group: G, label: d, far: 200, moving: true, hover: 0, view: "emus" };
    anims.push((t, dt) => { u = (u + dt * .0035) % 1; const p = trackCurve.getPointAt(Math.min(.9995, u)), q = trackCurve.getPointAt(Math.min(.9995, (u + .002) % 1)); G.position.copy(p); tmp.copy(q); G.lookAt(tmp); train.rotation.y = -Math.PI / 2; places.express.pos.copy(p);
      stack.getWorldPosition(stackW); steam.forEach(sv => { sv[1] += dt * .6; if (sv[1] > 1) sv[1] = 0; if (sv[1] < dt * .7) sv[0].userData.o = stackW.clone(); const o = sv[0].userData.o || stackW; sv[0].position.set(o.x, o.y + sv[1] * 2.5, o.z); sv[0].scale.setScalar(.6 + sv[1] * 2); sv[0].material.opacity = .35 * (1 - sv[1]); }); }); }


  /* ===== Les manalignes, qui relient les Humatas sous le verre ===== */
  setRoot("mid");
  { const targets = ["humata-aera", "humata-fuego", "humata-vera", "celestia", "ombre"].map(id => places[id].pos), flows = [];
    targets.forEach((p, i) => { const mid = p.clone().multiplyScalar(.5); mid.y += R(2, 5); const curve = new THREE.CatmullRomCurve3([V(0, -1, 0), mid, p.clone()]);
      ROOT.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 60, .07, 5), ghost(i % 2 ? 0xffd27a : 0xc58bff, .5)));
      for (let k = 0; k < 6; k++) { const s = sprite(i % 2 ? 0xffe7a8 : 0xe0b8ff, .9, .9); ROOT.add(s); flows.push([s, curve, R(0, 1), R(.08, .16)]); } });
    anims.push((t, dt) => { if (MID.visible) flows.forEach(f => { f[2] = (f[2] + dt * f[3]) % 1; f[0].position.copy(f[1].getPoint(f[2])); }); });
    places.manalignes = { pos: V(0, 0, 0), dist: 80, far: 1e9, hover: 0, view: "mid" }; }
  // des failles de l'Abîme jusque sous le verre
  [V(18, 0, 34), V(-46, -1, -4), V(46, 0, -6)].forEach(p => smallRift(p, 2.6));
  // l'Astral Express passe aussi par ici
  { const cv = new THREE.CatmullRomCurve3([V(-44, 3, 4), V(-30, 4, -36), V(8, 5, -50), V(44, 3, -30), V(50, 4, 10), V(30, 5, 44), V(-6, 3, 50), V(-36, 4, 34)], true);
    ROOT.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 300, .05, 5, true), ghost(0xffd9a0, .3)));
    const G = new THREE.Group(), black = std(0x101014, { metalness: .7, roughness: .3 }), gold = std(0xd6b46a, { metalness: .9, roughness: .25, emissive: 0x6a4a10, emissiveIntensity: .3 });
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.7, .75, 4, 16), black); b.rotation.x = Math.PI / 2; G.add(b); addSprite(G, 0xffe6aa, 4, .7, 0, .2, 2.4);
    for (let c = 0; c < 2; c++) { const car = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 2.9), black); car.position.z = -3.6 - c * 3.2; G.add(car); const st = new THREE.Mesh(new THREE.BoxGeometry(1.32, .12, 2.92), gold); st.position.set(0, -.3, -3.6 - c * 3.2); G.add(st); }
    G.scale.setScalar(.45); let u = .3;
    place("express-hum", G, cv.getPointAt(u), 12, 2, "Astral Express", "ship", { labelAt: V(0, 3, 0), far: 160 }); places["express-hum"].moving = true;
    anims.push((t, dt) => { if (!MID.visible) return; u = (u + dt * .012) % 1; const p = cv.getPointAt(Math.min(.9995, u)); G.position.copy(p); G.lookAt(cv.getPointAt(Math.min(.9995, (u + .004) % 1))); places["express-hum"].pos.copy(p); }); }

  /* ===== Les trois dimensions de la faille : un système solaire ordinaire autour de chaque Terre ===== */
  const earthTex = (wulling) => tex(512, 256, (g, w, h) => { g.fillStyle = "#1d4f9a"; g.fillRect(0, 0, w, h);
    const land = [[.14, .3, 50, 40], [.2, .55, 30, 55], [.5, .28, 40, 30], [.52, .55, 35, 50], [.72, .3, 80, 40], [.82, .68, 30, 22], [.3, .1, 70, 14], [.5, .92, 200, 14]];
    land.forEach(([x, y, rx, ry]) => { g.fillStyle = Math.random() < .5 ? "#3f8a3a" : "#8a7a45"; g.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * 6.28, r = R(.75, 1.15); g.lineTo(x * w + Math.cos(a) * rx * r, y * h + Math.sin(a) * ry * r); } g.fill(); });
    if (wulling) { g.fillStyle = "#c8382a"; g.strokeStyle = "#ffd86b"; g.lineWidth = 2.5; g.beginPath(); for (let k = 0; k < 18; k++) { const a = k / 18 * 6.28, r = R(.85, 1.1); g.lineTo(.76 * w + Math.cos(a) * 46 * r, .34 * h + Math.sin(a) * 26 * r); } g.closePath(); g.fill(); g.stroke(); }
    for (let i = 0; i < 70; i++) { const x = R(0, w), y = R(0, h), r = R(6, 18), gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } });
  const makeEarth = (wulling, rad) => { const G = new THREE.Group(); const body = new THREE.Mesh(new THREE.SphereGeometry(rad, 40, 28), new THREE.MeshStandardMaterial({ map: earthTex(wulling), roughness: .6 })); G.add(body);
    G.add(new THREE.Mesh(new THREE.SphereGeometry(rad * 1.08, 32, 24), new THREE.MeshBasicMaterial({ color: 0x7fb8ff, transparent: true, opacity: .14, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })));
    const moon = new THREE.Mesh(new THREE.SphereGeometry(rad * .27, 16, 12), std(0xcfcfd6, { roughness: 1 })); const mo = new THREE.Group(); moon.position.x = rad * 2.4; mo.add(moon); G.add(mo);
    anims.push((t, dt) => { if (G.visible) mo.rotation.y += dt * .4; }); return [G, body]; };
  const DIMS = [["dim1", "terre1", "La Terre", false], ["dim2", "terre", "La Terre de Rin", false], ["dim3", "terre2", "La Terre de Fleur de Lys", true]];
  DIMS.forEach(([v, id, n, wul], di) => { setRoot(v);
    const S = new THREE.Group(); S.add(new THREE.Mesh(new THREE.SphereGeometry(5, 48, 32), neon(0xffe7a0, 1.7))); addSprite(S, 0xffc04a, 26, .5); addSprite(S, 0xff9a2a, 60, .12); S.add(new THREE.PointLight(0xfff0d0, 180, 300, 1.1)); ROOT.add(S);
    const P = [[11, .5, 0x9a8a80], [16, .9, 0xe0c080], [24, 1.6, null], [31, .8, 0xc8542a], [44, 3.2, 0xd8b08a], [56, 2.7, 0xe8d0a0], [67, 1.9, 0x9fe0e8], [77, 1.8, 0x3a6ad8]];
    P.forEach(([r, rad, col], i) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .04, 4, 240), ghost(0xffe0a0, .14)); ring.rotation.x = Math.PI / 2; ROOT.add(ring);
      if (col === null) { const [G, body] = makeEarth(wul, rad); const a = .7 + di * .4; place(id, G, V(Math.cos(a) * r, 0, Math.sin(a) * r), 9, rad * 1.3, n, "big", { labelAt: V(0, rad + 1.6, 0), far: 400 }); places[id].body = body; anims.push((t, dt) => { if (G.visible) body.rotation.y += dt * .12; }); return; }
      const o = new THREE.Group(); o.rotation.y = R(0, 6.28); ROOT.add(o); const pl = new THREE.Mesh(new THREE.SphereGeometry(rad, 28, 20), std(col, { roughness: .75 })); pl.position.x = r; o.add(pl);
      if (i === 5) { const rg = new THREE.Mesh(new THREE.RingGeometry(rad * 1.3, rad * 2.3, 64), new THREE.MeshBasicMaterial({ color: 0xe8d8b0, transparent: true, opacity: .6, side: THREE.DoubleSide })); rg.rotation.x = 1.25; pl.add(rg); }
      anims.push((t, dt) => { if (o.visible && GROUPS[v].visible) o.rotation.y += dt * .9 / Math.sqrt(r) * .4; }); });
    smallRift(V(-30 + di * 8, 6, -40), 3.5); });

  /* ===== La dimension éthérée, derrière la porte scellée de Magixia ===== */
  setRoot("etheree");
  { const gal = tex(256, 256, (g, w) => { g.fillStyle = "#12002a"; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); for (let i = 0; i < 1600; i++) { const d = Math.pow(Math.random(), .6) * 120, a = d * .06 + (i % 3) * 2.09 + R(-.3, .3); g.fillStyle = `rgba(${R(180, 255) | 0},${R(120, 200) | 0},255,${R(.3, 1)})`; g.fillRect(Math.cos(a) * d, Math.sin(a) * d, R(1, 3), R(1, 3)); } });
    const bodyTex = tex(512, 512, (g, w) => { g.fillStyle = "#3a0a7a"; g.fillRect(0, 0, w, w); g.globalCompositeOperation = "lighter";
      for (let k = 0; k < 18; k++) { const cx = R(0, w), cy = R(0, w), rr = R(20, 70); for (let i = 0; i < 260; i++) { const d = Math.pow(Math.random(), .7) * rr, a = d * .12 + (i % 2) * 3.14 + R(-.3, .3); g.fillStyle = `rgba(${R(180, 255) | 0},${R(130, 210) | 0},255,${R(.2, .8)})`; g.fillRect(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2, 2); } }
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${R(.3, 1)})`; g.fillRect(R(0, w), R(0, w), 1.4, 1.4); } });
    const D = new THREE.Group(); ROOT.add(D);
    // le fond : la dimension elle-même
    const bgT = tex(2048, 1024, (g, w, h) => { g.fillStyle = "#14022e"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "lighter";
      for (let k = 0; k < 40; k++) { const cx = R(0, w), cy = R(h * .15, h * .85), rr = R(30, 140); for (let i = 0; i < 500; i++) { const d = Math.pow(Math.random(), .7) * rr, a = d * .08 + (i % 2) * 3.14 + R(-.3, .3); g.fillStyle = `rgba(${R(170, 255) | 0},${R(120, 210) | 0},255,${R(.15, .6)})`; g.fillRect(cx + Math.cos(a) * d * 1.6, cy + Math.sin(a) * d * .8, 1.6, 1.6); } }
      for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(255,255,255,${R(.2, .9)})`; g.fillRect(R(0, w), R(0, h), 1.2, 1.2); } });
    const bg = new THREE.Mesh(new THREE.SphereGeometry(90, 48, 32), new THREE.MeshBasicMaterial({ map: bgT, side: THREE.BackSide })); bg.position.z = -10; D.add(bg);
    const disk = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshBasicMaterial({ map: gal, transparent: true, opacity: .8, side: THREE.DoubleSide })); disk.position.set(0, 4, -18); D.add(disk);
    // la gardienne : humanoïde, six bras, violette, couverte de galaxies, yeux blancs
    const K = new THREE.Group(); K.position.set(0, -2, -10); const skin = new THREE.MeshStandardMaterial({ map: bodyTex, emissiveMap: bodyTex, emissive: 0xffffff, emissiveIntensity: .75, roughness: .4 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(1.25, 2.6, 8, 20), skin); torso.position.y = 4.6; torso.scale.set(1, 1, .7); K.add(torso);
    const hips = new THREE.Mesh(new THREE.SphereGeometry(1.2, 20, 14), skin); hips.position.y = 2.6; hips.scale.set(1.05, .7, .75); K.add(hips);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(.35, .45, .7, 12), skin); neck.position.y = 7.1; K.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.85, 28, 20), skin); head.position.y = 8.1; head.scale.set(.9, 1.08, .92); K.add(head);
    [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), neon(0xffffff, 3)); e.position.set(s * .3, 8.2, .74); e.scale.set(1.3, .8, .5); K.add(e); addSprite(K, 0xffffff, .9, .8, s * .3, 8.2, .8); });
    [-1, 1].forEach(s => { const leg = new THREE.Group(); leg.position.set(s * .6, 2.3, 0); const th = new THREE.Mesh(new THREE.CapsuleGeometry(.42, 2, 6, 12), skin); th.position.y = -1.3; leg.add(th); const sh = new THREE.Mesh(new THREE.CapsuleGeometry(.32, 2, 6, 12), skin); sh.position.y = -3.6; leg.add(sh); K.add(leg); });
    const arms = []; [5.8, 4.9, 4].forEach((y, k) => [-1, 1].forEach(s => { const a = new THREE.Group(); a.position.set(s * 1.25, y, 0); const up = new THREE.Mesh(new THREE.CapsuleGeometry(.24, 1.5, 6, 10), skin); up.position.y = -1; a.add(up);
      const el = new THREE.Group(); el.position.y = -1.9; a.add(el); const lo = new THREE.Mesh(new THREE.CapsuleGeometry(.2, 1.4, 6, 10), skin); lo.position.y = -.9; el.add(lo); const hd = new THREE.Mesh(new THREE.SphereGeometry(.26, 10, 8), skin); hd.position.y = -1.8; el.add(hd);
      a.rotation.z = s * (.5 + k * .45); a.rotation.x = (k - 1) * .35; el.rotation.z = -s * (.4 + k * .1); K.add(a); arms.push([a, s, k]); }));
    D.add(K); addSprite(D, 0xa66bff, 30, .25, 0, 4, -11);
    const stones = [0xff5ad9, 0x5ee7ff, 0x7dffb0, 0xffd23a, 0xff3b3b, 0x9fb2ff].map((c, i) => { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.45), neon(c, 1.8)); D.add(s); return [s, i]; });
    anims.push((t, dt) => { if (!ETH.visible) return; disk.rotation.z -= dt * .15; bg.rotation.y += dt * .01; K.position.y = -2 + Math.sin(t * .8) * .3; head.rotation.y = Math.sin(t * .4) * .3;
      arms.forEach(([a, s, k]) => a.rotation.z = s * (.5 + k * .45 + .12 * Math.sin(t * 1.2 + k))); stones.forEach(([s, i]) => { const a = t * .4 + i / 6 * 6.28; s.position.set(Math.cos(a) * 7.5, 4.5 + Math.sin(a) * 6, -10 + Math.sin(t + i) * .8); s.rotation.y = t * 2; }); });
    place("etheree", K, K.position.clone(), 22, 5, "La gardienne · dimension éthérée", "big", { parent: D, hitAt: V(0, 5, 0), labelAt: V(0, 10.2, 0), far: 200 });
    // la porte scellée, au premier plan : on voit la dimension à travers
    const P = new THREE.Group(); P.position.set(0, -2, 10); P.scale.setScalar(1.45); D.add(P);
    const frame = std(0xd6b46a, { metalness: .9, roughness: .25, emissive: 0x6a3aa8, emissiveIntensity: .35 }), stoneM = std(0x3a2a4e, { roughness: .8 });
    P.add(new THREE.Mesh(new THREE.TorusGeometry(8, .5, 10, 60, Math.PI), frame)).position.y = 6;
    [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.BoxGeometry(1.3, 13, 1.3), stoneM); c.position.set(s * 8, -.5, 0); P.add(c); const cap = new THREE.Mesh(new THREE.BoxGeometry(1.8, .5, 1.8), frame); cap.position.set(s * 8, 6, 0); P.add(cap); });
    const veil = new THREE.Mesh(new THREE.PlaneGeometry(15.4, 20), new THREE.MeshBasicMaterial({ color: 0x8a4bff, transparent: true, opacity: .12, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); veil.position.y = 3; P.add(veil);
    [.6, -.6, 0].forEach((rz, k) => { const ch = new THREE.Group(); for (let i = -12; i <= 12; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.34, .08, 6, 12), steel); l.position.x = i * .5; l.rotation.y = i % 2 ? Math.PI / 2 : 0; ch.add(l); } ch.rotation.z = rz; ch.position.set(0, k === 2 ? -4.5 : -2.5, .3 + k * .1); ch.scale.set(1, 1, 1); P.add(ch); });
    const lock = new THREE.Group(); lock.add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, .6), std(0x8a7038, { metalness: .9, roughness: .25 }))); const shk = new THREE.Mesh(new THREE.TorusGeometry(.5, .12, 8, 20, Math.PI), steel); shk.position.y = .7; lock.add(shk); lock.position.set(0, -3, .8); P.add(lock);
    anims.push((t) => { if (ETH.visible) { veil.material.opacity = .08 + .06 * Math.sin(t * 1.5); lock.rotation.z = Math.sin(t * .9) * .05; } }); }

  setRoot("sup");
  /* ===== Strate supérieure : brume et Anords, au-dessus de la table ===== */
  const TOPY = 66, RING = 52;
  { const G = new THREE.Group(); for (let i = 0; i < 46; i++) addSprite(G, i % 2 ? 0xc9b8ff : 0x9fd8ff, R(20, 44), .06, R(-80, 80), R(-3, 6), R(-80, 80));
    G.add(new THREE.Mesh(new THREE.RingGeometry(20, 95, 96), new THREE.MeshBasicMaterial({ color: 0xbfb0ff, transparent: true, opacity: .04, side: THREE.DoubleSide, depthWrite: false })).rotateX(Math.PI / 2));
    anims.push((t, dt) => G.rotation.y += dt * .008);
    place("sup", G, V(0, TOPY + 10, 0), 120, 12, "Strate supérieure", "dim", { far: 400 }); }
  { const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(RING, .1, 6, 300), ghost(0xc9a6ff, .5)); ringMesh.rotation.x = Math.PI / 2; ringMesh.position.y = TOPY; ROOT.add(ringMesh);
    const hub = new THREE.Group(); const hl = document.createElement("button"); hl.type = "button"; hl.className = "clabel big"; hl.textContent = "Anneau des voies"; hl.addEventListener("click", ev => { ev.stopPropagation(); open("voies"); });
    hub.add(new CSS2DObject(hl)); hub.position.set(0, TOPY + 4, 0); ROOT.add(hub); places.voies = { pos: V(0, TOPY, 0), dist: 95, group: hub, label: hl, far: 400, hover: 0 };
    const M = (c, k = 1.4) => neon(c, k), S = (c, e = .5, o = {}) => std(c, { emissive: c, emissiveIntensity: e, metalness: .4, roughness: .35, ...o });
    const glass = (c, op = .45, e = .4) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: op, roughness: .05, metalness: .1, emissive: c, emissiveIntensity: e, depthWrite: false });
    const add = (g, m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); g.add(m); return m; };
    // corps abstrait, sans visage et sans genre : une silhouette drapée, une tête, deux bras
    const body = (g, o) => { const w = o.w || 1, B = {};
      B.robe = add(g, new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.55 * w, 0], [.42 * w, .6], [.28, 1.3], [.22, 1.72], [0, 1.8]].map(p => new THREE.Vector2(p[0], p[1])), o.seg || 20), o.mat), 0, -1.2, 0);
      B.head = add(g, new THREE.Mesh(o.headGeo || new THREE.SphereGeometry(.26, 18, 14), o.headMat || o.mat), 0, .86, 0);
      const arm = s => { const p = add(g, new THREE.Group(), s * .27, .46, 0); add(p, new THREE.Mesh(new THREE.CapsuleGeometry(.065, .72, 4, 8), o.armMat || o.mat), 0, -.4, 0); p.rotation.z = s * (o.spread ?? .3); return p; };
      B.l = arm(-1); B.r = arm(1); return B; };
    const hand = (B, s) => { const p = new THREE.Group(); p.position.y = -.82; (s < 0 ? B.l : B.r).add(p); return p; };
    const build = {
      // Propagation : un insecte gorgé d'œufs prêts à éclore
      propagation: (g, c) => { const chit = S(0x1e3a12, .25, { metalness: .5, roughness: .4 }), I = add(g, new THREE.Group(), 0, -.2, 0);
        const sac = add(I, new THREE.Mesh(new THREE.SphereGeometry(.85, 24, 18), glass(c, .28, .35)), 0, 0, -.6); sac.scale.set(1, .85, 1.5);
        const eggs = []; for (let i = 0; i < 34; i++) { const e = add(I, new THREE.Mesh(new THREE.SphereGeometry(R(.1, .17), 10, 8), S(0xf4ffd0, .5, { roughness: .6 })), R(-.6, .6), R(-.5, .5), -.6 + R(-1, 1)); e.scale.y = 1.3; eggs.push([e, e.position.clone(), R(0, 6)]); }
        add(I, new THREE.Mesh(new THREE.SphereGeometry(.4, 16, 12), chit), 0, .1, .55).scale.set(1, .9, 1.1);
        const head = add(I, new THREE.Mesh(new THREE.SphereGeometry(.28, 16, 12), chit), 0, .25, 1.05);
        [-1, 1].forEach(s => { add(I, new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), M(0xff3b3b, 1.6)), s * .15, .35, 1.25);
          const an = add(I, new THREE.Mesh(new THREE.CylinderGeometry(.012, .02, .9, 4), chit), s * .12, .7, 1.2); an.rotation.set(.6, 0, -s * .5); });
        const legs = []; for (let k = 0; k < 3; k++) [-1, 1].forEach(s => { const p = add(I, new THREE.Group(), s * .3, 0, .75 - k * .3); const l1 = add(p, new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .6, 5), chit), s * .28, .1, 0); l1.rotation.z = -s * 1.1; const l2 = add(p, new THREE.Mesh(new THREE.CylinderGeometry(.03, .015, .8, 5), chit), s * .6, -.3, 0); l2.rotation.z = s * .35; legs.push([p, s, k]); });
        const wings = [-1, 1].map(s => { const p = add(I, new THREE.Group(), s * .15, .5, .5); const w = add(p, new THREE.Mesh(new THREE.CircleGeometry(.7, 16), glass(c, .25, .6)), s * .6, 0, -.4); w.scale.set(.6, 1, 1); w.rotation.x = -Math.PI / 2; return [p, s]; });
        return t => { eggs.forEach(([e, p, o], i) => { const k = Math.max(0, Math.sin(t * 1.5 + o)); e.position.set(p.x + Math.sin(t * 30 + i) * .02 * k, p.y, p.z); e.scale.set(1 + .15 * k, 1.3 + .25 * k, 1 + .15 * k); });
          wings.forEach(([p, s], i) => p.rotation.z = s * (.3 + .4 * Math.sin(t * 25 + i))); legs.forEach(([p, s, k]) => p.rotation.y = Math.sin(t * 3 + k * 2 + (s > 0 ? Math.PI : 0)) * .25); sac.scale.set(1 + .04 * Math.sin(t * 2), .85 + .04 * Math.sin(t * 2), 1.5); }; },
      // Ordre : un pantin dirigé par des fils qui montent vers un endroit inconnu
      ordre: (g, c) => { const wood = S(0xe8dcc8, .2, { roughness: .6 }), joint = S(c, .5), P = add(g, new THREE.Group());
        const torso = add(P, new THREE.Mesh(new THREE.BoxGeometry(.5, .75, .28), wood), 0, .15, 0), head = add(P, new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 12), wood), 0, .8, 0);
        add(P, new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), joint), 0, .58, 0);
        const limb = (x, y, len, arm) => { const a = add(P, new THREE.Group(), x, y, 0); add(a, new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), joint)); const up = add(a, new THREE.Mesh(new THREE.CylinderGeometry(.06, .055, len, 8), wood), 0, -len / 2, 0);
          const b = add(a, new THREE.Group(), 0, -len, 0); add(b, new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), joint)); add(b, new THREE.Mesh(new THREE.CylinderGeometry(.05, .045, len, 8), wood), 0, -len / 2, 0); const tip = add(b, new THREE.Group(), 0, -len, 0); return { a, b, tip }; };
        const L = [limb(-.34, .45, .38, 1), limb(.34, .45, .38, 1), limb(-.15, -.25, .45), limb(.15, -.25, .45)];
        const bar = add(g, new THREE.Group(), 0, 3.4, 0); add(bar, new THREE.Mesh(new THREE.BoxGeometry(1.2, .06, .06), S(0x3a3048, .2))); add(bar, new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .8), S(0x3a3048, .2)));
        add(g, new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0x000000 })), 0, 4.3, 0);
        add(g, sprite(0x000000, 3, .9), 0, 4.3, 0);
        const anchors = [head, L[0].tip, L[1].tip, L[2].b, L[3].b], tops = [V(0, 3.4, 0), V(-.6, 3.4, 0), V(.6, 3.4, 0), V(0, 3.4, .4), V(0, 3.4, -.4)];
        const lines = anchors.map(() => { const geo = new THREE.BufferGeometry().setFromPoints([V(), V(), V()]); const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6), transparent: true, opacity: .8, toneMapped: false })); g.add(l); return l; });
        const tmp = V(), inv = new THREE.Matrix4();
        return t => { P.position.y = Math.sin(t * 1.6) * .12; P.rotation.y = Math.sin(t * .7) * .3; bar.rotation.z = Math.sin(t * 1.3) * .15; bar.rotation.x = Math.sin(t * 1.1) * .1;
          L[0].a.rotation.z = -.3 - .5 * Math.abs(Math.sin(t * 1.3)); L[0].b.rotation.z = -.5 * Math.abs(Math.sin(t * 1.3)); L[1].a.rotation.z = .3 + .5 * Math.abs(Math.sin(t * 1.3 + 1.5)); L[1].b.rotation.z = .5 * Math.abs(Math.sin(t * 1.3 + 1.5));
          L[2].a.rotation.x = Math.sin(t * 1.6) * .4; L[3].a.rotation.x = -Math.sin(t * 1.6) * .4; L[2].b.rotation.x = Math.max(0, -Math.sin(t * 1.6)) * .6; L[3].b.rotation.x = Math.max(0, Math.sin(t * 1.6)) * .6;
          g.updateMatrixWorld(true); inv.copy(g.matrixWorld).invert();
          lines.forEach((l, i) => { const a = anchors[i].getWorldPosition(tmp).applyMatrix4(inv), p = l.geometry.attributes.position, top = tops[i].clone().applyEuler(bar.rotation).add(bar.position);
            p.setXYZ(0, a.x, a.y, a.z); p.setXYZ(1, top.x, top.y, top.z); p.setXYZ(2, 0, 4.3, 0); p.needsUpdate = true; }); }; },
      // Beauté : une fleur aux pétales en feu
      beaute: (g, c) => { const stem = S(0x2f7a32, .25), fm = col => new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.5), transparent: true, opacity: .5, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false });
        const curve = new THREE.CatmullRomCurve3([V(0, -1.2, 0), V(.15, -.4, 0), V(-.1, .3, 0), V(0, .8, 0)]); add(g, new THREE.Mesh(new THREE.TubeGeometry(curve, 20, .06, 8), stem));
        [-1, 1].forEach(s => { const l = add(g, new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), stem), s * .3, -.4 + s * .2, 0); l.scale.set(1, .15, .45); l.rotation.z = -s * .5; });
        const F = add(g, new THREE.Group(), 0, .85, 0); add(F, new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 10), S(0xffd86b, .8)));
        const flames = []; [[10, .55, .3], [7, .35, .5]].forEach(([n, r, tilt], ring) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + ring * .3, p = add(F, new THREE.Group()); p.rotation.set(0, -a, 0);
          const pet = add(p, new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 8), S(ring ? 0xff6a3a : c, .6)), r, .05 + ring * .08, 0); pet.scale.set(1, .12, .45); pet.rotation.z = tilt;
          for (let k = 0; k < 2; k++) { const f = add(p, new THREE.Mesh(new THREE.ConeGeometry(.1 - k * .03, .45 - k * .1, 8, 1, true), fm(k ? 0xffe066 : 0xff5a1a)), r + .25, .25 + k * .05, 0); flames.push(f); } } });
        return t => { F.rotation.y = t * .3; flames.forEach((f, i) => { f.scale.set(1 + .2 * Math.sin(t * 9 + i), 1 + .35 * Math.sin(t * 7 + i * 1.7), 1); f.material.opacity = .35 + .25 * Math.sin(t * 11 + i); }); }; },
      // Voracité : un monstre couvert de bouches, des bouches dans les bouches, qui tente de s'entre-dévorer
      voracite: (g, c) => { const flesh = S(0x3a1050, .3, { roughness: .7 }), lip = S(c, .6), inside = new THREE.MeshBasicMaterial({ color: 0x120008 }), tooth = S(0xfff6e0, .3);
        const blob = add(g, new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), flesh)); blob.geometry.attributes.position.array.forEach((v, i, a) => a[i] = v * (1 + .18 * Math.sin(i * 1.7))); blob.geometry.computeVertexNormals();
        const mouth = (r, depth) => { const m = new THREE.Group(); add(m, new THREE.Mesh(new THREE.TorusGeometry(r, r * .25, 8, 20), lip)); add(m, new THREE.Mesh(new THREE.CircleGeometry(r, 20), inside), 0, 0, -.01);
          for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, tt = add(m, new THREE.Mesh(new THREE.ConeGeometry(r * .12, r * .4, 5), tooth), Math.cos(a) * r * .85, Math.sin(a) * r * .85, .02); tt.rotation.z = a + Math.PI / 2; }
          if (depth) m.add(mouth(r * .45, depth - 1)).position.z = .03; return m; };
        const ms = []; for (let i = 0; i < 14; i++) { const d = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(), m = mouth(R(.15, .32), i % 3 === 0 ? 2 : i % 2); m.position.copy(d).multiplyScalar(1.05); m.lookAt(d.clone().multiplyScalar(3)); g.add(m); ms.push([m, R(0, 6)]); }
        const necks = []; for (let i = 0; i < 4; i++) { const n = add(g, new THREE.Group()); const a = i / 4 * 6.28; n.rotation.set(0, a, .9); const seg = add(n, new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 1.4, 8), flesh), 0, 1.3, 0); const hm = mouth(.24, 1); hm.position.set(0, 2.05, 0); hm.rotation.x = Math.PI / 2; n.add(hm); necks.push([n, a, hm]); }
        return t => { ms.forEach(([m, o]) => m.scale.set(1, .45 + .55 * Math.abs(Math.sin(t * 2.5 + o)), 1)); blob.rotation.y = t * .2;
          necks.forEach(([n, a, hm], i) => { n.rotation.set(0, a + Math.sin(t * .8 + i) * .4, .9 + .9 * Math.max(0, Math.sin(t * 1.4 + i * 1.6))); hm.scale.set(1, .4 + .6 * Math.abs(Math.sin(t * 4 + i)), 1); }); }; },
      // Allégresse : Aha, un corps chaotique et ses 4 masques (comique, colérique, tragique, horrifique)
      allegresse: (g) => { const B = body(g, { mat: S(0x6a1a6a, .4), headMat: S(0x111111, .1), spread: 1.1 }); B.head.visible = false; // pas de tête : seulement les masques
        const motley = add(g, new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.58, 0], [.44, .6], [.3, 1.1], [0, 1.15]].map(p => new THREE.Vector2(p[0], p[1])), 8), new THREE.MeshStandardMaterial({ color: 0xffcf3a, emissive: 0xffcf3a, emissiveIntensity: .4, wireframe: true })), 0, -1.2, 0);
        const masks = [[0xffe066, 1], [0xff3b3b, -1], [0x5ea8ff, 0], [0xb04bff, 2]].map(([mc, mood], i) => { const m = new THREE.Group(); const f = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 10, 0, Math.PI), S(mc, .6, { side: THREE.DoubleSide })); m.add(f);
          [-1, 1].forEach(s => add(m, new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0x000000 })), s * .09, .06, .22));
          const mouth = add(m, new THREE.Mesh(new THREE.TorusGeometry(.08, .02, 6, 12, Math.PI), new THREE.MeshBasicMaterial({ color: 0x000000 })), 0, -.07, .22); mouth.rotation.z = mood === 1 ? Math.PI : 0; if (mood === 2) { mouth.geometry = new THREE.TorusGeometry(.06, .02, 6, 12); }
          g.add(m); return m; });
        const orb = add(g, new THREE.Group()); for (let i = 0; i < 8; i++) { const card = new THREE.Mesh(new THREE.BoxGeometry(.26, .38, .02), S(i % 2 ? 0xffffff : 0xff3b3b, .35)); card.position.set(Math.cos(i / 8 * 6.28) * 1.6, Math.sin(i * 2) * .5, Math.sin(i / 8 * 6.28) * 1.6); orb.add(card); }
        return t => { masks.forEach((m, i) => { const a = t * .9 + i * 1.57; m.position.set(Math.cos(a) * .55, .9 + Math.sin(t * 2 + i) * .1, Math.sin(a) * .55); m.rotation.y = -a + Math.PI / 2; });
          orb.rotation.y = -t * .7; orb.children.forEach((o, i) => o.rotation.set(t * (1 + i * .2), t, 0)); motley.rotation.y = t * .6; B.l.rotation.z = -1.1 - .5 * Math.sin(t * 3); B.r.rotation.z = 1.1 + .5 * Math.sin(t * 2.3); g.rotation.z = Math.sin(t * 1.7) * .08; }; },
      // Souvenir : un corps de glace, éclats sur les épaules, un orbe de mémoire entre les mains
      souvenir: (g, c) => { const ice = glass(c, .55, .45); const B = body(g, { mat: ice, headGeo: new THREE.OctahedronGeometry(.3), headMat: glass(0xffffff, .8, .6), spread: -.25 });
        [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) { const sp = new THREE.Mesh(new THREE.OctahedronGeometry(.12), ice); sp.scale.set(.6, 3 - k * .7, .6); add(g, sp, s * (.25 + k * .1), .55 + k * .05, -.05).rotation.z = -s * (.4 + k * .3); } });
        const orb = add(g, new THREE.Mesh(new THREE.SphereGeometry(.26, 20, 14), glass(0xffffff, .7, .9)), 0, -.05, .42);
        const fl = []; for (let i = 0; i < 24; i++) { const f = add(g, new THREE.Mesh(new THREE.OctahedronGeometry(.04), M(0xffffff, 1.8)), R(-1.4, 1.4), R(-1.2, 1.4), R(-1.4, 1.4)); fl.push(f); }
        return t => { orb.position.y = -.05 + Math.sin(t) * .05; orb.rotation.y = t; fl.forEach((f, i) => { f.position.y -= .004; if (f.position.y < -1.3) f.position.y = 1.4; f.rotation.y = t + i; }); }; },
      // Abondance : une femme à 9 bras, 21 yeux et 13 bouches
      abondance: (g, c) => { const skin = S(0x2f8a5a, .3), robe = S(c, .4, { roughness: .5 }), gold = S(0xffe7a0, .5, { metalness: .8 });
        const B = body(g, { mat: robe, w: 1.25, headMat: skin, armMat: skin, spread: .1 }); B.l.visible = B.r.visible = false;
        add(g, new THREE.Mesh(new THREE.ConeGeometry(.3, 1, 16, 1, true), S(0x1a4a30, .2, { side: THREE.DoubleSide })), 0, .55, -.05);
        add(g, new THREE.Mesh(new THREE.TorusGeometry(.3, .03, 6, 30), gold), 0, 1.12, 0).rotation.x = Math.PI / 2;
        const arms = []; for (let i = 0; i < 9; i++) { const a = -1.9 + i / 8 * 3.8, p = add(g, new THREE.Group(), 0, .45, -.08); p.rotation.z = a; add(p, new THREE.Mesh(new THREE.CapsuleGeometry(.05, .8, 4, 8), skin), 0, -.5, 0); add(p, new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), M(0xffe7a0, 1.4)), 0, -.98, 0); arms.push([p, a]); }
        const eye = (x, y, z, r, par = g) => { const e = add(par, new THREE.Group(), x, y, z); add(e, new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), M(0xffffff, 1.2))); add(e, new THREE.Mesh(new THREE.SphereGeometry(r * .5, 8, 6), new THREE.MeshBasicMaterial({ color: 0x1a0a00 })), 0, 0, r * .7); e.lookAt(e.position.clone().add(V(x, y - .5, z).normalize())); return e; };
        const eyes = []; for (let i = 0; i < 21; i++) { if (i < 9) { const a = -1 + i / 8 * 2, rr = i % 2 ? .2 : .25; eyes.push(eye(Math.sin(a) * rr, .86 + (i % 3 - 1) * .09, Math.cos(a) * rr, .045)); }
          else { const y = R(-1, .4), a = R(-1.1, 1.1), r = .5 - (y + 1.2) * .14; eyes.push(eye(Math.sin(a) * r, y, Math.cos(a) * r, .05)); } }
        const mouths = []; for (let i = 0; i < 13; i++) { const y = i < 3 ? .76 + (i - 1) * 0 : R(-1.05, .35), a = i < 3 ? (i - 1) * .7 : R(-1.2, 1.2), r = i < 3 ? .25 : .52 - (y + 1.2) * .14;
          const m = add(g, new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 6), new THREE.MeshBasicMaterial({ color: 0x5a0a1a })), Math.sin(a) * r, i < 3 ? .74 : y, Math.cos(a) * r); m.scale.set(1.4, .5, .4); m.lookAt(m.position.clone().multiplyScalar(2)); mouths.push(m); }
        return t => { arms.forEach(([p, a], i) => p.rotation.z = a + Math.sin(t * 1.5 + i * .7) * .12); eyes.forEach((e, i) => e.scale.y = Math.sin(t * .9 + i * 2.3) > .97 ? .1 : 1); mouths.forEach((m, i) => m.scale.y = .3 + .4 * Math.abs(Math.sin(t * 2 + i))); }; },
      // Préservation : Qlipoth, le Seigneur de l'Ambre, un colosse de roches jaunes et orange et son mur
      preservation: (g, c) => { const amber = S(c, .45, { metalness: .1, roughness: .4 }), rock = S(0xb8742a, .25, { roughness: .9 });
        const parts = [[0, -.6, 0, .75, rock], [0, .15, 0, .62, amber], [-.68, .35, 0, .36, rock], [.68, .35, 0, .36, rock], [-.78, -.25, 0, .3, amber], [.78, -.25, 0, .3, amber], [0, .86, 0, .3, amber], [-.3, -1.25, 0, .32, rock], [.3, -1.25, 0, .32, rock]];
        parts.forEach(([x, y, z, r, m]) => { const p = add(g, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), m), x, y, z); p.rotation.set(R(0, 3), R(0, 3), 0); });
        add(g, new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), M(0xffffff, 2)), 0, .9, .27);
        const wall = add(g, new THREE.Group(), 0, -.6, 0); for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.5, .75, .2), glass(c, .5, .5)); const a = i / 12 * 6.28; b.position.set(Math.cos(a) * 1.7, 0, Math.sin(a) * 1.7); b.rotation.y = -a + Math.PI / 2; wall.add(b); }
        return t => { wall.rotation.y = t * .15; }; },
      // Nihilité : IX, un trou noir avec deux petits yeux blancs
      nihilite: (g, c) => { const H = add(g, new THREE.Group(), 0, .2, 0); add(H, new THREE.Mesh(new THREE.SphereGeometry(.9, 32, 24), new THREE.MeshBasicMaterial({ color: 0x000000 })));
        const disk = add(H, new THREE.Mesh(new THREE.RingGeometry(1.05, 2.3, 96), new THREE.MeshBasicMaterial({ map: tex(256, 4, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#fff"); gr.addColorStop(.3, "#d8d0ff"); gr.addColorStop(1, "rgba(80,60,160,0)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); }), transparent: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })));
        disk.rotation.x = Math.PI / 2 - .3; disk.geometry.attributes.uv.array.forEach((v, i, a) => { if (i % 2 === 0) { const k = i / 2, p = disk.geometry.attributes.position; a[i] = (Math.hypot(p.getX(k), p.getY(k)) - 1.05) / 1.25; } });
        const lens = add(H, new THREE.Mesh(new THREE.TorusGeometry(.98, .05, 8, 80), M(0xffffff, 1.8))); const halo = add(H, sprite(c, 4.5, .25));
        const eyes = [-1, 1].map(s => { const e = add(H, new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), M(0xffffff, 2.5)), s * .22, .12, .88); e.scale.set(1, 1.4, .5); return e; });
        return t => { disk.rotation.z = t * .6; lens.lookAt(H.worldToLocal ? g.localToWorld(V(0, 0, 5)) : V()); const blink = Math.sin(t * .7) > .985; eyes.forEach((e, i) => { e.scale.y = blink ? .15 : 1.4; e.position.x = (i ? 1 : -1) * .22 + Math.sin(t * .5) * .05; }); }; },
      // Harmonie : Xipe, une femme à trois visages et six bras, tout le corps fait de pièces de puzzle
      harmonie: (g, c) => { const cols = [c, 0xffd86b, 0xff9ad5, 0xffffff], piece = (w, h, col) => { const p = new THREE.Group(); add(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, .1), S(col, .4, { roughness: .5 })));
          add(p, new THREE.Mesh(new THREE.CylinderGeometry(w * .16, w * .16, .1, 12), S(col, .4)), w / 2 + w * .1, 0, 0).rotation.x = Math.PI / 2; add(p, new THREE.Mesh(new THREE.CylinderGeometry(w * .16, w * .16, .1, 12), S(col, .4)), 0, h / 2 + w * .1, 0).rotation.x = Math.PI / 2; return p; };
        const pcs = []; let n = 0; for (let y = -1.15; y < .55; y += .2) { const r = .5 - (y + 1.2) * .2 + (y < -.5 ? .06 : 0), cnt = Math.max(5, Math.round(r * 18)); for (let i = 0; i < cnt; i++) { const a = i / cnt * 6.28 + y * 3, p = piece(r * 6.28 / cnt * .92, .18, cols[n++ % 4]); p.position.set(Math.cos(a) * r, y, Math.sin(a) * r); p.rotation.y = -a + Math.PI / 2; g.add(p); pcs.push([p, p.position.clone(), a]); } }
        const head = add(g, new THREE.Group(), 0, .86, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, p = piece(.18, .5, cols[i % 4]); p.position.set(Math.cos(a) * .22, 0, Math.sin(a) * .22); p.rotation.y = -a + Math.PI / 2; head.add(p); }
        const faces = [0, 2.09, 4.19].map(a => { const f = add(head, new THREE.Group()); f.rotation.y = a; add(f, new THREE.Mesh(new THREE.CircleGeometry(.17, 20), S(0xfff3e0, .5)), 0, 0, .3);
          [-1, 1].forEach(s => add(f, new THREE.Mesh(new THREE.SphereGeometry(.025, 8, 6), new THREE.MeshBasicMaterial({ color: 0x2a1030 })), s * .06, .04, .31)); add(f, new THREE.Mesh(new THREE.TorusGeometry(.05, .012, 6, 12, Math.PI), new THREE.MeshBasicMaterial({ color: 0x2a1030 })), 0, -.05, .31).rotation.z = Math.PI; return f; });
        const arms = []; for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), p = add(g, new THREE.Group(), s * .26, .45 - k * .14, 0); for (let j = 0; j < 4; j++) { const q = piece(.1, .2, cols[(i + j) % 4]); q.position.y = -.12 - j * .2; q.rotation.y = Math.PI / 2; p.add(q); } p.userData.base = s * (.6 + k * .7); arms.push(p); }
        return t => { head.rotation.y = t * .35; arms.forEach((p, i) => p.rotation.z = p.userData.base + Math.sin(t * 2 + i) * .3 * (i % 2 ? 1 : -1)); pcs.forEach(([p, o, a], i) => { const k = Math.max(0, Math.sin(t * .8 + i * .07)) * .04; p.position.set(o.x + Math.cos(a) * k, o.y, o.z + Math.sin(a) * k); }); }; },
      // Érudition : Nous, un superordinateur en forme de tête, et seulement la tête
      erudition: (g, c) => { const panel = S(0x1a2a3a, .2, { metalness: .9, roughness: .2 }), Hd = add(g, new THREE.Group(), 0, .3, 0);
        const sk = add(Hd, new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 18, 0, 6.28, 0, 2.2), panel)); sk.scale.set(.85, 1, .95);
        add(Hd, new THREE.Mesh(new THREE.BoxGeometry(.9, .8, .9), panel), 0, -.9, -.1);
        add(Hd, new THREE.Mesh(new THREE.SphereGeometry(1.13, 16, 10, 0, 6.28, 0, 2.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.4), wireframe: true, toneMapped: false, transparent: true, opacity: .5 }))).scale.set(.85, 1, .95);
        const leds = []; for (let i = 0; i < 70; i++) { const ph = R(0, 6.28), th = R(.2, 2), d = V(Math.sin(th) * Math.cos(ph) * .86, Math.cos(th), Math.sin(th) * Math.sin(ph) * .96).multiplyScalar(1.12); const l = add(Hd, new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .05), M(i % 3 ? c : 0xffffff, 1.8)), d.x, d.y, d.z); leds.push(l); }
        const eyes = [-1, 1].map(s => { const e = add(Hd, new THREE.Mesh(new THREE.PlaneGeometry(.38, .14), M(c, 2)), s * .32, .1, .98); e.rotation.y = s * .25; return e; });
        for (let k = 0; k < 4; k++) add(Hd, new THREE.Mesh(new THREE.BoxGeometry(.9, .025, .02), M(c, 1.3)), 0, -.35 - k * .1, .9);
        const cables = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28, cv = new THREE.CatmullRomCurve3([V(Math.cos(a) * .3, -1.2, Math.sin(a) * .3), V(Math.cos(a) * .9, -1.5, Math.sin(a) * .9), V(Math.cos(a) * 1.4, -1.3, Math.sin(a) * 1.4)]); cables.push(add(Hd, new THREE.Mesh(new THREE.TubeGeometry(cv, 10, .04, 5), S(0x0a0a10, .1)))); }
        return t => { Hd.rotation.y = Math.sin(t * .4) * .4; leds.forEach((l, i) => l.visible = Math.sin(t * 5 + i * 7.3) > -.3); eyes.forEach(e => e.scale.y = .6 + .4 * Math.abs(Math.sin(t * 1.7))); }; },
      // Chasse : Lan, un centaure bleu avec un arc et une flèche de lumière
      chasse: (g, c) => { const blue = S(0x2f6aff, .35, { metalness: .4 }), dark = S(0x1a2a6a, .25), C = add(g, new THREE.Group(), 0, -.3, 0);
        add(C, new THREE.Mesh(new THREE.CapsuleGeometry(.38, .9, 6, 12), blue), 0, -.2, 0).rotation.x = Math.PI / 2;
        const legs = []; [[.22, .35], [-.22, .35], [.22, -.45], [-.22, -.45]].forEach(([x, z], i) => { const p = add(C, new THREE.Group(), x, -.35, z); add(p, new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, .8, 6), blue), 0, -.4, 0); add(p, new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .08, 8), dark), 0, -.82, 0); legs.push([p, i]); });
        const tail = add(C, new THREE.Mesh(new THREE.ConeGeometry(.1, .8, 8), dark), 0, -.1, -.85); tail.rotation.x = -2.3;
        const up = add(C, new THREE.Group(), 0, .15, .5); add(up, new THREE.Mesh(new THREE.CapsuleGeometry(.2, .6, 6, 10), blue), 0, .35, 0); add(up, new THREE.Mesh(new THREE.SphereGeometry(.18, 14, 10), blue), 0, .92, 0);
        add(up, new THREE.Mesh(new THREE.ConeGeometry(.2, .5, 10), dark), 0, 1.02, -.12).rotation.x = -2.2;
        const la = add(up, new THREE.Group(), -.22, .55, 0); add(la, new THREE.Mesh(new THREE.CapsuleGeometry(.05, .55, 4, 6), blue), 0, 0, .3).rotation.x = Math.PI / 2;
        const ra = add(up, new THREE.Group(), .22, .55, 0); add(ra, new THREE.Mesh(new THREE.CapsuleGeometry(.05, .4, 4, 6), blue), 0, 0, .1).rotation.x = Math.PI / 2;
        const bow = add(up, new THREE.Mesh(new THREE.TorusGeometry(.6, .03, 6, 30, Math.PI), S(0xbfe0ff, .8, { metalness: .8 })), -.22, .55, .65); bow.rotation.set(0, Math.PI / 2, Math.PI / 2);
        const arrow = add(up, new THREE.Group(), -.1, .55, .4); const sh = add(arrow, new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.2, 6), M(0xe0f4ff, 2.5))); sh.rotation.x = Math.PI / 2; add(arrow, new THREE.Mesh(new THREE.ConeGeometry(.07, .22, 8), M(0xffffff, 3)), 0, 0, .7).rotation.x = Math.PI / 2; add(arrow, sprite(0x9fd8ff, 1.6, .7), 0, 0, .7);
        return t => { legs.forEach(([p, i]) => p.rotation.x = Math.sin(t * 3 + (i % 3 ? Math.PI : 0)) * .25); tail.rotation.y = Math.sin(t * 2) * .3; C.position.y = -.3 + Math.abs(Math.sin(t * 3)) * .06; arrow.scale.z = 1 + .1 * Math.sin(t * 4); }; },
      // Destruction : Nanook, un titan cuirassé, fissuré, la foudre et un croissant de lune
      destruction: (g, c) => { const arm = S(0x2a0e4a, .3, { metalness: .8, roughness: .3 }); const B = body(g, { mat: arm, headMat: S(0x1a0830, .25), spread: .45, w: 1.15 });
        [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) add(g, new THREE.Mesh(new THREE.ConeGeometry(.06, .45, 6), S(0xffd23a, .8)), s * (.22 + k * .09), .55 + k * .02, 0).rotation.z = -s * (.5 + k * .3); });
        for (let i = 0; i < 6; i++) add(g, new THREE.Mesh(new THREE.BoxGeometry(.02, R(.3, .6), .02), M(0xffd23a, 2.4)), R(-.3, .3), R(-1, .4), .3).rotation.z = R(-.6, .6);
        const moon = add(g, new THREE.Mesh(new THREE.TorusGeometry(.55, .06, 8, 30, Math.PI * 1.3), M(0xffe066, 1.7)), 0, .95, -.3); moon.rotation.z = 2.3;
        const fr = []; for (let i = 0; i < 16; i++) { const f = add(g, new THREE.Mesh(new THREE.TetrahedronGeometry(R(.1, .22)), S(i % 2 ? 0xffd23a : 0x9b4bff, .7))); fr.push([f, V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize()]); }
        const bolt = add(g, new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 3, 4), M(0xfff0a0, 3)));
        return t => { const k = 1.2 + .5 * Math.abs(Math.sin(t * .8)); fr.forEach(([f, d], i) => { f.position.copy(d).multiplyScalar(k); f.rotation.set(t + i, t * 1.3, 0); }); bolt.visible = Math.sin(t * 9) > .7; bolt.rotation.z = Math.sin(t * 13); bolt.position.x = Math.sin(t * 5) * .8; }; },
      // Permanence : Long, un dragon dont le corps est un ruban de Möbius infini
      permanence: (g, c) => { const N = 220, gold = S(c, .55, { metalness: .8, roughness: .25, side: THREE.DoubleSide }), pos = [], idx = [], W = .32;
        const P = (u, v) => { const a = u * 6.28, cx = Math.cos(a) * 1.3 / (1 + Math.sin(a) ** 2) * 1.2, cz = Math.sin(a) * Math.cos(a) * 1.3 / (1 + Math.sin(a) ** 2) * 1.2, cy = Math.sin(a * 2) * .25, tw = a / 2, w = v * W * (.6 + .4 * Math.sin(u * Math.PI));
          return V(cx + Math.cos(tw) * w * Math.cos(a), cy + Math.sin(tw) * w, cz + Math.cos(tw) * w * Math.sin(a) * .4); };
        for (let i = 0; i <= N; i++) for (let j = 0; j < 2; j++) { const p = P(i / N, j ? 1 : -1); pos.push(p.x, p.y, p.z); }
        for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
        const R0 = add(g, new THREE.Group(), 0, .3, 0); R0.scale.setScalar(.8); add(R0, new THREE.Mesh(geo, gold));
        const sc = []; for (let i = 0; i < 40; i++) { const s = add(R0, new THREE.Mesh(new THREE.ConeGeometry(.05, .16, 4), S(0xffffff, .5))); sc.push([s, i / 40]); }
        const head = add(R0, new THREE.Group()); add(head, new THREE.Mesh(new THREE.ConeGeometry(.17, .5, 8), gold)).rotation.x = Math.PI / 2;
        [-1, 1].forEach(s => { const h = add(head, new THREE.Mesh(new THREE.ConeGeometry(.035, .4, 6), S(0xffffff, .5)), s * .1, .14, -.15); h.rotation.set(-.9, 0, -s * .3); add(head, new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), M(0xff5a3a, 2.5)), s * .09, .05, .08);
          const wh = add(head, new THREE.Mesh(new THREE.CylinderGeometry(.008, .004, .6, 4), S(0xffffff, .4)), s * .12, -.05, .1); wh.rotation.set(1.2, 0, s * .8); });
        return t => { const u = (t * .05) % 1, p = P(u, 0), q = P((u + .01) % 1, 0); head.position.copy(p); head.lookAt(R0.localToWorld(q.clone())); head.position.y += .05;
          sc.forEach(([s, o]) => { const k = (o + u) % 1, a = P(k, 0); s.position.copy(a); s.position.y += .12; }); R0.rotation.y = t * .15; }; },
      // Découverte : Akivili, un conducteur de train (fantomatique : il est mort), sa lanterne et son rail qui continue
      decouverte: (g, c) => { const uni = new THREE.MeshStandardMaterial({ color: 0x2a3a6a, emissive: c, emissiveIntensity: .25, transparent: true, opacity: .8 }), gold = S(0xffd86b, .5, { metalness: .9 });
        const B = body(g, { mat: uni, headMat: new THREE.MeshStandardMaterial({ color: 0xf2e6d8, emissive: c, emissiveIntensity: .2, transparent: true, opacity: .8 }), spread: .25 });
        add(g, new THREE.Mesh(new THREE.CylinderGeometry(.27, .25, .2, 20), uni), 0, 1.08, 0); const visor = add(g, new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .03, 20, 1, false, -1.2, 2.4), S(0x0a0a10, .1)), 0, .99, .06);
        add(g, new THREE.Mesh(new THREE.BoxGeometry(.12, .06, .02), gold), 0, 1.1, .27);
        for (let i = 0; i < 5; i++) add(g, new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), gold), 0, .3 - i * .22, .3 - i * .02 + (i > 1 ? (i - 1) * .05 : 0));
        const lantern = add(hand(B, 1), new THREE.Group(), 0, -.15, .1); add(lantern, new THREE.Mesh(new THREE.BoxGeometry(.16, .22, .16), glass(0xffe7a0, .6, .9))); add(lantern, sprite(0xffd27a, 1.5, .8));
        const watch = add(hand(B, -1), new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .02, 16), gold), 0, -.05, .05); watch.rotation.x = Math.PI / 2;
        const rail = add(g, new THREE.Mesh(new THREE.TorusGeometry(1.6, .04, 6, 80), S(c, .5)), 0, -1.1, 0); rail.rotation.x = Math.PI / 2;
        const tr = add(g, new THREE.Group()); [0, 1, 2].forEach(k => add(tr, new THREE.Mesh(new THREE.BoxGeometry(.28, .18, .16), S(k ? 0xc84a4a : 0xffffff, .5)), 0, 0, -k * .3));
        return t => { B.r.rotation.z = .25 + .1 * Math.sin(t * 1.5); B.l.rotation.x = -.6; const a = t * .8; tr.position.set(Math.cos(a) * 1.6, -1, Math.sin(a) * 1.6); tr.rotation.y = -a; uni.opacity = .7 + .15 * Math.sin(t * 1.5); }; },
      // Mythe : Mythus, un truc qui se recompose au hasard, dont on se demande ce que c'est
      mythe: (g, c) => { const Wg = add(g, new THREE.Group());
        const geos = [() => new THREE.BoxGeometry(R(.2, .7), R(.2, .7), R(.2, .7)), () => new THREE.SphereGeometry(R(.15, .45), 10, 8), () => new THREE.TorusGeometry(R(.15, .4), R(.04, .12), 8, 16), () => new THREE.ConeGeometry(R(.1, .35), R(.3, .9), 7), () => new THREE.TorusKnotGeometry(R(.15, .3), .06, 40, 6, Math.floor(R(1, 4)), Math.floor(R(2, 6))), () => new THREE.CapsuleGeometry(R(.05, .15), R(.3, .9), 4, 6), () => new THREE.OctahedronGeometry(R(.15, .4))];
        const eye = () => { const e = new THREE.Group(); add(e, new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), M(0xffffff, 1.2))); const p = add(e, new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0x000000 })), 0, 0, .1); e.userData.p = p; return e; };
        const rebuild = () => { Wg.children.slice().forEach(o => Wg.remove(o)); const n = Math.floor(R(7, 15));
          for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geos[Math.floor(R(0, geos.length))](), S(new THREE.Color().setHSL(R(0, 1), R(.5, 1), R(.35, .7)), R(.2, .8), { wireframe: Math.random() < .2 })); m.position.set(R(-1, 1), R(-1.1, 1.1), R(-1, 1)); m.rotation.set(R(0, 6), R(0, 6), R(0, 6)); m.userData.sp = V(R(-3, 3), R(-3, 3), R(-3, 3)); Wg.add(m); }
          for (let i = 0, n2 = Math.floor(R(1, 7)); i < n2; i++) { const e = eye(); e.position.set(R(-1, 1), R(-1, 1.2), R(-.2, 1)); e.scale.setScalar(R(.5, 2)); e.userData.sp = V(0, 0, 0); Wg.add(e); }
          for (let i = 0, n3 = Math.floor(R(0, 5)); i < n3; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, R(.6, 1.4), 5), S(0xffc8a0, .3)); l.position.set(R(-.6, .6), -1.2, R(-.6, .6)); l.userData.sp = V(0, 0, 0); l.userData.leg = R(0, 6); Wg.add(l); } };
        rebuild(); let next = 2.6, last = 0;
        return t => { if (t - last > next) { last = t; next = R(1.6, 3.4); rebuild(); }
          Wg.children.forEach(o => { o.rotation.x += o.userData.sp.x * .01; o.rotation.y += o.userData.sp.y * .01; if (o.userData.p) o.userData.p.position.set(Math.sin(t * 3 + o.position.x * 9) * .05, Math.cos(t * 2.3) * .05, .1); if (o.userData.leg !== undefined) o.rotation.z = Math.sin(t * 6 + o.userData.leg) * .4; });
          Wg.rotation.y = Math.sin(t * 1.9) * 1.5; Wg.scale.set(1 + .15 * Math.sin(t * 2.7), 1 + .15 * Math.sin(t * 3.1), 1); }; },
      // Équilibre : HooH, sans visage ; le corps est exactement moitié blanc, moitié noir
      equilibre: (g, c) => { const W = S(0xf4f4ff, .35, { metalness: .3, side: THREE.DoubleSide }), K = std(0x0b0b10, { metalness: .5, roughness: .3, emissive: 0x15152a, emissiveIntensity: .4, side: THREE.DoubleSide });
        const prof = [[0, 0], [.55, 0], [.42, .6], [.28, 1.3], [.22, 1.72], [0, 1.8]].map(p => new THREE.Vector2(p[0], p[1]));
        [[W, 0], [K, Math.PI]].forEach(([m, st]) => { add(g, new THREE.Mesh(new THREE.LatheGeometry(prof, 12, st, Math.PI), m), 0, -1.2, 0); add(g, new THREE.Mesh(new THREE.SphereGeometry(.26, 18, 14, st, Math.PI), m), 0, .86, 0); });
        add(g, new THREE.Mesh(new THREE.CircleGeometry(.17, 24), new THREE.MeshBasicMaterial({ color: 0x5a5a6a })), 0, .86, .262);
        const arms = [[-1, K], [1, W]].map(([s, m]) => { const p = add(g, new THREE.Group(), s * .27, .46, 0); add(p, new THREE.Mesh(new THREE.CapsuleGeometry(.065, .72, 4, 8), m), 0, -.4, 0); const h = add(p, new THREE.Group(), 0, -.82, 0);
          add(h, new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .5, 4), M(0xffffff, 1.2)), 0, -.25, 0); add(h, new THREE.Mesh(new THREE.CylinderGeometry(.24, .16, .06, 16), s < 0 ? W : K), 0, -.5, 0); return [p, h, s]; });
        const ha = [[W, 0], [K, Math.PI]].map(([m, st]) => add(g, new THREE.Mesh(new THREE.TorusGeometry(.5, .03, 6, 40, Math.PI), m), 0, .9, -.15)); ha[1].rotation.z = Math.PI;
        return t => { const k = Math.sin(t * .9) * .15; arms.forEach(([p, h, s]) => { p.rotation.z = s * 1.57 + k; h.rotation.z = -(s * 1.57 + k); }); ha[0].rotation.z = t * .2; ha[1].rotation.z = t * .2 + Math.PI; if (g.userData.base === undefined) g.userData.base = g.rotation.y; g.rotation.y = g.userData.base + Math.sin(t * .35) * 1.7; }; },
      finalite: (g) => { const cube = add(g, new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), new THREE.MeshStandardMaterial({ color: 0x08080c, metalness: .9, roughness: .2 })));
        [0, 1].forEach(c => { const ch = chain(.95, 16, .12, steel); ch.rotation.z = c ? .8 : -.8; g.add(ch); }); return t => cube.rotation.y = t * .1; }
    };
    VOIES.forEach((v, i) => { const a = i / VOIES.length * 6.28 + Math.PI / 2, g = new THREE.Group(), c = new THREE.Color(v.c);
      const fig = new THREE.Group(); fig.scale.setScalar(2.3); g.add(fig); ANF.push([v, fig]); const up = build[v.id](fig, c.getHex()); if (up) anims.push(t => up(t + i));
      fig.rotation.y = -a - Math.PI / 2; // l'Anord regarde le centre de l'anneau
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.1, .3, 40), std(0x15121f, { metalness: .6, roughness: .3 })));
      const halo = new THREE.Mesh(new THREE.TorusGeometry(3, .05, 6, 70), neon(v.locked ? 0x8888aa : c.getHex(), 1.05)); halo.rotation.x = Math.PI / 2; halo.position.y = .17; g.add(halo);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.8, 2.7, 11, 24, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: v.locked ? .02 : .05, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); beam.position.y = 5.5; g.add(beam);
      addSprite(g, c.getHex(), 10, v.locked ? .08 : .16, 0, 3.4, 0);
      anims.push(t => { fig.position.y = (v.id === "finalite" ? 1.6 : 3.1) + Math.sin(t * .9 + i) * .18; halo.scale.setScalar(1 + .04 * Math.sin(t * 2 + i)); });
      place("voie-" + v.id, g, V(Math.cos(a) * RING, TOPY, Math.sin(a) * RING), 15, 4.5, v.locked ? "🔒 ???" : (v.an ? v.n + " · " + v.an.replace(/ \(.*\)$/, "").replace(/, .*$/, "") : v.n), "voie" + (v.locked ? " lock" : ""), { labelAt: V(0, 8.8, 0), far: 170 }); places["voie-" + v.id].pos.y += 3.6; places["voie-" + v.id].dist = 24; places["voie-" + v.id].beaconS = 3.4; }); }

  /* ===== Le passage scellé vers la Source inconnue (descendeurs) ===== */
  { const G = new THREE.Group(), frame = std(0x2a2438, { metalness: .85, roughness: .3, emissive: 0x3a2a5a, emissiveIntensity: .3 });
    G.add(new THREE.Mesh(new THREE.TorusGeometry(9, 1, 12, 80), frame));
    for (let i = 0; i < 12; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.2, 1.6), frame); const a = i / 12 * 6.28; r.position.set(Math.cos(a) * 9.6, Math.sin(a) * 9.6, 0); r.rotation.z = a; G.add(r);
      const gl = new THREE.Mesh(new THREE.BoxGeometry(.3, .9, .2), neon(0xffe2b0, 1.6)); gl.position.set(Math.cos(a) * 9.6, Math.sin(a) * 9.6, .85); gl.rotation.z = a; G.add(gl); }
    G.add(new THREE.Mesh(new THREE.CircleGeometry(8.2, 64), new THREE.MeshBasicMaterial({ color: 0x050308 })));
    const beyond = addSprite(G, 0xffe9c8, 9, .5, 0, 0, -1.5);
    const cracks = []; for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.06, R(2, 6), .02), neon(0xfff0d0, 2.2)); c.position.set(R(-4, 4), R(-4, 4), .05); c.rotation.z = R(0, 3); G.add(c); cracks.push(c); }
    [.7, -.7, 0].forEach((rz, k) => { const ch = new THREE.Group(); for (let i = -9; i <= 9; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.42, .1, 6, 12), steel); l.position.x = i * .62; l.rotation.y = i % 2 ? Math.PI / 2 : 0; ch.add(l); } ch.rotation.z = rz; ch.position.z = .6 + k * .2; if (k === 2) ch.position.y = -2.5; G.add(ch); });
    const lock = new THREE.Group(); lock.add(new THREE.Mesh(new THREE.BoxGeometry(2, 1.7, .7), std(0x8a7038, { metalness: .9, roughness: .25 }))); const sh = new THREE.Mesh(new THREE.TorusGeometry(.65, .14, 8, 20, Math.PI), steel); sh.position.y = .85; lock.add(sh);
    const kh = new THREE.Mesh(new THREE.CircleGeometry(.18, 12), new THREE.MeshBasicMaterial({ color: 0x000000 })); kh.position.z = .36; lock.add(kh); lock.position.set(0, 0, 1.3); G.add(lock);
    anims.push((t) => { beyond.material.opacity = .35 + .2 * Math.sin(t * 1.4); cracks.forEach((c, i) => c.material.color.setScalar(1.2 + Math.sin(t * 2 + i))); lock.rotation.z = Math.sin(t * .8) * .05; });
    place("passage", G, V(0, TOPY + 18, -RING - 40), 40, 11, "🔒 Passage scellé · Source inconnue", "lock", { far: 400 }); }

  setRoot("inf");
  /* ===== Strate inférieure : 16 mondes sous le grand tout, de moins en moins nombreux vers le bas ===== */
  const BOTY = -82, ROWS = [6, 5, 3, 2], CODEX_AT = [0, 2];
  const worldMat = () => { const c = new THREE.Color().setHSL(R(0, 1), R(.3, .6), R(.4, .6)); return std(c, { roughness: .7, emissive: c, emissiveIntensity: .1 }); };
  { const G = new THREE.Group(), ws = [];
    place("inf", G, V(0, BOTY + 14, 0), 100, 3, "Strate inférieure · 16 mondes", "", { far: 400, labelAt: V(0, 16, 0) });
    ROWS.forEach((n, r) => { const y = BOTY + 12 - r * 13, spread = 13 - r * 1.5;
      for (let k = 0; k < n; k++) { const a = k / n * 6.28 + r * .4, rad = (n - 1) * spread / 2, x = Math.cos(a) * Math.max(rad, 4) * (n > 1 ? 1 : 0), z = Math.sin(a) * Math.max(rad, 4) * (n > 1 ? 1 : 0);
        if (r === CODEX_AT[0] && k === CODEX_AT[1]) {
          const C = new THREE.Group(); const cw = new THREE.Mesh(new THREE.SphereGeometry(2.8, 32, 24), std(0x2a6a9a, { emissive: 0x5ee7ff, emissiveIntensity: .45 })); C.add(cw);
          const cr = new THREE.Mesh(new THREE.TorusGeometry(4, .1, 6, 60), neon(0x5ee7ff, 2)); cr.rotation.x = Math.PI / 2; C.add(cr); const cr2 = new THREE.Mesh(new THREE.TorusGeometry(4.6, .05, 6, 60), neon(0xc9a6ff, 2)); C.add(cr2); addSprite(C, 0x5ee7ff, 14, .35);
          anims.push((t, dt) => { if (!INF.visible) return; cw.rotation.y += dt * .4; cr.rotation.z += dt * .5; cr2.rotation.y += dt * .7; });
          place("codexlink", C, V(x, y, z), 16, 4.6, "Monde du Codex Infinitum ↗", "link", { far: 400 }); continue; }
        const w = new THREE.Mesh(new THREE.SphereGeometry(R(1.2, 4.2) * (1 - r * .12), 28, 20), worldMat()); w.position.set(x, y + R(-1.5, 1.5), z); ROOT.add(w); ws.push(w);
        if (Math.random() < .3) { const rg = new THREE.Mesh(new THREE.RingGeometry(w.geometry.parameters.radius * 1.4, w.geometry.parameters.radius * 2, 40), new THREE.MeshBasicMaterial({ color: 0xbfe7ff, transparent: true, opacity: .35, side: THREE.DoubleSide })); rg.rotation.x = 1.2; w.add(rg); } } });
    anims.push((t, dt) => { if (INF.visible) ws.forEach(w => w.rotation.y += dt * .3); }); }

  setRoot("sup");
  /* ===== Le laboratoire de Lygus : un ruban de Möbius ===== */
  { const G = new THREE.Group(), RR = 4, Wd = 1.1, N = 120, M = 8, pos = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) { const u = i / N * Math.PI * 2; for (let j = 0; j <= M; j++) { const v = (j / M - .5) * 2 * Wd; pos.push((RR + v * Math.cos(u / 2)) * Math.cos(u), v * Math.sin(u / 2), (RR + v * Math.cos(u / 2)) * Math.sin(u)); uv.push(i / N, j / M); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const panel = tex(512, 64, (g, w, h) => { g.fillStyle = "#c9d3e6"; g.fillRect(0, 0, w, h); g.fillStyle = "#11182a"; for (let x = 4; x < w; x += 16) { g.fillRect(x, 8, 10, 14); g.fillRect(x, 42, 10, 14); } g.fillStyle = "#5ee7ff"; g.fillRect(0, 30, w, 4); });
    panel.wrapS = THREE.RepeatWrapping; panel.repeat.set(6, 1);
    const band = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: panel, emissiveMap: panel, emissive: 0x5ee7ff, emissiveIntensity: .35, metalness: .7, roughness: .3, side: THREE.DoubleSide })); G.add(band);
    const arms = []; for (let k = 0; k < 4; k++) { const arm = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, RR * 2, 6), std(0x8a93a8, { metalness: .9 })); arm.rotation.z = Math.PI / 2; arm.rotation.y = k * Math.PI / 4; G.add(arm); arms.push(arm); }
    const hub = new THREE.Mesh(new THREE.IcosahedronGeometry(.7, 0), neon(0x5ee7ff, 1.6)); G.add(hub); addSprite(G, 0x5ee7ff, 8, .3);
    anims.push((t, dt) => { G.rotation.y += dt * .15; hub.rotation.x += dt; panel.offset.x -= dt * .05; });
    { const ei = VOIES.findIndex(v => v.id === "erudition"), ea = ei / VOIES.length * 6.28 + Math.PI / 2 + .22; place("labo", G, V(Math.cos(ea) * (RING + 28), TOPY + 9, Math.sin(ea) * (RING + 28)), 16, 5.5, "Laboratoire de Lygus", "", { far: 200 }); } }

  setRoot("sup");
  /* ===== Le vaisseau d'Elio, près de la voie scellée (strate supérieure) ===== */
  { const fa = (VOIES.length - 1) / VOIES.length * 6.28 + Math.PI / 2, base = V(Math.cos(fa) * (RING + 9), TOPY + 3, Math.sin(fa) * (RING + 9));
    const G = new THREE.Group(), ship = new THREE.Group();
    const hullM = std(0xe6e8ef, { metalness: .7, roughness: .25 }), dark = std(0x23263a, { metalness: .8, roughness: .3 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.5, 2.4, 6, 16), hullM); body.rotation.z = Math.PI / 2; ship.add(body);
    const cock = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 10, 0, 6.28, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x9fe8ff, emissive: 0x5ee7ff, emissiveIntensity: .5, metalness: .2, roughness: .1 })); cock.position.set(.9, .3, 0); ship.add(cock);
    [-1, 1].forEach(sd => { const wing = new THREE.Mesh(new THREE.BoxGeometry(1.4, .08, 1.6), dark); wing.position.set(-.3, -.1, sd * .9); wing.rotation.y = sd * -.35; ship.add(wing);
      const eng = new THREE.Mesh(new THREE.CylinderGeometry(.2, .25, .6, 12), dark); eng.rotation.z = Math.PI / 2; eng.position.set(-1.6, 0, sd * .45); ship.add(eng); addSprite(ship, 0x7fb8ff, 1.4, .9, -2, 0, sd * .45); });
    G.add(ship);
    anims.push((t) => { const a = t * .25; ship.position.set(Math.cos(a) * 3, Math.sin(t) * .4, Math.sin(a) * 3); ship.rotation.y = -a - Math.PI / 2; ship.rotation.z = Math.sin(t * 1.3) * .15; places.elio.pos.copy(G.position).add(ship.position); });
    place("elio", G, base, 12, 1, "Vaisseau d'Elio", "", { far: 160 }); places.elio.moving = true; places.elio.track = ship; }

  setRoot("mid");
  /* ===== Les personnages, à leurs places ===== */
  const persoMarkers = [];
  const marker = (id, parent, local, label, far = 70, cls = "perso") => {
    const g = new THREE.Group(); g.position.copy(local); parent.add(g);
    const dot = new THREE.Mesh(new THREE.OctahedronGeometry(.18), neon(0xffd27a, 2)); g.add(dot); addSprite(g, 0xffd27a, 1.3, .7);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(.8, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.loc = id; g.add(hit); hits.push(hit);
    const d = document.createElement("button"); d.type = "button"; d.className = "clabel " + cls; d.textContent = label; d.addEventListener("click", ev => { ev.stopPropagation(); open(id); });
    const l = new CSS2DObject(d); l.position.y = .55; g.add(l);
    places[id] = { pos: g.getWorldPosition(V(0, 0, 0)), dist: 10, group: g, label: d, far, hover: 0, moving: true, view: viewOf(parent) };
    persoMarkers.push([g, dot, id]); return g; };
  marker("c-lya", places.paradis.group, V(0, 3.6, 0), "Lya", 80);
  marker("c-anna", places.etheree.group, V(3.2, 1, 2.5), "Anna", 200);
  marker("c-ombres", places.celestia.group, V(0, 5, 0), "Les Ombres", 150);
  marker("c-fubuki", places.penacony.group, V(0, 5.2, 0), "Fubuki", 90);
  marker("c-rin", places.terre.body, uvPos(.62, .32, 1.75), "Rin et son équipe", 200);
  marker("c-fleur", places.terre2.body, uvPos(.76, .34, 1.75), "Fleur de Lys", 200);
  marker("chap2", places.terre1.body, uvPos(.2, .36, 1.7), "Ch. II", 200, "chap");
  marker("chap3", places.terre1.body, uvPos(.26, .48, 1.7), "Ch. III", 200, "chap");
  marker("c-skirk", places.abime.group, V(0, 6, 0), "Skirk", 200);
  marker("c-lygus", places.labo.group, V(0, 2.2, 0), "Lygus", 80);
  marker("c-elio", places.elio.track, V(0, 1.2, 0), "Elio", 140);
  marker("c-himeko", places.express.group, V(0, 3.2, 0), "Himeko", 160);
  anims.push(t => persoMarkers.forEach(([g, dot, id], i) => { dot.rotation.y = t * 2 + i; g.getWorldPosition(places[id].pos); }));

  /* ===== Portes vers les cartes de détail, depuis le grand tout ===== */
  marker("view:magixia", places.magixia.group, V(9.5, 4, 0), "🔍 Magixia en détail", 220, "zoom");
  marker("view:hell", places.hell.group, V(-9, -9, 0), "🔍 Suprême Hell en détail", 220, "zoom");
  marker("view:paradis", places.paradis.group, V(-9, 3, 0), "🔍 Paradis en détail", 220, "zoom");
  marker("view:etheree", places["porte-etheree"].group, V(0, 1.6, 0), "🔍 Voir derrière la porte", 60, "zoom");

  /* ===== Carte de l'univers : les 3 strates, vues de loin ===== */
  setRoot("univ");
  { const G = new THREE.Group(); ROOT.add(G);
    const strip = o => { const c = o.clone(true), rm = []; c.traverse(x => { if (x.isCSS2DObject || x.isLine || (x.isMesh && x.material && x.material.visible === false)) rm.push(x); }); rm.forEach(x => x.parent && x.parent.remove(x)); return c; };
    const gate = (view, label, labelAt, hitPos, hitR) => { const hit = new THREE.Mesh(new THREE.SphereGeometry(hitR, 12, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.position.copy(hitPos); hit.userData.loc = "view:" + view; G.add(hit); hits.push(hit);
      const d = document.createElement("button"); d.type = "button"; d.className = "clabel big"; d.textContent = label; d.addEventListener("click", ev => { ev.stopPropagation(); open("view:" + view); });
      const l = new CSS2DObject(d); l.position.copy(labelAt); G.add(l); };
    // la strate du milieu : le plateau (petit, au centre)
    const mid = new THREE.Group(); G.add(mid);
    { const st = std(0x6a4a8a, { roughness: .8 }), gd = std(0xd6b46a, { metalness: .9, roughness: .25, emissive: 0x5a3a08, emissiveIntensity: .4 });
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(14, 14.6, 4, 64, 1, true), st); wall.material.side = THREE.DoubleSide; mid.add(wall);
      [2, -2].forEach(y => { const r = new THREE.Mesh(new THREE.TorusGeometry(14.2, .25, 6, 90), gd); r.rotation.x = Math.PI / 2; r.position.y = y; mid.add(r); });
      for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28, c = new THREE.Mesh(new THREE.OctahedronGeometry(.4), neon(0xb14bff, 1.6)); c.scale.y = 2; c.position.set(Math.cos(a) * 14.5, 0, Math.sin(a) * 14.5); mid.add(c); }
      const glass = new THREE.Mesh(new THREE.CircleGeometry(14, 64), new THREE.MeshBasicMaterial({ color: 0xbfe7ff, transparent: true, opacity: .08, side: THREE.DoubleSide, depthWrite: false })); glass.rotation.x = -Math.PI / 2; glass.position.y = 2; mid.add(glass);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), new THREE.MeshBasicMaterial({ color: 0x140a2a })); floor.rotation.x = -Math.PI / 2; floor.position.y = -2; mid.add(floor);
      const gx = [[0, 0, 4.5, 0xfff0c8, 0x9a5cff], [-8, 4, 2.2, 0x9fe8ff, 0x3a5cff], [7, -6, 2.2, 0xffc08a, 0xff3a3a], [-2, -9, 2.2, 0xd8ffcf, 0x2ad08a]].map(([x, z, r, a, b]) => { const G2 = galaxy(r > 3 ? 1400 : 600, r, a, b); G2.position.set(x, -.4, z); mid.add(G2); return G2; });
      anims.push((t, dt) => { if (UNIV.visible) gx.forEach((G2, i) => G2.rotation.y += dt * (.1 + i * .02)); }); }
    gate("mid", "◇ Le grand tout · strate du milieu", V(0, 4, 0), V(0, 0, 0), 15);
    // la strate supérieure : les Anords, immenses, tout autour du plateau
    const sup = new THREE.Group(); G.add(sup); const AR = 50;
    ANF.forEach(([v, fig], i) => { const a = i / ANF.length * 6.28 + Math.PI / 2, f = strip(fig); f.scale.setScalar(v.id === "finalite" ? 6 : 8.5); f.position.set(Math.cos(a) * AR, v.id === "finalite" ? 6 : 13, Math.sin(a) * AR); f.rotation.y = -a - Math.PI / 2; sup.add(f);
      const c = new THREE.Color(v.c); addSprite(sup, c.getHex(), 22, v.locked ? .04 : .1, Math.cos(a) * AR, 8, Math.sin(a) * AR);
      const pad = new THREE.Mesh(new THREE.TorusGeometry(5, .15, 6, 50), neon(v.locked ? 0x8888aa : c.getHex(), 1.1)); pad.rotation.x = Math.PI / 2; pad.position.set(Math.cos(a) * AR, 2.5, Math.sin(a) * AR); sup.add(pad); });
    // en comparaison, le laboratoire de Lygus et le vaisseau d'Elio sont minuscules
    { const ei = VOIES.findIndex(v => v.id === "erudition"), ea = ei / VOIES.length * 6.28 + Math.PI / 2 + .2, lab = strip(places.labo.group); lab.scale.setScalar(.35); lab.position.set(Math.cos(ea) * (AR + 12), 16, Math.sin(ea) * (AR + 12)); sup.add(lab); addSprite(sup, 0x5ee7ff, 3, .6, lab.position.x, lab.position.y, lab.position.z);
      const fa = (VOIES.length - 1) / VOIES.length * 6.28 + Math.PI / 2 + .12, el = strip(places.elio.track); el.scale.setScalar(.35); el.position.set(Math.cos(fa) * (AR + 11), 14, Math.sin(fa) * (AR + 11)); sup.add(el); addSprite(sup, 0x7fb8ff, 2.5, .7, el.position.x, el.position.y, el.position.z);
      anims.push((t, dt) => { if (!UNIV.visible) return; lab.rotation.y += dt * .3; el.position.y = 14 + Math.sin(t) * .5; }); }
    gate("sup", "⬆ Strate supérieure · les Anords", V(0, 40, -50), V(0, 14, 0), 62);
    // la strate inférieure : 16 mondes sous le plateau, de moins en moins nombreux vers le bas
    const inf = new THREE.Group(); G.add(inf); const ws = [];
    ROWS.forEach((n, r) => { const y = -18 - r * 13, rad = Math.max(4, (n - 1) * (12 - r * 1.5) / 2);
      for (let k = 0; k < n; k++) { const a = k / n * 6.28 + r * .4, x = n > 1 ? Math.cos(a) * rad : 0, z = n > 1 ? Math.sin(a) * rad : 0, isC = r === CODEX_AT[0] && k === CODEX_AT[1];
        const w = new THREE.Mesh(new THREE.SphereGeometry(isC ? 3 : R(1.3, 4.2) * (1 - r * .12), 24, 16), isC ? std(0x2a6a9a, { emissive: 0x5ee7ff, emissiveIntensity: .5 }) : worldMat()); w.position.set(x, y + R(-1, 1), z); inf.add(w); ws.push(w);
        if (isC) { const cr = new THREE.Mesh(new THREE.TorusGeometry(3.2, .08, 6, 50), neon(0x5ee7ff, 2)); cr.rotation.x = Math.PI / 2; w.add(cr); } } });
    gate("inf", "⬇ Strate inférieure · 16 mondes", V(0, -66, 0), V(0, -36, 0), 24);
    anims.push((t, dt) => { if (!UNIV.visible) return; sup.rotation.y += dt * .02; ws.forEach(w => w.rotation.y += dt * .3); mid.position.y = Math.sin(t * .6) * .4; }); }

  /* ===== Carte de détail : Magixia (3D + plate) ===== */
  setRoot("magixia");
  const MAGPINS = [["chap1", .10, .40, "Ch. I", "chap"], ["chap5", .86, .58, "Ch. V", "chap"],
    ["c-bloom", .62, .42, "Bloom"], ["c-ocillia", .64, .45, "Ocillia", "perso", 1], ["c-dragons", .85, .30, "Dragons primordiaux"], ["c-wojira", .12, .66, "Wojïra"], ["c-darcie", .97, .78, "Darcie"],
    ["natlan", NATLAN[0] + .04, NATLAN[1] - .06, "Natlan", "place"], ["c-mavuika", NATLAN[0], NATLAN[1], "Mavuika"],
    ["c-cyrene", .70, .62, "Cyrène"], ["c-cipher", .70, .62, "Cipher", "perso", 1], ["c-yaoguang", .70, .62, "Yao Guang", "perso", 2], ["c-archelino", .45, .25, "Archelino"], ["c-evanescia", .45, .25, "Evanescia", "perso", 1],
    ["c-nanook", .52, .70, "Nanook"], ["view:etheree", .18, .36, "🔒 Porte scellée · dimension éthérée", "lock"], ["failles", NATLAN[0] + .045, NATLAN[1] + .07, "Faille de l'Abîme", "place"]];
  { const RG = 14, G = new THREE.Group(); ROOT.add(G);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(RG, 96, 64), new THREE.MeshStandardMaterial({ map: magTex.map, emissiveMap: magTex.em, emissive: 0xffffff, emissiveIntensity: .55, roughness: .45, metalness: .15 })); G.add(globe);
    const cl = new THREE.Mesh(new THREE.SphereGeometry(RG * 1.015, 64, 48), new THREE.MeshStandardMaterial({ map: magTex.cloudT, transparent: true, opacity: .7, depthWrite: false, roughness: 1 })); G.add(cl);
    G.add(new THREE.Mesh(new THREE.SphereGeometry(RG * 1.08, 48, 32), new THREE.MeshBasicMaterial({ color: 0xff9ad8, transparent: true, opacity: .1, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })));
    MAGPINS.forEach(([id, fx, fy, label, cls = "perso", stack = 0]) => { const p = uvPos(fx, fy, RG), n = p.clone().normalize(); marker(id, globe, p.add(n.multiplyScalar(.4 + stack * 1.1)), label, 400, cls); });
    anims.push((t, dt) => { if (!MAGD.visible) return; globe.rotation.y += dt * .025; cl.rotation.y += dt * .04; }); }

  /* ===== Carte de détail : la Suprême Hell et la Hell Tower (3D + plate) ===== */
  setRoot("hell");
  const CIRCLES = [["Colère", "#ff3030"], ["Gourmandise", "#ff9ad5"], ["Paresse", "#5f7d3a"], ["Orgueil", "#ffd23a"], ["Envie", "#3ff0ff"], ["Avarice", "#85bb65"], ["Luxure", "#3a6bff"]];
  { const G = new THREE.Group(); ROOT.add(G);
    CIRCLES.forEach(([n, c], i) => { const r = 18 - i * 1.5, y = -3 - i * 2.6, ring = new THREE.Group(); ring.position.y = y; G.add(ring);
      ring.add(new THREE.Mesh(new THREE.TorusGeometry(r, .16, 8, 120), neon(c, 1.8)).rotateX(Math.PI / 2));
      ring.add(new THREE.Mesh(new THREE.RingGeometry(r * .6, r, 80), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .14, side: THREE.DoubleSide, depthWrite: false })).rotateX(Math.PI / 2));
      for (let k = 0; k < 16; k++) { const a = k / 16 * 6.28, b = new THREE.Mesh(new THREE.BoxGeometry(.6, R(.6, 2), .6), std(new THREE.Color(c).multiplyScalar(.5), { emissive: c, emissiveIntensity: .4 })); b.position.set(Math.cos(a) * r * .8, .5, Math.sin(a) * r * .8); ring.add(b); }
      const d = document.createElement("button"); d.type = "button"; d.className = "clabel"; d.textContent = (i + 1) + " · " + n; d.style.borderColor = c; d.addEventListener("click", ev => { ev.stopPropagation(); open("hell-c" + (i + 1)); }); const l = new CSS2DObject(d); l.position.set(r, 0, 0); ring.add(l);
      const hh = new THREE.Mesh(new THREE.TorusGeometry(r * .8, r * .22, 6, 40), new THREE.MeshBasicMaterial({ visible: false })); hh.rotation.x = Math.PI / 2; hh.userData.loc = "hell-c" + (i + 1); ring.add(hh); hits.push(hh);
      anims.push((t, dt) => { if (HELLD.visible) ring.rotation.y += dt * (i % 2 ? .05 : -.04); }); });
    G.add(new THREE.Mesh(new THREE.CylinderGeometry(10, 11, .8, 64), std(0x15151c, { metalness: .5 })));
    G.add(new THREE.Mesh(new THREE.TorusGeometry(10.5, .12, 8, 100), neon(0xffffff, 1.6)).rotateX(Math.PI / 2));
    const win = tex(128, 512, (g, w, h) => { g.fillStyle = "#07070b"; g.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 12) for (let x = 6; x < w; x += 12) if (Math.random() < .55) { g.fillStyle = Math.random() < .8 ? "#ffe7a8" : "#9fe8ff"; g.fillRect(x, y, 6, 7); } });
    const wm = []; const wmat = () => { const m = new THREE.MeshStandardMaterial({ color: 0x0b0b12, roughness: .3, metalness: .6, emissiveMap: win, emissive: 0xffffff, emissiveIntensity: 1 }); wm.push(m); return m; };
    const main = new THREE.Mesh(new THREE.BoxGeometry(3.4, 26, 3.4), wmat()); main.position.y = 13.4; G.add(main);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.2, 5, 4), std(0x111118, { metalness: .8 })); spire.position.y = 28.9; spire.rotation.y = Math.PI / 4; G.add(spire);
    const topL = new THREE.Mesh(new THREE.SphereGeometry(.35, 12, 8), neon(0xffffff, 3)); topL.position.y = 31.6; G.add(topL);
    for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28, h = R(8, 14), b = new THREE.Mesh(new THREE.BoxGeometry(1.8, h, 1.8), wmat()); b.position.set(Math.cos(a) * 7, h / 2 + .4, Math.sin(a) * 7); G.add(b);
      const br = new THREE.Mesh(new THREE.BoxGeometry(5.4, .3, .5), new THREE.MeshStandardMaterial({ color: 0x1a1a24, emissive: 0xffffff, emissiveIntensity: .25 })); br.position.set(Math.cos(a) * 4.3, h * .75, Math.sin(a) * 4.3); br.rotation.y = -a; G.add(br); }
    const hl = new THREE.PointLight(0xff4a2a, 40, 60, 1.4); hl.position.y = -6; G.add(hl); addSprite(G, 0xff3a3a, 50, .12, 0, -8, 0);
    OVERLORDS.forEach((pid, k) => { const a = k * .74, x = SEC[pid]; const name = x ? x.title.split(/ [—(]/)[0] : pid; marker("ov:" + pid, G, V(Math.cos(a) * 2.6, 2.4 + k * 1.35, Math.sin(a) * 2.6), name.length > 26 ? name.slice(0, 24) + "…" : name, 400); });
    marker("c-shadow", G, V(0, 33.2, 0), "Shadow · roi des enfers", 400);
    marker("c-overlords", G, V(5, 1.4, 5), "👑 Les Overlords (liste)", 400, "zoom");
    marker("hell-c8", G, V(-9.5, .8, -4), "8 · Cercle du Roi des Enfers", 400, "place");
    anims.push((t, dt) => { if (!HELLD.visible) return; hl.intensity = 34 + 10 * Math.sin(t * 5); wm.forEach((m, i) => m.emissiveIntensity = .85 + .15 * Math.sin(t * 7 + i)); }); }
  /* ===== Carte de détail : le Paradis et ses quatre halos (3D + plate) ===== */
  setRoot("paradis");
  const HALOS = [["par-h1", "1 · L'Intrasseca Oméga", "#fff2c4"], ["par-h2", "2 · « Pas un radis »", "#ffd0f0"], ["par-h3", "3 · Logice", "#cfe6ff"], ["par-h4", "4 · Biout", "#e8ffd8"]];
  { const G = new THREE.Group(); ROOT.add(G);
    HALOS.forEach(([id, n, c], i) => { const y = 24 - i * 7, r = 7 + i * 3.2, H = new THREE.Group(); H.position.y = y; G.add(H);
      H.add(new THREE.Mesh(new THREE.TorusGeometry(r, .22, 10, 140), neon(c, 1.6)).rotateX(Math.PI / 2));
      H.add(new THREE.Mesh(new THREE.CylinderGeometry(r * .92, r * .8, .6, 72), std(0xfffaf0, { emissive: new THREE.Color(c), emissiveIntensity: .25, roughness: .6 })));
      for (let k = 0; k < 14; k++) { const a = R(0, 6.28), rr = R(r * .9, r * 1.1), cl = new THREE.Mesh(new THREE.SphereGeometry(R(.6, 1.3), 12, 8), std(0xffffff, { emissive: 0xfff3d6, emissiveIntensity: .35, roughness: 1 })); cl.position.set(Math.cos(a) * rr, -.6, Math.sin(a) * rr); H.add(cl); }
      if (i === 0) { for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, col = new THREE.Mesh(new THREE.CylinderGeometry(.2, .24, 3, 12), std(0xfffaf0, { emissive: 0xffe9b0, emissiveIntensity: .3 })); col.position.set(Math.cos(a) * 3.4, 1.8, Math.sin(a) * 3.4); H.add(col); }
        const dome = new THREE.Mesh(new THREE.SphereGeometry(3.6, 32, 16, 0, 6.28, 0, Math.PI / 2), std(0xfff6dc, { emissive: 0xffe39a, emissiveIntensity: .45 })); dome.position.y = 3.3; H.add(dome); addSprite(H, 0xfff0c0, 18, .3, 0, 5, 0); }
      if (i === 1) for (let k = 0; k < 18; k++) { const a = k / 18 * 6.28, f = new THREE.Mesh(new THREE.SphereGeometry(.5, 10, 8), std(k % 3 ? 0xffb0e0 : 0x9fe8a0, { emissive: 0xffd0f0, emissiveIntensity: .3 })); f.position.set(Math.cos(a) * r * .6, .6, Math.sin(a) * r * .6); H.add(f); }
      if (i === 2) for (let k = 0; k < 16; k++) { const a = k / 16 * 6.28, h = R(1.5, 4.5), b = new THREE.Mesh(new THREE.BoxGeometry(1, h, 1), std(0xe8f0ff, { emissive: 0xbfd7ff, emissiveIntensity: .35, metalness: .5 })); b.position.set(Math.cos(a) * r * .6, h / 2 + .3, Math.sin(a) * r * .6); H.add(b); }
      if (i === 3) for (let k = 0; k < 22; k++) { const a = R(0, 6.28), rr = R(2, r * .8), w = new THREE.Mesh(new THREE.ConeGeometry(.25, .7, 6), std(0xffffff, { emissive: 0xe8ffd8, emissiveIntensity: .4 })); w.position.set(Math.cos(a) * rr, .7, Math.sin(a) * rr); H.add(w); }
      const d = document.createElement("button"); d.type = "button"; d.className = "clabel"; d.textContent = n; d.style.borderColor = c; d.addEventListener("click", ev => { ev.stopPropagation(); open(id); });
      const l = new CSS2DObject(d); l.position.set(r + 1.5, .8, 0); H.add(l);
      const hit = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 2.4, 24), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.loc = id; H.add(hit); hits.push(hit);
      places[id] = { pos: V(0, y, 0), dist: r * 2.6 + 6, group: H, label: d, far: 400, hover: 0, view: "paradis" };
      anims.push((t, dt) => { if (PARD.visible) H.rotation.y += dt * (i % 2 ? .05 : -.04); }); });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 6, 40, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, opacity: .06, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); beam.position.y = 10; G.add(beam);
    const sp = []; for (let i = 0; i < 60; i++) sp.push(addSprite(G, 0xffe7a0, R(.3, .7), .8, R(-16, 16), R(-2, 30), R(-16, 16)));
    anims.push((t, dt) => { if (!PARD.visible) return; sp.forEach((s, i) => { s.position.y += dt * .8; if (s.position.y > 30) s.position.y = -2; s.material.opacity = .4 + .4 * Math.sin(t * 3 + i); }); }); }
  setRoot("mid");

  /* ===== Vues plates des cartes de détail ===== */
  const flat = document.createElement("div"); flat.className = "cflat"; flat.hidden = true; root.appendChild(flat);
  const buildFlat = v => {
    if (v === "magixia") { const url = magTex.map.image.toDataURL("image/jpeg", .85);
      flat.innerHTML = `<div class="cfmap"><img src="${url}" alt="Carte plate de Magixia">` + MAGPINS.map(([id, fx, fy, label, cls = "perso", stack = 0]) => `<button type="button" class="cfpin ${cls}" data-loc="${id}" style="left:${(fx * 100).toFixed(2)}%;top:calc(${(fy * 100).toFixed(2)}% - ${stack * 22}px)">${label}</button>`).join("") + `</div>`; }
    else if (v === "hell") {
      flat.innerHTML = `<div class="cfhell"><div class="cfband roi"><b>8 · Hell Tower</b><div>` + `<button type="button" class="cfpin perso" data-loc="c-shadow">Shadow · roi des enfers</button>` + OVERLORDS.map(pid => SEC[pid] ? `<button type="button" class="cfpin perso" data-loc="ov:${pid}">${SEC[pid].title}</button>` : "").join("") + `</div></div>`
        + [...CIRCLES].reverse().map(([n, c], i) => `<button type="button" class="cfband" data-loc="hell-c${CIRCLES.length - i}" style="--bc:${c}"><b>${CIRCLES.length - i} · ${n}</b></button>`).join("") + `</div>`;
      flat.querySelector(".cfband.roi b").insertAdjacentHTML("afterend", ` <button type="button" class="cfpin place" data-loc="hell-c8">Le cercle du Roi</button>`); }
    else if (v === "paradis") flat.innerHTML = `<div class="cfhell">` + HALOS.map(([id, n, c]) => `<button type="button" class="cfband" data-loc="${id}" style="--bc:${c}"><b>${n}</b></button>`).join("") + `</div>`;
    flat.querySelectorAll("[data-loc]").forEach(b => b.addEventListener("click", () => open(b.dataset.loc)));
    flat.animate([{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" }); };

  places_ok = id => !!places[id];

  /* ---------- Interaction ---------- */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let downAt = null, hoverId = null, tween = null, selId = null;
  const pick = e => { const r = renderer.domElement.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, camera); const hit = ray.intersectObjects(visHits, false)[0]; return hit ? hit.object.userData.loc : null; };
  const el = renderer.domElement;
  const onDown = e => { downAt = [e.clientX, e.clientY]; tween = null; };
  const onUp = e => { if (!downAt) return; const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); downAt = null; if (moved > 6) return; const id = pick(e); if (id) open(id); };
  const onMove = e => { if (e.pointerType !== "mouse") return; const id = pick(e); if (id !== hoverId) { if (hoverId && places[hoverId] && places[hoverId].label) places[hoverId].label.classList.remove("hover"); hoverId = id; el.style.cursor = id ? "pointer" : "grab"; if (id && places[id] && places[id].label) places[id].label.classList.add("hover"); } };
  el.addEventListener("pointerdown", onDown); el.addEventListener("pointerup", onUp); el.addEventListener("pointermove", onMove);
  const goCam = (toP, toT, d = 1400, follow = null) => { tween = { t0: performance.now(), d, fromP: camera.position.clone(), toP, fromT: controls.target.clone(), toT, follow }; };
  flyTo = id => { const p = places[id]; if (!p) return; const target = p.pos.clone(); const dir = camera.position.clone().sub(controls.target).normalize(); dir.y = Math.max(dir.y, .3); dir.normalize();
    goCam(target.clone().add(dir.multiplyScalar(p.dist)), target, 1300, p.moving ? p : null); sfx("whoosh", 0, .8, .5); };
  // balise de sélection
  const beacon = new THREE.Group(); const bRing = new THREE.Mesh(new THREE.TorusGeometry(1, .05, 6, 60), neon(0xffffff, 2)); bRing.rotation.x = Math.PI / 2; beacon.add(bRing);
  const bRing2 = new THREE.Mesh(new THREE.TorusGeometry(1, .03, 6, 60), neon(0xc9a6ff, 2)); bRing2.rotation.x = Math.PI / 2; beacon.add(bRing2); beacon.visible = false; scene.add(beacon);
  highlight = (id, locked) => { root.querySelectorAll(".clabel.sel").forEach(x => x.classList.remove("sel")); selId = id && places[id] ? id : null; beacon.visible = !!selId;
    if (selId) { if (places[selId].label) places[selId].label.classList.add("sel"); bRing.material.color.set(locked ? 0xff7ac8 : 0xffffff).multiplyScalar(2); } };
  const CR = { univ: ["univ", "Univers"], sup: ["sup", "Strate supérieure"], mid: ["mid", "Le grand tout · Humatas"], inf: ["inf", "Strate inférieure"], emus: ["emus", "Emus · Magixia"], magixia: ["magixia", "Magixia"], hell: ["hell", "Suprême Hell"], paradis: ["paradis", "Paradis"], etheree: ["etheree", "Dimension éthérée"], dim1: ["dim1", "Dimension I"], dim2: ["dim2", "Dimension II"], dim3: ["dim3", "Dimension III"] };
  const VIEWS = {
    univ: { cam: V(0, 74, 185), tgt: V(0, -32, 0), crumb: ["univ"], d: 0 }, sup: { cam: V(0, TOPY + 45, 120), tgt: V(0, TOPY, 0), crumb: ["univ", "sup"], d: 1 },
    mid: { cam: V(0, 72, 108), tgt: V(0, -2, 0), crumb: ["univ", "mid"], d: 1, warp: true }, inf: { cam: V(0, BOTY + 30, 110), tgt: V(0, BOTY - 6, 0), crumb: ["univ", "inf"], d: 1 },
    emus: { cam: V(34, 52, 100), tgt: V(-8, 0, -14), crumb: ["univ", "mid", "emus"], d: 2, warp: true, fog: .0011 },
    magixia: { cam: V(0, 10, 46), tgt: V(0, 0, 0), crumb: ["univ", "mid", "emus", "magixia"], flat: true, d: 3 }, hell: { cam: V(0, 20, 66), tgt: V(0, 8, 0), crumb: ["univ", "mid", "emus", "hell"], flat: true, d: 3 },
    paradis: { cam: V(0, 22, 62), tgt: V(0, 12, 0), crumb: ["univ", "mid", "emus", "paradis"], flat: true, d: 3 }, etheree: { cam: V(0, 7, 48), tgt: V(0, 3, -6), crumb: ["univ", "mid", "emus", "etheree"], d: 3 },
    dim1: { cam: V(34, 42, 84), tgt: V(8, 0, 0), crumb: ["univ", "mid", "emus", "dim1"], d: 3, warp: true }, dim2: { cam: V(34, 42, 84), tgt: V(8, 0, 0), crumb: ["univ", "mid", "emus", "dim2"], d: 3, warp: true }, dim3: { cam: V(34, 42, 84), tgt: V(8, 0, 0), crumb: ["univ", "mid", "emus", "dim3"], d: 3, warp: true }
  };
  for (const id in places) if (!places[id].view) places[id].view = (places[id].group && viewOf(places[id].group)) || "mid";
  const l2d = []; scene.traverse(o => { if (o.isCSS2DObject) l2d.push(o); });
  let curView = null, flatOn = false, visHits = hits;
  const tools = root.querySelector(".ctools"); tools.querySelectorAll(".chome, [data-view]").forEach(b => b.remove());
  const crumbEl = document.createElement("span"); crumbEl.className = "ccrumb"; tools.appendChild(crumbEl);
  const flatBtn = document.createElement("button"); flatBtn.type = "button"; flatBtn.className = "cflatbtn"; tools.appendChild(flatBtn);
  const renderTools = () => { const V0 = VIEWS[curView];
    crumbEl.innerHTML = V0.crumb.map((k, i) => i === V0.crumb.length - 1 ? `<b>${CR[k][1]}</b>` : `<button type="button" data-goview="${k}">${CR[k][1]}</button>`).join('<i>›</i>');
    flatBtn.hidden = !V0.flat; flatBtn.textContent = flatOn ? "🌐 Vue 3D" : "🗺️ Vue plate"; };
  crumbEl.addEventListener("click", e => { const b = e.target.closest("[data-goview]"); if (b) setView(b.dataset.goview); });
  flatBtn.addEventListener("click", () => { flatOn = !flatOn; flat.hidden = !flatOn; root.classList.toggle("flat-on", flatOn); if (flatOn) buildFlat(curView); renderTools(); sfx("card", 0, 1.1); });
  // la traversée : dimensions, étoiles et réalités défilent avant d'arriver
  const warpC = document.createElement("canvas"); warpC.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;display:none"; root.appendChild(warpC);
  let warping = false;
  let covered = false, jump = false;
  const warp = (mid, kind = "mid") => { warping = true;
    const old = () => warp2D(mid); if (!opts.getFx) return old();
    Promise.race([opts.getFx(), new Promise(r => setTimeout(() => r(null), 1500))]).then(async fx => { if (!alive) return; if (!fx) return old();
      const box = document.createElement("div"); box.style.cssText = "position:absolute;inset:0;z-index:4;pointer-events:none;overflow:hidden"; root.appendChild(box); let done = false; const go = () => { covered = false; if (!done) { done = true; mid(); } };
      try { await fx.play("warp", box, { kind, isOver: () => !alive, at: [[.8, () => { covered = !done; }]], onMid: go }); } catch (e) { console.warn(e); } go(); box.remove(); warping = false; }); };
  const warp2D = (mid, dur = 2300) => { warping = true; const W = warpC.width = root.clientWidth || 800, H = warpC.height = root.clientHeight || 600, g = warpC.getContext("2d"), cx = W / 2, cy = H / 2, M = Math.hypot(W, H) / 2;
    warpC.style.display = "block"; warpC.style.opacity = 1; sfx("whoosh", 0, .6, .9); sfx("whoosh", .7, 1.1, .7); sfx("chime", 1.1, 660);
    const st = Array.from({ length: 520 }, () => ({ a: R(0, 6.28), z: R(.02, 1), h: R(180, 320) })), rings = []; let t0 = performance.now(), lastRing = 0, did = false;
    const step = now => { const k = (now - t0) / dur; if (k >= 1) { warpC.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-out" }).onfinish = () => { warpC.style.display = "none"; warping = false; }; return; }
      if (!did && k > .5) { did = true; mid(); }
      const sp = Math.sin(Math.min(1, k * 1.15) * Math.PI);
      g.fillStyle = `rgba(4,2,12,${k < .1 ? k * 6 : .35})`; g.fillRect(0, 0, W, H);
      const hue = 260 + 90 * Math.sin(k * 9);
      if (now - lastRing > 170) { lastRing = now; rings.push({ z: .02, hue: hue + R(-60, 60), sides: [0, 3, 4, 6, 8][Math.floor(R(0, 5))], rot: R(0, 6) }); }
      rings.forEach(r => { r.z *= 1 + .07 + sp * .05; const rad = r.z * M; if (rad > M * 1.6) return; g.save(); g.translate(cx, cy); g.rotate(r.rot + k * 3); g.strokeStyle = `hsla(${r.hue},90%,70%,${Math.min(1, (1.6 - rad / M) * .7)})`; g.lineWidth = 2 + r.z * 8; g.beginPath();
        if (!r.sides) g.arc(0, 0, rad, 0, 7); else for (let i = 0; i <= r.sides; i++) { const a = i / r.sides * 6.28; i ? g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad) : g.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); } g.stroke();
        if (r.sides === 8) { g.globalAlpha = .25; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); g.stroke(); } } g.restore(); });
      st.forEach(s => { const z0 = s.z; s.z *= 1 + .02 + sp * .09; if (s.z > 1.4) { s.z = R(.02, .1); s.a = R(0, 6.28); } const r0 = z0 * M, r1 = s.z * M; g.strokeStyle = `hsla(${(s.h + k * 200) % 360},90%,${70 + s.z * 20}%,${Math.min(1, s.z * 1.4)})`; g.lineWidth = .6 + s.z * 2.4;
        g.beginPath(); g.moveTo(cx + Math.cos(s.a) * r0, cy + Math.sin(s.a) * r0); g.lineTo(cx + Math.cos(s.a) * r1, cy + Math.sin(s.a) * r1); g.stroke(); });
      const fl = Math.max(0, 1 - Math.abs(k - .5) * 9); if (fl > 0) { g.fillStyle = `rgba(255,240,255,${fl * .85})`; g.fillRect(0, 0, W, H); }
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, M * .5); gr.addColorStop(0, `hsla(${hue},100%,85%,${.35 * sp})`); gr.addColorStop(1, "hsla(0,0%,0%,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      requestAnimationFrame(step); };
    requestAnimationFrame(step); };
  const applyView = (v, instant) => { curView = v;
    Object.entries(GROUPS).forEach(([k, g]) => g.visible = k === v);
    l2d.forEach(o => { o.visible = viewOf(o) === v; if (!o.visible) o.element.style.display = "none"; });
    visHits = hits.filter(h => viewOf(h) === v);
    flatOn = false; flat.hidden = true; root.classList.remove("flat-on"); highlight(null);
    const V0 = VIEWS[v]; scene.fog.density = V0.fog || .0028; SKY.visible = SKYV.has(v);
    if (instant) { camera.position.copy(V0.cam); controls.target.copy(V0.tgt); tween = null; } else { goCam(V0.cam.clone(), V0.tgt.clone(), 1500); sfx("whoosh", 0, 1, .6); }
    host.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
    renderTools(); };
  const setView = (v, instant) => { if (!VIEWS[v] || (warping && !jump)) return; if (v === curView && !instant) return;
    const from = curView ? VIEWS[curView].d : 0;
    if (!instant && !jump && VIEWS[v].warp && VIEWS[v].d > from) { warp(() => { applyView(v, true); const V0 = VIEWS[v], far = V0.cam.clone().sub(V0.tgt).multiplyScalar(2.2).add(V0.tgt); camera.position.copy(far); goCam(V0.cam.clone(), V0.tgt.clone(), 1800); }, v); return; }
    applyView(v, instant); };
  setViewRef = setView; curViewRef = () => curView;
  /* Bouton « Explorer la voie du pionnier » : l'Astral Express emmène vers un lieu au hasard */
  if (!document.getElementById("pion-css")) { const st = document.createElement("style"); st.id = "pion-css"; st.textContent = `
.pion { position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); z-index: 3; width: 330px; height: 92px; padding: 0; border: 0; border-radius: 16px; cursor: pointer; overflow: hidden; background: none;
  box-shadow: 0 0 0 1px rgba(216,180,106,.65), 0 0 22px rgba(110,170,255,.35), 0 10px 30px rgba(0,0,0,.6); transition: transform .25s, box-shadow .25s; }
.pion:hover { transform: translateX(-50%) translateY(-3px) scale(1.03); box-shadow: 0 0 0 1px rgba(255,220,150,.9), 0 0 34px rgba(130,190,255,.6), 0 14px 34px rgba(0,0,0,.6); }
.pion:active { transform: translateX(-50%) scale(.98); }
.pion svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.pion .pt { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); width: 150px; text-align: right; font-family: Georgia, "Times New Roman", serif; color: #f6e2b0; line-height: 1.05; text-shadow: 0 0 10px rgba(0,0,0,.9), 0 0 6px rgba(255,210,140,.5); pointer-events: none; }
.pion .pt small { display: block; font-family: var(--ui, sans-serif); font-size: 9px; letter-spacing: .28em; text-transform: uppercase; color: #9fd0ff; margin-bottom: 4px; }
.pion .pt b { font-size: 17px; font-weight: 600; letter-spacing: .02em; }
.pion .flare { animation: pionFlare 2.6s ease-in-out infinite; transform-origin: 112px 22px; } .pion .thr { animation: pionThr 1.1s ease-in-out infinite alternate; }
.pion .trainB { animation: pionBob 3.2s ease-in-out infinite; } .pion:hover .trainB { animation-duration: 1.2s; }
@keyframes pionFlare { 0%,100% { opacity: .7; transform: scaleX(1); } 50% { opacity: 1; transform: scaleX(1.25); } }
@keyframes pionThr { from { opacity: .65; } to { opacity: 1; } }
@keyframes pionBob { 0%,100% { transform: translate(0,0); } 50% { transform: translate(2px,-2px); } }
@media (max-width: 600px) { .pion { width: 270px; height: 78px; } .pion .pt { width: 120px; } .pion .pt b { font-size: 14px; } }`; document.head.appendChild(st); }
  const pion = document.createElement("button"); pion.type = "button"; pion.className = "pion"; pion.title = "Explorer la voie du pionnier : partir vers un lieu au hasard";
  pion.innerHTML = `<svg viewBox="0 0 330 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="pSky" cx="70%" cy="20%" r="90%"><stop offset="0" stop-color="#1d3a78"/><stop offset=".55" stop-color="#0a1838"/><stop offset="1" stop-color="#040814"/></radialGradient>
    <radialGradient id="pPlanet" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#cfe6ff"/><stop offset=".45" stop-color="#5f8fd0"/><stop offset="1" stop-color="#14305e"/></radialGradient>
    <linearGradient id="pBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2c3a"/><stop offset=".5" stop-color="#0d0e16"/><stop offset="1" stop-color="#05060a"/></linearGradient>
    <linearGradient id="pGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset=".5" stop-color="#d6a84e"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
    <radialGradient id="pLamp"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd6c8"/><stop offset="1" stop-color="#ff6a5a" stop-opacity="0"/></radialGradient>
    <radialGradient id="pBlue"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#8fd0ff"/><stop offset="1" stop-color="#2a7bff" stop-opacity="0"/></radialGradient>
    <linearGradient id="pStreak" x1="0" x2="1"><stop offset="0" stop-color="#ff6a7a" stop-opacity="0"/><stop offset=".5" stop-color="#ffd0d8"/><stop offset="1" stop-color="#ff6a7a" stop-opacity="0"/></linearGradient></defs>
  <rect width="330" height="92" fill="url(#pSky)"/>
  <g fill="#fff">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 83) % 330}" cy="${(i * 47) % 92}" r="${i % 5 ? .5 : 1}" opacity="${.3 + (i % 4) * .15}"/>`).join("")}</g>
  <circle cx="300" cy="150" r="125" fill="url(#pPlanet)"/><path d="M175 92 A125 125 0 0 1 330 30" fill="none" stroke="#bfe0ff" stroke-width="2.2" opacity=".55"/>
  <ellipse cx="240" cy="70" rx="60" ry="10" fill="#e8f4ff" opacity=".12"/>
  <g class="trainB">
    <path d="M6 66 L54 52 L118 40 L128 50 L120 62 L60 74 L10 78 Z" fill="url(#pBody)" stroke="url(#pGold)" stroke-width="1.2"/>
    <path d="M20 70 L118 46" stroke="url(#pGold)" stroke-width="1" opacity=".8"/>
    <path d="M40 78 L96 66 L132 74 L150 80 L104 82 L56 84 Z" fill="#0b0c14" stroke="url(#pGold)" stroke-width="1"/>
    <path d="M70 34 L128 22 L146 38 L140 56 L82 66 Z" fill="url(#pBody)" stroke="url(#pGold)" stroke-width="1.3"/>
    <ellipse cx="136" cy="44" rx="15" ry="19" fill="#12131c" stroke="url(#pGold)" stroke-width="2.2" transform="rotate(-12 136 44)"/>
    <ellipse cx="136" cy="44" rx="10.5" ry="13.5" fill="none" stroke="url(#pGold)" stroke-width="1" opacity=".8" transform="rotate(-12 136 44)"/>
    <path d="M128 37 L136 52 L144 35 L139 37 L136 45 L133 38 Z" fill="url(#pGold)"/>
    <path d="M100 30 L124 12 L134 14 L128 26 Z" fill="url(#pBody)" stroke="url(#pGold)" stroke-width="1"/>
    <path d="M118 62 L162 74 L120 70 Z" fill="url(#pGold)" opacity=".85"/><path d="M60 52 L36 40 L70 46 Z" fill="url(#pGold)" opacity=".7"/>
    <path d="M24 60 L62 50 M30 64 L70 54" stroke="#3a3d52" stroke-width="2"/>
    <g class="thr"><circle cx="112" cy="58" r="9" fill="url(#pBlue)"/><circle cx="74" cy="70" r="7" fill="url(#pBlue)"/><circle cx="150" cy="70" r="6" fill="url(#pBlue)"/><circle cx="96" cy="44" r="5" fill="url(#pBlue)"/></g>
    <circle cx="129" cy="18" r="11" fill="url(#pLamp)"/><circle cx="129" cy="18" r="2.6" fill="#fff"/>
    <g class="flare"><rect x="40" y="16.6" width="180" height="2.8" rx="1.4" fill="url(#pStreak)" transform="rotate(-4 129 18)"/></g>
  </g>
  <rect width="330" height="92" fill="none" stroke="#d6b46a" stroke-opacity=".35" stroke-width="2" rx="16"/></svg>
  <span class="pt"><small>Astral Express</small><b>Explorer la voie du pionnier</b></span>`;
  root.appendChild(pion);
  pion.addEventListener("click", ev => { ev.stopPropagation(); if (warping) return;
    const pool = Object.keys(places).filter(id => !id.startsWith("view:") && LOC[id] && !LOC[id].locked && id !== pion.last);
    const id = pool[Math.floor(Math.random() * pool.length)]; pion.last = id; sfx("chime", 0, 523); sfx("chime", .12, 784);
    pion.animate([{ filter: "brightness(1)" }, { filter: "brightness(1.8)" }, { filter: "brightness(1)" }], { duration: 600 });
    warp(() => { jump = true; try { open(id); } finally { jump = false; } }, "pion"); });

  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h); labels.setSize(w, h); composer.setSize(w, h); bloom.setSize(w / 2, h / 2); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  let raf = 0, last = performance.now(), alive = true;
  // arrivée : la caméra descend depuis la strate supérieure, passe les Anords et se pose au-dessus de la table
  setView("univ", true);
  camera.position.set(0, 220, 420); controls.target.set(0, 0, 0);
  tween = { t0: performance.now(), d: 3200, fromP: V(0, 220, 420), toP: VIEWS.univ.cam.clone(), fromT: V(0, 0, 0), toT: VIEWS.univ.tgt.clone() };
  const tmpW = V(0, 0, 0);
  const frame = now => { if (!alive) return; raf = requestAnimationFrame(frame); const dt = Math.max(0, Math.min(.05, (now - last) / 1000)), t = now / 1000; last = now;
    anims.forEach(f => f(t, dt));
    if (tween) { const k = Math.min(1, (now - tween.t0) / tween.d), e = ease(k); if (tween.follow) { tween.toT.copy(tween.follow.pos); tween.toP.copy(tween.follow.pos).add(V(9, 6, 9)); }
      camera.position.lerpVectors(tween.fromP, tween.toP, e); controls.target.lerpVectors(tween.fromT, tween.toT, e); if (k >= 1) tween = null; }
    if (selId) { const p = places[selId]; beacon.position.copy(p.pos); const s = (p.beaconS || Math.max(2.5, p.dist * .32)) * (1 + .08 * Math.sin(t * 3)); bRing.scale.setScalar(s); bRing2.scale.setScalar(s * (1 + ((t * .8) % 1) * .6)); bRing2.material.opacity = 1; beacon.rotation.y = t * .5; }
    for (const id in places) { const p = places[id]; if (!p.label) continue; const d = camera.position.distanceTo(p.pos); const o = d < p.far ? 1 : Math.max(0, 1 - (d - p.far) / 60); if (p._o !== o) { p.label.style.opacity = o; p.label.style.pointerEvents = o < .2 ? "none" : ""; p._o = o; } }
    SKY.position.copy(camera.position); controls.update(); if (!covered) composer.render(); labels.render(scene, camera); };
  loading.remove(); raf = requestAnimationFrame(frame);
  return { dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); el.removeEventListener("pointerdown", onDown); el.removeEventListener("pointerup", onUp); el.removeEventListener("pointermove", onMove); document.body.classList.remove("carte-panel");
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); renderer.dispose(); } };
}
