import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import "@fontsource-variable/mona-sans/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./styles.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* domMax: layoutId projection is used; strict guards against full motion.* imports sneaking back in. */}
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
);
