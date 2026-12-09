import { For, Show } from "solid-js";
import { Motion } from "solid-motionone";
import { transitionPhase, transitionRunId } from "../../transitionState";

const Transition = () => {
  return (
    <Show when={transitionPhase() !== "idle"}>
      <For each={[transitionRunId()]}>
        {() => (
          <Show
            when={transitionPhase() === "exit"}
            fallback={
              <>
                <Motion.div
                  class="transition-layer primary"
                  initial={{ x: "100%", width: "100%" }}
                  animate={{ x: "0%", width: "0%" }}
                  transition={{ duration: 0.8, easing: "ease-in-out" }}
                />

                <Motion.div
                  class="transition-layer light"
                  initial={{ x: "100%", width: "100%" }}
                  animate={{ x: "0%", width: "0%" }}
                  transition={{
                    delay: 0.2,
                    duration: 0.8,
                    easing: "ease-in-out",
                  }}
                />

                <Motion.div
                  class="transition-layer dark"
                  initial={{ x: "100%", width: "100%" }}
                  animate={{ x: "0%", width: "0%" }}
                  transition={{
                    delay: 0.4,
                    duration: 0.8,
                    easing: "ease-in-out",
                  }}
                />
              </>
            }
          >
            <Motion.div
              class="transition-layer primary"
              initial={{ x: "0%", width: "0%" }}
              animate={{ x: "100%", width: "100%" }}
              transition={{ duration: 0.8, easing: "ease-in-out" }}
            />
          </Show>
        )}
      </For>
    </Show>
  );
};

export default Transition;
