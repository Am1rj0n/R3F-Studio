"use client";

import React from "react";
import {
  PresentationControls,
  OrbitControls,
  DragControls,
} from "@react-three/drei";

import { useStore } from "@/store/useStore";

export function InteractionWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const interaction = useStore((s) => s.settings.interaction);

  switch (interaction.mode) {
    case "presentation":
      return (
        <PresentationControls
          global
          rotation={[0, 0.3, 0]}
          snap={interaction.presentation.snapBack}
          polar={[
            -interaction.presentation.polarLimit,
            interaction.presentation.polarLimit,
          ]}
          azimuth={[
            -interaction.presentation.azimuthLimit,
            interaction.presentation.azimuthLimit,
          ]}
        >
          {children}
        </PresentationControls>
      );

    case "orbit":
      return (
        <>
          <OrbitControls
            makeDefault
            autoRotate={interaction.orbit.autoRotate}
            enableZoom={interaction.orbit.enableZoom}
            enablePan={interaction.orbit.enablePan}
            enableDamping={interaction.orbit.enableDamping}
          />
          {children}
        </>
      );

    case "drag":
      return <DragControls>{children}</DragControls>;

    case "none":
    default:
      return <>{children}</>;
  }
}