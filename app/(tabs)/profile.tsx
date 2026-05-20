import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { Check, Languages, Moon, Sun, UserRound } from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { getOnboardingData } from '@/store/onboarding';
import { type Language, type ThemeMode, usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

export default function ProfileScreen() {
  const data = getOnboardingData();
  const { colors, language, theme, setPreferences } = usePreferences();
  const copy = COPY[language].profile;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);

  const setTheme = (value: ThemeMode) => setPreferences({ theme: value });
  const setLanguage = (value: Language) => setPreferences({ language: value });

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
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <UserRound size={28} color={colors.primary} strokeWidth={1.8} />
          </View>
          <View style={styles.profileCopy}>
            <Text style={styles.profileName}>Sara</Text>
            <Text style={styles.profileMeta}>{copy.account}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.appearance}</Text>
          <View style={styles.segment}>
            <PreferenceButton
              label={copy.light}
              active={theme === 'light'}
              Icon={Sun}
              colors={colors}
              onPress={() => setTheme('light')}
            />
            <PreferenceButton
              label={copy.dark}
              active={theme === 'dark'}
              Icon={Moon}
              colors={colors}
              onPress={() => setTheme('dark')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.language}</Text>
          <View style={styles.segment}>
            <PreferenceButton
              label={copy.english}
              active={language === 'en'}
              Icon={Languages}
              colors={colors}
              onPress={() => setLanguage('en')}
            />
            <PreferenceButton
              label={copy.urdu}
              active={language === 'ur'}
              Icon={Languages}
              colors={colors}
              onPress={() => setLanguage('ur')}
            />
          </View>
        </View>

        <View style={styles.infoCard}>
          <InfoRow label={copy.university} value={data.university || copy.notSet} styles={styles} />
          <InfoRow label={copy.program} value={data.program || copy.notSet} styles={styles} />
          <InfoRow label={copy.year} value={data.year || copy.notSet} styles={styles} last />
        </View>
      </ScrollView>
    </View>
  );
}

function PreferenceButton({
  label,
  active,
  Icon,
  colors,
  onPress,
}: {
  label: string;
  active: boolean;
  Icon: typeof Sun;
  colors: AppColors;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[
        stylesForButton.base,
        { backgroundColor: active ? colors.primaryMuted : colors.surface, borderColor: active ? colors.primary : colors.border },
      ]}
      onPress={onPress}
      activeOpacity={0.78}
    >
      <Icon size={18} color={active ? colors.primary : colors.textMuted} strokeWidth={1.9} />
      <Text style={[stylesForButton.text, { color: active ? colors.primary : colors.textSecondary }]}>
        {label}
      </Text>
      {active && <Check size={16} color={colors.primary} strokeWidth={2.2} />}
    </TouchableOpacity>
  );
}

function InfoRow({
  label,
  value,
  styles,
  last,
}: {
  label: string;
  value: string;
  styles: ReturnType<typeof createStyles>;
  last?: boolean;
}) {
  return (
    <View style={[styles.infoRow, last && styles.infoRowLast]}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} numberOfLines={1}>{value}</Text>
    </View>
  );
}

const stylesForButton = StyleSheet.create({
  base: {
    flex: 1,
    minHeight: 50,
    borderWidth: 1.5,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  text: {
    ...Typography.captionMedium,
  },
});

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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.base,
    gap: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  profileCard: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    ...Shadow.card,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryMuted,
  },
  profileCopy: {
    flex: 1,
  },
  profileName: {
    ...Typography.heading,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
  },
  profileMeta: {
    ...Typography.caption,
    color: colors.textMuted,
    marginTop: 2,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  section: {
    gap: Spacing.sm,
  },
  sectionLabel: {
    ...Typography.subheading,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  segment: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    gap: Spacing.sm,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadow.card,
  },
  infoRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: Spacing.md,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoLabel: {
    ...Typography.captionMedium,
    color: colors.textMuted,
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  infoValue: {
    ...Typography.bodyMedium,
    color: colors.text,
    flex: 1,
    textAlign: isUrdu ? 'left' : 'right',
  },
});
