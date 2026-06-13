import { Motion } from "@motionone/solid";

const Transition = () => {
  return (
    <>
      <Motion.div
        class="transition-layer dark"
        initial={{ x: "100%", width: "100%" }}
        animate={{ x: "0%", width: "0%" }}
        transition={{ duration: 0.5, easing: "ease-in-out" }}
        // transition={{ duration: 1.5, easing: "ease-in-out" }}
      />

      <Motion.div
        class="transition-layer light"
        initial={{ x: "100%", width: "100%" }}
        animate={{ x: "0%", width: "0%" }}
        transition={{ delay: 0.4, duration: 1.5, easing: "ease-in-out" }}
      />

      <Motion.div
        class="transition-layer primary"
        initial={{ x: "100%", width: "100%" }}
        animate={{ x: "0%", width: "0%" }}
        transition={{ delay: 0.4, duration: 1.5, easing: "ease-in-out" }}
      />
    </>
  );
};

export default Transition;
