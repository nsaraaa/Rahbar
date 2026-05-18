import { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Search, ChevronRight } from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { UNIVERSITIES } from '@/constants/universities';
import { setOnboardingData } from '@/store/onboarding';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

export default function UniversityScreen() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const { colors, language } = usePreferences();
  const copy = COPY[language].onboarding;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);

  const filtered = query.length > 0
    ? UNIVERSITIES.filter(u => u.toLowerCase().includes(query.toLowerCase()))
    : UNIVERSITIES;

  const handleSelect = (uni: string) => {
    setSelected(uni);
    setQuery(uni);
  };

  const handleContinue = () => {
    if (!selected) return;
    setOnboardingData({ university: selected });
    router.push('/onboarding/profile');
  };

  const handleNotListed = () => {
    setSelected('__not_listed__');
    setOnboardingData({ university: copy.notListed });
    router.push('/onboarding/profile');
  };

  const showDropdown = query.length > 0 && selected !== query;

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
          <Text style={styles.step}>{copy.step.replace('{current}', '1').replace('{total}', '4')}</Text>
          <Text style={styles.title}>{copy.universityTitle}</Text>
          <Text style={styles.subtitle}>{copy.universitySubtitle}</Text>
        </View>

        <View style={styles.inputWrapper}>
          <Search size={18} color={colors.textMuted} style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder={copy.universityPlaceholder}
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={text => {
              setQuery(text);
              if (selected && text !== selected) setSelected('');
            }}
            autoCorrect={false}
          />
        </View>

        {showDropdown && (
          <View style={styles.dropdown}>
            {filtered.slice(0, 8).map(uni => (
              <TouchableOpacity
                key={uni}
                style={styles.dropdownItem}
                onPress={() => handleSelect(uni)}
                activeOpacity={0.7}
              >
                <Text style={styles.dropdownText}>{uni}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.dropdownItem, styles.notListedItem]}
              onPress={handleNotListed}
              activeOpacity={0.7}
            >
              <Text style={styles.notListedText}>{copy.notListed}</Text>
            </TouchableOpacity>
          </View>
        )}

        {!showDropdown && query.length === 0 && (
          <View style={styles.listContainer}>
            <Text style={styles.listHeader}>{copy.popularUniversities}</Text>
            {UNIVERSITIES.slice(0, 10).map(uni => (
              <TouchableOpacity
                key={uni}
                style={[styles.listItem, selected === uni && styles.listItemSelected]}
                onPress={() => handleSelect(uni)}
                activeOpacity={0.7}
              >
                <Text style={[styles.listItemText, selected === uni && styles.listItemTextSelected]}>
                  {uni}
                </Text>
                {selected === uni && (
                  <View style={styles.checkDot} />
                )}
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.notListedRow}
              onPress={handleNotListed}
              activeOpacity={0.7}
            >
              <Text style={styles.notListedLink}>{copy.notListed}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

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
      </View>
    </KeyboardAvoidingView>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
    paddingBottom: 120,
  },
  header: {
    marginBottom: Spacing.xl,
  },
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
  inputWrapper: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
    marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  dropdown: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: Radius.md,
    overflow: 'hidden',
    ...Shadow.card,
    marginBottom: Spacing.base,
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
  notListedItem: {
    borderBottomWidth: 0,
  },
  notListedText: {
    ...Typography.bodyMedium,
    color: colors.accent,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  listContainer: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadow.card,
  },
  listHeader: {
    ...Typography.label,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  listItem: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  listItemSelected: {
    backgroundColor: colors.primaryMuted,
  },
  listItemText: {
    ...Typography.body,
    color: colors.text,
    flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  listItemTextSelected: {
    color: colors.primary,
    fontFamily: 'Inter-Medium',
  },
  checkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  notListedRow: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  notListedLink: {
    ...Typography.bodyMedium,
    color: colors.accent,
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
    paddingVertical: Spacing.base,
    paddingBottom: 32,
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
});
