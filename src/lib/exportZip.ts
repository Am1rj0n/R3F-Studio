import JSZip from "jszip";
import { saveAs } from "file-saver";
import * as THREE from "three";
import { ModelSettings } from "@/types";

export async function exportProjectAsZip(
  settings: ModelSettings,
  fileName: string,
  geometry: THREE.BufferGeometry | null,
  gltf: any | null
) {
  const zip = new JSZip();
  
  // Basic sanitization for CSS/HTML injection
  const safeCss = (str: string) => str.replace(/</g, "").replace(/>/g, "").replace(/"/g, "").replace(/'/g, "").replace(/;/g, "");

  zip.file(
    "package.json",
    JSON.stringify(
      {
        name: "r3f-custom-project",
        version: "1.0.0",
        type: "module",
        scripts: {
          dev: "vite",
          build: "vite build",
          preview: "vite preview",
        },
        dependencies: {
          "@react-three/drei": "^9.103.0",
          "@react-three/fiber": "^8.16.0",
          "react": "^18.2.0",
          "react-dom": "^18.2.0",
          "three": "^0.164.0",
        },
        devDependencies: {
          "@vitejs/plugin-react": "^4.2.1",
          vite: "^5.2.0",
        },
      },
      null,
      2
    )
  );

  zip.file(
    "index.html",
    `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>R3F Export</title>
    <style>
      body, html { margin: 0; padding: 0; width: 100vw; height: 100vh; overflow: hidden; background: ${safeCss(settings.scene.backgroundColor)}; }
      #root { width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`
  );

  zip.file(
    "src/main.jsx",
    `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`
  );

  zip.file(
    "src/App.jsx",
    `import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'

export default function App() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={${Number(settings.lighting.ambientIntensity)}} color={${JSON.stringify(settings.lighting.ambientColor)}} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Environment preset={${JSON.stringify(settings.scene.environmentPreset === 'custom' ? 'city' : settings.scene.environmentPreset)}} background={${Boolean(settings.scene.showEnvironmentBackground)}} />
        <OrbitControls />
        
        {/* Replace with your loaded model */}
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color={${JSON.stringify(settings.material.color)}} 
            metalness={${Number(settings.material.metalness)}} 
            roughness={${Number(settings.material.roughness)}} 
          />
        </mesh>
      </Suspense>
    </Canvas>
  )
}`
  );

  const blob = await zip.generateAsync({ type: "blob" });
  saveAs(blob, "r3f-project.zip");
}
