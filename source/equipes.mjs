// Les bureaux. Pour un nouveau mandat : ajoute un bloc en haut de la liste et dépose les photos
// (format 4:5, 480 x 600 px, .webp) dans assets/img/equipe.
const p = (nom, role, filiere, photo) => ({ nom, role, filiere, photo });
export const mandats = [
  { annee: '2026-2027', membres: [
    p('Maxime Lesca', 'Président', 'Informatique', '2026-2027-maxime-lesca'),
    p('Ilona Leroy', 'Vice-présidente, responsable du local', 'ENSMAC', '2026-2027-ilona-leroy'),
    p('Matthieu Canellas', 'Vice-président, coordination et logistique', 'Électronique', '2026-2027-matthieu-canellas'),
    p('Tanguy Renaudin', 'Trésorier', 'Électronique', '2026-2027-tanguy-renaudin'),
    p('Fabian Laverne', 'Secrétaire et vice-trésorier', 'Électronique', '2026-2027-fabian-laverne'),
    p('Aamir Asmal', 'Responsable drone', 'Électronique', '2026-2027-aamir-asmal'),
    p('Marco Cirou', 'Responsable drone FPV', 'Télécommunications', '2026-2027-marco-cirou'),
    p('Tylan Petiet', 'Responsable fusée expérimentale', 'MATMECA', '2026-2027-tylan-petiet'),
    p('Quentin Coet-Liegeois', 'Responsable mini-fusée', 'MATMECA', '2026-2027-quentin-coet-liegeois'),
    p('Matisse Senouillet', 'Responsable mini-fusée', 'MATMECA', '2026-2027-matisse-senouillet'),
    p('Yannis Lefort', 'Responsable astronomie', 'Électronique', '2026-2027-yannis-lefort'),
    p('Adrien Venier', 'Responsable événements et communication', 'Télécommunications', '2026-2027-adrien-venier'),
    p('Arthur Gaildry-Pinto', 'Responsable communication', 'MATMECA', '2026-2027-arthur-gaildry-pinto'),
    p('Armand Gibert--Minaire', 'Bob le bricoleur', 'Électronique', '2026-2027-armand-gibert'),
    p('Lola Guenego', 'Membre fantôme', 'MATMECA', '2026-2027-lola-guenego'),
  ]},
  { annee: '2025-2026', membres: [
    p('Manal Sottouti', 'Présidente', 'MATMECA', '2025-2026-manal-sottouti'),
    p('Matis Cinchetti', 'Vice-président, secrétaire', 'MATMECA', '2025-2026-matis-cinchetti'),
    p('Merwan Mati', 'Vice-président, partenariats et drone', 'Télécommunications', '2025-2026-merwan-mati'),
    p('Iulian Vlas', 'Trésorier, responsable web', 'Télécommunications', '2025-2026-iulian-vlas'),
    p('Pierre Boudy', 'Responsable logistique', 'Télécommunications', '2025-2026-pierre-boudy'),
    p('Lili Varnier', 'Communication', 'MATMECA', '2025-2026-lili-varnier'),
    p('Titouan Yvinec', 'Communication', 'MATMECA', '2025-2026-titouan-yvinec'),
    p('Emile Bronnec', 'Responsable fusées', 'MATMECA', '2025-2026-emile-bronnec'),
    p('Ethan Garchery', 'Responsable drone FPV', 'Télécommunications', '2025-2026-ethan-garchery'),
    p('Aurélien Barthere', 'Responsable astronomie', 'Électronique', '2025-2026-aurelien-barthere'),
  ]},
  { annee: '2024-2025', membres: [
    p('Louis Deramat', 'Président', 'Électronique', '2024-2025-louisd'),
    p('Shakty Kerrach-Robert', 'Vice-président', 'Télécommunications', '2024-2025-shakty'),
    p('David Yan', 'Trésorier', 'Télécommunications', '2024-2025-david'),
    p('Williams Ye', 'Secrétaire', 'MATMECA', '2024-2025-william'),
    p('Hajar Zegdane', 'Événements', 'Électronique', '2024-2025-hajar'),
    p('Anass El Kabbaj', 'Fusées', 'Électronique', '2024-2025-anass'),
    p('Louis Escot', 'Drone', 'MATMECA', '2024-2025-louise'),
    p('Raphaël Débauche', 'Drone', 'Télécommunications'),
    p('Julien Gallais', 'Drone loisir', 'Électronique', '2024-2025-julien'),
    p('Morgane Petitdemange', 'Astronomie', 'SEE', '2024-2025-morgane'),
    p('Hugo Baldo', 'Communication', 'Électronique', '2024-2025-hugo'),
    p('Damien Delpy', 'Web', 'Informatique', '2024-2025-damien'),
    p('Fatimazahra El Meady', 'Partenariats', 'Électronique', '2024-2025-fati'),
  ]},
];
// Présidences depuis la création. Les années 2020 à 2023 manquent : à compléter.
export const presidences = [
  ['2023-2024', 'Florian Royon-Chalendard'], ['2019-2020', 'Yohan Bellanger'], ['2018-2019', 'Maxime Luyat'],
  ['2017-2018', 'Vincent Philippe'], ['2016-2017', 'Emmeline Faïsse'], ['2015-2016', 'Jean-Christophe Meyer'],
  ['2014-2015', 'Damien Sureau'], ['2013-2014', 'Valentin Sarthou'], ['2012-2013', 'Maxime Roux'],
  ['2011-2012', 'Raphael Flamenbaum'], ['2010-2011', 'Toni Youssef'],
];
