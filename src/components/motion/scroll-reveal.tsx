"use client";

import { animate, inView } from "motion";
import { useEffect } from "react";
import { EASE_OUT } from "@/lib/intro";

/*
 * Site-wide, Linear-style entrances. Mounted once in the root layout, it
 * watches every page's <main> and gives its content a quiet arrival:
 *
 *   headings   rise ~18px out of a soft blur
 *   text       lead paragraphs and button rows follow a beat later
 *   media      large images and videos lift, sharpen and settle from 98.5%
 *   blocks     cards in a `.grid` rise in, staggered left to right
 *
 * Each page's hero copy (its h1, the crumbs and text around it) plays in on
 * arrival. CSS hides those few elements from the first paint (see
 * `html[data-rv-on]` in globals.css) so there is no flash; everything else is
 * hidden only once it is below the fold, so nothing visible ever blinks.
 * Each element plays once, then its inline styles are removed so hover
 * effects and its own CSS take over again.
 *
 * Opt out with `data-reveal-skip` on any ancestor (pinned scroll scenes,
 * the home hero, marquees); opt in an element with `data-reveal-in`.
 * With prefers-reduced-motion nothing is hidden or moved.
 */

type Kind = "head" | "text" | "media" | "block";

/** Must match the `html[data-rv-on]` rule in globals.css. */
const INTRO = "main :is(h1, h1 ~ p, h1 ~ [class*='actions'], .pp-hero-copy > *, .pp-hero__picture)";
const CANDIDATES = [
  INTRO,
  "main :is(h2, h2 ~ p, h2 ~ [class*='actions'])",
  "main :is(img, video)",
  "main .grid > *",
  "main [data-reveal-in]",
].join(", ");
const SKIP = "[data-reveal-skip], header, nav, footer, dialog, [role='dialog'], .logo-ticker-track, .tm-track";

const FROM: Record<Kind, { transform: string; filter: string }> = {
  head: { transform: "translateY(18px)", filter: "blur(8px)" },
  text: { transform: "translateY(14px)", filter: "blur(4px)" },
  media: { transform: "translateY(24px) scale(0.985)", filter: "blur(10px)" },
  block: { transform: "translateY(22px)", filter: "blur(6px)" },
};
const TO: Record<Kind, string> = {
  head: "translateY(0px)",
  text: "translateY(0px)",
  media: "translateY(0px) scale(1)",
  block: "translateY(0px)",
};
const DURATION: Record<Kind, number> = { head: 0.9, text: 0.8, media: 1.1, block: 0.9 };

function kindOf(el: Element): Kind | null {
  if (el.matches("h1, h2")) return "head";
  if (el.matches("img, video")) {
    const r = el.getBoundingClientRect();
    if (r.width < 180 || r.height < 120 || el.closest("[aria-hidden='true']")) return null;
    return "media";
  }
  if (el.matches("[data-reveal-in]")) return "block";
  if (el.matches(".grid > *")) {
    // Layout columns that hold a heading reveal through their heading instead.
    if (el.querySelector("h1, h2")) return null;
    const pos = getComputedStyle(el).position;
    if (pos === "sticky" || pos === "fixed") return null;
    return "block";
  }
  return "text";
}

/**
 * Safe to touch: React has hydrated this node, or it sits inside HTML that
 * React set from a string (dangerouslySetInnerHTML) and will never hydrate.
 * Anything else (a streamed section still waiting to hydrate) must keep its
 * server attributes untouched, so the scan leaves it and comes back later.
 */
const ready = (el: Element) => {
  if (Object.keys(el).some((k) => k.startsWith("__reactFiber$"))) return true;
  for (let a = el.parentElement; a; a = a.parentElement) {
    const key = Object.keys(a).find((k) => k.startsWith("__reactProps$"));
    if (key) return !!(a as unknown as Record<string, { dangerouslySetInnerHTML?: unknown }>)[key]?.dangerouslySetInnerHTML;
  }
  return false;
};

const clear = (el: HTMLElement) => {
  el.style.removeProperty("opacity");
  el.style.removeProperty("transform");
  el.style.removeProperty("filter");
};

function play(el: HTMLElement, kind: Kind, delay: number) {
  el.dataset.rv = "in";
  animate(
    el,
    { opacity: [0, 1], transform: [FROM[kind].transform, TO[kind]], filter: [FROM[kind].filter, "blur(0px)"] },
    { duration: DURATION[kind], delay, ease: EASE_OUT },
  ).then(() => {
    clear(el);
    el.dataset.rv = "done";
  });
}

export function ScrollReveal() {
  useEffect(() => {
    const w = window as Window & { __rv?: boolean };
    w.__rv = true; // tells the head script's safety timer that we are running
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.removeAttribute("data-rv-on");
      return;
    }

    const watching = new Map<Element, () => void>();
    let queue: { el: HTMLElement; kind: Kind }[] = [];
    let flushing = 0;
    let retry = 0;
    let retries = 0; // backs off while streamed sections hydrate

    // Elements that come into view together arrive as a stagger, in reading order.
    const flush = () => {
      flushing = 0;
      queue
        .sort((a, b) => {
          const ra = a.el.getBoundingClientRect();
          const rb = b.el.getBoundingClientRect();
          return Math.round(ra.top - rb.top) || ra.left - rb.left;
        })
        .forEach(({ el, kind }, i) => play(el, kind, Math.min(i * 0.07, 0.42)));
      queue = [];
    };

    /** Candidates in the whole page, or only within the given newly added nodes. */
    const candidates = (roots?: Element[]): HTMLElement[] => {
      if (!roots) return Array.from(document.querySelectorAll<HTMLElement>(CANDIDATES));
      const found = new Set<HTMLElement>();
      for (const r of roots) {
        if (r.matches(CANDIDATES)) found.add(r as HTMLElement);
        r.querySelectorAll<HTMLElement>(CANDIDATES).forEach((el) => found.add(el));
      }
      return Array.from(found);
    };

    const scan = (roots?: Element[]) => {
      for (const [el, stop] of watching) {
        if (!el.isConnected) {
          stop();
          watching.delete(el);
        }
      }

      const vh = window.innerHeight;
      let intro = 0;
      let waiting = false;
      candidates(roots).forEach((el) => {
        if (el.dataset.rv) return;
        if (!ready(el)) {
          waiting = true;
          return;
        }
        el.dataset.rv = "done"; // claimed: CSS never hides it again, whatever happens below

        if (el.closest(SKIP)) return;
        if (el.parentElement?.closest("[data-rv='wait'], [data-rv='in']")) return; // inside a block that reveals as one
        const kind = kindOf(el);
        if (!kind) return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;

        if (r.top < vh * 0.92 && r.bottom > 0) {
          // Already on screen: only the hero copy (hidden from first paint) plays in.
          if (el.matches(INTRO)) play(el, kind, 0.08 + intro++ * 0.08);
          return;
        }

        el.dataset.rv = "wait";
        el.style.opacity = "0";
        el.style.transform = FROM[kind].transform;
        el.style.filter = FROM[kind].filter;
        const stop = inView(
          el,
          () => {
            stop();
            watching.delete(el);
            queue.push({ el, kind });
            flushing ||= window.setTimeout(flush, 0);
          },
          { margin: "0px 0px -8% 0px" },
        );
        watching.set(el, stop);
      });

      window.clearTimeout(retry);
      if (waiting) {
        retries += 1;
        retry = window.setTimeout(() => scan(), Math.min(80 * 1.25 ** retries, 600));
      } else {
        retries = 0;
      }
    };

    scan();
    root.setAttribute("data-rv-on", ""); // keep hiding hero copy on pages reached by client navigation

    // New pages (client navigation), streamed sections and filtered lists come in
    // as new nodes; only those are checked. Animated zones the reveal skips anyway
    // (product scenes, marquees) change constantly and are ignored outright.
    let pending = 0;
    let added: Element[] = [];
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          const el = n as Element;
          if (el.closest(SKIP)) return;
          if (!el.closest("main") && !el.querySelector("main")) return; // a new page arrives as a wrapper around <main>
          added.push(el);
        });
      }
      if (pending || !added.length) return;
      pending = window.setTimeout(() => {
        pending = 0;
        const roots = added.filter((el) => el.isConnected);
        added = [];
        if (roots.length) scan(roots);
      }, 16);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      window.clearTimeout(pending);
      window.clearTimeout(flushing);
      window.clearTimeout(retry);
      watching.forEach((stop) => stop());
    };
  }, []);

  return null;
}

