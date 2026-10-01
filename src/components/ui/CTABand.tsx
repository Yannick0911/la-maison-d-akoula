import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTABand({
  title,
  body,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#2C5D63] px-6 py-24 text-center text-[#F4EFEA] lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(#f4efea_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
      <div className="relative z-10 mx-auto max-w-3xl">
        <span className="text-xs uppercase tracking-[0.25em] text-[#F4EFEA]/85 font-medium block mb-4">
          Événements & Célébrations Privées
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl leading-tight mb-6">
          {title}
        </h2>
        <p className="text-[#F4EFEA]/85 text-base sm:text-lg font-light leading-relaxed max-w-xl mx-auto mb-10">
          {body}
        </p>
        <div>
          <MagneticButton>
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center px-9 py-4 bg-[#C46849] hover:bg-[#d57858] text-[#F4EFEA] transition-colors rounded-none text-xs uppercase tracking-[0.22em] font-medium shadow-xl"
            >
              {ctaLabel}
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
