import type { Metadata } from "next";
import Link from "next/link";
import {
  FEATURED_PROJECTS,
  PARTICIPATIONS,
  PROFILE,
  SECONDARY_BUILDS,
  SKILLS,
} from "@/data/portfolio";
import ResumePrintButton from "@/components/ResumePrintButton";

export const metadata: Metadata = {
  title: "Resume | Samyak Jain",
  description: "Printable 1-page ATS resume for Samyak Jain, Computer Science student at Newton School of Technology.",
};

export default function ResumePage() {
  const coreSkills = SKILLS.filter((s) => s.tier === "core");
  const supportingSkills = SKILLS.filter((s) => s.tier === "supporting");

  return (
    <div className="min-h-screen bg-[#110720] print:bg-white py-8 px-4 sm:px-6 print:p-0">
      {/* Action Bar (hidden when printing/saving PDF) */}
      <div className="print:hidden mx-auto max-w-[820px] mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-4 min-h-[44px] text-sm font-medium text-white transition-colors"
        >
          <span>&larr; Back to Portfolio</span>
        </Link>
        <ResumePrintButton />
      </div>

      {/* Crisp A4/Letter ATS-Friendly Printable Sheet */}
      <main className="mx-auto max-w-[820px] bg-white text-slate-900 rounded-2xl print:rounded-none shadow-2xl print:shadow-none p-8 sm:p-11 print:p-6">
        {/* Header */}
        <header className="border-b-2 border-slate-900 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950">
              {PROFILE.name}
            </h1>
            <p className="text-sm font-medium text-slate-700">
              Full-Stack Developer &amp; AI Builder
            </p>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-700">
            <span>{PROFILE.institution} ({PROFILE.location})</span>
            <span>&bull;</span>
            <a href={`mailto:${PROFILE.email}`} className="underline hover:text-slate-950">
              {PROFILE.email}
            </a>
            <span>&bull;</span>
            <a
              href={PROFILE.githubAccounts[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-950"
            >
              github.com/samyak-jain-dev
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">
            First-year Computer Science student at {PROFILE.institution} shipping full-stack web applications, adaptive AI learning tools, and open-source contributions using Python, JavaScript, Next.js, FastAPI, PostgreSQL, and Google Gemini.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-sm text-slate-800">
            <p>
              <strong className="text-slate-950">Core Stack: </strong>
              {coreSkills.map((s) => s.name).join(", ")}
            </p>
            <p>
              <strong className="text-slate-950">Supporting Tools &amp; Libraries: </strong>
              {supportingSkills.map((s) => s.name).join(", ")}
            </p>
          </div>
        </section>

        {/* Live Deployed Projects */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
            Live Projects
          </h2>
          <div className="mt-2.5 space-y-3">
            {FEATURED_PROJECTS.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-950">
                    {project.title}: <span className="font-medium text-slate-700">{project.subtitle}</span>
                  </h3>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-purple-800 underline"
                  >
                    {project.liveUrl.replace(/^https?:\/\//, "")}
                  </a>
                </div>
                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                  {project.description}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Stack: {project.tags.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Hackathons & Open-Source Participation */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
            Hackathons &amp; Open-Source Participation
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {PARTICIPATIONS.map((item) => (
              <div key={item.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-950">{item.title}</h3>
                  <span className="text-xs font-medium text-slate-600">
                    {item.organization} ({item.role})
                  </span>
                </div>
                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Engineering Builds */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
            Additional Builds
          </h2>
          <div className="mt-2 space-y-1.5 text-xs sm:text-sm text-slate-800">
            {SECONDARY_BUILDS.map((build) => (
              <p key={build.id}>
                <strong className="text-slate-950">{build.title}</strong> ({build.context}):{" "}
                {build.description}
              </p>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <p className="font-bold text-slate-950">{PROFILE.institution}</p>
            <p className="text-xs sm:text-sm text-slate-700">First-Year Computer Science Student</p>
          </div>
        </section>
      </main>
    </div>
  );
}
