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
    d: "Pendant que les autres crient, tu prépares. Ton calme fait plus peur que n'importe quelle menace, et tu gardes toujours une carte dans la manche, ou un canon dans un portail. On te sous-estime une fois. Jamais deux." },
  herta: { n: "Madame Herta", t: "Le génie qui s'ennuie", c: "#c08bff", q: "Je n'étais pas dedans. Alors pas vraiment.", go: "fybilis-t1-c9",
    d: "Tu comprends vite, trop vite, et attendre les autres t'épuise. Tu poses la seule question qui compte pendant que tout le monde regarde l'explosion. Et si tu aides quelqu'un en secret, tu nieras jusqu'au bout." },
  phantylie: { n: "Phantylie", t: "L'élégance, jusqu'au premier caillou", c: "#ff6fae", q: "Putain, j'en ai marre. Je me casse.", go: "fybilis-t1-c5",
    d: "Tu gardes un calme superbe et un petit sourire en toute circonstance. Presque toute. Parce que le jour où l'on t'interrompt trois fois de suite, la grande classe s'évapore et tu claques la porte." },
  lygus: { n: "Lygus", t: "Le mépris méthodique", c: "#7fb4c9", img: 1, q: "C'était pathétique.", go: "persos-lygus",
    d: "Tu regardes, tu notes, et tu donnes ton avis même quand personne ne l'a demandé. Rien n'est laissé au hasard dans ce que tu prépares. Tu as rarement tort, et c'est justement ce qui agace les gens." },
  stormy: { n: "Stormy", t: "Agir d'abord, réfléchir jamais", c: "#ffb03a", q: "Je trouve les six pierres d'infinité et je supprime la moitié de l'univers.", go: "fybilis-t1-c6",
    d: "Tu avais un plan. Enfin, quelqu'un en avait un, et tu as fait autre chose. Mordre une démone t'a semblé une bonne idée sur le moment. Tu te relèves à chaque fois, et sans toi, on s'ennuierait énormément." },
  icy: { n: "Icy", t: "La reine de la réplique glaciale", c: "#a8ecff", q: "Mais qu'est-ce que tu racontes comme connerie ?!", go: "fybilis-sp-opposition-a1",
    d: "Tu as l'impression d'être la seule personne qui suit dans ce groupe, et tu le fais savoir. Tes piques sont précises, tes exigences aussi. Mais quand quelqu'un tombe, tu l'attrapes par le bras et tu le ramènes." },
  zephiro: { n: "Zephiro", t: "Trois phrases et tout le monde obéit", c: "#d5d8ee", q: "Rentrez chez vous.", go: "fybilis-t1-c8",
    d: "Tu ne hausses jamais la voix, tu n'en as pas besoin. Tu arrives, tu règles le problème, tu repars. Les gens cherchent encore ce que tu penses vraiment, et tu ne les aideras pas." },
  kafka: { n: "Kafka", t: "La curiosité qui ouvre les vieilles portes", c: "#ff9fb2", q: "Je savais même pas que cette salle existait.", go: "fybilis-t1-c8",
    d: "Tu poses la question que personne n'ose poser, avec un grand sourire. Tu aides volontiers, tu guides les autres, et tu finis toujours par découvrir ce qu'on voulait te cacher. Surtout si ça concerne ta famille." },
  zero: { n: "Zéro", t: "Celle qui multiplie les autres", c: "#f2f2f2", q: "On va leur montrer pourquoi on est les connasses.", go: "fybilis-t1-c8",
    d: "Tu parles peu, mais tu trouves la phrase qui remet tout le monde debout. Tu arrives au bon moment, tu poses la main au bon endroit, et l'idée de quelqu'un d'autre devient dix fois plus grande grâce à toi." },
  layla: { n: "Layla", t: "Pirate, héroïne et mauvaise foi", c: "#5aa7ff", q: "Donc on est venues pour les voler, les tuer et les manger.", go: "fybilis-sp-opposition-a1",
    d: "Tu débarques au dernier moment, tu sauves tout le monde, et tu insultes tes amis pour dire bonjour. Tu as ta propre idée de la justice. Elle est douteuse, mais elle est efficace." },
  flora: { n: "Flora", t: "La rose qu'on a oublié d'annoncer", c: "#86e07a", q: "Tu as oublié de dire que j'étais là.", go: "fybilis-sp-opposition-a1",
    d: "Tu es d'une douceur désarmante, et on oublie parfois que tu es dans la pièce. Grosse erreur : tu viens de réduire un navire en morceaux avec des plantes, et tu descends de ta rose comme si de rien n'était." },
  hikaru: { n: "Hikaru", t: "Le passager qui en dit trop peu", c: "#ffe39a", q: "C'est déjà pas mal.", go: "fybilis-sp-opposition-a1",
    d: "Trois mots te suffisent, et c'est déjà beaucoup. Tu gardes tes secrets, tu dors mal, et les autres sentent bien qu'il y a une longue histoire derrière ton silence. Tu la raconteras un jour. Peut-être." },
  raiden: { n: "Raiden", t: "La déesse que tout ennuie", c: "#9a6bff", q: "J'me fais chier.", go: "fybilis-god-e2",
    d: "Tu as des goûts de luxe, zéro patience et une façon très personnelle de résoudre les problèmes. Les critiques glissent sur toi : tu ne vois pas du tout de quoi on parle. Au moins, avec toi, le dessert est toujours grand." },
  archelino: { n: "Archelino", t: "La divine tête en l'air", c: "#ff7d7d", img: 1, q: "Ok, là tu m'intéresses !", go: "persos-archelino",
    d: "Les noms, les dates, les gens qui t'en veulent : tout ça s'efface très vite. Tu adores les potins, tu ris de ce qui devrait t'inquiéter, et derrière cette légèreté, il y a une question que tu évites soigneusement." },
  jingliu: { n: "Jingliu", t: "La lune au tranchant parfait", c: "#b9d2ff", q: "Attends, donc c'est pas une maladie ?", go: "fybilis-t1-c10",
    d: "Discipline, précision, et une pique bien placée pour les vieux amis. Tu fais les choses à fond ou pas du tout. Il y a juste deux ou trois sujets tout simples sur lesquels personne n'a pensé à t'informer." },
  nihilux: { n: "Nihilux", t: "Celle qui vole la narration", c: "#ff5fd2", q: "Je m'appelle Nihilux !", go: "fybilis-t1-c9",
    d: "Le silence des autres est une invitation, et leur tour de parole aussi. Quand une situation cesse de t'amuser, tu l'arrêtes toi-même. On ne sait jamais où tu es, mais on sait toujours quand tu arrives." },
  musa: { n: "Musa", t: "La mélodie tombée du ciel", c: "#ff8f6b", q: "...C'est... c'est magnifique…", go: "fybilis-e404-c1",
    d: "Tu es capable d'admirer le paysage en pleine chute libre. On te sous-estime à cause de l'étiquette qu'on t'a collée, alors que ton corps trouve le rythme tout seul. Tu hurles un peu, puis tu gagnes." },
  miku: { n: "Hatsune Miku", t: "Le secours qui passe par les toits", c: "#4fe0d2", q: "T'as failli te faire démonter, tu sais ça ?", go: "fybilis-e404-c1",
    d: "Tu connais les raccourcis, les planques et les gens à éviter. Quand quelqu'un a des ennuis, tu l'attrapes par le bras d'abord et tu te présentes ensuite. Avec toi, on est en sécurité, mais on court beaucoup." },
  focalors: { n: "Focalors", t: "Le sacrifice servi avec du thé", c: "#69c8ff", q: "Est-ce que tu apprécies... ton eau ?", go: "fybilis-god-e3",
    d: "Les conversations te rendent un peu bizarre, mais tes décisions sont immenses. Pour les tiens, tu donnerais tout, et tu l'annoncerais sur un ton poli entre deux gorgées. Laisse les autres t'aider, de temps en temps." },
  techna: { n: "Techna", t: "La hotline de l'apocalypse", c: "#c6f25a", q: "Hotline des Winx. Bonjour", go: "fybilis-e404-c1",
    d: "Tu réponds en deux secondes, tu as le bon outil, et tu connais la procédure. Ton calme professionnel tient jusqu'au mot « apocalypse ». Après, tu cries, mais tu cries des consignes très claires." }
};
/* [texte de la réponse, 3 points, 2 points, 1 point] */
export const QS = [
  ["7 h 30. Ton réveil sonne.", [
    ["Ça fait deux heures que je travaille.", "alphard", "techna", "fubuki"],
    ["Je l'écrase d'une main et je me rendors.", "amy", "zankhou", "raiden"],
    ["Cinq alarmes plus tard, je cours en hurlant.", "lya", "musa", "bloom"],
    ["Je l'ai éteint à 7 h 29. Tout se passe comme prévu.", "unissouhait", "lygus", "darcie"]]],
  ["Quelqu'un traverse le mur de ta chambre comme s'il n'existait pas.", [
    ["J'attaque. Les questions, c'est pour après.", "bloom", "stormy", "feixiao"],
    ["« Attends, comment tu fais ça ? Et est-ce que c'est breveté ? »", "fadia", "kafka", "herta"],
    ["Je crie, puis je me cache derrière mon oreiller.", "menthe", "lya", "hikaru"],
    ["Le quelqu'un, c'est moi.", "anna", "nihilux", "aventurine"]]],
  ["Dans ton groupe d'amis, c'est toi qui…", [
    ["organises tout, sinon rien ne se fait.", "ocillia", "alphard", "zero"],
    ["chambres tout le monde, surtout ceux que tu préfères.", "shadow", "layla", "nihilux"],
    ["parles peu, mais quand tu parles, on t'écoute.", "fubuki", "zephiro", "focalors"],
    ["es là depuis une heure sans que personne l'ait remarqué.", "flora", "hikaru", "darcie"]]],
  ["Soirée jeux de société. Ta stratégie ?", [
    ["Tout miser au premier tour, avec le sourire.", "aventurine", "feixiao", "fadia"],
    ["J'ai lu les règles. Et trouvé la faille.", "darcie", "herta", "lygus"],
    ["Je laisse les autres croire qu'ils gagnent.", "anna", "asat", "phantylie"],
    ["Il y avait des règles ?", "stormy", "archelino", "layla"]]],
  ["On t'insulte devant tout le monde.", [
    ["Je réponds dix fois pire, très calmement.", "zankhou", "shadow", "amy"],
    ["« Merci, toi aussi tu m'as manqué. » Puis on va manger ensemble.", "layla", "zero", "feixiao"],
    ["Je le regarde. Il s'excuse.", "zephiro", "jingliu", "alphard"],
    ["Je lui montre ce qu'est une vraie insulte.", "icy", "lya", "phantylie"]]],
  ["Choisis un pouvoir.", [
    ["Un feu que rien ne peut éteindre.", "bloom", "fubuki", "layla"],
    ["Absorber les coups destinés aux autres.", "ocillia", "menthe", "hikaru"],
    ["Voir toutes les probabilités à l'avance.", "asat", "lygus", "aventurine"],
    ["La vitesse et la fureur du vent.", "feixiao", "jingliu", "alphard"]]],
  ["Ton plus gros défaut ?", [
    ["Je dis que tout va bien. Tout ne va pas bien.", "aventurine", "alphard", "anna"],
    ["Je m'excuse même quand on me marche sur le pied.", "menthe", "focalors", "musa"],
    ["Les gens lents m'exaspèrent, et ils le sont tous.", "lygus", "icy", "darcie"],
    ["J'oublie les noms, les anniversaires et parfois mes ennemis.", "archelino", "raiden", "kafka"]]],
  ["Ton samedi soir idéal ?", [
    ["Un feu de camp, des légendes et des amis qui n'y comprennent rien.", "shadow", "kafka", "nihilux"],
    ["Un concert, au premier rang, à en perdre la voix.", "musa", "bloom", "feixiao"],
    ["Trois écrans, un nid de câbles et personne pour me déranger.", "techna", "fadia", "stormy"],
    ["Un bon plat, du calme, et qu'on me laisse tranquille.", "zankhou", "amy", "zephiro"]]],
  ["Ton plan vient de tomber à l'eau.", [
    ["J'improvise. C'est là que je suis au meilleur de ma forme.", "feixiao", "miku", "bloom"],
    ["« On s'adapte. » Deuxième plan, tout de suite.", "alphard", "ocillia", "techna"],
    ["Tombé à l'eau ? C'était justement ça, le plan.", "darcie", "unissouhait", "anna"],
    ["Enfin ! Ça devenait trop prévisible.", "asat", "nihilux", "aventurine"]]],
  ["Quelqu'un que tu aimes est en danger.", [
    ["Je fonce avant même d'avoir réfléchi.", "lya", "bloom", "musa"],
    ["Je paie le prix qu'il faut, même si le prix, c'est moi.", "focalors", "fubuki", "jingliu"],
    ["Je le sauve, puis je l'engueule.", "fubuki", "icy", "alphard"],
    ["Je l'attrape par le bras et on file par les toits.", "miku", "layla", "feixiao"]]],
  ["Qu'est-ce qui te fait vraiment vibrer ?", [
    ["Un adversaire enfin à ma hauteur.", "jingliu", "zankhou", "shadow"],
    ["Comprendre un truc que personne n'a jamais compris.", "herta", "fadia", "techna"],
    ["Découvrir ce qu'on essaie de me cacher.", "kafka", "darcie", "hikaru"],
    ["Changer le monde, qu'il soit d'accord ou non.", "unissouhait", "phantylie", "anna"]]],
  ["Une porte scellée. Dessus : « Ne surtout pas ouvrir ». Tu…", [
    ["l'ouvres. Évidemment.", "shadow", "asat", "aventurine"],
    ["passes devant sans un mot. Tu sais ce qu'il y a derrière.", "hikaru", "zephiro", "fubuki"],
    ["la démontes pour voir comment elle marche.", "fadia", "techna", "stormy"],
    ["l'enfonces sans le faire exprès, en t'appuyant dessus.", "amy", "musa", "zankhou"]]],
  ["On t'envoie un message vocal de six minutes.", [
    ["Je réponds « Ok. »", "zephiro", "hikaru", "darcie"],
    ["Je l'écoute en accéléré et je corrige les erreurs.", "herta", "lygus", "fadia"],
    ["J'en renvoie un de douze minutes.", "nihilux", "archelino", "asat"],
    ["Je l'écoute en entier, et j'ai trois questions.", "kafka", "ocillia", "flora"]]],
  ["Quelqu'un te confie un secret.", [
    ["Je le garde bien au chaud. Il servira.", "darcie", "anna", "asat"],
    ["Personne ne pensera à me demander, comme d'habitude.", "flora", "menthe", "focalors"],
    ["« Ah, c'était un secret ? » Trop tard.", "archelino", "stormy", "lya"],
    ["J'en avais déjà un beaucoup plus gros.", "hikaru", "fubuki", "jingliu"]]],
  ["À quoi ressemble ta chambre ?", [
    ["Un lit gigantesque. Le reste est secondaire.", "raiden", "amy", "zankhou"],
    ["Des câbles, tous étiquetés, par couleur et par urgence.", "techna", "alphard", "herta"],
    ["Une planque avec deux sorties de secours.", "miku", "darcie", "lygus"],
    ["Une jungle. Quelque part, il y a un lit.", "flora", "focalors", "fubuki"]]],
  ["Contrôle surprise !", [
    ["Je réponds au hasard, avec une confiance totale.", "stormy", "aventurine", "anna"],
    ["Je corrige l'énoncé.", "herta", "unissouhait", "darcie"],
    ["Je panique, je pleure, je rends quatre pages.", "menthe", "focalors", "lya"],
    ["Je triche, et je partage avec toute la classe.", "layla", "shadow", "asat"]]],
  ["Tu dois faire un discours devant une foule.", [
    ["Solennel et magnifique, jusqu'au premier projectile.", "phantylie", "raiden", "archelino"],
    ["Tout le monde applaudit. C'est plus prudent.", "unissouhait", "raiden", "zankhou"],
    ["Une seule phrase, et on y va.", "zero", "feixiao", "bloom"],
    ["Ce n'était pas mon tour, mais j'ai pris le micro.", "nihilux", "musa", "aventurine"]]],
  ["Ton petit-déjeuner ?", [
    ["Trop petit. Demain, j'en veux le double.", "raiden", "icy", "herta"],
    ["Des pâtes au beurre. Oui, le matin.", "zankhou", "stormy", "layla"],
    ["Un café, debout, entre deux urgences.", "alphard", "zero", "miku"],
    ["Du thé, un invité et une conversation un peu gênante.", "focalors", "flora", "menthe"]]],
  ["Dans un jeu vidéo, tu choisis…", [
    ["la classe la plus faible, parce qu'elle est jolie.", "musa", "flora", "menthe"],
    ["celle qui connaît tous les raccourcis.", "miku", "feixiao", "bloom"],
    ["celle qui a deux armes beaucoup trop grosses.", "stormy", "amy", "layla"],
    ["la même depuis mille parties. Tu ne perds plus.", "jingliu", "herta", "fadia"]]],
  ["Tes amis sont partis en voyage sans toi.", [
    ["Ils s'en rendront compte dans deux heures.", "flora", "hikaru", "focalors"],
    ["J'appelle. Ils vont m'entendre même sans téléphone.", "icy", "lya", "herta"],
    ["Je les rattrape en marchant.", "amy", "asat", "aventurine"],
    ["Très bien. Je m'en vais aussi. Pour toujours.", "phantylie", "raiden", "anna"]]],
  ["Un enfant te demande d'où viennent les étoiles.", [
    ["« J'étais là quand elles sont apparues. »", "fubuki", "jingliu", "zephiro"],
    ["« Elles meurent. Comme tout le reste. »", "lygus", "phantylie", "unissouhait"],
    ["« Je sais pas, viens, on va chercher ! »", "kafka", "miku", "layla"],
    ["Je lui raconte la version la plus belle.", "bloom", "musa", "lya"]]],
  ["Comment tu voyages ?", [
    ["À l'abordage, avec un détour non prévu.", "layla", "stormy", "archelino"],
    ["Avec ma maison, comme ça je n'ai rien à expliquer.", "hikaru", "fadia", "kafka"],
    ["Je lance une pièce et je vais où elle me dit.", "aventurine", "asat", "shadow"],
    ["Itinéraire, trois plans de secours et une trousse d'urgence.", "techna", "ocillia", "herta"]]],
  ["Quelqu'un te passe devant dans la file.", [
    ["La file entière était à moi, de toute façon.", "raiden", "unissouhait", "lygus"],
    ["Je hurle. La file entière se retourne.", "lya", "icy", "herta"],
    ["Je me place derrière lui. Il finit par partir tout seul.", "zephiro", "darcie", "jingliu"],
    ["Il y avait une file ?", "archelino", "amy", "zankhou"]]],
  ["On te remet un trophée.", [
    ["J'ai la larme à l'œil avant même de l'avoir touché.", "musa", "menthe", "hikaru"],
    ["Je cherche à qui il devait vraiment revenir.", "jingliu", "focalors", "flora"],
    ["Je remercie longuement la personne sans qui rien n'aurait été possible : moi.", "nihilux", "phantylie", "unissouhait"],
    ["« Merci. Je peux y aller ? »", "feixiao", "zephiro", "miku"]]],
  ["Tu casses le vase préféré de quelqu'un.", [
    ["Je m'excuse auprès de la personne. Et auprès du vase.", "menthe", "flora", "lya"],
    ["Regarde comme les morceaux sont bien tombés !", "asat", "archelino", "anna"],
    ["C'est la personne à côté de moi.", "icy", "shadow", "nihilux"],
    ["Je propose de le remplacer, de le payer et de disparaître.", "focalors", "menthe", "musa"]]],
  ["Ta spécialité, en plein combat ?", [
    ["Donner aux autres la force qui leur manque.", "zero", "ocillia", "techna"],
    ["La vanne au pire moment possible.", "shadow", "nihilux", "zankhou"],
    ["Commenter la médiocrité générale.", "lygus", "herta", "darcie"],
    ["« C'est tout ? »", "anna", "phantylie", "unissouhait"]]],
  ["On t'offre un royaume.", [
    ["Je double la commande de desserts.", "raiden", "zankhou", "amy"],
    ["Je travaille encore plus qu'avant.", "alphard", "unissouhait", "lygus"],
    ["Je visite toutes les pièces, surtout celles qui sont fermées.", "kafka", "archelino", "flora"],
    ["J'en demande un deuxième. Celui-là est déjà fini.", "anna", "aventurine", "shadow"]]],
  ["Ton animal de compagnie idéal ?", [
    ["Un robot que j'ai construit. Il a mordu le voisin.", "fadia", "techna", "stormy"],
    ["Un perroquet qui insulte les visiteurs.", "layla", "icy", "miku"],
    ["Un animal qui obéit. Donc pas un chat.", "icy", "jingliu", "zephiro"],
    ["Un vieux chien de garde qui ne dort que d'un œil.", "jingliu", "fubuki", "feixiao"]]],
  ["Le dernier message que tu as envoyé ?", [
    ["« Salut... »", "hikaru", "menthe", "zephiro"],
    ["« URGENT !!!! » Ce n'était pas urgent.", "techna", "lya", "fadia"],
    ["« J'arrive !!! » Je suis déjà en route.", "bloom", "miku", "kafka"],
    ["« On est en bas. »", "zero", "layla", "stormy"]]],
  ["Tu as une heure de libre, sans prévenir.", [
    ["J'avance le travail des autres.", "ocillia", "techna", "zero"],
    ["Je repère les passages discrets du quartier.", "miku", "kafka", "flora"],
    ["Une heure ? Il m'en a fallu dix minutes pour finir.", "herta", "fadia", "lygus"],
    ["Un air me vient, et je ne vois pas l'heure passer.", "musa", "bloom", "feixiao"]]],
  ["De quoi tu as le plus peur ?", [
    ["De ne pas être à la hauteur.", "lya", "zero", "icy"],
    ["Du ridicule. Surtout avec des cailloux.", "phantylie", "raiden", "archelino"],
    ["De perdre encore quelqu'un.", "fubuki", "ocillia", "focalors"],
    ["De tout gagner. Et après ?", "aventurine", "anna", "nihilux"]]],
  ["Une grande fête est organisée. Toi, tu…", [
    ["arrives en retard exprès, pour l'entrée.", "nihilux", "phantylie", "icy"],
    ["racontes des potins sur tous les invités.", "archelino", "kafka", "stormy"],
    ["es au buffet. Tu n'es pas là pour discuter.", "zankhou", "hikaru", "jingliu"],
    ["restes dans un coin et repars en sachant tout.", "darcie", "zephiro", "unissouhait"]]],
  ["Un immense trou s'ouvre sous tes pieds.", [
    ["Je ne tombe pas : j'avais déjà sauté, pour voir.", "stormy", "bloom", "archelino"],
    ["Le trou a eu plus mal que moi.", "amy", "zero", "zankhou"],
    ["J'attends. Je finirai bien par arriver.", "zephiro", "amy", "fubuki"],
    ["Je pousse les autres hors de danger avant de tomber.", "focalors", "ocillia", "techna"]]],
  ["Un ami a fait une énorme erreur.", [
    ["On la répare ensemble, étape par étape.", "ocillia", "zero", "alphard"],
    ["C'est fait, c'est fait. On court !", "feixiao", "miku", "layla"],
    ["Je la lui rappellerai chaque année.", "lygus", "shadow", "asat"],
    ["« On est là. » Et c'est tout ce qu'il y a à dire.", "zero", "flora", "kafka"]]],
  ["La fin du monde est pour demain.", [
    ["Demain ? J'avais prévu jeudi.", "unissouhait", "anna", "lygus"],
    ["Parfait, j'ai une invention à tester.", "fadia", "alphard", "zero"],
    ["Je parie qu'elle sera en retard.", "asat", "aventurine", "shadow"],
    ["Pas sans que je finisse mon discours.", "phantylie", "nihilux", "raiden"]]]
];
const MAX = {}; for (const k in CHARS) MAX[k] = QS.reduce((s, [, A]) => s + Math.max(...A.map(a => a[1] === k ? 3 : a[2] === k ? 2 : a[3] === k ? 1 : 0)), 0);
export function score(ans) {
  const s = {}, m = {}; for (const k in CHARS) s[k] = m[k] = 0;
  ans.forEach((a, i) => { const r = QS[i][1][a]; s[r[1]] += 3; s[r[2]] += 2; s[r[3]] += 1; m[r[1]]++; });
  return Object.keys(CHARS).map(k => ({ k, p: s[k] / MAX[k], m: m[k], s: s[k] })).sort((a, b) => b.p - a.p || b.m - a.m || b.s - a.s);
}

/* Emblèmes des personnages qui n'ont pas de portrait sur le site */
const EM = {
  herta: '<path d="M30 140 C60 122 140 122 170 140 C140 160 60 160 30 140 Z"/><path d="M62 130 C70 96 84 60 118 30 C116 56 128 74 138 130"/><path d="M66 114 C88 124 114 124 134 112"/><circle cx="100" cy="118" r="6"/>',
  phantylie: '<circle cx="100" cy="96" r="24"/><path d="M100 72 C92 54 96 42 100 28 C104 42 108 54 100 72 M76 96 C58 92 46 96 34 90 M124 96 C142 92 154 96 166 90"/><path d="M100 160 C66 160 52 138 46 116 C68 118 86 130 100 160 C114 130 132 118 154 116 C148 138 134 160 100 160 Z"/>',
  stormy: '<rect x="34" y="42" width="58" height="34" rx="6" transform="rotate(-38 63 59)"/><path d="M76 74 L142 158"/><rect x="108" y="42" width="58" height="34" rx="6" transform="rotate(38 137 59)"/><path d="M124 74 L58 158"/>',
  icy: '<path d="M100 32 V168 M41 66 L159 134 M159 66 L41 134"/><path d="M84 46 L100 62 L116 46 M84 154 L100 138 L116 154 M46 88 L67 81 L62 59 M154 112 L133 119 L138 141 M154 88 L133 81 L138 59 M46 112 L67 119 L62 141"/>',
  zephiro: '<circle cx="100" cy="100" r="34" fill="currentColor" fill-opacity=".12"/><circle cx="100" cy="100" r="46"/><path d="M36 126 C70 150 150 128 166 76 M34 124 C24 104 50 84 58 80"/><circle cx="90" cy="98" r="3"/><circle cx="110" cy="98" r="3"/>',
  kafka: '<circle cx="88" cy="86" r="40"/><path d="M117 115 L156 154"/><path d="M76 78 C76 62 102 62 102 78 C102 88 89 88 89 98 M89 110 V111"/>',
  zero: '<ellipse cx="100" cy="100" rx="24" ry="36"/><ellipse cx="100" cy="100" rx="42" ry="54" stroke-opacity=".65"/><ellipse cx="100" cy="100" rx="60" ry="72" stroke-opacity=".35"/>',
  layla: '<circle cx="100" cy="46" r="12"/><path d="M100 58 V158 M72 76 H128"/><path d="M46 118 C50 146 74 158 100 158 C126 158 150 146 154 118 M46 118 L36 134 M46 118 L62 128 M154 118 L164 134 M154 118 L138 128"/>',
  flora: '<path d="M100 78 C92 70 96 58 106 60 C118 62 118 82 102 86 C82 90 74 66 90 52 C110 36 138 54 132 80 C126 106 84 112 70 86 C58 62 74 40 90 36"/><path d="M100 108 V168 M100 140 C120 140 132 130 136 116 C118 114 104 122 100 140 M100 152 C82 152 70 144 66 130 C82 130 96 136 100 152"/>',
  hikaru: '<path d="M78 62 H122 L134 140 H66 Z"/><path d="M84 62 C84 36 116 36 116 62 M60 140 H140 V154 H60 Z"/><path d="M100 82 C114 98 114 116 100 120 C86 116 86 98 100 82 Z"/>',
  raiden: '<path d="M112 28 L62 108 H96 L84 172 L142 84 H106 Z"/><path d="M44 58 L56 66 M40 132 L54 126 M158 60 L146 66 M160 134 L146 126"/>',
  jingliu: '<path d="M128 40 C84 44 62 84 78 122 C88 146 112 158 136 152 C104 146 88 118 94 88 C98 66 110 50 128 40 Z"/><path d="M160 58 L62 160 M72 136 L88 150 M66 156 L52 168"/>',
  nihilux: '<path d="M38 52 H162 V126 H104 L78 156 V126 H38 Z"/><path d="M70 78 V92 M130 78 V92"/><path d="M66 102 C84 118 116 118 134 102"/>',
  musa: '<path d="M78 140 V56 L142 42 V126"/><path d="M78 78 L142 64"/><ellipse cx="64" cy="142" rx="15" ry="11"/><ellipse cx="128" cy="128" rx="15" ry="11"/>',
  miku: '<path d="M30 158 V104 L62 80 L94 104 V158 M94 158 V122 H134 V158 M134 158 V84 L170 84 V158 M26 158 H174"/><path d="M56 62 C76 30 118 30 142 58 M142 58 L124 56 M142 58 L144 40"/>',
  focalors: '<path d="M100 32 C128 72 142 92 142 116 C142 142 122 158 100 158 C78 158 58 142 58 116 C58 92 72 72 100 32 Z"/><path d="M58 116 C74 104 86 128 100 116 C114 104 126 128 142 116"/><path d="M80 138 C86 144 94 146 100 146"/>',
  techna: '<rect x="38" y="66" width="124" height="80" rx="8"/><path d="M84 146 L78 166 M116 146 L122 166 M68 166 H132"/><path d="M54 108 H76 L86 86 L100 128 L112 98 L118 108 H146"/><path d="M76 50 C90 38 110 38 124 50"/>',
  amy: '<path d="M100 38 L152 60 V104 C152 138 128 158 100 170 C72 158 48 138 48 104 V60 Z"/><path d="M100 62 V146 M70 92 H130"/>',
  feixiao: '<path d="M34 82 H124 C150 82 150 48 126 48 C112 48 106 60 112 68"/><path d="M34 104 H156 C178 104 176 138 154 138 C142 138 136 128 142 120"/><path d="M50 126 H108 C126 126 124 154 106 154 C96 154 92 146 96 140"/>',
  aventurine: '<rect x="52" y="52" width="62" height="92" rx="7" transform="rotate(-14 83 98)"/><rect x="90" y="54" width="62" height="92" rx="7" transform="rotate(12 121 100)"/><path d="M121 82 L136 102 L121 122 L106 102 Z" transform="rotate(12 121 100)"/>',
  alphard: '<path d="M48 44 C88 70 124 108 148 154"/><path d="M152 44 C112 70 76 108 52 154"/><path d="M126 142 L146 122 M74 142 L54 122"/><path d="M148 154 L158 168 M52 154 L42 168"/>',
  fadia: '<circle cx="100" cy="100" r="22"/><circle cx="100" cy="100" r="46"/><path d="M100 54 V36 M100 164 V146 M54 100 H36 M164 100 H146 M67.5 67.5 L55 55 M132.5 132.5 L145 145 M132.5 67.5 L145 55 M67.5 132.5 L55 145"/>',
  menthe: '<path d="M100 166 C100 130 100 100 100 78"/><path d="M100 110 C70 112 48 92 44 58 C80 56 100 78 100 110 Z"/><path d="M100 130 C130 130 152 112 156 80 C122 78 100 98 100 130 Z"/><path d="M58 70 L88 98 M142 92 L112 118"/>',
  zankhou: '<path d="M40 102 H160 C160 138 134 160 100 160 C66 160 40 138 40 102 Z"/><path d="M58 102 C60 84 74 84 78 100 C82 80 98 80 100 100 C104 80 118 80 122 100 C126 84 140 84 142 102"/><path d="M76 68 C70 58 82 52 76 40 M100 66 C94 56 106 50 100 36 M124 68 C118 58 130 52 124 40"/>',
  asat: '<path d="M100 38 L154 68 V130 L100 162 L46 130 V68 Z"/><path d="M46 68 L100 100 L154 68 M100 100 V162"/><circle cx="100" cy="69" r="5"/><circle cx="66" cy="100" r="5"/><circle cx="80" cy="130" r="5"/><circle cx="120" cy="108" r="5"/><circle cx="127" cy="122" r="5"/>',
  unissouhait: '<path d="M100 166 V118"/><path d="M100 118 C62 118 50 80 66 48 C82 58 92 70 100 88 C108 70 118 58 134 48 C150 80 138 118 100 118 Z"/><path d="M100 88 V118 M100 88 C94 70 94 56 100 38 C106 56 106 70 100 88"/><path d="M100 148 C84 148 74 140 70 128 M100 156 C116 156 126 148 130 136"/>'
};
const CSS = `
.quiz { max-width: 760px; margin: 0 auto; padding: 48px max(16px, 4vw) 120px; }
.quiz h1, .quiz h2 { font-family: var(--display); font-weight: 400; line-height: 1.12; margin: 0; text-wrap: balance; outline: none; }
.quiz h1 { font-size: clamp(34px, 6vw, 54px); } .quiz h2 { font-size: clamp(26px, 4.6vw, 38px); }
.quiz .lead { font-size: 20px; color: var(--muted); max-width: 56ch; margin: 18px 0 28px; }
.quiz .qbtn { font-family: var(--ui); font-weight: 600; font-size: 17px; letter-spacing: .05em; padding: 12px 24px; border-radius: 999px; border: 1px solid var(--accent); background: none; color: var(--ink); cursor: pointer; text-decoration: none; display: inline-block; }
.quiz [data-res] { margin: 0 8px 12px 0; }
.quiz .qbtn:hover { background: color-mix(in srgb, var(--accent) 18%, transparent); }
.quiz .qbtn.main { background: var(--accent); color: var(--bg); } .quiz .qbtn.main:hover { filter: brightness(1.12); }
.quiz .last { margin-top: 24px; color: var(--muted); font-size: 17px; } .quiz .last button { font: inherit; background: none; border: 0; padding: 4px 0; color: var(--accent); text-decoration: underline; cursor: pointer; }
.qbar { height: 5px; border-radius: 3px; background: var(--line); margin: 0 0 30px; overflow: hidden; } .qbar i { display: block; height: 100%; border-radius: 3px; background: var(--accent); transition: width .3s; }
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
const KEY = "mc-test35", KEYP = "mc-test35-part", URL_ = "https://shi26cm.github.io/Mon-cerveau/#test";
export function initTest(root, { SFX, backSVG }) {
  if (!document.getElementById("quizcss")) { const s = document.createElement("style"); s.id = "quizcss"; s.textContent = CSS; document.head.appendChild(s); }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate;
  let ans = [], busy = false;
  const saved = () => { try { const a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) && a.length === QS.length && a.every(x => x >= 0 && x < 4) ? a : null; } catch (e) { return null; } };
  const ok4 = a => Array.isArray(a) && a.every(x => x >= 0 && x < 4);
  const part = () => { try { const a = JSON.parse(localStorage.getItem(KEYP)); return ok4(a) && a.length && a.length < QS.length ? a : null; } catch (e) { return null; } };
  const keep = () => { try { ans.length && ans.length < QS.length ? localStorage.setItem(KEYP, JSON.stringify(ans)) : localStorage.removeItem(KEYP); } catch (e) {} };
  const top = () => { const h = root.querySelector("h1,h2"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } window.scrollTo(0, 0); };
  const slide = () => { if (!calm) root.firstElementChild.animate([{ opacity: 0, transform: "translateX(28px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" }); };
  function start() {
    const old = saved(), k = old && score(old)[0].k, pt = part();
    root.innerHTML = `<div><h1>Quel personnage de Fybilis Requiem es-tu ?</h1>
      <p class="lead">${QS.length} questions, ${Object.keys(CHARS).length} personnages, héros comme antagonistes. Réponds vite, sans mentir : Fubuki le saura. Tu peux t'arrêter en route, ta progression est gardée.</p>
      ${pt ? `<button type="button" class="qbtn main" data-res>Reprendre à la question ${pt.length + 1}</button> ` : ""}<button type="button" class="qbtn${pt ? "" : " main"}" data-go>${pt ? "Recommencer" : "Commencer le test"}</button>
      ${k ? `<p class="last">La dernière fois, tu étais ${CHARS[k].n}. <button type="button" data-old>Revoir mon résultat</button></p>` : ""}</div>`;
    root.querySelector("[data-go]").onclick = () => { ans = []; SFX.card(0, 1); ask(); };
    const rs = root.querySelector("[data-res]"); if (rs) rs.onclick = () => { ans = pt; SFX.card(0, 1); ask(); };
    const o = root.querySelector("[data-old]"); if (o) o.onclick = () => { ans = old; result(); };
  }
  function ask() {
    const i = ans.length, [q, A] = QS[i]; busy = false;
    root.innerHTML = `<div><div class="qbar" aria-hidden="true"><i style="width:${(i + 1) / QS.length * 100}%"></i></div>
      <h2>${q}</h2><div class="qans">${A.map((a, j) => `<button type="button" data-a="${j}">${a[0]}</button>`).join("")}</div>
      <div class="qnav"><button type="button" data-back>← ${i ? "Question précédente" : "Retour"}</button><span>${i + 1} sur ${QS.length}</span></div></div>`;
    root.querySelector("[data-back]").onclick = () => { if (busy) return; if (!i) return start(); ans.pop(); keep(); ask(); };
    root.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { if (busy) return; busy = true; b.classList.add("pick"); SFX.card(0, 1);
      setTimeout(() => { if (!root.isConnected) return; ans.push(+b.dataset.a); keep(); if (ans.length < QS.length) return ask(); try { localStorage.setItem(KEY, JSON.stringify(ans)); } catch (e) {} dispatchEvent(new Event("mc-test")); result(); }, calm ? 0 : 240); });
    slide(); top();
  }
  function result() {
    const R = score(ans), c = CHARS[R[0].k], k = R[0].k, op = CHARS[R[R.length - 1].k], pc = r => Math.round(r.p * 100);
    root.innerHTML = `<div class="qres" style="--qc:${c.c}"><div class="qcard"><div>
        <div class="f">${c.img ? `<img src="img/${k}.webp" alt="Portrait de ${c.n}">` : `<div class="em"><svg viewBox="0 0 200 200" aria-hidden="true">${EM[k]}</svg>${c.n}</div>`}</div><div class="f b" aria-hidden="true">${backSVG()}</div></div></div>
      <div class="qtxt"><p class="you">Tu es…</p><h1>${c.n}</h1><p class="ti">${c.t}</p><blockquote>« ${c.q} »</blockquote><p>${c.d}</p></div>
      <div class="qaff"><h2>Tes affinités</h2>${R.slice(0, 4).map(r => `<div class="r"><span>${CHARS[r.k].n}</span><span class="t"><i style="width:${pc(r)}%;background:${CHARS[r.k].c}"></i></span><span>${pc(r)} %</span></div>`).join("")}
        <p class="op">Ton exact opposé : ${op.n}. Évitez de partir en mission ensemble.</p></div>
      <div class="qacts"><button type="button" class="qbtn main" data-copy>Copier mon résultat</button><a class="qbtn" href="#${c.go}">${/^(persos|fybilis-perso)-/.test(c.go) ? "Voir sa fiche" : "Lire son chapitre"}</a><button type="button" class="qbtn" data-re>Refaire le test</button></div></div>`;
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
