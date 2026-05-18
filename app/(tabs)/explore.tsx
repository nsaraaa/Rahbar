import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import {
  Calculator, BookOpen, CreditCard, Users, Calendar, Award, Sparkles,
} from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { COPY } from '@/constants/i18n';
import { usePreferences } from '@/store/preferences';

const QUICK_ACCESS = [
  {
    label: { en: 'GPA Calc', ur: 'GPA حساب' },
    detail: { en: 'Estimate semester and cumulative standing', ur: 'سمسٹر اور cumulative standing کا اندازہ لگائیں' },
    Icon: Calculator,
  },
  {
    label: { en: 'Registration', ur: 'رجسٹریشن' },
    detail: { en: 'Course picks, add/drop, and deadlines', ur: 'کورس انتخاب، add/drop، اور deadlines' },
    Icon: BookOpen,
  },
  {
    label: { en: 'Fee Portal', ur: 'فیس پورٹل' },
    detail: { en: 'Challans, dues, aid, and payment help', ur: 'Challans، dues، aid، اور payment help' },
    Icon: CreditCard,
  },
  {
    label: { en: 'TA Directory', ur: 'TA ڈائریکٹری' },
    detail: { en: 'Find office hours and course support', ur: 'Office hours اور course support تلاش کریں' },
    Icon: Users,
  },
  {
    label: { en: 'Exam Schedule', ur: 'امتحانی شیڈول' },
    detail: { en: 'Dates, rooms, and exam-day rules', ur: 'Dates، rooms، اور exam-day rules' },
    Icon: Calendar,
  },
  {
    label: { en: 'Societies', ur: 'سوسائٹیز' },
    detail: { en: 'Clubs, events, teams, and leadership', ur: 'Clubs، events، teams، اور leadership' },
    Icon: Award,
  },
];

export default function ExploreScreen() {
  const { colors, language } = usePreferences();
  const copy = COPY[language].explore;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.screenTitle}>{copy.title}</Text>
        <Text style={styles.screenSubtitle}>{copy.subtitle}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.featurePanel}>
          <View style={styles.featureIcon}>
            <Sparkles size={18} color={colors.accent} strokeWidth={2} />
          </View>
          <View style={styles.featureCopy}>
            <Text style={styles.featureTitle}>{copy.featureTitle}</Text>
            <Text style={styles.featureText}>
              {copy.featureText}
            </Text>
          </View>
        </View>

        <View style={styles.quickAccessGrid}>
          {QUICK_ACCESS.map((item, idx) => {
            const iconColor = idx % 3 === 2 ? colors.warning : idx % 2 === 0 ? colors.primary : colors.accent;
            const iconTint = idx % 3 === 2 ? colors.warningLight : idx % 2 === 0 ? colors.primaryMuted : colors.accentLight;

            return (
            <TouchableOpacity key={item.label.en} style={styles.quickItem} activeOpacity={0.7}>
              <View style={[styles.quickAccent, { backgroundColor: iconColor }]} />
              <View style={[styles.quickIcon, { backgroundColor: iconTint }]}>
                <item.Icon size={26} color={iconColor} strokeWidth={1.9} />
              </View>
              <View>
                <Text style={styles.quickLabel}>{item.label[language]}</Text>
                <Text style={styles.quickDetail} numberOfLines={2}>{item.detail[language]}</Text>
              </View>
            </TouchableOpacity>
          )})}
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.lg,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 26,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
    marginBottom: 4,
  },
  screenSubtitle: {
    ...Typography.caption,
    color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.base,
    paddingBottom: Spacing.xl,
    gap: Spacing.xl,
  },
  featurePanel: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.base,
    backgroundColor: colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentLight,
  },
  featureCopy: {
    flex: 1,
  },
  featureTitle: {
    ...Typography.bodyMedium,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
    marginBottom: 2,
  },
  featureText: {
    ...Typography.caption,
    color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickItem: {
    width: '48%',
    minHeight: 166,
    backgroundColor: colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: Spacing.base,
    justifyContent: 'space-between',
    overflow: 'hidden',
    ...Shadow.card,
  },
  quickAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  quickIcon: {
    width: 54,
    height: 54,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: {
    ...Typography.subheading,
    color: colors.text,
    lineHeight: 22,
    marginBottom: 5,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  quickDetail: {
    ...Typography.label,
    color: colors.textMuted,
    lineHeight: 16,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
});
