export default function ExperienceHighlights({
  highlights,
}: {
  highlights: string[];
}) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 lg:px-10">
      <ul className="grid gap-6 sm:grid-cols-2">
        {highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-ivory p-5 text-sm text-ink/80"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="mt-0.5 shrink-0 text-terracotta-deep"
            >
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M8 12.5l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
