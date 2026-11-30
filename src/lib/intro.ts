import { useSyncExternalStore } from "react";

/*
 * The home page intro, shared by three client components:
 *   HeroCity   marks the 3D city ready once its first frames have drawn.
 *   SiteLoader waits for that, then lifts and marks the intro started.
 *   HeroIntro  plays the headline once the intro has started.
 *
 * Module state lives for the browser session, so the loader shows only the
 * first time the city loads; coming back to the home page plays the headline
 * straight away. Nothing here changes on the server (only effects and event
 * callbacks write to it), so every server render starts from the defaults.
 */

type State = { cityReady: boolean; started: boolean };

let state: State = { cityReady: false, started: false };
const initial: State = state;
const listeners = new Set<() => void>();

function set(patch: Partial<State>) {
  const next = { ...state, ...patch };
  if (next.cityReady === state.cityReady && next.started === state.started) return;
  state = next;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export const markCityReady = () => set({ cityReady: true });
export const startIntro = () => set({ started: true });

/** Read once on mount: has the city already loaded during this visit? */
export const cityLoadedBefore = () => state.cityReady;

export function useIntro(): State {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initial,
  );
}

/** Linear-style ease: quick start, long soft landing. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
