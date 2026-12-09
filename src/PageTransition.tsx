import { Motion } from "solid-motionone";
import type { ParentComponent } from "solid-js";

const PageTransition: ParentComponent = (props) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, easing: "ease-out" }}
    >
      {props.children}
    </Motion.div>
  );
};

export default PageTransition;
