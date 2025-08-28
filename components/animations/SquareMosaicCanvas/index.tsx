"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/components/ui/ThemeProvider";

/**
 * SquareMosaicCanvas
 * 2D canvas that mimics the Hero's cube/point look: soft, layered squares drifting/falling.
 * Includes a bottom fade via CSS mask so the animation blends into the next section gradient.
 */
export default function SquareMosaicCanvas({ className = "" }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const { actualTheme } = useTheme();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const setSize = () => {
      width = wrapper.clientWidth;
      height = wrapper.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
    };

    setSize();
    const ro = new ResizeObserver(setSize);
    ro.observe(wrapper);

    type Box = {
      x: number;
      y: number;
      size: number;
      vy: number;
      vx: number;
      alpha: number;
      hueShift: number; // slight per-box tint variation
    };

    // Generate boxes with layered depths
    const targetDensity = Math.max(46, Math.floor(width / 20));
    const boxes: Box[] = [];
    const spawnBox = (spawnY: number) => {
      const size = 18 + Math.random() * 44; // range ~ Hero blocks
      const x = Math.random() * width;
      const y = spawnY;
      const vy = 0.12 + Math.random() * 0.35; // slow drift down
      const vx = (Math.random() - 0.5) * 0.06; // subtle horizontal drift
      const alpha = 0.06 + Math.random() * 0.14;
      const hueShift = (Math.random() - 0.5) * 12; // +/- 12deg
      boxes.push({ x, y, size, vy, vx, alpha, hueShift });
    };

    for (let i = 0; i < targetDensity; i++) spawnBox(Math.random() * height);

    const draw = () => {
      // gentle trail to soften movement
      ctx.fillStyle = actualTheme === "dark" ? "rgba(3,5,12,0.35)" : "rgba(240,244,255,0.35)";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        b.y += b.vy;
        b.x += b.vx;

        if (b.y - b.size > height + 10) {
          // recycle to top just above view
          boxes[i] = {
            ...b,
            x: Math.random() * width,
            y: -Math.random() * 80 - b.size,
            vx: (Math.random() - 0.5) * 0.08,
            vy: 0.12 + Math.random() * 0.35,
            alpha: 0.08 + Math.random() * 0.18,
          };
        }
        if (b.x < -b.size) b.x = width + b.size;
        if (b.x > width + b.size) b.x = -b.size;

        // palette tuned to Hero BinaryRain purple (#a78bfa)
        const baseHue = actualTheme === "dark" ? 262 : 260; // purple-ish
        const sat = actualTheme === "dark" ? 70 : 60;
        const light = actualTheme === "dark" ? 70 : 60;
        const fill = `hsla(${baseHue + b.hueShift}, ${sat}%, ${light}%, ${b.alpha})`;

        // soft square
        ctx.fillStyle = fill;
        ctx.fillRect(b.x - b.size / 2, b.y - b.size / 2, b.size, b.size);

        // subtle inner glow
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.size);
        g.addColorStop(0, `hsla(${baseHue + b.hueShift}, ${sat}%, ${Math.min(light + 15, 80)}%, ${b.alpha * 0.8})`);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [actualTheme]);

  // CSS mask: fade in from the top (so Hero extension shows), fully visible mid, fade out at bottom.
  const maskStyle: React.CSSProperties = {
    WebkitMaskImage:
      "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 6%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 95%)",
    maskImage:
      "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 6%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 95%)",
  };

  return (
    <div
      ref={wrapperRef}
      className={`pointer-events-none absolute inset-0 -z-20 ${className}`}
      style={maskStyle}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
