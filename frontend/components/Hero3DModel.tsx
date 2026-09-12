"use client";

import { useEffect } from "react";

const MODEL_SRC = "/models/audi-s5-cabriolet.glb";

export default function Hero3DModel() {
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return (
    <>
      <link rel="preload" href={MODEL_SRC} as="fetch" type="model/gltf-binary" crossOrigin="anonymous" />
      <div className="aspect-[4/3]">
        <model-viewer
          src={MODEL_SRC}
          alt="2020 Audi S5 Cabriolet 3D model"
          camera-controls
          disable-zoom
          auto-rotate
          rotation-per-second="15deg"
          shadow-intensity="0.7"
          exposure="0.9"
          environment-image="neutral"
          interaction-prompt="none"
          bounds="tight"
          camera-orbit="30deg 80deg auto"
          min-camera-orbit="auto auto 94%"
          max-camera-orbit="auto auto 94%"
          field-of-view="30deg"
          loading="eager"
          reveal="auto"
          style={{ width: "100%", height: "100%" }}
        >
          <div slot="progress-bar" />
        </model-viewer>
      </div>
    </>
  );
}
