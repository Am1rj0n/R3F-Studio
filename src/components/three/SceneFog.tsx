"use client";

import React from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "@/store/useStore";

export function SceneFog() {
  const sceneSettings = useStore((s) => s.settings.scene);
  const { scene } = useThree();

  React.useEffect(() => {
    if (sceneSettings.fog) {
      scene.fog = new THREE.Fog(sceneSettings.fogColor, sceneSettings.fogNear, sceneSettings.fogFar);
    } else {
      scene.fog = null;
    }
    return () => {
      scene.fog = null;
    };
  }, [scene, sceneSettings.fog, sceneSettings.fogColor, sceneSettings.fogNear, sceneSettings.fogFar]);

  return null;
}
