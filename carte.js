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
  sup: { t: "La strate supérieure", k: "Tout en haut",
    h: "<p>L'univers est un seul univers en 3 strates. En haut vivent des êtres jamais introduits, qui n'interviennent pas : ils casseraient l'échelle de puissance.</p><p>On passe d'une strate à l'autre en descendant… ou en montant énormément.</p>" },
  inf: { t: "La strate inférieure", k: "16 mondes",
    h: "<p>En bas du grand tout s'étendent 16 mondes, dont celui du Codex Infinitum.</p><p>On y passe en descendant depuis le grand tout. Le grand tout, au milieu, est l'univers de Fybilis Requiem.</p>" },
  humatas: { t: "Les Humatas", k: `Au-dessus · ${T0}`,
    h: ul(["4 Humatas connues : Emus, Aera, Fuego, Vera, chacune avec 10 à 1 000 Etheros.", "1 Etheros = 1 million de Fractus ; 1 Fractus = 1 milliard d'univers.", "Emus compte 16 Grands restants sur 50.", "Elvegia, l'Etheros principal, est lié à Rook, Lumina et Luna.", "Lumina est une cité de paix au centre d'Emus.", "Herta Sublime Production fournit tout Emus."]) }
};
VOIES.forEach(v => { LOC["voie-" + v.id] = v.locked ? { t: "Voie scellée", k: "Une voie à part", locked: true }
  : { t: "Voie : " + v.n, k: v.an ? "Anord : " + v.an : "Anord inconnu", h: `<p class="cfx" style="--vc:${v.c}">${v.fx}</p>` + (v.more || "") }; });

const LEGEND = [
  ["Le grand tout", ["magixia", "hell", "paradis", "celestia", "prison", "etheree", "ombre", "mort", "limbes", "xianzhou", "express", "manalignes", "source"]],
  ["Les strates", ["sup", "inf", "humatas"]]
];

/* ---------- Scène ---------- */
export async function initCarte(root, opts = {}) {
  const SFX = opts.SFX || {};
  const sfx = (fn, ...a) => { try { SFX[fn] && SFX[fn](...a); } catch (e) {} };
  const panel = root.querySelector(".cpanel"), pbody = panel.querySelector(".cpbody");
  const list = root.querySelector(".clist");
  let flyTo = null, highlight = null;

  // Liste des lieux (marche même sans 3D)
  list.innerHTML = LEGEND.map(([g, ids]) => `<p class="clg">${g}</p>` + ids.map(id => `<button type="button" data-loc="${id}">${LOC[id].locked ? "🔒 " : ""}${LOC[id].t}</button>`).join("")).join("")
    + `<p class="clg">Les voies</p><div class="cvoies"><button type="button" data-loc="voies" class="wide">L'anneau des voies</button>` + VOIES.map(v => `<button type="button" data-loc="voie-${v.id}" style="--vc:${v.c}">${v.locked ? "🔒 ???" : v.n}</button>`).join("") + "</div>"
    + `<p class="clg">Archives</p>` + Object.entries(ARCH).map(([k, a]) => `<button type="button" data-arch="${k}">📜 ${a.t}</button>`).join("");
  const open = (id, isArch) => {
    const d = isArch ? ARCH[id] : LOC[id]; if (!d) return;
    pbody.innerHTML = `<p class="cpk">${d.k || ""}</p><h2>${d.t}</h2>` + (d.locked ? LOCKED_HTML : d.h);
    panel.hidden = false; panel.scrollTop = 0; root.classList.add("has-panel"); document.body.classList.add("carte-panel");
    panel.animate([{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
    list.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.loc === id || b.dataset.arch === id));
    if (d.locked) { sfx("chains", 0, 1.2, .9); sfx("thud", .6, .9); } else sfx("card", 0, 1);
    if (!isArch && flyTo) flyTo(id);
    if (highlight) highlight(isArch ? null : id);
    root.classList.remove("list-open");
  };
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
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(DPR);
  host.appendChild(renderer.domElement);
  const labels = new CSS2DRenderer(); labels.domElement.className = "clabels"; host.appendChild(labels.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x05040b); scene.fog = new THREE.FogExp2(0x05040b, .0045);
  const camera = new THREE.PerspectiveCamera(50, 1, .1, 1200);
  camera.position.set(0, 46, 120);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .07; controls.minDistance = 6; controls.maxDistance = 260; controls.target.set(0, -2, 0); controls.zoomSpeed = .9;
  const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .75, .45, .82); composer.addPass(bloom); composer.addPass(new OutputPass());
  scene.add(new THREE.AmbientLight(0x8877bb, .7));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(30, 50, 40); scene.add(sun);
  const P1 = new THREE.PointLight(0xff7ad9, 40, 120, 1.4); P1.position.set(-30, 20, 20); scene.add(P1);
  const P2 = new THREE.PointLight(0x5ee7ff, 40, 120, 1.4); P2.position.set(30, -10, -20); scene.add(P2);

  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const R = (a, b) => a + Math.random() * (b - a);
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .5, metalness: .2, ...o });
  const neon = (c, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
  const ghost = (c, o = .2) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending });
  const tex = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const glowTex = tex(128, 128, (g, w) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.25, "rgba(255,255,255,.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
  const sprite = (c, s, o = 1) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); m.scale.set(s, s, 1); return m; };
  const anims = [];   // fonctions (t, dt) appelées à chaque image
  const hits = [];    // objets cliquables
  const places = {};  // id -> { pos, dist, group }

  const place = (id, group, pos, dist, hitR, labelText, cls = "") => {
    group.position.copy(pos); scene.add(group);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(hitR, 12, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.loc = id; group.add(hit); hits.push(hit);
    if (labelText) { const d = document.createElement("button"); d.type = "button"; d.className = "clabel " + cls; d.textContent = labelText; d.dataset.loc = id;
      d.addEventListener("click", ev => { ev.stopPropagation(); open(id); }); const l = new CSS2DObject(d); l.position.set(0, hitR * 1.05, 0); group.add(l); group.userData.label = d; }
    places[id] = { pos, dist, group };
    return group;
  };

  // Fond d'étoiles
  { const N = 3000, p = new Float32Array(N * 3), c = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = R(-1, 1), a = R(0, 6.28), r = R(300, 600), s = Math.sqrt(1 - u * u); p.set([r * s * Math.cos(a), r * u, r * s * Math.sin(a)], i * 3);
      const k = R(.5, 1.4), pal = [[1, 1, 1], [.6, .9, 1], [1, .7, .95], [.9, .8, 1]][i % 4]; c.set(pal.map(v => v * k), i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, vertexColors: true, fog: false, toneMapped: false }))); }

  /* ----- Magixia et ses 13 lunes ----- */
  { const G = new THREE.Group();
    const map = tex(1024, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f3a6d6"); gr.addColorStop(.5, "#7fb2ff"); gr.addColorStop(1, "#e59ad8"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { const x = R(0, w), y = R(0, h), r = R(4, 26); g.fillStyle = `rgba(${Math.random() < .5 ? "40,140,255" : "120,240,255"},${R(.1, .3)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      for (let i = 0; i < 26; i++) { const x = R(0, w), y = R(h * .15, h * .85); g.fillStyle = `rgba(${R(200, 255) | 0},${R(140, 190) | 0},${R(200, 240) | 0},.9)`; g.beginPath();
        for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28, rr = R(18, 70); g.lineTo(x + Math.cos(a) * rr * 1.6, y + Math.sin(a) * rr); } g.fill(); }
      for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(255,255,255,${R(.2, .9)})`; g.fillRect(R(0, w), R(0, h), 1.5, 1.5); } });
    const em = tex(1024, 512, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2200; i++) { const c = Math.random() < .5 ? "120,230,255" : "255,150,230"; g.fillStyle = `rgba(${c},${R(.2, .9)})`; g.fillRect(R(0, w), R(0, h), R(1, 2.5), R(1, 2.5)); }
      for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,210,120,${R(.4, 1)})`; g.fillRect(R(w * .55, w * .72), R(h * .38, h * .6), 1.6, 1.6); } });
    const planet = new THREE.Mesh(new THREE.SphereGeometry(6, 64, 48), new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: .9, roughness: .45, metalness: .15 }));
    G.add(planet);
    G.add(new THREE.Mesh(new THREE.SphereGeometry(6.55, 48, 32), new THREE.MeshBasicMaterial({ color: 0xff9ad8, transparent: true, opacity: .12, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })));
    G.add(sprite(0xb7a4ff, 22, .25));
    const moons = [];
    for (let i = 0; i < 13; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(R(.25, .6), 20, 14), std(new THREE.Color().setHSL(R(.55, .95), .35, R(.55, .8)), { roughness: .8 }));
      const o = new THREE.Group(); o.rotation.set(R(-.5, .5), R(0, 6.28), R(-.3, .3)); m.position.x = 8.5 + i * .55; o.add(m); G.add(o); moons.push([o, R(.08, .3) * (i % 2 ? 1 : -1)]); }
    anims.push((t, dt) => { planet.rotation.y += dt * .05; moons.forEach(([o, s]) => o.rotation.y += dt * s); });
    place("magixia", G, V(0, 0, 0), 24, 7, "Magixia", "big"); }

  /* ----- Suprême Hell : 7 cercles colorés + la Hell Tower ----- */
  { const G = new THREE.Group(), cols = [["Colère", 0xff3030], ["Gourmandise", 0xff9ad5], ["Paresse", 0x5f7d3a], ["Orgueil", 0xffd23a], ["Envie", 0x3ff0ff], ["Avarice", 0x85bb65], ["Luxure", 0x3a6bff]];
    const rings = [];
    cols.forEach(([n, c], i) => { const y = -2 - i * 1.9, r = 7.2 - i * .55, ring = new THREE.Group(); ring.position.y = y;
      ring.add(new THREE.Mesh(new THREE.TorusGeometry(r, .09, 8, 90), neon(c, 1.8)).rotateX(Math.PI / 2));
      ring.add(new THREE.Mesh(new THREE.RingGeometry(r * .55, r, 64), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .14, side: THREE.DoubleSide, depthWrite: false })).rotateX(Math.PI / 2));
      for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, b = new THREE.Mesh(new THREE.BoxGeometry(.35, R(.4, 1.1), .35), std(new THREE.Color(c).multiplyScalar(.5), { emissive: c, emissiveIntensity: .35 })); b.position.set(Math.cos(a) * r * .8, .3, Math.sin(a) * r * .8); ring.add(b); }
      G.add(ring); rings.push([ring, (i % 2 ? 1 : -1) * R(.05, .14)]); });
    const tower = new THREE.Group(); tower.position.y = -17.5;
    const win = tex(128, 512, (g, w, h) => { g.fillStyle = "#07070b"; g.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 14) for (let x = 6; x < w; x += 14) if (Math.random() < .55) { g.fillStyle = Math.random() < .8 ? "#ffe7a8" : "#9fe8ff"; g.fillRect(x, y, 7, 8); } });
    const wmat = c => new THREE.MeshStandardMaterial({ color: 0x0b0b12, roughness: .3, metalness: .6, emissiveMap: win, emissive: 0xffffff, emissiveIntensity: c });
    const main = new THREE.Mesh(new THREE.BoxGeometry(1.6, 8, 1.6), wmat(1)); main.position.y = 4; tower.add(main);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(.6, 2.4, 4), std(0x111118, { metalness: .8 })); spire.position.y = 9.2; spire.rotation.y = Math.PI / 4; tower.add(spire);
    const top = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), neon(0xffffff, 3)); top.position.y = 10.5; tower.add(top);
    for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28, h = R(3, 5), b = new THREE.Mesh(new THREE.BoxGeometry(.8, h, .8), wmat(.8)); b.position.set(Math.cos(a) * 3, h / 2, Math.sin(a) * 3); tower.add(b);
      const br = new THREE.Mesh(new THREE.BoxGeometry(2.4, .14, .22), new THREE.MeshStandardMaterial({ color: 0x1a1a24, emissive: 0xffffff, emissiveIntensity: .25 })); br.position.set(Math.cos(a) * 1.6, h * .75, Math.sin(a) * 1.6); br.rotation.y = -a; tower.add(br); }
    tower.add(new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, .4, 48), std(0x15151c, { metalness: .5 })));
    tower.add(new THREE.Mesh(new THREE.TorusGeometry(4.4, .06, 6, 80), neon(0xffffff, 1.6)).rotateX(Math.PI / 2));
    G.add(tower); G.add(sprite(0xff3a3a, 30, .12));
    anims.push((t, dt) => rings.forEach(([r, s]) => r.rotation.y += dt * s));
    place("hell", G, V(0, -8, 0), 30, 9, "Suprême Hell"); }

  /* ----- Paradis ----- */
  { const G = new THREE.Group(), halos = [];
    [3.6, 5.2, 6.8, 8.4].forEach((r, i) => { const h = new THREE.Mesh(new THREE.TorusGeometry(r, .14 - i * .015, 10, 100), neon(0xffe39a, 2.2)); h.rotation.x = Math.PI / 2; h.position.y = i * 1.6 - 1; G.add(h); halos.push(h); });
    const core = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 24), neon(0xfff6dc, 2.6)); core.position.y = 1.5; G.add(core); { const _s = sprite(0xfff0c0, 22, .5); _s.position.y = 1.5; G.add(_s); }
    const clouds = new THREE.Group(); for (let i = 0; i < 40; i++) { const a = R(0, 6.28), r = R(1, 6.5), c = new THREE.Mesh(new THREE.SphereGeometry(R(.7, 1.6), 14, 10), std(0xffffff, { emissive: 0xfff3d6, emissiveIntensity: .35, roughness: 1 })); c.position.set(Math.cos(a) * r, R(-2.6, -1.6), Math.sin(a) * r); clouds.add(c); } G.add(clouds);
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28, col = new THREE.Mesh(new THREE.CylinderGeometry(.18, .2, 3.2, 12), std(0xfffaf0, { emissive: 0xffe9b0, emissiveIntensity: .25 })); col.position.set(Math.cos(a) * 3, 0, Math.sin(a) * 3); G.add(col); }
    const ray = new THREE.Mesh(new THREE.ConeGeometry(7, 26, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, opacity: .06, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); ray.position.y = 12; G.add(ray);
    const sp = []; for (let i = 0; i < 60; i++) { const s = sprite(0xffe7a0, R(.3, .7), .8); s.position.set(R(-8, 8), R(-2, 10), R(-8, 8)); G.add(s); sp.push(s); }
    anims.push((t, dt) => { halos.forEach((h, i) => h.rotation.z += dt * (i % 2 ? .2 : -.15)); sp.forEach((s, i) => { s.position.y += dt * .8; if (s.position.y > 11) s.position.y = -2; s.material.opacity = .4 + .4 * Math.sin(t * 3 + i); }); });
    place("paradis", G, V(-30, 12, -10), 26, 9, "Paradis"); }

  /* ----- Célestia : îles volantes romaines, Metatron, prison au-dessus ----- */
  { const G = new THREE.Group(), isl = [], lawC = [0x9fe8ff, 0x7dffb0, 0xc58bff, 0xffffff, 0xff7ad9, 0x5c7cff, 0x9a9aaa];
    lawC.forEach((c, i) => { const I = new THREE.Group(), a = i / 7 * 6.28, r = 7.5;
      I.position.set(Math.cos(a) * r, R(-1, 1.5), Math.sin(a) * r);
      const rock = new THREE.Mesh(new THREE.ConeGeometry(2.2, 3.4, 9), std(0x6b5b55, { roughness: .95, flatShading: true })); rock.rotation.x = Math.PI; rock.position.y = -1.9; I.add(rock);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.2, .35, 24), std(0xf3efe6, { roughness: .6 })); I.add(top);
      for (let k = 0; k < 6; k++) { const b = k / 6 * 6.28, col = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, 1.8, 10), std(0xfbf8f0)); col.position.set(Math.cos(b) * 1.3, 1.05, Math.sin(b) * 1.3); I.add(col); }
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.7, .25, 24), std(0xf0ebe0)); roof.position.y = 2.05; I.add(roof);
      const pedi = new THREE.Mesh(new THREE.ConeGeometry(1.6, .7, 24), std(0xeee6d6)); pedi.position.y = 2.5; I.add(pedi);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.42), neon(c, 2)); gem.position.y = 3.4; I.add(gem);
      G.add(I); isl.push([I, gem, R(0, 6)]); });
    const metatron = new THREE.Group();
    metatron.add(new THREE.Mesh(new THREE.DodecahedronGeometry(1.4), new THREE.MeshBasicMaterial({ color: 0x9fe8ff, wireframe: true, toneMapped: false })));
    metatron.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.7), neon(0x5ee7ff, 1.6)));
    const mr = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.TorusGeometry(2.1 + i * .35, .03, 6, 80), neon(0x9fe8ff, 1.8)); r.rotation.set(R(0, 3), R(0, 3), 0); metatron.add(r); return r; });
    G.add(metatron);
    const souls = []; for (let i = 0; i < 40; i++) { const s = sprite(0xbfefff, .5, .9); G.add(s); souls.push([s, R(0, 1), R(0, 6.28)]); }
    anims.push((t, dt) => { isl.forEach(([I, gem, ph]) => { I.position.y += Math.sin(t * .8 + ph) * dt * .25; gem.rotation.y += dt; });
      metatron.rotation.y += dt * .3; mr.forEach((r, i) => { r.rotation.x += dt * (.3 + i * .1); r.rotation.y += dt * .2; });
      souls.forEach(sv => { sv[1] -= dt * .25; if (sv[1] < 0) sv[1] = 1; const rr = 7 * sv[1] + .5; sv[0].position.set(Math.cos(sv[2] + t * .2) * rr, Math.sin(t + sv[2]) * .4, Math.sin(sv[2] + t * .2) * rr); }); });
    place("celestia", G, V(32, 10, -12), 26, 9.5, "Célestia");
    // Prison scellée au-dessus de Célestia (avant-première)
    const P = new THREE.Group();
    const cage = new THREE.Mesh(new THREE.OctahedronGeometry(2.4), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, toneMapped: false })); P.add(cage);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(1.2), new THREE.MeshStandardMaterial({ color: 0x15121f, emissive: 0x6b4bff, emissiveIntensity: .6, metalness: .8, roughness: .2 })); P.add(inner);
    const chains = []; for (let c = 0; c < 3; c++) { const ch = new THREE.Group(); for (let k = 0; k < 22; k++) { const link = new THREE.Mesh(new THREE.TorusGeometry(.22, .05, 6, 14), std(0xb8b4c8, { metalness: .9, roughness: .3 })); const a = k / 22 * 6.28; link.position.set(Math.cos(a) * 2.8, 0, Math.sin(a) * 2.8); link.rotation.y = -a; link.rotation.x = k % 2 ? Math.PI / 2 : 0; ch.add(link); } ch.rotation.set(c * 1.05, c * .7, c * .4); P.add(ch); chains.push(ch); }
    P.add(sprite(0x8a6bff, 10, .3));
    anims.push((t, dt) => { cage.rotation.y += dt * .2; inner.rotation.x += dt * .4; chains.forEach((ch, i) => ch.rotation.y += dt * (.1 + i * .05)); });
    place("prison", P, V(32, 24, -12), 12, 3.2, "🔒 Prison scellée", "lock"); }

  /* ----- Dimension éthérée et sa gardienne abstraite ----- */
  { const G = new THREE.Group();
    const gal = tex(256, 256, (g, w) => { g.fillStyle = "#12002a"; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); for (let i = 0; i < 1600; i++) { const d = Math.pow(Math.random(), .6) * 120, a = d * .06 + (i % 3) * 2.09 + R(-.3, .3); g.fillStyle = `rgba(${R(180, 255) | 0},${R(120, 200) | 0},255,${R(.3, 1)})`; g.fillRect(Math.cos(a) * d, Math.sin(a) * d, 1.6, 1.6); } });
    const portal = new THREE.Mesh(new THREE.TorusGeometry(5, .25, 12, 100), neon(0xa66bff, 2)); G.add(portal);
    const disk = new THREE.Mesh(new THREE.CircleGeometry(4.8, 64), new THREE.MeshBasicMaterial({ map: gal, transparent: true, opacity: .85, side: THREE.DoubleSide })); G.add(disk);
    const keeper = new THREE.Group(); keeper.position.z = 1.2;
    keeper.add(new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 24), new THREE.MeshStandardMaterial({ map: gal, emissiveMap: gal, emissive: 0xffffff, emissiveIntensity: .8 })));
    [-.35, .35].forEach(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), neon(0xffffff, 3)); e.position.set(x, .25, 1.12); keeper.add(e); });
    const arms = []; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + .26, curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(Math.cos(a) * 1.8, Math.sin(a) * 1.8, .6), V(Math.cos(a + .5) * 3.2, Math.sin(a + .5) * 3.2, .2), V(Math.cos(a + .9) * 3.8, Math.sin(a + .9) * 3.8, -.4)]);
      const arm = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, .16, 8), new THREE.MeshStandardMaterial({ color: 0x6b2bd9, emissive: 0x8a4bff, emissiveIntensity: .7 })); keeper.add(arm); arms.push(arm); }
    G.add(keeper); G.add(sprite(0xa66bff, 20, .3));
    anims.push((t, dt) => { disk.rotation.z -= dt * .25; keeper.rotation.z = Math.sin(t * .5) * .15; arms.forEach((a, i) => a.rotation.z = Math.sin(t * .9 + i) * .06); });
    place("etheree", G, V(0, 20, -34), 22, 6, "Dimension éthérée"); }

  /* ----- Dimension de l'ombre (prison), avec deux présences scellées ----- */
  { const G = new THREE.Group();
    G.add(new THREE.Mesh(new THREE.SphereGeometry(4, 48, 32), new THREE.MeshBasicMaterial({ color: 0x000000 })));
    G.add(new THREE.Mesh(new THREE.SphereGeometry(4.5, 48, 32), new THREE.MeshBasicMaterial({ color: 0x5a1a8a, transparent: true, opacity: .35, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })));
    const ch = []; for (let c = 0; c < 4; c++) { const g = new THREE.Group(); for (let k = 0; k < 34; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.28, .06, 6, 12), std(0x8d8a99, { metalness: .9, roughness: .35 })), a = k / 34 * 6.28; l.position.set(Math.cos(a) * 5.2, 0, Math.sin(a) * 5.2); l.rotation.y = -a; l.rotation.x = k % 2 ? Math.PI / 2 : 0; g.add(l); } g.rotation.set(c * .8, c * .5, c * .3); G.add(g); ch.push(g); }
    anims.push((t, dt) => ch.forEach((g, i) => g.rotation.y += dt * (i % 2 ? .12 : -.1)));
    place("ombre", G, V(-30, -10, 28), 24, 6, "Dimension de l'ombre");
    [["amphoreus", 0xff2a3a, V(-25, -8.5, 31)], ["agonie", 0xb14bff, V(-34.5, -11.5, 31.5)]].forEach(([id, c, p]) => {
      const g = new THREE.Group(); const core = new THREE.Mesh(new THREE.SphereGeometry(.6, 20, 14), neon(c, 1.6)); g.add(core); g.add(sprite(c, 4, .6));
      const lk = new THREE.Mesh(new THREE.TorusGeometry(.9, .07, 6, 30), std(0xb8b4c8, { metalness: .9 })); g.add(lk);
      anims.push((t) => { core.scale.setScalar(1 + .15 * Math.sin(t * 3 + p.x)); lk.rotation.x = t; lk.rotation.y = t * .7; });
      place(id, g, p, 8, 1.2, "🔒", "lock mini"); }); }

  /* ----- Le Styx et l'au-delà ----- */
  { const G = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([V(-8, 0, -4), V(-4, -1, 3), V(1, .5, -2), V(5, -.5, 4), V(9, 0, -1)]);
    const flow = tex(512, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); for (let i = 0; i <= 8; i++) gr.addColorStop(i / 8, i % 2 ? "rgba(70,90,180,.9)" : "rgba(20,25,70,.9)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    flow.wrapS = THREE.RepeatWrapping; flow.repeat.set(4, 1);
    const river = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, .7, 10), new THREE.MeshBasicMaterial({ map: flow, transparent: true, opacity: .85 })); river.scale.y = .35; G.add(river);
    const gate = new THREE.Mesh(new THREE.TorusGeometry(2.4, .2, 10, 60, Math.PI), neon(0x9ab0ff, 1.6)); gate.position.set(9, 0, -1); gate.rotation.y = Math.PI / 2; G.add(gate);
    const wisps = []; for (let i = 0; i < 30; i++) { const s = sprite(0xcfd8ff, R(.4, .9), .8); G.add(s); wisps.push([s, R(0, 1)]); }
    anims.push((t, dt) => { flow.offset.x -= dt * .25; wisps.forEach(w => { w[1] = (w[1] + dt * .06) % 1; const p = curve.getPoint(w[1]); w[0].position.set(p.x, p.y + .6 + Math.sin(t * 2 + w[1] * 20) * .3, p.z); }); });
    place("mort", G, V(26, -10, 26), 22, 8, "Le Styx et les âmes"); }

  /* ----- Limbes (T0) ----- */
  { const G = new THREE.Group(); for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(R(.6, 1.2), R(1.4, 2.6), .35), std(0x8a8a96, { roughness: 1 })); s.position.set(R(-4, 4), R(-1.5, 1.5), R(-4, 4)); s.rotation.set(R(-.4, .4), R(0, 3), R(-.4, .4)); G.add(s); }
    for (let i = 0; i < 10; i++) { const m = sprite(0x9aa0b4, R(4, 7), .12); m.position.set(R(-4, 4), R(-1, 1), R(-4, 4)); G.add(m); }
    anims.push((t, dt) => G.rotation.y += dt * .03);
    place("limbes", G, V(42, -18, 4), 18, 5, "Limbes (T0)"); }

  /* ----- Le Léviathan et la Source inconnue, très loin ----- */
  { const G = new THREE.Group(); const s1 = sprite(0xffffff, 16, 1), s2 = sprite(0xffe2b0, 40, .35); G.add(s1, s2);
    const rays = new THREE.Mesh(new THREE.RingGeometry(2, 14, 6, 1), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: .08, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })); G.add(rays);
    const bones = new THREE.Group(); for (let i = 0; i < 18; i++) { const b = new THREE.Mesh(new THREE.TorusGeometry(R(2.5, 4), .25, 6, 20, Math.PI * R(.7, 1)), std(0xd8d0c0, { roughness: 1 })); b.position.set(-12 - i * 2.2, Math.sin(i * .5) * 2, 0); b.rotation.set(0, Math.PI / 2, R(-.3, .3)); bones.add(b); } G.add(bones);
    anims.push((t, dt) => { s1.material.opacity = .8 + .2 * Math.sin(t * 2); rays.rotation.z += dt * .05; rays.lookAt(camera.position); });
    place("source", G, V(-90, 18, -80), 60, 10, "Source inconnue"); }

  /* ----- La flotte de Xianzhou (vaisseaux-îles originaux) ----- */
  { const G = new THREE.Group(), ships = [];
    const makeShip = (deck, trim, s) => { const S = new THREE.Group(); const sh = new THREE.Shape(); sh.moveTo(-3, -.9); sh.quadraticCurveTo(-2.6, 0, -3, .9); sh.lineTo(1.6, 1); sh.quadraticCurveTo(3.4, .6, 4.2, 0); sh.quadraticCurveTo(3.4, -.6, 1.6, -1); sh.closePath();
      const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .9, bevelEnabled: true, bevelSize: .15, bevelThickness: .2, bevelSegments: 2 }), std(0x4a4038, { metalness: .4, roughness: .6 })); hull.rotation.x = -Math.PI / 2; hull.position.y = -.9; S.add(hull);
      const d = new THREE.Mesh(new THREE.ShapeGeometry(sh), std(deck, { roughness: .8 })); d.rotation.x = -Math.PI / 2; d.position.y = .02; S.add(d);
      for (let k = 0; k < 5; k++) { const dm = new THREE.Mesh(new THREE.SphereGeometry(R(.3, .55), 16, 10, 0, 6.28, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xeaf6ff, transparent: true, opacity: .7, roughness: .1, emissive: 0xbfe7ff, emissiveIntensity: .3 })); dm.position.set(R(-2, 2.4), 0, R(-.5, .5)); S.add(dm); }
      const arc = new THREE.Mesh(new THREE.TorusGeometry(1.4, .07, 6, 30, Math.PI), std(trim, { metalness: .8, roughness: .3, emissive: trim, emissiveIntensity: .2 })); arc.position.set(-1.2, 0, 0); arc.rotation.y = Math.PI / 2; S.add(arc);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1.6, 6), std(trim, { metalness: .8 })); mast.position.set(-2.3, .8, 0); S.add(mast);
      for (let k = 0; k < 6; k++) { const c = new THREE.Mesh(new THREE.SphereGeometry(R(.4, .8), 12, 8), std(0xffffff, { emissive: 0xffffff, emissiveIntensity: .3, roughness: 1 })); c.position.set(R(-3.5, -2), R(.2, 1.2), R(-1.4, 1.4)); S.add(c); }
      S.add(sprite(0x9fe8ff, 9, .18)); S.scale.setScalar(s); return S; };
    [[0x4f8a52, 0xd8c08a, 1.5, V(0, 0, 0)], [0x8fae4a, 0xe0c060, .9, V(-7, 1.5, -4)], [0x4a6fa8, 0xbfd0ff, .9, V(7, 1, -5)], [0xe8e2d6, 0xd0d0d0, .8, V(-6, -1.5, 5)], [0xc9a24f, 0xffd86b, .85, V(6.5, -1, 5)]].forEach(([d, tr, s, p], i) => { const sh = makeShip(d, tr, s); sh.position.copy(p); sh.rotation.y = .3; G.add(sh); ships.push([sh, i]); });
    const xu = new THREE.Mesh(new THREE.OctahedronGeometry(.9), neon(0x5dff8a, 1.6)); xu.position.set(0, 4.5, -2); G.add(xu); { const _s = sprite(0x5dff8a, 5, .4); _s.position.set(0, 4.5, -2); G.add(_s); }
    anims.push((t, dt) => { ships.forEach(([s, i]) => s.position.y += Math.sin(t * .7 + i) * dt * .25); xu.rotation.y += dt * .8; });
    place("xianzhou", G, V(-12, 3, 42), 26, 9, "Flotte de Xianzhou"); }

  /* ----- L'Astral Express (version originale), qui parcourt la carte ----- */
  const trackCurve = new THREE.CatmullRomCurve3([V(-46, 10, 10), V(-30, 18, -30), V(0, 26, -44), V(36, 18, -32), V(50, 6, 4), V(34, -4, 40), V(0, 6, 52), V(-34, 2, 40)], true);
  { const track = new THREE.Mesh(new THREE.TubeGeometry(trackCurve, 400, .06, 6, true), ghost(0xffd9a0, .35)); scene.add(track);
    const G = new THREE.Group(), train = new THREE.Group();
    const black = std(0x101014, { metalness: .7, roughness: .3 }), gold = std(0xd6b46a, { metalness: .9, roughness: .25, emissive: 0x6a4a10, emissiveIntensity: .3 });
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(.7, .75, 4, 24), black); boiler.rotation.z = Math.PI / 2; train.add(boiler);
    for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.TorusGeometry(.74, .06, 8, 30), gold); b.position.x = -1.5 + k; b.rotation.y = Math.PI / 2; train.add(b); }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(.72, 20, 14, 0, 6.28, 0, Math.PI / 2), black); nose.rotation.z = -Math.PI / 2; nose.position.x = 2; train.add(nose);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 10), neon(0xfff2cc, 3)); lamp.position.set(2.65, .25, 0); train.add(lamp); const lg = sprite(0xffe6aa, 5, .7); lg.position.copy(lamp.position); train.add(lg);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.4), black); cab.position.set(-2.4, .3, 0); train.add(cab);
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, .8, 12), gold); stack.position.set(1, .95, 0); train.add(stack);
    [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.BoxGeometry(3.2, .08, 1.3), gold); w.position.set(-.3, -.45, sd * 1.15); w.rotation.y = sd * .25; train.add(w);
      const th = new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), neon(0x7fb8ff, 3)); th.position.set(-1.9, -.45, sd * 1.5); train.add(th); });
    for (let c = 0; c < 2; c++) { const car = new THREE.Group(); car.position.x = -4.6 - c * 3.2;
      car.add(new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.3, 1.3), black)); const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.92, .12, 1.32), gold); stripe.position.y = -.3; car.add(stripe);
      for (let k = 0; k < 4; k++) [-1, 1].forEach(sd => { const wn = new THREE.Mesh(new THREE.PlaneGeometry(.4, .35), neon(0xffe7a8, 1.6)); wn.position.set(-1 + k * .66, .2, sd * .66); wn.rotation.y = sd > 0 ? 0 : Math.PI; car.add(wn); }); train.add(car); }
    train.scale.setScalar(.8); G.add(train);
    let u = 0; const tmp = V(0, 0, 0);
    anims.push((t, dt) => { u = (u + dt * .012) % 1; const p = trackCurve.getPointAt(Math.min(.9995, u)), q = trackCurve.getPointAt(Math.min(.9995, (u + .002) % 1)); G.position.copy(p); tmp.copy(q); G.lookAt(tmp); train.rotation.y = -Math.PI / 2; places.express.pos.copy(p); });
    scene.add(G); const hit = new THREE.Mesh(new THREE.SphereGeometry(3.5, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.userData.loc = "express"; G.add(hit); hits.push(hit);
    const d = document.createElement("button"); d.type = "button"; d.className = "clabel"; d.textContent = "Astral Express"; d.dataset.loc = "express"; d.addEventListener("click", ev => { ev.stopPropagation(); open("express"); });
    const l = new CSS2DObject(d); l.position.set(0, 2.4, 0); G.add(l); G.userData.label = d;
    places.express = { pos: V(0, 0, 0), dist: 14, group: G, moving: true }; }

  /* ----- L'anneau des voies et les Anords abstraits ----- */
  const RING = 64;
  { const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(RING, .08, 6, 300), ghost(0xc9a6ff, .45)); ringMesh.rotation.x = Math.PI / 2; ringMesh.position.y = -4; scene.add(ringMesh);
    const hub = new THREE.Group(); const hl = document.createElement("button"); hl.type = "button"; hl.className = "clabel big"; hl.textContent = "Anneau des voies"; hl.addEventListener("click", ev => { ev.stopPropagation(); open("voies"); });
    const hlo = new CSS2DObject(hl); hlo.position.set(0, 0, 0); hub.add(hlo); hub.position.set(0, 2, RING + 6); scene.add(hub); places.voies = { pos: V(0, -2, RING), dist: 40, group: hub };
    const M = (c, k = 1.4) => neon(c, k), S = (c, e = .5) => std(c, { emissive: c, emissiveIntensity: e, metalness: .4, roughness: .35 });
    const build = {
      propagation: (g, c) => { g.add(new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 12), M(c))); const sp = []; for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.09, 6, 4), M(c, 1.2)); const d = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(); g.add(s); sp.push([s, d, R(0, 1)]); }
        return t => sp.forEach(([s, d, o]) => { const k = (t * .3 + o) % 1; s.position.copy(d).multiplyScalar(.6 + k * 1.6); s.scale.setScalar(1 - k); }); },
      ordre: (g, c) => { const cs = [1.6, 1.1, .6].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), new THREE.MeshBasicMaterial({ color: c, wireframe: true, toneMapped: false })); g.add(m); return m; }); return t => cs.forEach((m, i) => { m.rotation.set(t * .3 * (i + 1), t * .3 * (i + 1), 0); }); },
      beaute: (g, c) => { const ps = []; for (let i = 0; i < 24; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.28, 10, 8), S(i % 3 ? c : 0x7dffb0, .4)); p.scale.set(1, .25, .55); const a = i * 2.4, r = .15 + i * .05; p.position.set(Math.cos(a) * r, i * .06 - .5, Math.sin(a) * r); p.rotation.y = -a; g.add(p); ps.push(p); } return t => g.children.forEach((p, i) => { if (p.isMesh) p.rotation.z = Math.sin(t + i * .3) * .3; }); },
      voracite: (g, c) => { const body = new THREE.Mesh(new THREE.TorusGeometry(1, .22, 12, 60, Math.PI * 1.8), S(c, .6)); g.add(body); const head = new THREE.Mesh(new THREE.ConeGeometry(.35, .7, 12), S(c, .8)); head.position.set(1, 0, 0); head.rotation.z = Math.PI; g.add(head); return t => { g.rotation.z = t * .5; g.rotation.x = .6; }; },
      allegresse: (g, c) => { const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.6, 1), S(0xff5ad9, .5)); core.geometry.attributes.position.array.forEach((v, i, a) => { a[i] = v * R(.85, 1.2); }); g.add(core);
        const heads = [[0x9fe8ff, .5, .6, 0], [0xffcf3a, -.45, .55, .2], [0xff7ad9, 0, .75, -.4]].map(([hc, x, y, z]) => { const h = new THREE.Mesh(new THREE.SphereGeometry(.32, 14, 10), S(hc, .6)); h.position.set(x, y, z); g.add(h); const mask = new THREE.Mesh(new THREE.CircleGeometry(.18, 3 + Math.floor(R(0, 4))), M(0xffffff, 1.2)); mask.position.set(x, y, z + .3); g.add(mask); return h; });
        for (let i = 0; i < 6; i++) { const a = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .8, 4, 6), S([0xffcf3a, 0x5ee7ff, 0xff5ad9][i % 3], .5)); a.position.set(Math.cos(i) * .6, Math.sin(i * 2) * .3, Math.sin(i) * .6); a.rotation.set(R(0, 3), R(0, 3), R(0, 3)); g.add(a); }
        const orb = new THREE.Group(); g.add(orb);
        for (let i = 0; i < 6; i++) { const card = new THREE.Mesh(new THREE.BoxGeometry(.34, .48, .02), S(i % 2 ? 0xffffff : 0xff3b3b, .35)); card.position.set(Math.cos(i / 6 * 6.28) * 1.5, Math.sin(i) * .3, Math.sin(i / 6 * 6.28) * 1.5); orb.add(card); }
        const hat = new THREE.Group(); hat.add(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .4, 16), S(0x111111, .1))); const brim = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .04, 16), S(0x111111, .1)); brim.position.y = -.2; hat.add(brim); hat.position.set(0, .2, 1.7); orb.add(hat);
        const wand = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .8, 6), S(0x111111, .1)); wand.position.set(-1.7, 0, 0); wand.rotation.z = .8; orb.add(wand); const tip = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 4), M(0xffffff, 2)); tip.position.set(-1.98, .28, 0); orb.add(tip);
        const die = new THREE.Mesh(new THREE.BoxGeometry(.25, .25, .25), S(0xffffff, .3)); die.position.set(1.2, .5, -1); orb.add(die);
        return t => { orb.rotation.y = t * .8; orb.children.forEach((o, i) => { o.rotation.x = t * (1 + i * .2); o.rotation.y = t; }); core.rotation.y = t * .4; heads.forEach((h, i) => h.position.y = .6 + Math.sin(t * 2 + i * 2) * .08); g.rotation.z = Math.sin(t * 1.3) * .15; }; },
      souvenir: (g, c) => { for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.25), S(c, .5)); s.scale.set(.6, R(2, 4), .6); const a = i / 9 * 6.28; s.position.set(Math.cos(a) * .6, -.4, Math.sin(a) * .6); s.rotation.set(Math.sin(a) * .5, 0, Math.cos(a) * .5); g.add(s); }
        const orb = new THREE.Mesh(new THREE.SphereGeometry(.4, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .6, roughness: .05, emissive: c, emissiveIntensity: .4 })); orb.position.y = 1; g.add(orb); return t => { orb.position.y = 1 + Math.sin(t) * .1; g.rotation.y = t * .1; }; },
      abondance: (g, c) => { const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.08, .16, 1.4, 8), S(0xd8c08a, .3)); g.add(trunk); const leaves = []; for (let i = 0; i < 14; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(R(.15, .3), 10, 8), M(i % 3 ? c : 0xffe7a0, 1.3)); l.position.set(R(-.8, .8), R(.5, 1.3), R(-.8, .8)); g.add(l); leaves.push(l); }
        return t => leaves.forEach((l, i) => l.scale.setScalar(.8 + .3 * Math.sin(t * 2 + i))); },
      preservation: (g, c) => { [1.1, .8, .5].forEach((r, i) => g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: .25 + i * .2, emissive: c, emissiveIntensity: .3, roughness: .2 }))));
        const wall = new THREE.Group(); for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.4, .6, .25), S(0x8a6a4a, .15)); const a = i / 10 * 6.28; b.position.set(Math.cos(a) * 1.5, -.6, Math.sin(a) * 1.5); b.rotation.y = -a; wall.add(b); } g.add(wall); return t => wall.rotation.y = t * .15; },
      nihilite: (g, c) => { g.add(new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 18), new THREE.MeshBasicMaterial({ color: 0x000000 }))); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, .02, 6, 60), M(c, 1.5)); ring.rotation.x = 1.2; g.add(ring);
        const q = []; for (let i = 0; i < 30; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .06), M(c, 1.6)); p.position.copy(V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize().multiplyScalar(R(.8, 1.5))); g.add(p); q.push(p); }
        return t => q.forEach((p, i) => p.visible = Math.sin(t * 7 + i * 13.7) > .2); },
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
      equilibre: (g, c) => { g.add(new THREE.Mesh(new THREE.CylinderGeometry(.05, .08, 1.6, 8), S(c, .4))); const beam = new THREE.Group(); beam.position.y = .8; const b = new THREE.Mesh(new THREE.BoxGeometry(2, .05, .05), S(c, .5)); beam.add(b);
        [-1, 1].forEach(s => { const pan = new THREE.Mesh(new THREE.CylinderGeometry(.3, .2, .08, 16), S(0xffd86b, .5)); pan.position.set(s * .95, -.5, 0); beam.add(pan); }); g.add(beam); return t => beam.rotation.z = Math.sin(t * .9) * .25; },
      glamoth: (g, c) => { const fl = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.45 - i * .07, 1.4 - i * .12, 12, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(i % 2 ? c : 0xff7ad9).multiplyScalar(1.4), transparent: true, opacity: .55, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false })); f.position.y = .2 + i * .08; g.add(f); fl.push(f); }
        return t => fl.forEach((f, i) => { f.scale.set(1 + .12 * Math.sin(t * 8 + i), 1 + .2 * Math.sin(t * 6 + i * 2), 1 + .12 * Math.cos(t * 7 + i)); f.rotation.y = t * (i + 1) * .5; }); },
      finalite: (g) => { const cube = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), new THREE.MeshStandardMaterial({ color: 0x08080c, metalness: .9, roughness: .2 })); g.add(cube);
        for (let c = 0; c < 2; c++) { const ch = new THREE.Group(); for (let k = 0; k < 16; k++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 5, 10), std(0xb8b4c8, { metalness: .9 })); const a = k / 16 * 6.28; l.position.set(Math.cos(a) * .95, 0, Math.sin(a) * .95); l.rotation.y = -a; l.rotation.x = k % 2 ? Math.PI / 2 : 0; ch.add(l); } ch.rotation.z = c ? .8 : -.8; g.add(ch); }
        return t => cube.rotation.y = t * .1; }
    };
    VOIES.forEach((v, i) => { const a = i / VOIES.length * 6.28 + Math.PI / 2, g = new THREE.Group(), c = new THREE.Color(v.c);
      const fig = new THREE.Group(); fig.position.y = 1.6; g.add(fig); const up = build[v.id](fig, c.getHex()); if (up) anims.push((t) => up(t + i));
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, .2, 32), std(0x15121f, { metalness: .6, roughness: .3 })); g.add(pad);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.75, .05, 6, 60), neon(v.locked ? 0x8888aa : c.getHex(), 1.6)); halo.rotation.x = Math.PI / 2; halo.position.y = .12; g.add(halo);
      { const _s = sprite(c.getHex(), 7, v.locked ? .1 : .22); _s.position.y = 1.6; g.add(_s); }
      anims.push(t => { fig.position.y = 1.6 + Math.sin(t * .9 + i) * .15; });
      place("voie-" + v.id, g, V(Math.cos(a) * RING, -4, Math.sin(a) * RING), 9, 2.6, v.locked ? "🔒 ???" : v.n, "voie" + (v.locked ? " lock" : "")); }); }

  /* ----- Manalignes : veines lumineuses qui relient tout ----- */
  { const targets = ["paradis", "celestia", "etheree", "ombre", "mort", "limbes", "xianzhou", "hell"].map(id => places[id].pos);
    VOIES.forEach((v, i) => { if (i % 3 === 0) targets.push(places["voie-" + v.id].pos); });
    const flows = [];
    targets.forEach((p, i) => { const mid = p.clone().multiplyScalar(.5); mid.y += R(6, 14); const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), mid, p.clone()]);
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 60, .05, 5), ghost(i % 2 ? 0x5ee7ff : 0xc58bff, .45)));
      for (let k = 0; k < 6; k++) { const s = sprite(i % 2 ? 0x9ff4ff : 0xe0b8ff, .9, .9); scene.add(s); flows.push([s, curve, R(0, 1), R(.08, .16)]); } });
    anims.push((t, dt) => flows.forEach(f => { f[2] = (f[2] + dt * f[3]) % 1; f[0].position.copy(f[1].getPoint(f[2])); }));
    places.manalignes = { pos: V(0, 6, 0), dist: 95 }; }

  /* ----- Strates : supérieure (brume, sans rien révéler), inférieure (16 mondes) ----- */
  { const G = new THREE.Group(); for (let i = 0; i < 40; i++) { const m = sprite(i % 2 ? 0xc9b8ff : 0x9fd8ff, R(18, 40), .07); m.position.set(R(-70, 70), R(-4, 4), R(-70, 70)); G.add(m); }
    G.add(new THREE.Mesh(new THREE.RingGeometry(30, 90, 96), new THREE.MeshBasicMaterial({ color: 0xbfb0ff, transparent: true, opacity: .05, side: THREE.DoubleSide, depthWrite: false })).rotateX(Math.PI / 2));
    anims.push((t, dt) => G.rotation.y += dt * .01);
    place("sup", G, V(0, 62, 0), 70, 14, "Strate supérieure", "dim"); }
  { const G = new THREE.Group(), ws = [];
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28, isCI = i === 5, w = new THREE.Mesh(new THREE.SphereGeometry(isCI ? 2.2 : R(1, 1.8), 24, 16), std(new THREE.Color().setHSL(R(0, 1), .45, .5), { emissive: isCI ? 0x5ee7ff : 0x000000, emissiveIntensity: isCI ? .4 : 0 }));
      w.position.set(Math.cos(a) * 30, R(-2, 2), Math.sin(a) * 30); G.add(w); ws.push(w);
      if (isCI) { const r = new THREE.Mesh(new THREE.TorusGeometry(3, .08, 6, 50), neon(0x5ee7ff, 2)); r.position.copy(w.position); r.rotation.x = Math.PI / 2; G.add(r); const d = document.createElement("span"); d.className = "clabel dim mini"; d.textContent = "Monde du Codex Infinitum"; const l = new CSS2DObject(d); l.position.copy(w.position).add(V(0, 3.4, 0)); G.add(l); } }
    G.add(new THREE.Mesh(new THREE.RingGeometry(24, 36, 96), new THREE.MeshBasicMaterial({ color: 0x5ee7ff, transparent: true, opacity: .05, side: THREE.DoubleSide, depthWrite: false })).rotateX(Math.PI / 2));
    anims.push((t, dt) => { G.rotation.y += dt * .02; ws.forEach((w, i) => w.rotation.y += dt * .3); });
    place("inf", G, V(0, -62, 0), 75, 14, "Strate inférieure · 16 mondes"); }
  /* ----- Humatas (T0) : 4 galaxies lointaines ----- */
  { const names = ["Emus", "Aera", "Fuego", "Vera"], cols = [0xffd2a6, 0x9fe8ff, 0xff8a6a, 0xc8a6ff];
    names.forEach((n, i) => { const G = new THREE.Group(), N = 900, p = new Float32Array(N * 3); for (let k = 0; k < N; k++) { const d = Math.pow(Math.random(), .7) * 10, a = d * .7 + (k % 2) * Math.PI + R(-.3, .3); p.set([Math.cos(a) * d, R(-.4, .4), Math.sin(a) * d], k * 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); G.add(new THREE.Points(g, new THREE.PointsMaterial({ size: .35, color: new THREE.Color(cols[i]).multiplyScalar(1.4), toneMapped: false, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending })));
      G.add(sprite(cols[i], 8, .5)); G.rotation.set(R(.3, .9), 0, R(-.3, .3)); anims.push((t, dt) => G.rotation.y += dt * .05);
      const a = i / 4 * 6.28 + .6; const gp = V(Math.cos(a) * 105, 40, Math.sin(a) * 105);
      if (i === 0) place("humatas", G, gp, 60, 11, "Humatas (T0) · " + n, "dim"); else { G.position.copy(gp); scene.add(G); const h = new THREE.Mesh(new THREE.SphereGeometry(11, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); h.userData.loc = "humatas"; G.add(h); hits.push(h);
        const d = document.createElement("span"); d.className = "clabel dim mini"; d.textContent = n; const l = new CSS2DObject(d); l.position.set(0, 9, 0); G.add(l); } }); }

  /* ---------- Interaction ---------- */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let downAt = null, hoverId = null, tween = null;
  const pick = e => { const r = renderer.domElement.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, camera); const hit = ray.intersectObjects(hits, false)[0]; return hit ? hit.object.userData.loc : null; };
  const el = renderer.domElement;
  const onDown = e => { downAt = [e.clientX, e.clientY]; if (tween) tween = null; };
  const onUp = e => { if (!downAt) return; const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); downAt = null; if (moved > 6) return; const id = pick(e); if (id) open(id); };
  const onMove = e => { if (e.pointerType !== "mouse") return; const id = pick(e); if (id !== hoverId) { hoverId = id; el.style.cursor = id ? "pointer" : "grab"; root.querySelectorAll(".clabel.hover").forEach(x => x.classList.remove("hover")); if (id && places[id] && places[id].group && places[id].group.userData.label) places[id].group.userData.label.classList.add("hover"); } };
  el.addEventListener("pointerdown", onDown); el.addEventListener("pointerup", onUp); el.addEventListener("pointermove", onMove);
  flyTo = id => { const p = places[id]; if (!p) return; const target = p.pos.clone(); const dir = camera.position.clone().sub(controls.target).normalize(); dir.y = Math.max(dir.y, .25); dir.normalize();
    const to = target.clone().add(dir.multiplyScalar(p.dist)); tween = { t0: performance.now(), d: 1300, fromP: camera.position.clone(), toP: to, fromT: controls.target.clone(), toT: target, follow: p.moving ? p : null }; sfx("whoosh", 0, .8, .5); };
  highlight = id => { root.querySelectorAll(".clabel.sel").forEach(x => x.classList.remove("sel")); if (id && places[id] && places[id].group && places[id].group.userData.label) places[id].group.userData.label.classList.add("sel"); };
  root.querySelector(".chome").addEventListener("click", () => { tween = { t0: performance.now(), d: 1400, fromP: camera.position.clone(), toP: V(0, 46, 120), fromT: controls.target.clone(), toT: V(0, -2, 0) }; closeP(); });

  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h); labels.setSize(w, h); composer.setSize(w, h); bloom.setSize(w / 2, h / 2); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  let raf = 0, last = performance.now(), alive = true;
  // arrivée : la caméra plonge depuis très loin
  tween = { t0: performance.now(), d: 2600, fromP: V(0, 160, 300), toP: V(0, 46, 120), fromT: V(0, 0, 0), toT: V(0, -2, 0) };
  const frame = now => { if (!alive) return; raf = requestAnimationFrame(frame); const dt = Math.max(0, Math.min(.05, (now - last) / 1000)), t = now / 1000; last = now;
    anims.forEach(f => f(t, dt));
    if (tween) { const k = Math.min(1, (now - tween.t0) / tween.d), e = ease(k); if (tween.follow) tween.toT.copy(tween.follow.pos), tween.toP.copy(tween.follow.pos).add(V(10, 6, 10));
      camera.position.lerpVectors(tween.fromP, tween.toP, e); controls.target.lerpVectors(tween.fromT, tween.toT, e); if (k >= 1) tween = null; }
    controls.update(); composer.render(); labels.render(scene, camera); };
  loading.remove(); raf = requestAnimationFrame(frame);
  return { dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); el.removeEventListener("pointerdown", onDown); el.removeEventListener("pointerup", onUp); el.removeEventListener("pointermove", onMove);
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); renderer.dispose(); composer.dispose && composer.dispose(); } };
}
