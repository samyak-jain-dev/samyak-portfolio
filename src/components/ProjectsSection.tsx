import { FEATURED_PROJECTS, SECONDARY_BUILDS } from "@/data/portfolio";
import ProjectLivePreview from "@/components/ProjectLivePreview";

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-24 px-5 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        <div className="text-center lg:text-left mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Live Websites &amp; Featured Projects
          </h2>
          <p className="mt-3 text-base text-white/75 max-w-2xl mx-auto lg:mx-0">
            Deployed web applications running publicly on Vercel. Click any live preview to open it directly.
          </p>
        </div>

        {/* Alternating Featured Showcases with Real Live Website Previews */}
        <div className="space-y-20 sm:space-y-24">
          {FEATURED_PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none hidden lg:block absolute top-1/2 -translate-y-1/2 w-[420px] h-[320px] violet-section-glow ${
                    isReversed ? "left-0" : "right-0"
                  }`}
                />

                {/* Text + Overlapping Frosted Card */}
                <div
                  className={`relative z-20 lg:col-span-6 ${
                    isReversed ? "lg:order-2 lg:text-right" : "lg:order-1 lg:text-left"
                  }`}
                >
                  <p className="text-sm font-semibold text-[#c07eff] tracking-wide">
                    {project.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white/80">
                    {project.subtitle}
                  </p>

                  <div
                    className={`mt-5 project-frosted-card rounded-2xl border border-white/15 p-5 sm:p-6 shadow-xl text-left ${
                      isReversed ? "lg:-ml-10" : "lg:-mr-10"
                    }`}
                  >
                    <p className="text-sm sm:text-base leading-relaxed text-white/95">
                      {project.description}
                    </p>
                  </div>

                  <ul
                    className={`mt-5 flex flex-wrap gap-2 ${
                      isReversed ? "lg:justify-end" : "lg:justify-start"
                    }`}
                  >
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-xs text-purple-200"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-6 flex flex-wrap items-center gap-3 ${
                      isReversed ? "lg:justify-end" : "lg:justify-start"
                    }`}
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#7f22fe] hover:bg-[#6d18e3] px-5 min-h-[44px] text-sm font-medium text-white transition-colors"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      <span>Open Live Website</span>
                    </a>
                  </div>
                </div>

                {/* Live Scaled Website Frame */}
                <div
                  className={`relative z-10 lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live website`}
                    className="block group transition-transform duration-300 hover:-translate-y-1"
                  >
                    <ProjectLivePreview project={project} isReversed={isReversed} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Hackathon & Systems Builds */}
        <div id="more-builds" className="mt-24 pt-12 border-t border-white/10">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
            Hackathon &amp; Systems Builds
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SECONDARY_BUILDS.map((build) => (
              <article
                key={build.id}
                id={build.id}
                className="rounded-2xl border border-white/10 bg-[#1a0b2e]/75 p-6 flex flex-col justify-between hover:border-purple-400/50 transition-colors"
              >
                <div>
                  <p className="text-xs font-medium text-[#c07eff]">{build.context}</p>
                  <h4 className="mt-1 text-xl font-semibold text-white">{build.title}</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {build.description}
                  </p>
                </div>

                <div className="mt-5">
                  <ul className="flex flex-wrap gap-1.5">
                    {build.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-[11px] text-purple-200"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
