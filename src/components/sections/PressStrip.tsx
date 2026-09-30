const mentions = ["Forbes Afrique", "Afrique Magazine"];

export default function PressStrip() {
  return (
    <section className="border-y border-ink/10 bg-ivory px-6 py-10 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 sm:flex-row sm:gap-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
          Ils parlent d&apos;Akoula
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {mentions.map((mention) => (
            <span
              key={mention}
              className="font-display text-lg text-ink/60"
            >
              {mention}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
