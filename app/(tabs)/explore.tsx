import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import {
  Calculator, BookOpen, CreditCard, Users, Calendar, Award, Sparkles, ChevronRight,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { TOOLS, type Tool } from '@/constants/tools';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Calculator,
  BookOpen,
  CreditCard,
  Users,
  Calendar,
  Award,
};

// The one tool we want to feature prominently (first in list = GPA Calc)
const FEATURED = TOOLS[0];

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.screenTitle}>Explore</Text>
        <Text style={styles.screenSubtitle}>Tools and guides for university life</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Featured tool banner */}
        <FeaturedCard tool={FEATURED} />

        {/* Quick-access grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Sparkles size={14} color={Colors.textSecondary} strokeWidth={2} />
            <Text style={styles.sectionLabel}>Quick Tools</Text>
          </View>
          <View style={styles.quickGrid}>
            {TOOLS.map(tool => (
              <QuickCard key={tool.id} tool={tool} />
            ))}
          </View>
        </View>

        {/* Help nudge */}
        <View style={styles.nudgeRow}>
          <Text style={styles.nudgeText}>
            Can't find what you need? Browse by category on the{' '}
            <Text style={styles.nudgeLink} onPress={() => router.replace('/')}>Home</Text>
            {' '}tab or use{' '}
            <Text style={styles.nudgeLink} onPress={() => router.replace('/search')}>Search</Text>.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Featured card ────────────────────────────────────────────────────────────

function FeaturedCard({ tool }: { tool: Tool }) {
  const Icon = ICON_MAP[tool.iconName];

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
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredBadgeText}>Featured tool</Text>
        </View>
      </View>
      <Text style={styles.featuredTitle}>{tool.label}</Text>
      <Text style={styles.featuredDetail}>{tool.detail}</Text>
      <View style={styles.featuredCta}>
        <Text style={[styles.featuredCtaText, { color: tool.color }]}>Open tool</Text>
        <ChevronRight size={14} color={tool.color} strokeWidth={2.2} />
      </View>
    </TouchableOpacity>
  );
}

// ─── Quick grid card ──────────────────────────────────────────────────────────

function QuickCard({ tool }: { tool: Tool }) {
  const Icon = ICON_MAP[tool.iconName];

  return (
    <TouchableOpacity
      key={tool.id}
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

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.background,
  },
  screenTitle: {
    fontSize: 26,
    fontFamily: 'Inter-Bold',
    color: Colors.text,
    marginBottom: 4,
  },
  screenSubtitle: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },

  // Featured card
  featuredCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderTopWidth: 3,
    padding: Spacing.base,
    gap: Spacing.sm,
    ...Shadow.card,
  },
  featuredTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  featuredIconWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: Colors.primaryMuted,
    borderRadius: Radius.pill,
  },
  featuredBadgeText: {
    ...Typography.label,
    color: Colors.primary,
  },
  featuredTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: Colors.text,
    lineHeight: 24,
  },
  featuredDetail: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  featuredCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: Spacing.xs,
  },
  featuredCtaText: {
    ...Typography.captionMedium,
  },

  // Section header
  section: {
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionLabel: {
    ...Typography.subheading,
    color: Colors.text,
  },

  // Quick grid
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickItem: {
    width: '48%',
    minHeight: 166,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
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
    color: Colors.text,
    lineHeight: 22,
    marginBottom: 5,
  },
  quickDetail: {
    ...Typography.label,
    color: Colors.textMuted,
    lineHeight: 16,
  },

  // Help nudge
  nudgeRow: {
    paddingHorizontal: Spacing.xs,
    paddingBottom: Spacing.sm,
  },
  nudgeText: {
    ...Typography.caption,
    color: Colors.textMuted,
    lineHeight: 20,
    textAlign: 'center',
  },
  nudgeLink: {
    ...Typography.captionMedium,
    color: Colors.accent,
  },
});