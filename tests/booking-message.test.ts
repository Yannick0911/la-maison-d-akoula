import { describe, it, expect } from "vitest";
import { bookingMessage } from "@/lib/booking-message";

const request = {
  roomName: "Pavillon Lagune",
  checkIn: "2026-12-20",
  checkOut: "2026-12-23",
  nights: 3,
  guests: 2,
  estimate: "450 000 FCFA – 1 200 000 FCFA",
  name: "Awa Koné",
  email: "awa@example.com",
  phone: "+225 01 02 03 04 05",
};

describe("bookingMessage", () => {
  it("reprend chaque champ saisi", () => {
    const text = bookingMessage(request);
    for (const part of [
      "Pavillon Lagune",
      "du 20/12/2026 au 23/12/2026",
      "3 nuits",
      "2 voyageurs",
      "450 000 FCFA – 1 200 000 FCFA",
      "Awa Koné",
      "awa@example.com",
      "+225 01 02 03 04 05",
    ]) {
      expect(text).toContain(part);
    }
  });
  it("accorde au singulier", () => {
    const text = bookingMessage({ ...request, nights: 1, guests: 1 });
    expect(text).toContain("(1 nuit)");
    expect(text).toContain("1 voyageur\n");
  });
  it("omet une ligne vide plutôt que d'écrire un champ vide", () => {
    const text = bookingMessage({ ...request, phone: "  " });
    expect(text).not.toContain("Téléphone");
  });
});
