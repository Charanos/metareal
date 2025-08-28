"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/components/ui/ThemeProvider";
import { useLanguage } from "@/components/ui";

export default function Problems() {
  const { actualTheme } = useTheme();
  const { dict } = useLanguage();

  const items = dict?.home?.problems?.items ?? [
    "AI initiatives stall due to unclear problem framing and data readiness.",
    "PoCs never reach production because ROI and KPI definitions are vague.",
    "Vendor lock-in and security concerns slow down decision-making.",
    "Teams lack guidance on practical, domain-specific generative AI use cases.",
  ];

  const title = dict?.home?.problems?.title ?? "Problems & Needs";

  return (
    <div className="relative py-12">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`text-2xl md:text-3xl font-semibold mb-6 ${
          actualTheme === "dark"
            ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-300 to-cyan-300"
            : "text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700"
        }`}
      >
        {title}
      </motion.h2>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((t, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
            className={`relative overflow-hidden rounded-xl border backdrop-blur-sm p-4 ${
              actualTheme === "dark"
                ? "border-white/10 bg-black/40 hover:bg-black/25 backdrop-blur-2xl"
                : "border-black/10 bg-white/60 hover:bg-white/70 backdrop-blur-2xl"
            }`}
          >
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
            <div className="relative flex items-start gap-3">
              <span
                className={`text-[10px] font-mono px-2 py-1 rounded-md mt-0.5 ${
                  actualTheme === "dark"
                    ? "text-blue-300 bg-blue-500/10 border border-blue-400/20"
                    : "text-blue-700 bg-blue-200/40 border border-blue-400/40"
                }`}
              >
                {i % 2 === 0 ? "01" : "10"}
              </span>
              <p
                className={
                  actualTheme === "dark" ? "text-gray-200" : "text-gray-700"
                }
              >
                {t}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
