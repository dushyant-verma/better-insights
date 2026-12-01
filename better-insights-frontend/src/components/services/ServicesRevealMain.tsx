"use client";

import React, { useEffect, useRef } from "react";

interface ServicesRevealMainProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * Client <main> wrapper for the Services listing page that activates
 * `.mbs-reveal` and `.mbs-image-reveal` scroll animations via IntersectionObserver.
 */
export function ServicesRevealMain({
  className = "",
  children,
}: ServicesRevealMainProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(".mbs-reveal, .mbs-image-reveal")
    );

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    const timer = window.setTimeout(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
        }
      });
    }, 80);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <main ref={rootRef} className={className}>
      {children}
    </main>
  );
}

