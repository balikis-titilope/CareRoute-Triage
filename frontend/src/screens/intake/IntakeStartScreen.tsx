import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useIntakeStore } from '../../store/intakeStore';
import { colors, typography, spacing, radius, shadows } from '../../theme/tokens';

export default function IntakeStartScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { loadDraft, draft, currentStep, reset } = useIntakeStore();

  useEffect(() => {
    loadDraft();
  }, [loadDraft]);

  const hasDraft = currentStep > 1 || draft.patient_name !== '';

  const handleStartNew = async () => {
    await reset();
    navigation.navigate('Intake', { screen: 'IntakeWizard' });
  };

  const handleContinue = () => {
    navigation.navigate('Intake', { screen: 'IntakeWizard' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Home</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title}>Let's get started</Text>
          <Text style={styles.subtitle}>
            This secure intake takes about 5 minutes. Your responses help us match you with the
            right support and care provider.
          </Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>🔒 Your privacy matters</Text>
            <Text style={styles.infoText}>
              All information is securely encrypted and only shared with your assigned care team.
            </Text>
          </View>

          <View style={styles.actions}>
            {hasDraft && (
              <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
                <Text style={styles.continueBtnText}>Continue Draft (Step {currentStep})</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity 
              style={[styles.startBtn, hasDraft && styles.startBtnSecondary]} 
              onPress={handleStartNew}
            >
              <Text style={[styles.startBtnText, hasDraft && styles.startBtnTextSecondary]}>
                {hasDraft ? 'Start Over' : 'Begin Intake'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.lg },
  backBtn: { marginBottom: spacing.xl },
  backText: { color: colors.text.secondary, fontFamily: typography.fontFamily.body, fontSize: typography.size.body },
  content: { flex: 1, justifyContent: 'center', paddingBottom: spacing.huge },
  title: { fontSize: typography.size.hero, fontFamily: typography.fontFamily.heading, color: colors.text.primary, marginBottom: spacing.md, lineHeight: 56 },
  subtitle: { fontSize: typography.size.body, fontFamily: typography.fontFamily.body, color: colors.text.secondary, lineHeight: 26, marginBottom: spacing.xxl },
  infoBox: {
    backgroundColor: colors.surfaceVariant,
    padding: spacing.xl,
    borderRadius: radius.lg,
    marginBottom: spacing.huge,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoTitle: { fontSize: typography.size.body, fontFamily: typography.fontFamily.bodyBold, color: colors.text.primary, marginBottom: spacing.sm },
  infoText: { fontSize: typography.size.small, fontFamily: typography.fontFamily.body, color: colors.text.secondary, lineHeight: 22 },
  actions: { gap: spacing.md },
  startBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.md,
  },
  startBtnText: { color: '#fff', fontSize: typography.size.body, fontFamily: typography.fontFamily.bodyBold },
  continueBtn: {
    backgroundColor: colors.triage.green,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.md,
  },
  continueBtnText: { color: '#fff', fontSize: typography.size.body, fontFamily: typography.fontFamily.bodyBold },
  startBtnSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 0,
    shadowOpacity: 0,
  },
  startBtnTextSecondary: {
    color: colors.text.secondary,
  },
});

