// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  role: 'patient' | 'admin' | 'provider' | 'supervisor';
}

export interface AuthResponse {
  token: string;
  user: User;
}

// ─── Intake ───────────────────────────────────────────────────────────────────

export interface IntakeDraft {
  // Step 2 — Personal Info
  patient_name: string;
  email: string;
  age: string;
  location: string;
  // Step 3 — Primary Concern
  primary_concern: string;
  // Step 4 — Clinical Questions
  duration: string;
  sleep_issues: string;
  daily_impact: string;
  self_harm: string;
  // Step 5 — Preferences
  modality: string;
  language: string;
  availability: string;
}

export interface IntakeSubmission {
  patient_name: string;
  email: string;
  raw_responses: Record<string, string>;
}

// ─── Triage ───────────────────────────────────────────────────────────────────

export type TriageCategory = 'RED' | 'YELLOW' | 'GREEN' | 'BLACK';

export interface TriageResult {
  category: TriageCategory;
  reason: string;
  route: string;
  escalation_required: boolean;
  confidence: string;
}

export interface StructuredData {
  primary_concern: string;
  secondary_concerns: string[];
  severity: 'mild' | 'moderate' | 'severe';
  risk_level: 'green' | 'yellow' | 'red' | 'black';
  therapy_interest: boolean;
  psychiatry_interest: boolean;
  substance_use: boolean;
  sleep_issues: boolean;
  trauma_history: boolean;
  self_harm_ideation: boolean;
  suicidal_ideation: boolean;
  summary: string;
}

export interface IntakeResponse {
  intake_id: string;
  triage: TriageResult;
  structured_data: StructuredData;
}

// ─── Admin Intake List ────────────────────────────────────────────────────────

export interface IntakeListItem {
  id: string;
  patient_name: string;
  email: string;
  triage_category: TriageCategory;
  triage_reason: string;
  booking_status: string | null;
  created_at: string;
}

export interface IntakeListResponse {
  data: IntakeListItem[];
  meta: { total: number; page: number; limit: number };
}
