import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

const teasers = [
  {
    title: "Restaurant lagunaire",
    href: "/restaurant",
    image: "/images/restaurant-lagune.jpg",
  },
  {
    title: "Beach Club",
    href: "/beach-club",
    image: "/images/beach-club.jpg",
  },
  {
    title: "Brunch dominical",
    href: "/brunch",
    image: "/images/brunch.jpg",
  },
];

export default function ExperienceTeasers() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <SectionHeading
        eyebrow="À vivre sur place"
        title="Restaurant, beach club et brunchs d'exception"
        align="center"
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {teasers.map((teaser) => (
          <Link
            key={teaser.href}
            href={teaser.href}
            className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
          >
            <Image
              src={teaser.image}
              alt={teaser.title}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <p className="absolute bottom-6 left-6 font-display text-xl text-ivory">
              {teaser.title}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
