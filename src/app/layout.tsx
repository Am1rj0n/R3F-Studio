import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "R3F Studio",
  description:
    "Upload OBJ files and generate interactive React Three Fiber components with live preview. Customize materials, animations, interactions, and more.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
