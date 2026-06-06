"use client";

import React from "react";
import { RotateCcw, FileCode } from "lucide-react";
import { useStore } from "@/store/useStore";

export function Navbar() {
  const resetSettings = useStore((s) => s.resetSettings);
  const clearGeometry = useStore((s) => s.clearGeometry);
  const fileName = useStore((s) => s.fileName);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-brand-text">R3F Studio</span>
        {fileName && (
          <div className="file-chip">
            {fileName}
            <button onClick={clearGeometry} title="Remove model">
              ✕
            </button>
          </div>
        )}
      </div>
      <div className="navbar-actions">
        <button
          className="btn btn-sm"
          onClick={() => {
            resetSettings();
          }}
          title="Reset all settings"
        >
          <RotateCcw size={13} />
          Reset
        </button>
        <a
          className="btn-icon"
          href="https://github.com/Am1rj0n/R3F-Studio"
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
        >
          <FileCode size={18} />
        </a>
      </div>
    </nav>
  );
}
