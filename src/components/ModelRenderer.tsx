"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useStore } from "@/store/useStore";
import * as THREE from "three";

export function ModelRenderer() {
  const meshRef = useRef<THREE.Mesh | THREE.Group>(null);
  const geometry = useStore((s) => s.geometry);
  const gltf = useStore((s) => s.gltf);
  const material = useStore((s) => s.settings.material);
  const transform = useStore((s) => s.settings.transform);
  const animation = useStore((s) => s.settings.animation);

  useFrame((state) => {
    if (!meshRef.current) return;

    if (animation.autoRotate) {
      const speed = animation.spinSpeed * 0.01;
      if (animation.rotationAxis === "x") meshRef.current.rotation.x += speed;
      if (animation.rotationAxis === "y") meshRef.current.rotation.y += speed;
      if (animation.rotationAxis === "z") meshRef.current.rotation.z += speed;
    }

    if (animation.floatEffect) {
      meshRef.current.position.y =
        transform.positionY +
        Math.sin(state.clock.elapsedTime * animation.floatSpeed) *
          animation.floatAmplitude;
    }

    if (animation.pulseEffect) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      const baseScale = transform.useUniformScale
        ? transform.scale
        : 1;
      meshRef.current.scale.set(
        (transform.useUniformScale ? baseScale : transform.scaleX) * pulse,
        (transform.useUniformScale ? baseScale : transform.scaleY) * pulse,
        (transform.useUniformScale ? baseScale : transform.scaleZ) * pulse
      );
    }
  });

  const sideMap: Record<string, THREE.Side> = {
    front: THREE.FrontSide,
    back: THREE.BackSide,
    double: THREE.DoubleSide,
  };

  const scaleArr: [number, number, number] = transform.useUniformScale
    ? [transform.scale, transform.scale, transform.scale]
    : [transform.scaleX, transform.scaleY, transform.scaleZ];

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      color: { value: new THREE.Color(material.color) },
    }),
    [material.color]
  );

  useFrame((state) => {
    if (uniforms) {
      uniforms.time.value = state.clock.elapsedTime;
    }
  });

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return {
      map: material.mapUrl ? loader.load(material.mapUrl) : null,
      normalMap: material.normalMapUrl ? loader.load(material.normalMapUrl) : null,
      roughnessMap: material.roughnessMapUrl ? loader.load(material.roughnessMapUrl) : null,
      metalnessMap: material.metalnessMapUrl ? loader.load(material.metalnessMapUrl) : null,
    };
  }, [material.mapUrl, material.normalMapUrl, material.roughnessMapUrl, material.metalnessMapUrl]);

  // If using GLTF, we traverse and apply settings to its materials
  useEffect(() => {
    if (gltf) {
      gltf.traverse((child: any) => {
        if (child.isMesh && child.material) {
          if (material.type === "shader") {
            child.material = new THREE.ShaderMaterial({
              vertexShader: material.vertexShader,
              fragmentShader: material.fragmentShader,
              uniforms,
              side: sideMap[material.side] ?? THREE.FrontSide,
              wireframe: material.wireframe,
              transparent: material.transparent || material.opacity < 1,
              opacity: material.opacity,
            });
          } else {
            const mat = child.material as THREE.MeshStandardMaterial;
            mat.color.set(material.color);
            mat.metalness = material.metalness;
            mat.roughness = material.roughness;
            mat.wireframe = material.wireframe;
            mat.opacity = material.opacity;
            mat.transparent = material.transparent || material.opacity < 1;
            mat.emissive.set(material.emissiveColor);
            mat.emissiveIntensity = material.emissiveIntensity;
            mat.envMapIntensity = material.envMapIntensity;
            mat.flatShading = material.flatShading;
            mat.side = sideMap[material.side] ?? THREE.FrontSide;
            
            if (textures.map) mat.map = textures.map;
            if (textures.normalMap) mat.normalMap = textures.normalMap;
            if (textures.roughnessMap) mat.roughnessMap = textures.roughnessMap;
            if (textures.metalnessMap) mat.metalnessMap = textures.metalnessMap;
            
            mat.needsUpdate = true;
          }
        }
      });
    }
  }, [gltf, material, textures, uniforms, sideMap]);

  if (!geometry && !gltf) return null;

  return (
    <group
      ref={meshRef as any}
      position={[transform.positionX, transform.positionY, transform.positionZ]}
      rotation={[
        (transform.rotationX * Math.PI) / 180,
        (transform.rotationY * Math.PI) / 180,
        (transform.rotationZ * Math.PI) / 180,
      ]}
      scale={scaleArr}
    >
      {gltf ? (
        <primitive object={gltf} />
      ) : (
        <mesh castShadow receiveShadow geometry={geometry!}>
          {material.type === "shader" ? (
            <shaderMaterial
              vertexShader={material.vertexShader}
              fragmentShader={material.fragmentShader}
              uniforms={uniforms}
              side={sideMap[material.side] ?? THREE.FrontSide}
              wireframe={material.wireframe}
              transparent={material.transparent || material.opacity < 1}
            />
          ) : (
            <meshStandardMaterial
              color={material.color}
              metalness={material.metalness}
              roughness={material.roughness}
              wireframe={material.wireframe}
              opacity={material.opacity}
              transparent={material.transparent || material.opacity < 1}
              emissive={material.emissiveColor}
              emissiveIntensity={material.emissiveIntensity}
              envMapIntensity={material.envMapIntensity}
              flatShading={material.flatShading}
              side={sideMap[material.side] ?? THREE.FrontSide}
              map={textures.map || undefined}
              normalMap={textures.normalMap || undefined}
              roughnessMap={textures.roughnessMap || undefined}
              metalnessMap={textures.metalnessMap || undefined}
            />
          )}
        </mesh>
      )}
    </group>
  );
}
