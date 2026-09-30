export type GalleryCategory =
  | "lagune"
  | "pavillons"
  | "restaurant"
  | "beach-club"
  | "evenements";

export type GalleryImage = {
  id: string;
  file: string;
  alt: string;
  category: GalleryCategory;
};

export const gallery: GalleryImage[] = [
  { id: "g1", file: "hero-lagune.jpg", alt: "Lagune d'Assinie au lever du jour", category: "lagune" },
  { id: "g2", file: "gallery-lagune-2.jpg", alt: "Cocotiers en bord de lagune", category: "lagune" },
  { id: "g3", file: "pavillon-lagune.jpg", alt: "Pavillon Lagune, terrasse privée", category: "pavillons" },
  { id: "g4", file: "suite-ocean.jpg", alt: "Suite Océan, salon privatif", category: "pavillons" },
  { id: "g5", file: "villa-akoula.jpg", alt: "Villa Akoula avec piscine privée", category: "pavillons" },
  { id: "g6", file: "suite-prestige.jpg", alt: "Suite Prestige, terrasse panoramique", category: "pavillons" },
  { id: "g7", file: "restaurant-lagune.jpg", alt: "Table du restaurant gastronomique lagunaire", category: "restaurant" },
  { id: "g8", file: "gallery-cuisine.jpg", alt: "Dressage d'un plat signature", category: "restaurant" },
  { id: "g9", file: "beach-club.jpg", alt: "Transats du beach club face à l'océan", category: "beach-club" },
  { id: "g10", file: "gallery-piscine.jpg", alt: "Piscine à débordement du beach club", category: "beach-club" },
  { id: "g11", file: "evenement.jpg", alt: "Réception organisée en bord de lagune", category: "evenements" },
  { id: "g12", file: "brunch.jpg", alt: "Table dressée pour le brunch dominical", category: "evenements" },
];
