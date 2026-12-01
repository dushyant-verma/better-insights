import React from "react";

interface BlobCornerCutoutProps {
  position: "top-left" | "bottom-right" | "bottom-left";
  /** Text color class matching the surrounding section background, e.g. "text-[#0D0D0F]" */
  bgColorClass: string;
  /** Tailwind background class matching the surrounding section background, e.g. "bg-[#0D0D0F]" */
  surfaceClass: string;
  className?: string;
  children?: React.ReactNode;
}

const CONCAVE_PATH = "M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z";

export function BlobCornerCutout({
  position,
  bgColorClass,
  surfaceClass,
  className = "",
  children,
}: BlobCornerCutoutProps) {
  if (position === "top-left") {
    return (
      <div
        className={`absolute top-0 left-0 z-20 ${surfaceClass} pb-4 pr-4 lg:pb-5 lg:pr-6 rounded-br-2xl lg:rounded-br-3xl ${className}`}
      >
        {/* Top-right concave fillet */}
        <svg
          className={`w-8 h-8 lg:w-12 lg:h-12 ${bgColorClass} fill-current absolute top-0 right-[0.5px] translate-x-full pointer-events-none`}
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <path d={CONCAVE_PATH} />
        </svg>
        {/* Bottom-left concave fillet */}
        <svg
          className={`w-8 h-8 lg:w-12 lg:h-12 ${bgColorClass} fill-current absolute bottom-[0.5px] left-0 translate-y-full pointer-events-none`}
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <path d={CONCAVE_PATH} />
        </svg>
        {children}
      </div>
    );
  }

  if (position === "bottom-left") {
    return (
      <div
        className={`absolute bottom-0 left-0 z-20 ${surfaceClass} pt-4 pr-4 lg:pt-5 lg:pr-6 rounded-tr-2xl lg:rounded-tr-3xl ${className}`}
      >
        {/* Top-left concave fillet (rotated -90deg) */}
        <svg
          className={`w-8 h-8 lg:w-12 lg:h-12 ${bgColorClass} fill-current absolute top-px -left-px -translate-y-full -rotate-90 pointer-events-none`}
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <path d={CONCAVE_PATH} />
        </svg>
        {/* Bottom-right concave fillet (rotated -90deg) */}
        <svg
          className={`w-8 h-8 lg:w-12 lg:h-12 ${bgColorClass} fill-current absolute -bottom-px right-px translate-x-full -rotate-90 pointer-events-none`}
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <path d={CONCAVE_PATH} />
        </svg>
        {children}
      </div>
    );
  }

  // bottom-right (default MadeByShape image cutout)
  return (
    <div
      className={`absolute bottom-0 right-0 z-20 ${surfaceClass} pt-3 pl-4 lg:pt-4 lg:pl-6 rounded-tl-2xl lg:rounded-tl-3xl ${className}`}
    >
      {/* Top-right concave fillet (rotated 180deg) */}
      <svg
        className={`w-8 h-8 lg:w-12 lg:h-12 ${bgColorClass} fill-current absolute top-[0.5px] right-0 -translate-y-full rotate-180 pointer-events-none`}
        viewBox="0 0 52 52"
        aria-hidden="true"
      >
        <path d={CONCAVE_PATH} />
      </svg>
      {/* Bottom-left concave fillet (rotated 180deg) */}
      <svg
        className={`w-8 h-8 lg:w-12 lg:h-12 ${bgColorClass} fill-current absolute bottom-0 left-[0.5px] -translate-x-full rotate-180 pointer-events-none`}
        viewBox="0 0 52 52"
        aria-hidden="true"
      >
        <path d={CONCAVE_PATH} />
      </svg>
      {children}
    </div>
  );
}

