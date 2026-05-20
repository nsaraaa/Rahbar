import { Stack, router, useLocalSearchParams } from 'expo-router';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import {
  ArrowLeft, CalendarDays, MapPin, ChevronRight, ExternalLink,
} from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { getLocalizedCategoryContent, type CategoryItem, type CategorySection } from '@/constants/categoryContent';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

function sectionIcon(kind: CategorySection['kind']) {
  if (kind === 'contacts') return MapPin;
  if (kind === 'events' || kind === 'banners') return CalendarDays;
  if (kind === 'resources') return ExternalLink;
  return ChevronRight;
}

function ItemCard({
  item,
  kind,
  colors,
  styles,
}: {
  item: CategoryItem;
  kind: CategorySection['kind'];
  colors: AppColors;
  styles: ReturnType<typeof createStyles>;
}) {
  const Icon = sectionIcon(kind);
  const isBanner = kind === 'banners' || kind === 'events';

  return (
    <TouchableOpacity
      style={[styles.itemCard, isBanner && styles.bannerCard]}
      activeOpacity={0.75}
    >
      <View style={styles.itemHeader}>
        <View style={[styles.itemIcon, isBanner && styles.bannerIcon]}>
          <Icon size={16} color={isBanner ? colors.warning : colors.primary} strokeWidth={2} />
        </View>
        {item.tag && (
          <View style={[styles.tag, isBanner && styles.bannerTag]}>
            <Text style={[styles.tagText, isBanner && styles.bannerTagText]}>{item.tag}</Text>
          </View>
        )}
      </View>
      <Text style={styles.itemTitle}>{item.title}</Text>
      {item.meta && <Text style={styles.itemMeta}>{item.meta}</Text>}
      {item.detail && <Text style={styles.itemDetail}>{item.detail}</Text>}
    </TouchableOpacity>
  );
}

export default function CategoryDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { colors, language } = usePreferences();
  const copy = COPY[language].category;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);
  const category = getLocalizedCategoryContent(slug, language);

  if (!category) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
            <ArrowLeft size={20} color={colors.text} strokeWidth={2} />
          </TouchableOpacity>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>{copy.notFound}</Text>
          <Text style={styles.emptyText}>{copy.moved}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={colors.text} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.kicker}>{category.count} {copy.resources}</Text>
          <Text style={styles.title}>{category.label}</Text>
          <Text style={styles.summary}>{category.summary}</Text>
        </View>

        {category.sections.map(section => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.itemList}>
              {section.items.map(item => (
                <ItemCard
                  key={`${section.title}-${item.title}`}
                  item={item}
                  kind={section.kind}
                  colors={colors}
                  styles={styles}
                />
              ))}
            </View>
          </View>
        ))}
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
    paddingBottom: Spacing.sm,
    backgroundColor: colors.background,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  hero: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
  },
  kicker: {
    ...Typography.label,
    color: colors.accent,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    lineHeight: 34,
    color: colors.text,
    marginBottom: Spacing.sm,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  summary: {
    ...Typography.body,
    color: colors.textSecondary,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  section: {
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.subheading,
    color: colors.text,
    marginBottom: Spacing.md,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  itemList: {
    gap: Spacing.md,
  },
  itemCard: {
    backgroundColor: colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: Spacing.base,
  },
  bannerCard: {
    borderColor: colors.warningLight,
    ...Shadow.card,
  },
  itemHeader: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  itemIcon: {
    width: 34,
    height: 34,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryMuted,
  },
  bannerIcon: {
    backgroundColor: colors.warningLight,
  },
  tag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.pill,
    backgroundColor: colors.primaryMuted,
  },
  bannerTag: {
    backgroundColor: colors.warningLight,
  },
  tagText: {
    ...Typography.label,
    color: colors.primary,
  },
  bannerTagText: {
    color: colors.warning,
  },
  itemTitle: {
    ...Typography.bodyMedium,
    color: colors.text,
    marginBottom: 3,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  itemMeta: {
    ...Typography.captionMedium,
    color: colors.accent,
    marginBottom: 6,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  itemDetail: {
    ...Typography.caption,
    color: colors.textSecondary,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.heading,
    color: colors.text,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    ...Typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
