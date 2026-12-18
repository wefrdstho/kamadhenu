import Image from "next/image";
import { heroMedia } from "@/data/home";
import type { ProjectImage } from "@/data/projects";

export function EditorialImage({ image, sizes, eager = false }: {
  image: ProjectImage;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <picture>
      {image.src === heroMedia.src && (
        <source srcSet={heroMedia.sources} sizes={sizes} type="image/webp" />
      )}
      <Image src={image.src} alt={image.alt} fill sizes={sizes}
        loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
    </picture>
  );
}
