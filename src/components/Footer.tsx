"use client";

import { FOOTER } from "@/lib/content";
import Reveal from "./Reveal";

/**
 * Minimal footer. Large wordmark, single hairline divider, and the
 * legal name (Turan Empire LLC) shown ONLY here, small, at the bottom.
 */
export default function Footer() {
  return (
    <footer className="border-t border-black">
      <div className="mx-auto max-w-content px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="text-[clamp(1.4rem,5.6vw,4.2rem)] font-semibold leading-none tracking-tightest">
            {FOOTER.wordmark}
          </p>
        </Reveal>

        <div className="mt-16 hairline" />

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-black/40">{FOOTER.copyright}</p>

          {FOOTER.links.length > 0 && (
            <div className="flex gap-6">
              {FOOTER.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="link-underline text-xs text-black/60 transition-colors hover:text-black"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
