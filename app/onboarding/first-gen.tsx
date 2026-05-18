import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { setOnboardingData } from '@/store/onboarding';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

type Choice = 'yes' | 'no' | 'prefer_not';

const OPTIONS: { value: Choice; label: string }[] = [
  { value: 'yes', label: 'Yes, I am' },
  { value: 'no', label: 'No, I am not' },
  { value: 'prefer_not', label: 'Prefer not to say' },
];

export default function FirstGenScreen() {
  const [selected, setSelected] = useState<Choice | null>(null);
  const { colors, language } = usePreferences();
  const copy = COPY[language].onboarding;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);

  const handleContinue = () => {
    setOnboardingData({ firstGen: selected });
    router.push('/onboarding/walkthrough');
  };

  const handleSkip = () => {
    router.push('/onboarding/walkthrough');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.step}>{copy.step.replace('{current}', '3').replace('{total}', '4')}</Text>
          <Text style={styles.title}>{copy.firstGenTitle}</Text>
          <Text style={styles.reason}>
            {copy.firstGenReason}
          </Text>
        </View>

        <View style={styles.options}>
          {OPTIONS.map((opt, idx) => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.option, selected === opt.value && styles.optionSelected]}
              onPress={() => setSelected(opt.value)}
              activeOpacity={0.7}
            >
              <View style={[styles.radio, selected === opt.value && styles.radioSelected]}>
                {selected === opt.value && <View style={styles.radioDot} />}
              </View>
              <Text style={[styles.optionText, selected === opt.value && styles.optionTextSelected]}>
                {copy.firstGenOptions[idx]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueBtn, !selected && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={!selected}
          activeOpacity={0.85}
        >
          <Text style={[styles.continueBtnText, !selected && styles.continueBtnTextDisabled]}>
            {copy.continue}
          </Text>
          <ChevronRight size={18} color={selected ? colors.textInverse : colors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip} activeOpacity={0.7}>
          <Text style={styles.skipText}>{copy.skipQuestion}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
  },
  header: {
    marginBottom: Spacing.xxxl,
  },
  step: {
    ...Typography.label,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    lineHeight: 31,
    marginBottom: Spacing.md,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  reason: {
    ...Typography.caption,
    color: colors.textMuted,
    lineHeight: 19,
    fontStyle: 'italic',
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  options: {
    gap: Spacing.sm,
  },
  option: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    ...Shadow.card,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  optionText: {
    ...Typography.bodyMedium,
    color: colors.textSecondary,
    flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  optionTextSelected: {
    color: colors.primary,
  },
  footer: {
    paddingHorizontal: Spacing.base,
    paddingBottom: 32,
    paddingTop: Spacing.base,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: Spacing.sm,
  },
  continueBtn: {
    backgroundColor: colors.primary,
    borderRadius: Radius.md,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  continueBtnDisabled: {
    backgroundColor: colors.borderLight,
  },
  continueBtnText: {
    ...Typography.subheading,
    color: colors.textInverse,
  },
  continueBtnTextDisabled: {
    color: colors.textMuted,
  },
  skipBtn: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  skipText: {
    ...Typography.caption,
    color: colors.textMuted,
  },
});
