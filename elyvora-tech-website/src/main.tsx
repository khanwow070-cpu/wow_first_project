import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion, domAnimation } from "framer-motion";
// Self-hosted fonts (SIL Open Font License 1.1, via @fontsource-variable). No third-party font requests.
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import App from "./App";

// LazyMotion loads only the animation and gesture features (no drag or layout
// projection code). Components use the lightweight `m` element, aliased as `motion`.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <App />
    </LazyMotion>
  </StrictMode>
);
