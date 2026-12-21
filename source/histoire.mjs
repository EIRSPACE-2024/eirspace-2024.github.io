// L'histoire d'EirSpace, année par année. Pour ajouter un projet, copie un bloc et change les valeurs.
//   type : minif, fusex, drone, autre
//   vol  : nominal, balistique, torche, lance (vol réalisé, résultat non archivé), ou rien si l'engin n'a pas volé
//   an   : année du vol (sert au graphique des campagnes)
//   img  : nom du fichier dans assets/img/projets (facultatif)
//   photo : nom d'une photo dans assets/img/photos, à la place de img. Avec vedette: true, elle s'affiche en grand à côté du texte
export const saisons = [
  { annee: '2026-2027', titre: 'Une fusée expérimentale et une transition en vol', projets: [
    { type: 'fusex', nom: 'Nouvelle fusée expérimentale', etat: 'En conception', texte: "Tube en fibre de carbone, coiffe et ailerons en fibre de verre, jauges de déformation et télémétrie en direct. L'équipe est menée par Tylan Petiet." },
    { type: 'drone', nom: 'SkyFinder', etat: 'En essais', photo: 'skyfinder-rendu-nuages', vedette: true, lien: 'skyfinder.html', texte: "Le vol stationnaire est acquis et le basculement des ailes validé au sol. L'objectif de la saison est la première transition en vol." },
  ]},
  { annee: '2025-2026', titre: "Retour au C'Space et podium à DroneLoad", projets: [
    { type: 'minif', nom: "Beaujol'Eirb", an: 2026, vol: 'nominal', photo: 'decollage-beaujoleirb', vedette: true, texte: "Une mini-fusée en forme de bouteille, à deux diamètres, avec une coiffe couleur bouchon. Lancée le 15 juillet 2026 au camp de Ger, parachute déployé. Équipe : Quentin, Armand, Adrien, Virgile et Matthieu." },
    { type: 'minif', nom: 'Missile Sol-Eirb', an: 2026, vol: 'balistique', texte: "Qualifiée et lancée le même jour que Beaujol'Eirb. Équipe : Tylan, Fabian, Matisse, Arthur et Killian." },
    { type: 'drone', nom: 'DroneLoad 2026', etat: '3e place', photo: 'droneload-2026', texte: "Troisième place à la finale du concours de Planète Sciences et Safran, sur le thème « Transporte, coopère et explore ». L'équipe était menée par Maxime Lesca." },
    { type: 'drone', nom: 'SkyFinder', etat: 'Lancement du projet', photo: 'skyfinder-vol', lien: 'skyfinder.html', texte: "Début du projet en octobre 2025, dans le cadre du Dassault UAV Challenge : un avion qui replie ses ailes pour devenir un drone. Premier vol stationnaire, et présentation à Airexpo en mai 2026." },
    { type: 'autre', nom: 'Multi-inventory', etat: 'En service', lien: 'inventaire.html', texte: "L'inventaire du local, avec une scannette pour téléphone, des prêts et des réservations. Développé par Aamir Asmal pendant l'été 2026." },
  ]},
  { annee: '2023-2024', titre: 'Cinq projets inscrits, deux décollages', projets: [
    { type: 'minif', nom: "Interstell'eirb", an: 2024, vol: 'nominal', texte: "Lancée au C'Space 2024." },
    { type: 'minif', nom: "Galil'eirb", an: 2024, vol: 'balistique', texte: "Lancée au C'Space 2024. Le parachute ne s'est pas déployé correctement." },
    { type: 'fusex', nom: "Ail et fines'eirb", etat: 'Débutée en 2024', texte: "Inscrite au C'Space 2024 avec SkyF'eir et Reste-à-t'eirb, puis poursuivie comme fusée expérimentale." },
    { type: 'drone', nom: 'Concours drone 2024', etat: 'Participation', texte: "L'équipe drone était au concours. On n'a pas retrouvé le résultat." },
  ]},
  { annee: '2021-2022', titre: 'Reprise du pôle drone', projets: [
    { type: 'drone', nom: "Tax'eirb", texte: "Reprend le thème « Taxi Driver » abandonné pendant la pandémie. Projet mené notamment par Arthur Toder et Nicolas Gonnet." },
  ]},
  { annee: '2019-2021', titre: 'Deux saisons marquées par la pandémie', projets: [
    { type: 'minif', nom: "Stratosph'eirb", an: 2021, vol: 'lance', texte: "Capteur de qualité de l'air et accéléromètre. Équipe : Maëlle Praud, Sanae Janati Idrissi, Louis-Albert Pichai et Aldric Dubaux." },
    { type: 'minif', nom: 'Héraclès', an: 2021, vol: 'lance', texte: "Débutée en 2019, arrêtée par la pandémie, terminée avec Vincent Issartel et Emma Huneidi pour le C'Space 2021." },
    { type: 'minif', nom: 'Hadès', texte: 'Projet de Maël Laviec, Maël Deval, Rovasoa Ranaivoarison et Nicolas Pepin.' },
    { type: 'fusex', nom: 'Icarus', an: 2021, vol: 'lance', texte: "Fusée expérimentale débutée en 2019 et lancée au C'Space 2021." },
    { type: 'fusex', nom: 'Sitaara', texte: "Trois objectifs : mesurer les secousses subies par un œuf protégé par une nacelle, transmettre données et vidéo par des antennes intégrées aux ailerons (168 et 868 MHz), et retrouver la fusée grâce à un fumigène. Cheffe de projet : Anaïs Tourissaud." },
    { type: 'drone', nom: "Pickpock'eirb", texte: "Identifier des panneaux et leur apporter des cubes colorés en passant par des fenêtres. Sept personnes ont travaillé dessus jusqu'au confinement de mars 2020." },
  ]},
  { annee: '2018-2019', titre: 'Trois fusées sur le pas de tir', projets: [
    { type: 'minif', nom: "Buzz l'Ecl'eirb", an: 2019, vol: 'balistique', img: 'buzz-l-ecleirb', texte: "Un passager à bord, Buzz l'Éclair, suivi en temps réel par GPS. Équipe : Terii Gilbert, Léo Colonna d'Istria et Yohan Bellanger." },
    { type: 'minif', nom: "Landing'eirb", an: 2019, vol: 'balistique', img: 'landingeirb', texte: 'Cheffe de projet : Camille Pelletier, avec Wassim Ammar, Fadi Chamoun, Fatima Zahra Errami et Meryem El Moumni.' },
    { type: 'minif', nom: 'Attila', an: 2019, vol: 'nominal', texte: "Conçue par un ancien, Antoine Renaud, pour tester une protection thermique sur la plaque de poussée." },
    { type: 'drone', nom: 'Pamela', img: 'pamela', texte: "Drone de sauvetage muni d'une pince, conçu pour livrer des cubes de 125 cm³ à trois personnes en passant par des fenêtres. Chef de projet : Zoheb Uddin." },
  ]},
  { annee: '2017-2018', titre: 'Première participation à DroneLoad', projets: [
    { type: 'drone', nom: 'Ikran', etat: '3e place', img: 'ikran', texte: "Seul drone du premier concours à proposer un pilotage automatique complet. Une rafale l'a plaqué au sol pendant l'épreuve ; l'équipe finit troisième. Chef de projet : Louis Grauwin." },
    { type: 'minif', nom: 'Andromède', an: 2018, vol: 'nominal', img: 'andromede', texte: "Lanceur d'un module éjecté à l'apogée et freiné par une paire d'hélices. Équipe : Olivier Tomé et Pierre Coupé." },
    { type: 'minif', nom: 'Kirk', an: 2018, vol: 'balistique', img: 'kirk', texte: "Trois modules assemblés en moins de cinq minutes, démonstration faite en qualification. Équipe : Florent Loche-Moinet et Tristan Knight." },
    { type: 'fusex', nom: 'Phoenix et Feather', etat: 'Projet arrêté', img: 'phoenix', large: true, texte: "Une fusée qui devait larguer à l'apogée une aile volante autonome. La structure et un prototype d'aile étaient fabriqués quand le projet s'est arrêté." },
    { type: 'autre', nom: 'Aile volante école', texte: "Quatre versions successives d'une aile légère et réparable, pour apprendre à piloter. Projet de Maxime Luyat." },
  ]},
  { annee: '2016-2017', titre: 'Prix CNES et quatre vols nominaux', projets: [
    { type: 'fusex', nom: 'Déméter', an: 2017, vol: 'nominal', etat: 'Prix CNES 2017', img: 'demeter', texte: "Apogée à 1 650 m. Son empennage supérieur sert d'antenne à deux bandes, 870 MHz et 2,45 GHz, un travail qui a valu une bourse IEEE à Rémy Bouché. Équipe : Jean-Christophe Meyer, Rémy Bouché et Maxime Gernet." },
    { type: 'minif', nom: 'Gaïa et Ouranos', an: 2017, vol: 'nominal', img: 'gaia-ouranos', texte: "Gaïa largue à l'apogée Ouranos, un module pensé pour rejoindre un point GPS. Équipe : Manon Fleurotte, Vincent Philippe et Marius Hérault." },
    { type: 'minif', nom: 'Hermès', an: 2017, vol: 'nominal', img: 'hermes', texte: "Étude de la stabilisation du roulis par roue d'inertie. Équipe : Rémi Fumeron, Alice Castagnet et Maxime Largeaud." },
    { type: 'minif', nom: 'Skuld', an: 2017, vol: 'nominal', img: 'skuld', texte: "Sonde Pitot et capteur de vibrations, données enregistrées à bord. Équipe : Thomas Hennion, Housseny Oumil'Hair et Paul-Louis Estadieu." },
    { type: 'autre', nom: 'Ballon Alpha', photo: 'ballon-alpha-equipe', large: true, texte: "Premier ballon-sonde du club, lâché le 16 décembre 2016 avec six caméras. Un habitant l'a retrouvé cinq mois plus tard, avec ses photos. Projet de Jean-Victor Schmitt et Charles Pillet." },
    { type: 'drone', nom: 'Hunter', img: 'hunter', texte: 'Drone polyvalent à nacelle stabilisée, capable de suivre un plan de vol et de revenir seul à son point de départ. Projet de Simon Lambert.' },
  ]},
  { annee: '2015-2016', titre: 'Athéna revient intacte', projets: [
    { type: 'fusex', nom: 'Athéna', an: 2016, vol: 'nominal', img: 'athena', texte: "Objectif : récupérer la fusée entière, et c'est réussi. Sa stabilité avec quatre ailerons supérieurs a été étudiée sous OpenFOAM. Chef de projet : Xavier Lamboley." },
    { type: 'minif', nom: 'Riah', an: 2016, vol: 'nominal', img: 'riah', texte: 'Équipe : Emmeline Faïsse et Leila Mounsif.' },
    { type: 'minif', nom: 'Tiwaz', an: 2016, vol: 'lance', img: 'tiwaz', texte: "Lancée au C'Space 2016." },
  ]},
  { annee: '2014-2015', titre: 'Artémis et trois mini-fusées', projets: [
    { type: 'fusex', nom: 'Artémis', an: 2015, vol: 'nominal', img: 'artemis', texte: "Deuxième fusée expérimentale du club, menée sur deux ans. Chef de projet : Valentin Sarthou." },
    { type: 'minif', nom: 'P-38 Lightning Louis', an: 2015, vol: 'nominal', img: 'p-38-lightning-louis', texte: "Éjection par cloche rotative et nouvelle forme d'ogive. Équipe : Valentin Sarthou et Baptiste Lambert." },
    { type: 'minif', nom: 'Stabee 2', an: 2015, vol: 'balistique', img: 'stabee-2', texte: "Une partie de la fusée est asservie en rotation pour stabiliser les images. Équipe : Rémy Bouché, Maxime Gernet et Amaury Thillier." },
    { type: 'minif', nom: 'Hélirok', an: 2015, vol: 'balistique', texte: "Éjection par l'ogive, pour garder le même point de vue à la montée et à la descente. Équipe : Jean-Christophe Meyer et Nicolas Boussat." },
    { type: 'drone', nom: 'Faracha', img: 'faracha', texte: "Reconstruire en 3D un bâtiment à partir d'images aériennes. Équipe : Imane Benelmamoun, Rania El Horma, Kévin Kheng et Titouan Petitpied." },
  ]},
  { annee: '2013-2014', titre: 'Nouvelles structures', projets: [
    { type: 'minif', nom: 'NAF', an: 2014, vol: 'torche', texte: "Mesure des efforts sur le squelette par jauges de déformation. Équipe : Nicolas Berhault, Anthony Bidault et Franck Dadié." },
    { type: 'minif', nom: 'Sparta', texte: "Transmission de la pression par une antenne « fente ». Équipe de cinq élèves de première année." },
    { type: 'minif', nom: 'Stability Roquette', texte: 'Un corps en trois parties, tubes composites et ogive en fibre de verre. Équipe de six élèves de première année.' },
    { type: 'drone', nom: 'Hector', img: 'hector', texte: "Quadricoptère en bois et aluminium, qui se repère avec des capteurs à ultrasons. Équipe de Gabriel Vermeulen." },
    { type: 'autre', nom: 'CanSat Eir-Bull', texte: "Une canette qui simule la pose d'un rover sur un astre." },
  ]},
  { annee: '2012-2013', titre: 'Première fusée expérimentale, premier drone', projets: [
    { type: 'fusex', nom: 'Héra', an: 2013, vol: 'nominal', img: 'hera', texte: "2,10 m, 12,4 kg, fuselage en aluminium. La coiffe se sépare à l'apogée pour mesurer CO₂, pression, température et humidité pendant la descente." },
    { type: 'drone', nom: 'Horus', img: 'horus', texte: "Hexacoptère de prise de vue, à deux opérateurs. Il ouvre le pôle drone, sous la responsabilité d'Antoine Renaud." },
    { type: 'minif', nom: 'Sandy', an: 2013, vol: 'balistique', texte: "Premier fuselage du club entièrement en composite. Équipe : Elina Fiawoo, Quentin Augereau, Jean Mercat, Sophie Labat et Tess Legaud." },
    { type: 'minif', nom: 'Hamtaro', an: 2013, vol: 'torche', img: 'hamtaro', texte: 'Elle se sépare en deux pendant le vol. Équipe de six élèves de première année.' },
    { type: 'autre', nom: 'CanSat Marshmallow', texte: "Un satellite au format canette, largué d'un ballon à 150 m et guidé vers un point GPS par son parachute." },
  ]},
  { annee: '2011-2012', titre: 'Trois fusées, trois vols nominaux', projets: [
    { type: 'minif', nom: 'Ulysse', an: 2012, vol: 'nominal', img: 'ulysse', texte: "Premier vol nominal du club. Elle a ouvert le C'Space 2012 à Biscarrosse. Équipe : Toni Youssef et Jérémie Prades." },
    { type: 'minif', nom: 'Hayabusa', an: 2012, vol: 'nominal', img: 'hayabusa', texte: 'Trappe latérale avec rampe et caméra embarquée. Équipe : Raphael Flamenbaum et Kristina Joswig.' },
    { type: 'minif', nom: 'Jéricho', an: 2012, vol: 'nominal', img: 'jericho', texte: "Des jauges sur le squelette ont mesuré 2 mm de déformation en vol. Équipe de six élèves de première année." },
  ]},
  { annee: '2010-2011', titre: 'Les deux premières fusées', projets: [
    { type: 'minif', nom: 'Junior', an: 2011, vol: 'balistique', img: 'junior', texte: "Réalisée par les première année. 1,17 m, 1,8 kg, transmission de l'inclinaison en vol." },
    { type: 'minif', nom: 'Sénior', an: 2011, vol: 'balistique', img: 'senior', texte: "Réalisée par les deuxième année. 1,15 m, 2,4 kg, vidéo transmise en direct. La poussée a déformé la structure et bloqué le parachute." },
  ]},
];
