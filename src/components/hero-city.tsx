"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { markCityReady, useIntro } from "@/lib/intro";

// Three.js only runs in the browser; keep it out of the server render and the main bundle.
const CityScene = dynamic(() => import("./city/city-scene"), { ssr: false });

/**
 * Hero background: the 3D TechCity scene. Pauses while scrolled out of view.
 * Once its first frames have drawn it tells the loader (lib/intro), and when
 * the loader lifts the city fades in and settles from a slight zoom.
 */
export function HeroCity({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const { started } = useIntro();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onReady = () => {
    setReady(true);
    markCityReady();
  };

  return (
    <div ref={ref} className={`hero-city ${className}`} aria-hidden="true">
      <div className={`hero-city-canvas ${ready && started ? "is-ready" : ""}`}>
        <CityScene active={active} onReady={onReady} />
      </div>
    </div>
  );
}
