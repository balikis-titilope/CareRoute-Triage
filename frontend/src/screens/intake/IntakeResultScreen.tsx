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
import { Icon } from '../../components/Icon';
import { useIntakeStore } from '../../store/intakeStore';
import { colors, typography, spacing, radius, shadows } from '../../theme/tokens';

const { width } = Dimensions.get('window');

export default function IntakeResultScreen() {
  const navigation = useNavigation<any>();
  const { result, draft } = useIntakeStore();

  // Fallback for demo if result is null
  const provider = result?.provider || {
    name: 'Dr. Sarah Mercer',
    title: 'Senior Clinical Psychologist, PsyD',
    bio: 'Specializing in anxiety, high-performance stress, and burnout recovery. 12+ years of experience in cognitive behavioral therapy.',
    rating: 4.9,
    reviews: 124,
    matchScore: 98,
    specialties: ['Anxiety', 'CBT', 'Burnout'],
  };

  const handleBook = () => {
    // Navigate to booking or confirmation
    alert('Booking confirmed! Dr. Mercer will see you tomorrow at 10:00 AM.');
    navigation.navigate('Public', { screen: 'Home' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Background Blobs */}
      <View style={styles.blob} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-left" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Match</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon name="bell" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          
          {/* Match Score Badge */}
          <View style={styles.matchScoreBadge}>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreText}>{provider.matchScore}%</Text>
            </View>
            <View>
              <Text style={styles.matchLabel}>Perfect Match</Text>
              <Text style={styles.matchDesc}>Based on your clinical profile</Text>
            </View>
          </View>

          {/* Provider Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.profileHero}>
              <View style={styles.avatarContainer}>
                <Icon name="user" size={60} color="#fff" />
              </View>
              <View style={styles.heroInfo}>
                <Text style={styles.providerName}>{provider.name}</Text>
                <Text style={styles.providerTitle}>{provider.title}</Text>
                <View style={styles.ratingRow}>
                  <View style={styles.stars}>
                    {[1,2,3,4,5].map(s => <Icon key={s} name="star" size={14} color="#FFB74D" />)}
                  </View>
                  <Text style={styles.ratingText}>{provider.rating} ({provider.reviews} reviews)</Text>
                </View>
              </View>
            </View>

            <View style={styles.specialties}>
              {provider.specialties.map((s: string) => (
                <View key={s} style={styles.specialtyTag}>
                  <Text style={styles.specialtyText}>{s}</Text>
                </View>
              ))}
            </View>

            <View style={styles.divider} />

            <Text style={styles.bioTitle}>About Dr. Mercer</Text>
            <Text style={styles.bioText}>{provider.bio}</Text>
          </View>

          {/* Next Steps / Booking */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Next Steps</Text>
            <View style={styles.sectionDivider} />
          </View>

          <View style={styles.appointmentCard}>
            <View style={styles.appointmentInfo}>
              <View style={styles.calendarIcon}>
                <Icon name="calendar" size={24} color={colors.primary} />
              </View>
              <View>
                <Text style={styles.appointmentTitle}>Initial Consultation</Text>
                <Text style={styles.appointmentTime}>Tomorrow, May 11 • 10:00 AM</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.bookBtn} onPress={handleBook}>
              <Text style={styles.bookBtnText}>Confirm Appointment</Text>
              <Icon name="check-circle" size={18} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Trust Items */}
          <View style={styles.trustGrid}>
            <TrustItem icon="shield" title="HIPAA Secure" desc="End-to-end encrypted" />
            <TrustItem icon="lock" title="Confidential" desc="Privacy first care" />
            <TrustItem icon="globe" title="AI Triage" desc="Clinical precision" />
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function TrustItem({ icon, title, desc }: any) {
  return (
    <View style={styles.trustItem}>
      <Icon name={icon} size={20} color={colors.accents.teal} />
      <Text style={styles.trustTitle}>{title}</Text>
      <Text style={styles.trustDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  blob: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: { fontSize: 18, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary },
  iconBtn: { padding: spacing.xs },
  scrollContent: { paddingBottom: spacing.huge },
  container: { paddingHorizontal: spacing.lg },
  matchScoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accents.softTeal,
    padding: spacing.lg,
    borderRadius: radius.xl,
    gap: spacing.lg,
    marginBottom: spacing.xl,
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accents.teal,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  scoreText: { color: '#fff', fontSize: 18, fontFamily: typography.fontFamily.headingBold },
  matchLabel: { fontSize: 18, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary },
  matchDesc: { fontSize: 12, fontFamily: typography.fontFamily.body, color: colors.text.secondary },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: radius.xl,
    padding: spacing.xl,
    ...shadows.md,
    marginBottom: spacing.xxl,
  },
  profileHero: { flexDirection: 'row', gap: spacing.lg, marginBottom: spacing.xl },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfo: { flex: 1, justifyContent: 'center' },
  providerName: { fontSize: 22, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginBottom: 4 },
  providerTitle: { fontSize: 14, fontFamily: typography.fontFamily.body, color: colors.text.secondary, marginBottom: spacing.sm },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stars: { flexDirection: 'row', gap: 2 },
  ratingText: { fontSize: 12, fontFamily: typography.fontFamily.bodyBold, color: colors.text.secondary },
  specialties: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.xl },
  specialtyTag: {
    backgroundColor: colors.surfaceVariant,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  specialtyText: { fontSize: 12, fontFamily: typography.fontFamily.bodyBold, color: colors.primary },
  divider: { height: 1, backgroundColor: colors.border, marginBottom: spacing.xl },
  bioTitle: { fontSize: 16, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginBottom: spacing.sm },
  bioText: { fontSize: 14, fontFamily: typography.fontFamily.body, color: colors.text.secondary, lineHeight: 22 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.xl },
  sectionTitle: { fontSize: 20, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary },
  sectionDivider: { flex: 1, height: 1, backgroundColor: colors.border },
  appointmentCard: {
    backgroundColor: '#fff',
    borderRadius: radius.xl,
    padding: spacing.xl,
    ...shadows.md,
    marginBottom: spacing.xxl,
  },
  appointmentInfo: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg, marginBottom: spacing.xl },
  calendarIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accents.softBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appointmentTitle: { fontSize: 16, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginBottom: 2 },
  appointmentTime: { fontSize: 14, fontFamily: typography.fontFamily.bodyBold, color: colors.primary },
  bookBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.sm,
    ...shadows.md,
  },
  bookBtnText: { color: '#fff', fontSize: 16, fontFamily: typography.fontFamily.bodyBold },
  trustGrid: { flexDirection: 'row', gap: spacing.md },
  trustItem: {
    flex: 1,
    backgroundColor: '#fff',
    padding: spacing.lg,
    borderRadius: radius.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  trustTitle: { fontSize: 13, fontFamily: typography.fontFamily.headingBold, color: colors.text.primary, marginTop: spacing.sm, marginBottom: 2 },
  trustDesc: { fontSize: 10, fontFamily: typography.fontFamily.body, color: colors.text.secondary, textAlign: 'center' },
});
