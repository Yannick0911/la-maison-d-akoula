export type Property = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
};

export const properties: Property[] = [
  {
    slug: "la-maison-d-akoula",
    name: "La Maison d'Akoula",
    tagline: "Le palace signature d'Assinie-Mafia",
    description:
      "L'adresse emblématique du groupe : pavillons privatifs, restaurant gastronomique lagunaire et beach club, entre océan et lagune.",
  },
  {
    slug: "la-cocoteraie",
    name: "La Cocoteraie",
    tagline: "Un refuge sous les cocotiers",
    description:
      "Un cadre plus intime, pensé pour se ressourcer au calme dans une palmeraie face à la lagune.",
  },
  {
    slug: "akoula-kan",
    name: "Akoula Kan",
    tagline: "L'adresse des grandes occasions",
    description:
      "Espaces adaptables pour vos événements privés ou professionnels, jusqu'à 500 personnes.",
  },
  {
    slug: "akoula-home",
    name: "Akoula Home",
    tagline: "L'art de vivre au long cours",
    description:
      "Des résidences pour des séjours prolongés, avec tout le confort et le service des hôtels Akoula.",
  },
];

export const akwaba = {
  title: "Akwaba",
  paragraphs: [
    "Bienvenue dans ce petit coin de paradis qu'est le Royaume de Krinjabo. Nous sommes heureux de vous accueillir en Côte d'Ivoire et de vous offrir une parenthèse hors du temps lors de votre séjour à Assinie.",
    "Entre terre et mer, profitez de nos demeures et laissez-vous gagner par cette atmosphère toute particulière qui règne au sein de nos hôtels Akoula.",
  ],
  signatureName: "Akoula Amon Chauvin-Buthaud",
  signatureRole: "Propriétaire",
};

export const founders = [
  { name: "Akoula Amon Chauvin-Buthaud", role: "Propriétaire, fondatrice" },
  { name: "Renaud Chauvin-Buttet", role: "Fondateur" },
];

export const experiencePillars = [
  "Un cadre naturel préservé entre lagune, cocotiers et plage",
  "Un accueil sur mesure, discret et attentionné",
  "Des espaces adaptables pour vos événements (jusqu'à 500 personnes)",
  "Des services inclus : parking, sécurité, traversées lagunaires, sonorisation, coordination",
  "Une ambiance soignée, empreinte d'élégance et de détente",
];
