"use client";

import React from "react";
import { useStore } from "@/store/useStore";

export function SceneLighting() {
  const lighting = useStore((s) => s.settings.lighting);

  return (
    <>
      {lighting.ambientEnabled && (
        <ambientLight intensity={lighting.ambientIntensity} color={lighting.ambientColor} />
      )}

      {lighting.spotEnabled && (
        <spotLight
          position={[lighting.spotPositionX, lighting.spotPositionY, lighting.spotPositionZ]}
          angle={lighting.spotAngle}
          penumbra={lighting.spotPenumbra}
          intensity={lighting.spotIntensity}
          castShadow={lighting.spotCastShadow}
          color={lighting.spotColor}
        />
      )}

      {lighting.pointEnabled && (
        <pointLight
          position={[lighting.pointPositionX, lighting.pointPositionY, lighting.pointPositionZ]}
          intensity={lighting.pointIntensity}
          color={lighting.pointColor}
        />
      )}

      {lighting.directionalEnabled && (
        <directionalLight
          position={[
            lighting.directionalPositionX,
            lighting.directionalPositionY,
            lighting.directionalPositionZ,
          ]}
          intensity={lighting.directionalIntensity}
          color={lighting.directionalColor}
          castShadow
        />
      )}
    </>
  );
}
