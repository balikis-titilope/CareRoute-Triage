import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { IntakeStackParamList } from '../../navigation/types';
import { useIntakeStore } from '../../store/intakeStore';
import { colors, typography, spacing, radius, shadows } from '../../theme/tokens';

export default function IntakeProcessingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<IntakeStackParamList>>();
  const { result } = useIntakeStore();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    // After 3 seconds, if we have a result, go to results
    const timer = setTimeout(() => {
      navigation.navigate('IntakeResult');
    }, 3500);

    return () => clearTimeout(timer);
  }, [navigation, result]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.blob} />
      
      <View style={styles.container}>
        <View style={styles.card}>
          <Animated.View style={[styles.iconContainer, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.pulseRing} />
            <Icon name="cpu" size={48} color={colors.primary} />
          </Animated.View>
          
          <Text style={styles.title}>Clinical Analysis</Text>
          <Text style={styles.subtitle}>Our AI is matching your profile with the optimal clinical path.</Text>

          <View style={styles.statusList}>
            <StatusItem label="Encrypted Data Received" active />
            <StatusItem label="Analyzing Clinical Indicators" active />
            <StatusItem label="Matching Provider Availability" />
          </View>

          <ActivityIndicator size="small" color={colors.primary} style={styles.loader} />
        </View>

        <Text style={styles.footerText}>🔒 Secure, HIPAA-compliant processing</Text>
      </View>
    </SafeAreaView>
  );
}

function StatusItem({ label, active }: any) {
  return (
    <View style={styles.statusItem}>
      <View style={[styles.statusDot, active && styles.statusDotActive]} />
      <Text style={[styles.statusLabel, active && styles.statusLabelActive]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  blob: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(45, 212, 191, 0.05)',
  },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  card: {
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: radius.xxl || 32,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.md,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.accents.softBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  pulseRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: colors.accents.softBlue,
  },
  title: { fontSize: 24, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginBottom: spacing.sm },
  subtitle: { fontSize: 16, fontFamily: typography.fontFamily.body, color: colors.text.secondary, textAlign: 'center', marginBottom: spacing.xl, lineHeight: 22 },
  statusList: { width: '100%', gap: spacing.md, marginBottom: spacing.xxl },
  statusItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  statusDotActive: { backgroundColor: colors.accents.teal },
  statusLabel: { fontSize: 14, fontFamily: typography.fontFamily.body, color: colors.text.muted },
  statusLabelActive: { color: colors.text.primary, fontFamily: typography.fontFamily.bodyBold },
  loader: { marginTop: spacing.md },
  footerText: { marginTop: spacing.xl, fontSize: 12, color: colors.text.muted, fontFamily: typography.fontFamily.body },
});
