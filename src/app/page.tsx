"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { SettingsPanel } from "@/components/SettingsPanel";
import { PreviewCanvas } from "@/components/PreviewCanvas";
import { UploadZone } from "@/components/UploadZone";
import { CodeOutput } from "@/components/CodeOutput";
import { useStore } from "@/store/useStore";

export default function Home() {
  const geometry = useStore((s) => s.geometry);

  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-content">
        {geometry && <SettingsPanel />}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div className="preview-area" style={{ flex: 1 }}>
            {geometry ? <PreviewCanvas /> : <UploadZone />}
          </div>
          {geometry && <CodeOutput />}
        </div>
      </div>
    </div>
  );
}
