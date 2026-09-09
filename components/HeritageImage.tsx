import Image from "next/image";
import type { EtapeImage } from "@/lib/data/etapes";

export default function HeritageImageGallery({
  images,
  priority = false,
}: {
  images: EtapeImage[];
  priority?: boolean;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {images.map((image, index) => (
        <figure key={`${image.src}-${index}`} className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--frame)", background: "var(--muted)" }}>
          <div className="relative aspect-[4/3]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority && index === 0}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="p-3 font-sans text-xs leading-relaxed" style={{ color: "var(--stone)" }}>
            {image.caption && <span className="block font-medium" style={{ color: "var(--ink-light)" }}>{image.caption}</span>}
            {image.credit}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
