import { createEffect } from "solid-js";
import { useLocation } from "@solidjs/router";
import Navbar from "./components/Navbar/Navbar.tsx";
import Footar from "./components/Footer/Footar.tsx";
import HireMeButton from "./components/Hire Me/HireMe.tsx";
import Transition from "./components/Transition/Transition.tsx";
import { transitionPhase, triggerEnterTransition } from "./transitionState";

function App(props: any) {
  const location = useLocation();
  let lastPath = location.pathname;

  // Handle browser back/forward navigation when transition wasn't initiated by Navbar.
  createEffect(() => {
    const currentPath = location.pathname;
    if (currentPath !== lastPath) {
      lastPath = currentPath;
      if (transitionPhase() === "idle") {
        triggerEnterTransition();
      }
    }
  });

  return (
    <>
      <Transition />
      <div style="min-height: 100vh; display: flex; flex-direction: column;">
        <Navbar />
        <main style="flex: 1;">{props.children}</main>
        <Footar />
      </div>
      <div class="hire-wrapper">
        <HireMeButton />
      </div>
    </>
  );
}

export default App;
