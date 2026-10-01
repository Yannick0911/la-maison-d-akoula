import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/content/site";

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
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              Adresse
            </p>
            <p className="mt-2 text-ink/80">{siteConfig.contact.address}</p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-ivory p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              Téléphone
            </p>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className="mt-2 block text-ink/80 hover:text-terracotta"
            >
              {siteConfig.contact.phone}
            </a>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-ivory p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              WhatsApp
            </p>
            <a
              href={siteConfig.contact.whatsapp}
              className="mt-2 block text-ink/80 hover:text-terracotta"
            >
              {siteConfig.contact.phone}
            </a>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-ivory p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              Email
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-2 block text-ink/80 hover:text-terracotta"
            >
              {siteConfig.contact.email}
            </a>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-[radial-gradient(circle_at_30%_20%,var(--color-azur)_0%,var(--color-ink)_70%)]" />
        </div>

        <form
          action={`mailto:${siteConfig.contact.email}`}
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
            className="w-full rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-ivory hover:bg-terracotta-deep"
          >
            Envoyer le message
          </button>
        </form>
      </div>
    </section>
  );
}
