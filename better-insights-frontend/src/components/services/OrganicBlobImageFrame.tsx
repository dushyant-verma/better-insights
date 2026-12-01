import React, { useId } from "react";
import Image from "next/image";

interface OrganicBlobImageFrameProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a 4:3 landscape image clipped by a single continuous SVG clipPath
 * (objectBoundingBox) with rounded corners and a smooth MadeByShape-style
 * bottom-right inward organic curve—eliminating layered-overlay seams.
 */
export function OrganicBlobImageFrame({
  src,
  alt,
  sizes = "(max-width: 1024px) 100vw, 56vw",
  priority = false,
}: OrganicBlobImageFrameProps) {
  const rawId = useId();
  const clipId = `bi-blob-clip-${rawId.replace(/:/g, "")}`;

  return (
    <div className="relative aspect-[4/3] w-full mbs-image-reveal">
      <svg
        className="absolute w-0 h-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M 0.055 0 L 0.945 0 A 0.055 0.0733 0 0 1 1 0.0733 L 1 0.7467 A 0.055 0.0733 0 0 1 0.945 0.82 L 0.885 0.82 A 0.055 0.0733 0 0 0 0.83 0.8933 L 0.83 0.9267 A 0.055 0.0733 0 0 1 0.775 1 L 0.055 1 A 0.055 0.0733 0 0 1 0 0.9267 L 0 0.0733 A 0.055 0.0733 0 0 1 0.055 0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className="relative w-full h-full overflow-hidden"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-center"
          sizes={sizes}
          priority={priority}
        />
      </div>
    </div>
  );
}

