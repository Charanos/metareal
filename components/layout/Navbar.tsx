"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Button,
  ThemeToggle,
  LanguageToggle,
  useLanguage,
} from "@/components/ui";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { dict } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.documentElement.classList.add("overflow-hidden");
    else document.documentElement.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div
        className={cn(
          "transition-all duration-300",
          scrolled ? "mt-6" : "mt-0"
        )}
      >
        <div
          className={cn(
            "mx-auto grid grid-cols-3 items-center gap-4",
            scrolled
              ? "max-w-6xl rounded-2xl border px-4 py-2 shadow-lg backdrop-blur-md bg-white/70 dark:bg-neutral-900/60 border-neutral-200/60 dark:border-neutral-800/60 ring-1 ring-black/5 dark:ring-white/10"
              : "max-w-7xl px-4 md:px-6 py-8"
          )}
        >
          {/* Left: Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 justify-self-start"
            aria-label="MetaReal Home"
          >
            <Image
              src="/globe.svg"
              alt="MetaReal"
              width={28}
              height={28}
              priority
            />
            <span className="font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              MetaReal
            </span>
          </Link>

          {/* Center: Links */}
          <ul className="hidden md:flex items-center justify-center gap-6 text-sm font-medium justify-self-center col-start-2">
            {[
              { href: "#about", label: dict.nav.about },
              { href: "#services", label: dict.nav.services },
              { href: "#webinars", label: dict.nav.webinars },
              { href: "#team", label: dict.nav.team },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-neutral-600 font-nunito hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: Theme + CTA */}
          <div className="hidden md:flex items-center gap-3 justify-self-end col-start-3">
            <LanguageToggle />
            <ThemeToggle />
            <Link href="#contact" className="shrink-0">
              <Button size="sm" variant="primary">
                {dict.nav.contact}
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            aria-label="Toggle menu"
            className="md:hidden rounded-md p-2 text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 justify-self-end col-start-3"
            onClick={() => setOpen((s) => !s)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-[max-height] duration-300",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="mx-3 rounded-2xl border border-neutral-200/60 dark:border-neutral-800/60 bg-white/80 dark:bg-neutral-900/70 backdrop-blur-md shadow-lg">
          <div className="px-4 py-3 flex items-center justify-between">
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {dict.nav.menu}
            </span>
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
              <Link href="#contact">
                <Button size="sm" variant="primary">
                  {dict.nav.contact}
                </Button>
              </Link>
            </div>
          </div>
          <ul className="px-2 pb-3 pt-0 grid gap-1">
            {[
              { href: "#services", label: dict.nav.services },
              { href: "#team", label: dict.nav.team },
              { href: "#webinars", label: dict.nav.webinars },
              { href: "#about", label: dict.nav.about },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
