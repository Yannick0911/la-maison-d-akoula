import Image from "next/image";
import { gallery, type GalleryCategory } from "@/lib/content/gallery";

export default function GalleryStrip({
  category,
}: {
  category: GalleryCategory;
}) {
  const images = gallery.filter((image) => image.category === category);
  if (images.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
      <div className="grid gap-4 sm:grid-cols-3">
        {images.slice(0, 3).map((image) => (
          <div key={image.id} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={`/images/${image.file}`}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
