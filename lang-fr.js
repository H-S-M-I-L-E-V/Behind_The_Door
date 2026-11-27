/* lang-fr.js — Français */
(function () {
  window.G = window.G || {};
  window.G.I18N = window.G.I18N || {};
  window.G.I18N.fr = {
 "meta": {
  "title": "Derrière la porte",
  "sub": "Qui frappe dans la nuit ?"
 },
 "ui": {
  "cont": "Continuer ▶",
  "yes": "Oui",
  "no": "Non",
  "close": "Fermer",
  "journalBtn": "📓 Notes"
 },
 "hud": {
  "money": "{n} dr.",
  "energy": "Énergie",
  "moneyTip": "Argent",
  "inside": "Dans la maison",
  "journal": "Notes",
  "sound": "Son",
  "menu": "Menu"
 },
 "phase": {
  "news": "Soir",
  "door": "Nuit",
  "day": "Jour",
  "sleep": "Sommeil"
 },
 "questions": [
  "Qui es-tu ?",
  "D’où viens-tu ?",
  "Pourquoi es-tu dehors ?",
  "Parle-moi de toi."
 ],
 "parts": {
  "eyes": "Yeux",
  "hands": "Mains",
  "breath": "Souffle",
  "skin": "Peau",
  "shadow": "Ombre",
  "neck": "Cou",
  "voice": "Voix"
 },
 "j": {
  "title": "Notes",
  "known": "Signes connus",
  "none": "Tu ne connais encore aucun signe.",
  "dayLabel": "Jour {n} · {icon} {part} — ",
  "guests": "Notes sur les invités",
  "noNotes": "Pas encore de notes.",
  "inside": " · dans la maison",
  "you": "Toi"
 },
 "how": {
  "title": "Comment jouer",
  "ok": "Compris",
  "body": "<p>Le monde gèle. La nuit, la température tombe à −50. Des gens frappent à ta porte pour demander refuge. Mais certains ne sont pas humains : ce sont des <b>Doubles</b>.</p>\n<ol>\n<li><b>Soir.</b> Les infos annoncent un nouveau signe qui trahit un Double.</li>\n<li><b>Nuit.</b> Pose des questions à la porte, regarde par la fenêtre et décide de laisser entrer ou non. Une personne refusée meurt de froid. Il doit y avoir au moins un humain dans la maison, sinon tu es seul. Les nuits 4, 6, 10 et 12, le Chasseur te contrôlera.</li>\n<li><b>Jour.</b> Parcours la maison (pièces, radio, voyance, champignon de thé, tabac, cave). Ton énergie (⚡) est limitée. Examine le corps des invités, puis tire ou écoute leur explication. Un humain peut aussi présenter un signe. Tu peux aussi expulser un invité ou l’enfermer à la cave. La journée se termine quand l’énergie est épuisée.</li>\n<li><b>Sommeil.</b> S’il y a deux Doubles ou plus dans la maison, ils tuent des gens la nuit. Les Doubles refusés peuvent revenir.</li>\n</ol>\n<p>Tiens {days} jours. Il y a 14 fins. Bonne chance.</p>"
 },
 "set": {
  "title": "Paramètres",
  "lang": "Langue",
  "sound": "Son",
  "on": "Activé",
  "off": "Désactivé",
  "speed": "Vitesse du texte",
  "speed_slow": "Lente",
  "speed_normal": "Normale",
  "speed_fast": "Rapide",
  "speed_instant": "Instantanée",
  "size": "Taille du texte",
  "size_normal": "Normale",
  "size_large": "Grande"
 },
 "m": {
  "continue": "▶ Continuer la partie",
  "new": "Nouvelle partie",
  "start": "▶ Commencer",
  "how": "❓ Comment jouer",
  "endings": "🏁 Fins {a}/{b}",
  "settings": "⚙ Paramètres",
  "newWarn": "La sauvegarde actuelle sera supprimée.",
  "newYes": "Recommencer",
  "cancel": "Annuler",
  "rooms": "Pièces",
  "general": "Actions du jour",
  "pick": "Qui veux-tu examiner ou interroger ?",
  "radioGrp": "Radio et voyance",
  "examine": "Examiner : {who} (−1 ⚡)",
  "talkGrp": "Conversation",
  "decideGrp": "Décision",
  "heroes": "👥 Héros",
  "here": "Ici :",
  "checkGrp": "Contrôle"
 },
 "menu": {
  "title": "Menu",
  "body": "La partie est sauvegardée automatiquement.",
  "back": "Continuer",
  "home": "Menu principal"
 },
 "gal": {
  "title": "Fins {a}/{b}",
  "n": "Fin {n}"
 },
 "end": {
  "good": "BONNE FIN",
  "bad": "MAUVAISE FIN",
  "again": "↻ Rejouer",
  "fakeLine": "{name} sourit. Ce sourire ne change jamais."
 },
 "st": {
  "day": "Jour {n}/{max}",
  "alive": "Survivants : {n}",
  "killedH": "Humains abattus : {n}",
  "killedD": "Doubles abattus : {n}",
  "lost": "Refusés / enfuis : {n}",
  "night": "Morts la nuit : {n}",
  "tan": "Tan : {n}"
 },
 "intro": {
  "1": "Le soleil s’est éteint. La nuit, la température descend à −50. Tu vis dans une petite maison à la lisière de la ville.",
  "2": "Parmi ceux qui frappent à ta porte, certains sont humains, d’autres non. Il faut vérifier, décider et… tenir {days} jours. Surtout, ne reste pas seul."
 },
 "intruder": {
  "enter": "Il n’y a personne dans la maison. La porte vole en éclats, sans un coup. Vahagn entre."
 },
 "news": {
  "banner": "Jour {n} · Soir",
  "newTrait": "Nouveau signe : {icon} {part} — « {title} ». {news}",
  "toast": "📓 Nouveau signe noté",
  "go": "Vers la nuit ▶"
 },
 "door": {
  "banner": "Jour {n} · Nuit",
  "quiet": "Personne n’a frappé cette nuit. Seul le vent siffle dans les fentes de la porte… et tu crains encore plus le silence.",
  "start": "Le froid craque dehors. On frappe derrière la porte…",
  "answers": "{name} · réponses",
  "ask": "Demander",
  "attn": "Observer",
  "peek": "🪟 Regarder par la fenêtre",
  "peekDone": "déjà regardé",
  "free": "gratuit",
  "decide": "Décision",
  "in": "🚪 Laisser entrer",
  "out": "❌ Ne pas ouvrir",
  "peekNone": "Par la fenêtre, tu vois une silhouette debout dans la neige. De loin, rien de particulier.",
  "peekPre": "Tu observes par la fenêtre.",
  "enter": "Tu retires la chaîne, la porte s’ouvre. {who} entre.",
  "enter_pl": "Tu retires la chaîne, la porte s’ouvre. {who} entrent.",
  "cat": "Syuzi sort un chat blanc de sous sa veste. « Il est avec moi. Il aime les caves. » Le chat file droit vers la porte de la cave.",
  "shutH": "La porte se ferme. Les voix derrière s’éteignent dans le vent. Quelques minutes plus tard : le silence.",
  "shutD": "La porte se ferme. Les pas s’éloignent dans la neige… beaucoup trop calmement.",
  "again": "La voix est familière. C’est celle que tu as renvoyée il y a quelques nuits… Elle frappe de nouveau.",
  "confirmOut": "Refuser ? S’il est humain, il gèlera dehors.",
  "confirmOutYes": "Refuser"
 },
 "trio": {
  "name": "Secouristes du Cdsd",
  "knock": "Trois personnes, vestes blanchies par la neige, se tiennent à ta porte. « Service de secours. Nous évacuons les gens vers le sud, au chaud. Qui est chez vous ? »",
  "go": "🚐 Partir avec eux, tous ensemble",
  "give": "📋 Remettre la liste des suspects et les rejoindre",
  "stay": "Refuser et rester chez soi",
  "wait": "Attendez, je réfléchis",
  "confirmGo": "« Êtes-vous sûr qu’il n’y a aucun Double parmi vous ? Il n’y a pas de place en trop dans notre camion. »",
  "confirmGoYes": "Oui, nous partons",
  "confirmGive": "« Il nous faut la liste de ceux qui sont suspects. Tu viendras avec nous et tu aideras à contrôler les autres. D’accord ? »",
  "giveYes": "D’accord",
  "leave": "« Très bien. Nous repasserons. Si le réseau le permet… » Les trois ombres disparaissent dans la neige.",
  "knock2": "L’équipe de secours est de retour, couverte de givre. « Dernière évacuation. Avant de vous emmener, remettez-nous un suspect pour inspection. Ou nous partons tous ensemble. À vous de décider. »",
  "pick": "✋ Remettre un suspect",
  "pickTitle": "Qui remets-tu ?",
  "pickConfirm": "« Nous prenons : {name}. Vous êtes sûr ? »",
  "pickYes": "Remettre",
  "tookH": "Ils emmènent : {name}. La porte du camion se referme. Tu ne sauras jamais ce qu’il est devenu.",
  "tookD": "Ils emmènent : {name}. Dans le camion, il ne cligne pas. Les secouristes hochent la tête : « Bon choix. »"
 },
 "hunter": {
  "name": "Chasseur Vahagn",
  "knock": "Une voix lourde derrière la porte. Vahagn, le chasseur, se tient devant la porte entrouverte. « Contrôle. Montre-moi une partie de ton corps. Une seule. Choisis. »",
  "which": "Quelle partie montrer ?",
  "refuse": "Refuser le contrôle",
  "refuseSay": "Vahagn ne dit rien. Sa main se lève.",
  "fail": "Vahagn regarde longuement. « {title}. » Il hoche la tête.",
  "pass": "Vahagn regarde longuement, avec attention. Silence. « Propre. » Il se retourne et s’éloigne dans la neige. Tu respires."
 },
 "ritual": {
  "invite": "Les Croyants se tiennent solennellement devant ta porte. « À l’aube, le soleil reviendra si nous accomplissons le rituel, tous ensemble. Viens avec nous. Entends-tu ? Le chant a déjà commencé. »",
  "join": "🕯 Rejoindre le rituel",
  "no": "Refuser",
  "leave": "Ils hochent la tête en silence et retournent dans leur pièce. « La porte est toujours ouverte à qui le souhaite. »"
 },
 "sleep": {
  "banner": "Jour {n} · Sommeil",
  "start": "La dernière lumière s’éteint. Tes yeux se ferment… La maison est silencieuse.",
  "morning": "Matin",
  "killed": "Tu te réveilles en sueur froide. Quelque chose ne va pas dans la maison… {names} sont morts. Tués dans la nuit pendant que tu dormais.",
  "quiet": "La nuit s’est passée calmement. Tout le monde est vivant.",
  "quietSus": "La nuit s’est passée calmement. Très calmement. Peut-être trop…",
  "cellar": "À la cave, {names} ont été retrouvés gelés au matin. C’étaient des humains.",
  "fled": "{name} n’est plus dans la maison. La porte est entrouverte, la neige est entrée. Il s’est enfui, effrayé par toi."
 },
 "day": {
  "banner": "Jour {n} · Matin",
  "people": "Il y a {n} personne(s) dans la maison. Chacune laisse un peu d’argent dans la caisse commune (+{money} dr.).",
  "mushBonus": "Le champignon de thé a donné du thé chaud (+{n} ⚡).",
  "scattered": "Les invités se sont dispersés dans la maison."
 },
 "room": {
  "living": "Salon",
  "kitchen": "Cuisine",
  "bath": "Salle de bain",
  "cellar": "Cave",
  "hall": "Entrée",
  "empty": "Il n’y a personne ici."
 },
 "notes": {
  "self": "Tes notes",
  "guest": "{name} · notes",
  "door": "(à la porte) "
 },
 "b": {
  "self": "Moi-même",
  "yourself": "toi-même",
  "radio": "📻 Radio",
  "prophecy": "🔮 Voyance",
  "today": "déjà aujourd’hui",
  "talk": "💬 Discuter",
  "explain": "🗣 Explication",
  "explainListen": "🗣 Écouter l’explication",
  "shoot": "🔫 Tirer",
  "shootSub": "examine d’abord",
  "lock": "🔒 Enfermer à la cave",
  "lockSub": "inoffensif / à l’abri",
  "expel": "🚪 Expulser",
  "back": "← Retour",
  "mush": "🍄 Soigner le champignon de thé",
  "mushSub": "−1 ⚡ · stabilise la maison, demain +1 ⚡",
  "tea": "🍵 Commander du thé",
  "teaSub": "{cost} dr. · +{energy} ⚡",
  "tob": "🚬 Commander du tabac",
  "tobSub": "{cost} dr. · tu en as {n}",
  "catfeed": "🐈 Nourrir le chat",
  "catfeedDone": "a déjà mangé aujourd’hui",
  "wash": "🧼 Se laver",
  "washSub": "nettoie mains et peau · −1 ⚡",
  "mirror": "🪞 Miroir",
  "mirrorSub": "voir tous tes signes · −2 ⚡",
  "unlock": "🔓 Libérer : {name}",
  "dig": "⛏ Creuser le mur",
  "digSub": "progression {p}/{max} · −1 ⚡",
  "look": "🔦 Inspecter les murs",
  "smoke": "🚬 Fumer près de la fenêtre",
  "smokeSub": "efface souffle et voix · −1 ⚡ · tu en as {n}",
  "lookOut": "🪟 Regarder dehors",
  "tunnel": "🕳 S’enfuir par le passage secret",
  "tan": "🥛 Boire du tan",
  "tanSub": "passer le temps · −1 ⚡",
  "sleep": "🌙 Dormir",
  "sleepSub": "l’énergie doit être épuisée"
 },
 "generic": {
  "eyes": "Tu étudies les yeux de près. Ils semblent ordinaires, mais tu ne sais pas encore quoi chercher.",
  "hands": "Tu examines les mains. Elles semblent ordinaires, mais tu ne sais pas encore quoi chercher.",
  "breath": "Tu attends une respiration. Elle semble ordinaire, mais tu ne sais pas encore quoi chercher.",
  "skin": "Tu regardes la peau et les vêtements. Ils semblent ordinaires, mais tu ne sais pas encore quoi chercher.",
  "shadow": "Tu observes l’ombre sous la lampe. Elle semble ordinaire, mais tu ne sais pas encore quoi chercher.",
  "neck": "Tu examines le cou. Il semble ordinaire, mais tu ne sais pas encore quoi chercher.",
  "voice": "Tu écoutes la voix. Elle semble ordinaire, mais tu ne sais pas encore quoi chercher."
 },
 "exam": {
  "self": "Toi — {part}. "
 },
 "shoot": {
  "confirm": "Tirer sur : {name} ? Pas de retour en arrière.",
  "yes": "Tirer",
  "no": "Retour",
  "humanDead": "Le corps tombe au sol. Sang chaud. Plus de souffle. C’était un humain.",
  "blood": "Ceux qui restent dans la maison te regardent. Personne ne parle. Ils ne te font plus confiance.",
  "double": "Un instant, le corps semble geler, puis s’effondre en un tas de neige et de brume. C’était un Double."
 },
 "expel": {
  "confirm": "Jeter dehors dans le froid : {name} ?",
  "yes": "Expulser",
  "H": "Tu le mets dehors. La porte se ferme. Dans le froid, sa voix se tait bientôt.",
  "D": "Tu le mets dehors. Il ne résiste pas, ne supplie pas. Aucune trace de pas ne reste dans la neige."
 },
 "radio": {
  "speaker": "Radio",
  "noise": "La radio ne fait que grésiller.",
  "doubleT": "« …{name}… on a remarqué : {trait}… prudence… » murmure la radio dans les parasites.",
  "doubleN": "« …{name}… quelque chose cloche chez lui… prudence… » murmure la radio dans les parasites.",
  "human": "« …{name}… une bonne personne… n’ayez pas peur… » une voix faible dans les parasites."
 },
 "prophecy": {
  "speaker": "Voyante",
  "list": [
   "Je vois un chat blanc… il vient avec une fille silencieuse. Le chat va toujours vers la cave.",
   "Le chat gratte le mur de la cave. Creuse quand il a mangé : quatre fois, et la voie s’ouvre.",
   "Le chasseur viendra quatre fois. Nettoie tes mains, ton souffle. L’ombre et le pouls du cou, tu ne peux pas les cacher : ne les montre pas.",
   "La fumée couvre le souffle et la voix. Lave-toi en fin de journée : mains et peau seront propres.",
   "Le champignon de thé est le cœur de la maison. Qui le soigne chaque jour, de sa maison nul ne s’enfuit, nul ne gèle à la cave.",
   "Les deux croyants prient le soleil. Vers la fin, ils t’appelleront au rituel. Tous les chemins ne mènent pas au retour.",
   "Les secouristes diront : « donne la liste ». C’est aussi un chemin. Mais il n’y a pas de place pour un Double dans leur camion.",
   "Deux Doubles dans une maison : du sang. La cave peut les séparer. Elle peut aussi faire mourir les humains de froid.",
   "Regarde par la fenêtre avant d’ouvrir la porte. L’ombre et la vapeur ne mentent pas."
  ]
 },
 "tan": {
  "lines": [
   "Le tan est froid, mais bon. Le temps passe lentement.",
   "Tu bois le tan. La neige derrière la fenêtre ne cesse pas.",
   "Une gorgée de tan — et encore une heure de passée."
  ]
 },
 "tea": {
  "msg": "Le service « Livraison de neige » dépose du thé à ta porte. Chaud, amer, vivifiant. (+{energy} ⚡)"
 },
 "tob": {
  "msg": "Le livreur laisse un paquet de tabac sur le seuil. La fumée masque tout, même le souffle. (tabac : {n})"
 },
 "mush": {
  "msg": "Le champignon de thé respire doucement dans son bocal. Une tasse pour chacun : la maison devient un peu plus chaude. (demain +1 ⚡)"
 },
 "catfeed": {
  "msg": "Le chat dévore la nourriture et se frotte contre tes jambes. Il est prêt à travailler."
 },
 "wash": {
  "msg": "Tu laves tes mains et ton visage à l’eau chaude. Peau et mains sont propres. (jusqu’au lendemain matin)"
 },
 "mirror": {
  "bad": "Dans le miroir, tu remarques des signes sur toi : {names}. Ne montre pas ces parties au chasseur.",
  "ok": "Dans le miroir, aucun signe suspect. Tu es propre."
 },
 "smoke": {
  "msg": "Tu allumes une cigarette près de la fenêtre. La fumée étouffe ton souffle et ta voix : les faux signes disparaissent. (jusqu’au lendemain matin)"
 },
 "hall": {
  "look": [
   "Dehors, la tempête fait rage. Personne.",
   "De longues traces de pas dans la neige : quelqu’un a tourné autour de la maison. Le chasseur Vahagn ?",
   "Une ombre se tient au loin. Quand tu clignes des yeux, elle a disparu.",
   "Une bande lumineuse dans le ciel noir. Le soleil essaie peut-être, par endroits."
  ]
 },
 "cellar": {
  "look": "Les murs de pierre sont humides. Pas de chat : personne pour montrer le chemin."
 },
 "dig": {
  "done": "La dernière brique tombe. Derrière le mur s’ouvre un passage sombre et long. Le chat entre le premier. (Nouvelle option dans l’entrée.)",
  "step": "Le chat gratte, tu creuses. Le mur faiblit ({p}/{max})."
 },
 "tunnel": {
  "confirm": "Descendre par le passage, tous ensemble ? Il n’y a pas de retour.",
  "yes": "Descendre",
  "no": "Attendre"
 },
 "unlock": {
  "msg": "Tu libères de la cave : {name}. Ils remontent, les mains gelées."
 },
 "lock": {
  "msg": "Tu enfermes à la cave : {name}. Ils ne peuvent plus nuire… ni être blessés. Mais la cave est froide."
 },
 "host": {
  "name": "Présentateur"
 },
 "newslist": [
  "Journal du soir. Le soleil s’est éteint. La nuit, les températures descendent à −50. Les secouristes conseillent : ne restez pas seuls.",
  "Les secouristes confirment : certains de ceux qui frappent à la porte ne sont pas humains. On les appelle les Doubles. Les Doubles ne viennent jamais à deux en même temps.",
  "Si deux Doubles ou plus sont dans une maison, ils tuent des gens la nuit. Un Double seul n’est pas dangereux pour l’instant. Le chasseur Vahagn fait le tour des maisons pour contrôler les habitants (nuits 4, 6, 10 et 12). Soyez propres.",
  "Les routes sont fermées. Le chauffage est coupé dans les villes. Les gens qui vivent en groupe survivent plus souvent.",
  "Des équipes de secours sont parties pour évacuer. S’il n’y a pas de Double chez vous, elles vous emmèneront au sud. Vers la fin, les croyants accomplissent un rituel.",
  "Le contact est presque perdu. Les émissions raccourcissent. Économisez vos forces.",
  "Du quartier, on rapporte : les Doubles refusés n’abandonnent pas. Certains reviennent après quelques nuits.",
  "Des rumeurs courent dans le quartier : certaines caves cachent d’anciens passages qui mènent au sud. Les chats savent où.",
  "Les équipes de secours reviennent pour une dernière évacuation. Elles exigeront des preuves : soyez prêts à livrer un suspect, ou toute la liste.",
  "Le chasseur Vahagn annonce ses dernières tournées : les nuits 10 et 12. Qui échoue au contrôle n’aura pas de seconde chance.",
  "Cette nuit, les croyants parlent du rituel. Ils disent que le soleil reviendra si tous chantent ensemble. Est-ce vrai ? Personne ne le sait.",
  "La température remonte un peu, mais le soleil n’est toujours pas là. Cette nuit, le chasseur fait sa dernière tournée.",
  "Le dernier convoi de secours passe cette nuit. Après lui, plus personne ne viendra.",
  "Dernière émission. Le soleil revient. Tenez encore une nuit."
 ],
 "events": {
  "2": "L’électricité est coupée. Dans le noir, tout est plus difficile à examiner. (−1 ⚡)",
  "3": "Un des invités a trouvé une réserve de thé et de provisions. (+15 dr.)",
  "4": "La tempête a bouché les fenêtres. Tes forces sont faibles. (−1 ⚡)",
  "6": "Le chauffage fonctionne enfin. Tu respires mieux. (+1 ⚡)",
  "9": "Une vague de froid traverse les murs. Tes forces s’épuisent. (−1 ⚡)",
  "11": "Les voisins ont laissé un panier de nourriture devant la porte. (+10 dr.)",
  "13": "Le premier mince rayon de soleil touche la fenêtre. Tu te sens plus fort. (+1 ⚡)"
 },
 "traits": {
  "no_steam": {
   "title": "Pas de buée",
   "news": "Les secouristes rapportent : les Doubles respirent, mais aucune buée ne monte de leur souffle dans l’air froid.",
   "yes": "Il inspire, mais l’air autour de lui ne se brouille pas. Aucune buée.",
   "no": "Chaque expiration fait monter un petit nuage blanc."
  },
  "warm_hands": {
   "title": "Mains chaudes",
   "news": "On a remarqué : les mains des Doubles sont étrangement chaudes, comme une tasse de thé, alors qu’il fait −40 dehors.",
   "yes": "Les mains sont chaudes, comme sorties de l’eau.",
   "no": "Les mains sont froides et tremblent un peu."
  },
  "no_blink": {
   "title": "Ils ne clignent pas",
   "news": "Des témoins affirment : les Doubles ne clignent presque jamais des yeux.",
   "yes": "Tu regardes pendant des minutes : aucun clignement.",
   "no": "Il cligne des yeux comme une personne ordinaire."
  },
  "dry_lashes": {
   "title": "Cils secs",
   "news": "Le givre se dépose sur les cils des humains. Les cils des Doubles restent toujours secs.",
   "yes": "Les cils sont secs et propres. Aucune trace de glace.",
   "no": "De petits fils de glace blanche pendent aux cils."
  },
  "dry_snow": {
   "title": "Neige qui ne fond pas",
   "news": "La neige sur les épaules d’un Double ne fond pas, même dans une pièce chaude.",
   "yes": "La neige sur les épaules est intacte : elle ne fond pas.",
   "no": "La neige sur les épaules a fondu ; les vêtements sont mouillés."
  },
  "late_shadow": {
   "title": "Ombre en retard",
   "news": "D’après les derniers rapports, l’ombre d’un Double a une fraction de seconde de retard sur son mouvement.",
   "yes": "Il lève la main : l’ombre prend un instant de retard.",
   "no": "L’ombre suit correctement chaque mouvement."
  },
  "no_pulse": {
   "title": "Pas de pouls",
   "news": "Les médecins rapportent : on ne sent aucun pouls dans le cou d’un Double.",
   "yes": "Tu poses un doigt sur le cou. Silence. Pas de pouls.",
   "no": "Le pouls se sent : rapide, effrayé."
  },
  "six_fingers": {
   "title": "Sixième doigt",
   "news": "On a découvert que les Doubles ont parfois six doigts à la main.",
   "yes": "Tu comptes les doigts : un, deux… six.",
   "no": "Cinq doigts. Tout est normal."
  },
  "pale_cheeks": {
   "title": "Joues pâles",
   "news": "Les joues des humains rougissent dans le gel. Celles des Doubles restent pâles.",
   "yes": "Les joues sont blanches comme de la cire.",
   "no": "Les joues sont rougies par le gel."
  },
  "humming": {
   "title": "Mélodie fredonnée",
   "news": "Dans les moments de silence, les Doubles fredonnent toujours la même mélodie.",
   "yes": "Vous vous taisez tous les deux. Il fredonne la même mélodie, un chant sans voix.",
   "no": "Il se tait. La voix est normale, rien n’est fredonné."
  },
  "no_goosebumps": {
   "title": "Pas de chair de poule",
   "news": "Le froid donne la chair de poule à chaque humain. La peau d’un Double reste lisse comme du verre.",
   "yes": "La peau reste parfaitement lisse. Pas une seule chair de poule.",
   "no": "La peau est couverte de chair de poule."
  },
  "earth_smell": {
   "title": "Odeur de terre humide",
   "news": "Ceux qui se sont tenus près d’un Double disent : son souffle sent la terre humide, comme fraîchement creusée.",
   "yes": "Le souffle sent légèrement la terre humide.",
   "no": "Le souffle sent le thé et le sommeil. Rien d’étrange."
  },
  "square_pupils": {
   "title": "Pupilles carrées",
   "news": "Il s’avère que chez certains Doubles les pupilles ne sont pas rondes mais carrées.",
   "yes": "Sous la lampe, tu vois nettement les pupilles : carrées.",
   "no": "Les pupilles sont rondes et se resserrent à la lumière."
  },
  "echo_voice": {
   "title": "Voix avec écho",
   "news": "Les auditeurs rapportent : la voix d’un Double a un léger écho, comme si une seconde personne parlait après lui.",
   "yes": "Tu l’entends : après chaque mot, un léger écho, comme une seconde voix.",
   "no": "La voix est claire, sans écho."
  }
 },
 "guests": {
  "ashot": {
   "name": "Ashot",
   "knock": "Hé, ouvre. Mes lunettes ont gelé sur mon nez.",
   "q": [
    {
     "h": "Je suis Ashot. Du quartier voisin. Tu sais, je porte toujours des lunettes, même la nuit.",
     "d": "Je suis Ashot. Je suis Ashot. Du quartier voisin. Ashot."
    },
    {
     "h": "Du côté de l’usine. J’ai marché deux heures, je ne sens plus mes pieds.",
     "d": "Du côté d’où tout le monde vient. De sous la neige. Disons, de la rue."
    },
    {
     "h": "Mon chauffage est mort. Juste pour une nuit, je le jure.",
     "d": "Je cherche un endroit chaud. Un endroit très chaud. Ta maison est chaude."
    },
    {
     "h": "Ma mère disait : avec des lunettes, personne ne te reconnaîtra. Elle se trompait, tout le monde me reconnaît.",
     "d": "Ma mère. Oui. Ma mère disait… quelque chose. Ma mère est avec moi."
    }
   ],
   "ex": {
    "h": "Écoute, je suis Ashot. Si j’enlève mes lunettes, tu verras mes yeux. Regarde, ils sont normaux.",
    "d": "Je te regarde très attentivement. Regarde-moi aussi. Nous sommes pareils."
   },
   "talk": {
    "h": [
     "Tu as du thé chez toi ? Je voudrais quelque chose de chaud.",
     "On dirait qu’autrefois c’était l’été. Tu te souviens d’octobre ?"
    ],
    "d": [
     "Ta maison est très chaude. Ça me plaît.",
     "Pourquoi demandes-tu ? J’ai dit : je suis Ashot."
    ]
   },
   "dead": "Ah… je… j’étais Ashot…",
   "refuse": {
    "h": "S’il te plaît… je ne sens plus mes pieds…",
    "d": "D’accord. Nous nous reverrons."
   },
   "end": "Au printemps, Ashot a enfin retiré ses lunettes et regardé longuement le soleil."
  },
  "harut": {
   "name": "Harut",
   "knock": "Bonne nuit. Pardon pour l’heure. J’ai tellement froid.",
   "q": [
    {
     "h": "Harut. Simple voisin. On a pris le thé ensemble une fois.",
     "d": "Harut. Voisin. On a pris le thé une fois. Une fois. Une fois."
    },
    {
     "h": "De la rue d’en haut. J’ai vu des ombres dangereuses en chemin, alors je me suis dépêché.",
     "d": "D’en haut. D’en haut. La neige est très haut."
    },
    {
     "h": "Le générateur n’a plus de carburant. Je ne veux pas mourir seul.",
     "d": "Être seul, c’est mal. Tout le monde dit qu’un groupe, c’est bien."
    },
    {
     "h": "Petit, je traînais une chaise partout, mon siège allait où j’allais. Je l’ai apportée aussi.",
     "d": "J’aime les chaises. Les chaises, c’est pour s’asseoir. C’est normal."
    }
   ],
   "ex": {
    "h": "Écoute, je ris parce que j’ai peur. Mes mains tremblent, regarde. Je suis humain.",
    "d": "Pourquoi me regardes-tu ainsi ? Tu me blesses. Mais je ne suis pas vexé. Je ne suis jamais vexé."
   },
   "talk": {
    "h": [
     "Ma chaise est lourde, mais bonne. Si besoin, je me défendrai.",
     "Que se passera-t-il quand il fera chaud ? Vous resterez ici ?"
    ],
    "d": [
     "Je souris parce qu’il faut.",
     "Tu connais cette chanson ? (il fredonne un air qui n’existe pas)"
    ]
   },
   "dead": "Je… je voulais seulement me réchauffer…",
   "refuse": {
    "h": "Ne ferme pas… s’il te plaît…",
    "d": "Tu fermeras, tu ouvriras. C’est pareil."
   },
   "end": "Harut a posé sa chaise près de la fenêtre et s’est assis au soleil toute la journée."
  },
  "heno": {
   "name": "Heno",
   "knock": "Ouvre ou j’enfonce ta porte. Je plaisante, ouvre.",
   "q": [
    {
     "h": "Heno. Tout le monde me connaît. Surtout au bar.",
     "d": "Heno. Au bar… c’est quoi, un bar ? Oui, au bar."
    },
    {
     "h": "Du côté du marché. Les bouteilles ne se sont pas cassées en route, j’en suis le premier étonné.",
     "d": "Du marché. Il n’y a plus personne là-bas. Personne."
    },
    {
     "h": "La nuit dernière, j’ai dormi dans la voiture. Aujourd’hui le carburant a gelé.",
     "d": "Pour qu’on m’ouvre la porte. Pourquoi demandes-tu ?"
    },
    {
     "h": "Ma bouteille contient quelque chose de bon : du vin ordinaire. Tu veux goûter ?",
     "d": "La bouteille. Oui. La bouteille. C’est de l’eau. Pourtant j’ai dit du vin."
    }
   ],
   "ex": {
    "h": "Mon ami, je suis Arménien, je bois du vin. Ça ne fait pas de moi un monstre.",
    "d": "Tu perds ton temps. Tout va bien chez moi."
   },
   "talk": {
    "h": [
     "Mes vieux amis sont tous partis au sud. Je suis resté.",
     "C’est ma grand-mère qui a tricoté cette écharpe. Elle est chaude. C’est pour ça que je suis encore en vie."
    ],
    "d": [
     "Ma grand-mère. Oui. Ma grand-mère a tricoté l’écharpe.",
     "Je ne bois rien. Jamais. La bouteille est une décoration."
    ]
   },
   "dead": "C’était… une erreur…",
   "refuse": {
    "h": "Demain je serai gelé, tu sais. S’il te plaît…",
    "d": "D’accord. Ferme bien la porte. Bien."
   },
   "end": "Heno a ouvert la bouteille mais n’a pas bu. Il l’a gardée pour le printemps suivant."
  },
  "mari": {
   "name": "Mari",
   "knock": "Bonjour… puis-je entrer ? Mon crayon aussi a gelé dans ma main.",
   "q": [
    {
     "h": "Mari. Je suis artiste. Plus personne ne dessine maintenant, mais moi je dessine.",
     "d": "Mari. Artiste. Je dessine des visages. Les visages de tout le monde."
    },
    {
     "h": "Du bâtiment de l’école. Je m’y suis cachée quelques jours, mais il n’y avait pas de chauffage.",
     "d": "De l’école. Il y a beaucoup de visages là-bas. Beaucoup."
    },
    {
     "h": "Mon papier est fini, mon crayon est émoussé, mes pieds sont gelés. Laissez-moi entrer.",
     "d": "Je veux dessiner votre visage. En détail. En très grand détail."
    },
    {
     "h": "Quand j’ai peur, je dessine. Je dessine l’automne, même s’il n’existe plus.",
     "d": "Quand j’ai peur, je n’ai pas peur. Je dessine."
    }
   ],
   "ex": {
    "h": "Regarde, mes doigts sont devenus bleus. S’il te plaît, ne tire pas.",
    "d": "Votre visage est très intéressant. Je m’en souviendrai. Je m’en souviendrai bien."
   },
   "talk": {
    "h": [
     "Puis-je vous dessiner ? Quand les souvenirs ne seront plus là, au moins le dessin restera.",
     "Parfois je me demande combien de couleurs a la neige."
    ],
    "d": [
     "Ton visage est beau. Je deviens semblable.",
     "Quand je dessine, je deviens celui que je dessine."
    ]
   },
   "dead": "Mon crayon… donnez-moi mon crayon…",
   "refuse": {
    "h": "S’il vous plaît… je ne suis un danger pour personne…",
    "d": "D’accord. J’ai déjà retenu ton visage."
   },
   "end": "Mari a dessiné son premier tableau en couleurs : un arbre vert."
  },
  "mariana": {
   "name": "Mariana",
   "knock": "Bonsoir, monsieur. Pardon de vous déranger. Puis-je entrer ?",
   "q": [
    {
     "h": "Mariana. Je suis étudiante.",
     "d": "Mariana. Étudiante. Je suis très heureuse de vous rencontrer. Très heureuse."
    },
    {
     "h": "De la résidence universitaire. Il n’y a plus personne là-bas.",
     "d": "De l’endroit où les chambres sont vides. Exactement ainsi."
    },
    {
     "h": "Notre chambre a gelé. Je cherche un endroit chaud.",
     "d": "Les gens bons comme vous laissent toujours entrer. C’est écrit ainsi."
    },
    {
     "h": "Quand j’ai peur, je parle peu. La peur est normale.",
     "d": "On dit qu’il faut sourire. Je souris. Vous voyez ?"
    }
   ],
   "ex": {
    "h": "Je veux seulement vivre. Rien d’autre.",
    "d": "Vous êtes très intelligent. Mais les gens intelligents meurent aussi."
   },
   "talk": {
    "h": [
     "Merci de m’écouter.",
     "Ma mère disait : les gens polis ne se perdent jamais."
    ],
    "d": [
     "Merci. Merci. Merci.",
     "Votre maison est très belle. Comme les maisons que j’ai… vues auparavant."
    ]
   },
   "dead": "Je… pourquoi…",
   "refuse": {
    "h": "Je comprends… au revoir…",
    "d": "Ce n’est rien. Bonne nuit. Nous nous reverrons plus tard."
   },
   "end": "Mariana sourit encore. Ce sourire ne change jamais."
  },
  "narek": {
   "name": "Narek",
   "knock": "Bonne nuit. C’est Narek… J’ai les pieds gelés, puis-je entrer ?",
   "q": [
    {
     "h": "Narek. Je nettoie. Quand j’ai peur, je nettoie. De maison en maison, de seuil en seuil."
    },
    {
     "h": "De l’immeuble voisin. J’ai mon balai, il y avait beaucoup de neige sur la route."
    },
    {
     "h": "Mon père disait : reste toujours en groupe. Je suis resté seul. J’ai eu peur."
    },
    {
     "h": "Je n’aime pas les endroits sales. Ton seuil est propre : on voit que tu es quelqu’un de bien."
    }
   ],
   "ex": {
    "h": "Vraiment, je ne suis pas un faux. As-tu déjà vu un monstre qui apporte un balai et nettoie ?"
   },
   "talk": {
    "h": [
     "Puis-je essuyer ta table ? Quand je suis occupé, j’ai moins peur.",
     "J’aime le thé dans une petite tasse. Thé chaud, petite tasse."
    ],
    "d": []
   },
   "dead": "Je… je voulais seulement mon balai…",
   "refuse": {
    "h": "S’il te plaît… je ne serai pas un fardeau…",
    "d": ""
   },
   "end": "Narek a nettoyé le seuil et sorti le dernier tas de neige."
  },
  "nune": {
   "name": "Nune",
   "knock": "Ouvrez, s’il vous plaît. Ma bouilloire est vide et mes mains sont gelées.",
   "q": [
    {
     "h": "Nune. Je suis violoniste. Mon violon est avec moi, je ne m’en séparerai pas.",
     "d": "Nune. Violoniste. Le violon… c’est une chose comme ça. De la musique."
    },
    {
     "h": "Du côté du conservatoire. J’ai marché toute la journée.",
     "d": "Des sons. Des endroits où il n’y a pas de musique."
    },
    {
     "h": "Les cordes ont gelé, elles veulent de la chaleur aussi. Moi aussi.",
     "d": "Un endroit chaud. Chaud. Les cordes ne se réchauffent pas quand personne n’écoute."
    },
    {
     "h": "Si tu veux, je jouerai un air. Les cordes ne gèlent pas dans mes mains.",
     "d": "La musique… je répète les notes. La même note. La même."
    }
   ],
   "ex": {
    "h": "Regarde, mes mains tremblent. Il est difficile de jouer avec des doigts tremblants.",
    "d": "Je peux jouer ta chanson préférée. Tu n’en veux pas ? Je la connais."
   },
   "talk": {
    "h": [
     "Ma bouilloire va partout avec moi. C’est déjà une amie.",
     "S’il y a de la musique, tout n’est pas encore perdu."
    ],
    "d": [
     "La bouilloire. Le thé. Chaud. Chaud.",
     "La musique, je la joue juste. Très juste."
    ]
   },
   "dead": "Mon violon… garde-le…",
   "refuse": {
    "h": "La musique… je veux seulement jouer…",
    "d": "D’accord. La chanson restera avec toi."
   },
   "end": "Nune a joué du violon devant la maison, et les voisins sont sortis."
  },
  "syuzi": {
   "name": "Syuzi",
   "knock": "Laisse-moi entrer. Il le faut. Il fait froid.",
   "q": [
    {
     "h": "Syuzi. Je n’aime pas beaucoup parler.",
     "d": "Syuzi. Je n’aime pas beaucoup parler. Syuzi. Oui."
    },
    {
     "h": "Du nord. J’ai traversé trois immeubles, il y avait des chiens dans le dernier.",
     "d": "Du nord. Les chiens n’aboient pas quand je passe. Jamais."
    },
    {
     "h": "La température a chuté. Rien d’autre.",
     "d": "J’ai besoin de gens. Beaucoup de gens."
    },
    {
     "h": "Ma veste est bonne. J’ai une couverture dedans, tu veux partager ?",
     "d": "Ma veste est chaude. Je n’ai pas froid. Je n’ai pas froid."
    }
   ],
   "ex": {
    "h": "Je n’aime pas me justifier. Vérifie et c’est tout.",
    "d": "Vérifie comme tu veux. Pour moi, ça ne change rien."
   },
   "talk": {
    "h": [
     "Je dors peu. Quand je dors, je ne rêve pas.",
     "J’ai compté : dans notre immeuble, il y avait douze personnes. Il ne reste que moi."
    ],
    "d": [
     "Je ne rêve pas. Jamais.",
     "Compter les gens est intéressant. Combien sommes-nous ? Un."
    ]
   },
   "dead": "Je savais… je savais que ça finirait ainsi…",
   "refuse": {
    "h": "Non… s’il te plaît…",
    "d": "D’accord. Ta porte reste fermée. Pour l’instant."
   },
   "end": "Syuzi a souri pour la première fois."
  },
  "duo": {
   "name": "Les Croyants",
   "knock": "Que la paix soit avec toi. Nous sommes deux. Nous prions pour le soleil… pouvons-nous entrer ?",
   "q": [
    {
     "h": "Nous sommes des croyants. Nous croyons que le soleil reviendra."
    },
    {
     "h": "De la cave d’une vieille église. Les dernières bougies s’y sont éteintes."
    },
    {
     "h": "Nous cherchons un endroit chaud et des gens avec qui prier."
    },
    {
     "h": "Nous sommes deux et nous serons toujours deux. C’est notre force."
    }
   ],
   "ex": {
    "h": "Regarde-nous. Nous sommes deux : les Doubles ne viennent jamais à deux. Nous prions aussi pour toi."
   },
   "talk": {
    "h": [
     "Dans les derniers jours, le soleil reviendra. Plus tôt si nous accomplissons le rituel.",
     "Nous t’apprendrons aussi à prier. C’est très simple."
    ],
    "d": []
   },
   "dead": "Ah… nous… nous étions deux…",
   "refuse": {
    "h": "Ouvrez au moins pour l’un de nous… s’il vous plaît…",
    "d": ""
   },
   "end": "Les deux croyants ont prié pour la première fois au soleil."
  },
  "tigran": {
   "name": "Tigran",
   "knock": "Bonjour ! J’ai senti la fumée, donc quelqu’un est vivant ici. Ouvre, mon ami.",
   "q": [
    {
     "h": "Tigran. Je suis boulanger. En hiver, tout le monde devient mon client.",
     "d": "Tigran. Boulanger. Pain. Pain. Tigran."
    },
    {
     "h": "De la boulangerie du coin. Les fours sont encore chauds, je n’avais presque pas envie de partir.",
     "d": "Du coin. Le coin est vide. Les fours sont chauds. Chauds."
    },
    {
     "h": "Il n’y a plus de gaz. La pâte ne lève pas dans le froid, moi non plus.",
     "d": "Pour lever. Je dois lever. Dans un endroit chaud."
    },
    {
     "h": "Quand j’ai peur, je pétris. La pâte est patiente, elle m’a appris la patience.",
     "d": "Je pétris. Je pétris. Pâte. Mains. Mains chaudes."
    }
   ],
   "ex": {
    "h": "Regarde mes mains : de la farine dans chaque pli. Les monstres ne font pas de pain. Le pain est honnête.",
    "d": "Touche ma main. Tu vois ? Chaude. Toujours chaude. Comme du pain frais."
   },
   "talk": {
    "h": [
     "Si tu as de la farine, je cuirai quelque chose. Ça calmera tout le monde.",
     "On oublie que le pain est une sorte de promesse : demain viendra."
    ],
    "d": [
     "Le pain est chaud. Je suis chaud. Nous sommes pareils.",
     "Demain. Demain. Demain viendra."
    ]
   },
   "dead": "Ma pâte… qui… la pétrira…",
   "refuse": {
    "h": "S’il te plaît… je voulais seulement faire du pain une dernière fois…",
    "d": "D’accord. Le pain lèvera sans moi."
   },
   "end": "Au printemps, Tigran a cuit du pain, et toute la rue en sentait l’odeur."
  },
  "narekb": {
   "name": "Narek B",
   "knock": "Bonsoir. Pardonnez-moi. Puis-je entrer ? Le froid est mesuré : moins cinquante-deux.",
   "q": [
    {
     "h": "Narek. On m’appelle B, parce qu’il y avait déjà un Narek dans ma classe.",
     "d": "Narek. B. Narek B. Narek B. Narek B."
    },
    {
     "h": "De l’université, département de physique. J’ai marché toute la nuit, j’ai compté mes pas.",
     "d": "Du département. Des nombres. Trois mille deux cents pas. Exactement."
    },
    {
     "h": "Mes instruments ont gelé. À minuit j’ai mesuré −52. Puis je suis venu chercher une voix humaine.",
     "d": "Pour mesurer. Tout se mesure. Les endroits chauds se mesurent."
    },
    {
     "h": "Je porte des lunettes depuis huit ans. Quand j’ai peur, je résous des équations dans ma tête.",
     "d": "Lunettes. Équations. Équations. Je n’ai jamais peur. Jamais."
    }
   ],
   "ex": {
    "h": "Prends mon pouls si tu veux : environ 110. Chez un Double, il serait parfait.",
    "d": "Mesure-moi. 36,6. Exactement 36,6. Toujours."
   },
   "talk": {
    "h": [
     "Si nous rationnons le thé, nous tiendrons quatre jours de plus. J’ai calculé.",
     "La peur aussi est un nombre : elle ne grandit que si on ne la regarde pas."
    ],
    "d": [
     "Quatre jours. Quatre. Trois mille deux cents.",
     "Les nombres ne mentent pas. Seuls les gens mentent."
    ]
   },
   "dead": "Le résultat… je n’ai pas fini le calcul…",
   "refuse": {
    "h": "S’il vous plaît… selon mon calcul, je tiendrai quarante minutes dehors…",
    "d": "D’accord. Le calcul dit que nous nous reverrons."
   },
   "end": "Narek B. a écrit sur le mur la température du premier matin chaud : +4."
  }
 },
 "endings": {
  "spring": {
   "title": "Printemps",
   "text": [
    "Le dernier matin, la température monte. La neige goutte du toit.",
    "Tu regardes les gens de ta maison : tous sont humains. La porte s’ouvre, et pour la première fois cette semaine, le soleil entre."
   ]
  },
  "warm": {
   "title": "Maison chaude",
   "text": [
    "Tu es en vie, et il y a encore de la vie dans la maison. Mais les portes restées fermées te hanteront longtemps.",
    "Le printemps arrive, mais pas pour tout le monde."
   ]
  },
  "fake": {
   "title": "Un invité de trop",
   "text": [
    "Le soleil s’est levé, la neige a fondu… mais l’un des invités n’a pas fondu, n’a pas cligné, n’a pas respiré.",
    "Il est toujours devant ta porte, souriant. Le printemps est venu pour lui aussi."
   ]
  },
  "blood": {
   "title": "Neige sanglante",
   "text": [
    "Tu as tiré de nombreuses fois sur les mauvaises personnes. Les murs de la maison se souviennent de leurs voix.",
    "Le soleil se lève. Tu attends que quelqu’un frappe à la porte… mais personne ne frappe."
   ]
  },
  "alone": {
   "title": "Solitude",
   "text": [
    "Il n’y a personne dans la maison. Une voix lourde vient de derrière la porte.",
    "Vahagn lève la main, le doigt pointé sur toi. « Être seul n’est pas permis », dit-il."
   ]
  },
  "frozen": {
   "title": "Maison vide",
   "text": [
    "Tous sont partis : certains à cause du gel, d’autres à cause de ta main.",
    "La maison est silencieuse. Le soleil revient, mais reste-t-il quelqu’un pour s’en réjouir ?"
   ]
  },
  "evac": {
   "title": "Évacuation",
   "text": [
    "L’équipe de secours t’emmène avec tous vers le sud, au chaud.",
    "Tu regardes ta maison une dernière fois. La neige sur la porte fond déjà."
   ]
  },
  "evac_bad": {
   "title": "Évacuation captive",
   "text": [
    "Quelqu’un sourit dans la benne du camion. Les secouristes le remarquent, trop tard.",
    "Tous n’atteignent pas le sud. Et tous ceux qui l’atteignent ne sont pas humains."
   ]
  },
  "overrun": {
   "title": "Deux visages",
   "text": [
    "La maison était très silencieuse la nuit. Au matin, il ne reste que toi et eux.",
    "Les Doubles t’encerclent. L’un d’eux te ressemble : il a ton visage."
   ]
  },
  "hunter": {
   "title": "L’œil du chasseur",
   "text": [
    "Vahagn pointe le doigt sur ta peau, puis sur tes yeux. Il a remarqué ce que tu n’avais pas remarqué.",
    "« C’est clair », dit-il. Un mouvement du doigt. Le vent referme la porte."
   ]
  },
  "tunnel": {
   "title": "Passage secret",
   "text": [
    "Le chat a gratté le mur, tu as creusé. Derrière la cave, un vieux passage s’est ouvert : chaud, noir et long.",
    "Vous descendez tous le passage sombre, vers un endroit que l’hiver n’atteint pas."
   ]
  },
  "tunnel_bad": {
   "title": "Fin du passage",
   "text": [
    "Le passage s’est ouvert, vous êtes descendus… mais quelqu’un qui ne cligne pas est descendu avec vous.",
    "La route est longue dans le noir. Et au bout, vous n’êtes plus le même nombre."
   ]
  },
  "ritual": {
   "title": "Rituel du soleil",
   "text": [
    "Les Croyants font le tour de la maison en chantant. Tu te joins à eux. Tu ne sens plus le froid.",
    "À l’aube, vous sortez tous dans la neige. Peut-être le soleil reviendra-t-il. Peut-être pas."
   ]
  },
  "recruit": {
   "title": "Nouveau service",
   "text": [
    "Tu remets la liste des suspects. Les secouristes hochent la tête : des gens comme toi, c’est ce qu’il leur faut.",
    "Tu quittes la maison et t’assois dans le camion à leurs côtés. Désormais, tu es l’un des leurs."
   ]
  }
 },
 "heroes": {
  "title": "Héros",
  "sub": "Tous ceux qui peuvent frapper à ta porte : {n} visages.",
  "role_guest": "Invité",
  "role_host": "Présentateur et voyante",
  "role_hunter": "Chasseur",
  "role_rescue": "Équipe de secours",
  "role_believers": "Croyants",
  "role_volunteers": "Volontaires",
  "role_kchs": "Comité des situations d'urgence"
 },
 "signs": {
  "label": "Signes",
  "tip": "Ouvrir les notes"
 },
 "inspect": {
  "btn": "🔍 Examiner",
  "sub": "−1 ⚡ · choisis un signe",
  "none": "aucun signe connu",
  "title": "Quel signe vérifies-tu ? (−1 ⚡)",
  "describe": "📝 Décrire ce que je vois",
  "close": "Fermer",
  "checked": "vérifié",
  "look": "Tu te penches de près. Observe bien, puis décide."
 },
 "convo": {
  "open": "Tu te tournes vers : {name}. De quoi parlerez-vous ?",
  "root": [
   "Quel est ton métier ?",
   "De quoi as-tu peur ?",
   "Que se passe-t-il dehors ?"
  ],
  "follow": [
   "Dis-m’en plus.",
   "Et ensuite ?"
  ],
  "another": "Autre sujet",
  "dfollow": [
   "Comme je l’ai dit. Comme je l’ai dit.",
   "Chaud. Il fait chaud ici.",
   "Oui. Oui. Bien sûr."
  ],
  "g": {
   "ashot": [
    {
     "h": "Je vends des lunettes de soleil d’occasion. Les affaires marchent : tout le monde veut de l’obscurité.",
     "d": "Je vends des lunettes. Des lunettes. Tout le monde veut… des lunettes.",
     "f": [
      "Mon meilleur client m’a payé en thé. Ce thé me manque encore.",
      "Règle numéro un : ne jamais vendre de lunettes à quelqu’un qu’on n’a pas vu cligner."
     ]
    },
    {
     "h": "Le silence. C’est pour ça que je plaisante. Une blague, c’est du bruit avec un but.",
     "d": "La peur ? Je ne connais pas ce mot. Peur. La peur, c’est… froid ?",
     "f": [
      "Un jour j’ai plaisanté à un enterrement. Le meilleur rire de ma vie, le pire jour.",
      "Si j’arrête de plaisanter, tu entendras à quel point j’ai peur."
     ]
    },
    {
     "h": "Dehors la neige chuchote. Je n’aime pas ce qu’elle chuchote.",
     "d": "Dehors il fait chaud. Chaud et vaste. Viens dehors.",
     "f": [
      "Elle dit des noms. Le mien aussi, hier soir.",
      "J’ai arrêté d’écouter. Fredonner aide, si on fredonne assez fort."
     ]
    }
   ],
   "harut": [
    {
     "h": "Je fabrique des meubles. Une bonne chaise porte une personne cinquante ans.",
     "d": "Je fais des chaises. Des chaises. Tout le monde s’assoit. Tout le monde.",
     "f": [
      "Le chêne est le meilleur. Le pin brûle plus vite, mais sent meilleur.",
      "J’ai fait une table pour ma grand-mère. Elle a compté chaque clou."
     ]
    },
    {
     "h": "Que ma chaise soit la dernière chose que je possède. Ça se peut.",
     "d": "Je n’ai pas peur. Je m’assois. S’asseoir, c’est bien.",
     "f": [
      "Quand la maison a brûlé, j’ai sorti la chaise en premier. Pas les photos.",
      "Une chaise est peut-être juste la promesse qu’on se reposera encore."
     ]
    },
    {
     "h": "Des rues vides. Même les chiens sont partis. Les chiens savent toujours en premier.",
     "d": "Les rues sont bien. Larges, calmes, bonnes pour s’asseoir.",
     "f": [
      "Un chien m’a suivi une heure, puis a fait demi-tour au pont.",
      "Je crois que les chiens ont raison. Je ne peux simplement pas les suivre."
     ]
    }
   ],
   "heno": [
    {
     "h": "J’étais barman. Je reconnais un menteur à la façon dont il tient son verre.",
     "d": "Barman. Oui. Je tiens des verres. Chaque verre pareil.",
     "f": [
      "L’honnête tient par la base. Le menteur serre le haut, comme une gorge.",
      "Demande-moi un jour un client. Je n’oublie jamais un visage."
     ]
    },
    {
     "h": "Me réveiller sobre dans ce monde. Ça me fait plus peur que le froid.",
     "d": "Je ne me réveille pas. Je suis éveillé. Toujours. Éveillé.",
     "f": [
      "Alors je garde une bouteille. Pas pour boire. Pour la compagnie.",
      "Mon père buvait. J’avais juré que non. Regarde-moi maintenant."
     ]
    },
    {
     "h": "Le marché est noir. J’ai vu une fenêtre éclairée, puis plus aucune.",
     "d": "Le marché est éclairé. Toutes les fenêtres sont éclairées. Viens voir.",
     "f": [
      "J’ai frappé à cette fenêtre. Personne n’a répondu, mais le rideau a bougé.",
      "Si tu vois une lumière, compte combien de temps elle reste."
     ]
    }
   ],
   "mari": [
    {
     "h": "Je peins des portraits. Les yeux sont le plus difficile. Ils trahissent toujours les gens.",
     "d": "Je peins des visages. Des visages. Le même visage. Beaucoup de visages.",
     "f": [
      "Mon professeur disait : dessine ce que tu vois, pas ce que tu attends.",
      "Un jour j’ai peint un homme dont les yeux ne restaient pas fixes sur la toile."
     ]
    },
    {
     "h": "Oublier les visages. Chaque jour j’en oublie un. Je les dessine pour les garder.",
     "d": "Je n’oublie jamais. Je garde chaque visage. Chaque visage est gardé.",
     "f": [
      "J’ai cinquante et un croquis sous mon lit. Je sais quels visages ont disparu.",
      "Je n’ai pas dessiné ma mère. J’avais peur que ça ne lui ressemble pas."
     ]
    },
    {
     "h": "La neige a trop de couleurs, et aucune n’est chaude.",
     "d": "La neige est blanche. Seulement blanche. Le blanc est chaud.",
     "f": [
      "Au crépuscule elle devient bleue, puis violette, puis plus rien.",
      "Je garde un crayon gris pour elle. Le gris de l’attente."
     ]
    }
   ],
   "mariana": [
    {
     "h": "J’étudie. La politesse, surtout. Elle ouvre plus de portes que les clés.",
     "d": "Je vous étudie. La politesse. La politesse. Vous êtes très intéressant.",
     "f": [
      "J’ai répété mon sourire devant le miroir. Trente fois. Il vous plaît ?",
      "Mon professeur disait : n’interromps jamais. Écouter est un art."
     ]
    },
    {
     "h": "Être refusée. Les portes qui se ferment. J’entends chaque loquet.",
     "d": "Je ne crains rien. Les portes s’ouvrent. Toutes les portes s’ouvrent.",
     "f": [
      "L’hiver dernier un voisin m’a claqué la porte au nez. Je l’entends encore.",
      "C’est pourquoi je frappe doucement. Pour que personne ne dise que j’étais impolie."
     ]
    },
    {
     "h": "Tout est très calme dehors. Très, très calme.",
     "d": "Dehors, c’est charmant. Calme. Venez écouter comme c’est calme.",
     "f": [
      "J’ai compté mes pas pour être sûre de faire encore du bruit.",
      "Un calme pareil n’est pas du silence. C’est quelqu’un qui retient son souffle."
     ]
    }
   ],
   "narek": [
    {
     "h": "Je nettoie. La saleté cache les choses ; un sol propre montre les empreintes.",
     "d": "Je nettoie. Je nettoie. Les sols. Les sols propres.",
     "f": [
      "Regarde le sol quand quelqu’un entre. Empreintes mouillées, neige fondue. Les vrais pieds laissent de l’eau.",
      "J’ai lavé tout l’immeuble. Personne ne m’a remercié, mais personne n’a laissé de trace."
     ]
    },
    {
     "h": "Les pieds froids. Quand j’ai froid aux pieds, je ne peux pas penser.",
     "d": "Mes pieds sont chauds. Chauds. Toujours chauds.",
     "f": [
      "Je bourre du papier journal dans mes chaussures. Mon grand-père me l’a appris.",
      "Des chaussettes chaudes valent plus que de l’or maintenant."
     ]
    },
    {
     "h": "J’ai balayé la rue. La neige est retombée aussitôt, comme si elle me détestait.",
     "d": "La rue est propre. Elle est toujours propre.",
     "f": [
      "Sur certaines épaules la neige ne fond pas. Je l’ai remarqué. Je n’ai rien dit.",
      "Balayer me garde calme. Balayer, balayer, balayer."
     ]
    }
   ],
   "nune": [
    {
     "h": "Je joue du violon. Une corde froide sonne plus aiguë, comme la vérité.",
     "d": "Je joue. Des notes. La même note. Une note.",
     "f": [
      "Surtout Bach. Il a écrit pour ceux qui restent.",
      "Mon professeur disait : la musique est une conversation avec les morts. Ce soir, ça sonne juste."
     ]
    },
    {
     "h": "Que plus personne ne reste pour écouter. La musique sans oreilles n’est que du bruit.",
     "d": "Quelqu’un écoute toujours. Quelqu’un écoute maintenant.",
     "f": [
      "Hier j’ai joué pour une rue vide. Un rideau a bougé.",
      "Si j’arrête, qui se souviendra de comment c’était ?"
     ]
    },
    {
     "h": "Des fenêtres brillent là où l’on joue encore la radio. De petits carrés jaunes.",
     "d": "Les radios chantent ensemble. Toutes. La même chanson.",
     "f": [
      "Je suis la lueur, comme un marin suit les phares.",
      "Un jour un violon a répondu au mien de très loin. Il était un peu faux."
     ]
    }
   ],
   "syuzi": [
    {
     "h": "Je répare des radios. Je connais les parasites entre les stations.",
     "d": "Je répare des radios. J’écoute. J’écoute tout.",
     "f": [
      "Les parasites ont des formes. Chaque onde dit jusqu’où le signal a voyagé.",
      "Mon père m’a appris. Il entendait une lampe cassée depuis la pièce voisine."
     ]
    },
    {
     "h": "Compter les gens. Le nombre ne cesse de baisser. J’ai arrêté de compter.",
     "d": "Compter est facile. Un. Un. Encore un.",
     "f": [
      "Douze dans l’immeuble au début. Puis onze, neuf… un.",
      "Je ne compte plus. J’écoute juste qui respire."
     ]
    },
    {
     "h": "Parfois la radio répète mes propres mots une seconde plus tard.",
     "d": "La radio me répète. Je répète la radio. Très bien.",
     "f": [
      "Ça a commencé le jour où le soleil s’est éteint. Un écho sans murs.",
      "Je l’ai éteinte. Elle a continué. Plus bas, mais elle a continué."
     ]
    }
   ],
   "tigran": [
    {
     "h": "Je fais du pain. Le pain chaud calme les gens mieux que les discours.",
     "d": "Du pain. Du pain chaud. Je cuis chaud. Tout est chaud.",
     "f": [
      "Mon secret, c’est la patience. La pâte sait quand on se presse.",
      "Je cuis une miche chaque aube, même si personne ne vient."
     ]
    },
    {
     "h": "Les fours qui refroidissent. Quand le feu s’éteint, moi aussi.",
     "d": "Le feu ne s’éteint pas. Le feu reste. Je reste.",
     "f": [
      "Je garde un charbon vivant toute la nuit, comme un animal de compagnie.",
      "Un boulanger sans feu n’est qu’un homme avec de la farine."
     ]
    },
    {
     "h": "La rue sent la neige et rien d’autre. Pas de pain nulle part.",
     "d": "La rue sent le pain. Le pain chaud. Viens sentir.",
     "f": [
      "Avant, je reconnaissais chaque voisin à l’odeur de sa cuisine.",
      "Maintenant je suis la fumée comme un renard affamé."
     ]
    }
   ],
   "narekb": [
    {
     "h": "Je mesure : le froid, le temps, la durée d’une bougie.",
     "d": "Je mesure. Des nombres. Les nombres sont exacts. Exacts.",
     "f": [
      "Bougie : quarante-deux minutes par doigt de cire. Demande-moi ce que tu veux.",
      "La mesure est la seule honnêteté. Les instruments ne flattent pas."
     ]
    },
    {
     "h": "Les nombres qui cessent de changer. Un monde immobile ment.",
     "d": "Les nombres ne changent pas. Ils sont parfaits. Parfaits.",
     "f": [
      "La température devrait osciller. Quand elle ne le fait pas, je m’inquiète.",
      "Les humains fluctuent. Je le vois au pouls. Les Doubles… non."
     ]
    },
    {
     "h": "La température n’a pas changé depuis une heure. C’est anormal.",
     "d": "Dehors c’est stable. Parfaitement stable. Viens mesurer.",
     "f": [
      "J’ai mis un thermomètre dans la neige. Il est resté à moins quarante-neuf.",
      "Vent nul. Un froid sans vent est un froid qui attend."
     ]
    }
   ]
  }
 },
 "hd": {
  "close": "Fermer",
  "questions": "Questions",
  "skip": "Cliquez pour passer",
  "scan": "J’examine…",
  "asked": "déjà répondu",
  "talk": "💬 Parler",
  "aria": "Conversation : {name}"
 },
 "committee": {
  "abbr": "Cdsd",
  "full": "Comité des situations d'urgence"
 },
 "volunteers": {
  "name": "Les volontaires",
  "knock": "Trois personnes en pulls blancs se tiennent à la porte et forment un cœur avec leurs mains. « Nous sommes des volontaires. Nous apportons du thé et du pain à ceux qui sont restés. Nous ne pouvons pas entrer : il faut atteindre beaucoup de maisons cette nuit. »",
  "take": "Remercier et prendre le panier",
  "decline": "Refuser poliment",
  "thanks": "Ils laissent un panier chaud sur le seuil et disparaissent dans la neige. (+15 dr., demain +1 ⚡)",
  "nod": "Ils hochent la tête, et les mains en forme de cœur s’effacent dans le noir."
 }
};
})();
