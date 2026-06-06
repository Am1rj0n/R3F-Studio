import { ModelSettings } from "@/types";

export function generateCode(settings: ModelSettings): string {
  const {
    material,
    transform,
    animation,
    interaction,
    scene,
    lighting,
    camera,
    postProcessing,
    accessibility,
    export: exp,
  } = settings;

  const isTS = exp.useTypeScript;

  // =========================
  // IMPORTS
  // =========================

  const imports = new Set<string>();

  imports.add(`import React, { useRef } from "react";`);
  imports.add(`import { Canvas, useFrame } from "@react-three/fiber";`);
  imports.add(`import * as THREE from "three";`);

  // =========================
  // DREI IMPORTS
  // =========================

  const dreiImports = new Set<string>();

  dreiImports.add("Environment");

  if (scene.showShadows) {
    dreiImports.add("ContactShadows");
  }

  if (scene.gridHelper) {
    dreiImports.add("Grid");
  }

  if (scene.axesHelper) {
    dreiImports.add("GizmoHelper");
    dreiImports.add("GizmoViewport");
  }

  if (interaction.mode === "presentation") {
    dreiImports.add("PresentationControls");
  }

  if (interaction.mode === "orbit") {
    dreiImports.add("OrbitControls");
  }

  if (interaction.mode === "drag") {
    dreiImports.add("DragControls");
  }

  if (dreiImports.size > 0) {
    imports.add(
      `import { ${Array.from(dreiImports).join(
        ", "
      )} } from "@react-three/drei";`
    );
  }

  // =========================
  // POST PROCESSING IMPORTS
  // =========================

  if (postProcessing.enabled) {
    const ppImports: string[] = ["EffectComposer"];

    if (postProcessing.bloom) {
      ppImports.push("Bloom");
    }

    if (postProcessing.vignette) {
      ppImports.push("Vignette");
    }

    if (postProcessing.chromaticAberration) {
      ppImports.push("ChromaticAberration");
    }

    if (postProcessing.noise) {
      ppImports.push("Noise");
    }

    if (postProcessing.ssao) {
      ppImports.push("SSAO");
    }

    imports.add(
      `import { ${ppImports.join(
        ", "
      )} } from "@react-three/postprocessing";`
    );

    if (
      postProcessing.chromaticAberration ||
      postProcessing.noise
    ) {
      imports.add(
        `import { BlendFunction } from "postprocessing";`
      );
    }
  }

  // =========================
  // ACCESSIBILITY IMPORTS
  // =========================

  if (accessibility.enabled) {
    imports.add(`import { A11y } from "@react-three/a11y";`);
  }

  // =========================
  // USEFRAME ANIMATION
  // =========================

  let useFrameCode = "";

  if (
    animation.autoRotate ||
    animation.floatEffect ||
    animation.pulseEffect
  ) {
    useFrameCode += `
  useFrame((state) => {
    if (!meshRef.current) return;
`;

    // ROTATION

    if (animation.autoRotate) {
      useFrameCode += `
    meshRef.current.rotation.${animation.rotationAxis} += ${animation.spinSpeed * 0.01
        };
`;
    }

    // FLOAT

    if (animation.floatEffect) {
      useFrameCode += `
    meshRef.current.position.y =
      ${transform.positionY} +
      Math.sin(state.clock.elapsedTime * ${animation.floatSpeed
        }) * ${animation.floatAmplitude};
`;
    }

    // PULSE

    if (animation.pulseEffect) {
      if (transform.useUniformScale) {
        useFrameCode += `
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;

    meshRef.current.scale.setScalar(
      Math.max(0.001, ${transform.scale} * pulse)
    );
`;
      } else {
        useFrameCode += `
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;

    meshRef.current.scale.set(
      ${transform.scaleX} * pulse,
      ${transform.scaleY} * pulse,
      ${transform.scaleZ} * pulse
    );
`;
      }
    }

    useFrameCode += `
  });
`;
  }

  return `
"use client";

${Array.from(imports).join("\n")}

export default function Example() {
  return null;
}
`;
}