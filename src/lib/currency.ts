export type CurrencyCode = "XOF" | "EUR" | "USD";

// Taux indicatifs fixes (peg XOF/EUR officiel = 655.957) — aucun appel de
// change en direct dans le périmètre de ce PoC, pas de clé API requise.
const RATES_FROM_XOF: Record<CurrencyCode, number> = {
  XOF: 1,
  EUR: 1 / 655.957,
  USD: 1 / 605,
};

export function convertPrice(amountXOF: number, target: CurrencyCode): number {
  return amountXOF * RATES_FROM_XOF[target];
}

const FORMATTERS: Record<CurrencyCode, Intl.NumberFormat> = {
  XOF: new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }),
  EUR: new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }),
  USD: new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }),
};

const SUFFIX: Record<CurrencyCode, string> = {
  XOF: " FCFA",
  EUR: " €",
  USD: " $",
};

export function formatPrice(amount: number, currency: CurrencyCode): string {
  return `${FORMATTERS[currency].format(Math.round(amount))}${SUFFIX[currency]}`;
}
