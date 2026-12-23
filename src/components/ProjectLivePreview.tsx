import type { ProjectItem } from "@/data/portfolio";

export default function ProjectLivePreview({
  project,
  isReversed,
}: {
  project: ProjectItem;
  isReversed: boolean;
}) {
  const domain = project.liveUrl.replace(/^https?:\/\//, "");
  const safeEdge = isReversed ? "lg:pr-12" : "lg:pl-12";

  return (
    <div className="relative rounded-2xl overflow-hidden bg-[#140826] border border-white/15 shadow-2xl flex flex-col">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#0e051c] border-b border-white/10">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        </div>
        <span className="text-[11px] font-medium text-white/75 truncate bg-white/5 border border-white/10 rounded-md px-2.5 py-0.5 max-w-[75%]">
          {domain}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
          {project.badgeLabel ?? "Public"}
        </span>
      </div>

      {/* Faithful Real-App Visual Preview (Zero Cross-Origin Iframe Bugs) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {project.id === "clear-air-window" && (
          <div
            className={`w-full h-full bg-[#09131f] text-white p-5 sm:p-6 flex flex-col justify-between ${safeEdge}`}
          >
            {/* Mini App Header */}
            <div className="flex items-center justify-between text-[11px] border-b border-sky-400/15 pb-2.5">
              <span className="font-bold text-white flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
                Clear Air Window
              </span>
              <span className="rounded-full bg-sky-500/20 border border-sky-400/35 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
                Delhi NCR &bull; CPCB NAQI
              </span>
            </div>

            {/* Dashboard Split matching Clear Air Window architecture */}
            <div className="grid grid-cols-12 gap-3 items-center my-auto">
              <div className="col-span-7 space-y-2">
                <span className="inline-block rounded-full border border-emerald-400/35 bg-emerald-950/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                  AWS Serverless AQI Dashboard
                </span>
                <p className="text-sm sm:text-base font-bold leading-tight text-white">
                  Campus Cricket Winter Smog Decision Engine
                </p>
                <div className="grid grid-cols-3 gap-1 pt-0.5">
                  {[
                    { band: "Good", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/35" },
                    { band: "Moderate", color: "bg-amber-500/20 text-amber-200 border-amber-500/35" },
                    { band: "Severe", color: "bg-rose-500/20 text-rose-200 border-rose-500/35" },
                  ].map((item) => (
                    <span
                      key={item.band}
                      className={`rounded border px-1.5 py-0.5 text-center text-[9px] font-semibold ${item.color}`}
                    >
                      {item.band}
                    </span>
                  ))}
                </div>
              </div>

              <div className="col-span-5 rounded-xl border border-sky-400/20 bg-slate-900/90 p-3 space-y-2">
                <span className="inline-block rounded bg-sky-500/20 border border-sky-400/40 px-1.5 py-0.5 text-[9px] font-medium text-sky-200">
                  AR-24 ML Forecast
                </span>
                <div className="space-y-1 text-[9px] text-slate-300">
                  <div className="flex items-center justify-between rounded bg-slate-950 px-2 py-1 border border-white/10">
                    <span>Horizon</span>
                    <span className="font-semibold text-white">24-48h</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-slate-950 px-2 py-1 border border-white/10">
                    <span>Coverage</span>
                    <span className="font-semibold text-sky-300">3 Grounds + 6 NCR</span>
                  </div>
                </div>
                <p className="text-[9px] text-emerald-300 text-right">AI Captain&apos;s Briefing</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-sky-400/15 pt-2">
              <span>Lambda &bull; DynamoDB &bull; EventBridge &bull; Amplify</span>
              <span className="text-sky-300 font-medium">View on GitHub &rarr;</span>
            </div>
          </div>
        )}

        {project.id === "skillgap-ai" && (
          <div
            className={`w-full h-full bg-[#070b1a] text-white p-5 sm:p-6 flex flex-col justify-between ${safeEdge}`}
          >
            {/* Mini App Header */}
            <div className="flex items-center justify-between text-[11px] border-b border-white/10 pb-2.5">
              <span className="font-bold text-white flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
                SkillGapAI
              </span>
              <span className="rounded-full bg-blue-500 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                Explore Demo Workspace
              </span>
            </div>

            {/* Hero Split matching live SkillGapAI */}
            <div className="grid grid-cols-12 gap-3 items-center my-auto">
              <div className="col-span-7 space-y-2">
                <span className="inline-block rounded-full border border-blue-400/30 bg-blue-950/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-blue-300">
                  Career Intelligence Suite
                </span>
                <p className="text-sm sm:text-base font-bold leading-tight text-white">
                  Know Exactly Which Skills Stand Between You and Your Target Role.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="rounded-md bg-blue-500 px-2.5 py-1 text-[10px] font-semibold text-white">
                    Launch Demo
                  </span>
                  <span className="rounded-md bg-emerald-500 px-2.5 py-1 text-[10px] font-semibold text-slate-950">
                    Check ATS Score
                  </span>
                </div>
              </div>

              <div className="col-span-5 rounded-xl border border-white/15 bg-slate-900/90 p-3 space-y-2">
                <span className="inline-block rounded bg-emerald-500/20 border border-emerald-400/40 px-1.5 py-0.5 text-[9px] font-medium text-emerald-300">
                  TypeScript Verified
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-lg bg-slate-950 border border-emerald-500/30 p-2 text-center">
                    <p className="text-[8px] text-slate-400">ATS Match</p>
                    <p className="text-xs font-bold text-white">92/100</p>
                  </div>
                  <div className="rounded-lg bg-slate-950 border border-blue-500/30 p-2 text-center">
                    <p className="text-[8px] text-slate-400">Role Fit</p>
                    <p className="text-xs font-bold text-white">96%</p>
                  </div>
                </div>
                <p className="text-[9px] text-purple-300 text-right">Roadmap Ready</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-2">
              <span>O*NET 29.0 &amp; SFIA 9 Grounded</span>
              <span className="text-blue-300 font-medium">Open Live App &rarr;</span>
            </div>
          </div>
        )}

        {project.id === "llm-pipeline-explorer" && (
          <div
            className={`w-full h-full bg-[#f8fafc] text-slate-900 p-5 sm:p-6 flex flex-col justify-between ${safeEdge}`}
          >
            <div>
              <span className="inline-block rounded-full bg-indigo-100 text-indigo-700 px-2.5 py-0.5 text-[9px] font-semibold">
                Interactive Teaching Demo
              </span>
              <p className="mt-1 text-base sm:text-lg font-extrabold tracking-tight text-slate-950">
                LLM Pipeline Explorer
              </p>
              <p className="text-[11px] text-slate-600">
                See how a Large Language Model turns text into a predicted next word step by step.
              </p>
            </div>

            {/* Prompt Box matching live LLM Pipeline Explorer */}
            <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-sm space-y-2">
              <p className="text-[10px] font-bold text-slate-800">1. Enter a Prompt</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-800">
                  The cat sat on the
                </div>
                <span className="rounded-lg bg-indigo-600 px-3 py-1.5 text-[10px] font-semibold text-white">
                  Run Pipeline
                </span>
              </div>
            </div>

            {/* 6 Pipeline Stages matching live app */}
            <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-800 mb-2">
                <span>2. Pipeline Stages</span>
                <span className="text-indigo-600 font-semibold">Stage 1 of 6</span>
              </div>
              <div className="grid grid-cols-6 gap-1">
                {["Input", "Tokens", "Embed", "Attn", "Probs", "Output"].map((step, i) => (
                  <div
                    key={step}
                    className={`rounded-md border px-1 py-1.5 text-center text-[9px] font-semibold ${
                      i === 0
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {project.id === "food-with-health" && (
          <div
            className={`w-full h-full bg-[#fffdf9] text-slate-900 p-5 sm:p-6 flex flex-col justify-between ${safeEdge}`}
          >
            {/* Mini Editorial Header */}
            <div className="flex items-center justify-between text-[11px] border-b border-orange-100 pb-2">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#d96c43] inline-block" />
                food with health
              </span>
              <div className="flex items-center gap-2.5 text-[10px] text-slate-600">
                <span className="text-[#d96c43] font-medium">Menu</span>
                <span>Our story</span>
                <span className="rounded-full bg-slate-900 text-white px-2 py-0.5 text-[9px]">
                  Login
                </span>
              </div>
            </div>

            {/* Editorial Hero matching live Food with Health */}
            <div className="grid grid-cols-12 gap-3 items-center my-auto">
              <div className="col-span-7 space-y-2">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#c25a34]">
                  Freshly Made, Always Delicious
                </p>
                <p className="text-xl sm:text-2xl font-extrabold leading-[1.05] text-slate-900">
                  Good food.
                  <br />
                  Good mood.
                </p>
                <p className="text-[10px] leading-relaxed text-slate-600">
                  Thoughtful ingredients, generous portions, and recipes made to bring people together.
                </p>
                <span className="inline-block rounded-lg bg-[#d96c43] px-3 py-1.5 text-[10px] font-semibold text-white">
                  Explore the menu
                </span>
              </div>

              <div className="col-span-5 flex flex-col items-center justify-center">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[42%_58%_54%_46%/46%_44%_56%_54%] bg-gradient-to-br from-emerald-100 via-amber-50 to-orange-100 border border-orange-200/80 flex items-center justify-center shadow-inner">
                  <div className="w-20 h-20 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500/80 via-amber-300/80 to-orange-400/85" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-orange-100 pt-2">
              <span>Live Nutrition &amp; Menu Web App</span>
              <span className="text-[#c25a34] font-semibold">Open Live App &rarr;</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
