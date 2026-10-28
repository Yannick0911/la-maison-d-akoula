import Link from "next/link";
import { siteConfig } from "@/lib/content/site";
import { properties } from "@/lib/content/properties";
import { mailtoHref, telHref, waHref } from "@/lib/contact";
import { DemoFooterLine } from "@/components/layout/DemoNotice";

export default function Footer() {
  const year = new Date().getFullYear();
  const { phone, email } = siteConfig.contact;
  const tel = telHref(phone);
  const wa = waHref(phone);
  const mail = mailtoHref(email);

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
          <p className="text-sm font-semibold uppercase tracking-wide text-ivory/80">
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
          <p className="text-sm font-semibold uppercase tracking-wide text-ivory/80">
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
            <li className="pt-2 border-t border-ivory/10">
              <Link href="/lab" className="hover:text-ivory text-ivory/60 transition-colors">
                L&apos;Atelier / Lab
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-ivory/80">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>{siteConfig.contact.address}</li>
            {tel && (
              <li>
                <a href={tel} className="hover:text-ivory">
                  {phone}
                </a>
              </li>
            )}
            {wa && (
              <li>
                <a href={wa} className="hover:text-ivory">
                  WhatsApp
                </a>
              </li>
            )}
            {mail && (
              <li>
                <a href={mail} className="hover:text-ivory">
                  {email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/80 lg:px-10">
        <div>
          © {year} {siteConfig.name}. Tous droits réservés.
          <DemoFooterLine />
        </div>
        <Link href="/lab" className="hover:text-ivory text-ivory/60 transition-colors">
          L&apos;Atelier / Lab
        </Link>
      </div>
    </footer>
  );
}
