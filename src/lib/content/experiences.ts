export type Experience = {
  title: string;
  intro: string;
  highlights: string[];
  image: string;
};

export const restaurant: Experience = {
  title: "Restaurant gastronomique lagunaire",
  intro:
    "Une table posée sur la lagune, où la cuisine ivoirienne dialogue avec des influences méditerranéennes, au fil des saisons et des arrivages du jour.",
  highlights: [
    "Produits locaux et pêche du jour",
    "Terrasse suspendue au-dessus de la lagune",
    "Cave à vins et sélection de cocktails signature",
    "Dîners privés sur réservation",
  ],
  image: "restaurant-lagune.jpg",
};

export const beachClub: Experience = {
  title: "Beach Club",
  intro:
    "Entre sable fin et cocotiers, le beach club d'Akoula est une parenthèse solaire face à l'océan Atlantique, du lever du jour au coucher de soleil.",
  highlights: [
    "Transats et cabanas face à l'océan",
    "Carte de snacking et cocktails toute la journée",
    "Piscine à débordement",
    "Activités nautiques sur demande",
  ],
  image: "beach-club.jpg",
};

export const brunch: Experience = {
  title: "Brunchs dominicaux Akoula",
  intro:
    "Un rendez-vous exclusif chaque dimanche : buffet gourmand, musique live et ambiance solaire face à la lagune, dans le pur esprit Akoula.",
  highlights: [
    "Buffet salé-sucré à volonté",
    "Sélection de vins et cocktails",
    "Animation musicale live",
    "Accès aux espaces piscine et plage",
  ],
  image: "brunch.jpg",
};

export const events: Experience = {
  title: "Mariages, séminaires & retraites",
  intro:
    "Des espaces adaptables jusqu'à 500 personnes, entre lagune et océan, pour des mariages, séminaires et retraites pensés dans le moindre détail.",
  highlights: [
    "Capacité modulable jusqu'à 500 personnes",
    "Traversées lagunaires organisées",
    "Sonorisation et coordination incluses",
    "Parking et sécurité sur site",
  ],
  image: "evenement.jpg",
};
