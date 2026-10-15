import SectionHeading from "@/components/ui/SectionHeading";
import { experiencePillars } from "@/lib/content/properties";

export default function Pillars() {
  return (
    <section className="bg-sable-deep/40 px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="L'expérience Akoula"
          title="Une parenthèse hors du temps entre lagune et océan"
          align="center"
        />

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {experiencePillars.map((pillar) => (
            <li
              key={pillar}
              className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-ivory p-6"
            >
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="mt-0.5 shrink-0 text-terracotta-deep"
              >
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M8 12.5l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm text-ink/80">{pillar}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
