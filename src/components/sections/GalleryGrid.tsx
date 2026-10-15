"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gallery, type GalleryCategory } from "@/lib/content/gallery";

const CATEGORIES: { value: GalleryCategory | "tout"; label: string }[] = [
  { value: "tout", label: "Tout" },
  { value: "lagune", label: "Lagune" },
  { value: "pavillons", label: "Pavillons" },
  { value: "restaurant", label: "Restaurant" },
  { value: "beach-club", label: "Beach Club" },
  { value: "evenements", label: "Événements" },
];

export default function GalleryGrid() {
  const [active, setActive] = useState<GalleryCategory | "tout">("tout");
  const [lightboxAlt, setLightboxAlt] = useState<string | null>(null);
  const [lightboxFile, setLightboxFile] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const images =
    active === "tout" ? gallery : gallery.filter((image) => image.category === active);

  function openLightbox(file: string, alt: string) {
    setLightboxFile(file);
    setLightboxAlt(alt);
    dialogRef.current?.showModal();
  }

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {CATEGORIES.map((category) => (
          <button
            key={category.value}
            onClick={() => setActive(category.value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active === category.value
                ? "bg-terracotta-deep text-ivory"
                : "bg-ivory text-ink/70 hover:bg-sable-deep/60"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((image) => (
          <button
            key={image.id}
            onClick={() => openLightbox(image.file, image.alt)}
            className="relative aspect-square overflow-hidden rounded-xl"
          >
            <Image
              src={`/images/${image.file}`}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform hover:scale-105"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="w-full max-w-4xl rounded-2xl bg-transparent p-0 backdrop:bg-ink/80"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {lightboxFile && (
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={`/images/${lightboxFile}`}
              alt={lightboxAlt ?? ""}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
