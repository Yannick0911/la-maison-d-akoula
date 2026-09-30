export type Room = {
  slug: string;
  name: string;
  description: string;
  maxGuests: number;
  priceFromXOF: number;
  amenities: string[];
  image: string;
};

export const rooms: Room[] = [
  {
    slug: "pavillon-lagune",
    name: "Pavillon Lagune",
    description:
      "Un pavillon de plain-pied ouvert sur la lagune, pensé pour un séjour en toute intimité.",
    maxGuests: 2,
    priceFromXOF: 150000,
    amenities: ["Terrasse privée", "Vue lagune", "Climatisation", "Wifi haut débit"],
    image: "pavillon-lagune.jpg",
  },
  {
    slug: "suite-ocean",
    name: "Suite Océan",
    description:
      "Suite spacieuse face à l'océan, avec salon indépendant et bain à l'ivoirienne.",
    maxGuests: 3,
    priceFromXOF: 220000,
    amenities: ["Vue océan", "Salon privatif", "Baignoire", "Service en chambre"],
    image: "suite-ocean.jpg",
  },
  {
    slug: "villa-akoula",
    name: "Villa Akoula",
    description:
      "Villa avec piscine privée, idéale pour les familles ou les séjours prolongés.",
    maxGuests: 5,
    priceFromXOF: 320000,
    amenities: ["Piscine privée", "Cuisine équipée", "Jardin clos", "Majordome sur demande"],
    image: "villa-akoula.jpg",
  },
  {
    slug: "suite-prestige",
    name: "Suite Prestige",
    description:
      "Notre adresse la plus exclusive, entre lagune et océan, avec accès direct à la plage.",
    maxGuests: 4,
    priceFromXOF: 400000,
    amenities: ["Accès plage direct", "Terrasse panoramique", "Conciergerie dédiée", "Bar privatif"],
    image: "suite-prestige.jpg",
  },
];
