"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/components/ui";
import { useTheme } from "@/components/ui/ThemeProvider";
import ParticleSystem from "@/components/animations/ParticleSystem";
import { MagneticButton } from "@/components/ui/Button/MagneticButton";

// Main Hero Component
export default function Hero() {
  const { actualTheme } = useTheme();
  const [isLoaded, setIsLoaded] = useState(false);
  const { dict, lang } = useLanguage();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      className={`relative min-h-screen w-full transition-all duration-1000 ${
        actualTheme === "dark"
          ? "bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/30"
          : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
      }`}
    >
      {/* Particle Background extended below for seamless transition */}
      <ParticleSystem extendBelow={280} masked={true} />

      {/* Enhanced gradient overlay with stronger light mode */}
      <div
        className={`absolute inset-0 ${
          actualTheme === "dark"
            ? "bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_25%,rgba(0,0,0,0.98)_45%,rgba(0,0,0,0.9)_65%,rgba(0,0,0,0.8)_85%,rgba(0,0,0,0.6)_95%,rgba(0,0,0,0.2)_100%)]"
            : "bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_25%,rgba(255,255,255,0.98)_45%,rgba(255,255,255,0.9)_65%,rgba(255,255,255,0.8)_85%,rgba(255,255,255,0.6)_95%,transparent_100%)]"
        }`}
      />

      {/* Subtle bottom fade */}
      <div
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-32 ${
          actualTheme === "dark"
            ? "bg-gradient-to-t from-black/70 to-transparent"
            : "bg-gradient-to-t from-white/70 to-transparent"
        }`}
      />

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center text-center min-h-screen lg:px-20 px-6">
        <div
          className={`transform transition-all duration-1000 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {/* Main Heading */}
          <div className="my-6">
            <div className="mb-10 inline-flex items-center gap-3 px-4 py-1 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10">
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-orange-400 animate-pulse"></div>
              <h3
                className={`text-xs leading-loose lowercase tracking-wide ${
                  actualTheme === "dark" ? "text-gray-200" : "text-gray-700"
                } drop-shadow-sm`}
              >
                {dict.hero.badge}
              </h3>
            </div>
            <h1
              className={`text-5xl sm:text-6xl font-bold leading-none mb-3 ${
                actualTheme === "dark"
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400"
                  : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"
              } drop-shadow-lg`}
            >
              MetaReal
              <span
                className={`text-2xl sm:text-3xl font-light ${
                  actualTheme === "dark" ? "text-gray-200" : "text-gray-700"
                } drop-shadow-md`}
              >
                {" "}
                {dict.hero.titleSuffix}
              </span>
            </h1>

            <p
              className={`text-md uppercase leading-loose tracking-wider ${
                actualTheme === "dark" ? "text-gray-200" : "text-gray-700"
              } drop-shadow-sm`}
            >
              {dict.hero.subtitle}
            </p>
          </div>

          {/* Subtitle */}
          <div className="my-8 max-w-4xl">
            <p
              className={`text-lg leading-relaxed ${
                actualTheme === "dark" ? "text-gray-200" : "text-gray-700"
              } drop-shadow-sm`}
            >
              {dict.hero.introPrefix}
              <span
                className={`font-semibold ${
                  actualTheme === "dark" ? "text-blue-400" : "text-blue-600"
                }`}
              >
                2,000
              </span>
              {lang === "ja" ? "" : " "}
              {dict.hero.labelIndustries}
              {dict.hero.connectorAnd}
              <span
                className={`font-semibold ${
                  actualTheme === "dark" ? "text-purple-400" : "text-purple-600"
                }`}
              >
                6,000
              </span>
              {lang === "ja" ? "" : " "}
              {dict.hero.labelCompanies}
              {dict.hero.introSuffix}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="mb-10">
            <div className="flex flex-col items-center justify-center sm:flex-row gap-4 mb-4">
              <MagneticButton
                variant="primary"
                onClick={() => console.log("Request for Materials clicked")}
                className="text-base px-8 py-2 font-medium"
              >
                {dict.hero.ctaPrimary}
              </MagneticButton>
              <MagneticButton
                variant="outline"
                onClick={() => console.log("Inquiries clicked")}
                className="text-base px-8 py-2 font-medium border-2"
              >
                {dict.hero.ctaSecondary}
              </MagneticButton>
            </div>
          </div>

          {/* Stats/Features */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg lg:max-w-2xl">
            {[
              { label: "Industries Served", value: "2,000+" },
              { label: "Companies Empowered", value: "6,000+" },
            ].map((stat, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
                  actualTheme === "dark"
                    ? "bg-black/20 border-white/20 hover:bg-black/30"
                    : "bg-white/60 border-white/40 hover:bg-white/70"
                }`}
              >
                <div
                  className={`text-xl lg:text-2xl font-bold mb-1 ${
                    actualTheme === "dark" ? "text-blue-400" : "text-blue-600"
                  }`}
                >
                  {stat.value}
                </div>
                <div
                  className={`text-xs lg:text-sm ${
                    actualTheme === "dark" ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute z-40 bottom-8 left-1/2 transform -translate-x-1/2">
        <div
          className={`w-6 h-10 border-2 rounded-full flex justify-center ${
            actualTheme === "dark" ? "border-white/40" : "border-gray-500"
          }`}
        >
          <div
            className={`w-1 h-3 rounded-full mt-2 animate-bounce ${
              actualTheme === "dark" ? "bg-white/60" : "bg-gray-500"
            }`}
          />
        </div>
      </div>
    </section>
  );
}
