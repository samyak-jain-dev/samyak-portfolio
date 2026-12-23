"use client";

import { useState } from "react";
import { PROFILE, SKILL_CATEGORIES, SKILLS, type SkillItem } from "@/data/portfolio";

type SkillCategoryFilter = (typeof SKILL_CATEGORIES)[number];

const ORBIT_ROW_1 = SKILLS.filter((s) => s.inOrbit && s.orbitRow === 1);
const ORBIT_ROW_2 = SKILLS.filter((s) => s.inOrbit && s.orbitRow === 2);
const CORE_SKILLS = SKILLS.filter((s) => s.tier === "core");
const SUPPORTING_SKILLS = SKILLS.filter((s) => s.tier === "supporting");
const SUPPORTING_CATEGORIES = SKILL_CATEGORIES.filter(
  (cat) => cat === "All" || SUPPORTING_SKILLS.some((s) => s.category === cat)
);

const ROW_1_X = [135, 245, 355, 465, 575, 685];
const ROW_2_X = [160, 260, 360, 460, 560, 660];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryFilter>("All");
  const [activeOrbitSkill, setActiveOrbitSkill] = useState<SkillItem | null>(null);

  const filteredSupporting =
    selectedCategory === "All"
      ? SUPPORTING_SKILLS
      : SUPPORTING_SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24 px-5 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-white">
            Building modern software with a{" "}
            <span className="text-[#c07eff]">full-stack &amp; AI toolkit</span>{" "}
            designed to ship accessible products
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75">
            My core production stack up front, followed by the supporting libraries and APIs used across live builds and hackathons.
          </p>
        </div>

        {/* Iconic Converging Lines & Glowing Purple Orbital Hub */}
        <div className="mt-12 relative mx-auto max-w-4xl">
          <div className="w-full overflow-hidden">
            <svg
              viewBox="0 0 820 430"
              className="w-full h-auto"
              role="img"
              aria-label="Samyak Jain core skills hub connecting Python, JavaScript, Next.js, React, FastAPI, PostgreSQL, Gemini AI, Three.js, and Docker into a central orbital emblem"
            >
              <defs>
                <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#9333ea" stopOpacity="0.85" />
                  <stop offset="45%" stopColor="#763cac" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#110720" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="connectorStroke" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#763cac" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#c07eff" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="coreCircle" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7f22fe" />
                  <stop offset="100%" stopColor="#3b0764" />
                </linearGradient>
              </defs>

              <ellipse cx="410" cy="300" rx="290" ry="115" fill="url(#hubGlow)" />

              {ROW_1_X.map((x, idx) => (
                <path
                  key={`line-r1-${idx}`}
                  d={`M ${x} 54 C ${x} 165, 410 190, 410 272`}
                  fill="none"
                  stroke="url(#connectorStroke)"
                  strokeWidth="1.35"
                  strokeOpacity="0.55"
                />
              ))}

              {ROW_2_X.map((x, idx) => (
                <path
                  key={`line-r2-${idx}`}
                  d={`M ${x} 126 C ${x} 200, 410 212, 410 272`}
                  fill="none"
                  stroke="url(#connectorStroke)"
                  strokeWidth="1.35"
                  strokeOpacity="0.6"
                />
              ))}

              <ellipse cx="410" cy="308" rx="325" ry="82" fill="none" stroke="#763cac" strokeOpacity="0.45" strokeWidth="1.2" />
              <ellipse cx="410" cy="308" rx="245" ry="64" fill="none" stroke="#a855f7" strokeOpacity="0.5" strokeWidth="1.2" />
              <ellipse cx="410" cy="308" rx="165" ry="46" fill="none" stroke="#c07eff" strokeOpacity="0.55" strokeWidth="1.2" />

              <circle cx="110" cy="322" r="4" fill="#c07eff" />
              <circle cx="715" cy="296" r="4" fill="#c07eff" />
              <circle cx="205" cy="348" r="3.5" fill="#60a5fa" />
              <circle cx="620" cy="272" r="3.5" fill="#34d399" />

              {ORBIT_ROW_1.map((skill, idx) => {
                const x = ROW_1_X[idx];
                const isSelected = activeOrbitSkill?.name === skill.name;
                return (
                  <g
                    key={skill.name}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveOrbitSkill(skill)}
                    onFocus={() => setActiveOrbitSkill(skill)}
                    onClick={() => {
                      setActiveOrbitSkill(skill);
                      if (SUPPORTING_SKILLS.some((s) => s.category === skill.category)) {
                        setSelectedCategory(skill.category);
                      }
                    }}
                  >
                    <circle
                      cx={x}
                      cy={42}
                      r="25"
                      fill="#1d0d36"
                      stroke={isSelected ? "#e9d5ff" : "#763cac"}
                      strokeWidth={isSelected ? "2.4" : "1.5"}
                    />
                    <text x={x} y={47} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
                      {skill.shortCode}
                    </text>
                    <text x={x} y={81} textAnchor="middle" fill="#d8b4fe" fontSize="10.5" fontWeight="500">
                      {skill.name.replace("Google ", "")}
                    </text>
                  </g>
                );
              })}

              {ORBIT_ROW_2.map((skill, idx) => {
                const x = ROW_2_X[idx];
                const isSelected = activeOrbitSkill?.name === skill.name;
                return (
                  <g
                    key={skill.name}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveOrbitSkill(skill)}
                    onFocus={() => setActiveOrbitSkill(skill)}
                    onClick={() => {
                      setActiveOrbitSkill(skill);
                      if (SUPPORTING_SKILLS.some((s) => s.category === skill.category)) {
                        setSelectedCategory(skill.category);
                      }
                    }}
                  >
                    <circle
                      cx={x}
                      cy={124}
                      r="25"
                      fill="#1d0d36"
                      stroke={isSelected ? "#e9d5ff" : "#763cac"}
                      strokeWidth={isSelected ? "2.4" : "1.5"}
                    />
                    <text x={x} y={129} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
                      {skill.shortCode}
                    </text>
                    <text x={x} y={163} textAnchor="middle" fill="#d8b4fe" fontSize="10.5" fontWeight="500">
                      {skill.name}
                    </text>
                  </g>
                );
              })}

              <circle
                cx="410"
                cy="308"
                r="52"
                fill="url(#coreCircle)"
                stroke="#d8b4fe"
                strokeOpacity="0.65"
                strokeWidth="2"
              />
              <text
                x="410"
                y="319"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="30"
                fontWeight="700"
                letterSpacing="1"
              >
                {PROFILE.initials}
              </text>
            </svg>
          </div>

          <p className="text-center text-xs sm:text-sm text-purple-200/80 min-h-[1.5rem]">
            {activeOrbitSkill
              ? `${activeOrbitSkill.name} (${activeOrbitSkill.tier === "core" ? "Core Stack" : "Supporting Tool"}, ${activeOrbitSkill.category})`
              : "Hover a node in the hub, or browse Core Stack and Supporting Tools below."}
          </p>
        </div>

        {/* Tier 1: Core Daily Stack */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#c07eff]">
                Primary Toolkit
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                Core Stack ({CORE_SKILLS.length})
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-white/70">
              Languages, frameworks, and AI tools I build with every day.
            </p>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {CORE_SKILLS.map((skill) => (
              <li
                key={skill.name}
                className="flex items-center gap-3 rounded-xl border border-purple-400/45 bg-gradient-to-br from-[#28114a] to-[#17092d] px-4 py-3.5 shadow-md"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#7f22fe]/30 border border-[#c07eff]/50 text-xs font-bold text-white flex-shrink-0"
                >
                  {skill.shortCode}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{skill.name}</p>
                  <p className="text-[11px] text-purple-200/80 truncate">{skill.category}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Tier 2: Also Worked With (Filterable Supporting Stack) */}
        <div className="mt-12 pt-10 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                Also Worked With ({SUPPORTING_SKILLS.length})
              </h3>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">
                Libraries, databases, and platform tools shipped across specific builds and hackathons.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter supporting tools by category"
              className="flex flex-wrap items-center gap-2"
            >
              {SUPPORTING_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count =
                  category === "All"
                    ? SUPPORTING_SKILLS.length
                    : SUPPORTING_SKILLS.filter((s) => s.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 min-h-[38px] text-xs font-medium border transition-colors ${
                      isActive
                        ? "bg-[#7f22fe] border-[#c07eff] text-white"
                        : "bg-[#1a0b2e]/80 border-white/15 text-white/80 hover:border-purple-400/60 hover:text-white"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-white/20 text-white" : "bg-white/10 text-purple-200"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {filteredSupporting.map((skill) => (
              <li
                key={skill.name}
                className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#1a0b2e]/60 px-3 py-2.5 hover:border-purple-400/50 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-purple-950/90 border border-purple-500/30 text-[11px] font-semibold text-[#d9b3ff] flex-shrink-0"
                >
                  {skill.shortCode}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-white/90 truncate">{skill.name}</p>
                  <p className="text-[10px] text-white/55 truncate">{skill.category}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
