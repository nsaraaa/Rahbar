import { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { PROGRAMS, STUDY_YEARS } from '@/constants/universities';
import { setOnboardingData } from '@/store/onboarding';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

const PROGRAM_DEPT_MAP: Record<string, string> = {
  'BS Computer Science': 'Department of Computer Science',
  'BS Software Engineering': 'Department of Computer Science',
  'BS Electrical Engineering': 'Department of Electrical Engineering',
  'BS Mechanical Engineering': 'Department of Mechanical Engineering',
  'BS Civil Engineering': 'Department of Civil Engineering',
  'BBA (Bachelor of Business Administration)': 'School of Business',
  'BS Accounting & Finance': 'School of Business',
  'BS Economics': 'Department of Economics',
  'MBBS (Medicine)': 'Faculty of Medicine',
  'BS Psychology': 'Department of Psychology',
  'BS Mathematics': 'Department of Mathematics',
  'BS Physics': 'Department of Physics',
  'BS Chemistry': 'Department of Chemistry',
  'BS Biology': 'Department of Biology',
  'BS Mass Communication': 'Department of Media Studies',
  'BS Political Science': 'Department of Social Sciences',
  'BS Law (LLB)': 'Faculty of Law',
  'BS Architecture': 'Department of Architecture',
  'BS Data Science': 'Department of Computer Science',
  'BS Artificial Intelligence': 'Department of Computer Science',
  'BS Cyber Security': 'Department of Computer Science',
  'BS Bioinformatics': 'Department of Biosciences',
  'BS Environmental Science': 'Department of Environmental Sciences',
  'BS English Literature': 'Department of Humanities',
  'MS Computer Science': 'Department of Computer Science',
  'MS Business Administration (MBA)': 'School of Business',
  'MS Electrical Engineering': 'Department of Electrical Engineering',
  'PhD Computer Science': 'Department of Computer Science',
};

export default function ProfileScreen() {
  const [year, setYear] = useState('');
  const [programQuery, setProgramQuery] = useState('');
  const [program, setProgram] = useState('');
  const [department, setDepartment] = useState('');
  const [showProgramDropdown, setShowProgramDropdown] = useState(false);
  const { colors, language } = usePreferences();
  const copy = COPY[language].onboarding;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);

  const filteredPrograms = programQuery.length > 1
    ? PROGRAMS.filter(p => p.toLowerCase().includes(programQuery.toLowerCase()))
    : [];

  const selectProgram = (p: string) => {
    setProgram(p);
    setProgramQuery(p);
    setDepartment(PROGRAM_DEPT_MAP[p] || '');
    setShowProgramDropdown(false);
  };

  const canContinue = year && program;

  const handleContinue = () => {
    setOnboardingData({ year, program, department });
    router.push('/onboarding/first-gen');
  };

  const handleSkip = () => {
    router.push('/onboarding/first-gen');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.step}>{copy.step.replace('{current}', '2').replace('{total}', '4')}</Text>
          <Text style={styles.title}>{copy.profileTitle}</Text>
          <Text style={styles.subtitle}>{copy.profileSubtitle}</Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{copy.yearOfStudy}</Text>
          <View style={styles.yearRow}>
            {STUDY_YEARS.map(y => (
              <TouchableOpacity
                key={y}
                style={[styles.yearPill, year === y && styles.yearPillSelected]}
                onPress={() => setYear(y)}
                activeOpacity={0.7}
              >
                <Text style={[styles.yearPillText, year === y && styles.yearPillTextSelected]}>
                  {y}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{copy.program}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder={copy.programPlaceholder}
              placeholderTextColor={colors.textMuted}
              value={programQuery}
              onChangeText={text => {
                setProgramQuery(text);
                setProgram('');
                setShowProgramDropdown(text.length > 1);
              }}
              onFocus={() => setShowProgramDropdown(programQuery.length > 1)}
              autoCorrect={false}
            />
          </View>
          {showProgramDropdown && filteredPrograms.length > 0 && (
            <View style={styles.dropdown}>
              {filteredPrograms.slice(0, 6).map(p => (
                <TouchableOpacity
                  key={p}
                  style={styles.dropdownItem}
                  onPress={() => selectProgram(p)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.dropdownText}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{copy.department}</Text>
          <View style={[styles.inputWrapper, styles.inputReadonly]}>
            <Text style={[styles.input, !department && styles.inputPlaceholder]}>
              {department || copy.departmentPlaceholder}
            </Text>
          </View>
          <Text style={styles.helperText}>{copy.departmentHelper}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueBtn, !canContinue && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={!canContinue}
          activeOpacity={0.85}
        >
          <Text style={[styles.continueBtnText, !canContinue && styles.continueBtnTextDisabled]}>
            {copy.continue}
          </Text>
          <ChevronRight size={18} color={canContinue ? colors.textInverse : colors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip} activeOpacity={0.7}>
          <Text style={styles.skipText}>{copy.skipNow}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: {
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
    paddingBottom: 140,
  },
  header: { marginBottom: Spacing.xl },
  step: {
    ...Typography.label,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    lineHeight: 34,
    marginBottom: Spacing.sm,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  subtitle: {
    ...Typography.caption,
    color: colors.textSecondary,
    lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  fieldGroup: { marginBottom: Spacing.xl },
  fieldLabel: {
    ...Typography.captionMedium,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: Spacing.sm,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  yearRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  yearPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 9,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  yearPillSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  yearPillText: {
    ...Typography.captionMedium,
    color: colors.textSecondary,
  },
  yearPillTextSelected: {
    color: colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  inputWrapper: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
    justifyContent: 'center',
    ...Shadow.card,
  },
  inputReadonly: {
    backgroundColor: colors.borderLight,
    borderColor: colors.border,
  },
  input: {
    ...Typography.body,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  inputPlaceholder: {
    color: colors.textMuted,
  },
  dropdown: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: Radius.md,
    overflow: 'hidden',
    marginTop: 4,
    ...Shadow.card,
  },
  dropdownItem: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  dropdownText: {
    ...Typography.body,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  helperText: {
    ...Typography.label,
    color: colors.textMuted,
    marginTop: 6,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: 32,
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
