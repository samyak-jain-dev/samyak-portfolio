import { PROFILE } from "@/data/portfolio";

interface ContactFooterProps {
  onOpenAssistant: () => void;
}

export default function ContactFooter({ onOpenAssistant }: ContactFooterProps) {
  return (
    <footer id="contact" className="border-t border-white/10 py-16 sm:py-20 px-5 sm:px-6">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Contact
        </h2>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/75 max-w-2xl mx-auto">
          Always open to collaborating on full-stack web applications, AI tools, hackathons, and open-source projects. Feel free to reach out directly by email or explore my code on GitHub.
        </p>

        <div className="mt-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center min-h-[44px] px-4 text-base sm:text-lg font-medium text-[#c07eff] hover:text-purple-200 underline underline-offset-4 transition-colors"
          >
            {PROFILE.email}
          </a>
        </div>

        {/* Circular Social / Action Buttons matching template footer */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <a
            href={PROFILE.githubAccounts[0].url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Samyak Jain GitHub profile (samyak-jain-dev)"
            title="GitHub: @samyak-jain-dev"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-purple-500/35 hover:border-[#c07eff] text-white transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Samyak Jain"
            title={`Email ${PROFILE.email}`}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-purple-500/35 hover:border-[#c07eff] text-white transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>

          <a
            href="/resume"
            aria-label="Open Printable PDF Resume"
            title="Download / Print Resume (PDF)"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-purple-500/35 hover:border-[#c07eff] text-white transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </a>

          <button
            type="button"
            onClick={onOpenAssistant}
            aria-label="Open AI Portfolio Assistant"
            title="Ask AI about Samyak's portfolio"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-purple-900/60 hover:bg-[#7f22fe] border border-purple-400/50 text-white transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-xs text-white/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>&copy; 2026 {PROFILE.name}. All rights reserved.</p>
          <p>
            Built with Next.js, Tailwind CSS &amp; Google AI Studio ({PROFILE.institution}).
          </p>
        </div>
      </div>
    </footer>
  );
}
