"use client";

import React, { useState } from "react";
import {
  Palette,
  Move3D,
  Play,
  MousePointer2,
  Sun,
  Lightbulb,
  Camera,
  Sparkles,
  Accessibility,
  FileCode,
  ChevronDown,
  Box,
  Download
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { MATERIAL_PRESETS } from "@/lib/defaults";
import type {
  InteractionMode,
  EnvironmentPreset,
  MaterialSide,
  MaterialType,
  AnimationLibrary,
  A11yRole,
  PhysicsBodyType,
  PhysicsCollider,
} from "@/types";
import { exportProjectAsZip } from "@/lib/exportZip";

/* ─── Reusable Controls ─── */
function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="control-group">
      <label className="control-label">
        {label}
        <span className="value">{Number(value.toFixed(3))}</span>
      </label>
      <input
        type="range"
        className="slider-input"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="toggle-row">
      <span className="toggle-label">{label}</span>
      <label className="toggle-switch">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="toggle-slider" />
      </label>
    </div>
  );
}

function ColorControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="control-group">
      <label className="control-label">{label}</label>
      <div className="color-picker-row">
        <div className="color-swatch" style={{ backgroundColor: value }}>
          <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
        </div>
        <span className="color-hex">{value.toUpperCase()}</span>
      </div>
    </div>
  );
}

function SelectControl({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="control-group">
      <label className="control-label">{label}</label>
      <select className="select-input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function RadioGroup({
  options,
  value,
  name,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  name: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="radio-group">
      {options.map((o) => (
        <div className="radio-option" key={o.value}>
          <input
            type="radio"
            id={`${name}-${o.value}`}
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
          />
          <label htmlFor={`${name}-${o.value}`}>{o.label}</label>
        </div>
      ))}
    </div>
  );
}

function TextControl({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <div className="control-group">
      <label className="control-label">{label}</label>
      {multiline ? (
        <textarea
          className="text-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ minHeight: "100px", fontFamily: "monospace", fontSize: "12px" }}
        />
      ) : (
        <input
          type="text"
          className="text-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

/* ─── Accordion ─── */
function AccordionSection({
  icon: Icon,
  title,
  children,
  defaultOpen = false,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="accordion-section">
      <button className="accordion-header" onClick={() => setOpen(!open)}>
        <div className="header-left">
          <Icon className="header-icon" />
          {title}
        </div>
        <ChevronDown className={`accordion-chevron ${open ? "open" : ""}`} />
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  );
}

/* ─── Main Panel ─── */
export function SettingsPanel() {
  const settings = useStore((s) => s.settings);
  const updateMaterial = useStore((s) => s.updateMaterial);
  const updateTransform = useStore((s) => s.updateTransform);
  const updateAnimation = useStore((s) => s.updateAnimation);
  const updateInteraction = useStore((s) => s.updateInteraction);
  const updateScene = useStore((s) => s.updateScene);
  const updateLighting = useStore((s) => s.updateLighting);
  const updateCamera = useStore((s) => s.updateCamera);
  const updatePostProcessing = useStore((s) => s.updatePostProcessing);
  const updateAccessibility = useStore((s) => s.updateAccessibility);
  const updatePhysics = useStore((s) => s.updatePhysics);
  const updateExport = useStore((s) => s.updateExport);
  const applyPreset = useStore((s) => s.applyPreset);
  const fileName = useStore((s) => s.fileName);
  const geometry = useStore((s) => s.geometry);
  const gltf = useStore((s) => s.gltf);

  const [advancedMode, setAdvancedMode] = useState(false);

  const { material, transform, animation, interaction, scene, lighting, camera, postProcessing, accessibility, physics, export: exportSettings } = settings;

  return (
    <div className="settings-panel">
      <div className="advanced-toggle-row" style={{ padding: "16px", paddingBottom: "0" }}>
        <Toggle label="Advanced Mode" checked={advancedMode} onChange={(v) => setAdvancedMode(v)} />
      </div>

      {/* ─── Material ─── */}
      <AccordionSection icon={Palette} title="Material" defaultOpen>
        <div className="presets-grid">
          {MATERIAL_PRESETS.map((preset) => (
            <button
              key={preset.name}
              className="preset-btn"
              onClick={() => applyPreset(preset)}
            >
              <div className="preset-color" style={{ backgroundColor: preset.color }} />
              {preset.name}
            </button>
          ))}
        </div>
        <SelectControl
          label="Material Type"
          value={material.type}
          options={[
            { value: "standard", label: "Standard" },
            { value: "shader", label: "Custom Shader" },
          ]}
          onChange={(v) => updateMaterial({ type: v as MaterialType })}
        />
        {material.type === "standard" ? (
          <>
            <ColorControl label="Color" value={material.color} onChange={(v) => updateMaterial({ color: v })} />
            {advancedMode && (
              <div className="control-group">
                <label className="control-label">Color Map</label>
                <input type="file" accept="image/*" onChange={(e) => {
                  if (e.target.files?.[0]) updateMaterial({ mapUrl: URL.createObjectURL(e.target.files[0]) });
                }} />
              </div>
            )}
            <Slider label="Metalness" value={material.metalness} min={0} max={1} step={0.01} onChange={(v) => updateMaterial({ metalness: v })} />
            {advancedMode && (
              <div className="control-group">
                <label className="control-label">Metalness Map</label>
                <input type="file" accept="image/*" onChange={(e) => {
                  if (e.target.files?.[0]) updateMaterial({ metalnessMapUrl: URL.createObjectURL(e.target.files[0]) });
                }} />
              </div>
            )}
            <Slider label="Roughness" value={material.roughness} min={0} max={1} step={0.01} onChange={(v) => updateMaterial({ roughness: v })} />
            {advancedMode && (
              <div className="control-group">
                <label className="control-label">Roughness Map</label>
                <input type="file" accept="image/*" onChange={(e) => {
                  if (e.target.files?.[0]) updateMaterial({ roughnessMapUrl: URL.createObjectURL(e.target.files[0]) });
                }} />
              </div>
            )}
            {advancedMode && (
              <div className="control-group">
                <label className="control-label">Normal Map</label>
                <input type="file" accept="image/*" onChange={(e) => {
                  if (e.target.files?.[0]) updateMaterial({ normalMapUrl: URL.createObjectURL(e.target.files[0]) });
                }} />
              </div>
            )}
          </>
        ) : (
          <>
            {advancedMode && (
              <>
                <TextControl label="Vertex Shader" multiline value={material.vertexShader || ""} onChange={(v) => updateMaterial({ vertexShader: v })} />
                <TextControl label="Fragment Shader" multiline value={material.fragmentShader || ""} onChange={(v) => updateMaterial({ fragmentShader: v })} />
              </>
            )}
          </>
        )}
        <Toggle label="Wireframe" checked={material.wireframe} onChange={(v) => updateMaterial({ wireframe: v })} />
        <Slider label="Opacity" value={material.opacity} min={0} max={1} step={0.01} onChange={(v) => updateMaterial({ opacity: v })} />
        <Toggle label="Transparent" checked={material.transparent} onChange={(v) => updateMaterial({ transparent: v })} />
        <ColorControl label="Emissive" value={material.emissiveColor} onChange={(v) => updateMaterial({ emissiveColor: v })} />
        <Slider label="Emissive Intensity" value={material.emissiveIntensity} min={0} max={5} step={0.1} onChange={(v) => updateMaterial({ emissiveIntensity: v })} />
        <Slider label="Env Map Intensity" value={material.envMapIntensity} min={0} max={5} step={0.1} onChange={(v) => updateMaterial({ envMapIntensity: v })} />
        <Toggle label="Flat Shading" checked={material.flatShading} onChange={(v) => updateMaterial({ flatShading: v })} />
        <SelectControl
          label="Side"
          value={material.side}
          options={[
            { value: "front", label: "Front" },
            { value: "back", label: "Back" },
            { value: "double", label: "Double" },
          ]}
          onChange={(v) => updateMaterial({ side: v as MaterialSide })}
        />
      </AccordionSection>

      {/* ─── Transform ─── */}
      <AccordionSection icon={Move3D} title="Transform">
        <Toggle label="Uniform Scale" checked={transform.useUniformScale} onChange={(v) => updateTransform({ useUniformScale: v })} />
        {transform.useUniformScale ? (
          <Slider label="Scale" value={transform.scale} min={0.1} max={10} step={0.1} onChange={(v) => updateTransform({ scale: v })} />
        ) : (
          <>
            <Slider label="Scale X" value={transform.scaleX} min={0.1} max={10} step={0.1} onChange={(v) => updateTransform({ scaleX: v })} />
            <Slider label="Scale Y" value={transform.scaleY} min={0.1} max={10} step={0.1} onChange={(v) => updateTransform({ scaleY: v })} />
            <Slider label="Scale Z" value={transform.scaleZ} min={0.1} max={10} step={0.1} onChange={(v) => updateTransform({ scaleZ: v })} />
          </>
        )}
        <Slider label="Rotation X" value={transform.rotationX} min={0} max={360} step={1} onChange={(v) => updateTransform({ rotationX: v })} />
        <Slider label="Rotation Y" value={transform.rotationY} min={0} max={360} step={1} onChange={(v) => updateTransform({ rotationY: v })} />
        <Slider label="Rotation Z" value={transform.rotationZ} min={0} max={360} step={1} onChange={(v) => updateTransform({ rotationZ: v })} />
        <Slider label="Position X" value={transform.positionX} min={-10} max={10} step={0.1} onChange={(v) => updateTransform({ positionX: v })} />
        <Slider label="Position Y" value={transform.positionY} min={-10} max={10} step={0.1} onChange={(v) => updateTransform({ positionY: v })} />
        <Slider label="Position Z" value={transform.positionZ} min={-10} max={10} step={0.1} onChange={(v) => updateTransform({ positionZ: v })} />
      </AccordionSection>

      {/* ─── Animation ─── */}
      <AccordionSection icon={Play} title="Animation">
        <Toggle label="Auto Rotate" checked={animation.autoRotate} onChange={(v) => updateAnimation({ autoRotate: v })} />
        {animation.autoRotate && (
          <div className="sub-controls">
            <RadioGroup
              name="rotation-axis"
              value={animation.rotationAxis}
              options={[
                { value: "x", label: "X" },
                { value: "y", label: "Y" },
                { value: "z", label: "Z" },
              ]}
              onChange={(v) => updateAnimation({ rotationAxis: v as "x" | "y" | "z" })}
            />
            <Slider label="Spin Speed" value={animation.spinSpeed} min={0} max={5} step={0.1} onChange={(v) => updateAnimation({ spinSpeed: v })} />
          </div>
        )}
        <Toggle label="Float / Bob" checked={animation.floatEffect} onChange={(v) => updateAnimation({ floatEffect: v })} />
        {animation.floatEffect && (
          <div className="sub-controls">
            <Slider label="Amplitude" value={animation.floatAmplitude} min={0.01} max={1} step={0.01} onChange={(v) => updateAnimation({ floatAmplitude: v })} />
            <Slider label="Speed" value={animation.floatSpeed} min={0.1} max={5} step={0.1} onChange={(v) => updateAnimation({ floatSpeed: v })} />
          </div>
        )}
        <Toggle label="Pulse" checked={animation.pulseEffect} onChange={(v) => updateAnimation({ pulseEffect: v })} />
      </AccordionSection>

      {/* ─── Interaction ─── */}
      <AccordionSection icon={MousePointer2} title="Interaction">
        <RadioGroup
          name="interaction-mode"
          value={interaction.mode}
          options={[
            { value: "presentation", label: "Present" },
            { value: "orbit", label: "Orbit" },
            { value: "drag", label: "Drag" },
            { value: "none", label: "None" },
          ]}
          onChange={(v) => updateInteraction({ mode: v as InteractionMode })}
        />
        {interaction.mode === "presentation" && (
          <div className="sub-controls">
            <Toggle label="Snap Back" checked={interaction.presentation.snapBack} onChange={(v) => updateInteraction({ presentation: { ...interaction.presentation, snapBack: v } })} />
            <Slider label="Polar Limit" value={interaction.presentation.polarLimit} min={0} max={Math.PI} step={0.05} onChange={(v) => updateInteraction({ presentation: { ...interaction.presentation, polarLimit: v } })} />
            <Slider label="Azimuth Limit" value={interaction.presentation.azimuthLimit} min={0} max={Math.PI} step={0.05} onChange={(v) => updateInteraction({ presentation: { ...interaction.presentation, azimuthLimit: v } })} />
          </div>
        )}
        {interaction.mode === "orbit" && (
          <div className="sub-controls">
            <Toggle label="Auto Rotate" checked={interaction.orbit.autoRotate} onChange={(v) => updateInteraction({ orbit: { ...interaction.orbit, autoRotate: v } })} />
            <Toggle label="Enable Zoom" checked={interaction.orbit.enableZoom} onChange={(v) => updateInteraction({ orbit: { ...interaction.orbit, enableZoom: v } })} />
            <Toggle label="Enable Pan" checked={interaction.orbit.enablePan} onChange={(v) => updateInteraction({ orbit: { ...interaction.orbit, enablePan: v } })} />
            <Toggle label="Damping" checked={interaction.orbit.enableDamping} onChange={(v) => updateInteraction({ orbit: { ...interaction.orbit, enableDamping: v } })} />
          </div>
        )}
        {interaction.mode === "drag" && (
          <div className="sub-controls">
            <SelectControl
              label="Lock Axis"
              value={interaction.drag.lockAxis}
              options={[
                { value: "free", label: "Free" },
                { value: "x", label: "X Only" },
                { value: "y", label: "Y Only" },
                { value: "z", label: "Z Only" },
              ]}
              onChange={(v) => updateInteraction({ drag: { lockAxis: v as "free" | "x" | "y" | "z" } })}
            />
          </div>
        )}
      </AccordionSection>

      {/* ─── Scene & Environment ─── */}
      <AccordionSection icon={Sun} title="Scene & Env">
        <SelectControl
          label="Environment"
          value={scene.environmentPreset}
          options={[
            { value: "city", label: "City" },
            { value: "sunset", label: "Sunset" },
            { value: "dawn", label: "Dawn" },
            { value: "warehouse", label: "Warehouse" },
            { value: "forest", label: "Forest" },
            { value: "apartment", label: "Apartment" },
            { value: "studio", label: "Studio" },
            { value: "park", label: "Park" },
            { value: "lobby", label: "Lobby" },
            { value: "night", label: "Night" },
            { value: "custom", label: "Custom (Upload)" },
          ]}
          onChange={(v) => updateScene({ environmentPreset: v as EnvironmentPreset })}
        />
        {scene.environmentPreset === "custom" && advancedMode && (
          <div className="control-group">
            <label className="control-label">Upload .hdr / .exr</label>
            <input type="file" accept=".hdr,.exr" onChange={(e) => {
              if (e.target.files?.[0]) updateScene({ customEnvironmentUrl: URL.createObjectURL(e.target.files[0]) });
            }} />
          </div>
        )}
        <Toggle label="Show Env Background" checked={scene.showEnvironmentBackground} onChange={(v) => updateScene({ showEnvironmentBackground: v })} />
        <ColorControl label="Background Color" value={scene.backgroundColor} onChange={(v) => updateScene({ backgroundColor: v })} />
        <Toggle label="Transparent BG" checked={scene.backgroundTransparent} onChange={(v) => updateScene({ backgroundTransparent: v })} />
        <Toggle label="Fog" checked={scene.fog} onChange={(v) => updateScene({ fog: v })} />
        {scene.fog && (
          <div className="sub-controls">
            <ColorControl label="Fog Color" value={scene.fogColor} onChange={(v) => updateScene({ fogColor: v })} />
            <Slider label="Fog Near" value={scene.fogNear} min={0} max={100} step={0.5} onChange={(v) => updateScene({ fogNear: v })} />
            <Slider label="Fog Far" value={scene.fogFar} min={0} max={100} step={0.5} onChange={(v) => updateScene({ fogFar: v })} />
          </div>
        )}
        <Toggle label="Ground Shadows" checked={scene.showShadows} onChange={(v) => updateScene({ showShadows: v })} />
        {scene.showShadows && (
          <div className="sub-controls">
            <Slider label="Shadow Opacity" value={scene.shadowOpacity} min={0} max={1} step={0.05} onChange={(v) => updateScene({ shadowOpacity: v })} />
            <Slider label="Shadow Blur" value={scene.shadowBlur} min={0} max={10} step={0.1} onChange={(v) => updateScene({ shadowBlur: v })} />
          </div>
        )}
        <Toggle label="Grid Helper" checked={scene.gridHelper} onChange={(v) => updateScene({ gridHelper: v })} />
        <Toggle label="Axes Helper" checked={scene.axesHelper} onChange={(v) => updateScene({ axesHelper: v })} />
        <Toggle label="Performance Profiler" checked={scene.showPerf} onChange={(v) => updateScene({ showPerf: v })} />
      </AccordionSection>

      {/* ─── Lighting ─── */}
      <AccordionSection icon={Lightbulb} title="Lighting">
        <Toggle label="Ambient Light" checked={lighting.ambientEnabled} onChange={(v) => updateLighting({ ambientEnabled: v })} />
        {lighting.ambientEnabled && (
          <div className="sub-controls">
            <Slider label="Intensity" value={lighting.ambientIntensity} min={0} max={3} step={0.05} onChange={(v) => updateLighting({ ambientIntensity: v })} />
            <ColorControl label="Color" value={lighting.ambientColor} onChange={(v) => updateLighting({ ambientColor: v })} />
          </div>
        )}
        <Toggle label="Spot Light" checked={lighting.spotEnabled} onChange={(v) => updateLighting({ spotEnabled: v })} />
        {lighting.spotEnabled && (
          <div className="sub-controls">
            <Slider label="Intensity" value={lighting.spotIntensity} min={0} max={10} step={0.1} onChange={(v) => updateLighting({ spotIntensity: v })} />
            <Slider label="Pos X" value={lighting.spotPositionX} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ spotPositionX: v })} />
            <Slider label="Pos Y" value={lighting.spotPositionY} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ spotPositionY: v })} />
            <Slider label="Pos Z" value={lighting.spotPositionZ} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ spotPositionZ: v })} />
            <Slider label="Angle" value={lighting.spotAngle} min={0} max={1.57} step={0.01} onChange={(v) => updateLighting({ spotAngle: v })} />
            <Slider label="Penumbra" value={lighting.spotPenumbra} min={0} max={1} step={0.05} onChange={(v) => updateLighting({ spotPenumbra: v })} />
            <Toggle label="Cast Shadow" checked={lighting.spotCastShadow} onChange={(v) => updateLighting({ spotCastShadow: v })} />
            <ColorControl label="Color" value={lighting.spotColor} onChange={(v) => updateLighting({ spotColor: v })} />
          </div>
        )}
        <Toggle label="Point Light" checked={lighting.pointEnabled} onChange={(v) => updateLighting({ pointEnabled: v })} />
        {lighting.pointEnabled && (
          <div className="sub-controls">
            <Slider label="Intensity" value={lighting.pointIntensity} min={0} max={10} step={0.1} onChange={(v) => updateLighting({ pointIntensity: v })} />
            <Slider label="Pos X" value={lighting.pointPositionX} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ pointPositionX: v })} />
            <Slider label="Pos Y" value={lighting.pointPositionY} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ pointPositionY: v })} />
            <Slider label="Pos Z" value={lighting.pointPositionZ} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ pointPositionZ: v })} />
            <ColorControl label="Color" value={lighting.pointColor} onChange={(v) => updateLighting({ pointColor: v })} />
          </div>
        )}
        <Toggle label="Directional Light" checked={lighting.directionalEnabled} onChange={(v) => updateLighting({ directionalEnabled: v })} />
        {lighting.directionalEnabled && (
          <div className="sub-controls">
            <Slider label="Intensity" value={lighting.directionalIntensity} min={0} max={5} step={0.1} onChange={(v) => updateLighting({ directionalIntensity: v })} />
            <Slider label="Pos X" value={lighting.directionalPositionX} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ directionalPositionX: v })} />
            <Slider label="Pos Y" value={lighting.directionalPositionY} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ directionalPositionY: v })} />
            <Slider label="Pos Z" value={lighting.directionalPositionZ} min={-20} max={20} step={0.5} onChange={(v) => updateLighting({ directionalPositionZ: v })} />
            <ColorControl label="Color" value={lighting.directionalColor} onChange={(v) => updateLighting({ directionalColor: v })} />
          </div>
        )}
      </AccordionSection>

      {/* ─── Camera ─── */}
      <AccordionSection icon={Camera} title="Camera">
        <Slider label="FOV" value={camera.fov} min={20} max={120} step={1} onChange={(v) => updateCamera({ fov: v })} />
        <Slider label="Position X" value={camera.positionX} min={-20} max={20} step={0.5} onChange={(v) => updateCamera({ positionX: v })} />
        <Slider label="Position Y" value={camera.positionY} min={-20} max={20} step={0.5} onChange={(v) => updateCamera({ positionY: v })} />
        <Slider label="Position Z" value={camera.positionZ} min={-20} max={20} step={0.5} onChange={(v) => updateCamera({ positionZ: v })} />
        <Slider label="Near" value={camera.near} min={0.01} max={10} step={0.01} onChange={(v) => updateCamera({ near: v })} />
        <Slider label="Far" value={camera.far} min={10} max={10000} step={10} onChange={(v) => updateCamera({ far: v })} />
      </AccordionSection>

      {/* ─── Post-Processing ─── */}
      <AccordionSection icon={Sparkles} title="Post-Processing">
        <Toggle label="Enable Effects" checked={postProcessing.enabled} onChange={(v) => updatePostProcessing({ enabled: v })} />
        {postProcessing.enabled && (
          <>
            <Toggle label="Bloom" checked={postProcessing.bloom} onChange={(v) => updatePostProcessing({ bloom: v })} />
            {postProcessing.bloom && (
              <div className="sub-controls">
                <Slider label="Intensity" value={postProcessing.bloomIntensity} min={0} max={5} step={0.1} onChange={(v) => updatePostProcessing({ bloomIntensity: v })} />
                <Slider label="Threshold" value={postProcessing.bloomThreshold} min={0} max={1} step={0.01} onChange={(v) => updatePostProcessing({ bloomThreshold: v })} />
                <Slider label="Radius" value={postProcessing.bloomRadius} min={0} max={1} step={0.01} onChange={(v) => updatePostProcessing({ bloomRadius: v })} />
              </div>
            )}
            <Toggle label="Vignette" checked={postProcessing.vignette} onChange={(v) => updatePostProcessing({ vignette: v })} />
            {postProcessing.vignette && (
              <div className="sub-controls">
                <Slider label="Darkness" value={postProcessing.vignetteDarkness} min={0} max={1} step={0.05} onChange={(v) => updatePostProcessing({ vignetteDarkness: v })} />
              </div>
            )}
            <Toggle label="Chromatic Aberration" checked={postProcessing.chromaticAberration} onChange={(v) => updatePostProcessing({ chromaticAberration: v })} />
            {postProcessing.chromaticAberration && (
              <div className="sub-controls">
                <Slider label="Offset" value={postProcessing.chromaticAberrationOffset} min={0} max={0.01} step={0.0005} onChange={(v) => updatePostProcessing({ chromaticAberrationOffset: v })} />
              </div>
            )}
            <Toggle label="Film Grain" checked={postProcessing.noise} onChange={(v) => updatePostProcessing({ noise: v })} />
            {postProcessing.noise && (
              <div className="sub-controls">
                <Slider label="Opacity" value={postProcessing.noiseOpacity} min={0} max={1} step={0.05} onChange={(v) => updatePostProcessing({ noiseOpacity: v })} />
              </div>
            )}
            <Toggle label="SSAO" checked={postProcessing.ssao} onChange={(v) => updatePostProcessing({ ssao: v })} />
          </>
        )}
      </AccordionSection>

      {/* ─── Accessibility ─── */}
      <AccordionSection icon={Accessibility} title="Accessibility">
        <Toggle label="Enable A11y" checked={accessibility.enabled} onChange={(v) => updateAccessibility({ enabled: v })} />
        {accessibility.enabled && (
          <div className="sub-controls">
            <SelectControl
              label="Role"
              value={accessibility.role}
              options={[
                { value: "button", label: "Button" },
                { value: "link", label: "Link" },
                { value: "content", label: "Content" },
              ]}
              onChange={(v) => updateAccessibility({ role: v as A11yRole })}
            />
            <TextControl label="Description" value={accessibility.description} onChange={(v) => updateAccessibility({ description: v })} />
            <Toggle label="Tab Index" checked={accessibility.tabIndex} onChange={(v) => updateAccessibility({ tabIndex: v })} />
            <Toggle label="Focus Highlight" checked={accessibility.focusHighlight} onChange={(v) => updateAccessibility({ focusHighlight: v })} />
          </div>
        )}
      </AccordionSection>

      {/* ─── Physics ─── */}
      <AccordionSection icon={Box} title="Physics Playground">
        <Toggle label="Enable Physics" checked={physics.enabled} onChange={(v) => updatePhysics({ enabled: v })} />
        {physics.enabled && (
          <div className="sub-controls">
            <SelectControl
              label="Body Type"
              value={physics.type}
              options={[
                { value: "fixed", label: "Fixed" },
                { value: "dynamic", label: "Dynamic" },
              ]}
              onChange={(v) => updatePhysics({ type: v as PhysicsBodyType })}
            />
            <SelectControl
              label="Collider"
              value={physics.colliders}
              options={[
                { value: "cuboid", label: "Cuboid" },
                { value: "hull", label: "Convex Hull" },
                { value: "trimesh", label: "Trimesh" },
                { value: "ball", label: "Ball" },
              ]}
              onChange={(v) => updatePhysics({ colliders: v as PhysicsCollider })}
            />
            <Slider label="Restitution (Bounce)" value={physics.restitution} min={0} max={2} step={0.1} onChange={(v) => updatePhysics({ restitution: v })} />
            <Slider label="Friction" value={physics.friction} min={0} max={2} step={0.1} onChange={(v) => updatePhysics({ friction: v })} />
          </div>
        )}
      </AccordionSection>

      {/* ─── Export ─── */}
      <AccordionSection icon={FileCode} title="Export Options">
        <TextControl label="Component Name" value={exportSettings.componentName} onChange={(v) => updateExport({ componentName: v })} />
        <Toggle label="TypeScript" checked={exportSettings.useTypeScript} onChange={(v) => updateExport({ useTypeScript: v })} />
        <Toggle label="CSS Wrapper" checked={exportSettings.includeCssWrapper} onChange={(v) => updateExport({ includeCssWrapper: v })} />
        {exportSettings.includeCssWrapper && (
          <div className="sub-controls">
            <TextControl label="Wrapper Height" value={exportSettings.wrapperHeight} onChange={(v) => updateExport({ wrapperHeight: v })} />
          </div>
        )}
        <button className="upload-btn" style={{ marginTop: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", width: "100%" }} onClick={() => exportProjectAsZip(settings, fileName, geometry, gltf)}>
          <Download size={16} /> Download Project ZIP
        </button>
      </AccordionSection>
    </div>
  );
}
