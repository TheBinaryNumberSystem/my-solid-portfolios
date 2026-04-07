import { Motion } from "solid-motionone";
import type { ParentComponent } from "solid-js";

const PageTransition: ParentComponent = (props) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, easing: "ease-out" }}
    >
      {props.children}
    </Motion.div>
  );
};

export default PageTransition;
