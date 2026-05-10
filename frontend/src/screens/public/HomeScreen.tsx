import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Icon } from '../../components/Icon';
import { PublicStackParamList } from '../../navigation/types';
import { colors, typography, spacing, radius, shadows } from '../../theme/tokens';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<PublicStackParamList>>();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Decorative Background Elements */}
      <View style={styles.blob2} />

      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Icon name="activity" size={20} color="#fff" />
          </View>
          <Text style={styles.logoText}>CareRoute <Text style={styles.logoBold}>Triage</Text></Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon name="bell" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroWrapper}>
          <View style={styles.container}>
            {/* Hero Section */}
            <View style={styles.heroSection}>
              <View style={styles.pillBadge}>
                <Icon name="check-circle" size={14} color={colors.accents.teal} />
                <Text style={styles.pillBadgeText}>Advanced Clinical Triage AI</Text>
              </View>

              <Text style={styles.headline}>
                The care you need, {'\n'}
                <Text style={styles.highlight}>matched</Text> with precision.
              </Text>
              <Text style={styles.subheadline}>
                A compassionate, secure, and medically-validated approach to finding your behavioral health specialist.
              </Text>

              <View style={styles.ctaRow}>
                <TouchableOpacity
                  style={styles.btnPrimary}
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('IntakeStart')}
                >
                  <Text style={styles.btnPrimaryText}>Start Intake</Text>
                  <Icon name="arrow-right" size={18} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.btnSecondary} onPress={() => navigation.navigate('Login')}>
                  <Text style={styles.btnSecondaryText}>Clinician Sign In</Text>
                  <Icon name="arrow-right" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.container}>
          {/* Core Features Grid */}
          <View style={styles.grid}>
            <FeatureCard
              icon="shield"
              title="Secure & Private"
              desc="End-to-end encrypted intake"
              bg={colors.accents.softBlue}
              accent={colors.accents.blue}
            />
            <FeatureCard
              icon="activity"
              title="Clinical AI"
              desc="Medically validated triage"
              bg={colors.accents.softTeal}
              accent={colors.accents.teal}
            />
          </View>

          {/* Process Section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>How it works</Text>
            <View style={styles.sectionDivider} />
          </View>

          <View style={styles.processContainer}>
            <StepCard
              num="1"
              title="Share Your Story"
              desc="Complete our secure 5-minute intake. We listen to what's on your mind."
              icon="clipboard"
              accent={colors.accents.blue}
            />
            <StepCard
              num="2"
              title="Clinical Analysis"
              desc="Our AI identifies the best care path based on your specific needs."
              icon="search"
              accent={colors.accents.teal}
            />
            <StepCard
              num="3"
              title="Matched Support"
              desc="Schedule directly with a specialist matched to your clinical profile."
              icon="user"
              accent={colors.accents.indigo}
            />
          </View>

          {/* Commitment Card */}
          <View style={styles.commitmentCard}>
            <View style={styles.commitmentOverlay}>
              <Text style={styles.commitmentTitle}>Clinical Excellence & Safety</Text>
              <Text style={styles.commitmentText}>
                CareRoute is committed to clinical excellence and emotionally safe triage. Every intake is processed through medically-validated rulesets designed to prioritize safety and compassionate routing.
              </Text>
              {/* <View style={styles.emergencyBox}>
                <Text style={styles.emergencyText}>
                  🚨 If you are in immediate danger or experiencing a life-threatening emergency, please call 911 or go to your nearest emergency room.
                </Text>
              </View> */}
            </View>
          </View>

          {/* Traditional Footer */}
          <View style={styles.footer}>
            <View style={styles.footerLogo}>
              <Text style={styles.footerLogoText}>CareRoute <Text style={styles.footerLogoBold}>Triage</Text></Text>
            </View>
            <Text style={styles.footerTagline}>Modern behavioral health infrastructure.</Text>
            <View style={styles.footerLinks}>
              <Text style={styles.footerLink}>Privacy Policy</Text>
              <Text style={styles.footerLink}>Terms of Service</Text>
              <Text style={styles.footerLink}>Contact Support</Text>
            </View>
            <Text style={styles.copyright}>© 2026 CareRoute. All clinical data is encrypted.</Text>
          </View>

        </View>
      </ScrollView>

      {/* Modern Floating Bottom Nav - SYNCED WITH IMAGE */}
      <View style={styles.bottomNavContainer}>
        <View style={styles.bottomNav}>
          <NavItem name="Dashboard" icon="grid" active />
          <NavItem name="Queue" icon="asterisk" />
          <NavItem name="Calendar" icon="calendar" />
          <NavItem name="Profile" icon="user" />
        </View>
      </View>
    </SafeAreaView>
  );
}

function FeatureCard({ icon, title, desc, bg, accent }: any) {
  return (
    <View style={[styles.featureCard, { backgroundColor: bg }]}>
      <View style={[styles.featureIcon, { backgroundColor: accent }]}>
        <Icon name={icon} size={20} color="#fff" />
      </View>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDesc}>{desc}</Text>
    </View>
  );
}

function StepCard({ num, title, desc, icon, accent }: any) {
  return (
    <View style={[styles.stepCard, { borderLeftColor: accent }]}>
      <View style={styles.stepIconContainer}>
        <Icon name={icon} size={24} color={accent} />
      </View>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>{num}. {title}</Text>
        <Text style={styles.stepDesc}>{desc}</Text>
      </View>
    </View>
  );
}

function NavItem({ name, icon, active }: any) {
  const iconColor = active ? colors.primary : '#4A5568';
  return (
    <TouchableOpacity style={[styles.navItem, active && styles.navItemActive]}>
      <Icon name={icon} size={22} color={iconColor} />
      <Text style={[styles.navText, active && styles.navTextActive]}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  blob2: {
    position: 'absolute',
    bottom: 50,
    left: -150,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: 'rgba(45, 212, 191, 0.03)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { fontSize: 18, fontFamily: typography.fontFamily.heading, color: colors.primary },
  logoBold: { fontFamily: typography.fontFamily.headingBold },
  iconBtn: { padding: spacing.xs },
  badgeDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.triage.red,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  scrollContent: { paddingBottom: 150 },
  heroWrapper: {
    backgroundColor: '#F1F5F9',
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  container: { paddingHorizontal: spacing.lg },
  heroSection: { marginTop: spacing.md, marginBottom: spacing.lg },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    gap: spacing.xs,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  pillBadgeText: { fontSize: 12, fontFamily: typography.fontFamily.bodyBold, color: colors.primary, letterSpacing: 0.5, textTransform: 'uppercase' },
  headline: {
    fontSize: 40,
    fontFamily: typography.fontFamily.headingBold,
    color: colors.text.primary,
    lineHeight: 48,
    marginBottom: spacing.md,
  },
  highlight: { color: colors.accents.teal },
  subheadline: {
    fontSize: 16,
    fontFamily: typography.fontFamily.body,
    color: colors.text.secondary,
    lineHeight: 26,
    marginBottom: spacing.xl,
    opacity: 0.8,
  },
  ctaRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  btnPrimary: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    alignItems: 'center',
    gap: spacing.sm,
    ...shadows.md,
  },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontFamily: typography.fontFamily.bodyBold },
  btnSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    gap: spacing.xs,
  },
  btnSecondaryText: { color: colors.primary, fontSize: 14, fontFamily: typography.fontFamily.bodyBold },
  grid: { flexDirection: 'row', gap: spacing.md, marginVertical: spacing.xxl },
  featureCard: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  featureTitle: { fontSize: 16, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginBottom: 4 },
  featureDesc: { fontSize: 12, fontFamily: typography.fontFamily.body, color: colors.text.secondary, opacity: 0.8 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.xl },
  sectionTitle: { fontSize: 20, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary },
  sectionDivider: { flex: 1, height: 1, backgroundColor: colors.border },
  processContainer: { gap: spacing.md, marginBottom: spacing.xxl },
  stepCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderLeftWidth: 4,
    ...shadows.sm,
    alignItems: 'center',
  },
  stepIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  stepContent: { flex: 1 },
  stepTitle: { fontSize: 18, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginBottom: 2 },
  stepDesc: { fontSize: 14, fontFamily: typography.fontFamily.body, color: colors.text.secondary, lineHeight: 20 },
  commitmentCard: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadows.md,
    marginBottom: spacing.xxl,
  },
  commitmentOverlay: { padding: spacing.xl, backgroundColor: 'rgba(26, 43, 60, 0.85)' },
  commitmentTitle: { fontSize: 20, fontFamily: typography.fontFamily.headingBold, color: '#fff', marginBottom: spacing.sm },
  commitmentText: { fontSize: 14, fontFamily: typography.fontFamily.body, color: 'rgba(255,255,255,0.9)', lineHeight: 22, marginBottom: spacing.lg },
  emergencyBox: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  emergencyText: { color: '#FF8A8A', fontSize: 13, fontFamily: typography.fontFamily.bodyBold, lineHeight: 18 },
  footer: {
    marginTop: spacing.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: 'rgba(43, 87, 131, 0.05)'
  },
  footerLogo: { marginBottom: spacing.sm },
  footerLogoText: { fontSize: 18, fontFamily: typography.fontFamily.heading, color: colors.text.primary },
  footerLogoBold: { fontFamily: typography.fontFamily.headingBold },
  footerTagline: { fontSize: 14, fontFamily: typography.fontFamily.body, color: colors.text.secondary, marginBottom: spacing.xl },
  footerLinks: { flexDirection: 'row', gap: spacing.lg, marginBottom: spacing.xl },
  footerLink: { fontSize: 14, fontFamily: typography.fontFamily.bodyBold, color: colors.primary },
  copyright: { fontSize: 12, fontFamily: typography.fontFamily.body, color: colors.text.muted },
  bottomNavContainer: {
    position: 'absolute',
    bottom: 30,
    left: spacing.lg,
    right: spacing.lg,
    height: 80,
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: radius.xl,
    ...shadows.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
  },
  navItemActive: {
    backgroundColor: colors.accents.softBlue, // Light blue background for active state
  },
  navText: {
    fontSize: 11,
    fontFamily: typography.fontFamily.bodyBold,
    color: '#4A5568',
    marginTop: 4,
  },
  navTextActive: {
    color: colors.primary,
  },
});
