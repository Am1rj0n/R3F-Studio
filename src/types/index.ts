import * as THREE from "three";

/* ─── Material ─── */
export type MaterialSide = "front" | "back" | "double";
export type MaterialType = "standard" | "shader";

export interface MaterialSettings {
  type: MaterialType;
  color: string;
  metalness: number;
  roughness: number;
  wireframe: boolean;
  opacity: number;
  transparent: boolean;
  emissiveColor: string;
  emissiveIntensity: number;
  envMapIntensity: number;
  flatShading: boolean;
  side: MaterialSide;
  mapUrl?: string;
  normalMapUrl?: string;
  roughnessMapUrl?: string;
  metalnessMapUrl?: string;
  vertexShader?: string;
  fragmentShader?: string;
}

/* ─── Transform ─── */
export interface TransformSettings {
  scale: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  useUniformScale: boolean;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  positionX: number;
  positionY: number;
  positionZ: number;
}

/* ─── Animation ─── */
export type AnimationLibrary = "useFrame" | "react-spring" | "framer-motion-3d";

export interface AnimationSettings {
  autoRotate: boolean;
  rotationAxis: "x" | "y" | "z";
  spinSpeed: number;
  floatEffect: boolean;
  floatAmplitude: number;
  floatSpeed: number;
  pulseEffect: boolean;
  animationLibrary: AnimationLibrary;
}

/* ─── Interaction ─── */
export type InteractionMode = "presentation" | "orbit" | "drag" | "none";

export interface PresentationSettings {
  snapBack: boolean;
  polarLimit: number;
  azimuthLimit: number;
}

export interface OrbitSettings {
  autoRotate: boolean;
  enableZoom: boolean;
  enablePan: boolean;
  enableDamping: boolean;
}

export interface DragSettings {
  lockAxis: "free" | "x" | "y" | "z";
}

export interface GestureSettings {
  pinchToZoom: boolean;
  hoverScale: boolean;
}

export interface InteractionSettings {
  mode: InteractionMode;
  presentation: PresentationSettings;
  orbit: OrbitSettings;
  drag: DragSettings;
  gesture: GestureSettings;
}

/* ─── Scene ─── */
export type EnvironmentPreset =
  | "city"
  | "sunset"
  | "dawn"
  | "warehouse"
  | "forest"
  | "apartment"
  | "studio"
  | "park"
  | "lobby"
  | "night"
  | "custom";

export interface SceneSettings {
  environmentPreset: EnvironmentPreset;
  customEnvironmentUrl?: string;
  showEnvironmentBackground: boolean;
  backgroundColor: string;
  backgroundTransparent: boolean;
  fog: boolean;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  showShadows: boolean;
  shadowOpacity: number;
  shadowBlur: number;
  gridHelper: boolean;
  axesHelper: boolean;
  showPerf: boolean;
}

/* ─── Lighting ─── */
export interface LightingSettings {
  ambientEnabled: boolean;
  ambientIntensity: number;
  ambientColor: string;
  spotEnabled: boolean;
  spotIntensity: number;
  spotPositionX: number;
  spotPositionY: number;
  spotPositionZ: number;
  spotAngle: number;
  spotPenumbra: number;
  spotCastShadow: boolean;
  spotColor: string;
  pointEnabled: boolean;
  pointIntensity: number;
  pointPositionX: number;
  pointPositionY: number;
  pointPositionZ: number;
  pointColor: string;
  directionalEnabled: boolean;
  directionalIntensity: number;
  directionalPositionX: number;
  directionalPositionY: number;
  directionalPositionZ: number;
  directionalColor: string;
}

/* ─── Camera ─── */
export interface CameraSettings {
  fov: number;
  positionX: number;
  positionY: number;
  positionZ: number;
  near: number;
  far: number;
}

/* ─── Post-Processing ─── */
export interface PostProcessingSettings {
  enabled: boolean;
  bloom: boolean;
  bloomIntensity: number;
  bloomThreshold: number;
  bloomRadius: number;
  vignette: boolean;
  vignetteDarkness: number;
  chromaticAberration: boolean;
  chromaticAberrationOffset: number;
  noise: boolean;
  noiseOpacity: number;
  ssao: boolean;
}

/* ─── Accessibility ─── */
export type A11yRole = "button" | "link" | "content";

export interface AccessibilitySettings {
  enabled: boolean;
  role: A11yRole;
  description: string;
  tabIndex: boolean;
  focusHighlight: boolean;
}

/* ─── Physics ─── */
export type PhysicsBodyType = "fixed" | "dynamic";
export type PhysicsCollider = "cuboid" | "hull" | "trimesh" | "ball";

export interface PhysicsSettings {
  enabled: boolean;
  type: PhysicsBodyType;
  colliders: PhysicsCollider;
  restitution: number;
  friction: number;
}

/* ─── Export ─── */
export interface ExportSettings {
  componentName: string;
  useTypeScript: boolean;
  inlineGeometry: boolean;
  includeCssWrapper: boolean;
  wrapperHeight: string;
}

/* ─── Combined ─── */
export interface ModelSettings {
  material: MaterialSettings;
  transform: TransformSettings;
  animation: AnimationSettings;
  interaction: InteractionSettings;
  scene: SceneSettings;
  lighting: LightingSettings;
  camera: CameraSettings;
  postProcessing: PostProcessingSettings;
  accessibility: AccessibilitySettings;
  physics: PhysicsSettings;
  export: ExportSettings;
}

/* ─── Store ─── */
export interface R3FStudioState {
  geometry: THREE.BufferGeometry | null;
  gltf: any | null;
  fileName: string;
  vertexCount: number;
  faceCount: number;
  settings: ModelSettings;
  setGeometry: (geo: THREE.BufferGeometry, name: string, vertices: number, faces: number) => void;
  setGltf: (gltf: any, name: string, vertices: number, faces: number) => void;
  clearGeometry: () => void;
  updateMaterial: (updates: Partial<MaterialSettings>) => void;
  updateTransform: (updates: Partial<TransformSettings>) => void;
  updateAnimation: (updates: Partial<AnimationSettings>) => void;
  updateInteraction: (updates: Partial<InteractionSettings>) => void;
  updateScene: (updates: Partial<SceneSettings>) => void;
  updateLighting: (updates: Partial<LightingSettings>) => void;
  updateCamera: (updates: Partial<CameraSettings>) => void;
  updatePostProcessing: (updates: Partial<PostProcessingSettings>) => void;
  updateAccessibility: (updates: Partial<AccessibilitySettings>) => void;
  updatePhysics: (updates: Partial<PhysicsSettings>) => void;
  updateExport: (updates: Partial<ExportSettings>) => void;
  applyPreset: (preset: MaterialPreset) => void;
  resetSettings: () => void;
}

/* ─── Presets ─── */
export interface MaterialPreset {
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  emissiveColor: string;
  emissiveIntensity: number;
  envMapIntensity: number;
}
