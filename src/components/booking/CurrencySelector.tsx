import type { CurrencyCode } from "@/lib/currency";

const CURRENCIES: CurrencyCode[] = ["XOF", "EUR", "USD"];

export default function CurrencySelector({
  value,
  onChange,
}: {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-ink/15 bg-ivory p-1">
      {CURRENCIES.map((currency) => (
        <button
          key={currency}
          type="button"
          onClick={() => onChange(currency)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
            value === currency ? "bg-azur text-ivory" : "text-ink/70 hover:text-ink"
          }`}
        >
          {currency}
        </button>
      ))}
    </div>
  );
}
