export type BookingRequest = {
  roomName: string;
  checkIn: string; // AAAA-MM-JJ (valeur d'un <input type="date">)
  checkOut: string;
  nights: number;
  guests: number;
  estimate: string;
  name: string;
  email: string;
  phone: string;
};

const frDate = (iso: string) => iso.split("-").reverse().join("/");
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

// Texte pré-rempli du message WhatsApp : la demande n'existe que si le visiteur l'envoie.
export function bookingMessage(r: BookingRequest): string {
  const lines = [
    "Bonjour, je souhaite réserver à La Maison d'Akoula.",
    `${r.roomName}, du ${frDate(r.checkIn)} au ${frDate(r.checkOut)} (${plural(r.nights, "nuit")})`,
    plural(r.guests, "voyageur"),
    `Estimation affichée : ${r.estimate}`,
    r.name.trim() && `Nom : ${r.name.trim()}`,
    r.email.trim() && `Email : ${r.email.trim()}`,
    r.phone.trim() && `Téléphone : ${r.phone.trim()}`,
  ];
  return lines.filter(Boolean).join("\n");
}
