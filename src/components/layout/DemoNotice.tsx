import { isDemo } from "@/lib/site-mode";

export const DEMO_TEXT = "Maquette de démonstration. Contenus et visuels illustratifs.";

// Signal de démo (R3) : badge discret sous l'en-tête, qui ne recouvre jamais la barre de réservation.
export default function DemoNotice() {
  if (!isDemo()) return null;
  return (
    <p
      className="pointer-events-none fixed right-3 top-[5.25rem] z-30 border border-terracotta/40 bg-sable/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink shadow-sm backdrop-blur-sm lg:bottom-4 lg:right-4 lg:top-auto"
      title={DEMO_TEXT}
    >
      Maquette de démonstration
    </p>
  );
}

export function DemoFooterLine() {
  if (!isDemo()) return null;
  return <p className="mt-2 text-ivory/80">{DEMO_TEXT}</p>;
}
