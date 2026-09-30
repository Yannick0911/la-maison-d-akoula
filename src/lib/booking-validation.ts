export function validateStayDates(checkIn: Date, checkOut: Date): string | null {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (checkIn < today) return "La date d'arrivée doit être future.";
  if (checkOut <= checkIn) return "La date de départ doit suivre la date d'arrivée.";
  return null;
}

export function validateGuestCount(count: number, maxGuests: number): string | null {
  if (count < 1) return "Au moins un voyageur est requis.";
  if (count > maxGuests) return `Ce pavillon accueille au maximum ${maxGuests} personnes.`;
  return null;
}
