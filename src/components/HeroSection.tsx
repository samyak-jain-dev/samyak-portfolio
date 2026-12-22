"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

interface HeroSectionProps {
  onOpenAssistant: () => void;
}

export default function HeroSection({ onOpenAssistant }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState<string>(PROFILE.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplayedText(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
    } else {
      const nextLength = isDeleting ? displayedText.length - 1 : displayedText.length + 1;
      timeoutId = setTimeout(
        () => setDisplayedText(currentRole.slice(0, nextLength)),
        isDeleting ? 45 : 85
      );
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 px-5 sm:px-6 overflow-x-clip"
    >
      <div className="mx-auto max-w-5xl w-full">
        {/* Top Greeting Callout with Curved Arrow */}
        <div className="flex items-center justify-center lg:justify-start lg:pl-44 mb-4">
          <div className="relative inline-flex items-center gap-2 text-sm sm:text-base text-white/90">
            <svg
              width="76"
              height="48"
              viewBox="0 0 80 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="hidden sm:block -ml-16 -mb-8 text-white/75"
            >
              <path
                d="M74 10C48 6 24 18 14 42"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M10 32L14 43L24 38"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>
              Hello! I Am{" "}
              <span className="text-[#c07eff] font-medium">{PROFILE.name}</span>
            </span>
          </div>
        </div>

        {/* Main 2-Column Hero Row */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          {/* Left: Clean Monogram Emblem over Radial Purple Glow */}
          <div className="relative flex-shrink-0 w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full violet-hero-glow pointer-events-none"
            />
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1 bg-gradient-to-br from-[#c07eff] via-[#7f22fe] to-[#2c1250] shadow-violet-orb">
              <div
                aria-label={`${PROFILE.name} monogram`}
                className="relative w-full h-full rounded-full bg-gradient-to-br from-[#1d0c38] via-[#140826] to-[#0d051a] ring-2 ring-[#110720] flex flex-col items-center justify-center overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-full border border-purple-400/25"
                />
                <span className="font-display text-6xl sm:text-7xl font-bold tracking-tight bg-gradient-to-br from-white via-[#e9d5ff] to-[#c07eff] bg-clip-text text-transparent select-none">
                  {PROFILE.initials}
                </span>
                <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-purple-200/75">
                  {PROFILE.firstName}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Display Headline with Encircled Gradient Word */}
          <div className="text-center lg:text-left max-w-2xl">
            <p className="text-lg sm:text-xl text-white/85 font-normal mb-2">
              {PROFILE.taglinePrefix}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.15] text-white">
              {PROFILE.headlineBefore}{" "}
              <span className="relative inline-block px-2">
                <span className="bg-gradient-to-r from-[#7f22fe] via-[#c07eff] to-[#9b5cff] bg-clip-text text-transparent">
                  {PROFILE.headlineHighlight}
                </span>
                <svg
                  viewBox="0 0 180 78"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute -inset-x-2 -inset-y-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <ellipse
                    cx="90"
                    cy="39"
                    rx="84"
                    ry="30"
                    transform="rotate(-5 90 39)"
                    stroke="#ffffff"
                    strokeOpacity="0.82"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>{" "}
              {PROFILE.headlineAfter}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75">
              {PROFILE.headlineCaption}
            </p>
          </div>
        </div>

        {/* Lower Intro Block: Typing Role + Current Status + Bio */}
        <div className="mt-14 sm:mt-16 text-center lg:text-left max-w-3xl mx-auto lg:mx-0">
          <p className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white min-h-[1.3em]">
            <span>{/^[AEIOUaeiou]/.test(PROFILE.typingRoles[roleIndex]) ? "I'm an " : "I'm a "}</span>
            <span className="text-white">{displayedText}</span>
            <span aria-hidden="true" className="typing-caret text-[#c07eff] ml-0.5">
              |
            </span>
          </p>

          <p className="mt-4 text-base sm:text-lg text-white/85 flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span>{PROFILE.currentLinePrefix}</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#60a5fa]">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              {PROFILE.currentLineHighlight}
            </span>
          </p>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/75 max-w-2xl mx-auto lg:mx-0">
            {PROFILE.bio}
          </p>

          {/* Direct Action Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7f22fe] hover:bg-[#6d18e3] active:bg-[#5c12c4] px-6 min-h-[46px] text-sm sm:text-base font-medium text-white transition-colors"
            >
              <span>View Live Websites</span>
            </a>
            <a
              href={PROFILE.githubAccounts[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-400/40 bg-white/5 hover:bg-white/10 hover:border-[#c07eff] px-5 min-h-[46px] text-sm sm:text-base font-medium text-white transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub (@samyak-jain-dev)</span>
            </a>
            <a
              href="/resume"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#c07eff] px-5 min-h-[46px] text-sm sm:text-base font-medium text-white transition-colors"
            >
              <span>Resume (PDF)</span>
            </a>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-purple-950/40 hover:bg-purple-900/50 hover:border-purple-400/60 px-5 min-h-[46px] text-sm sm:text-base font-medium text-purple-200 hover:text-white transition-colors"
            >
              <span>Ask AI About My Work</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
