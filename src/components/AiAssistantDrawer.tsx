"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

interface AiAssistantDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface ChatEntry {
  id: string;
  role: "user" | "assistant";
  content: string;
  model?: string;
}

const SUGGESTIONS = [
  "Which live websites has Samyak deployed?",
  "What hackathons and open-source projects has he participated in?",
  "Summarize Samyak's full-stack and AI skills.",
] as const;

export default function AiAssistantDrawer({ open, onClose }: AiAssistantDrawerProps) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  if (!open) return null;

  async function submitQuestion(textToAsk: string) {
    const trimmed = textToAsk.trim();
    if (!trimmed || loading) return;

    setError(null);
    setQuestion("");
    const userMsg: ChatEntry = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const json = (await response.json()) as {
        answer?: string;
        model?: string;
        error?: string;
      };

      if (!response.ok || !json.answer) {
        setError(json.error ?? "Unable to get a response right now.");
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: json.answer!,
            model: json.model,
          },
        ]);
      }
    } catch {
      setError("Network error while contacting the portfolio AI assistant.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[#150929] border-l border-white/15 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div>
            <h2 id="ai-drawer-title" className="text-lg font-semibold text-white">
              Ask AI About {PROFILE.firstName}
            </h2>
            <p className="text-xs text-white/70">
              Powered by Google AI Studio, grounded strictly in verified portfolio data.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI assistant"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-white/80 leading-relaxed">
                Ask anything about Samyak&apos;s skills, live Vercel websites, GitHub accounts, or hackathon participation.
              </p>
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-[#c07eff]">
                  Quick Questions
                </p>
                {SUGGESTIONS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void submitQuestion(prompt)}
                    className="w-full text-left rounded-xl border border-purple-500/35 bg-[#1d0d36] hover:border-[#c07eff] hover:bg-[#271247] px-4 py-3 text-sm text-white/90 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "ml-8 bg-[#7f22fe] text-white"
                    : "mr-4 bg-[#1f0e3a] border border-white/10 text-white/90"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
                {msg.model && (
                  <p className="mt-2 text-[11px] text-purple-300/80">
                    Answered via {msg.model}
                  </p>
                )}
              </div>
            ))
          )}

          {loading && (
            <div role="status" className="mr-4 rounded-2xl bg-[#1f0e3a] border border-white/10 px-4 py-3 text-sm text-purple-200">
              Thinking with Google Gemini...
            </div>
          )}

          {error && (
            <div role="alert" className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-100">
              {error}
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submitQuestion(question);
          }}
          className="p-4 border-t border-white/10 bg-[#110720]"
        >
          <label htmlFor="portfolio-ai-input" className="block text-xs font-medium text-white/75 mb-2">
            Your question
          </label>
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              id="portfolio-ai-input"
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about skills, projects, or hackathons..."
              disabled={loading}
              className="flex-1 min-h-[44px] rounded-xl border border-white/15 bg-[#1a0b2e] px-3.5 text-sm text-white placeholder:text-white/45 focus:border-[#c07eff]"
            />
            <button
              type="submit"
              disabled={loading || question.trim().length === 0}
              className="rounded-xl bg-[#7f22fe] hover:bg-[#6d18e3] disabled:opacity-50 px-4 min-h-[44px] text-sm font-medium text-white transition-colors"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
