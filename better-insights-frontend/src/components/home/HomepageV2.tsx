"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "@/styles/homepage-v2.css";
import { MergedHeader } from "@/components/navigation/MergedHeader";
import { Footer } from "@/components/layout/Footer";
import { BlobButton } from "@/components/ui/BlobButton";
import { WPPost } from "@/types/wordpress";
import { resolvePostImageUrl } from "@/lib/wordpress/images";
import { ServiceClientLogoMarquee } from "@/components/services/ServiceClientLogoMarquee";

const HERO_ROTATING_WORDS = ["leads.", "rankings.", "websites.", "brands.", "ROI."];

const GROWTH_PLAN_SERVICES = [
  "Performance Marketing",
  "SEO & AI Search",
  "Websites & Landing Pages",
  "CRM & Automation",
  "Brand, Content & Video",
];

function stripHtmlAndDecode(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&nbsp;/g, " ")
    .trim();
}

export function HomepageV2({ posts = [] }: { posts?: WPPost[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [isWordSwapping, setIsWordSwapping] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Performance Marketing",
    "SEO & AI Search",
  ]);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactCompany, setContactCompany] = useState("");
  const [contactService, setContactService] = useState("Performance Marketing");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setHeroWordIndex(HERO_ROTATING_WORDS.length - 1);
      return;
    }

    let current = 0;
    let swapTimer: number | null = null;
    const interval = window.setInterval(() => {
      if (current >= HERO_ROTATING_WORDS.length - 1) {
        window.clearInterval(interval);
        return;
      }
      setIsWordSwapping(true);
      swapTimer = window.setTimeout(() => {
        current += 1;
        setHeroWordIndex(current);
        setIsWordSwapping(false);
        if (current >= HERO_ROTATING_WORDS.length - 1) {
          window.clearInterval(interval);
        }
      }, 220);
    }, 1800);

    return () => {
      window.clearInterval(interval);
      if (swapTimer) window.clearTimeout(swapTimer);
    };
  }, []);

  const togglePlanService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const handleGetMyPlan = () => {
    if (selectedServices.length > 0) {
      setContactService(selectedServices[0]);
      setContactMessage(
        `Interested in: ${selectedServices.join(", ")}. Please share a tailored growth plan.`
      );
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleV2ContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) {
      setContactStatus("Please add your name, phone/WhatsApp, and a valid email.");
      return;
    }

    setContactSubmitting(true);
    setContactStatus("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName.trim(),
          phone: contactPhone.trim(),
          email: contactEmail.trim(),
          company: contactCompany.trim(),
          service: contactService,
          message:
            contactMessage.trim() ||
            `Growth plan enquiry for ${contactService}.`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setContactStatus(
          data.message ||
            "Thanks — our marketing team will review your enquiry and write back within 24 hours."
        );
        setContactName("");
        setContactPhone("");
        setContactEmail("");
        setContactCompany("");
        setContactMessage("");
      } else {
        setContactStatus(data.message || "Please check your details and try again.");
      }
    } catch {
      setContactStatus("Unable to send right now. Please try again or call +91 950 999 6730.");
    } finally {
      setContactSubmitting(false);
    }
  };

  useEffect(() => {
    let isDisposed = false;
    let lenisInstance: any = null;
    let gsapContext: any = null;
    let resizeHandler: (() => void) | null = null;
    let refreshInitHandler: (() => void) | null = null;

    // 2. Measure nav height helper
    const bar = document.querySelector("#nav .nav__bar") as HTMLElement | null;
    const measureNav = () => {
      if (bar) {
        document.documentElement.style.setProperty(
          "--page-nav-h",
          `${Math.ceil(bar.getBoundingClientRect().bottom + 12)}px`
        );
      }
    };
    measureNav();
    window.addEventListener("resize", measureNav);

    // 3. Hero offscreen IntersectionObserver
    const hero = document.getElementById("h2-hero");
    let heroObserver: IntersectionObserver | null = null;
    if (hero && "IntersectionObserver" in window) {
      heroObserver = new IntersectionObserver(([entry]) => {
        hero.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
      heroObserver.observe(hero);
    }

    // 4. Progressive Animation Engine (Restored from home-merged.html)
    const contexts: any[] = [];
    const observers: IntersectionObserver[] = [];
    const refreshInitHandlers: (() => void)[] = [];

    // Reveal .mbs-reveal elements (e.g. ServiceClientLogoMarquee intro text)
    const mbsTargets = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>(".mbs-reveal") ?? []
    );
    if (mbsTargets.length > 0) {
      if (
        typeof IntersectionObserver === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        mbsTargets.forEach((el) => el.classList.add("is-visible"));
      } else {
        const mbsObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                mbsObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
        );
        mbsTargets.forEach((el) => mbsObserver.observe(el));
        observers.push(mbsObserver);
      }
    }

    const startAnimations = async () => {
      // Wait for libraries to be available on window
      let attempts = 0;
      while ((!(window as any).gsap || !(window as any).ScrollTrigger) && attempts < 50) {
        if (isDisposed) return;
        await new Promise(r => setTimeout(r, 100));
        attempts++;
      }

      if (isDisposed) return;

      const gsap = (window as any).gsap;
      const ScrollTrigger = (window as any).ScrollTrigger;
      const Lenis = (window as any).Lenis;
      let SplitText = (window as any).SplitText;

      if (!gsap || !ScrollTrigger) return;

      // Register plugins
      if (SplitText) {
        gsap.registerPlugin(ScrollTrigger, SplitText);
      } else {
        gsap.registerPlugin(ScrollTrigger);
      }

      // Fallback for SplitText if needed
      if (!SplitText) {
        SplitText = {
          create(element: HTMLElement, options: any = {}) {
            const originalHTML = element.innerHTML;
            const words: HTMLElement[] = [];
            const lines: HTMLElement[] = [];

            if (options.type === "lines") {
              const lineDiv = document.createElement("div");
              lineDiv.className = "split-line";
              lineDiv.style.display = "block";
              lineDiv.style.overflow = "hidden";
              lineDiv.innerHTML = originalHTML;
              element.innerHTML = "";
              element.appendChild(lineDiv);
              lines.push(lineDiv);
            } else {
              const text = element.innerText || "";
              element.innerHTML = "";
              const parts = text.split(/\s+/);
              parts.forEach((word) => {
                const span = document.createElement("span");
                span.className = options.wordsClass || "split-word";
                span.style.display = "inline-block";
                span.textContent = word + " ";
                element.appendChild(span);
                words.push(span);
              });
            }

            return {
              words,
              lines,
              revert() {
                element.innerHTML = originalHTML;
              }
            };
          }
        };
      }

      // Initialize Lenis Smooth Scroll
      if (Lenis) {
        lenisInstance = new Lenis({
          lerp: 0.085,
          anchors: { offset: -(bar ? Math.ceil(bar.getBoundingClientRect().bottom) : 0) }
        });
        (window as any).lenis = lenisInstance;

        const tick = (time: number) => {
          if (lenisInstance) lenisInstance.raf(time * 1000);
        };
        lenisInstance.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }

      // Global Scroll Helpers
      const refreshScroll = () => {
        measureNav();
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };
      (window as any).refreshScroll = refreshScroll;

      // Geometry & Text Helpers
      function layoutBox(element: HTMLElement) {
        let x = 0, y = 0, node: HTMLElement | null = element;
        while (node) {
          x += node.offsetLeft;
          y += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        return {
          x,
          y,
          w: element.offsetWidth,
          h: element.offsetHeight,
          cx: x + element.offsetWidth / 2,
          cy: y + element.offsetHeight / 2
        };
      }

      function restRadius(element: HTMLElement) {
        return parseFloat((getComputedStyle(element).clipPath.match(/round\s+([\d.]+)px/) || [])[1]) || 0;
      }

      function transcribe(element: HTMLElement, wordsClass: string) {
        const split = SplitText.create(element, { type: "words", wordsClass });
        return gsap.fromTo(split.words, { "--bar": 1 }, { "--bar": 0, ease: "none", stagger: 0.16, duration: 0.5 });
      }

      function splitWords(element: HTMLElement) {
        const original = element.innerHTML;
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const nodes: Node[] = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(node => {
          const fragment = document.createDocumentFragment();
          (node.textContent || "").split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { fragment.append(part); return; }
            const word = document.createElement("span");
            word.className = "ink__word";
            word.textContent = part;
            fragment.append(word);
          });
          node.parentNode?.replaceChild(fragment, node);
        });
        return () => { element.innerHTML = original; };
      }

      const adjacent = (a: string, b: string) => {
        const order = [...document.querySelectorAll("[data-8b-section]")]
          .filter(section => section.getAttribute("data-8b-section") !== "navigation")
          .map(section => section.id);
        return order.indexOf(a) >= 0 && order[order.indexOf(a) + 1] === b;
      };

      // Effects Definitions
      const captionPlayed = new WeakSet();
      const effects = {
        rise(element: HTMLElement, vars = {}) {
          const dot = element.querySelector(".m-dot");
          const timeline = gsap.timeline(vars);
          timeline.fromTo(
            element,
            { yPercent: 38, clipPath: "inset(0% -6% 100% -6%)" },
            { yPercent: 0, clipPath: "inset(-30% -6% -30% -6%)", duration: 0.95, ease: "expo.out", clearProps: "clipPath,transform" },
            0
          );
          if (dot) {
            timeline.fromTo(
              dot,
              { scale: 0, yPercent: -260 },
              { scale: 1, yPercent: 0, duration: 0.75, ease: "back.out(2.2)", clearProps: "transform" },
              0.42
            );
          }
          return timeline;
        },
        ink(element: HTMLElement, vars = {}) {
          const words = element.querySelectorAll(".ink__word");
          return gsap.timeline(vars).fromTo(words, { opacity: 0.16 }, { opacity: 1, duration: 0.3, stagger: 0.06, ease: "none" });
        },
        iris(element: HTMLElement, vars = {}) {
          const image = element.querySelector("img");
          const timeline = gsap.timeline(vars);
          timeline.fromTo(
            element,
            { clipPath: "circle(0% at 50% 50%)" },
            { clipPath: "circle(75% at 50% 50%)", duration: 1.15, ease: "expo.inOut", clearProps: "clipPath" },
            0
          );
          if (image) timeline.fromTo(image, { scale: 1.2 }, { scale: 1, duration: 1.5, ease: "expo.out", clearProps: "transform" }, 0.15);
          return timeline;
        },
        captionIn(element: HTMLElement, vars = {}) {
          const split = SplitText.create(element, { type: "lines", mask: "lines" });
          return gsap.timeline({ ...vars, onComplete: () => split.revert() })
            .from(split.lines, { yPercent: 108, duration: 1, ease: "expo.out", stagger: 0.09 });
        },
        readAlong(element: HTMLElement, vars = {}) {
          const split = SplitText.create(element, { type: "words" });
          const ink = getComputedStyle(element).color;
          const faint = ink.replace(/^rgb\((.+)\)$/, "rgba($1, 0.22)");
          const targetFaint = faint !== ink ? faint : "rgba(27, 20, 17, 0.22)";
          return gsap.fromTo(split.words, { color: targetFaint }, { color: ink, ease: "none", stagger: 0.12, duration: 0.6, ...vars });
        },
        bandRise(sheet: HTMLElement, vars = {}) {
          const radius = restRadius(sheet);
          const side = window.innerWidth < 768 ? 2.5 : 4;
          const big = Math.round(radius * 2.6);
          return gsap.fromTo(
            sheet,
            { clipPath: `inset(0% ${side}% 0% ${side}% round ${big}px ${big}px 0px 0px)` },
            { clipPath: `inset(0% 0% 0% 0% round ${radius}px ${radius}px 0px 0px)`, ease: "none", ...vars }
          );
        }
      };

      // Queue Motion Engine
      const fontsReady: Promise<void> = document.fonts ? document.fonts.ready.then(() => { }) : Promise.resolve();
      const parsedReady = document.readyState === "loading"
        ? new Promise(resolve => document.addEventListener("DOMContentLoaded", resolve, { once: true }))
        : Promise.resolve();
      const ready = () => Promise.all([fontsReady, parsedReady]).then(() => firsts);
      const nextTask = () => (window as any).scheduler?.yield?.() ?? new Promise(resolve => setTimeout(resolve, 0));

      const run = (setup: () => void | (() => void), name: string) => {
        if (isDisposed) return false;
        for (const trigger of ScrollTrigger.getAll() || []) {
          if (!trigger.end && ScrollTrigger.getAll().includes(trigger)) trigger.refresh(0, 1);
        }
        const ctx = gsap.context(() => { });
        contexts.push(ctx);
        const log = new MutationObserver(() => { });
        log.observe(document.documentElement, { attributes: true, attributeOldValue: true, subtree: true });
        let failure: any = null;
        let records: MutationRecord[] = [];
        try {
          ctx.add(() => {
            try {
              const cleanup = setup();
              if (typeof cleanup === "function") {
                (ctx as any)._customCleanup = cleanup;
              }
            } catch (err) {
              failure = err;
            }
          });
        } finally {
          records = log.takeRecords();
          log.disconnect();
        }
        if (!failure) return true;
        try { ctx.revert(); } catch (e) { console.error(name, "revert failed", e); }
        for (const { target, attributeName, oldValue } of records.reverse()) {
          if (attributeName) {
            const now = (target as Element).getAttribute(attributeName);
            if (oldValue == null) {
              if (now != null) (target as Element).removeAttribute(attributeName);
            } else if (now !== oldValue) {
              (target as Element).setAttribute(attributeName, oldValue);
            }
          }
        }
        console.error(name, failure);
        return false;
      };

      let firsts: Promise<any> = Promise.resolve();
      let tail: Promise<any> | null = null;
      let pending = 0;
      let lazy: Promise<any> | null = null;
      let building = 0;

      const queueMotion = (setup: () => void | (() => void), { first = false, near = null as Element | null, id = "" } = {}) => {
        if (!gsap || typeof setup !== "function" || isDisposed) return;
        const name = id || "motion";
        if (near instanceof Element && "IntersectionObserver" in window) {
          const watch = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            watch.disconnect();
            building++;
            lazy = (lazy || ready()).then(nextTask).then(() => run(setup, name)).finally(() => {
              if (!--building) refreshScroll();
            });
          }, { rootMargin: "100% 0px" });
          watch.observe(near);
          observers.push(watch);
          return;
        }
        if (first) {
          firsts = firsts.then(() => fontsReady).then(() => {
            if (!run(setup, name)) refreshScroll();
          });
        } else {
          pending++;
          tail = (tail || ready()).then(nextTask).then(() => run(setup, name)).finally(() => {
            if (!--pending) refreshScroll();
          });
        }
      };

      // --- Motion H2: Rise, Ink, Iris ---
      document.querySelectorAll(".home-2-scope [data-8b-section]").forEach(section => {
        const bound = (name: string) => [...section.querySelectorAll(`[data-8b-motion~="${name}"]`)] as HTMLElement[];
        const rise = bound("rise"), ink = bound("ink"), iris = bound("iris");
        if (!rise.length && !ink.length && !iris.length) return;
        const first = section.getBoundingClientRect().top < window.innerHeight;

        if (rise.length) {
          queueMotion(() => {
            return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
              rise.forEach((el, idx) => ScrollTrigger.create({ id: `effect:rise:${section.id}:${idx}`, trigger: el, start: "top 88%", once: true, animation: effects.rise(el, { paused: true }) }));
            });
          }, { first, id: `effect:rise:${section.id}` });
        }
        if (ink.length) {
          queueMotion(() => {
            return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
              const reverts = ink.map(splitWords);
              ink.forEach((el, idx) => ScrollTrigger.create({ id: `effect:ink:${section.id}:${idx}`, trigger: el, start: "top 88%", end: "bottom 68%", scrub: 0.4, animation: effects.ink(el) }));
              return () => reverts.forEach(r => r());
            });
          }, { first, id: `effect:ink:${section.id}` });
        }
        if (iris.length) {
          queueMotion(() => {
            return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
              iris.forEach((el, idx) => ScrollTrigger.create({ id: `effect:iris:${section.id}:${idx}`, trigger: el, start: "top 86%", once: true, animation: effects.iris(el, { paused: true }) }));
            });
          }, { first, id: `effect:iris:${section.id}` });
        }
      });

      // --- Motion H3: CaptionIn, ReadAlong, BandRise ---
      document.querySelectorAll(".home-3-scope [data-8b-section]").forEach(section => {
        const first = () => section.getBoundingClientRect().top < window.innerHeight;
        const timing = (id: string) => (first() ? { first: true, id } : { near: section, id });

        const headings = section.querySelectorAll('[data-8b-motion~="captionIn"]') as NodeListOf<HTMLElement>;
        if (headings.length) {
          const id = `effect:captionIn:${section.id}`;
          queueMotion(() => {
            return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, () => {
              headings.forEach((heading, idx) => {
                if (captionPlayed.has(heading)) return;
                const timeline = effects.captionIn(heading, { paused: true });
                ScrollTrigger.create({ id: `${id}:${idx}`, trigger: heading, start: "top 88%", once: true, onEnter: () => { captionPlayed.add(heading); timeline.play(); } });
              });
            });
          }, timing(id));
        }

        const reads = section.querySelectorAll('[data-8b-motion~="readAlong"]') as NodeListOf<HTMLElement>;
        if (reads.length) {
          const id = `effect:readAlong:${section.id}`;
          queueMotion(() => {
            return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, () => {
              reads.forEach((el, idx) => ScrollTrigger.create({ id: `${id}:${idx}`, trigger: el, start: "top 88%", end: "bottom 60%", scrub: true, animation: effects.readAlong(el) }));
            });
          }, timing(id));
        }

        const bands = section.querySelectorAll('[data-8b-motion~="bandRise"]') as NodeListOf<HTMLElement>;
        if (bands.length) {
          const id = `effect:bandRise:${section.id}`;
          queueMotion(() => {
            return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, () => {
              bands.forEach((sheet, idx) => ScrollTrigger.create({ id: `${id}:${idx}`, trigger: section, start: "top bottom", end: "top 25%", scrub: true, animation: effects.bandRise(sheet) }));
            });
          }, timing(id));
        }
      });

      // --- Scene: Hero Exit into Statement Dot ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          if (!adjacent("h2-hero", "statement")) return;
          const heroEl = document.getElementById("h2-hero");
          const target = document.getElementById("statement")?.querySelector(".statement__dot") as HTMLElement | null;
          const aperture = heroEl?.querySelector(".hero__aperture") as HTMLElement | null;
          if (!heroEl || !target || !aperture) return;

          const geometry = () => {
            const from = layoutBox(aperture), to = layoutBox(target);
            return { x: to.cx - from.cx, y: to.cy - from.cy, scale: to.w / from.w };
          };
          gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "h2-hero:exit", trigger: heroEl, start: "bottom bottom", end: "bottom 30%", scrub: true, invalidateOnRefresh: true } })
            .to(aperture, { x: () => geometry().x, y: () => geometry().y, ease: "power1.inOut", duration: 1 }, 0)
            .to(aperture, { scale: () => geometry().scale, ease: "power3.in", duration: 1 }, 0)
            .to(heroEl.querySelector(".hero__tint"), { opacity: 1, ease: "power2.in", duration: 0.6 }, 0.4)
            .to(heroEl.querySelectorAll(".hero__orbit, .hero__glow"), { opacity: 0, duration: 0.3 }, 0)
            .to(heroEl.querySelector(".hero__word"), { xPercent: () => (matchMedia("(min-width: 900px) and (orientation: landscape)").matches ? -14 : 0), ease: "power1.in", duration: 1 }, 0)
            .to(heroEl.querySelector(".hero__intro"), { y: -70, ease: "power1.in", duration: 1 }, 0);
        });
      }, { first: true, id: "scene:hero" });

      // --- Scene: Statement ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const statement = document.getElementById("statement");
          if (!statement) return;
          const lines = statement.querySelectorAll(".statement__line");
          if (adjacent("h2-hero", "statement")) {
            const dot = statement.querySelector(".statement__dot");
            const entryTimeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "statement:entry", trigger: statement, start: "top bottom", end: "top 30%", scrub: true } });
            if (lines.length) {
              entryTimeline.fromTo(lines, { yPercent: 85, xPercent: (index: number) => (index ? 9 : -6) }, { yPercent: 0, xPercent: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }, 0);
            }
            if (dot) {
              entryTimeline.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.1 }, 0.9);
            }
          }
          const items = statement.querySelectorAll(".statement__index li");
          const indexTrigger = statement.querySelector(".statement__index");
          if (items.length && indexTrigger) {
            gsap.from(items, { yPercent: 70, opacity: 0, duration: 0.8, stagger: 0.07, ease: "expo.out", scrollTrigger: { id: "statement:index", trigger: indexTrigger, start: "top 85%", once: true } });
          }
        });
      }, { id: "scene:statement" });

      // --- Scene: Work ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const work = document.getElementById("work");
          if (!work) return;
          const track = work.querySelector(".work__track") as HTMLElement | null;
          const frame = work.querySelector(".work__window") as HTMLElement | null;
          const stage = work.querySelector(".work__stage") as HTMLElement | null;
          if (!track || !frame || !stage) return;

          work.classList.add("is-track");
          const run = () => Math.max(0, track.offsetWidth - (work.clientWidth - 2 * parseFloat(getComputedStyle(stage).paddingLeft)));
          const setRun = () => work.style.setProperty("--run", `${Math.round(run())}px`);
          setRun();
          ScrollTrigger.addEventListener("refreshInit", setRun);
          refreshInitHandlers.push(setRun);

          const plate = work.querySelector(".work__plate");
          if (plate) {
            gsap.fromTo(
              plate,
              { clipPath: "inset(0% 3.2% 0% 3.2% round 44px)" },
              { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power1.out", scrollTrigger: { id: "work:plate", trigger: work, start: "top bottom", end: "top 15%", scrub: true } }
            );
          }

          const timeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "work", trigger: work, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
          timeline.to(track, { x: () => -run() }, 0);
          work.querySelectorAll(".case__img").forEach(image => timeline.fromTo(image, { xPercent: -5 }, { xPercent: 5 }, 0));

          if (adjacent("work", "again")) {
            const cases = [...track.querySelectorAll(".case")] as HTMLElement[];
            const radius = () => (window.innerWidth < 700 ? window.innerWidth * 2.1 : window.innerWidth * 0.95);
            const bend = (card: HTMLElement) => {
              const offset = layoutBox(frame).x + card.offsetLeft + card.offsetWidth / 2 - run() - window.innerWidth / 2;
              const angle = offset / radius();
              return { x: radius() * Math.sin(angle) - offset, y: radius() * (1 - Math.cos(angle)), rotation: angle * 180 / Math.PI };
            };
            const exit = gsap.timeline({ defaults: { ease: "power1.in" }, scrollTrigger: { id: "work:exit", trigger: work, start: "bottom bottom", end: "bottom 30%", scrub: true, invalidateOnRefresh: true } });
            exit.to(frame, { x: () => -window.innerWidth * 0.2, duration: 1 }, 0);
            cases.forEach(card => exit.to(card, { x: () => bend(card).x, y: () => bend(card).y, rotation: () => bend(card).rotation, duration: 1 }, 0));
          }

          return () => {
            work.classList.remove("is-track");
            work.style.removeProperty("--run");
            ScrollTrigger.removeEventListener("refreshInit", setRun);
          };
        });
      }, { id: "scene:work" });

      // --- Scene: Again ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const again = document.getElementById("again");
          if (!again) return;
          const stage = again.querySelector(".again__stage") as HTMLElement | null;
          const head = again.querySelector(".again__head") as HTMLElement | null;
          const swing = again.querySelector(".again__swing") as HTMLElement | null;
          const wheel = again.querySelector(".again__wheel") as HTMLElement | null;
          const cards = wheel ? [...wheel.querySelectorAll(".partner")] as HTMLElement[] : [];
          if (!stage || !head || !swing || !wheel || !cards.length) return;

          again.classList.add("is-wheel");
          cards.forEach((card, index) => card.style.setProperty("--i", `${index}`));
          let step = 0, arcTop = 0, radius = 1;
          const measure = () => {
            const width = window.innerWidth, height = stage.offsetHeight;
            const headBottom = head.offsetTop + head.offsetHeight;
            const room = height - headBottom - window.innerHeight * 0.04;
            const targetCard = width * (width < 700 ? 0.7 : 0.28);
            const card = Math.max(180, Math.min(targetCard, Math.max(targetCard * 0.85, (room - 32) / 1.25)));
            arcTop = headBottom + Math.max(28, (room - card * 1.25) * 0.4);
            radius = Math.max(width * 0.95, card * 3.3);
            step = 2 * Math.asin((card + Math.max(18, width * 0.024)) / (2 * radius)) * 180 / Math.PI;
            again.style.setProperty("--card", `${card.toFixed(1)}px`);
            again.style.setProperty("--radius", `${radius.toFixed(1)}px`);
            again.style.setProperty("--step", `${step.toFixed(3)}deg`);
            again.style.setProperty("--arc-top", `${arcTop.toFixed(1)}px`);
            again.style.setProperty("--spin", `${Math.round(cards.length * window.innerHeight * 0.42)}px`);
          };
          measure();
          ScrollTrigger.addEventListener("refreshInit", measure);
          refreshInitHandlers.push(measure);

          gsap.fromTo(
            wheel,
            { rotation: () => step * 0.55 },
            { rotation: () => -(cards.length - 0.45) * step, ease: "none", scrollTrigger: { id: "again", trigger: again, start: "top 30%", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } }
          );

          if (adjacent("work", "again")) {
            gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "again:entry", trigger: again, start: "top bottom", end: "top 30%", scrub: true, invalidateOnRefresh: true } })
              .fromTo(swing, { rotation: () => Math.max(4, Math.asin(Math.min(1, window.innerWidth * 0.3 / radius)) * 180 / Math.PI - step * 0.55) }, { rotation: 0, ease: "power1.out" }, 0)
              .fromTo(swing, { y: () => -(arcTop - 40) }, { y: 0, ease: "power2.in" }, 0)
              .fromTo(head, { yPercent: 45 }, { yPercent: 0, ease: "power2.out" }, 0);
          }

          return () => {
            ScrollTrigger.removeEventListener("refreshInit", measure);
            again.classList.remove("is-wheel");
            ["--card", "--radius", "--step", "--arc-top", "--spin"].forEach(name => again.style.removeProperty(name));
            cards.forEach(card => card.style.removeProperty("--i"));
          };
        });
      }, { id: "scene:again" });

      // --- Scene: Capabilities ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const section = document.getElementById("capabilities");
          if (!section) return;
          const cards = [...section.querySelectorAll(".service")] as HTMLElement[];
          section.classList.add("is-deck");
          cards.forEach((card, index) => card.style.setProperty("--i", `${index}`));
          cards.forEach((card, index) => {
            const next = cards[index + 1];
            if (!next) return;
            gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: `capabilities:${index}`, trigger: next, start: "top bottom", end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`, scrub: true, invalidateOnRefresh: true } })
              .to(card, { scale: 0.9 }, 0)
              .to(card.querySelector(".service__shade"), { opacity: 0.55 }, 0);
          });
          return () => {
            section.classList.remove("is-deck");
            cards.forEach(card => card.style.removeProperty("--i"));
          };
        });
      }, { id: "scene:capabilities" });

      // --- Scene: Method ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const method = document.getElementById("method");
          if (!method) return;
          const steps = [...method.querySelectorAll(".step")];
          const stations = [...method.querySelectorAll(".method__station")];
          method.classList.add("is-cycle");
          const timeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "method", trigger: method.querySelector(".method__steps"), start: "top 62%", end: "bottom 62%", scrub: true } });
          const arc = method.querySelector(".method__arc");
          const arm = method.querySelector(".method__arm");
          if (arc) timeline.fromTo(arc, { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 1 }, 0);
          if (arm) timeline.fromTo(arm, { rotation: 0 }, { rotation: 360, duration: 1 }, 0);
          steps.forEach((step, index) => {
            const at = index / steps.length;
            timeline.fromTo(step, { opacity: 0.2 }, { opacity: 1, duration: 0.07 }, Math.max(0, at - 0.03));
            if (stations[index]) timeline.fromTo(stations[index], { scale: 0.4 }, { scale: 1.35, duration: 0.05, ease: "back.out(3)" }, at).to(stations[index], { scale: 1, duration: 0.08 }, at + 0.06);
          });
          return () => method.classList.remove("is-cycle");
        });
      }, { id: "scene:method" });

      // --- Scene: Studio ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const collage = document.querySelector("#studio .studio__collage") as HTMLElement | null;
          if (!collage) return;
          const shots = [...collage.querySelectorAll(".shot")] as HTMLElement[];
          const tilt = [-8, 6, -4, 9, -6];
          const offset = (shot: HTMLElement, axis: "x" | "y") => {
            const centre = axis === "x" ? collage.offsetWidth / 2 : Math.min(collage.offsetHeight / 2, window.innerHeight * 0.45);
            const own = axis === "x" ? shot.offsetLeft + shot.offsetWidth / 2 : shot.offsetTop + shot.offsetHeight / 2;
            return centre - own;
          };
          const timeline = gsap.timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { id: "studio", trigger: collage, start: "top 82%", end: () => (window.innerWidth < 900 ? "top 10%" : "center 55%"), scrub: true, invalidateOnRefresh: true } });
          shots.forEach((shot, index) => {
            timeline.fromTo(shot, { x: () => offset(shot, "x"), y: () => offset(shot, "y"), rotation: tilt[index % tilt.length], scale: 0.66 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1 }, (shots.length - 1 - index) * 0.08);
          });
        });
      }, { id: "scene:studio" });

      // --- Scene: Journal ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const journal = document.getElementById("journal");
          if (!journal) return;
          const shots = [...journal.querySelectorAll(".journal__shot")] as HTMLElement[];
          const stories = [...journal.querySelectorAll(".story")] as HTMLElement[];
          journal.classList.add("is-swap");
          stories.forEach((story, index) => {
            const timeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: `journal:${index}`, trigger: story, start: "top 84%", end: "top 50%", scrub: true } });
            timeline.fromTo(story, { opacity: 0.25 }, { opacity: 1, duration: 0.8 }, 0);
            if (index && shots[index]) timeline.fromTo(shots[index], { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "power1.inOut", duration: 1 }, 0);
          });
          return () => journal.classList.remove("is-swap");
        });
      }, { id: "scene:journal" });

      // --- Scene: H2-Contact ---
      queueMotion(() => {
        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          const root = document.getElementById("h2-contact");
          if (!root) return;
          const voice = root.querySelector(".contact__voice");
          const dot = root.querySelector(".contact__title .m-dot");
          const contactTimeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "contact", trigger: root, start: "top bottom", end: "top 15%", scrub: true } });
          if (voice) contactTimeline.fromTo(voice, { fontWeight: 400, scale: 0.82, transformOrigin: "0% 100%" }, { fontWeight: 800, scale: 1, duration: 1 }, 0);
          if (dot) contactTimeline.fromTo(dot, { scale: 0, yPercent: -400 }, { scale: 1, yPercent: 0, duration: 0.25, ease: "power2.in" }, 0.75);
        });
      }, { id: "scene:h2-contact" });

      // --- Scene: Calls ---
      queueMotion(() => {
        const root = document.getElementById("calls");
        if (!root) return;
        const list = root.querySelector(".calls__list");
        const items = list ? [...list.children] as HTMLElement[] : [];
        const device = root.querySelector(".calls__device");
        const steps = items.map((_, index) => [...root.querySelectorAll(`.phone [data-step="${index + 1}"]`)]);
        return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, (context: any) => {
          const { wide } = context.conditions as any;
          const line = wide ? "58%" : "52%";
          const timeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "calls", trigger: items[0], start: `top ${line}`, endTrigger: items[items.length - 1], end: `bottom ${line}`, scrub: true } });
          items.forEach((item, index) => {
            if (index > 0) timeline.fromTo(item, { opacity: 0.32 }, { opacity: 1, duration: 0.25 }, index - 0.1);
            if (index < items.length - 1) timeline.to(item, { opacity: 0.32, duration: 0.25 }, index + 0.9);
            if (steps[index]?.length) timeline.from(steps[index], { opacity: 0, y: 14, scale: 0.94, transformOrigin: "50% 100%", duration: 0.3, stagger: 0.18, ease: "power2.out" }, index + 0.05);
          });
          timeline.to(items.slice(0, -1), { opacity: 1, duration: 0.3 }, items.length - 0.1);
          if (adjacent("calls", "tune") && device) {
            gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "calls:exit", trigger: root, start: "bottom bottom", end: "bottom 30%", scrub: true, invalidateOnRefresh: true } })
              .to(device, { scale: 0.8, rotation: -7, y: () => -window.innerHeight * (wide ? 0.12 : 0.08) }, 0);
          }
        });
      }, { near: document.getElementById("calls"), id: "calls" });

      // --- Scene: Tune ---
      queueMotion(() => {
        const root = document.getElementById("tune");
        if (!root) return;
        const stage = root.querySelector(".tune__stage") as HTMLElement | null;
        const lines = [...root.querySelectorAll(".tune__line")];
        const sizeFill = root.querySelector('[data-ctl="size"] .tune__fill');
        const sizeThumb = root.querySelector('[data-ctl="size"] .tune__thumb') as HTMLElement | null;
        const weightFill = root.querySelector('[data-ctl="weight"] .tune__fill');
        const weightThumb = root.querySelector('[data-ctl="weight"] .tune__thumb') as HTMLElement | null;
        const pill = root.querySelector('[data-ctl="contrast"] .tune__pill');
        const tokens = getComputedStyle(document.documentElement);
        const paper = tokens.getPropertyValue("--color-2").trim() || "#ffffff";
        const ink = tokens.getPropertyValue("--color-1").trim() || "#000000";

        const offset = (element: HTMLElement, stop?: HTMLElement) => {
          let x = 0, y = 0;
          for (let node: HTMLElement | null = element; node && node !== stop; node = node.offsetParent as HTMLElement | null) {
            x += node.offsetLeft;
            y += node.offsetTop;
          }
          return { x, y };
        };

        const mm = gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, () => {
          if (stage && adjacent("calls", "tune")) {
            const calls = document.getElementById("calls");
            const aside = calls?.querySelector(".calls__aside") as HTMLElement | null;
            const sticky = calls?.querySelector(".calls__sticky") as HTMLElement | null;
            const screen = calls?.querySelector(".phone__screen") as HTMLElement | null;
            if (calls && aside && sticky && screen) {
              let geometry: any;
              const measure = () => {
                const startScroll = offset(root).y - window.innerHeight;
                const asideAt = offset(aside);
                const style = getComputedStyle(sticky);
                const released = asideAt.y + aside.offsetHeight - sticky.offsetHeight - startScroll;
                const fromBottom = style.top === "auto" && style.bottom !== "auto";
                const stickyY = fromBottom
                  ? Math.min(released, window.innerHeight - (parseFloat(style.bottom) || 0) - sticky.offsetHeight)
                  : Math.min(Math.max(asideAt.y - startScroll, parseFloat(style.top) || 0), released);
                const inner = offset(screen, sticky);
                const screenX = asideAt.x + inner.x + screen.offsetWidth / 2;
                const screenY = stickyY + inner.y + screen.offsetHeight / 2;
                const stageAt = offset(stage);
                geometry = {
                  x: screenX - (stageAt.x + stage.offsetWidth / 2),
                  y: screenY - (stageAt.y - startScroll + stage.offsetHeight / 2),
                  scale: window.innerWidth < 768 ? 0.12 : Math.max(0.16, screen.offsetWidth / stage.offsetWidth)
                };
                return geometry.x;
              };
              gsap.timeline({ scrollTrigger: { id: "tune:entry", trigger: root, start: "top bottom", end: "top 30%", scrub: true, invalidateOnRefresh: true } })
                .fromTo(stage, { scale: 0 }, { scale: () => (measure(), geometry.scale), ease: "none", duration: 0.02, immediateRender: false }, 0)
                .fromTo(stage, { x: measure, y: () => geometry.y, scale: () => geometry.scale }, { x: 0, y: 0, scale: 1, ease: "power1.inOut", duration: 0.98, immediateRender: false }, 0.02)
                .fromTo(stage, { autoAlpha: 0 }, { autoAlpha: 1, ease: "none", duration: 0.1, immediateRender: false }, 0);
            }
          }

          if (lines.length && stage && sizeThumb && weightThumb) {
            const track = (el: HTMLElement) => el.parentElement?.offsetWidth || 100;
            gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "tune", trigger: root, start: "top 30%", end: "top -45%", scrub: true, invalidateOnRefresh: true } })
              .fromTo(lines, { fontVariationSettings: '"wght" 300', scale: 0.8 }, { fontVariationSettings: '"wght" 800', scale: 1, duration: 1 }, 0)
              .fromTo(sizeFill, { scaleX: 0.3 }, { scaleX: 0.75, duration: 1 }, 0)
              .fromTo(sizeThumb, { x: () => -0.45 * track(sizeThumb) }, { x: 0, duration: 1 }, 0)
              .fromTo(weightFill, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
              .fromTo(weightThumb, { x: () => -0.6 * track(weightThumb) }, { x: () => 0.4 * track(weightThumb), duration: 1 }, 0)
              .fromTo(stage, { backgroundColor: paper, color: ink }, { backgroundColor: ink, color: paper, duration: 0.3 }, 1.05)
              .fromTo(pill, { xPercent: -100 }, { xPercent: 0, duration: 0.3 }, 1.05)
              .to(lines, { fontVariationSettings: '"wght" 600', duration: 0.8 }, 1.45)
              .to(weightFill, { scaleX: 0.6, duration: 0.8 }, 1.45)
              .to(weightThumb, { x: 0, duration: 0.8 }, 1.45);
          }
        });

        // Interactive control handlers (toggles are controlled by React state)

        const seg = root.querySelector('[data-ctl="contrast"]');
        if (seg && stage && pill) {
          const spans = seg.querySelectorAll("span");
          const setSegTheme = (theme: "light" | "dark") => {
            seg.setAttribute("data-theme", theme);
            if (theme === "light") {
              spans[0]?.setAttribute("aria-checked", "true");
              spans[1]?.setAttribute("aria-checked", "false");
              gsap.to(pill, { xPercent: -100, duration: 0.25, ease: "power2.out" });
              gsap.to(stage, { backgroundColor: paper, color: ink, duration: 0.25, ease: "power2.out" });
            } else {
              spans[0]?.setAttribute("aria-checked", "false");
              spans[1]?.setAttribute("aria-checked", "true");
              gsap.to(pill, { xPercent: 0, duration: 0.25, ease: "power2.out" });
              gsap.to(stage, { backgroundColor: ink, color: paper, duration: 0.25, ease: "power2.out" });
            }
          };
          spans[0]?.addEventListener("click", () => setSegTheme("light"));
          spans[1]?.addEventListener("click", () => setSegTheme("dark"));
        }

        const bindSlider = (ctlAttr: string, onUpdate: (pct: number) => void) => {
          const sliderEl = root.querySelector(`[data-ctl="${ctlAttr}"]`) as HTMLElement | null;
          if (!sliderEl) return;
          const fill = sliderEl.querySelector(".tune__fill") as HTMLElement | null;
          const thumb = sliderEl.querySelector(".tune__thumb") as HTMLElement | null;
          if (!fill || !thumb) return;

          let val = parseFloat(sliderEl.getAttribute("aria-valuenow") || "50");
          const applyVal = (v: number) => {
            val = Math.max(0, Math.min(100, Math.round(v)));
            sliderEl.setAttribute("aria-valuenow", val.toString());
            sliderEl.setAttribute("aria-valuetext", `${val}%`);
            const ratio = val / 100;
            fill.style.transform = `scaleX(${ratio})`;
            thumb.style.left = `${val}%`;
            onUpdate(ratio);
          };

          let dragging = false;
          const handleMove = (clientX: number) => {
            const rect = sliderEl.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            applyVal(ratio * 100);
          };

          sliderEl.addEventListener("pointerdown", e => {
            dragging = true;
            sliderEl.setPointerCapture(e.pointerId);
            handleMove(e.clientX);
          });
          sliderEl.addEventListener("pointermove", e => {
            if (dragging) handleMove(e.clientX);
          });
          const endDrag = (e: PointerEvent) => {
            if (dragging) {
              dragging = false;
              try { sliderEl.releasePointerCapture(e.pointerId); } catch { }
            }
          };
          sliderEl.addEventListener("pointerup", endDrag);
          sliderEl.addEventListener("pointercancel", endDrag);
        };

        bindSlider("size", ratio => {
          if (lines.length) gsap.to(lines, { scale: 0.85 + ratio * 0.3, duration: 0.15, overwrite: "auto" });
        });
        bindSlider("weight", ratio => {
          if (lines.length) {
            const wght = Math.round(300 + ratio * 600);
            lines.forEach(l => { (l as HTMLElement).style.fontVariationSettings = `"wght" ${wght}`; });
          }
        });

        return () => mm.revert();
      }, { near: document.getElementById("tune"), id: "tune" });

      // --- Scene: Rooms ---
      queueMotion(() => {
        const root = document.getElementById("rooms");
        if (!root) return;
        const hold = root.querySelector(".rooms__hold");
        const track = root.querySelector(".rooms__track") as HTMLElement | null;
        const places = track ? [...track.querySelectorAll(".rooms__place")] as HTMLElement[] : [];
        const lines = root.querySelectorAll(".rooms__line");
        if (!hold || !track || !places.length) return;

        return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, (context: any) => {
          const { wide } = context.conditions as any;
          root.classList.add("is-track");
          const travel = () => Math.max(0, track.scrollWidth - window.innerWidth);
          const setTravel = () => gsap.set(root, { "--rooms-travel": `${travel()}px` });
          setTravel();
          ScrollTrigger.addEventListener("refreshInit", setTravel);
          refreshInitHandlers.push(setTravel);

          const lead = () => Math.min(0.9, (window.innerWidth * 0.6) / track.scrollWidth);
          const main = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "rooms", trigger: hold, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
          main.fromTo(track, { x: 0 }, { x: () => -travel(), duration: 1 }, 0)
            .fromTo(lines, { strokeDasharray: 1, strokeDashoffset: () => 1 - lead() }, { strokeDashoffset: 0, duration: 1 }, 0);

          places.forEach((place, index) => {
            const image = place.querySelector("img");
            const talk = place.querySelectorAll(".rooms__talk > *");
            if (image) {
              gsap.fromTo(image, { xPercent: 7 }, { xPercent: 0, ease: "none", scrollTrigger: { id: `rooms:photo-${index}`, trigger: place, containerAnimation: main, start: "left right", end: wide ? "left 66%" : "left 40%", scrub: true } });
            }
            if (talk.length) {
              gsap.fromTo(talk, { y: 36, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", stagger: 0.3, scrollTrigger: { id: `rooms:talk-${index}`, trigger: place, containerAnimation: main, start: "left 100%", end: wide ? "left 66%" : "left 40%", scrub: true } });
            }
          });

          return () => {
            ScrollTrigger.removeEventListener("refreshInit", setTravel);
            root.classList.remove("is-track");
          };
        });
      }, { id: "rooms" });

      // --- Scene: Voices ---
      queueMotion(() => {
        const root = document.getElementById("voices");
        if (!root) return;
        const colsBox = root.querySelector(".voices__cols");
        const cols = [...root.querySelectorAll(".voices__col")];
        const cards = [...root.querySelectorAll(".voices__col > li")];
        const photo = root.querySelector(".voices__photo img");
        return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, (context: any) => {
          const { wide } = context.conditions as any;
          if (wide && colsBox && cols.length) {
            cols.forEach((col, index) => {
              gsap.fromTo(col, { y: () => window.innerHeight * (index ? 0.42 : 0.14) }, { y: 0, ease: "none", scrollTrigger: { id: `voices:col-${index}`, trigger: colsBox, start: "top bottom", end: "top 18%", scrub: true, invalidateOnRefresh: true } });
            });
          } else if (!wide && cards.length) {
            cards.forEach((card, index) => {
              gsap.fromTo(card, { y: () => window.innerHeight * (index % 2 ? 0.16 : 0.06), x: index % 2 ? 28 : -28 }, { y: 0, x: 0, ease: "none", scrollTrigger: { id: `voices:card-${index}`, trigger: card, start: "top bottom", end: "top 58%", scrub: true, invalidateOnRefresh: true } });
            });
          }
          if (photo) {
            gsap.fromTo(photo, { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { id: "voices:photo", trigger: photo.parentElement, start: "top bottom", end: "center 50%", scrub: true } });
          }
        });
      }, { near: document.getElementById("voices"), id: "voices" });

      // --- Scene: Setup ---
      queueMotion(() => {
        const root = document.getElementById("setup");
        if (!root) return;
        const steps = root.querySelector(".setup__steps") as HTMLElement | null;
        const cards = steps ? [...steps.children] as HTMLElement[] : [];
        if (!steps || !cards.length) return;

        return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, () => {
          root.classList.add("is-stacked");
          const gap = () => parseFloat(getComputedStyle(steps).rowGap) || 0;
          const natural = (index: number) => cards.slice(0, index).reduce((sum, card) => sum + card.offsetHeight + gap(), 0);
          const stuck = (index: number) => parseFloat(getComputedStyle(cards[index]).top) || 0;
          cards.slice(0, -1).forEach((card, index) => {
            gsap.fromTo(card, { scale: 1, filter: "brightness(1)" }, { scale: 0.92, filter: "brightness(0.68)", ease: "none", scrollTrigger: { id: `setup:${index}`, trigger: steps, start: () => `top+=${natural(index + 1)} bottom`, end: () => `top+=${natural(index + 1)} ${stuck(index + 1)}px`, scrub: true, invalidateOnRefresh: true } });
          });
          return () => root.classList.remove("is-stacked");
        });
      }, { id: "setup" });

      // --- Scene: Start ---
      queueMotion(() => {
        const root = document.getElementById("start");
        if (!root) return;
        const frame = root.querySelector(".start__window") as HTMLElement | null;
        const image = frame?.querySelector("img");
        const heading = root.querySelector(".start__copy h2") as HTMLElement | null;
        if (!frame || !image || !heading) return;

        return gsap.matchMedia().add({ wide: "(min-width: 48rem) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 47.99rem) and (prefers-reduced-motion: no-preference)" }, (context: any) => {
          const { wide } = context.conditions as any;
          const radius = restRadius(frame);
          const sideX = wide ? 31 : 12;
          const sideY = wide ? 15 : 22;
          gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "start", trigger: frame, start: "top 92%", end: "top 10%", scrub: true } })
            .fromTo(frame, { clipPath: `inset(${sideY}% ${sideX}% ${sideY}% ${sideX}% round ${radius * 3}px)` }, { clipPath: `inset(0% 0% 0% 0% round ${radius}px)` }, 0)
            .fromTo(image, { scale: 1.32 }, { scale: 1 }, 0);

          root.classList.add("is-transcribing");
          ScrollTrigger.create({ id: "start:words", trigger: heading, start: "top 96%", end: "bottom 64%", scrub: true, animation: transcribe(heading, "start__word") });
          return () => root.classList.remove("is-transcribing");
        });
      }, { near: document.getElementById("start"), id: "start" });

      // --- Scene: Footer ---
      queueMotion(() => {
        const root = document.getElementById("footer");
        if (!root) return;
        const brand = root.querySelector(".footer__brand");
        const word = root.querySelector(".footer__word");
        if (!brand || !word) return;

        return gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
          gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { id: "footer", trigger: brand, start: "top bottom", end: "bottom bottom", scrub: true } })
            .fromTo(word, { yPercent: 70 }, { yPercent: 0 }, 0);
        });
      }, { near: document.getElementById("footer"), id: "footer" });

      // Window resize refresh
      resizeHandler = () => {
        refreshScroll();
      };
      window.addEventListener("resize", resizeHandler);
    };

    startAnimations();

    return () => {
      isDisposed = true;
      window.removeEventListener("resize", measureNav);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      if (heroObserver) heroObserver.disconnect();
      observers.forEach(obs => obs.disconnect());
      refreshInitHandlers.forEach(handler => {
        (window as any).ScrollTrigger?.removeEventListener("refreshInit", handler);
      });
      contexts.forEach(ctx => {
        try {
          if (typeof ctx._customCleanup === "function") ctx._customCleanup();
          ctx.revert();
        } catch { }
      });

      // Clean up layout classes
      const idsAndClasses: [string, string][] = [
        ["work", "is-track"],
        ["again", "is-wheel"],
        ["capabilities", "is-deck"],
        ["method", "is-cycle"],
        ["journal", "is-swap"],
        ["rooms", "is-track"],
        ["setup", "is-stacked"],
        ["start", "is-transcribing"],
      ];
      idsAndClasses.forEach(([id, cls]) => {
        document.getElementById(id)?.classList.remove(cls);
      });

      if (lenisInstance) {
        lenisInstance.destroy();
        (window as any).lenis = null;
      }
    };
  }, []);

  return (
    <div id="top" ref={containerRef} className="merged-homepage-wrapper">
      <a className="skip" href="#main">Skip to main content</a>

      {/* Merged Header with adapted WordPress child theme mega menus and updated logo */}
      <MergedHeader />

      <main id="main" tabIndex={-1}>
        {/* =================================================================== */}
        {/* 1. HERO + 2. INTRO STATEMENT + 3. WORK + 4. INDUSTRIES + 5. WHAT WE DO */}
        {/* =================================================================== */}
        <div className="home-2-scope">
          {/* #1 Hero */}
          <section id="h2-hero" data-8b-section="hero" aria-labelledby="h2-hero-seo-title">
            <h1 className="sr-only" id="h2-hero-seo-title">
              Better marketing. Better ROI.
            </h1>
            <div className="hero__intro">
              <p className="v2-hero-eyebrow">Ads &middot; SEO &middot; Websites &middot; CRM &mdash; from Pune</p>
              <p className="v2-hero-punch">Clicks are cheap. Customers aren&apos;t.</p>
              <p className="m-text-5 hero__lead">
                We connect your ads, search, website and CRM so every rupee has a job &mdash; and you can see which one paid off.
              </p>
              <div className="v2-hero-actions">
                <BlobButton
                  href="#tune"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    e.preventDefault();
                    document.getElementById("tune")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  size="md"
                  icon="arrow-down"
                >
                  Get my growth plan
                </BlobButton>
                <Link className="m-link hero__link" href="/work">
                  <span className="m-link__label">See the work</span>
                  <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                  </svg>
                </Link>
              </div>
              <p className="v2-hero-proof">
                Zoho Partner &middot; Salesforce Consulting Partner &middot; [X]+ leads delivered
              </p>
            </div>
            <div className="m-text-2 hero__title" aria-hidden="true" style={{ "--len": 6 } as React.CSSProperties}>
              <span className="hero__word">
                <span className="hero__mask">
                  <span className="hero__glyphs">
                    Better
                    <span className={`v2-hero-rotating ${isWordSwapping ? "is-swapping" : ""}`}>
                      {HERO_ROTATING_WORDS[heroWordIndex]}
                    </span>
                  </span>
                </span>
              </span>
              <span className="hero__period" aria-hidden="true">
                <span className="hero__stage">
                  <span className="hero__glow" aria-hidden="true"></span>
                  <span className="hero__orbit hero__orbit--outer" aria-hidden="true"></span>
                  <span className="hero__orbit hero__orbit--main">
                    <span className="hero__moon"></span>
                  </span>
                  <span className="hero__float">
                    <span className="hero__aperture">
                      <img
                        srcSet="https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?auto=format&fit=crop&w=280&h=280&q=68 280w, https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?auto=format&fit=crop&w=400&h=400&q=68 400w, https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?auto=format&fit=crop&w=640&h=640&q=68 640w, https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?auto=format&fit=crop&w=960&h=960&q=68 960w"
                        sizes="(max-width: 767px) 74vw, 36vw"
                        className="hero__img"
                        src="https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?auto=format&fit=crop&w=1200&h=1200&q=68"
                        width={1200}
                        height={1200}
                        alt=""
                        fetchPriority="high"
                      />
                      <span className="hero__rim" aria-hidden="true"></span>
                      <span className="hero__tint"></span>
                    </span>
                  </span>
                </span>
              </span>
            </div>
          </section>

          {/* #2 Intro Statement (merged under hero, right-side 6-link list removed) */}
          <section id="statement" data-8b-section="statement" aria-labelledby="statement-title">
            <h2 className="m-text-3 statement__title" id="statement-title">
              <span className="statement__line">Better Marketing,</span>
              <span className="statement__line">Better ROI<span className="m-dot statement__dot" aria-hidden="true"></span></span>
            </h2>
            <div className="statement__body">
              <p className="m-text-5 statement__lead" data-8b-motion="ink">
                Launching is easy. Growing is the hard part. We bring ads, SEO, websites and CRM together so every rupee you spend has a clear job.
              </p>
            </div>
          </section>

          {/* #3 Selected Work (4 cards max, real project visuals) */}
          <section id="work" data-8b-section="work" aria-labelledby="work-title">
            <div className="work__plate" aria-hidden="true"></div>
            <div className="work__stage">
              <div className="work__head">
                <h2 className="m-text-3" id="work-title">
                  Work that moved
                  <br />
                  the numbers<span className="m-dot" aria-hidden="true"></span>
                </h2>
                <p className="m-text-5 work__lead">
                  A few projects, with the results our clients let us share.{" "}
                  <Link href="/work" className="m-link" style={{ marginLeft: "0.5rem", display: "inline-flex" }}>
                    <span className="m-link__label">View All Work</span>
                    <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                  </Link>
                </p>
              </div>
              <div className="work__window">
                <ul className="work__track">
                  <li className="case">
                    <Link href="/work/the-ly" className="case__media" aria-label="The Ly Case Study">
                      <img className="case__img" src="/images/thely-banner.jpg" width={1600} height={1000} alt="The Ly International" loading="lazy" />
                    </Link>
                    <span className="m-badge case__tag">Education &middot; +340% Leads</span>
                    <div className="case__text">
                      <h3 className="m-text-4 case__name">
                        <Link href="/work/the-ly" style={{ color: "inherit", textDecoration: "none" }}>The Ly International</Link>
                      </h3>
                      <p className="m-text-5 case__line">Multi-market search ads and admissions funnels built for global reach.</p>
                      <Link href="/work/the-ly" className="m-link m-text-6" style={{ marginTop: "0.5rem", display: "inline-flex" }}>
                        <span className="m-link__label">Read Case Study</span>
                        <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                      </Link>
                    </div>
                  </li>
                  <li className="case">
                    <Link href="/work/course-proxy" className="case__media" aria-label="Course Proxy Case Study">
                      <img className="case__img" src="/images/courseproxy-banner.jpg" width={1600} height={1000} alt="Course Proxy" loading="lazy" />
                    </Link>
                    <span className="m-badge case__tag">EdTech &middot; 2.8x Engagement</span>
                    <div className="case__text">
                      <h3 className="m-text-4 case__name">
                        <Link href="/work/course-proxy" style={{ color: "inherit", textDecoration: "none" }}>Course Proxy</Link>
                      </h3>
                      <p className="m-text-5 case__line">Course discovery platform and student enquiry workflow setup.</p>
                      <Link href="/work/course-proxy" className="m-link m-text-6" style={{ marginTop: "0.5rem", display: "inline-flex" }}>
                        <span className="m-link__label">Read Case Study</span>
                        <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                      </Link>
                    </div>
                  </li>
                  <li className="case">
                    <Link href="/work/pooja-hospital-telehealth" className="case__media" aria-label="Pooja Hospital Case Study">
                      <img className="case__img" src="/images/photo-1573164713988-8665fc963095.jpg" width={1600} height={1000} alt="Pooja Hospital" loading="lazy" />
                    </Link>
                    <span className="m-badge case__tag">Healthcare &middot; -65% Wait Time</span>
                    <div className="case__text">
                      <h3 className="m-text-4 case__name">
                        <Link href="/work/pooja-hospital-telehealth" style={{ color: "inherit", textDecoration: "none" }}>Pooja Hospital</Link>
                      </h3>
                      <p className="m-text-5 case__line">OPD queue system, physician rosters and online patient bookings.</p>
                      <Link href="/work/pooja-hospital-telehealth" className="m-link m-text-6" style={{ marginTop: "0.5rem", display: "inline-flex" }}>
                        <span className="m-link__label">Read Case Study</span>
                        <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                      </Link>
                    </div>
                  </li>
                  <li className="case">
                    <Link href="/work/sanction-store" className="case__media" aria-label="Sanction Store Case Study">
                      <img className="case__img" src="/images/photo-1556761175-4b46a572b786.jpg" width={1600} height={1000} alt="Sanction Store" loading="lazy" />
                    </Link>
                    <span className="m-badge case__tag">E-Commerce &middot; 99.99% Uptime</span>
                    <div className="case__text">
                      <h3 className="m-text-4 case__name">
                        <Link href="/work/sanction-store" style={{ color: "inherit", textDecoration: "none" }}>Sanction Store</Link>
                      </h3>
                      <p className="m-text-5 case__line">High-speed storefront built to handle 25,000+ concurrent drop visitors.</p>
                      <Link href="/work/sanction-store" className="m-link m-text-6" style={{ marginTop: "0.5rem", display: "inline-flex" }}>
                        <span className="m-link__label">Read Case Study</span>
                        <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                      </Link>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* #4 Industries We Serve (Repurposed from Again) */}
          <section id="again" data-8b-section="again" aria-labelledby="again-title">
            <div className="again__stage">
              <div className="again__head">
                <h2 className="m-text-3" id="again-title">[X]+ leads for brands like yours<span className="m-dot" aria-hidden="true"></span></h2>
                <p className="m-text-5 again__lead">
                  Focused playbooks across industries where every enquiry counts.{" "}
                  <Link href="/our-clientele" className="m-link" style={{ marginLeft: "0.5rem", display: "inline-flex" }}>
                    <span className="m-link__label">Explore Our Clientele</span>
                    <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                  </Link>
                </p>
              </div>
              <div className="again__swing">
                <ul className="again__wheel">
                  <li className="partner">
                    <Link href="/our-clientele" className="partner__card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                      <img src="/images/courseproxy-banner.jpg" className="partner__img" alt="Education" loading="lazy" />
                      <div className="partner__text"><span className="m-badge partner__year">Sector 01</span><h3 className="m-text-4 partner__name">Education</h3><p className="m-text partner__line">Admissions enquiries, student portals and multi-city search campaigns.</p></div>
                    </Link>
                  </li>
                  <li className="partner">
                    <Link href="/our-clientele" className="partner__card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                      <img src="/images/photo-1573164713988-8665fc963095.jpg" className="partner__img" alt="Healthcare" loading="lazy" />
                      <div className="partner__text"><span className="m-badge partner__year">Sector 02</span><h3 className="m-text-4 partner__name">Healthcare</h3><p className="m-text partner__line">Patient bookings, local search visibility and automated WhatsApp updates.</p></div>
                    </Link>
                  </li>
                  <li className="partner">
                    <Link href="/our-clientele" className="partner__card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                      <img src="/images/photo-1559136555-9303baea8ebd.jpg" className="partner__img" alt="Real Estate" loading="lazy" />
                      <div className="partner__text"><span className="m-badge partner__year">Sector 03</span><h3 className="m-text-4 partner__name">Real estate</h3><p className="m-text partner__line">Qualified site-visit leads routed straight into your sales CRM.</p></div>
                    </Link>
                  </li>
                  <li className="partner">
                    <Link href="/our-clientele" className="partner__card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                      <img src="/images/thely-banner.jpg" className="partner__img" alt="B2B and Manufacturing" loading="lazy" />
                      <div className="partner__text"><span className="m-badge partner__year">Sector 04</span><h3 className="m-text-4 partner__name">B2B &amp; manufacturing</h3><p className="m-text partner__line">High-intent buyer search, dealer portals and international lead generation.</p></div>
                    </Link>
                  </li>
                  <li className="partner">
                    <Link href="/our-clientele" className="partner__card" style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                      <img src="/images/photo-1556761175-4b46a572b786.jpg" className="partner__img" alt="E-Commerce and Retail" loading="lazy" />
                      <div className="partner__text"><span className="m-badge partner__year">Sector 05</span><h3 className="m-text-4 partner__name">E-commerce &amp; retail</h3><p className="m-text partner__line">Fast storefronts, checkout optimisation and repeat customer flows.</p></div>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* #5 What We Do (5 sticky stacking service cards with filled right half) */}
          <section id="capabilities" data-8b-section="capabilities" aria-labelledby="capabilities-title">
            <div className="capabilities__head">
              <h2 className="m-text-3" id="capabilities-title" data-8b-motion="rise">Five ways we help you grow<span className="m-dot" aria-hidden="true"></span></h2>
              <p className="m-text-5 capabilities__lead">
                Practical marketing, websites, and CRM systems built to work together.{" "}
                <Link href="/services" className="m-link" style={{ marginLeft: "0.5rem", display: "inline-flex" }}>
                  <span className="m-link__label">Explore All Services</span>
                  <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                </Link>
              </p>
            </div>
            <ol className="capabilities__deck">
              <li className="service m-surface">
                <div className="service__text">
                  <h3 className="m-text-4">
                    <Link href="/services/digital-growth" style={{ color: "inherit", textDecoration: "none" }}>Performance Marketing</Link>
                  </h3>
                  <p className="m-text-5 service__line">Google and Meta ads built around leads you can close, not just clicks.</p>
                  <ul className="service__tags"><li className="m-badge">Google Ads</li><li className="m-badge">Meta Ads</li><li className="m-badge">Lead Gen</li><li className="m-badge">ROAS</li></ul>
                  <Link href="/services/digital-growth" className="m-link m-text-6" style={{ marginTop: "1rem", display: "inline-flex" }}>
                    <span className="m-link__label">Explore Performance Marketing</span>
                    <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                  </Link>
                </div>
                <Link href="/services/digital-growth" className="service__media" data-8b-motion="iris" aria-label="Performance Marketing">
                  <img src="/images/photo-1552664730-d307ca884978.jpg" width={640} height={360} alt="Performance Marketing" loading="lazy" style={{ objectFit: "cover", width: "100%", height: "100%", display: "block" }} />
                </Link>
                <span className="service__shade" aria-hidden="true"></span>
              </li>

              <li className="service m-surface">
                <div className="service__text">
                  <h3 className="m-text-4">
                    <Link href="/services/digital-growth" style={{ color: "inherit", textDecoration: "none" }}>SEO &amp; AI Search</Link>
                  </h3>
                  <p className="m-text-5 service__line">Get found on Google, Maps, and in answers from ChatGPT and Gemini.</p>
                  <ul className="service__tags"><li className="m-badge">Technical SEO</li><li className="m-badge">Local Maps</li><li className="m-badge">AI Search</li><li className="m-badge">Content</li></ul>
                  <Link href="/services/digital-growth" className="m-link m-text-6" style={{ marginTop: "1rem", display: "inline-flex" }}>
                    <span className="m-link__label">Explore SEO &amp; AI Search</span>
                    <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                  </Link>
                </div>
                <Link href="/services/digital-growth" className="service__media" data-8b-motion="iris" aria-label="SEO and AI Search">
                  <img src="/images/photo-1553877522-43269d4ea984.jpg" width={640} height={360} alt="SEO and AI Search" loading="lazy" style={{ objectFit: "cover", width: "100%", height: "100%", display: "block" }} />
                </Link>
                <span className="service__shade" aria-hidden="true"></span>
              </li>

              <li className="service m-surface">
                <div className="service__text">
                  <h3 className="m-text-4">
                    <Link href="/services/website-development" style={{ color: "inherit", textDecoration: "none" }}>Websites &amp; Landing Pages</Link>
                  </h3>
                  <p className="m-text-5 service__line">Fast, clear websites that turn visitors into enquiries.</p>
                  <ul className="service__tags"><li className="m-badge">Next.js</li><li className="m-badge">UI/UX</li><li className="m-badge">Landing Pages</li><li className="m-badge">Speed</li></ul>
                  <Link href="/services/website-development" className="m-link m-text-6" style={{ marginTop: "1rem", display: "inline-flex" }}>
                    <span className="m-link__label">Explore Website Development</span>
                    <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                  </Link>
                </div>
                <Link href="/services/website-development" className="service__media" data-8b-motion="iris" aria-label="Websites and Landing Pages">
                  <img src="/images/photo-1531403009284-440f080d1e12.jpg" width={640} height={420} alt="Websites and Landing Pages" loading="lazy" style={{ objectFit: "cover", width: "100%", height: "100%", display: "block" }} />
                </Link>
                <span className="service__shade" aria-hidden="true"></span>
              </li>

              <li className="service m-surface">
                <div className="service__text">
                  <h3 className="m-text-4">
                    <Link href="/services/crm-integrations" style={{ color: "inherit", textDecoration: "none" }}>CRM &amp; Automation</Link>
                  </h3>
                  <p className="m-text-5 service__line">Zoho and Salesforce set up so no lead slips through the cracks.</p>
                  <ul className="service__tags"><li className="m-badge">Zoho CRM</li><li className="m-badge">Salesforce</li><li className="m-badge">WhatsApp API</li><li className="m-badge">Pipelines</li></ul>
                  <Link href="/services/crm-integrations" className="m-link m-text-6" style={{ marginTop: "1rem", display: "inline-flex" }}>
                    <span className="m-link__label">Explore CRM &amp; Automation</span>
                    <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                  </Link>
                </div>
                <Link href="/services/crm-integrations" className="service__media" data-8b-motion="iris" aria-label="CRM and Automation">
                  <img src="/images/photo-1515187029135-18ee286d815b.jpg" width={640} height={420} alt="CRM and Automation" loading="lazy" style={{ objectFit: "cover", width: "100%", height: "100%", display: "block" }} />
                </Link>
                <span className="service__shade" aria-hidden="true"></span>
              </li>

              <li className="service m-surface">
                <div className="service__text">
                  <h3 className="m-text-4">
                    <Link href="/services/digital-transformation" style={{ color: "inherit", textDecoration: "none" }}>Brand, Content &amp; Video</Link>
                  </h3>
                  <p className="m-text-5 service__line">A brand people remember, and content that keeps it visible.</p>
                  <ul className="service__tags"><li className="m-badge">Brand Identity</li><li className="m-badge">Content</li><li className="m-badge">Video</li><li className="m-badge">Design</li></ul>
                  <Link href="/services/digital-transformation" className="m-link m-text-6" style={{ marginTop: "1rem", display: "inline-flex" }}>
                    <span className="m-link__label">Explore Brand &amp; Content</span>
                    <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                  </Link>
                </div>
                <Link href="/services/digital-transformation" className="service__media" data-8b-motion="iris" aria-label="Brand Content and Video">
                  <img src="/images/hero-marketing-team.jpg" width={640} height={420} alt="Brand, Content and Video" loading="lazy" style={{ objectFit: "cover", width: "100%", height: "100%", display: "block" }} />
                </Link>
                <span className="service__shade" aria-hidden="true"></span>
              </li>
            </ol>
          </section>
        </div>

        {/* =================================================================== */}
        {/* 6. BUILD YOUR GROWTH PLAN + 7. WORKING WITH US + 8. RESULTS BY CHANNEL */}
        {/* =================================================================== */}
        <div className="home-3-scope">
          {/* #6 Build Your Growth Plan (Exact structure of main homepage .tune section) */}
          <section className="tune" id="tune" data-8b-section="caption-styles" aria-labelledby="tune-title">
            <div className="tune__sheet m-band-2" aria-hidden="true"></div>
            <div className="tune__inner l-wrap">
              <div className="tune__stage">
                <p className="tune__meta m-text-6"><span><i aria-hidden="true"></i>Live preview</span><span>Strategy &middot; Performance &middot; ROI</span></p>
                <p className="tune__sample m-text-2"><span className="tune__line" style={{ "--len": 16 } as React.CSSProperties}>Better Marketing,</span> <span className="tune__line" style={{ "--len": 10 } as React.CSSProperties}>Better ROI.</span></p>
              </div>
              <div className="tune__body">
                <div className="tune__head">
                  <h2 className="m-text-3" id="tune-title" data-8b-motion="captionIn">Build your growth plan.</h2>
                  <p className="m-text-4">Switch on what you need. We&apos;ll shape the plan around it.</p>
                  <div style={{ marginTop: "1.5rem" }}>
                    <BlobButton onClick={handleGetMyPlan} size="md" icon="arrow-up-right">
                      Get my plan
                    </BlobButton>
                  </div>
                </div>
                <ul className="tune__settings">
                  {/* Row 1: Performance Marketing */}
                  <li className="tune__row">
                    <h3 className="m-text-5">Performance Marketing</h3>
                    <p className="m-text-8">Google and Meta ads built around leads you can close, not just clicks.</p>
                    <div
                      className="tune__ctl tune__slider"
                      data-ctl="size"
                      role="slider"
                      tabIndex={0}
                      aria-label="Performance marketing allocation slider"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={75}
                      aria-valuetext="75% Allocation"
                    >
                      <span className="tune__fill"></span>
                      <span className="tune__thumb"></span>
                    </div>
                  </li>

                  {/* Row 2: SEO & AI Search */}
                  <li className="tune__row">
                    <h3 className="m-text-5">SEO &amp; AI Search</h3>
                    <p className="m-text-8">Get found on Google, Maps, and in answers from ChatGPT and Gemini.</p>
                    <div
                      className="tune__ctl tune__slider"
                      data-ctl="weight"
                      role="slider"
                      tabIndex={0}
                      aria-label="SEO & AI search priority slider"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={60}
                      aria-valuetext="60% Optimization"
                    >
                      <span className="tune__fill"></span>
                      <span className="tune__thumb"></span>
                    </div>
                  </li>

                  {/* Row 3: Performance Analytics */}
                  <li className="tune__row">
                    <h3 className="m-text-5">Performance Analytics</h3>
                    <p className="m-text-8">Track meaningful metrics, understand campaign performance, and make informed growth decisions.</p>
                    <span className="tune__ctl tune__tag" aria-label="Key Performance Indicators">KPIs</span>
                  </li>

                  {/* Row 4: Brand, Content & Video */}
                  <li className="tune__row">
                    <h3 className="m-text-5">Brand, Content &amp; Video</h3>
                    <p className="m-text-8">A brand people remember, and content that keeps it visible.</p>
                    <button
                      type="button"
                      className="tune__ctl tune__toggle"
                      role="switch"
                      aria-checked={selectedServices.includes("Brand, Content & Video")}
                      aria-label="Brand, Content & Video active"
                      onClick={() => togglePlanService("Brand, Content & Video")}
                    ></button>
                  </li>

                  {/* Row 5: CRM & Automation */}
                  <li className="tune__row">
                    <h3 className="m-text-5">CRM &amp; Automation</h3>
                    <p className="m-text-8">Zoho and Salesforce set up so no lead slips through the cracks.</p>
                    <span className="tune__ctl tune__tag" aria-label="Marketing automation active">Auto</span>
                  </li>

                  {/* Row 6: Audience Retargeting */}
                  <li className="tune__row">
                    <h3 className="m-text-5">Audience Retargeting</h3>
                    <p className="m-text-8">Reconnect with interested visitors through relevant messaging across supported digital channels.</p>
                    <button
                      type="button"
                      className="tune__ctl tune__toggle"
                      role="switch"
                      aria-checked={selectedServices.includes("Performance Marketing")}
                      aria-label="Audience retargeting active"
                      onClick={() => togglePlanService("Performance Marketing")}
                    ></button>
                  </li>

                  {/* Row 7: Websites & Landing Pages */}
                  <li className="tune__row">
                    <h3 className="m-text-5">Websites &amp; Landing Pages</h3>
                    <p className="m-text-8">Fast, clear websites that turn visitors into enquiries.</p>
                    <button
                      type="button"
                      className="tune__ctl tune__toggle"
                      role="switch"
                      aria-checked={selectedServices.includes("Websites & Landing Pages")}
                      aria-label="Websites & Landing Pages active"
                      onClick={() => togglePlanService("Websites & Landing Pages")}
                    ></button>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* #7 What Working With Us Looks Like */}
          <section className="calls on-dark" id="calls" data-8b-section="calls" aria-labelledby="calls-title">
            <div className="calls__sheet m-band-3" aria-hidden="true" data-8b-motion="bandRise"></div>
            <div className="calls__inner l-wrap">
              <div className="calls__head">
                <h2 className="m-text-3" id="calls-title" data-8b-motion="captionIn">No guesswork. No black boxes.</h2>
                <div className="calls__head-copy">
                  <p className="m-text-4 calls__lead">Plain reporting, clear ownership, and one team responsible for getting enquiries through the door.</p>
                  <BlobButton onClick={handleGetMyPlan} size="md" icon="arrow-up-right">Get my plan</BlobButton>
                </div>
              </div>
              <div className="calls__grid">
                <ul className="calls__list">
                  <li className="calls__item"><h3 className="m-text-5">Every lead tracked to its source</h3><p className="m-text-8">See which campaign, keyword, or page brought each enquiry in.</p></li>
                  <li className="calls__item"><h3 className="m-text-5">Your ad accounts and data stay yours</h3><p className="m-text-8">Full admin ownership of Google, Meta, Analytics, and website code from day one.</p></li>
                  <li className="calls__item"><h3 className="m-text-5">One point of contact</h3><p className="m-text-8">A dedicated lead who knows your business, without passing you between juniors.</p></li>
                  <li className="calls__item"><h3 className="m-text-5">Reports in plain numbers</h3><p className="m-text-8">Cost per enquiry, lead quality, and revenue impact — without vanity metrics.</p></li>
                  <li className="calls__item"><h3 className="m-text-5">Monthly reviews with clear next steps</h3><p className="m-text-8">What worked, what we are cutting, and what ships next month.</p></li>
                </ul>
                <div className="calls__aside">
                  <div className="calls__sticky">
                    <div className="calls__device">
                      <figure className="phone" aria-label="Sample client update preview">
                        <div className="phone__screen">
                          <div className="phone__top">
                            <p className="phone__who">Better Insights Team</p>
                            <p className="phone__state"><span className="phone__dot" aria-hidden="true"></span>Sample client update</p>
                            <span className="phone__end" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 14c4-4 12-4 16 0l-2 3-3-1v-2c-2-1-4-1-6 0v2l-3 1z" /></svg></span>
                          </div>
                          <p className="phone__number" data-step="2">Sample Monthly Check-in</p>
                          <ol className="phone__log">
                            <li className="phone__msg" data-step="1"><p className="m-caption"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">We reviewed your search campaigns and landing page drop-offs.</span></p></li>
                            <li className="phone__msg phone__msg--you" data-step="3"><p className="m-caption-2"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Lead tracking is connected to your CRM so every enquiry is logged.</span></p><p className="phone__note">Sample update format</p></li>
                            <li className="phone__cue" data-step="4">Strategy Lead &middot; sharing weekly summary</li>
                            <li className="phone__msg" data-step="4"><p className="m-caption"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Paused underperforming ad sets and shifted budget to high-intent keywords.</span></p></li>
                            <li className="phone__msg phone__msg--you" data-step="5"><p className="m-caption-2"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Friday 4 PM works &mdash; let&apos;s review next month&apos;s plan.</span></p></li>
                          </ol>
                          <p className="phone__saved" data-step="5"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>Plain-number summary shared</p>
                          <div className="phone__bar" aria-hidden="true">
                            <span><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6" /></svg>Speaker</span>
                            <span><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>Mute</span>
                            <span><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h1M11 10h1M15 10h1M8 14h8" /></svg>Type</span>
                            <span><svg viewBox="0 0 24 24"><path d="M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01" /></svg>Keypad</span>
                          </div>
                        </div>
                      </figure>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* #8 Results By Channel */}
          <section className="rooms on-dark" id="rooms" data-8b-section="in-person" aria-labelledby="rooms-title">
            <div className="rooms__sheet m-band-4" aria-hidden="true"></div>
            <div className="rooms__head l-wrap">
              <h2 className="m-text-3" id="rooms-title" data-8b-motion="captionIn">Better at every touchpoint.</h2>
              <p className="m-text-4 rooms__lead" data-8b-motion="readAlong">Five core channels working as one system, measured in enquiries and sales.</p>
            </div>
            <div className="rooms__hold">
              <div className="rooms__stage">
                <p className="rooms__now m-text-6"><i aria-hidden="true"></i>5 Core Channels &middot; Connected Tracking</p>
                <div className="rooms__track">
                  <svg className="rooms__lines" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
                    <path className="rooms__line rooms__line--a" pathLength={1} d="M0 60C40 10 80 10 120 50S200 95 240 55 320 5 360 45 440 95 480 55 560 5 600 45 680 95 720 55 800 5 840 45 920 95 1000 50" />
                    <path className="rooms__line rooms__line--b" pathLength={1} d="M0 40C40 90 80 90 120 50S200 5 240 45 320 95 360 55 440 5 480 45 560 95 600 55 680 5 720 45 800 95 840 55 920 5 1000 50" />
                  </svg>
                  <figure className="rooms__place">
                    <img src="/images/photo-1553877522-43269d4ea984.jpg" width={400} alt="Search channel" loading="lazy" />
                    <figcaption className="rooms__label m-text-6">Search</figcaption>
                    <div className="rooms__talk">
                      <p className="m-caption"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">How do buyers find us on Google and AI search?</span></p>
                      <p className="m-caption-2"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">[Verified organic ranking &amp; search result]</span></p>
                    </div>
                  </figure>
                  <figure className="rooms__place">
                    <img src="/images/photo-1531403009284-440f080d1e12.jpg" width={400} alt="Website channel" loading="lazy" />
                    <figcaption className="rooms__label m-text-6">Website</figcaption>
                    <div className="rooms__talk">
                      <p className="m-caption"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Do visitors turn into real enquiries?</span></p>
                      <p className="m-caption-2"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">[Verified website conversion result]</span></p>
                    </div>
                  </figure>
                  <figure className="rooms__place">
                    <img src="/images/photo-1552664730-d307ca884978.jpg" width={400} alt="Ads channel" loading="lazy" />
                    <figcaption className="rooms__label m-text-6">Ads</figcaption>
                    <div className="rooms__talk">
                      <p className="m-caption"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Can we lower cost per qualified lead?</span></p>
                      <p className="m-caption-2"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">[Verified paid acquisition result]</span></p>
                    </div>
                  </figure>
                  <figure className="rooms__place">
                    <img src="/images/photo-1515187029135-18ee286d815b.jpg" width={400} alt="CRM channel" loading="lazy" />
                    <figcaption className="rooms__label m-text-6">CRM</figcaption>
                    <div className="rooms__talk">
                      <p className="m-caption"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Does every enquiry reach sales fast?</span></p>
                      <p className="m-caption-2"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">[Verified CRM &amp; response-time result]</span></p>
                    </div>
                  </figure>
                  <figure className="rooms__place">
                    <img src="/images/hero-marketing-team.jpg" width={400} alt="Brand channel" loading="lazy" />
                    <figcaption className="rooms__label m-text-6">Brand</figcaption>
                    <div className="rooms__talk">
                      <p className="m-caption"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Do prospects trust us before calling?</span></p>
                      <p className="m-caption-2"><span className="m-caption__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">[Verified brand &amp; content result]</span></p>
                    </div>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* =================================================================== */}
        {/* 9. HOW WE WORK (Orbit steps)                                        */}
        {/* =================================================================== */}
        <div className="home-2-scope">
          <section id="method" data-8b-section="method" aria-labelledby="method-title">
            <div className="method__head">
              <h2 className="m-text-3" id="method-title" data-8b-motion="rise">How we work<span className="m-dot" aria-hidden="true"></span></h2>
              <p className="m-text-5 method__lead" data-8b-motion="ink">A clear four-step loop so your channels keep improving month after month.</p>
            </div>
            <div className="method__body">
              <div className="method__ring" aria-hidden="true">
                <svg className="method__svg" viewBox="0 0 400 400">
                  <circle className="method__track" cx="200" cy="200" r="170" />
                  <circle className="method__arc" cx="200" cy="200" r="170" pathLength={1} strokeDasharray="1 1" strokeDashoffset={0} />
                </svg>
                <span className="method__station" style={{ "--x": 0, "--y": -1 } as React.CSSProperties}></span>
                <span className="method__station" style={{ "--x": 1, "--y": 0 } as React.CSSProperties}></span>
                <span className="method__station" style={{ "--x": 0, "--y": 1 } as React.CSSProperties}></span>
                <span className="method__station" style={{ "--x": -1, "--y": 0 } as React.CSSProperties}></span>
                <span className="method__arm"><span className="method__runner"></span></span>
              </div>
              <ol className="method__steps">
                <li className="step"><h3 className="m-text-4">Understand</h3><p className="m-text-5 step__text">We study your business, competitors and numbers first.</p></li>
                <li className="step"><h3 className="m-text-4">Plan</h3><p className="m-text-5 step__text">Channels, budget and what success looks like.</p></li>
                <li className="step"><h3 className="m-text-4">Launch</h3><p className="m-text-5 step__text">We build, go live and report in plain numbers.</p></li>
                <li className="step"><h3 className="m-text-4">Improve</h3><p className="m-text-5 step__text">Cut what isn&apos;t working, back what is.</p></li>
              </ol>
            </div>
          </section>
        </div>

        {/* =================================================================== */}
        {/* 10. TESTIMONIALS (3-4 cards with company name)                      */}
        {/* =================================================================== */}
        <div className="home-3-scope">
          <section className="voices" id="voices" data-8b-section="testimonials" aria-labelledby="voices-title">
            <div className="voices__sheet m-band" aria-hidden="true" data-8b-motion="bandRise"></div>
            <div className="voices__inner l-wrap">
              <h2 className="m-text-3 voices__title" id="voices-title" data-8b-motion="captionIn">What our clients say.</h2>
              <div className="voices__grid">
                <figure className="voices__expert">
                  <div className="voices__photo"><img src="/images/rishi-acharya-testimonial.webp" alt="Rishi Acharya" loading="lazy" /></div>
                  <blockquote className="voices__quote m-text-4" data-8b-motion="readAlong">
                    <p>&ldquo;Working with Better Insights gave us the technological foundation we needed to grow smoothly.&rdquo;</p>
                  </blockquote>
                  <figcaption className="voices__who m-text-6">
                    <span className="voices__badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" /><path d="M9 12l2 2 4-4" /></svg></span>
                    <p>Rishi Acharya<br /><span>Dean, Veda Edu Academy</span></p>
                  </figcaption>
                </figure>
                <div className="voices__cols">
                  <ul className="voices__col">
                    <li className="m-card">
                      <p className="voices__stars" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, i) => (<svg key={i} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" /></svg>))}
                      </p>
                      <p className="m-text">&ldquo;Their team streamlined our website and patient enquiry flow so our staff can respond much faster every day.&rdquo;</p>
                      <p className="m-text-6">Operations Team &middot; Pooja Hospital</p>
                    </li>
                    <li className="m-card">
                      <p className="voices__stars" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, i) => (<svg key={i} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" /></svg>))}
                      </p>
                      <p className="m-text">&ldquo;Working with Better Insights made our digital reporting and patient communication feel seamless from the start.&rdquo;</p>
                      <p className="m-text-6">Diagnostics Management &middot; GT Diagnostics</p>
                    </li>
                    <li className="m-card">
                      <p className="voices__stars" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, i) => (<svg key={i} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" /></svg>))}
                      </p>
                      <p className="m-text">&ldquo;They understood how students search for programs and built a clear, easy-to-use platform for our counselors.&rdquo;</p>
                      <p className="m-text-6">Admissions Lead &middot; Course Proxy</p>
                    </li>
                  </ul>
                  <ul className="voices__col">
                    <li className="m-card">
                      <p className="voices__stars" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, i) => (<svg key={i} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" /></svg>))}
                      </p>
                      <p className="m-text">&ldquo;Clear communication, practical execution, and a website experience that genuinely supports our academic team.&rdquo;</p>
                      <p className="m-text-6">Rishi Acharya, Dean &middot; Veda Edu</p>
                    </li>
                    <li className="m-card">
                      <p className="voices__stars" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, i) => (<svg key={i} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" /></svg>))}
                      </p>
                      <p className="m-text">&ldquo;Better Insights brought structure and polish to our digital presence while keeping everything straightforward to manage.&rdquo;</p>
                      <p className="m-text-6">Ananya Khare, Principal Partner &middot; Khare Legal Chambers</p>
                    </li>
                    <li className="m-card">
                      <p className="voices__stars" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, i) => (<svg key={i} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" /></svg>))}
                      </p>
                      <p className="m-text">&ldquo;Reliable engineering and fast turnaround whenever we needed updates ahead of major product launches.&rdquo;</p>
                      <p className="m-text-6">Store Operations &middot; Sanction Store</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* =================================================================== */}
        {/* 11. PARTNERS & CLIENTS (Existing double-animation blob marquee)     */}
        {/* =================================================================== */}
        <ServiceClientLogoMarquee />

        {/* =================================================================== */}
        {/* 12. INSIDE BETTER INSIGHTS (Fanned office photos, roles removed)    */}
        {/* =================================================================== */}
        <div className="home-2-scope">
          <section id="studio" data-8b-section="studio" aria-labelledby="studio-title">
            <div className="studio__head">
              <h2 className="m-text-3" id="studio-title">Inside Better Insights<span className="m-dot" aria-hidden="true"></span></h2>
              <p className="m-text-5 studio__lead" data-8b-motion="ink">
                A 15-person team in Kondhwa, Pune &mdash; marketers, developers, designers and SEO specialists under one roof.{" "}
                <Link href="/about#our-team" className="m-link" style={{ marginLeft: "0.5rem", display: "inline-flex" }}>
                  <span className="m-link__label">Meet the team</span>
                  <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
                </Link>
              </p>
            </div>
            <div className="studio__collage">
              <figure className="shot shot--wide"><img src="/BI Photos/BI team photo webp/Copy_of_IMG_0087_40.webp" width={690} height={460} alt="Better Insights team collaboration" loading="lazy" /></figure>
              <figure className="shot shot--tall"><img src="/BI Photos/Office BI/20250716_175936_resized.webp" width={400} height={533} alt="Better Insights team member portrait" loading="lazy" /></figure>
              <figure className="shot shot--tall"><img src="/BI Photos/BI team photo webp/Copy of IMG_0089.webp" width={400} height={533} alt="Better Insights team workspace" loading="lazy" /></figure>
              <figure className="shot shot--wide"><img src="/BI Photos/Office BI/20250716_175920_resized.webp" width={690} height={460} alt="Better Insights office workstation" loading="lazy" /></figure>
              <figure className="shot shot--wide"><img src="/BI Photos/BI team photo webp/Copy of DSC00505.webp" width={690} height={460} alt="Better Insights office entrance" loading="lazy" /></figure>
            </div>
          </section>
        </div>

        {/* =================================================================== */}
        {/* 13. GET STARTED IN 3 STEPS                                          */}
        {/* =================================================================== */}
        <div className="home-3-scope">
          <section className="setup" id="setup" data-8b-section="how-it-works" aria-labelledby="setup-title">
            <div className="setup__sheet m-band-2" aria-hidden="true"></div>
            <div className="setup__inner l-wrap">
              <div className="setup__head">
                <h2 className="m-text-3" id="setup-title" data-8b-motion="captionIn">Getting started is simple.</h2>
                <p className="m-text-4">What happens after you reach out &mdash; clear, fast, and no pushy sales deck.</p>
              </div>
              <ol className="setup__steps">
                <li className="setup__card" style={{ "--setup-i": 0 } as React.CSSProperties}>
                  <p className="setup__num m-text-2" aria-hidden="true">1</p>
                  <div className="setup__copy"><h3 className="m-text-5">Call</h3><p className="m-text-8">Tell us your goals, current channels, and what enquiries matter most.</p></div>
                  <div className="setup__ui m-text-6" aria-hidden="true">
                    <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>30-Min Discovery Call</p>
                    <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>Goal Alignment</p>
                  </div>
                </li>
                <li className="setup__card" style={{ "--setup-i": 1 } as React.CSSProperties}>
                  <p className="setup__num m-text-2" aria-hidden="true">2</p>
                  <div className="setup__copy"><h3 className="m-text-5">Audit</h3><p className="m-text-8">We review your ads, search rankings, website speed, and competitors.</p></div>
                  <div className="setup__ui m-text-6" aria-hidden="true">
                    <p className="setup__option setup__option--on">Channel Audit<span>Included</span></p>
                    <p className="setup__option">Competitor Check<span>Included</span></p>
                  </div>
                </li>
                <li className="setup__card on-dark" style={{ "--setup-i": 2 } as React.CSSProperties}>
                  <p className="setup__num m-text-2" aria-hidden="true">3</p>
                  <div className="setup__copy"><h3 className="m-text-5">Plan</h3><p className="m-text-8">You get a clear plan, timeline, and budget breakdown &mdash; and we start.</p></div>
                  <div className="setup__ui" aria-hidden="true">
                    <p className="m-caption"><span className="m-caption__wave"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Clear roadmap approved</span></p>
                    <p className="m-caption-2"><span className="m-caption__wave"><i></i><i></i><i></i><i></i></span><span className="m-caption__text">Campaigns &amp; tracking live</span></p>
                  </div>
                </li>
              </ol>
            </div>
          </section>
        </div>

        {/* =================================================================== */}
        {/* 14. IDEAS & INSIGHTS (Original Insights blogs linking to own URLs)  */}
        {/* =================================================================== */}
        <div className="home-2-scope">
          <section id="journal" data-8b-section="journal" aria-labelledby="journal-title">
            <div className="journal__head" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem" }}>
              <h2 className="m-text-3" id="journal-title" data-8b-motion="rise">Ideas &amp; insights<span className="m-dot" aria-hidden="true"></span></h2>
              <Link href="/insights" className="m-link">
                <span className="m-link__label">Explore All Insights</span>
                <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
              </Link>
            </div>
            <div className="journal__body">
              <div className="journal__frame">
                {posts.slice(0, 3).map((post, idx) => {
                  const rawImg = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
                  const imgSrc = resolvePostImageUrl(rawImg, "/images/blog02.webp");
                  const titleText = stripHtmlAndDecode(post.title?.rendered || "Insight");
                  return (
                    <img
                      key={post.id || idx}
                      src={imgSrc}
                      width={690}
                      height={863}
                      alt={titleText}
                      loading="lazy"
                      className="journal__shot"
                    />
                  );
                })}
              </div>
              <ol className="journal__list">
                {posts.slice(0, 3).map((post) => {
                  const titleText = stripHtmlAndDecode(post.title?.rendered || "Insight");
                  const rawExcerpt = stripHtmlAndDecode(post.excerpt?.rendered || "");
                  const excerpt =
                    rawExcerpt.length > 165 ? `${rawExcerpt.slice(0, 165).trim()}...` : rawExcerpt;
                  const categoryName =
                    post._embedded?.["wp:term"]?.[0]?.[0]?.name || "Insights";
                  const contentText = stripHtmlAndDecode(
                    post.content?.rendered || post.excerpt?.rendered || ""
                  );
                  const words = contentText.split(/\s+/).filter(Boolean).length;
                  const readTime = Math.max(2, Math.ceil(words / 180));
                  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  });

                  return (
                    <li key={post.id} className="story">
                      <p className="m-text-6 story__meta">
                        <span>{categoryName}</span> &middot;{" "}
                        <time dateTime={post.date}>{formattedDate}</time> &middot; {readTime} min read
                      </p>
                      <h3 className="m-text-7">
                        <Link
                          href={`/insights/${post.slug}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {titleText}
                        </Link>
                      </h3>
                      <p className="m-text story__text">{excerpt}</p>
                      <Link
                        href={`/insights/${post.slug}`}
                        className="m-link m-text-6"
                        style={{ marginTop: "0.5rem", display: "inline-flex" }}
                      >
                        <span className="m-link__label">Read Article</span>
                        <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                        </svg>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        </div>

        {/* =================================================================== */}
        {/* 15. FAQ (5 questions max) + 16. FINAL CTA & SINGLE CONTACT FORM     */}
        {/* =================================================================== */}
        <div className="home-3-scope">
          {/* #15 FAQ */}
          <section className="faq" id="faq" data-8b-section="faq" aria-labelledby="faq-title">
            <div className="faq__sheet m-band" aria-hidden="true"></div>
            <div className="faq__inner l-wrap">
              <div className="faq__head">
                <h2 className="m-text-3" id="faq-title" data-8b-motion="captionIn">Questions, answered plainly.</h2>
                <p className="m-text-8">Still wondering about something? <Link className="m-link" href="/contact">Ask a person</Link> &mdash; we reply within a day.</p>
              </div>
              <div className="faq__list">
                <details className="faq__item"><summary className="m-text-5">What services do you offer?<span className="faq__icon" aria-hidden="true"></span></summary><p className="m-text">We handle Performance Marketing (Google &amp; Meta ads), SEO &amp; AI Search, Websites &amp; Landing Pages, CRM &amp; Automation (Zoho &amp; Salesforce), and Brand, Content &amp; Video.</p></details>
                <details className="faq__item"><summary className="m-text-5">Which industries do you work with?<span className="faq__icon" aria-hidden="true"></span></summary><p className="m-text">We work closely with Education, Healthcare, Real Estate, B2B &amp; Manufacturing, and E-commerce brands across India and international markets.</p></details>
                <details className="faq__item"><summary className="m-text-5">How soon will we see results?<span className="faq__icon" aria-hidden="true"></span></summary><p className="m-text">Paid ads and landing page updates typically start driving enquiries within the first two weeks, while SEO and organic search compound over 60 to 90 days.</p></details>
                <details className="faq__item"><summary className="m-text-5">Who owns our ad accounts and data?<span className="faq__icon" aria-hidden="true"></span></summary><p className="m-text">You do. You keep 100% ownership of your Google Ads, Meta Business Manager, analytics dashboards, CRM data, and website code.</p></details>
                <details className="faq__item"><summary className="m-text-5">How do we get started?<span className="faq__icon" aria-hidden="true"></span></summary><p className="m-text">Fill in the enquiry form below or call +91 950 999 6730. We schedule a short discovery call, audit your current channels, and share a clear plan.</p></details>
              </div>
            </div>
          </section>

          {/* #16 Final CTA + Single Contact Form */}
          <section className="start on-dark" id="start" data-8b-section="call-to-action" aria-labelledby="start-title">
            <div className="start__sheet m-band-4" aria-hidden="true"></div>
            <div className="start__inner l-wrap">
              <div className="start__window">
                <img src="/BI Photos/Office BI/20250716_175936_resized.webp" width={1010} alt="Better Insights team in Pune" loading="lazy" />
              </div>
              <div className="start__copy">
                <h2 className="m-text-3" id="start-title">Tell us where you want to grow.</h2>
                <p className="m-text-4">Share a few details and our Pune team will get back within 24 hours with clear next steps.</p>
                <div className="start__actions" style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                  <BlobButton
                    href="#contact"
                    onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                      e.preventDefault();
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    size="lg"
                    icon="arrow-down"
                  >
                    Send enquiry
                  </BlobButton>
                  <Link className="m-link m-text-6" href="/work">See the work</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="contact" id="contact" data-8b-section="contact" aria-labelledby="contact-title">
            <div className="contact__sheet m-band-2" aria-hidden="true" data-8b-motion="bandRise"></div>
            <div className="contact__inner l-wrap">
              <div className="contact__info">
                <h2 className="m-text-3" id="contact-title" data-8b-motion="captionIn">Tell us where you want to grow.</h2>
                <p className="m-text-4">Share a few details and we&apos;ll get back within 24 hours.</p>
                <figure className="contact__photo">
                  <img src="/BI Photos/Office BI/20250716_175920_resized.webp" width={680} alt="Better Insights office workspace" loading="lazy" />
                </figure>
                <ul className="contact__ways !text-black">
                  <li><p className="m-text-6 !text-black !opacity-75">Call / WhatsApp</p><a className="m-link m-text-5 !text-black font-semibold hover:underline" href="tel:+919509996730">+91 950 999 6730</a></li>
                  <li><p className="m-text-6 !text-black !opacity-75">Email</p><a className="m-link m-text-5 !text-black font-semibold hover:underline" href="mailto:contact@betterinsights.in">contact@betterinsights.in</a></li>
                  <li><p className="m-text-6 !text-black !opacity-75">Office</p><Link className="m-link m-text-5 !text-black font-semibold hover:underline" href="/contact">Clover Hills Plaza, Kondhwa, Pune</Link></li>
                </ul>
              </div>
              <form className="contact__form" id="contact-form" noValidate onSubmit={handleV2ContactSubmit}>
                <h3 className="m-text-5">Send an enquiry</h3>
                <div className="v2-contact-grid">
                  <div className="m-field">
                    <label className="m-field__label" htmlFor="contact-name">Name</label>
                    <input className="m-field__input" id="contact-name" name="name" type="text" autoComplete="name" required value={contactName} onChange={(e) => setContactName(e.target.value)} />
                  </div>
                  <div className="m-field">
                    <label className="m-field__label" htmlFor="contact-phone">Phone / WhatsApp</label>
                    <input className="m-field__input" id="contact-phone" name="phone" type="tel" autoComplete="tel" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} />
                  </div>
                </div>
                <div className="v2-contact-grid">
                  <div className="m-field">
                    <label className="m-field__label" htmlFor="contact-email">Email</label>
                    <input className="m-field__input" id="contact-email" name="email" type="email" autoComplete="email" required value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
                  </div>
                  <div className="m-field">
                    <label className="m-field__label" htmlFor="contact-company">Company</label>
                    <input className="m-field__input" id="contact-company" name="company" type="text" autoComplete="organization" value={contactCompany} onChange={(e) => setContactCompany(e.target.value)} />
                  </div>
                </div>
                <div className="m-field">
                  <label className="m-field__label" htmlFor="contact-service">Service</label>
                  <select className="m-field__input" id="contact-service" name="service" value={contactService} onChange={(e) => setContactService(e.target.value)}>
                    <option value="Performance Marketing">Performance Marketing</option>
                    <option value="SEO & AI Search">SEO &amp; AI Search</option>
                    <option value="Websites & Landing Pages">Websites &amp; Landing Pages</option>
                    <option value="CRM & Automation">CRM &amp; Automation</option>
                    <option value="Brand, Content & Video">Brand, Content &amp; Video</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="m-field">
                  <label className="m-field__label" htmlFor="contact-message">Message (optional)</label>
                  <textarea className="m-field__input" id="contact-message" name="message" rows={3} value={contactMessage} onChange={(e) => setContactMessage(e.target.value)}></textarea>
                </div>
                <div className="flex justify-start items-center w-fit">
                  <BlobButton type="submit" size="md" icon="arrow-up-right" loading={contactSubmitting}>
                    {contactSubmitting ? "Sending..." : "Send enquiry"}
                  </BlobButton>
                </div>
                {contactStatus && (
                  <p className="contact__status m-text-8" role="status" aria-live="polite">
                    {contactStatus}
                  </p>
                )}
              </form>
            </div>
          </section>
        </div>
      </main>

      {/* ========================================================================= */}
      {/* Global Shared Footer                                                      */}
      {/* ========================================================================= */}
      <Footer />
    </div>
  );
}
