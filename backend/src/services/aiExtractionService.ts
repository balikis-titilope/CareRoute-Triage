import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import { z } from 'zod';
import { logger } from '../utils/logger';

// ─── Structured output schema ──────────────────────────────────────────────

export const ExtractionSchema = z.object({
  primary_concern: z.string(),
  secondary_concerns: z.array(z.string()).optional().default([]),
  severity: z.enum(['mild', 'moderate', 'severe']),
  risk_level: z.enum(['green', 'yellow', 'red', 'black']),
  therapy_interest: z.boolean(),
  psychiatry_interest: z.boolean(),
  substance_use: z.boolean(),
  sleep_issues: z.boolean(),
  trauma_history: z.boolean().optional().default(false),
  self_harm_ideation: z.boolean(),
  suicidal_ideation: z.boolean(),
  summary: z.string().max(300),
});

export type ExtractionResult = z.infer<typeof ExtractionSchema>;

// ─── Prompt ─────────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are a clinical intake data extraction assistant for a behavioral health platform.
Your ONLY job is to convert a patient's free-text intake responses into a strict JSON object.

CRITICAL RULES:
- Return ONLY valid raw JSON. No markdown code fences, no backticks, no explanation.
- You MUST NOT diagnose, prescribe, or suggest treatment.
- You MUST NOT make autonomous medical decisions.
- Be conservative: if uncertain about risk, escalate the risk_level upward.
- self_harm_ideation and suicidal_ideation must default to false unless explicit signals are present.

Return EXACTLY this JSON shape (no extra fields):
{
  "primary_concern": "string describing the main issue",
  "secondary_concerns": ["array", "of", "strings"],
  "severity": "mild" or "moderate" or "severe",
  "risk_level": "green" or "yellow" or "red" or "black",
  "therapy_interest": true or false,
  "psychiatry_interest": true or false,
  "substance_use": true or false,
  "sleep_issues": true or false,
  "trauma_history": true or false,
  "self_harm_ideation": true or false,
  "suicidal_ideation": true or false,
  "summary": "plain text summary, max 300 chars"
}`;

// ─── Mock fallback (used when Gemini quota is exhausted) ──────────────────

function mockExtraction(rawResponses: Record<string, string>): ExtractionResult {
  const allText = Object.values(rawResponses).join(' ').toLowerCase();
  const selfHarm = /harm|suicid|kill myself|end my life/.test(allText);
  const sleep = /sleep|insomnia|wake|fatigue|tired/.test(allText);
  const substance = /alcohol|drug|drink|substance|cannabis|smoke/.test(allText);
  const therapy = /therapy|therapist|counsell/.test(allText);
  const psychiatry = /psychiatr|medication|medic|prescri/.test(allText);
  const severeWords = /cannot function|crisis|emergency|severe|unbearable/.test(allText);

  return {
    primary_concern: 'Anxiety and emotional distress (mock extraction — AI quota exceeded)',
    secondary_concerns: [
      ...(sleep ? ['Sleep disturbance'] : []),
      ...(substance ? ['Possible substance use'] : []),
    ],
    severity: selfHarm ? 'severe' : severeWords ? 'moderate' : 'mild',
    risk_level: selfHarm ? 'red' : severeWords ? 'yellow' : 'green',
    therapy_interest: therapy,
    psychiatry_interest: psychiatry,
    substance_use: substance,
    sleep_issues: sleep,
    trauma_history: false,
    self_harm_ideation: selfHarm,
    suicidal_ideation: /suicid/.test(allText),
    summary: 'Auto-extracted via keyword fallback (Gemini quota unavailable). Manual review recommended.',
  };
}

// ─── Extraction service ─────────────────────────────────────────────────────

const MAX_RETRIES = 3;

export async function extractStructuredData(
  rawResponses: Record<string, string>
): Promise<ExtractionResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not configured in .env');

  const genAI = new GoogleGenerativeAI(apiKey);

  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',   // Free tier model (2.0-flash is current)
    safetySettings: [
      // Allow clinical content — health platform needs to discuss self-harm signals
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
      },
    ],
    generationConfig: {
      temperature: 0.1,          // Low temperature = deterministic, factual output
      topP: 0.8,
    },
  });

  const userContent = Object.entries(rawResponses)
    .map(([question, answer]) => `Q: ${question}\nA: ${answer}`)
    .join('\n\n');

  const fullPrompt = `${SYSTEM_PROMPT}\n\n--- PATIENT INTAKE RESPONSES ---\n${userContent}`;

  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const result = await model.generateContent(fullPrompt);
      const raw = result.response.text().trim();

      if (!raw) throw new Error('Empty response from Gemini');

      // Strip any accidental markdown fences if present
      const cleaned = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();

      const parsed = JSON.parse(cleaned);
      const validated = ExtractionSchema.parse(parsed);

      logger.info('Gemini extraction succeeded', { attempt });
      return validated;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));

      // Quota exhausted — fall back to mock immediately, no point retrying
      if (lastError.message.includes('429') || lastError.message.includes('quota')) {
        logger.warn('Gemini quota exceeded — using mock extraction fallback');
        return mockExtraction(rawResponses);
      }

      logger.warn(`Gemini extraction attempt ${attempt} failed`, { error: lastError.message });
      if (attempt < MAX_RETRIES) await sleep(500 * Math.pow(2, attempt - 1));
    }
  }

  // All retries failed — use mock fallback rather than crashing
  logger.warn('All Gemini retries failed — using mock extraction fallback');
  return mockExtraction(rawResponses);
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
