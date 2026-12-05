// L2 : aucun article de presse n'est référencé dans le dépôt (le brief cite des titres sans lien).
// Formulation générique tant que les parutions ne sont pas fournies par le client.
const mentions = ["Presse économique panafricaine", "Magazines art de vivre"];

export default function PressStrip() {
  return (
    <section className="border-y border-ink/10 bg-ivory px-6 py-10 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 sm:flex-row sm:gap-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
          Dans la presse
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {mentions.map((mention) => (
            <span
              key={mention}
              className="font-display text-lg text-ink/70"
            >
              {mention}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
