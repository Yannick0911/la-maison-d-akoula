import Link from "next/link";
import { siteConfig } from "@/lib/content/site";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Header() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-sable/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.22em] text-stone-900 uppercase font-semibold"
          >
            {siteConfig.shortName}
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-xs uppercase tracking-[0.16em] font-medium text-stone-700 transition-colors hover:text-terracotta-deep"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 ml-auto mr-3 xl:ml-0 xl:mr-0">
            <MagneticButton>
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center bg-terracotta-deep px-6 py-2.5 text-xs uppercase tracking-[0.18em] font-medium text-sable transition-colors hover:bg-cocoa shadow-sm"
              >
                Réserver
              </Link>
            </MagneticButton>
          </div>

          <details className="group xl:hidden">
            <summary className="list-none cursor-pointer border border-stone-300 px-4 py-2 text-xs uppercase tracking-wider font-medium text-stone-800">
              Menu
            </summary>
            <div className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-stone-200 bg-sable px-6 py-5 shadow-xl">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm uppercase tracking-wider font-medium text-stone-800 hover:text-terracotta-deep"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </header>

      {/* Sticky Mobile Reservation Bar with >=44px touch target */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200/80 bg-sable/95 backdrop-blur-md p-3 lg:hidden">
        <Link
          href="/reservation"
          className="flex items-center justify-center min-h-[44px] bg-terracotta-deep px-5 py-3 text-center text-xs uppercase tracking-[0.18em] font-semibold text-sable"
        >
          Réserver un pavillon
        </Link>
      </div>
    </>
  );
}
