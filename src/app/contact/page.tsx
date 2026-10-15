import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/content/site";
import { mailtoHref, telHref, waHref } from "@/lib/contact";

const { phone, email } = siteConfig.contact;
// Adresse sourcée (akoula.ci) : recherche Google Maps, sans iframe ni script tiers.
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.name}, ${siteConfig.contact.address}`
)}`;
const channels = [
  { label: "Téléphone", href: telHref(phone), text: phone },
  { label: "WhatsApp", href: waHref(phone), text: phone },
  { label: "Email", href: mailtoHref(email), text: email },
];

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez La Maison d'Akoula à Assinie-Mafia, Côte d'Ivoire.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
      <SectionHeading as="h1" eyebrow="Contact" title="Parlons de votre séjour" align="center" />

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="rounded-2xl border border-ink/10 bg-ivory p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/70">
              Adresse
            </p>
            <p className="mt-2 text-ink/80">{siteConfig.contact.address}</p>
          </div>
          {channels.map((channel) => (
            <div key={channel.label} className="rounded-2xl border border-ink/10 bg-ivory p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/70">
                {channel.label}
              </p>
              {channel.href ? (
                <a href={channel.href} className="mt-2 block text-ink/80 hover:text-terracotta-deep">
                  {channel.text}
                </a>
              ) : (
                <p className="mt-2 text-ink/70">En version finale, ce canal sera relié à l&apos;équipe.</p>
              )}
            </div>
          ))}
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-[4/3] flex-col justify-end rounded-2xl bg-[radial-gradient(circle_at_30%_20%,var(--color-azur)_0%,var(--color-ink)_70%)] p-6 text-ivory"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Itinéraire
            </span>
            <span className="mt-2 font-display text-2xl">{siteConfig.contact.address}</span>
            <span className="mt-3 text-sm underline underline-offset-4 group-hover:text-gold">
              Ouvrir dans Google Maps
            </span>
          </a>
        </div>

        <form
          action={mailtoHref(email) ?? undefined}
          method="post"
          encType="text/plain"
          className="space-y-6 rounded-2xl border border-ink/10 bg-ivory p-8"
        >
          <div>
            <label className="block text-sm font-medium text-ink/70" htmlFor="contact-name">
              Nom complet
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              required
              className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70" htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              required
              className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-terracotta-deep px-6 py-3 text-sm font-semibold text-ivory hover:bg-cocoa"
          >
            Envoyer le message
          </button>
        </form>
      </div>
    </section>
  );
}
