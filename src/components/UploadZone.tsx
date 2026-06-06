"use client";

import React, { useCallback, useRef, useState } from "react";
import { Upload, Box } from "lucide-react";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";
import { useStore } from "@/store/useStore";
import { saveToHistory, getHistory, HistoryItem, deleteFromHistory } from "@/lib/history";
import { Clock, Trash2 } from "lucide-react";

export function UploadZone() {
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const setGeometry = useStore((s) => s.setGeometry);
  const setGltf = useStore((s) => s.setGltf);

  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);

  const loadHistory = useCallback(async () => {
    const items = await getHistory();
    setHistoryItems(items);
  }, []);

  React.useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const processGeometry = useCallback((text: string, name: string, save = false) => {
    const loader = new OBJLoader();
    const group = loader.parse(text);

    let geometry: THREE.BufferGeometry | null = null;
    let vertexCount = 0;
    let faceCount = 0;

    group.traverse((child) => {
      if (child instanceof THREE.Mesh && child.geometry) {
        if (!geometry) {
          geometry = child.geometry as THREE.BufferGeometry;
          geometry.computeVertexNormals();
          geometry.center();

          /* Normalize size so it fits in view */
          geometry.computeBoundingBox();
          const box = geometry.boundingBox!;
          const size = new THREE.Vector3();
          box.getSize(size);
          const maxDim = Math.max(size.x, size.y, size.z);
          if (maxDim > 0) {
            const scaleFactor = 3 / maxDim;
            geometry.scale(scaleFactor, scaleFactor, scaleFactor);
          }

          const posAttr = geometry.getAttribute("position");
          vertexCount = posAttr ? posAttr.count : 0;
          const indexAttr = geometry.getIndex();
          faceCount = indexAttr
            ? indexAttr.count / 3
            : vertexCount / 3;
        }
      }
    });

    if (geometry) {
      setGeometry(geometry, name, vertexCount, Math.floor(faceCount));
      if (save) {
        saveToHistory({
          name,
          objData: text,
          vertexCount,
          faceCount: Math.floor(faceCount),
        }).then(() => loadHistory());
      }
    }
  }, [setGeometry, loadHistory]);

  const parseOBJ = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        processGeometry(text, file.name, true);
      };
      reader.readAsText(file);
    },
    [processGeometry]
  );

  const parseGLTF = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      const loader = new GLTFLoader();
      loader.load(url, (gltf) => {
        let vertexCount = 0;
        let faceCount = 0;
        
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.geometry) {
            const geo = child.geometry as THREE.BufferGeometry;
            if (!geo.boundingBox) geo.computeBoundingBox();
            const posAttr = geo.getAttribute("position");
            const vc = posAttr ? posAttr.count : 0;
            vertexCount += vc;
            const indexAttr = geo.getIndex();
            faceCount += indexAttr ? indexAttr.count / 3 : vc / 3;
          }
        });

        // Normalize size
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        if (maxDim > 0) {
          const scaleFactor = 3 / maxDim;
          gltf.scene.scale.set(scaleFactor, scaleFactor, scaleFactor);
        }
        
        // Center
        const center = new THREE.Vector3();
        box.getCenter(center);
        gltf.scene.position.sub(center.multiplyScalar(scaleFactor));

        setGltf(gltf.scene, file.name, vertexCount, Math.floor(faceCount));
        URL.revokeObjectURL(url);
      });
    },
    [setGltf]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) {
        const name = file.name.toLowerCase();
        if (name.endsWith(".obj")) parseOBJ(file);
        else if (name.endsWith(".gltf") || name.endsWith(".glb")) parseGLTF(file);
      }
    },
    [parseOBJ, parseGLTF]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const name = file.name.toLowerCase();
        if (name.endsWith(".obj")) parseOBJ(file);
        else if (name.endsWith(".gltf") || name.endsWith(".glb")) parseGLTF(file);
      }
    },
    [parseOBJ, parseGLTF]
  );

  const loadSample = useCallback(() => {
    /* Create a simple torus knot as a sample */
    const geo = new THREE.TorusKnotGeometry(1.2, 0.4, 128, 32);
    geo.computeVertexNormals();
    const posAttr = geo.getAttribute("position");
    const indexAttr = geo.getIndex();
    const verts = posAttr ? posAttr.count : 0;
    const faces = indexAttr ? indexAttr.count / 3 : verts / 3;
    setGeometry(geo, "sample_torusknot.obj", verts, Math.floor(faces));
  }, [setGeometry]);

  return (
    <div
      className={`upload-zone ${dragging ? "dragging" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <div className="upload-icon-area">
        {dragging ? <Box className="upload-icon" /> : <Upload className="upload-icon" />}
      </div>
      <h2>Drop your .obj, .glb, or .gltf file here</h2>
      <p>Upload a 3D model to generate a React Three Fiber component with live preview</p>
      <button className="upload-btn" onClick={() => fileInputRef.current?.click()}>
        Browse Files
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".obj,.gltf,.glb"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
      <span className="upload-divider">or</span>
      <button className="sample-btn" onClick={loadSample}>
        Try a Sample Model
      </button>

      {historyItems.length > 0 && (
        <div className="history-section" style={{ marginTop: "32px", width: "100%", maxWidth: "500px" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Clock size={14} /> See past models
          </h3>
          <div className="history-list" style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "200px", overflowY: "auto", paddingRight: "8px" }}>
            {historyItems.map((item) => (
              <div key={item.id} className="history-item" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", background: "var(--bg-panel)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-color)" }}>
                <div 
                  style={{ flex: 1, cursor: "pointer" }}
                  onClick={() => processGeometry(item.objData, item.name, false)}
                >
                  <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)" }}>{item.name}</div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px", display: "flex", gap: "10px" }}>
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                    <span>{item.vertexCount.toLocaleString()} verts</span>
                  </div>
                </div>
                <button 
                  className="btn-icon" 
                  onClick={async (e) => {
                    e.stopPropagation();
                    await deleteFromHistory(item.id);
                    loadHistory();
                  }}
                  title="Delete from history"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
