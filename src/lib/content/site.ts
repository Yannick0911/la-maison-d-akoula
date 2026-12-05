export type NavLink = {
  label: string;
  href: string;
};

export const nav: NavLink[] = [
  { label: "Pavillons", href: "/pavillons" },
  { label: "Restaurant", href: "/restaurant" },
  { label: "Beach Club", href: "/beach-club" },
  { label: "Brunch", href: "/brunch" },
  { label: "Événements", href: "/evenements" },
  { label: "Le Groupe", href: "/le-groupe" },
  { label: "Galerie", href: "/galerie" },
  { label: "Contact", href: "/contact" },
];

export const siteConfig = {
  name: "La Maison d'Akoula",
  shortName: "Akoula",
  slogan: "Le luxe c'est de pouvoir posséder du temps et de l'espace",
  positioning: "Le Palace d'Assinie-Mafia",
  description:
    "Palace 5 étoiles d'art et d'art de vivre à Assinie-Mafia, entre lagune et océan — pavillons privatifs, restaurant gastronomique lagunaire, beach club et événements d'exception.",
  nav,
  contact: {
    address: "Route d'Assinie-Mafia, Côte d'Ivoire",
    // Source : akoula.ci (CONTENU_akoula_ci.md), même numéro pour WhatsApp.
    phone: "+225 07 79 49 34 79",
    email: "contact@akoula.ci",
  },
  social: {
    instagram: "https://www.instagram.com/lamaisondakoula/",
    facebook: "https://www.facebook.com/lamaisondakoula/",
  },
} as const;
