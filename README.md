# R3F Studio

> A professional, browser-based 3D model viewer and React Three Fiber component generator — built for frontend developers who want to go further.

![R3F Studio](https://img.shields.io/badge/React_Three_Fiber-v8-blue?style=flat-square&logo=react)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## What is R3F Studio?

R3F Studio is a real-time 3D asset viewer and code generator powered by [React Three Fiber](https://docs.pmnd.rs/react-three-fiber). Drop in an OBJ, GLTF, or GLB file, configure it visually, and export a ready-to-use React component in seconds.

It's designed to be a top-tier tool for frontend developers who want to integrate 3D into their web projects without wrestling with raw Three.js.

---

## Features

### 🎨 Material System
- **Standard PBR Material** — control Color, Metalness, Roughness, Opacity, Emissive, Flat Shading, Side rendering
- **Custom Shader Material** — write raw GLSL vertex and fragment shaders applied live in the viewport
- **Texture Maps** — upload Color, Normal, Roughness, and Metalness maps *(Advanced Mode)*
- **Material Presets** — one-click Chrome, Gold, Matte, Glass, and more

### 📦 Model Support
- Drag & drop `.obj`, `.gltf`, and `.glb` files
- Auto-centering and bounding-box normalization on load
- Per-mesh material overrides for GLTF scenes

### 🌍 Environment
- 10 built-in HDRI presets (City, Sunset, Studio, Forest, Night…)
- Upload custom `.hdr` or `.exr` environment maps *(Advanced Mode)*

### 🎬 Animation
- Auto-rotate on X / Y / Z axis with speed control
- Float / bob effect with amplitude and speed
- Pulse scale effect

### 🕹️ Interaction Modes
- **Presentation** — limited polar/azimuth orbit with optional snap-back
- **Orbit** — full OrbitControls with zoom, pan, damping toggles
- **Drag** — three.js DragControls with axis locking
- **None** — locked static view

### 💡 Lighting
- Ambient, Spot, Point, and Directional lights — each fully configurable
- Per-light color, intensity, and position

### 🌫️ Scene
- Fog (color, near, far)
- Contact Shadows with opacity/blur controls
- Grid & Axes helpers
- Transparent or colored background

### 📸 Camera
- FOV, Near, Far, and 3-axis position controls

### ✨ Post-Processing
- Bloom (intensity, threshold, radius)
- Vignette
- Chromatic Aberration
- Film Grain (noise)
- Screen-Space Ambient Occlusion (SSAO)

### ⚛️ Physics Playground *(Advanced Mode)*
- Powered by `@react-three/rapier`
- Toggle rigid body physics with Dynamic or Fixed body types
- Colliders: Cuboid, Convex Hull, Trimesh, Ball
- Restitution (bounce) and Friction sliders

### 📊 Performance Profiler *(Advanced Mode)*
- Powered by `r3f-perf`
- Live overlay showing Draw Calls, Triangle Count, GPU Memory, Frame Time

### ♿ Accessibility
- `@react-three/a11y` integration — ARIA role, description, tab index, focus highlight

### 📤 Export
- **Code Export** — generate a live-updating React Three Fiber component
- **Project ZIP** — download a complete, ready-to-run Vite + R3F boilerplate with your scene settings baked in

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/Am1rj0n/R3F-Studio.git
cd R3F-Studio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Advanced Mode

Toggle **Advanced Mode** at the top of the settings panel to unlock:
- Texture map uploads (Color, Normal, Roughness, Metalness)
- Custom GLSL shader input
- HDR / EXR environment map upload
- Physics simulation
- Performance profiler overlay

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| 3D Engine | [React Three Fiber v8](https://docs.pmnd.rs/react-three-fiber) |
| Helpers | [@react-three/drei](https://github.com/pmndrs/drei) |
| Post-FX | [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) |
| Physics | [@react-three/rapier](https://github.com/pmndrs/react-three-rapier) |
| Perf | [r3f-perf](https://github.com/RenaudRohlinger/r3f-perf) |
| State | [Zustand](https://zustand-demo.pmnd.rs) |
| Icons | [Lucide React](https://lucide.dev) |
| Export | [JSZip](https://stuk.github.io/jszip) + [file-saver](https://github.com/eligrey/FileSaver.js) |
| Language | TypeScript (strict) |

---

## Project Structure

```
src/
├── app/              # Next.js app router (layout, page, icon, globals.css)
├── components/       # UI components (Navbar, SettingsPanel, PreviewCanvas…)
│   └── three/        # R3F-specific components (Lighting, PostFX, Fog…)
├── store/            # Zustand state store
├── types/            # TypeScript type definitions
└── lib/              # Utilities (defaults, exportZip, codeGenerator)
```

---

## License

MIT — free to use, fork, and build upon.

---

*Built with ❤️ using React Three Fiber.*
