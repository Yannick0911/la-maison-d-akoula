// Seul point de construction des liens de contact. Une cible absente ou mal formée
// renvoie null : le composant affiche alors un message de démonstration, jamais un lien mort.

function digits(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[\s.\-()]/g, "").replace(/^\+/, "");
  return /^\d{8,15}$/.test(cleaned) ? cleaned : null;
}

export function waHref(phone: string | null | undefined, text?: string): string | null {
  const d = digits(phone);
  if (!d) return null;
  return text ? `https://wa.me/${d}?text=${encodeURIComponent(text)}` : `https://wa.me/${d}`;
}

export function telHref(phone: string | null | undefined): string | null {
  const d = digits(phone);
  return d ? `tel:+${d}` : null;
}

export function mailtoHref(
  email: string | null | undefined,
  subject?: string,
  body?: string
): string | null {
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : "",
    body ? `body=${encodeURIComponent(body)}` : "",
  ].filter(Boolean);
  return params.length ? `mailto:${email}?${params.join("&")}` : `mailto:${email}`;
}
