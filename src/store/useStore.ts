import { create } from "zustand";
import * as THREE from "three";
import { R3FStudioState, MaterialPreset } from "@/types";
import { DEFAULT_SETTINGS } from "@/lib/defaults";

export const useStore = create<R3FStudioState>((set) => ({
  geometry: null,
  gltf: null,
  fileName: "",
  vertexCount: 0,
  faceCount: 0,
  settings: { ...DEFAULT_SETTINGS },

  setGeometry: (geo, name, vertices, faces) =>
    set({ geometry: geo, gltf: null, fileName: name, vertexCount: vertices, faceCount: faces }),

  setGltf: (gltf, name, vertices, faces) =>
    set({ gltf, geometry: null, fileName: name, vertexCount: vertices, faceCount: faces }),

  clearGeometry: () =>
    set({ geometry: null, gltf: null, fileName: "", vertexCount: 0, faceCount: 0 }),

  updateMaterial: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        material: { ...state.settings.material, ...updates },
      },
    })),

  updateTransform: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        transform: { ...state.settings.transform, ...updates },
      },
    })),

  updateAnimation: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        animation: { ...state.settings.animation, ...updates },
      },
    })),

  updateInteraction: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        interaction: { ...state.settings.interaction, ...updates },
      },
    })),

  updateScene: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        scene: { ...state.settings.scene, ...updates },
      },
    })),

  updateLighting: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        lighting: { ...state.settings.lighting, ...updates },
      },
    })),

  updateCamera: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        camera: { ...state.settings.camera, ...updates },
      },
    })),

  updatePostProcessing: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        postProcessing: { ...state.settings.postProcessing, ...updates },
      },
    })),

  updateAccessibility: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        accessibility: { ...state.settings.accessibility, ...updates },
      },
    })),

  updatePhysics: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        physics: { ...state.settings.physics, ...updates },
      },
    })),

  updateExport: (updates) =>
    set((state) => ({
      settings: {
        ...state.settings,
        export: { ...state.settings.export, ...updates },
      },
    })),

  applyPreset: (preset: MaterialPreset) =>
    set((state) => ({
      settings: {
        ...state.settings,
        material: {
          ...state.settings.material,
          color: preset.color,
          metalness: preset.metalness,
          roughness: preset.roughness,
          emissiveColor: preset.emissiveColor,
          emissiveIntensity: preset.emissiveIntensity,
          envMapIntensity: preset.envMapIntensity,
        },
      },
    })),

  resetSettings: () => set({ settings: { ...DEFAULT_SETTINGS } }),
}));
