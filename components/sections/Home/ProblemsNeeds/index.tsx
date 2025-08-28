"use client";

import { useTheme } from "@/components/ui/ThemeProvider";
import Problems from "./Problems";
import SolutionBenefits from "./SolutionBenefits";
import SquareMosaicCanvas from "@/components/animations/SquareMosaicCanvas";

export default function ProblemsNeeds() {
  const { actualTheme } = useTheme();

  return (
    <section
      className={`relative w-full py-24 ${
        actualTheme === "dark"
          ? "bg-gradient-to-b from-transparent via-blue-950/40 to-purple-950/50"
          : "bg-gradient-to-b from-transparent via-indigo-50/80 to-purple-50/80"
      }`}
    >
      {/* Cube-like mosaic background (2D canvas, lightweight) */}
      <SquareMosaicCanvas
        className={actualTheme === "dark" ? "opacity-40" : "opacity-35"}
      />

      {/* Gradient overlay matching Hero section */}
      <div
        className={`pointer-events-none absolute inset-0 z-0 ${
          actualTheme === "dark"
            ? "bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.75)_40%,rgba(0,0,0,0.6)_65%,rgba(0,0,0,0.4)_85%,rgba(0,0,0,0.1)_100%)]"
            : "bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.99)_0%,rgba(255,255,255,0.97)_25%,rgba(255,255,255,0.93)_45%,rgba(255,255,255,0.85)_65%,rgba(255,255,255,0.7)_85%,rgba(255,255,255,0.4)_95%,transparent_100%)]"
        }`}
      />

      {/* Top fade to match Hero's bottom fade */}
      <div
        className={`pointer-events-none absolute top-0 left-0 right-0 h-32 ${
          actualTheme === "dark"
            ? "bg-gradient-to-b from-black/70 to-transparent"
            : "bg-gradient-to-b from-white/70 to-transparent"
        }`}
      />

      {/* Bottom fade to match Hero's fade style */}
      <div
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-32 ${
          actualTheme === "dark"
            ? "bg-gradient-to-t from-black/70 to-transparent"
            : "bg-gradient-to-t from-white/70 to-transparent"
        }`}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <Problems />
        <div className="h-8" />
        <SolutionBenefits />
      </div>
    </section>
  );
}
