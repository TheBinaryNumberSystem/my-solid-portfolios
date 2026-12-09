import { createSignal } from "solid-js";

export type TransitionPhase = "idle" | "exit" | "enter";

// Start in "enter" so the initial landing page plays the 3-layer reveal like myPortfolio.
const [transitionPhase, setTransitionPhase] =
  createSignal<TransitionPhase>("enter");
const [transitionRunId, setTransitionRunId] = createSignal(0);

let exitTimer: ReturnType<typeof setTimeout> | undefined;
let enterTimer: ReturnType<typeof setTimeout> | undefined;

const clearTransitionTimers = () => {
  if (exitTimer !== undefined) {
    clearTimeout(exitTimer);
    exitTimer = undefined;
  }
  if (enterTimer !== undefined) {
    clearTimeout(enterTimer);
    enterTimer = undefined;
  }
};

const scheduleEnterIdle = () => {
  // Longest enter layer: 0.4s delay + 0.8s duration = 1200ms
  enterTimer = setTimeout(() => {
    setTransitionPhase("idle");
    enterTimer = undefined;
  }, 1200);
};

// Clear the initial landing reveal after 1200ms unless another transition overrides it.
scheduleEnterIdle();

export const isTransitioning = () => transitionPhase() !== "idle";
export { transitionPhase, transitionRunId };

export const triggerEnterTransition = () => {
  clearTransitionTimers();
  setTransitionPhase("enter");
  setTransitionRunId((id) => id + 1);
  scheduleEnterIdle();
};

export const startRouteTransition = (
  path: string,
  navigate: (to: string) => void,
) => {
  clearTransitionTimers();
  setTransitionPhase("exit");
  setTransitionRunId((id) => id + 1);

  // Match myPortfolio: 0.8s exit sweep before switching routes, then 1.2s reveal.
  exitTimer = setTimeout(() => {
    exitTimer = undefined;
    navigate(path);
    window.scrollTo(0, 0);
    setTransitionPhase("enter");
    setTransitionRunId((id) => id + 1);
    scheduleEnterIdle();
  }, 800);
};
