import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-deep">
        Erreur 404
      </p>
      <h1 className="mt-4 font-display text-4xl text-ink">
        Cette page s&apos;est perdue entre lagune et océan
      </h1>
      <p className="mt-4 max-w-md text-ink/70">
        La page que vous cherchez n&apos;existe pas ou plus. Retournez à
        l&apos;accueil pour poursuivre votre découverte de La Maison d&apos;Akoula.
      </p>
      <div className="mt-8">
        <Button href="/" variant="primary">
          Retour à l&apos;accueil
        </Button>
      </div>
      <Link href="/contact" className="mt-4 text-sm text-ink/70 hover:text-terracotta-deep">
        Besoin d&apos;aide ? Contactez-nous
      </Link>
    </section>
  );
}
