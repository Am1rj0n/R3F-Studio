"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check, Download } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useStore } from "@/store/useStore";
import { generateCode } from "@/lib/codeGenerator";

export function CodeOutput() {
  const settings = useStore((s) => s.settings);
  const code = useMemo(() => generateCode(settings), [settings]);

  const [copied, setCopied] = useState(false);
  const [height, setHeight] = useState(300);
  const [isResizing, setIsResizing] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code", err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${settings.export.componentName}.${settings.export.useTypeScript ? "tsx" : "jsx"}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResizeStart = (e: React.MouseEvent) => {
    setIsResizing(true);
    e.preventDefault();
  };

  React.useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate new height based on window innerHeight and mouse position
      const newHeight = window.innerHeight - e.clientY;
      setHeight(Math.max(100, Math.min(newHeight, window.innerHeight - 100)));
    };

    const handleMouseUp = () => setIsResizing(false);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

  return (
    <div className="code-output-panel" style={{ height }}>
      <div
        className={`code-resizer ${isResizing ? "active" : ""}`}
        onMouseDown={handleResizeStart}
      />
      <div className="code-output-header">
        <h3>Generated React Code</h3>
        <div className="code-actions">
          <button className="btn btn-sm" onClick={handleDownload} title="Download File">
            <Download size={13} />
            Download
          </button>
          <button
            className={`btn btn-sm ${copied ? "btn-accent" : ""}`}
            onClick={handleCopy}
            title="Copy to Clipboard"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
      <div className="code-output-body">
        <SyntaxHighlighter
          language={settings.export.useTypeScript ? "tsx" : "jsx"}
          style={vscDarkPlus}
          customStyle={{ margin: 0, padding: "16px", background: "transparent", fontSize: "12px" }}
          wrapLines
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
