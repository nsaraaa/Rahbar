import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { ArrowLeft, AlertTriangle, Clock } from 'lucide-react-native';
import { router } from 'expo-router';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

export default function RegistrationScreen() {
  const { colors, language } = usePreferences();
  const isUrdu = language === 'ur';
  const copy = COPY[language].exploreTools.registration;
  const styles = createStyles(colors, isUrdu);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>{copy.title}</Text>
          <Text style={styles.headerSub}>{copy.subtitle}</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Active deadlines */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.deadlines}</Text>
          <View style={styles.card}>
            {copy.reminders.map((r: string, idx: number) => (
              <View key={idx}
                style={[styles.reminderRow, idx === copy.reminders.length - 1 && styles.rowLast]}>
                {idx === 0
                  ? <AlertTriangle size={14} color={colors.warning} strokeWidth={2} />
                  : <Clock size={14} color={colors.textMuted} strokeWidth={1.8} />}
                <Text style={[styles.reminderText, idx === 0 && { color: colors.warning }]}>
                  {r}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Steps */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.checklist}</Text>
          {copy.steps.map((step: any, idx: number) => (
            <View key={idx} style={styles.stepCard}>
              <View style={styles.stepLeft}>
                <View style={styles.stepNum}>
                  <Text style={styles.stepNumText}>{idx + 1}</Text>
                </View>
                {idx < copy.steps.length - 1 && <View style={styles.stepLine} />}
              </View>
              <View style={styles.stepBody}>
                <View style={styles.stepTitleRow}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  {step.tag && (
                    <View style={[styles.stepTag, { backgroundColor: colors.primaryMuted }]}>
                      <Text style={[styles.stepTagText, { color: colors.primary }]}>{step.tag}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.stepDetail}>{step.detail}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.whoToContact}</Text>
          <View style={styles.card}>
            {copy.contacts.map((c: any, idx: number) => (
              <View key={idx}
                style={[styles.contactRow, idx === copy.contacts.length - 1 && styles.rowLast]}>
                <View style={styles.contactDot} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.contactTitle}>{c.title}</Text>
                  <Text style={styles.contactLocation}>{c.location}</Text>
                  <Text style={styles.contactDetail}>{c.detail}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.base,
    backgroundColor: colors.surface,
    borderBottomWidth: 1, borderBottomColor: colors.border,
    gap: Spacing.md,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.background,
  },
  headerText: { flex: 1 },
  headerTitle: {
    fontSize: 18, fontFamily: 'Inter-SemiBold', color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
  },
  headerSub: {
    ...Typography.label, color: colors.textMuted, marginTop: 2,
    textAlign: isUrdu ? 'right' : 'left',
  },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, paddingBottom: Spacing.xxl, gap: Spacing.xl },
  section: { gap: Spacing.sm },
  sectionLabel: {
    ...Typography.subheading, color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  card: {
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden', ...Shadow.card,
  },
  reminderRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm,
    paddingHorizontal: Spacing.base, paddingVertical: 13,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  reminderText: {
    ...Typography.captionMedium, color: colors.textSecondary, flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  rowLast: { borderBottomWidth: 0 },
  stepCard: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    gap: Spacing.md, paddingBottom: Spacing.md,
  },
  stepLeft: { alignItems: 'center', width: 28 },
  stepNum: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  stepNumText: { fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' },
  stepLine: {
    flex: 1, width: 2,
    backgroundColor: colors.borderLight,
    marginTop: 4, marginBottom: -4,
  },
  stepBody: {
    flex: 1, backgroundColor: colors.surface,
    borderRadius: Radius.lg, borderWidth: 1, borderColor: colors.borderLight,
    padding: Spacing.base, gap: Spacing.sm, ...Shadow.card,
  },
  stepTitleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'flex-start', gap: Spacing.sm, flexWrap: 'wrap',
  },
  stepTitle: {
    ...Typography.bodyMedium, color: colors.text, flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  stepTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.sm },
  stepTagText: { ...Typography.label },
  stepDetail: {
    ...Typography.caption, color: colors.textSecondary, lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  contactRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  contactDot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: colors.accent, marginTop: 6,
  },
  contactTitle: {
    ...Typography.bodyMedium, color: colors.text, marginBottom: 2,
    textAlign: isUrdu ? 'right' : 'left',
  },
  contactLocation: {
    ...Typography.label, color: colors.primary, marginBottom: 3,
    textAlign: isUrdu ? 'right' : 'left',
  },
  contactDetail: {
    ...Typography.caption, color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
});