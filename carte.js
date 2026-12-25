/* Carte 3D du grand tout — Fybilis Requiem (d'après le Codex de l'univers, mis à jour le 24 déc. 2026) */

const T0 = '<span class="t0" title="Vient du Tome 0">T0</span>';
const tbl = (head, rows) => `<div class="ctbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const ul = items => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
const sw = c => `<span class="csw" style="background:${c}"></span>`;
const LOCKED_HTML = `<div class="locked cl-lock"><div class="cl-pad">🔒</div><p class="lock-k">Avant-première · Premium</p><p class="lock-t">Il faut payer le premium pour y accéder.</p><button type="button" class="pay">Payer le premium</button><p class="paymsg" role="status"></p></div>`;

/* ---------- Fiches ---------- */
const VOIES = [
  { id: "propagation", n: "Propagation", c: "#9cff6b", fx: "Magie de zone : étendre un sort.", more: ul(["Ses parasites ne craignent qu'une arme : la flamme pourpre du Glamoth."]) },
  { id: "ordre", n: "Ordre", c: "#cfe3ff", fx: "Magie de contrôle." },
  { id: "beaute", n: "Beauté", c: "#ff9ad5", fx: "Magie des plantes et de la nature." },
  { id: "voracite", n: "Voracité", c: "#9b5cff", fx: "Aspiration et absorption de magie.", an: "Ouroboros",
    more: ul(["Ouroboros est à la fois l'Anord de la Voracité et le Léviathan né de cette voracité : le serpent qui se mord la queue.", "Il a été scellé par Aha et Qlipoth. Chaque planète en garde un fragment.", "Même Nous et Idrila ignorent son existence.", "Créatures : les Léviathans, dévoreurs de systèmes solaires.", "Rival : Long (Permanence).", "Née de la scission de la Dévorance, une ancienne voie, avec la Nihilité."]) },
  { id: "allegresse", n: "Allégresse", c: "#ffcf3a", fx: "Magie chaotique et imprévisible.", an: "Aha",
    more: `<p>Aha a 4 personnalités, qui forment ensemble sa forme chaotique. En désaccord, Aha se divise en 4. HooH a voulu la fixer sur un masque et y a perdu son visage. Ses 5 factions se disputent le vrai Aha.</p>`
      + tbl(["Personnalité", "Masque", "Portrait"], [["Nihilux", "Comique", "Dessinatrice de BD fauchée et endettée ; le plus gros fragment"], ["Mélanine", "Colérique", "Femme ultra riche qui s'ennuie"], ["Marukata", "Tragique", "Actrice en deuil dont les pleurs inondent les galaxies"], ["Buer", "Horrifique", "Petite fille craintive ; ses cris vaporisent des univers quand elle invoque l'Allégresse"]])
      + ul(["Voie de la finalité : le chaos envahit les manalignes et détruit tout, lui compris.", "Rival : HooH (Équilibre)."]) },
  { id: "souvenir", n: "Souvenir", c: "#bfeaff", fx: "Magie de glace : conservation et fixation de la mémoire.", more: ul(["Voie de la finalité : tout est oublié, donc tout cesse d'exister."]) },
  { id: "abondance", n: "Abondance", c: "#7dffb0", fx: "Magie de vie et de régénération.", an: `Yaoshi (Nethera en ${T0})`,
    more: ul(["Créatures : zombies et vampires.", "L'Alliance Xianzhou a été fondée pour chasser ses Abominations.", `Culte : Sanctus Medicus ${T0}.`]) },
  { id: "preservation", n: "Préservation", c: "#ffb347", fx: "Magie de la terre et de la protection.", an: "Qlipoth, le Seigneur de l'Ambre", more: ul(["La CPI lui est liée.", "A scellé Ouroboros avec Aha."]) },
  { id: "nihilite", n: "Nihilité", c: "#e8e8ff", fx: "Magie quantique et magie de la mort.", an: "IX", more: ul(["Ne crée aucune créature.", "Ses malédictions peuvent empêcher de récupérer une âme.", "Née de la scission de la Dévorance, avec la Voracité."]) },
  { id: "harmonie", n: "Harmonie", c: "#ff7ad9", fx: "Magie musicale et magie liée à l'argent.", more: ul(["Voie de la finalité : toute l'énergie se concentre puis explose, et la magie disparaît."]) },
  { id: "erudition", n: "Érudition", c: "#5ee7ff", fx: "Renforcement cognitif et planification.", an: "Nous",
    more: ul(["L'ennemi de Nous est Nanook, IX ou Mythus selon la situation.", "Lygus (Zandik), créateur de Nous, veut le faire dévier, notamment en réveillant Ouroboros."]) },
  { id: "chasse", n: "Chasse", c: "#5dff8a", fx: "Pistage et auto-guidage.", an: "Lan", more: ul(["Le cristal Xuling transmet ses ordres à l'Alliance Xianzhou.", "Les Foxiens sont liés à la Chasse."]) },
  { id: "destruction", n: "Destruction", c: "#ff3b3b", fx: "Destruction, foudre, magie lunaire et malédictions.", an: "Nanook",
    more: ul(["Ne crée aucune créature.", "Voie de la finalité : anéantissement direct.", "Ses malédictions peuvent empêcher de récupérer une âme."]) },
  { id: "permanence", n: "Permanence", c: "#ffd86b", fx: "Éternité : l'immortalité des dragons, rendre n'importe quoi éternel.", an: "Long",
    more: ul(["Rival : Ouroboros (Voracité).", "Bien plus tard, la queue de Long sera coupée, en contradiction directe avec la permanence et l'infini : Long et la Permanence mourront (chute primordiale).", "Juste après, une nouvelle voie émergera : l'Éternité. Les dragons ne deviendront donc pas mortels."]) },
  { id: "decouverte", n: "Découverte", c: "#ffc27a", fx: "L'Astral Express, qui relie les mondes.", an: "Akivili (mort)",
    more: ul(["Akivili est mort parce qu'il a atteint la fin de son voyage (chute mentale), mais le voyage de sa voie continue."]) },
  { id: "mythe", n: "Mythe", c: "#c58bff", fx: "Illusions et mystères.", an: "Mythus", more: ul(["Ses adeptes, l'Enigmata, ont décimé la Société des génies."]) },
  { id: "equilibre", n: "Équilibre", c: "#ffffff", fx: "Équilibre de l'univers.", an: "HooH", more: ul(["Rival : Aha (Allégresse).", "A voulu fixer Aha sur un masque et y a perdu son visage."]) },
  { id: "glamoth", n: "Glamoth", c: "#b14bff", fx: "Flamme pourpre, seule arme contre les parasites de la Propagation." },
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
    h: "<p>Une dimension dont le créateur reste un mystère. L'énergie qu'elle renferme équivaut à 200 dieux moyens.</p><p>Sa gardienne n'a pas de nom : six bras, un corps violet couvert de galaxies et des yeux blancs.</p>"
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
  limbes: { t: "Les Limbes", k: T0,
    h: "<p>Hors des Sanctus, les Limbes abritent les tombeaux des Vindictis morts.</p><p>Des tombeaux naissent les Chasseurs de Mort, détruits pour de bon seulement avec l'arme du tombeau.</p>" },
  source: { t: "Le Léviathan et la Source inconnue", k: "Aux confins",
    h: ul(["Le Léviathan s'appelait Nokze. Il a été tué par Maël, le premier descendeur, qui a lui aussi péri dans ce combat.", "Les descendeurs ne sont pas nés de la carcasse du Léviathan et échappent à beaucoup de règles. Il en existe d'autres.",
      "La Source inconnue est une source d'énergie qui daterait de la mort du Léviathan, extrêmement lointaine.", "Premier, l'une des deux moitiés d'un ancien descendeur, a disparu pour tenter de l'atteindre, avec l'aide (à contre-cœur) de plusieurs Anords. Il incarne la différence, refuse de refusionner et est prêt à mourir dans la Source.", "S'il y mourait, toute son énergie fusionnerait avec elle, et son autre moitié, enfermée (🔒), ne récupérerait jamais ses pleins pouvoirs."]) },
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
      + ul(["Chute mentale : l'Anord meurt, mais sa voie n'implose pas forcément.", "Chute primordiale : la voie meurt avec l'Anord.", "La plupart des espèces magiques connaissent les voies.", "Il existe aussi des voies non répertoriées. La Dévorance, ancienne voie, s'est scindée en Voracité et Nihilité.", "Chaque voie crée des créatures, sauf la Destruction et la Nihilité.", "Rivalités connues : HooH contre Aha, Long contre Ouroboros ; l'ennemi de Nous est Nanook, IX ou Mythus selon la situation."])
      + "<h4>Les 4 voies de la finalité, menées à terme</h4>" + ul(["Destruction : anéantissement direct.", "Harmonie : toute l'énergie se concentre puis explose, et la magie disparaît.", "Souvenir : tout est oublié, donc tout cesse d'exister.", "Allégresse : le chaos envahit les manalignes et détruit tout, lui compris."])
      + "<p>Touche une voie sur l'anneau pour voir sa fiche.</p>" },
  sup: { t: "La strate supérieure", k: "Au-dessus de la table",
    h: "<p>L'univers est un seul univers en 3 strates. En haut vivent des êtres jamais introduits, qui n'interviennent pas : ils casseraient l'échelle de puissance.</p><p>C'est aussi à ce niveau que se tiennent les Anords, au-dessus de tout ce qu'ils ont créé.</p><p>On passe d'une strate à l'autre en descendant… ou en montant énormément.</p>" },
  inf: { t: "La strate inférieure", k: "16 mondes, sous la table",
    h: "<p>En bas du grand tout s'étendent 16 mondes, dont celui du Codex Infinitum.</p><p>On y passe en descendant depuis le grand tout. Le grand tout, au milieu, est l'univers de Fybilis Requiem : ici, tout ce qu'il contient est rangé sous le verre de la table.</p><p><a href=\"https://grandpatronluigi.github.io/carte.html\" target=\"_blank\" rel=\"noopener\">Ouvrir la carte du monde du Codex Infinitum ↗</a></p>" },
  codexlink: { t: "Monde du Codex Infinitum ↗", link: "https://grandpatronluigi.github.io/carte.html" },
  humatas: { t: "Les Humatas", k: `Au-dessus · ${T0}`,
    h: ul(["4 Humatas connues : Emus, Aera, Fuego, Vera, chacune avec 10 à 1 000 Etheros.", "1 Etheros = 1 million de Fractus ; 1 Fractus = 1 milliard d'univers.", "Emus compte 16 Grands restants sur 50.", "Elvegia, l'Etheros principal, est lié à Rook, Lumina et Luna.", "Lumina est une cité de paix au centre d'Emus.", "Herta Sublime Production fournit tout Emus."]) }
};
VOIES.forEach(v => { LOC["voie-" + v.id] = v.locked ? { t: "Voie scellée", k: "Une voie à part", locked: true }
  : { t: "Voie : " + v.n, k: v.an ? "Anord : " + v.an : "Anord inconnu", h: `<p class="cfx" style="--vc:${v.c}">${v.fx}</p>` + (v.more || "") }; });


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
  humatas: [["fybilis-t0-p1", "Les Humatas et la création"], ["fybilis-t0-p6", "Les seize Grands et leurs Etheros"], ["fybilis-t0-p3", "La Guerre des 50 et les Fractus"]],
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
  magixia: T0P([4, 29, 35]), hell: T0P([40, 36, 5]), paradis: T0P([41, 5]), humatas: T0P([1, 2, 3, 6]),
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
  ["c-anna", "Anna", ["fybilis-perso-anna"], "Dimension éthérée"], ["c-darcie", "Darcie", ["persos-darcie"], "Magixia · face cachée"], ["c-lygus", "Lygus", ["persos-lygus"], "Laboratoire de Möbius"],
  ["c-ombres", "Les Ombres", ["persos-ombres"], "Célestia"], ["c-dragons", "Dragons primordiaux", ["persos-dragons"], "Magixia"], ["c-rin", "Rin et son équipe", ["persos-rin"], "Terre"],
  ["c-elio", "Elio", ["persos-elio"], "Son vaisseau, près de la voie scellée"], ["c-himeko", "Himeko", ["persos-himeko"], "Astral Express"],
  ["c-wojira", "Wojïra", ["persos-leviathans"], "Magixia · les océans"], ["c-skirk", "Skirk", ["persos-leviathans"], "L'Abîme"], ["c-fleur", "Fleur de Lys", ["persos-leviathans"], "L'autre Terre · Wulling"],
  ["c-mavuika", "Mavuika", ["persos-mavuika"], "Natlan, sur Magixia"], ["c-cyrene", "Cyrène", ["persos-cyrene"], "Magixia"], ["c-cipher", "Cipher", ["persos-cipher"], "Magixia"], ["c-yaoguang", "Yao Guang", ["persos-yaoguang"], "Magixia"],
  ["c-archelino", "Archelino", ["persos-archelino"], "Magixia"], ["c-evanescia", "Evanescia", ["persos-evanescia"], "Magixia"], ["c-nanook", "Nanook", ["persos-nanook"], "Voie de la Destruction"]
];
CHARS.forEach(([id, n, secs, where]) => { LOC[id] = { t: n, k: "Personnage · " + where, secs }; });
const OVERLORDS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map(n => "fybilis-t0-p" + n);
LOC["c-overlords"] = { t: "Les Overlords", k: "Hell Tower · Tome 0", overlords: true };
Object.assign(LOC, {
  terre: { t: "La Terre", k: "Petite planète", h: "<p>Une planète Terre, bien plus petite que Magixia.</p><p>Rin Toshaka et son équipe s'y trouvent.</p>" },
  terre2: { t: "L'autre Terre", k: "Wulling", h: "<p>Une autre Terre, où un pays appelé <b>Wulling</b> a pris la place de la Chine et empiète un peu sur ses voisins.</p><p>Fleur de Lys, le Léviathan de l'espoir, s'y trouve.</p>" },
  abime: { t: "L'Abîme", k: "Une faille violette", h: "<p>Une faille violette ouverte dans le grand tout : l'Abîme.</p><p>Skirk, le Léviathan de l'Abîme, s'y trouve.</p>" },
  labo: { t: "Le laboratoire de Lygus", k: "Ruban de Möbius", h: "<p>Un laboratoire spatial en forme de ruban de Möbius : un anneau qui n'a qu'une seule face. C'est là que se trouve Lygus.</p>" },
  elio: { t: "Le vaisseau d'Elio", k: "Strate supérieure", h: "<p>Un vaisseau spatial qui croise non loin de la voie scellée.</p><p>Elio s'y trouve.</p>" },
  natlan: { t: "Natlan", k: "Un pays de Magixia", h: "<p>Un pays de Magixia, pas très grand, qui ressemble un peu à l'Afrique quand on le voit depuis l'espace.</p><p>Mavuika s'y trouve.</p>" }
});

const LEGEND = [
  ["Sous le verre : le grand tout", ["magixia", "paradis", "hell", "mort", "celestia", "prison", "etheree", "ombre", "limbes", "xianzhou", "express", "manalignes", "source"]],
  ["Autres lieux", ["natlan", "terre", "terre2", "abime", "labo", "elio"]],
  ["Le tome 1 sur la carte", ["chap1", "chap2", "chap3", "chap5", "penacony", "chap4"]],
  ["Les strates", ["sup", "inf", "codexlink", "humatas"]]
];
const CODEX_URL = "https://grandpatronluigi.github.io/carte.html";

/* ---------- Scène ---------- */
export async function initCarte(root, opts = {}) {
  const SFX = opts.SFX || {};
  const SEC = {}; try { Object.values(opts.DATA).forEach(u => u.groups.forEach(g => g.sections.forEach(x => SEC[x.id] = x))); } catch (e) {}
  const T0SEC = {}; try { (opts.DATA.fybilis.groups.find(g => g.id === "fybilis-tome-0") || opts.DATA.fybilis.groups[0]).sections.forEach(x => T0SEC[x.id] = x); } catch (e) {}
  const sfx = (fn, ...a) => { try { SFX[fn] && SFX[fn](...a); } catch (e) {} };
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
  const anims = [], hits = [];
  // plusieurs cartes : l'univers, les 3 strates, et des cartes de détail
  const UNIV = new THREE.Group(), SUP = new THREE.Group(), MID = new THREE.Group(), INF = new THREE.Group(), MAGD = new THREE.Group(), HELLD = new THREE.Group();
  const GROUPS = { univ: UNIV, sup: SUP, mid: MID, inf: INF, magixia: MAGD, hell: HELLD };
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

  /* ===== Ciel lointain ===== */
  { const N = 3500, p = new Float32Array(N * 3), c = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = R(-1, 1), a = R(0, 6.28), r = R(500, 900), s = Math.sqrt(1 - u * u); p.set([r * s * Math.cos(a), r * u, r * s * Math.sin(a)], i * 3);
      const k = R(.5, 1.4), pal = [[1, 1, 1], [.6, .9, 1], [1, .7, .95], [.9, .8, 1]][i % 4]; c.set(pal.map(v => v * k), i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2, vertexColors: true, fog: false, toneMapped: false }))); }

  /* ===== La table : le grand tout est rangé sous un plateau de verre ===== */
  const TW = 64, TD = 46, FLOOR = -27, GLASS = 25;
  { const T = new THREE.Group(); ROOT.add(T);
    const gold = std(0xd6b46a, { metalness: .95, roughness: .22, emissive: 0x5a3a08, emissiveIntensity: .35 });
    const wood = std(0x1a1020, { metalness: .3, roughness: .45 });
    // fond : un plateau de velours cosmique gravé
    const floorTex = tex(1024, 768, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * .7); gr.addColorStop(0, "#1d1538"); gr.addColorStop(1, "#07050f"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(201,166,255,.25)"; g.lineWidth = 1.4; for (let r = 60; r < 520; r += 46) { g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.stroke(); }
      g.strokeStyle = "rgba(255,215,140,.18)"; for (let k = 0; k < 24; k++) { const a = k / 24 * 6.28; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 60, h / 2 + Math.sin(a) * 60); g.lineTo(w / 2 + Math.cos(a) * 520, h / 2 + Math.sin(a) * 520); g.stroke(); }
      g.fillStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 600; i++) g.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
      g.font = "22px serif"; g.fillStyle = "rgba(201,166,255,.35)"; const runes = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ"; for (let k = 0; k < 48; k++) { const a = k / 48 * 6.28; g.fillText(runes[k % runes.length], w / 2 + Math.cos(a) * 470 - 8, h / 2 + Math.sin(a) * 470 + 8); } });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(TW * 2, TD * 2), new THREE.MeshStandardMaterial({ map: floorTex, roughness: .9, emissiveMap: floorTex, emissive: 0xffffff, emissiveIntensity: .35 })); floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR; T.add(floor);
    // caisson
    const slab = new THREE.Mesh(new THREE.BoxGeometry(TW * 2 + 4, 3, TD * 2 + 4), wood); slab.position.y = FLOOR - 1.6; T.add(slab);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(TW * 2 + 4.4, .5, TD * 2 + 4.4), gold); trim.position.y = FLOOR - .1; T.add(trim);
    // vitres latérales fumées
    const side = new THREE.MeshStandardMaterial({ color: 0x6a4bb0, transparent: true, opacity: .08, roughness: .05, metalness: .9, side: THREE.DoubleSide, depthWrite: false });
    [[0, 0, TD, TW * 2, 0], [0, 0, -TD, TW * 2, 0], [TW, 0, 0, TD * 2, Math.PI / 2], [-TW, 0, 0, TD * 2, Math.PI / 2]].forEach(([x, , z, w, ry]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, GLASS - FLOOR), side); m.position.set(x, (GLASS + FLOOR) / 2, z); m.rotation.y = ry; T.add(m); });
    // plateau de verre
    const glass = new THREE.Mesh(new THREE.BoxGeometry(TW * 2, .5, TD * 2), new THREE.MeshStandardMaterial({ color: 0xbfe7ff, transparent: true, opacity: .1, roughness: .02, metalness: .9, depthWrite: false })); glass.position.y = GLASS; T.add(glass);
    const shineTex = tex(512, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.45, "rgba(255,255,255,0)"); gr.addColorStop(.5, "rgba(255,255,255,.9)"); gr.addColorStop(.55, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    shineTex.wrapS = THREE.RepeatWrapping;
    const shine = new THREE.Mesh(new THREE.PlaneGeometry(TW * 2, TD * 2), new THREE.MeshBasicMaterial({ map: shineTex, transparent: true, opacity: .18, depthWrite: false, blending: THREE.AdditiveBlending })); shine.rotation.x = -Math.PI / 2; shine.rotation.z = .5; shine.position.y = GLASS + .3; T.add(shine);
    // cadre doré
    const rail = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), gold); m.position.set(x, y, z); T.add(m); };
    [GLASS + .2, FLOOR + .4].forEach(y => { rail(TW * 2 + 2, 1, 1.2, 0, y, TD + .6); rail(TW * 2 + 2, 1, 1.2, 0, y, -TD - .6); rail(1.2, 1, TD * 2 + 2, TW + .6, y, 0); rail(1.2, 1, TD * 2 + 2, -TW - .6, y, 0); });
    const gems = [];
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => { rail(1.4, GLASS - FLOOR, 1.4, sx * (TW + .6), (GLASS + FLOOR) / 2, sz * (TD + .6));
      const fin = new THREE.Mesh(new THREE.OctahedronGeometry(1.3), neon(0xc9a6ff, 1.8)); fin.position.set(sx * (TW + .6), GLASS + 2.2, sz * (TD + .6)); T.add(fin); gems.push(fin);
      const prof = [V(1.6, 0, 0), V(2.4, -2, 0), V(1.2, -6, 0), V(1.8, -12, 0), V(1, -22, 0), V(1.4, -32, 0), V(2.6, -38, 0), V(2.2, -40, 0), V(0, -40, 0)].map(p => new THREE.Vector2(p.x, p.y));
      const leg = new THREE.Mesh(new THREE.LatheGeometry(prof, 20), gold); leg.position.set(sx * (TW - 2), FLOOR - 3, sz * (TD - 2)); T.add(leg); });
    // poussière d'étoiles dans la vitrine
    const N = 1600, p = new Float32Array(N * 3); for (let i = 0; i < N; i++) p.set([R(-TW, TW), R(FLOOR, GLASS), R(-TD, TD)], i * 3);
    const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.BufferAttribute(p, 3)); const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .22, color: 0xd9ccff, transparent: true, opacity: .7, depthWrite: false })); T.add(dust);
    anims.push((t, dt) => { shineTex.offset.x = (t * .08) % 1; gems.forEach((g, i) => { g.rotation.y = t + i; g.position.y = GLASS + 2.2 + Math.sin(t * 1.4 + i) * .3; }); dust.rotation.y = Math.sin(t * .05) * .02; }); }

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
    anims.push((t, dt) => { planet.rotation.y += dt * .05; clouds.rotation.y += dt * .075; pm.emissiveIntensity = .6 + .15 * Math.sin(t * 1.7); moons.forEach(([o, s]) => o.rotation.y += dt * s); });
    place("magixia", G, MAG, 36, 7, "Magixia", "big");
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
    place("celestia", G, V(40, 6, -18), 28, 9, "Célestia");
    const P = new THREE.Group();
    const cage = new THREE.Mesh(new THREE.OctahedronGeometry(2.2), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, toneMapped: false })); P.add(cage);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.1), new THREE.MeshStandardMaterial({ color: 0x15121f, emissive: 0x6b4bff, emissiveIntensity: .6, metalness: .8, roughness: .2 })); P.add(inner);
    const chs = [0, 1, 2].map(c => { const ch = chain(2.7, 22, .21, steel); ch.rotation.set(c * 1.05, c * .7, c * .4); P.add(ch); return ch; });
    const pg = addSprite(P, 0x8a6bff, 9, .3);
    anims.push((t, dt) => { cage.rotation.y += dt * .2; inner.rotation.x += dt * .4; chs.forEach((ch, i) => ch.rotation.y += dt * (.1 + i * .05)); pg.material.opacity = .2 + .12 * Math.sin(t * 2.4); P.position.x = 40 + Math.sin(t * 9) * .03; });
    place("prison", P, V(40, 18.5, -18), 11, 3, "🔒 Prison scellée", "lock"); }

  /* ===== Dimension éthérée ===== */
  { const G = new THREE.Group();
    const gal = tex(256, 256, (g, w) => { g.fillStyle = "#12002a"; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); for (let i = 0; i < 1600; i++) { const d = Math.pow(Math.random(), .6) * 120, a = d * .06 + (i % 3) * 2.09 + R(-.3, .3); g.fillStyle = `rgba(${R(180, 255) | 0},${R(120, 200) | 0},255,${R(.3, 1)})`; g.fillRect(Math.cos(a) * d, Math.sin(a) * d, 1.6, 1.6); } });
    G.add(new THREE.Mesh(new THREE.TorusGeometry(5, .25, 12, 100), neon(0xa66bff, 2)));
    const disk = new THREE.Mesh(new THREE.CircleGeometry(4.8, 64), new THREE.MeshBasicMaterial({ map: gal, transparent: true, opacity: .85, side: THREE.DoubleSide })); G.add(disk);
    const keeper = new THREE.Group(); keeper.position.z = 1.2;
    keeper.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 24), new THREE.MeshStandardMaterial({ map: gal, emissiveMap: gal, emissive: 0xffffff, emissiveIntensity: .8 })));
    [-.32, .32].forEach(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), neon(0xffffff, 3)); e.position.set(x, .22, 1.02); keeper.add(e); });
    const arms = []; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + .26, curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(Math.cos(a) * 1.7, Math.sin(a) * 1.7, .6), V(Math.cos(a + .5) * 3, Math.sin(a + .5) * 3, .2), V(Math.cos(a + .9) * 3.6, Math.sin(a + .9) * 3.6, -.4)]);
      const arm = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, .15, 8), new THREE.MeshStandardMaterial({ color: 0x6b2bd9, emissive: 0x8a4bff, emissiveIntensity: .7 })); keeper.add(arm); arms.push(arm); }
    G.add(keeper); addSprite(G, 0xa66bff, 18, .3);
    const stones = [0xff5ad9, 0x5ee7ff, 0x7dffb0, 0xffd23a, 0xff3b3b, 0x9fb2ff].map((c, i) => { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.35), neon(c, 1.8)); G.add(s); return [s, i]; });
    anims.push((t, dt) => { disk.rotation.z -= dt * .25; keeper.rotation.z = Math.sin(t * .5) * .15; arms.forEach((a, i) => a.rotation.z = Math.sin(t * .9 + i) * .06);
      stones.forEach(([s, i]) => { const a = t * .4 + i / 6 * 6.28; s.position.set(Math.cos(a) * 6.3, Math.sin(a) * 6.3, Math.sin(t + i) * .5); s.rotation.y = t * 2; }); });
    place("etheree", G, V(-40, 7, -22), 20, 6, "Dimension éthérée"); }

  /* ===== Dimension de l'ombre + deux présences scellées ===== */
  { const G = new THREE.Group();
    G.add(new THREE.Mesh(new THREE.SphereGeometry(3.6, 48, 32), new THREE.MeshBasicMaterial({ color: 0x000000 })));
    const aura = new THREE.Mesh(new THREE.SphereGeometry(4.1, 48, 32), new THREE.MeshBasicMaterial({ color: 0x5a1a8a, transparent: true, opacity: .35, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })); G.add(aura);
    const ch = [0, 1, 2, 3].map(c => { const g = chain(4.8, 34, .26, steel); g.rotation.set(c * .8, c * .5, c * .3); G.add(g); return g; });
    const tend = []; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28, cu = new THREE.CatmullRomCurve3([V(Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4), V(Math.cos(a + .3) * 5, R(-1, 1), Math.sin(a + .3) * 5), V(Math.cos(a + .6) * 6.5, R(-2, 2), Math.sin(a + .6) * 6.5)]);
      const tm = new THREE.Mesh(new THREE.TubeGeometry(cu, 20, .09, 6), ghost(0x8a3aff, .45)); G.add(tm); tend.push(tm); }
    anims.push((t, dt) => { ch.forEach((g, i) => g.rotation.y += dt * (i % 2 ? .12 : -.1)); aura.scale.setScalar(1 + .05 * Math.sin(t * 1.6)); tend.forEach((m, i) => { m.scale.setScalar(.85 + .2 * Math.sin(t * 1.3 + i)); m.rotation.y = Math.sin(t * .4 + i) * .2; }); });
    place("ombre", G, V(-42, -12, 22), 20, 5.5, "Dimension de l'ombre");
    [["amphoreus", 0xff2a3a, V(-37.5, -10.5, 25)], ["agonie", 0xb14bff, V(-46.5, -13.5, 25.5)]].forEach(([id, c, p]) => {
      const g = new THREE.Group(); const core = new THREE.Mesh(new THREE.SphereGeometry(.55, 20, 14), neon(c, 1.6)); g.add(core); addSprite(g, c, 4, .6);
      const lk = chain(.85, 10, .14, steel); g.add(lk);
      anims.push(t => { core.scale.setScalar(1 + .15 * Math.sin(t * 3 + p.x)); lk.rotation.x = t; lk.rotation.y = t * .7; });
      place(id, g, p, 7, 1.1, "🔒", "lock mini2", { far: 70 }); }); }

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
    G.scale.setScalar(.55); place("penacony", G, V(-20, 10, 26), 12, 2.6, "Penacony", "", { labelAt: V(0, 7.5, 0) });
    const hit = new THREE.Mesh(new THREE.SphereGeometry(.7, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.2; hit.userData.loc = "chap4"; pin.add(hit); hits.push(hit);
    const d = document.createElement("button"); d.type = "button"; d.className = "clabel chap"; d.textContent = "Ch. IV"; d.addEventListener("click", ev => { ev.stopPropagation(); open("chap4"); });
    const l = new CSS2DObject(d); l.position.y = 1.75; pin.add(l); places.chap4 = { pos: pin.getWorldPosition(V(0, 0, 0)), dist: 12, group: pin, label: d, far: 90, hover: 0 }; }

  /* ===== Limbes (T0) ===== */
  { const G = new THREE.Group(); for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(R(.6, 1.2), R(1.4, 2.6), .35), std(0x8a8a96, { roughness: 1 })); s.position.set(R(-4, 4), R(-1.5, 1.5), R(-4, 4)); s.rotation.set(R(-.4, .4), R(0, 3), R(-.4, .4)); G.add(s); }
    for (let i = 0; i < 10; i++) addSprite(G, 0x9aa0b4, R(4, 7), .12, R(-4, 4), R(-1, 1), R(-4, 4));
    anims.push((t, dt) => { G.rotation.y += dt * .03; G.children.forEach((c, i) => { if (c.isMesh && c.geometry.type === "BoxGeometry") c.position.y += Math.sin(t + i) * dt * .1; }); });
    place("limbes", G, V(46, -16, 22), 16, 5, "Limbes (T0)"); }

  /* ===== Léviathan et Source inconnue (coin le plus lointain de la vitrine) ===== */
  { const G = new THREE.Group(); const s1 = addSprite(G, 0xffffff, 9, 1), s2 = addSprite(G, 0xffe2b0, 22, .35);
    const bones = new THREE.Group(); for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.TorusGeometry(R(1.2, 2), .14, 6, 20, Math.PI * R(.7, 1)), std(0xd8d0c0, { roughness: 1 })); b.position.set(4 + i * 1.3, Math.sin(i * .5) * 1.2 - 2, 2); b.rotation.set(0, Math.PI / 2, R(-.3, .3)); bones.add(b); } G.add(bones);
    anims.push((t) => { s1.material.opacity = .8 + .2 * Math.sin(t * 2); s2.scale.setScalar(22 + 3 * Math.sin(t * 1.3)); });
    place("source", G, V(-56, 15, -38), 18, 5, "Source inconnue"); }

  /* ===== Flotte de Xianzhou ===== */
  { const G = new THREE.Group(), ships = [];
    const makeShip = (deck, trim, s) => { const S = new THREE.Group(); const sh = new THREE.Shape(); sh.moveTo(-3, -.9); sh.quadraticCurveTo(-2.6, 0, -3, .9); sh.lineTo(1.6, 1); sh.quadraticCurveTo(3.4, .6, 4.2, 0); sh.quadraticCurveTo(3.4, -.6, 1.6, -1); sh.closePath();
      const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .9, bevelEnabled: true, bevelSize: .15, bevelThickness: .2, bevelSegments: 2 }), std(0x4a4038, { metalness: .4, roughness: .6 })); hull.rotation.x = -Math.PI / 2; hull.position.y = -.9; S.add(hull);
      const d = new THREE.Mesh(new THREE.ShapeGeometry(sh), std(deck, { roughness: .8 })); d.rotation.x = -Math.PI / 2; d.position.y = .02; S.add(d);
      for (let k = 0; k < 5; k++) { const dm = new THREE.Mesh(new THREE.SphereGeometry(R(.3, .55), 16, 10, 0, 6.28, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xeaf6ff, transparent: true, opacity: .7, roughness: .1, emissive: 0xbfe7ff, emissiveIntensity: .3 })); dm.position.set(R(-2, 2.4), 0, R(-.5, .5)); S.add(dm); }
      const arc = new THREE.Mesh(new THREE.TorusGeometry(1.4, .07, 6, 30, Math.PI), std(trim, { metalness: .8, roughness: .3, emissive: trim, emissiveIntensity: .2 })); arc.position.set(-1.2, 0, 0); arc.rotation.y = Math.PI / 2; S.add(arc);
      for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(new THREE.SphereGeometry(R(.4, .8), 12, 8), std(0xffffff, { emissive: 0xffffff, emissiveIntensity: .3, roughness: 1 })); c.position.set(R(-3.5, -2), R(.2, 1.2), R(-1.4, 1.4)); S.add(c); }
      const trail = []; for (let k = 0; k < 10; k++) trail.push(addSprite(S, 0x9fe8ff, .8 - k * .06, .6 - k * .05, -3.4 - k * .5, -.4, 0));
      S.scale.setScalar(s); return [S, trail]; };
    [[0x4f8a52, 0xd8c08a, 1.4, V(0, 0, 0)], [0x8fae4a, 0xe0c060, .85, V(-7, 1.5, -4)], [0x4a6fa8, 0xbfd0ff, .85, V(7, 1, -4.5)], [0xe8e2d6, 0xd0d0d0, .75, V(-6, -1.5, 4.5)], [0xc9a24f, 0xffd86b, .8, V(6.5, -1, 4.5)]].forEach(([d, tr, s, p], i) => { const [sh, trail] = makeShip(d, tr, s); sh.position.copy(p); sh.rotation.y = .3; G.add(sh); ships.push([sh, trail, i]); });
    const xu = new THREE.Mesh(new THREE.OctahedronGeometry(.85), neon(0x5dff8a, 1.6)); xu.position.set(0, 4.3, -2); G.add(xu); addSprite(G, 0x5dff8a, 5, .4, 0, 4.3, -2);
    anims.push((t, dt) => { ships.forEach(([s, trail, i]) => { s.position.y += Math.sin(t * .7 + i) * dt * .25; trail.forEach((sp, k) => sp.material.opacity = (.6 - k * .05) * (.7 + .3 * Math.sin(t * 8 - k))); }); xu.rotation.y += dt * .8; });
    place("xianzhou", G, V(18, 4, 32), 22, 8.5, "Flotte de Xianzhou"); }

  /* ===== L'Astral Express (version originale), qui fait le tour de la vitrine ===== */
  const trackCurve = new THREE.CatmullRomCurve3([V(-54, 2, 6), V(-30, 14, -36), V(0, 18, -40), V(30, 16, -34), V(56, 4, -2), V(36, -6, 38), V(0, 8, 40), V(-34, -4, 36)], true);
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
    places.express = { pos: V(0, 0, 0), dist: 13, group: G, label: d, far: 140, moving: true, hover: 0 };
    anims.push((t, dt) => { u = (u + dt * .011) % 1; const p = trackCurve.getPointAt(Math.min(.9995, u)), q = trackCurve.getPointAt(Math.min(.9995, (u + .002) % 1)); G.position.copy(p); tmp.copy(q); G.lookAt(tmp); train.rotation.y = -Math.PI / 2; places.express.pos.copy(p);
      stack.getWorldPosition(stackW); steam.forEach(sv => { sv[1] += dt * .6; if (sv[1] > 1) sv[1] = 0; if (sv[1] < dt * .7) sv[0].userData.o = stackW.clone(); const o = sv[0].userData.o || stackW; sv[0].position.set(o.x, o.y + sv[1] * 2.5, o.z); sv[0].scale.setScalar(.6 + sv[1] * 2); sv[0].material.opacity = .35 * (1 - sv[1]); }); }); }

  /* ===== Manalignes ===== */
  { const targets = ["paradis", "celestia", "etheree", "ombre", "limbes", "xianzhou", "source", "hell", "prison"].map(id => places[id].pos);
    const flows = [];
    targets.forEach((p, i) => { const mid = p.clone().multiplyScalar(.5); mid.y += R(4, 9); const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), mid, p.clone()]);
      ROOT.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 60, .05, 5), ghost(i % 2 ? 0x5ee7ff : 0xc58bff, .45)));
      for (let k = 0; k < 6; k++) { const s = sprite(i % 2 ? 0x9ff4ff : 0xe0b8ff, .8, .9); ROOT.add(s); flows.push([s, curve, R(0, 1), R(.08, .16)]); } });
    anims.push((t, dt) => flows.forEach(f => { f[2] = (f[2] + dt * f[3]) % 1; f[0].position.copy(f[1].getPoint(f[2])); }));
    places.manalignes = { pos: V(0, 2, 0), dist: 80, far: 1e9, hover: 0 }; }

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
    const M = (c, k = 1.4) => neon(c, k), S = (c, e = .5) => std(c, { emissive: c, emissiveIntensity: e, metalness: .4, roughness: .35 });
    const build = {
      propagation: (g, c) => { g.add(new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 12), M(c))); const sp = []; for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 4), M(c, 1.2)); const d = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(); g.add(s); sp.push([s, d, R(0, 1)]); }
        return t => sp.forEach(([s, d, o]) => { const k = (t * .3 + o) % 1; s.position.copy(d).multiplyScalar(.6 + k * 1.6); s.scale.setScalar(1 - k); }); },
      ordre: (g, c) => { const cs = [1.6, 1.1, .6].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), new THREE.MeshBasicMaterial({ color: c, wireframe: true, toneMapped: false })); g.add(m); return m; }); return t => cs.forEach((m, i) => m.rotation.set(t * .3 * (i + 1), t * .3 * (i + 1), 0)); },
      beaute: (g, c) => { for (let i = 0; i < 24; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.28, 10, 8), S(i % 3 ? c : 0x7dffb0, .4)); p.scale.set(1, .25, .55); const a = i * 2.4, r = .15 + i * .05; p.position.set(Math.cos(a) * r, i * .06 - .5, Math.sin(a) * r); p.rotation.y = -a; g.add(p); } return t => g.children.forEach((p, i) => { p.rotation.z = Math.sin(t + i * .3) * .3; }); },
      voracite: (g, c) => { g.add(new THREE.Mesh(new THREE.TorusGeometry(1, .22, 12, 60, Math.PI * 1.8), S(c, .6))); const head = new THREE.Mesh(new THREE.ConeGeometry(.35, .7, 12), S(c, .8)); head.position.set(1, 0, 0); head.rotation.z = Math.PI; g.add(head); return t => { g.rotation.z = t * .5; g.rotation.x = .6; }; },
      allegresse: (g) => { const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.6, 1), S(0xff5ad9, .5)); core.geometry.attributes.position.array.forEach((v, i, a) => { a[i] = v * R(.85, 1.2); }); g.add(core);
        const heads = [[0x9fe8ff, .5, .6, 0], [0xffcf3a, -.45, .55, .2], [0xff7ad9, 0, .75, -.4]].map(([hc, x, y, z]) => { const h = new THREE.Mesh(new THREE.SphereGeometry(.32, 14, 10), S(hc, .6)); h.position.set(x, y, z); g.add(h); const mask = new THREE.Mesh(new THREE.CircleGeometry(.18, 3 + Math.floor(R(0, 4))), M(0xffffff, 1.2)); mask.position.set(x, y, z + .3); g.add(mask); return h; });
        for (let i = 0; i < 6; i++) { const a = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .8, 4, 6), S([0xffcf3a, 0x5ee7ff, 0xff5ad9][i % 3], .5)); a.position.set(Math.cos(i) * .6, Math.sin(i * 2) * .3, Math.sin(i) * .6); a.rotation.set(R(0, 3), R(0, 3), R(0, 3)); g.add(a); }
        const orb = new THREE.Group(); g.add(orb);
        for (let i = 0; i < 6; i++) { const card = new THREE.Mesh(new THREE.BoxGeometry(.34, .48, .02), S(i % 2 ? 0xffffff : 0xff3b3b, .35)); card.position.set(Math.cos(i / 6 * 6.28) * 1.5, Math.sin(i) * .3, Math.sin(i / 6 * 6.28) * 1.5); orb.add(card); }
        const hat = new THREE.Group(); hat.add(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .4, 16), S(0x111111, .1))); const brim = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .04, 16), S(0x111111, .1)); brim.position.y = -.2; hat.add(brim); hat.position.set(0, .2, 1.7); orb.add(hat);
        const wand = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .8, 6), S(0x111111, .1)); wand.position.set(-1.7, 0, 0); wand.rotation.z = .8; orb.add(wand);
        const die = new THREE.Mesh(new THREE.BoxGeometry(.25, .25, .25), S(0xffffff, .3)); die.position.set(1.2, .5, -1); orb.add(die);
        return t => { orb.rotation.y = t * .8; orb.children.forEach((o, i) => { o.rotation.x = t * (1 + i * .2); o.rotation.y = t; }); core.rotation.y = t * .4; heads.forEach((h, i) => h.position.y = .6 + Math.sin(t * 2 + i * 2) * .08); g.rotation.z = Math.sin(t * 1.3) * .15; }; },
      souvenir: (g, c) => { for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.25), S(c, .5)); s.scale.set(.6, R(2, 4), .6); const a = i / 9 * 6.28; s.position.set(Math.cos(a) * .6, -.4, Math.sin(a) * .6); s.rotation.set(Math.sin(a) * .5, 0, Math.cos(a) * .5); g.add(s); }
        const orb = new THREE.Mesh(new THREE.SphereGeometry(.4, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .6, roughness: .05, emissive: c, emissiveIntensity: .4 })); orb.position.y = 1; g.add(orb); return t => { orb.position.y = 1 + Math.sin(t) * .1; g.rotation.y = t * .1; }; },
      abondance: (g, c) => { g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08, .16, 1.4, 8), S(0xd8c08a, .3))); const leaves = []; for (let i = 0; i < 14; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(R(.15, .3), 10, 8), M(i % 3 ? c : 0xffe7a0, 1.3)); l.position.set(R(-.8, .8), R(.5, 1.3), R(-.8, .8)); g.add(l); leaves.push(l); }
        return t => leaves.forEach((l, i) => l.scale.setScalar(.8 + .3 * Math.sin(t * 2 + i))); },
      preservation: (g, c) => { [1.1, .8, .5].forEach((r, i) => g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: .25 + i * .2, emissive: c, emissiveIntensity: .3, roughness: .2 }))));
        const wall = new THREE.Group(); for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.4, .6, .25), S(0x8a6a4a, .15)); const a = i / 10 * 6.28; b.position.set(Math.cos(a) * 1.5, -.6, Math.sin(a) * 1.5); b.rotation.y = -a; wall.add(b); } g.add(wall); return t => wall.rotation.y = t * .15; },
      nihilite: (g, c) => { g.add(new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 18), new THREE.MeshBasicMaterial({ color: 0x000000 }))); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, .02, 6, 60), M(c, 1.5)); ring.rotation.x = 1.2; g.add(ring);
        const q = []; for (let i = 0; i < 30; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .06), M(c, 1.6)); p.position.copy(V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize().multiplyScalar(R(.8, 1.5))); g.add(p); q.push(p); }
        return t => { ring.rotation.z = t * .3; q.forEach((p, i) => p.visible = Math.sin(t * 7 + i * 13.7) > .2); }; },
      harmonie: (g, c) => { const rings = [0, 1, 2].map(k => { const r = new THREE.Group(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, m = i % 2 ? new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .03, 16), S(0xffd86b, .5)) : new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), M(c, 1.5)); m.position.set(Math.cos(a) * (.6 + k * .4), 0, Math.sin(a) * (.6 + k * .4)); m.rotation.x = Math.PI / 2; r.add(m); } r.position.y = (k - 1) * .45; g.add(r); return r; });
        return t => rings.forEach((r, k) => { r.rotation.y = t * (k % 2 ? .6 : -.5); r.position.y = (k - 1) * .45 + Math.sin(t * 2 + k) * .1; }); },
      erudition: (g, c) => { const brain = new THREE.Mesh(new THREE.IcosahedronGeometry(.7, 1), new THREE.MeshBasicMaterial({ color: c, wireframe: true, toneMapped: false })); g.add(brain); g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.35, 0), M(c, 1.4)));
        const rs = [0, 1].map(i => { const r = new THREE.Group(); for (let k = 0; k < 8; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, .1), M(0xffffff, 1.4)); const a = k / 8 * 6.28; b.position.set(Math.cos(a) * 1.2, 0, Math.sin(a) * 1.2); r.add(b); } r.rotation.x = i ? 1 : -.6; g.add(r); return r; });
        return t => { brain.rotation.y = t * .4; rs.forEach((r, i) => r.rotation.y = t * (i ? .8 : -.6)); }; },
      chasse: (g, c) => { const bow = new THREE.Mesh(new THREE.TorusGeometry(.9, .05, 6, 30, Math.PI), S(c, .6)); bow.rotation.z = Math.PI / 2; g.add(bow);
        const arrow = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.2, 6), S(0xffffff, .3)); sh.rotation.z = Math.PI / 2; arrow.add(sh); const tp = new THREE.Mesh(new THREE.ConeGeometry(.09, .25, 8), M(c, 1.6)); tp.rotation.z = -Math.PI / 2; tp.position.x = .7; arrow.add(tp); g.add(arrow);
        return t => { arrow.position.set(Math.cos(t * 1.5) * 1.1, Math.sin(t * 3) * .2, Math.sin(t * 1.5) * 1.1); arrow.rotation.y = -t * 1.5 - Math.PI / 2; }; },
      destruction: (g, c) => { const fr = []; for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.TetrahedronGeometry(R(.2, .35)), S(c, .7)); const d = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(); g.add(f); fr.push([f, d]); }
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 2.4, 4), M(0xffffff, 2.5)); g.add(bolt);
        return t => { const k = .4 + .6 * Math.abs(Math.sin(t * .8)); fr.forEach(([f, d], i) => { f.position.copy(d).multiplyScalar(k); f.rotation.set(t + i, t * 1.3, 0); }); bolt.visible = Math.sin(t * 9) > .6; bolt.rotation.z = Math.sin(t * 13); }; },
      permanence: (g, c) => { const k = new THREE.Mesh(new THREE.TorusKnotGeometry(.7, .14, 120, 10, 2, 3), S(c, .7)); g.add(k); [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.ConeGeometry(.08, .5, 8), S(0xffffff, .4)); h.position.set(s * .3, 1, 0); h.rotation.z = -s * .4; g.add(h); }); return t => k.rotation.y = t * .25; },
      decouverte: (g, c) => { const rail = new THREE.Mesh(new THREE.TorusGeometry(1.1, .05, 6, 60), S(c, .5)); rail.rotation.x = Math.PI / 2; g.add(rail); const needle = new THREE.Mesh(new THREE.ConeGeometry(.12, 1.3, 4), M(c, 1.5)); needle.rotation.z = Math.PI / 2; g.add(needle);
        const st = []; for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.08), M(0xffffff, 2)); s.position.set(R(-1.3, 1.3), R(.3, 1.2), R(-1.3, 1.3)); g.add(s); st.push(s); } return t => { needle.rotation.y = Math.sin(t * .7) * 2; st.forEach((s, i) => s.scale.setScalar(.6 + .5 * Math.sin(t * 3 + i))); }; },
      mythe: (g, c) => { const ms = []; for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.38, 16, 10, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: c, emissiveIntensity: .5, transparent: true, side: THREE.DoubleSide })); g.add(m); ms.push(m); }
        return t => ms.forEach((m, i) => { const a = t * .6 + i * 1.57; m.position.set(Math.cos(a) * .8, Math.sin(t + i) * .3, Math.sin(a) * .8); m.lookAt(0, 0, 0); m.material.opacity = .3 + .6 * Math.abs(Math.sin(t * 1.7 + i)); }); },
      equilibre: (g, c) => { g.add(new THREE.Mesh(new THREE.CylinderGeometry(.05, .08, 1.6, 8), S(c, .4))); const beam = new THREE.Group(); beam.position.y = .8; beam.add(new THREE.Mesh(new THREE.BoxGeometry(2, .05, .05), S(c, .5)));
        [-1, 1].forEach(s => { const pan = new THREE.Mesh(new THREE.CylinderGeometry(.3, .2, .08, 16), S(0xffd86b, .5)); pan.position.set(s * .95, -.5, 0); beam.add(pan); }); g.add(beam); return t => beam.rotation.z = Math.sin(t * .9) * .25; },
      glamoth: (g, c) => { const fl = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.45 - i * .07, 1.4 - i * .12, 12, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(i % 2 ? c : 0xff7ad9).multiplyScalar(1.4), transparent: true, opacity: .55, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false })); f.position.y = .2 + i * .08; g.add(f); fl.push(f); }
        return t => fl.forEach((f, i) => { f.scale.set(1 + .12 * Math.sin(t * 8 + i), 1 + .2 * Math.sin(t * 6 + i * 2), 1 + .12 * Math.cos(t * 7 + i)); f.rotation.y = t * (i + 1) * .5; }); },
      finalite: (g) => { const cube = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), new THREE.MeshStandardMaterial({ color: 0x08080c, metalness: .9, roughness: .2 })); g.add(cube);
        [0, 1].forEach(c => { const ch = chain(.95, 16, .12, steel); ch.rotation.z = c ? .8 : -.8; g.add(ch); }); return t => cube.rotation.y = t * .1; }
    };
    VOIES.forEach((v, i) => { const a = i / VOIES.length * 6.28 + Math.PI / 2, g = new THREE.Group(), c = new THREE.Color(v.c);
      const fig = new THREE.Group(); fig.position.y = 1.6; fig.scale.setScalar(1.35); g.add(fig); const up = build[v.id](fig, c.getHex()); if (up) anims.push(t => up(t + i));
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(2, 2.2, .25, 32), std(0x15121f, { metalness: .6, roughness: .3 })));
      const halo = new THREE.Mesh(new THREE.TorusGeometry(2.15, .06, 6, 60), neon(v.locked ? 0x8888aa : c.getHex(), 1.6)); halo.rotation.x = Math.PI / 2; halo.position.y = .14; g.add(halo);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.5, 1.9, 7, 24, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: v.locked ? .02 : .06, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); beam.position.y = 3.6; g.add(beam);
      addSprite(g, c.getHex(), 8, v.locked ? .1 : .22, 0, 1.6, 0);
      anims.push(t => { fig.position.y = 1.8 + Math.sin(t * .9 + i) * .2; halo.scale.setScalar(1 + .04 * Math.sin(t * 2 + i)); });
      place("voie-" + v.id, g, V(Math.cos(a) * RING, TOPY, Math.sin(a) * RING), 11, 3, v.locked ? "🔒 ???" : v.n, "voie" + (v.locked ? " lock" : ""), { labelAt: V(0, 5.4, 0), far: 140 }); }); }

  /* ===== Humatas (T0) : 4 galaxies, tout là-haut ===== */
  { const names = ["Emus", "Aera", "Fuego", "Vera"], cols = [0xffd2a6, 0x9fe8ff, 0xff8a6a, 0xc8a6ff];
    names.forEach((n, i) => { const G = new THREE.Group(), N = 900, p = new Float32Array(N * 3); for (let k = 0; k < N; k++) { const d = Math.pow(Math.random(), .7) * 12, a = d * .7 + (k % 2) * Math.PI + R(-.3, .3); p.set([Math.cos(a) * d, R(-.4, .4), Math.sin(a) * d], k * 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); G.add(new THREE.Points(g, new THREE.PointsMaterial({ size: .4, color: new THREE.Color(cols[i]).multiplyScalar(1.4), toneMapped: false, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending })));
      addSprite(G, cols[i], 9, .5); G.rotation.set(R(.3, .9), 0, R(-.3, .3)); anims.push((t, dt) => G.rotation.y += dt * .05);
      const a = i / 4 * 6.28 + .6, gp = V(Math.cos(a) * 120, TOPY + 30, Math.sin(a) * 120);
      if (i === 0) place("humatas", G, gp, 60, 12, "Humatas (T0) · " + n, "dim", { far: 500 });
      else { G.position.copy(gp); ROOT.add(G); const h = new THREE.Mesh(new THREE.SphereGeometry(12, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); h.userData.loc = "humatas"; G.add(h); hits.push(h);
        const d = document.createElement("span"); d.className = "clabel dim mini"; d.textContent = n; const l = new CSS2DObject(d); l.position.set(0, 10, 0); G.add(l); } }); }

  setRoot("inf");
  /* ===== Strate inférieure : 16 mondes sous la table ===== */
  const BOTY = -82;
  { const G = new THREE.Group(), ws = [], orbit = new THREE.Group(); G.add(orbit);
    for (let i = 0; i < 16; i++) { if (i === 5) continue; const a = i / 16 * 6.28, w = new THREE.Mesh(new THREE.SphereGeometry(R(1.2, 2.2), 24, 16), std(new THREE.Color().setHSL(R(0, 1), .45, .5)));
      w.position.set(Math.cos(a) * 34, R(-2, 2), Math.sin(a) * 34); orbit.add(w); ws.push(w); }
    G.add(new THREE.Mesh(new THREE.RingGeometry(28, 40, 96), new THREE.MeshBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: .05, side: THREE.DoubleSide, depthWrite: false })).rotateX(Math.PI / 2));
    anims.push((t, dt) => { orbit.rotation.y += dt * .02; ws.forEach(w => w.rotation.y += dt * .3); });
    place("inf", G, V(0, BOTY, 0), 90, 14, "Strate inférieure · 16 mondes", "", { far: 400 });
    // le monde du Codex Infinitum : un clic ouvre sa propre carte
    const C = new THREE.Group(), a = 5 / 16 * 6.28;
    const cw = new THREE.Mesh(new THREE.SphereGeometry(2.8, 32, 24), std(0x2a6a9a, { emissive: 0x5ee7ff, emissiveIntensity: .45 })); C.add(cw);
    const cr = new THREE.Mesh(new THREE.TorusGeometry(4, .1, 6, 60), neon(0x5ee7ff, 2)); cr.rotation.x = Math.PI / 2; C.add(cr); const cr2 = new THREE.Mesh(new THREE.TorusGeometry(4.6, .05, 6, 60), neon(0xc9a6ff, 2)); C.add(cr2);
    addSprite(C, 0x5ee7ff, 14, .35);
    anims.push((t, dt) => { const ang = a + orbit.rotation.y; C.position.set(Math.cos(ang) * 34, BOTY + Math.sin(t) * .5, Math.sin(ang) * 34); places.codexlink.pos.copy(C.position); cw.rotation.y += dt * .4; cr.rotation.z += dt * .5; cr2.rotation.y += dt * .7; });
    place("codexlink", C, V(Math.cos(a) * 34, BOTY, Math.sin(a) * 34), 16, 4.6, "Monde du Codex Infinitum ↗", "link", { far: 400 }); places.codexlink.moving = true; }


  setRoot("mid");
  /* ===== La Terre (petite) — Rin et son équipe ===== */
  const earthTex = (wulling) => tex(512, 256, (g, w, h) => { g.fillStyle = "#1d4f9a"; g.fillRect(0, 0, w, h);
    const land = [[.14, .3, 50, 40], [.2, .55, 30, 55], [.5, .28, 40, 30], [.52, .55, 35, 50], [.72, .3, 80, 40], [.82, .68, 30, 22], [.3, .1, 70, 14], [.5, .92, 200, 14]];
    land.forEach(([x, y, rx, ry]) => { g.fillStyle = Math.random() < .5 ? "#3f8a3a" : "#8a7a45"; g.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * 6.28, r = R(.75, 1.15); g.lineTo(x * w + Math.cos(a) * rx * r, y * h + Math.sin(a) * ry * r); } g.fill(); });
    if (wulling) { g.fillStyle = "#c8382a"; g.strokeStyle = "#ffd86b"; g.lineWidth = 2.5; g.beginPath(); for (let k = 0; k < 18; k++) { const a = k / 18 * 6.28, r = R(.85, 1.1); g.lineTo(.76 * w + Math.cos(a) * 46 * r, .34 * h + Math.sin(a) * 26 * r); } g.closePath(); g.fill(); g.stroke(); }
    for (let i = 0; i < 70; i++) { const x = R(0, w), y = R(0, h), r = R(6, 18), gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } });
  const makeEarth = (wulling, rad) => { const G = new THREE.Group(); const body = new THREE.Mesh(new THREE.SphereGeometry(rad, 40, 28), new THREE.MeshStandardMaterial({ map: earthTex(wulling), roughness: .6 })); G.add(body);
    G.add(new THREE.Mesh(new THREE.SphereGeometry(rad * 1.08, 32, 24), new THREE.MeshBasicMaterial({ color: 0x7fb8ff, transparent: true, opacity: .14, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })));
    const moon = new THREE.Mesh(new THREE.SphereGeometry(rad * .27, 16, 12), std(0xcfcfd6, { roughness: 1 })); const mo = new THREE.Group(); moon.position.x = rad * 2.2; mo.add(moon); G.add(mo);
    anims.push((t, dt) => { body.rotation.y += dt * .15; mo.rotation.y += dt * .4; }); return [G, body]; };
  { const [G] = makeEarth(false, 1.5); place("terre", G, V(26, 10, 8), 9, 2, "Terre"); }
  { const [G, body] = makeEarth(true, 1.6); place("terre2", G, V(-28, 14, 4), 9, 2.1, "Autre Terre"); places.terre2.body = body; }

  /* ===== L'Abîme : une faille violette ===== */
  { const G = new THREE.Group(), sh = new THREE.Shape(); const pts = []; for (let k = 0; k <= 12; k++) { const y = -5 + k * 10 / 12; pts.push([R(.2, .9) * Math.sin(k / 12 * Math.PI) + R(-.3, .3), y]); }
    sh.moveTo(0, -5.4); pts.forEach(([x, y]) => sh.lineTo(x, y)); sh.lineTo(0, 5.4); [...pts].reverse().forEach(([x, y]) => sh.lineTo(-x * R(.7, 1.1) - .1, y)); sh.closePath();
    const rift = new THREE.Mesh(new THREE.ShapeGeometry(sh), neon(0xb14bff, 1.8)); rift.material.side = THREE.DoubleSide; G.add(rift);
    const core = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0x0a0014, side: THREE.DoubleSide })); core.scale.set(.55, .92, 1); core.position.z = .02; G.add(core);
    addSprite(G, 0xb14bff, 16, .35);
    const motes = []; for (let i = 0; i < 40; i++) { const m = sprite(0xd9a8ff, R(.2, .5), .9); G.add(m); motes.push([m, R(0, 6.28), R(0, 1), R(-5, 5)]); }
    anims.push((t, dt) => { rift.scale.x = 1 + .12 * Math.sin(t * 2.3); motes.forEach(m => { m[2] -= dt * .4; if (m[2] < 0) m[2] = 1; const r = m[2] * 7; m[0].position.set(Math.cos(m[1]) * r, m[3] * (.4 + m[2] * .6), Math.sin(m[1]) * r * .6); m[0].material.opacity = 1 - m[2] * .7; }); G.rotation.y = Math.sin(t * .2) * .4; });
    place("abime", G, V(14, -12, -32), 16, 5, "L'Abîme"); }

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
    place("labo", G, V(-52, 2, 2), 16, 5.5, "Laboratoire de Lygus"); }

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
  marker("c-anna", places.etheree.group, V(0, -6.2, 1.2), "Anna", 80);
  marker("c-ombres", places.celestia.group, V(0, 5, 0), "Les Ombres", 80);
  marker("c-fubuki", places.penacony.group, V(0, 5.2, 0), "Fubuki", 70);
  marker("c-rin", places.terre.group, V(0, 2.2, 0), "Rin et son équipe", 70);
  marker("c-fleur", places.terre2.body, uvPos(.76, .34, 1.75), "Fleur de Lys", 70);
  marker("c-skirk", places.abime.group, V(0, 6, 0), "Skirk", 80);
  marker("c-lygus", places.labo.group, V(0, 2.2, 0), "Lygus", 80);
  marker("c-elio", places.elio.track, V(0, 1.2, 0), "Elio", 140);
  marker("c-himeko", places.express.group, V(0, 3.2, 0), "Himeko", 120);
  marker("c-nanook", places["voie-destruction"].group, V(0, 6.6, 0), "Nanook", 140);
  anims.push(t => persoMarkers.forEach(([g, dot, id], i) => { dot.rotation.y = t * 2 + i; g.getWorldPosition(places[id].pos); }));

  /* ===== Portes vers les cartes de détail, depuis le grand tout ===== */
  marker("view:magixia", places.magixia.group, V(9.5, 4, 0), "🔍 Magixia en détail", 140, "zoom");
  marker("view:hell", places.hell.group, V(-9, -9, 0), "🔍 Suprême Hell en détail", 140, "zoom");

  /* ===== Carte de l'univers : les 3 strates, sans détails ===== */
  setRoot("univ");
  { const G = new THREE.Group(); ROOT.add(G);
    const gate = (y, view, label, build) => { const g = new THREE.Group(); g.position.y = y; G.add(g); build(g);
      const hit = new THREE.Mesh(new THREE.SphereGeometry(20, 12, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.scale.y = .45; hit.userData.loc = "view:" + view; g.add(hit); hits.push(hit);
      const d = document.createElement("button"); d.type = "button"; d.className = "clabel big"; d.textContent = label; d.addEventListener("click", ev => { ev.stopPropagation(); open("view:" + view); });
      const l = new CSS2DObject(d); l.position.set(0, 9, 0); g.add(l); return g; };
    const top = gate(36, "sup", "⬆ Strate supérieure", g => { g.add(new THREE.Mesh(new THREE.CircleGeometry(28, 64), new THREE.MeshBasicMaterial({ color: 0xbfb0ff, transparent: true, opacity: .1, side: THREE.DoubleSide, depthWrite: false })).rotateX(-Math.PI / 2));
      VOIES.forEach((v, i) => { const a = i / VOIES.length * 6.28, m = new THREE.Mesh(new THREE.OctahedronGeometry(.9), neon(v.locked ? 0x555566 : v.c, 1.6)); m.position.set(Math.cos(a) * 22, 1, Math.sin(a) * 22); g.add(m); });
      for (let i = 0; i < 14; i++) addSprite(g, i % 2 ? 0xc9b8ff : 0x9fd8ff, R(10, 22), .08, R(-24, 24), R(-2, 4), R(-24, 24)); });
    const mid = gate(0, "mid", "◇ Le grand tout", g => { const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(44, 14, 30)), new THREE.LineBasicMaterial({ color: 0xd6b46a })); g.add(box);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), new THREE.MeshBasicMaterial({ color: 0xbfe7ff, transparent: true, opacity: .08, side: THREE.DoubleSide, depthWrite: false })); glass.rotation.x = -Math.PI / 2; glass.position.y = 7; g.add(glass);
      const p = new THREE.Mesh(new THREE.SphereGeometry(3, 32, 24), new THREE.MeshStandardMaterial({ map: magTex.map, emissiveMap: magTex.em, emissive: 0xffffff, emissiveIntensity: .6 })); g.add(p); addSprite(g, 0xff9ad8, 12, .25);
      for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(R(.4, 1), 12, 8), std(new THREE.Color().setHSL(R(0, 1), .5, .6), { emissive: 0x222222 })); m.position.set(R(-18, 18), R(-4, 4), R(-11, 11)); g.add(m); }
      anims.push((t, dt) => p.rotation.y += dt * .2); });
    const bot = gate(-36, "inf", "⬇ Strate inférieure", g => { g.add(new THREE.Mesh(new THREE.RingGeometry(18, 28, 64), new THREE.MeshBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: .08, side: THREE.DoubleSide, depthWrite: false })).rotateX(-Math.PI / 2));
      for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28, m = new THREE.Mesh(new THREE.SphereGeometry(i === 5 ? 1.6 : 1.1, 16, 12), std(new THREE.Color().setHSL(R(0, 1), .45, .5), { emissive: i === 5 ? 0x5ee7ff : 0, emissiveIntensity: .5 })); m.position.set(Math.cos(a) * 23, 0, Math.sin(a) * 23); g.add(m); } });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, 80, 8, 1, true), ghost(0xc9a6ff, .35)); G.add(beam);
    anims.push((t, dt) => { if (!UNIV.visible) return; top.rotation.y += dt * .05; bot.rotation.y -= dt * .04; mid.position.y = Math.sin(t * .6) * .6; }); }

  /* ===== Carte de détail : Magixia (3D + plate) ===== */
  setRoot("magixia");
  const MAGPINS = [["chap1", .10, .40, "Ch. I", "chap"], ["chap2", .35, .53, "Ch. II", "chap"], ["chap3", .58, .30, "Ch. III", "chap"], ["chap5", .86, .58, "Ch. V", "chap"],
    ["c-bloom", .62, .42, "Bloom"], ["c-ocillia", .64, .45, "Ocillia", "perso", 1], ["c-dragons", .85, .30, "Dragons primordiaux"], ["c-wojira", .12, .66, "Wojïra"], ["c-darcie", .97, .78, "Darcie"],
    ["natlan", NATLAN[0] + .04, NATLAN[1] - .06, "Natlan", "place"], ["c-mavuika", NATLAN[0], NATLAN[1], "Mavuika"],
    ["c-cyrene", .70, .62, "Cyrène"], ["c-cipher", .70, .62, "Cipher", "perso", 1], ["c-yaoguang", .70, .62, "Yao Guang", "perso", 2], ["c-archelino", .45, .25, "Archelino"], ["c-evanescia", .45, .25, "Evanescia", "perso", 1]];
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
      const d = document.createElement("span"); d.className = "clabel mini"; d.textContent = (i + 1) + " · " + n; d.style.borderColor = c; const l = new CSS2DObject(d); l.position.set(r, 0, 0); ring.add(l);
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
    anims.push((t, dt) => { if (!HELLD.visible) return; hl.intensity = 34 + 10 * Math.sin(t * 5); wm.forEach((m, i) => m.emissiveIntensity = .85 + .15 * Math.sin(t * 7 + i)); }); }
  setRoot("mid");

  /* ===== Vues plates des cartes de détail ===== */
  const flat = document.createElement("div"); flat.className = "cflat"; flat.hidden = true; root.appendChild(flat);
  const buildFlat = v => {
    if (v === "magixia") { const url = magTex.map.image.toDataURL("image/jpeg", .85);
      flat.innerHTML = `<div class="cfmap"><img src="${url}" alt="Carte plate de Magixia">` + MAGPINS.map(([id, fx, fy, label, cls = "perso", stack = 0]) => `<button type="button" class="cfpin ${cls}" data-loc="${id}" style="left:${(fx * 100).toFixed(2)}%;top:calc(${(fy * 100).toFixed(2)}% - ${stack * 22}px)">${label}</button>`).join("") + `</div>`; }
    else if (v === "hell") {
      flat.innerHTML = `<div class="cfhell"><div class="cfband roi"><b>8 · Hell Tower</b><div>` + `<button type="button" class="cfpin perso" data-loc="c-shadow">Shadow · roi des enfers</button>` + OVERLORDS.map(pid => SEC[pid] ? `<button type="button" class="cfpin perso" data-loc="ov:${pid}">${SEC[pid].title}</button>` : "").join("") + `</div></div>`
        + [...CIRCLES].reverse().map(([n, c], i) => `<div class="cfband" style="--bc:${c}"><b>${CIRCLES.length - i} · ${n}</b></div>`).join("") + `</div>`; }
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
  const CR = { univ: ["univ", "Univers"], sup: ["sup", "Strate supérieure"], mid: ["mid", "Le grand tout"], inf: ["inf", "Strate inférieure"], magixia: ["magixia", "Magixia"], hell: ["hell", "Suprême Hell"] };
  const VIEWS = {
    univ: { cam: V(0, 34, 150), tgt: V(0, 0, 0), crumb: ["univ"] }, sup: { cam: V(0, TOPY + 45, 120), tgt: V(0, TOPY, 0), crumb: ["univ", "sup"] },
    mid: { cam: V(0, 62, 100), tgt: V(0, -2, 0), crumb: ["univ", "mid"] }, inf: { cam: V(0, BOTY + 35, 95), tgt: V(0, BOTY, 0), crumb: ["univ", "inf"] },
    magixia: { cam: V(0, 10, 46), tgt: V(0, 0, 0), crumb: ["univ", "mid", "magixia"], flat: true }, hell: { cam: V(0, 20, 66), tgt: V(0, 8, 0), crumb: ["univ", "mid", "hell"], flat: true }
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
  const setView = (v, instant) => { if (!VIEWS[v]) return; if (v === curView && !instant) return; curView = v;
    Object.entries(GROUPS).forEach(([k, g]) => g.visible = k === v);
    l2d.forEach(o => { o.visible = viewOf(o) === v; if (!o.visible) o.element.style.display = "none"; });
    visHits = hits.filter(h => viewOf(h) === v);
    flatOn = false; flat.hidden = true; root.classList.remove("flat-on"); highlight(null);
    const V0 = VIEWS[v];
    if (instant) { camera.position.copy(V0.cam); controls.target.copy(V0.tgt); tween = null; } else { goCam(V0.cam.clone(), V0.tgt.clone(), 1500); sfx("whoosh", 0, 1, .6); }
    host.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
    renderTools(); };
  setViewRef = setView; curViewRef = () => curView;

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
    if (selId) { const p = places[selId]; beacon.position.copy(p.pos); const s = Math.max(2.5, p.dist * .32) * (1 + .08 * Math.sin(t * 3)); bRing.scale.setScalar(s); bRing2.scale.setScalar(s * (1 + ((t * .8) % 1) * .6)); bRing2.material.opacity = 1; beacon.rotation.y = t * .5; }
    for (const id in places) { const p = places[id]; if (!p.label) continue; const d = camera.position.distanceTo(p.pos); const o = d < p.far ? 1 : Math.max(0, 1 - (d - p.far) / 60); if (p._o !== o) { p.label.style.opacity = o; p.label.style.pointerEvents = o < .2 ? "none" : ""; p._o = o; } }
    controls.update(); composer.render(); labels.render(scene, camera); };
  loading.remove(); raf = requestAnimationFrame(frame);
  return { dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); el.removeEventListener("pointerdown", onDown); el.removeEventListener("pointerup", onUp); el.removeEventListener("pointermove", onMove); document.body.classList.remove("carte-panel");
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); renderer.dispose(); } };
}
