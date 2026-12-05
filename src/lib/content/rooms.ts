export type Room = {
  slug: string;
  name: string;
  description: string;
  maxGuests: number;
  amenities: string[];
  image: string;
};

// PROVISOIRE : noms, capacités et équipements absents des sources (akoula.ci, brief).
// Contenu illustratif de la maquette, signalé sur /pavillons, à remplacer après signature.
export const rooms: Room[] = [
  {
    slug: "pavillon-lagune",
    name: "Pavillon Lagune",
    description:
      "Un pavillon de plain-pied ouvert sur la lagune, pensé pour un séjour en toute intimité.",
    maxGuests: 2,
    amenities: ["Terrasse privée", "Vue lagune", "Climatisation", "Wifi haut débit"],
    image: "pavillon-lagune.jpg",
  },
  {
    slug: "suite-ocean",
    name: "Suite Océan",
    description:
      "Suite spacieuse face à l'océan, avec salon indépendant et bain à l'ivoirienne.",
    maxGuests: 3,
    amenities: ["Vue océan", "Salon privatif", "Baignoire", "Service en chambre"],
    image: "suite-ocean.jpg",
  },
  {
    slug: "villa-akoula",
    name: "Villa Akoula",
    description:
      "Villa avec piscine privée, idéale pour les familles ou les séjours prolongés.",
    maxGuests: 5,
    amenities: ["Piscine privée", "Cuisine équipée", "Jardin clos", "Majordome sur demande"],
    image: "villa-akoula.jpg",
  },
  {
    slug: "suite-prestige",
    name: "Suite Prestige",
    description:
      "Notre adresse la plus exclusive, entre lagune et océan, avec accès direct à la plage.",
    maxGuests: 4,
    amenities: ["Accès plage direct", "Terrasse panoramique", "Conciergerie dédiée", "Bar privatif"],
    image: "suite-prestige.jpg",
  },
];

// Brief client : tarifs « estimés entre 150 000 et 400 000 FCFA/nuitée selon pavillon ».
// Aucun tarif par pavillon n'est connu : à confirmer avec le client.
export const PRICE_RANGE_XOF = { min: 150000, max: 400000 } as const;
