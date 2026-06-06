"use client";

import React from "react";
import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
  Noise,
  SSAO,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useStore } from "@/store/useStore";
import * as THREE from "three";

export function PostEffects() {
  const pp = useStore((s) => s.settings.postProcessing);

  if (!pp.enabled) return null;

  const hasAnyEffect = pp.bloom || pp.vignette || pp.chromaticAberration || pp.noise || pp.ssao;
  if (!hasAnyEffect) return null;

  return (
    <EffectComposer>
      {pp.bloom && (
        <Bloom
          intensity={pp.bloomIntensity}
          luminanceThreshold={pp.bloomThreshold}
          luminanceSmoothing={pp.bloomRadius}
        />
      )}
      {pp.vignette && (
        <Vignette
          darkness={pp.vignetteDarkness}
          eskil={false}
        />
      )}
      {pp.chromaticAberration && (
        <ChromaticAberration
          offset={new THREE.Vector2(pp.chromaticAberrationOffset, pp.chromaticAberrationOffset)}
          blendFunction={BlendFunction.NORMAL}
        />
      )}
      {pp.noise && (
        <Noise
          opacity={pp.noiseOpacity}
          blendFunction={BlendFunction.SOFT_LIGHT}
        />
      )}
      {pp.ssao && (
        <SSAO
          radius={0.4}
          intensity={15}
          luminanceInfluence={0.6}
        />
      )}
    </EffectComposer>
  );
}
