import Link from "next/link";
import { siteConfig } from "@/lib/content/site";
import { properties } from "@/lib/content/properties";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-azur text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div>
          <p className="font-display text-lg tracking-[0.18em] uppercase">
            {siteConfig.shortName}
          </p>
          <p className="mt-4 max-w-xs text-sm text-ivory/70">
            {siteConfig.positioning}
          </p>
          <div className="mt-6 flex gap-4 text-sm text-ivory/70">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ivory"
            >
              Instagram
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ivory"
            >
              Facebook
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ivory/50">
            Le Groupe Akoula
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            {properties.map((property) => (
              <li key={property.slug}>
                <Link
                  href={`/le-groupe#${property.slug}`}
                  className="hover:text-ivory"
                >
                  {property.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ivory/50">
            Explorer
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ivory/50">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>{siteConfig.contact.address}</li>
            <li>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="hover:text-ivory"
              >
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a href={siteConfig.contact.whatsapp} className="hover:text-ivory">
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-ivory"
              >
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-6 py-6 text-center text-xs text-ivory/50 lg:px-10">
        © {year} {siteConfig.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
