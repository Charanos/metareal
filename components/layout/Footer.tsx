"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/ui";

export default function Footer() {
  const { dict } = useLanguage();
  const FOOTER_LINKS = [
    {
      title: dict.footer.company,
      links: [
        { href: "#about", label: dict.nav.about },
        { href: "#team", label: dict.nav.team },
        { href: "#webinars", label: dict.nav.webinars },
      ],
    },
    {
      title: dict.footer.services,
      links: [
        { href: "#services", label: dict.footer.serviceConsulting },
        { href: "#services", label: dict.footer.serviceCustomAI },
        { href: "#services", label: dict.footer.servicePrototyping },
      ],
    },
    {
      title: dict.footer.resources,
      links: [
        { href: "#", label: dict.footer.docs },
        { href: "#", label: dict.footer.blog },
        { href: "#contact", label: dict.nav.contact },
      ],
    },
  ];

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-neutral-200/60 dark:border-neutral-800/60 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/30 transition-colors duration-700">
      {/* Radial overlay for subtle vignette that matches Hero */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0.35)_40%,transparent_90%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.4)_30%,rgba(0,0,0,0.2)_60%,transparent_100%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Image src="/globe.svg" alt="MetaReal" width={26} height={26} />
              <span className="font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                MetaReal
              </span>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xs">
              {dict.footer.blurb}
            </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-200/60 dark:border-neutral-800/60 pt-6">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} MetaReal. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <Link
              href="#"
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href="#"
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              {dict.footer.terms}
            </Link>
            <Link
              href="#contact"
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              {dict.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
