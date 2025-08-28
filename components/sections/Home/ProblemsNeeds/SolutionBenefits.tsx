"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/components/ui/ThemeProvider";
import { useLanguage } from "@/components/ui";

export default function SolutionBenefits() {
  const { actualTheme } = useTheme();
  const { dict } = useLanguage();

  const items = dict?.home?.solution?.benefits ?? [
    "Rapid prototyping with measurable KPIs within weeks.",
    "Secure, flexible deployment: cloud or on-prem with privacy by design.",
    "Domain-tailored LLM patterns, prompt flows, and evaluation loops.",
    "From discovery to production: hands-on guidance end-to-end.",
  ];

  const title = dict?.home?.solution?.title ?? "MetaReal Solution & Benefits";

  return (
    <div className="relative py-12">
      <motion.h3
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`text-xl md:text-2xl font-semibold mb-4 ${
          actualTheme === "dark"
            ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-blue-300"
            : "text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 via-purple-700 to-blue-700"
        }`}
      >
        {title}
      </motion.h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
            whileHover={{ scale: 1.02 }}
            className={`relative overflow-hidden rounded-xl border p-4 backdrop-blur-sm ${
              actualTheme === "dark"
                ? "border-white/10 bg-gradient-to-br from-white/5 to-white/0 hover:from-white/10"
                : "border-black/10 bg-gradient-to-br from-white/70 to-white/40 hover:from-white/80"
            }`}
          >
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-purple-500/10 to-blue-500/10" />
            <div className="relative">
              <div
                className={`w-8 h-8 rounded-md mb-3 flex items-center justify-center ${
                  actualTheme === "dark" ? "bg-blue-400/20" : "bg-blue-600/10"
                }`}
              >
                <span
                  className={
                    actualTheme === "dark" ? "text-blue-300" : "text-blue-700"
                  }
                >
                  {i + 1}
                </span>
              </div>
              <p
                className={
                  actualTheme === "dark" ? "text-gray-200" : "text-gray-700"
                }
              >
                {t}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
