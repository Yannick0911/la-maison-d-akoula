import type { Property } from "@/lib/content/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <a
      href={`/le-groupe#${property.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-ink/10 bg-ivory p-8 transition-shadow hover:shadow-lg"
    >
      <div>
        <h3 className="font-display text-xl text-ink">{property.name}</h3>
        <p className="mt-2 text-sm font-medium text-terracotta-deep">
          {property.tagline}
        </p>
        <p className="mt-4 text-sm text-ink/70">{property.description}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-azur">
        Découvrir
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          className="transition-transform group-hover:translate-x-1"
        >
          <path
            d="M2 8h11m0 0-4-4m4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}
