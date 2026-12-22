import { GoogleGenAI } from "@google/genai";

const MODEL_FAILOVER_CHAIN = [
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite",
  "gemini-4-argon",
  "gemini-4-neon",
] as const;

let activeHealthyModel: (typeof MODEL_FAILOVER_CHAIN)[number] | null = null;

export interface GeminiResult {
  text: string;
  model: string;
}

function shouldFailover(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /503|429|404|UNAVAILABLE|RESOURCE_EXHAUSTED|NOT_FOUND|overloaded|quota|timed out|timeout|aborted/i.test(
    message
  );
}

async function generateWithTimeout(
  ai: GoogleGenAI,
  model: string,
  systemInstruction: string,
  userPrompt: string,
  timeoutMs = 8000
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      ai.models.generateContent({
        model,
        contents: userPrompt,
        config: {
          systemInstruction,
          temperature: 0.4,
          maxOutputTokens: 450,
        },
      }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`Model ${model} timed out after ${timeoutMs}ms`)), timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function generateWithFailover(
  systemInstruction: string,
  userPrompt: string
): Promise<GeminiResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }

  const ai = new GoogleGenAI({ apiKey });
  let lastError: unknown = null;

  const orderedModels = activeHealthyModel
    ? [activeHealthyModel, ...MODEL_FAILOVER_CHAIN.filter((m) => m !== activeHealthyModel)]
    : [...MODEL_FAILOVER_CHAIN];

  for (const model of orderedModels) {
    try {
      const response = await generateWithTimeout(ai, model, systemInstruction, userPrompt, 8000);

      const text = response.text?.trim();
      if (text) {
        activeHealthyModel = model;
        return { text, model };
      }
    } catch (error) {
      lastError = error;
      if (activeHealthyModel === model) {
        activeHealthyModel = null;
      }
      if (!shouldFailover(error)) {
        throw error;
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("All Gemini models in the failover chain are temporarily unavailable.");
}
