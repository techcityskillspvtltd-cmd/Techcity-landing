"use client";

import { animate, motion, MotionConfig, useMotionValue, type Variants } from "motion/react";
import { useEffect, useState } from "react";
import { cityLoadedBefore, EASE_OUT, markCityReady, startIntro, useIntro } from "@/lib/intro";

/*
 * The home page loader. It covers the page until the 3D city has drawn its
 * first frames, then lifts away and hands over to the hero headline.
 *
 *   The TechCity mark builds itself: its three towers rise out of a ground
 *   line one after another (left, right, then the tall centre tower), the
 *   name comes in word by word, and a hairline bar fills while the city loads.
 *   When the city is ready the bar completes, the stage blurs up and away,
 *   and the white sheet fades to show the city settling into place.
 *
 * It is server-rendered so it is on screen from the first paint, shows only
 * the first time the city loads in a visit, and gives up waiting after
 * MAX_WAIT so a slow or failed WebGL start never strands anyone.
 */

const MIN_SHOW = 900; // long enough for the towers and name to build
const MAX_WAIT = 4000; // past this the page shows and the city fades in when it is ready

/* Each tower is the same mark image cut to one building (percent of the mark's box). */
const towers = [
  { clip: "polygon(0 0, 42% 0, 42% 100%, 0 100%)", delay: 0.1 },
  { clip: "polygon(63.6% 48.2%, 100% 70.2%, 100% 100%, 63.6% 100%)", delay: 0.22 },
  { clip: "polygon(42% 0, 100% 0, 100% 70.2%, 63.6% 48.2%, 63.6% 100%, 42% 100%)", delay: 0.34 },
];

const sheet: Variants = {
  show: { opacity: 1 },
  leave: { opacity: 0, transition: { duration: 0.8, delay: 0.25, ease: EASE_OUT } },
};

const stage: Variants = {
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
  leave: { opacity: 0, y: -14, filter: "blur(8px)", transition: { duration: 0.55, ease: [0.4, 0, 1, 1] } },
};

export function SiteLoader() {
  // Decided once on mount; identical on the server and during hydration.
  const [visible, setVisible] = useState(() => !cityLoadedBefore());
  const [leaving, setLeaving] = useState(false);
  const { cityReady } = useIntro();
  const [minDone, setMinDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const progress = useMotionValue(0);

  // Not needed (city already loaded this visit): play the headline right away.
  useEffect(() => {
    if (!visible) startIntro();
  }, [visible]);

  // Start the clocks (the page is held still by CSS while the loader is up).
  useEffect(() => {
    if (!visible) return;
    window.scrollTo(0, 0);
    const crawl = animate(progress, 0.86, { duration: 4, ease: [0.2, 0.7, 0.3, 1] });
    const min = window.setTimeout(() => setMinDone(true), MIN_SHOW);
    const max = window.setTimeout(() => setTimedOut(true), MAX_WAIT);
    return () => {
      crawl.stop();
      window.clearTimeout(min);
      window.clearTimeout(max);
    };
  }, [visible, progress]);

  // Ready (or given up): finish the bar, then lift.
  useEffect(() => {
    if (!visible || leaving || !minDone || !(cityReady || timedOut)) return;
    if (timedOut && !cityReady) markCityReady();
    const done = animate(progress, 1, { duration: 0.35, ease: EASE_OUT });
    done.then(() => {
      setLeaving(true);
      startIntro();
    });
    return () => done.stop();
  }, [visible, leaving, minDone, cityReady, timedOut, progress]);

  if (!visible) return null;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={`site-loader${leaving ? " is-leaving" : ""}`}
        data-reveal-skip
        role="status"
        aria-live="polite"
        aria-label={leaving ? undefined : "Loading TechCity Skills"}
        variants={sheet}
        initial={false}
        animate={leaving ? "leave" : "show"}
        onAnimationComplete={(def) => def === "leave" && setVisible(false)}
      >
        {/* The page's own guide lines, so the loader sits on the same grid as the page. */}
        <div className="site-loader__guides" aria-hidden="true" />
        <noscript>
          <style>{".site-loader{display:none!important}"}</style>
        </noscript>

        {/* The build-in runs on CSS keyframes so it plays from the first paint, before hydration. */}
        <motion.div className="site-loader__stage" variants={stage} aria-hidden="true">
          <div className="site-loader__mark">
            {towers.map((t, i) => (
              // eslint-disable-next-line @next/next/no-img-element -- three clipped copies of one tiny, preloaded mark
              <img
                key={t.clip}
                src="/loader-mark.png"
                alt=""
                width={288}
                height={290}
                draggable={false}
                fetchPriority="high"
                style={{ clipPath: t.clip, animationDelay: `${t.delay}s` }}
                data-i={i}
              />
            ))}
          </div>
          <span className="site-loader__ground" />
          <p className="site-loader__name">
            <span>TechCity</span> <span>Skills</span>
          </p>
          <div className="site-loader__bar">
            <motion.span style={{ scaleX: progress }} />
          </div>
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}
