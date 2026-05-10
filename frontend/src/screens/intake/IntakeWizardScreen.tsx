import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Icon } from '../../components/Icon';
import { useIntakeStore } from '../../store/intakeStore';
import { colors, typography, spacing, radius, shadows } from '../../theme/tokens';
import { intakeApi } from '../../services/api';

const TOTAL_STEPS = 6;

export default function IntakeWizardScreen() {
  const navigation = useNavigation<any>();
  const { 
    currentStep, 
    nextStep, 
    prevStep, 
    updateDraft, 
    draft, 
    setField, 
    setSubmitting, 
    setResult, 
    isSubmitting 
  } = useIntakeStore();

  const [localValue, setLocalValue] = useState('');

  useEffect(() => {
    // Sync local value with store when step changes
    const field = getFieldForStep(currentStep);
    if (field) setLocalValue((draft as any)[field] || '');
  }, [currentStep, draft]);

  const handleNext = async () => {
    const field = getFieldForStep(currentStep);
    if (field) await setField(field as any, localValue);
    
    if (currentStep < TOTAL_STEPS) {
      await nextStep();
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const response = await intakeApi.submit(draft as any);
      setResult(response);
      navigation.navigate('IntakeProcessing');
    } catch (err) {
      console.error('Submission failed', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => navigation.navigate('Public', { screen: 'Home' });

  const progress = (currentStep / TOTAL_STEPS) * 100;

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
            <Icon name="x" size={24} color={colors.text.secondary} />
          </TouchableOpacity>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.stepCounter}>{currentStep}/{TOTAL_STEPS}</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            {renderStepContent(currentStep, localValue, setLocalValue, draft, updateDraft)}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity 
            onPress={() => currentStep > 1 ? prevStep() : handleClose()} 
            style={styles.backBtn}
          >
            <Icon name="arrow-left" size={20} color={colors.text.secondary} />
            <Text style={styles.backBtnText}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleNext} 
            style={[styles.nextBtn, !localValue && styles.btnDisabled]}
            disabled={!localValue || isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Text style={styles.nextBtnText}>{currentStep === TOTAL_STEPS ? 'Submit' : 'Continue'}</Text>
                <Icon name="arrow-right" size={20} color="#fff" />
              </>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function getFieldForStep(step: number) {
  const mapping: Record<number, string> = {
    1: 'patient_name',
    2: 'primary_concern',
    3: 'duration',
    4: 'daily_impact',
    5: 'urgency',
    6: 'modality',
  };
  return mapping[step];
}

function renderStepContent(step: number, value: string, setValue: (v: string) => void, draft: any, updateDraft: any) {
  switch (step) {
    case 1:
      return (
        <View>
          <Text style={styles.title}>What should we call you?</Text>
          <Text style={styles.subtitle}>Your name helps us personalize your care journey.</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={value}
            onChangeText={setValue}
            autoFocus
          />
        </View>
      );
    case 2:
      return (
        <View>
          <Text style={styles.title}>What's bringing you in today?</Text>
          <Text style={styles.subtitle}>Describe your primary concern in a few words (e.g., anxiety, sleep, stress).</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="e.g. I've been feeling very overwhelmed lately..."
            value={value}
            onChangeText={setValue}
            multiline
            numberOfLines={4}
          />
        </View>
      );
    case 5:
      return (
        <View>
          <Text style={styles.title}>How urgently do you need support?</Text>
          <Text style={styles.subtitle}>This helps us prioritize your intake correctly.</Text>
          <View style={styles.optionGrid}>
            <OptionCard 
              title="Urgent Support" 
              desc="I need to speak with someone as soon as possible." 
              icon="alert-circle" 
              active={value === 'urgent'} 
              onPress={() => setValue('urgent')}
              accent={colors.triage.red}
            />
            <OptionCard 
              title="Routine Intake" 
              desc="I'm looking for ongoing support over time." 
              icon="clock" 
              active={value === 'routine'} 
              onPress={() => setValue('routine')}
              accent={colors.primary}
            />
          </View>
        </View>
      );
    default:
      return (
        <View>
          <Text style={styles.title}>Step {step}</Text>
          <Text style={styles.subtitle}>Please provide additional details to help us match you.</Text>
          <TextInput
            style={styles.input}
            placeholder="Type your response here..."
            value={value}
            onChangeText={setValue}
          />
        </View>
      );
  }
}

function OptionCard({ title, desc, icon, active, onPress, accent }: any) {
  return (
    <TouchableOpacity 
      style={[styles.optionCard, active && { borderColor: accent, backgroundColor: `${accent}05` }]} 
      onPress={onPress}
    >
      <View style={[styles.optionIcon, { backgroundColor: active ? accent : colors.surfaceVariant }]}>
        <Icon name={icon} size={24} color={active ? '#fff' : colors.text.secondary} />
      </View>
      <View style={styles.optionTextContainer}>
        <Text style={[styles.optionTitle, active && { color: accent }]}>{title}</Text>
        <Text style={styles.optionDesc}>{desc}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  closeBtn: { padding: spacing.xs },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: colors.surfaceVariant,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accents.teal,
  },
  stepCounter: {
    fontSize: 12,
    fontFamily: typography.fontFamily.mono,
    color: colors.text.secondary,
    width: 30,
  },
  scrollContent: { padding: spacing.lg },
  card: {
    backgroundColor: '#fff',
    borderRadius: radius.xl,
    padding: spacing.xl,
    ...shadows.md,
    minHeight: 300,
  },
  title: {
    fontSize: 28,
    fontFamily: typography.fontFamily.headingBold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: typography.fontFamily.body,
    color: colors.text.secondary,
    marginBottom: spacing.xxl,
    lineHeight: 24,
  },
  input: {
    fontSize: 18,
    fontFamily: typography.fontFamily.body,
    color: colors.text.primary,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingVertical: spacing.md,
  },
  textArea: {
    borderBottomWidth: 0,
    backgroundColor: colors.surfaceVariant,
    borderRadius: radius.lg,
    padding: spacing.lg,
    textAlignVertical: 'top',
  },
  optionGrid: { gap: spacing.md },
  optionCard: {
    flexDirection: 'row',
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: spacing.lg,
  },
  optionIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTextContainer: { flex: 1 },
  optionTitle: { fontSize: 18, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginBottom: 2 },
  optionDesc: { fontSize: 13, fontFamily: typography.fontFamily.body, color: colors.text.secondary, lineHeight: 18 },
  footer: {
    flexDirection: 'row',
    padding: spacing.lg,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, padding: spacing.md },
  backBtnText: { fontSize: 16, fontFamily: typography.fontFamily.bodyBold, color: colors.text.secondary },
  nextBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    alignItems: 'center',
    gap: spacing.sm,
    minWidth: 140,
    justifyContent: 'center',
  },
  nextBtnText: { color: '#fff', fontSize: 16, fontFamily: typography.fontFamily.bodyBold },
  btnDisabled: { backgroundColor: colors.surfaceVariant, opacity: 0.5 },
});
