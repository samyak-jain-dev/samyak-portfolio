"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenAssistant: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Participation", href: "#participation" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Resume", href: "/resume" },
] as const;

export default function Navbar({ onOpenAssistant }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#110720]/85 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center gap-2 min-h-[44px] text-white hover:text-purple-300 transition-colors"
          aria-label={`${PROFILE.name} Home`}
        >
          {/* Handwritten-style signature wordmark matching the Figma template header */}
          <svg
            width="116"
            height="34"
            viewBox="0 0 140 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-8 w-auto"
          >
            <path
              d="M22 10C15 8 8 12 10 17C12 22 25 21 24 28C23 34 12 34 7 30"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M32 27C35 20 40 20 41 25C41.5 27.5 38 29 35 28.5C38 27 42 23 43 21L42 28C45 25 48 21 50 22C51 22.5 50 27 51 28C53 26 56 21 58 22C59.5 22.8 59 27.5 61 28C64 28 67 24 69 21C69 26 70 28 73 27.5C75.5 27 78 23 80 21C79.5 26 78 33 74 35C71 36.5 72 31 77 28C81 26 85 22 88 21C86 24 85 28 89 28C92 28 96 23 99 12L96 28M98 22L106 18M98 23L106 28"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="115" cy="26" r="2.2" fill="#c07eff" />
          </svg>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal text-white/85 hover:text-[#c07eff] transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenAssistant}
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/50 bg-purple-950/50 px-4 min-h-[38px] text-sm font-medium text-purple-200 hover:border-[#c07eff] hover:bg-purple-900/60 hover:text-white transition-colors"
          >
            <span>Ask AI</span>
          </button>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenAssistant}
            className="inline-flex items-center justify-center rounded-full border border-purple-400/50 bg-purple-950/60 px-3.5 min-h-[44px] text-sm font-medium text-purple-200 hover:border-[#c07eff] hover:text-white transition-colors"
          >
            Ask AI
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path d="M6 6L18 18M18 6L6 18" />
              ) : (
                <path d="M4 7H20M4 12H20M4 17H20" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#110720]/95 backdrop-blur-lg px-5 py-4"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center min-h-[44px] px-3 rounded-lg text-base text-white/90 hover:bg-purple-950/60 hover:text-[#c07eff] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
