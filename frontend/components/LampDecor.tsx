"use client";

import { useEffect } from "react";
import { useTheme } from "./ThemeProvider";

const MODEL_SRC = "/models/lamp.glb";

export default function LampDecor() {
  const { toggleTheme } = useTheme();

  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return (
    <>
      <link rel="preload" href={MODEL_SRC} as="fetch" type="model/gltf-binary" crossOrigin="anonymous" />
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle light/dark theme"
        title="Toggle theme"
        className="fixed -left-10 top-0 z-40 hidden h-40 w-56 cursor-pointer xl:block"
      >
        <model-viewer
          src={MODEL_SRC}
          alt="Decorative hanging light — click to toggle theme"
          shadow-intensity="0.8"
          exposure="1"
          environment-image="neutral"
          bounds="tight"
          camera-orbit="20deg 80deg auto"
          min-camera-orbit="auto auto 95%"
          max-camera-orbit="auto auto 95%"
          field-of-view="30deg"
          loading="eager"
          reveal="auto"
          style={{ width: "100%", height: "100%", pointerEvents: "none" }}
        >
          <div slot="progress-bar" />
        </model-viewer>
      </button>
    </>
  );
}
