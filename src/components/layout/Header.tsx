import Link from "next/link";
import { siteConfig } from "@/lib/content/site";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Header() {
  return (
    <>
      {/* Bannière d'accès direct au Laboratoire */}
      <div className="bg-[#110e0c] text-[#eacb6e] text-center text-xs py-2 px-4 border-b border-[#2e211b] font-mono tracking-wider flex items-center justify-center gap-3">
        <span>✨ ATELIER RECHERCHE &amp; EFFETS D&apos;EXCEPTION :</span>
        <Link href="/lab" className="underline hover:text-white font-bold inline-flex items-center gap-1">
          Ouvrir le Laboratoire Annoté (/lab) ↗
        </Link>
      </div>

      <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-[#F4EFEA]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.22em] text-stone-900 uppercase font-semibold"
          >
            {siteConfig.shortName}
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.16em] font-medium text-stone-700 transition-colors hover:text-[#C46849]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/lab"
              className="inline-flex items-center justify-center rounded border border-[#004741] bg-[#004741]/10 px-4 py-2 text-xs uppercase tracking-[0.18em] font-bold text-[#004741] transition-colors hover:bg-[#004741] hover:text-[#fbf3d9] font-mono shadow-sm"
            >
              ⚡ Lab d&apos;Auteur
            </Link>

            <MagneticButton>
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center bg-[#C46849] px-6 py-2.5 text-xs uppercase tracking-[0.18em] font-medium text-[#F4EFEA] transition-colors hover:bg-[#d57858] shadow-sm"
              >
                Réserver
              </Link>
            </MagneticButton>
          </div>

          <details className="group lg:hidden">
            <summary className="list-none cursor-pointer border border-stone-300 px-4 py-2 text-xs uppercase tracking-wider font-medium text-stone-800">
              Menu
            </summary>
            <div className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-stone-200 bg-[#F4EFEA] px-6 py-5 shadow-xl">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm uppercase tracking-wider font-medium text-stone-800 hover:text-[#C46849]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/lab"
                className="mt-2 px-3 py-2 text-sm uppercase tracking-wider font-bold text-[#004741] bg-[#004741]/10 rounded border border-[#004741]/30 font-mono"
              >
                ⚡ Lab d&apos;Auteur (/lab)
              </Link>
            </div>
          </details>
        </div>
      </header>

      {/* Sticky Mobile Reservation Bar with >=44px touch target */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200/80 bg-[#F4EFEA]/95 backdrop-blur-md p-3 lg:hidden">
        <Link
          href="/reservation"
          className="flex items-center justify-center min-h-[44px] bg-[#C46849] px-5 py-3 text-center text-xs uppercase tracking-[0.18em] font-semibold text-[#F4EFEA]"
        >
          Réserver un pavillon
        </Link>
      </div>
    </>
  );
}
