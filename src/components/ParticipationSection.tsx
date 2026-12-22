import { PARTICIPATIONS, type ParticipationItem } from "@/data/portfolio";

function ParticipationIcon({ type }: { type: ParticipationItem["iconType"] }) {
  switch (type) {
    case "graph":
      return (
        <svg viewBox="0 0 88 88" fill="none" className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="gGraph" x1="8" y1="8" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c07eff" />
              <stop offset="1" stopColor="#5b21b6" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="76" height="76" rx="20" fill="url(#gGraph)" fillOpacity="0.18" stroke="#8200da" strokeOpacity="0.55" />
          <path d="M26 58L44 26L62 58" stroke="#c07eff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M26 58H62" stroke="#9b5cff" strokeWidth="2" strokeDasharray="3 4" />
          <circle cx="44" cy="26" r="7" fill="#7f22fe" stroke="#e9d5ff" strokeWidth="2" />
          <circle cx="26" cy="58" r="6.5" fill="#2c1250" stroke="#c07eff" strokeWidth="2" />
          <circle cx="62" cy="58" r="6.5" fill="#2c1250" stroke="#c07eff" strokeWidth="2" />
        </svg>
      );
    case "heritage":
      return (
        <svg viewBox="0 0 88 88" fill="none" className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="gHeritage" x1="8" y1="8" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fbbf24" />
              <stop offset="1" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="76" height="76" rx="20" fill="url(#gHeritage)" fillOpacity="0.18" stroke="#a855f7" strokeOpacity="0.55" />
          <path d="M44 20C34 20 26 28 26 38C26 51 44 67 44 67C44 67 62 51 62 38C62 28 54 20 44 20Z" fill="#2c1250" stroke="#e9d5ff" strokeWidth="2" />
          <circle cx="44" cy="38" r="6.5" fill="#c07eff" />
          <path d="M22 66H66" stroke="#c07eff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "sugar":
      return (
        <svg viewBox="0 0 88 88" fill="none" className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="gSugar" x1="8" y1="8" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38bdf8" />
              <stop offset="1" stopColor="#7f22fe" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="76" height="76" rx="20" fill="url(#gSugar)" fillOpacity="0.18" stroke="#7f22fe" strokeOpacity="0.55" />
          <rect x="22" y="25" width="20" height="20" rx="5" fill="#7f22fe" stroke="#e9d5ff" strokeWidth="1.8" />
          <rect x="46" y="25" width="20" height="20" rx="5" fill="#2c1250" stroke="#c07eff" strokeWidth="1.8" />
          <rect x="34" y="45" width="20" height="20" rx="5" fill="#2c1250" stroke="#38bdf8" strokeWidth="1.8" />
        </svg>
      );
    case "opensource":
      return (
        <svg viewBox="0 0 88 88" fill="none" className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="gOss" x1="8" y1="8" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34d399" />
              <stop offset="1" stopColor="#7f22fe" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="76" height="76" rx="20" fill="url(#gOss)" fillOpacity="0.18" stroke="#8200da" strokeOpacity="0.55" />
          <path d="M32 30V58M32 44C32 38 56 38 56 30M56 30V58" stroke="#e9d5ff" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="27" r="5" fill="#c07eff" />
          <circle cx="56" cy="27" r="5" fill="#34d399" />
          <circle cx="32" cy="61" r="5" fill="#7f22fe" />
          <circle cx="56" cy="61" r="5" fill="#c07eff" />
        </svg>
      );
  }
}

export default function ParticipationSection() {
  return (
    <section id="participation" className="relative py-20 sm:py-24 px-5 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[380px] violet-section-glow"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="text-center lg:text-left mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Hackathons &amp; Open-Source Participation
          </h2>
          <p className="mt-3 text-base text-white/75 max-w-2xl mx-auto lg:mx-0">
            Real competitions, collaborative engineering builds, and open-source communities I actively participate in.
          </p>
        </div>

        {/* 2x2 Gradient Card Grid matching Ibrahim Memon's Work Experience block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PARTICIPATIONS.map((item) => (
            <article
              key={item.id}
              className="experience-card-bg border-t-4 border-[#693B93] border-x border-b border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5 transition-all duration-300 hover:shadow-violet-card hover:border-t-[#c07eff]"
            >
              <ParticipationIcon type={item.iconType} />

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#d9b3ff] bg-purple-900/60 border border-purple-500/30 rounded-md px-2.5 py-0.5">
                    {item.category}
                  </span>
                  <span className="text-xs text-white/70">{item.organization}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.summary}
                </p>

                <div className="mt-4">
                  <a
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-[#2C1250]/80 hover:bg-[#3f1a70] hover:border-[#c07eff] px-4 min-h-[40px] text-xs font-semibold uppercase tracking-wider text-purple-100 transition-colors"
                  >
                    <span>{item.isExternal ? "View Contribution" : `Inspect ${item.projectBuilt}`}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
