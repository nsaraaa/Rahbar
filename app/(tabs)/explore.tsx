import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import {
  Calculator, BookOpen, CreditCard, Users, Calendar, Award, Sparkles, ChevronRight,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { TOOLS, type Tool } from '@/constants/tools';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Calculator, BookOpen, CreditCard, Users, Calendar, Award,
};

const FEATURED = TOOLS[0];

export default function ExploreScreen() {
  const { colors, language } = usePreferences();
  const isUrdu = language === 'ur';
  const copy = COPY[language].exploreTools;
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
        <FeaturedCard tool={FEATURED} colors={colors} isUrdu={isUrdu} copy={copy} />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Sparkles size={14} color={colors.textSecondary} strokeWidth={2} />
            <Text style={styles.sectionLabel}>{copy.quickTools}</Text>
          </View>
          <View style={styles.quickGrid}>
            {TOOLS.map(tool => (
              <QuickCard key={tool.id} tool={tool} colors={colors} isUrdu={isUrdu} />
            ))}
          </View>
        </View>

        <View style={styles.nudgeRow}>
          <Text style={styles.nudgeText}>
            {copy.nudge}{' '}
            <Text style={styles.nudgeLink} onPress={() => router.replace('/')}>{copy.nudgeHome}</Text>
            {' '}{copy.nudgeOr}{' '}
            <Text style={styles.nudgeLink} onPress={() => router.replace('/search')}>{copy.nudgeSearch}</Text>
            {copy.nudgeEnd}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function FeaturedCard({
  tool, colors, isUrdu, copy,
}: { tool: Tool; colors: AppColors; isUrdu: boolean; copy: any }) {
  const Icon = ICON_MAP[tool.iconName];
  const styles = createStyles(colors, isUrdu);

  return (
    <TouchableOpacity
      style={[styles.featuredCard, { borderTopColor: tool.color }]}
      activeOpacity={0.75}
      onPress={() => router.push(`/explore/${tool.id}` as any)}
    >
      <View style={styles.featuredTop}>
        <View style={[styles.featuredIconWrap, { backgroundColor: tool.tint }]}>
          {Icon && <Icon size={24} color={tool.color} strokeWidth={1.9} />}
        </View>
        <View style={[styles.featuredBadge, { backgroundColor: colors.primaryMuted }]}>
          <Text style={[styles.featuredBadgeText, { color: colors.primary }]}>{copy.featuredBadge}</Text>
        </View>
      </View>
      <Text style={styles.featuredTitle}>{tool.label}</Text>
      <Text style={styles.featuredDetail}>{tool.detail}</Text>
      <View style={styles.featuredCta}>
        <Text style={[styles.featuredCtaText, { color: tool.color }]}>{copy.openTool}</Text>
        <ChevronRight size={14} color={tool.color} strokeWidth={2.2} />
      </View>
    </TouchableOpacity>
  );
}

function QuickCard({
  tool, colors, isUrdu,
}: { tool: Tool; colors: AppColors; isUrdu: boolean }) {
  const Icon = ICON_MAP[tool.iconName];
  const styles = createStyles(colors, isUrdu);

  return (
    <TouchableOpacity
      style={styles.quickItem}
      activeOpacity={0.7}
      onPress={() => router.push(`/explore/${tool.id}` as any)}
    >
      <View style={[styles.quickAccent, { backgroundColor: tool.color }]} />
      <View style={[styles.quickIcon, { backgroundColor: tool.tint }]}>
        {Icon && <Icon size={26} color={tool.color} strokeWidth={1.9} />}
      </View>
      <View>
        <Text style={styles.quickLabel}>{tool.shortLabel}</Text>
        <Text style={styles.quickDetail} numberOfLines={2}>{tool.description}</Text>
      </View>
    </TouchableOpacity>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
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
    marginBottom: 4,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  screenSubtitle: {
    ...Typography.caption,
    color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },
  featuredCard: {
    backgroundColor: colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderTopWidth: 3,
    padding: Spacing.base,
    gap: Spacing.sm,
    ...Shadow.card,
  },
  featuredTop: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  featuredIconWrap: {
    width: 48, height: 48, borderRadius: Radius.lg,
    alignItems: 'center', justifyContent: 'center',
  },
  featuredBadge: {
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.pill,
  },
  featuredBadgeText: { ...Typography.label },
  featuredTitle: {
    fontSize: 18, fontFamily: 'Inter-SemiBold',
    color: colors.text, lineHeight: 24,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  featuredDetail: {
    ...Typography.caption,
    color: colors.textSecondary,
    lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  featuredCta: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: Spacing.xs,
  },
  featuredCtaText: { ...Typography.captionMedium },
  section: { gap: Spacing.md },
  sectionHeader: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionLabel: {
    ...Typography.subheading,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  quickItem: {
    width: '48%', minHeight: 166,
    backgroundColor: colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.borderLight,
    padding: Spacing.base,
    justifyContent: 'space-between',
    overflow: 'hidden',
    ...Shadow.card,
  },
  quickAccent: {
    position: 'absolute', top: 0, left: 0, right: 0, height: 4,
  },
  quickIcon: {
    width: 54, height: 54, borderRadius: Radius.lg,
    alignItems: 'center', justifyContent: 'center',
  },
  quickLabel: {
    ...Typography.subheading,
    color: colors.text,
    lineHeight: 22, marginBottom: 5,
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
  nudgeRow: { paddingHorizontal: Spacing.xs, paddingBottom: Spacing.sm },
  nudgeText: {
    ...Typography.caption,
    color: colors.textMuted,
    lineHeight: 20,
    textAlign: 'center',
  },
  nudgeLink: { ...Typography.captionMedium, color: colors.accent },
});