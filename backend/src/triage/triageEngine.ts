import { ExtractionResult } from '../services/aiExtractionService';

export type TriageCategory = 'RED' | 'YELLOW' | 'GREEN' | 'BLACK';

export interface TriageDecision {
  category: TriageCategory;
  reason: string;
  route: string;
  escalationRequired: boolean;
  confidence: 'high' | 'medium' | 'low';
}

/**
 * Deterministic, auditable triage engine.
 * This function ONLY classifies — it does not diagnose or treat.
 * All rules are explicit and human-overridable.
 */
export function runTriageEngine(data: ExtractionResult): TriageDecision {
  // ── BLACK: Emergency — imminent danger ───────────────────────────────────
  if (data.suicidal_ideation) {
    return {
      category: 'BLACK',
      reason: 'Suicidal ideation indicated in intake response.',
      route: 'emergency_intervention',
      escalationRequired: true,
      confidence: 'high',
    };
  }

  // ── RED: Crisis — high risk, immediate clinical review ───────────────────
  if (
    data.self_harm_ideation ||
    data.risk_level === 'red' ||
    data.severity === 'severe'
  ) {
    return {
      category: 'RED',
      reason: buildReason([
        data.self_harm_ideation ? 'Self-harm ideation present' : null,
        data.risk_level === 'red' ? 'AI-assessed risk level: RED' : null,
        data.severity === 'severe' ? 'Severe symptom severity reported' : null,
      ]),
      route: 'immediate_review',
      escalationRequired: true,
      confidence: 'high',
    };
  }

  // ── YELLOW: Priority — elevated concern, delayed review ──────────────────
  if (
    data.risk_level === 'yellow' ||
    data.severity === 'moderate' ||
    data.psychiatry_interest ||
    data.substance_use ||
    data.trauma_history
  ) {
    return {
      category: 'YELLOW',
      reason: buildReason([
        data.risk_level === 'yellow' ? 'AI-assessed risk level: YELLOW' : null,
        data.severity === 'moderate' ? 'Moderate symptom severity' : null,
        data.psychiatry_interest ? 'Psychiatry interest indicated' : null,
        data.substance_use ? 'Substance use reported' : null,
        data.trauma_history ? 'Trauma history present' : null,
      ]),
      route: data.psychiatry_interest ? 'psychiatrist' : 'priority_therapy',
      escalationRequired: false,
      confidence: 'high',
    };
  }

  // ── GREEN: Standard — routine intake routing ─────────────────────────────
  return {
    category: 'GREEN',
    reason: 'No elevated risk indicators detected. Standard intake routing.',
    route: 'general_therapy',
    escalationRequired: false,
    confidence: data.risk_level === 'green' ? 'high' : 'medium',
  };
}

function buildReason(parts: (string | null)[]): string {
  return parts.filter(Boolean).join('; ') + '.';
}
