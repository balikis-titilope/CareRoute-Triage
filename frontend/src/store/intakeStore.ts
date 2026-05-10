import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IntakeDraft, IntakeResponse } from '../types';

const DRAFT_KEY = 'careroute_intake_draft';
const STEP_KEY = 'careroute_intake_step';

// ─── Intake Store ─────────────────────────────────────────────────────────────

const defaultDraft: IntakeDraft = {
  patient_name: '',
  email: '',
  age: '',
  location: '',
  primary_concern: '',
  duration: '',
  sleep_issues: '',
  daily_impact: '',
  self_harm: '',
  modality: '',
  language: '',
  availability: '',
};

interface IntakeState {
  draft: IntakeDraft;
  currentStep: number;
  totalSteps: number;
  result: IntakeResponse | null;
  isSubmitting: boolean;

  // Actions
  setField: (field: keyof IntakeDraft, value: string) => Promise<void>;
  updateDraft: (update: Partial<IntakeDraft>) => Promise<void>;
  setStep: (step: number) => Promise<void>;
  nextStep: () => Promise<void>;
  prevStep: () => void;
  setResult: (result: IntakeResponse) => void;
  setSubmitting: (v: boolean) => void;
  reset: () => Promise<void>;
  loadDraft: () => Promise<void>;
}

export const useIntakeStore = create<IntakeState>((set, get) => ({
  draft: defaultDraft,
  currentStep: 1,
  totalSteps: 6,
  result: null,
  isSubmitting: false,

  setField: async (field, value) => {
    const next = { ...get().draft, [field]: value };
    set({ draft: next });
    await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(next));
  },

  updateDraft: async (update) => {
    const next = { ...get().draft, ...update };
    set({ draft: next });
    await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(next));
  },

  setStep: async (step) => {
    set({ currentStep: step });
    await AsyncStorage.setItem(STEP_KEY, String(step));
  },

  nextStep: async () => {
    const next = Math.min(get().currentStep + 1, get().totalSteps);
    set({ currentStep: next });
    await AsyncStorage.setItem(STEP_KEY, String(next));
  },

  prevStep: () => {
    set((s) => ({ currentStep: Math.max(s.currentStep - 1, 1) }));
  },

  setResult: (result) => set({ result }),
  setSubmitting: (v) => set({ isSubmitting: v }),

  reset: async () => {
    await AsyncStorage.removeItem(DRAFT_KEY);
    await AsyncStorage.removeItem(STEP_KEY);
    set({ draft: defaultDraft, currentStep: 1, result: null, isSubmitting: false });
  },

  loadDraft: async () => {
    try {
      const raw = await AsyncStorage.getItem(DRAFT_KEY);
      const step = await AsyncStorage.getItem(STEP_KEY);
      if (raw) set({ draft: { ...defaultDraft, ...JSON.parse(raw) } });
      if (step) set({ currentStep: parseInt(step) });
    } catch {
      // ignore — start fresh
    }
  },
}));
