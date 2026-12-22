import { NextResponse } from "next/server";
import { generateWithFailover } from "@/lib/gemini";
import {
  FEATURED_PROJECTS,
  PARTICIPATIONS,
  PROFILE,
  SECONDARY_BUILDS,
  SKILLS,
} from "@/data/portfolio";

const SYSTEM_INSTRUCTION = `You are the portfolio assistant for ${PROFILE.name}, a first-year Computer Science student at ${PROFILE.institution} (${PROFILE.location}).
Answer visitor and recruiter questions concisely, accurately, and strictly from the verified facts below. Never invent companies, metrics, awards, or links not listed here. If asked something outside this data, say honestly that it is not listed on Samyak's portfolio and suggest emailing ${PROFILE.email}.

VERIFIED PROFILE:
- Name: ${PROFILE.name}
- Education: First-year Computer Science student at ${PROFILE.institution}
- Contact Email: ${PROFILE.email}
- GitHub Profile: https://github.com/samyak-jain-dev (open-source contributions, live Vercel apps, AI tooling & full-stack builds)

VERIFIED SKILLS (${SKILLS.length} total):
${SKILLS.map((s) => `${s.name} (${s.category})`).join(", ")}

VERIFIED LIVE WEBSITES & FEATURED PROJECTS:
${FEATURED_PROJECTS.map(
  (p) =>
    `- ${p.title} (${p.subtitle}): ${p.description} | Live: ${p.liveUrl} | Stack: ${p.tags.join(", ")}`
).join("\n")}

VERIFIED HACKATHONS, OPEN SOURCE & PARTICIPATION:
${PARTICIPATIONS.map(
  (item) => `- ${item.title} (${item.organization}, ${item.role}): ${item.summary}`
).join("\n")}

ADDITIONAL BUILDS:
${SECONDARY_BUILDS.map(
  (b) => `- ${b.title} (${b.context}): ${b.description} | Stack: ${b.stack.join(", ")}`
).join("\n")}

Keep replies plain, helpful, and under 120 words. Avoid em dashes.`;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { question?: unknown };
    const question = typeof body.question === "string" ? body.question.trim() : "";

    if (!question) {
      return NextResponse.json(
        { error: "Please enter a question about Samyak's skills, projects, or participation." },
        { status: 400 }
      );
    }

    if (question.length > 500) {
      return NextResponse.json(
        { error: "Please keep your question under 500 characters." },
        { status: 400 }
      );
    }

    const result = await generateWithFailover(SYSTEM_INSTRUCTION, question);
    return NextResponse.json({
      answer: result.text,
      model: result.model,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to reach the AI assistant right now.";
    const isAuthError = /API_KEY_INVALID|401|403|not configured/i.test(message);

    return NextResponse.json(
      {
        error: isAuthError
          ? "The Google AI Studio key needs to be configured on the server before the assistant can respond."
          : "The AI assistant is temporarily busy. Please try again in a moment.",
      },
      { status: isAuthError ? 503 : 502 }
    );
  }
}
