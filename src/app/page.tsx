import type { Metadata } from "next";
import SolarCinematicLab from "@/components/cinematic/SolarCinematicLab";

export const metadata: Metadata = {
  title: "Palace Solaire — L'Expérience Cinématique",
  description:
    "Palace 5 étoiles d'art et d'art de vivre à Assinie-Mafia. Expérience immersive entre lagune et océan.",
};

export default function HomePage() {
  return <SolarCinematicLab />;
}
