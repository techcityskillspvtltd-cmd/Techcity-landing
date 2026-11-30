"use client";

import { motion, MotionConfig, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT, useIntro } from "@/lib/intro";

/*
 * The home hero's headline and call to action, played in once the loader
 * lifts. Linear-style: each word rises a little out of a soft blur, one after
 * another, then the button follows. Until the intro starts the words sit at
 * their hidden state (server-rendered that way, so there is no flash).
 */

const STAGGER = 0.055;

const word: Variants = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(12px)" },
  show: (i: number) => ({
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 1, delay: 0.3 + i * STAGGER, ease: EASE_OUT },
  }),
};

const follow: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay, ease: EASE_OUT },
  }),
};

export function HeroIntro({
  headline,
  className,
  children,
}: {
  headline: string;
  className?: string;
  /** Shown under the headline once the words have landed (the call to action). */
  children?: ReactNode;
}) {
  const { started } = useIntro();
  const words = headline.split(" ");
  const state = started ? "show" : "hidden";

  return (
    <MotionConfig reducedMotion="user">
      <noscript>
        <style>{".hero-word,.hero-follow{opacity:1!important;transform:none!important;filter:none!important}"}</style>
      </noscript>
      <h1 className={className}>
        {words.map((w, i) => (
          <span key={i}>
            <motion.span
              className="hero-word"
              custom={i}
              variants={word}
              initial="hidden"
              animate={state}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </h1>
      {children && (
        <motion.div
          className="hero-follow mt-8"
          custom={0.45 + words.length * STAGGER}
          variants={follow}
          initial="hidden"
          animate={state}
        >
          {children}
        </motion.div>
      )}
    </MotionConfig>
  );
}
