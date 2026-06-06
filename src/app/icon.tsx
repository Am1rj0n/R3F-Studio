import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          borderRadius: "12px",
        }}
      >
        {/* Bloom glow layer */}
        <div
          style={{
            position: "absolute",
            color: "transparent",
            fontSize: "32px",
            fontWeight: "900",
            fontFamily: "system-ui, sans-serif",
            letterSpacing: "-2px",
            textShadow:
              "0 0 6px rgba(255,255,255,0.9), 0 0 12px rgba(0,220,255,0.8), 0 0 24px rgba(0,150,255,0.6), 0 0 40px rgba(0,100,200,0.4)",
          }}
        >
          R3F
        </div>
        {/* Chrome foreground text */}
        <div
          style={{
            color: "#111",
            fontSize: "32px",
            fontWeight: "900",
            fontFamily: "system-ui, sans-serif",
            letterSpacing: "-2px",
            WebkitTextStroke: "1.5px #e0e0e0",
            textShadow: "0 1px 1px rgba(255,255,255,0.3)",
          }}
        >
          R3F
        </div>
      </div>
    ),
    { ...size }
  );
}
