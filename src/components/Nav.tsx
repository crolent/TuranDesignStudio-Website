"use client";

import { useEffect, useState } from "react";
import { NAV, BRAND } from "@/lib/content";

/**
 * Sticky minimal nav. Transparent at the top of the page,
 * becomes solid white with a hairline bottom border once scrolled.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-white border-b border-black/100"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-content items-center justify-between px-6 md:px-10"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="text-sm font-medium tracking-tight md:text-base"
        >
          {BRAND.name}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline text-sm text-black/70 transition-colors hover:text-black"
            >
              {link.label}
            </a>
          ))}
          <a
            href={NAV.cta.href}
            className="group relative overflow-hidden border border-black bg-black px-5 py-2 text-sm text-white transition-colors duration-300 hover:bg-white hover:text-black"
          >
            {NAV.cta.label}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-black transition-transform duration-300 ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-black transition-transform duration-300 ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-black/10 bg-white md:hidden transition-[max-height] duration-500 ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-2 px-6 py-4">
          {NAV.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-base text-black/80"
            >
              {link.label}
            </a>
          ))}
          <a
            href={NAV.cta.href}
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-block border border-black bg-black px-5 py-3 text-center text-sm text-white"
          >
            {NAV.cta.label}
          </a>
        </div>
      </div>
    </header>
  );
}
