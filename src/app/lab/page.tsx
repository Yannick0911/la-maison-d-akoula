import type { Metadata } from "next";
import SolarCinematicLab from "@/components/cinematic/SolarCinematicLab";

export const metadata: Metadata = {
  title: "Atelier Cinématique",
  robots: { index: false, follow: false },
};

export default function LabPage() {
  return <SolarCinematicLab />;
}
