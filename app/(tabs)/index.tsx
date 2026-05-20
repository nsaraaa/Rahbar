import { useState } from 'react';
import { router } from 'expo-router';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Platform,
} from 'react-native';
import {
  X, ChevronRight, TrendingUp, Building2, Scale, Heart, Star,
  House, DollarSign, GraduationCap, Megaphone,
} from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius } from '@/constants/theme';
import { getOnboardingData } from '@/store/onboarding';
import { getLocalizedCategoryContents } from '@/constants/categoryContent';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

const CATEGORY_ICONS = [GraduationCap, TrendingUp, Building2, Scale, Heart, Star, House, DollarSign];

const ALERTS = [
  { id: '1', type: 'urgent' },
  { id: '2', text: 'Course registration opens tomorrow', type: 'info' },
];

function getGreeting(copy: typeof COPY.en.home) {
  const hour = new Date().getHours();
  if (hour < 12) return copy.morning;
  if (hour < 17) return copy.afternoon;
  return copy.evening;
}

export default function HomeScreen() {
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const data = getOnboardingData();
  const { colors, language } = usePreferences();
  const copy = COPY[language].home;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);
  const userName = 'Sara';
  const categories = getLocalizedCategoryContents(language).map((cat, idx) => ({
    ...cat,
    Icon: CATEGORY_ICONS[idx],
  }));
  const urgentAlert = ALERTS.find(a => a.type === 'urgent' && !dismissedAlerts.includes(a.id));

  return (
    <View style={styles.container}>
      <StatusBar barStyle={colors.background === '#08111C' ? 'light-content' : 'dark-content'} />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.uniTag} activeOpacity={0.7}>
          <Text style={styles.uniTagText} numberOfLines={1}>
            {data.university || copy.fallbackUniversity}
          </Text>
          <ChevronRight size={14} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>{getGreeting(copy)}, {userName}</Text>
          <Text style={styles.semesterText}>{copy.semester}</Text>
        </View>

        {/* Urgent alert */}
        {urgentAlert && (
          <View style={styles.alertBanner}>
            <View style={styles.alertLeft}>
              <Megaphone size={15} color={colors.warning} strokeWidth={2} />
              <Text style={styles.alertText}>{copy.urgentAlert}</Text>
            </View>
            <TouchableOpacity
              style={styles.alertDismiss}
              onPress={() => setDismissedAlerts(p => [...p, urgentAlert.id])}
              activeOpacity={0.7}
            >
              <X size={14} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        )}

        {/* Browse by Category */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>{copy.browse}</Text>
          </View>
          <View style={styles.categoryGrid}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.slug}
                style={styles.categoryTile}
                activeOpacity={0.7}
                onPress={() => router.push(`/category/${cat.slug}`)}
              >
                <View style={styles.categoryIconWrap}>
                  <cat.Icon size={20} color={colors.primary} strokeWidth={1.8} />
                </View>
                <Text style={styles.categoryLabel} numberOfLines={2}>{cat.label}</Text>
                <Text style={styles.categoryCount}>{cat.count} {copy.articles}</Text>
              </TouchableOpacity>
            ))}
          </View>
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
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.sm,
    backgroundColor: colors.background,
  },
  uniTag: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    marginRight: Spacing.md,
  },
  uniTagText: {
    ...Typography.bodyMedium,
    color: colors.primary,
    flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  greeting: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: 0,
  },
  greetingText: {
    fontSize: 22,
    fontFamily: 'Inter-SemiBold',
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
    marginBottom: 3,
  },
  semesterText: {
    ...Typography.caption,
    color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  alertBanner: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: Spacing.base,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    borderRadius: Radius.md,
    backgroundColor: colors.warningLight,
    borderLeftWidth: 3,
    borderLeftColor: colors.warning,
  },
  alertLeft: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  alertText: {
    ...Typography.captionMedium,
    color: colors.warning,
    flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  alertDismiss: {
    padding: 4,
    marginLeft: Spacing.sm,
  },
  section: {
    paddingTop: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  sectionLabel: {
    ...Typography.subheading,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  viewAll: {
    ...Typography.captionMedium,
    color: colors.accent,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
  },
  categoryTile: {
    width: '47.9%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  categoryIconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  categoryLabel: {
    ...Typography.captionMedium,
    color: colors.text,
    lineHeight: 17,
    marginBottom: 4,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  categoryCount: {
    ...Typography.label,
    color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
});
