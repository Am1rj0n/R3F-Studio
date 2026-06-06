"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  Grid,
  GizmoHelper,
  GizmoViewport,
} from "@react-three/drei";
import { useStore } from "@/store/useStore";
import { ModelRenderer } from "@/components/ModelRenderer";
import { InteractionWrapper } from "@/components/three/InteractionWrapper";
import { SceneLighting } from "@/components/three/SceneLighting";
import { PostEffects } from "@/components/three/PostEffects";
import { SceneFog } from "@/components/three/SceneFog";
import { Perf } from "r3f-perf";
import { Physics, RigidBody } from "@react-three/rapier";
import * as THREE from "three";

export function PreviewCanvas() {
  const settings = useStore((s) => s.settings);
  const vertexCount = useStore((s) => s.vertexCount);
  const faceCount = useStore((s) => s.faceCount);
  const fileName = useStore((s) => s.fileName);
  const { camera, scene: sceneSettings } = settings;

  return (
    <>
      <Canvas
        shadows
        camera={{
          position: [camera.positionX, camera.positionY, camera.positionZ],
          fov: camera.fov,
          near: camera.near,
          far: camera.far,
        }}
        style={{
          touchAction: "none",
          background: sceneSettings.backgroundTransparent
            ? "transparent"
            : sceneSettings.backgroundColor,
        }}
        gl={{ alpha: sceneSettings.backgroundTransparent }}
      >
        <Suspense fallback={null}>
          <SceneLighting />
          <SceneFog />

          {sceneSettings.showPerf && <Perf position="top-left" />}

          {settings.physics.enabled ? (
            <Physics>
              <RigidBody
                type={settings.physics.type}
                colliders={settings.physics.colliders}
                restitution={settings.physics.restitution}
                friction={settings.physics.friction}
              >
                <InteractionWrapper>
                  <ModelRenderer />
                </InteractionWrapper>
              </RigidBody>
              <RigidBody type="fixed" position={[0, -2.5, 0]}>
                <mesh visible={false}>
                  <boxGeometry args={[50, 0.1, 50]} />
                </mesh>
              </RigidBody>
            </Physics>
          ) : (
            <InteractionWrapper>
              <ModelRenderer />
            </InteractionWrapper>
          )}

          {sceneSettings.showShadows && (
            <ContactShadows
              position={[0, -2.5, 0]}
              opacity={sceneSettings.shadowOpacity}
              scale={10}
              blur={sceneSettings.shadowBlur}
              far={4}
            />
          )}

          {sceneSettings.gridHelper && (
            <Grid
              position={[0, -2.5, 0]}
              args={[20, 20]}
              cellSize={0.5}
              cellThickness={0.5}
              cellColor="#333355"
              sectionSize={2}
              sectionThickness={1}
              sectionColor="#444477"
              fadeDistance={20}
              infiniteGrid
            />
          )}

          {sceneSettings.axesHelper && (
            <GizmoHelper alignment="bottom-right" margin={[60, 60]}>
              <GizmoViewport labelColor="white" axisHeadScale={1} />
            </GizmoHelper>
          )}

          {sceneSettings.environmentPreset === "custom" && sceneSettings.customEnvironmentUrl ? (
            <Environment
              files={sceneSettings.customEnvironmentUrl}
              background={sceneSettings.showEnvironmentBackground}
            />
          ) : (
            <Environment
              preset={sceneSettings.environmentPreset !== "custom" ? sceneSettings.environmentPreset : "city"}
              background={sceneSettings.showEnvironmentBackground}
            />
          )}

          <PostEffects />
        </Suspense>
      </Canvas>

      <div className="model-stats">
        <div>
          Vertices: <span>{vertexCount.toLocaleString()}</span>
        </div>
        <div>
          Faces: <span>{faceCount.toLocaleString()}</span>
        </div>
      </div>
    </>
  );
}
