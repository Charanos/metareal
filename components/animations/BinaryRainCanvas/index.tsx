"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/components/ui/ThemeProvider";

/**
 * BinaryRainCanvas
 * Lightweight 2D canvas version of the binary rain that echoes the R3F BinaryRain aesthetics.
 * Used as a subtle section background to seamlessly continue the Hero visuals without another WebGL canvas.
 */
export default function BinaryRainCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parentRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const { actualTheme } = useTheme();

  useEffect(() => {
    const parent = parentRef.current;
    const canvas = canvasRef.current;
    if (!parent || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = parent.clientWidth;
    let height = parent.clientHeight;

    const setSize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Clear on resize
      ctx.clearRect(0, 0, width, height);
    };

    setSize();

    const ro = new ResizeObserver(() => setSize());
    ro.observe(parent);

    // Matrix-style binary columns
    const columnWidth = 16; // px
    const columns = Math.max(8, Math.ceil(width / columnWidth));
    const speeds = new Array(columns)
      .fill(0)
      .map(() => 0.6 + Math.random() * 0.8);
    const positions = new Array(columns)
      .fill(0)
      .map(() => -Math.random() * height);

    const glyphs = ["0", "1"];

    const fg = actualTheme === "dark" ? "#a78bfa" : "#5b21b6"; // purple
    const trail = actualTheme === "dark" ? "rgba(10,10,24,0.1)" : "rgba(230,235,255,0.12)";

    ctx.font = "14px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";
    ctx.textAlign = "center";

    const draw = () => {
      // Faded rectangle for trails
      ctx.fillStyle = trail;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < columns; i++) {
        const x = i * columnWidth + columnWidth / 2;
        const y = positions[i];

        // Head (brighter)
        ctx.fillStyle = fg;
        const char = glyphs[Math.random() > 0.5 ? 1 : 0];
        ctx.fillText(char, x, y);

        // Advance position
        positions[i] += speeds[i] * 8; // speed factor

        // Reset to top
        if (positions[i] > height + 20) {
          positions[i] = -Math.random() * height * 0.5;
          speeds[i] = 0.6 + Math.random() * 0.8;
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [actualTheme]);

  return (
    <div ref={parentRef} className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
