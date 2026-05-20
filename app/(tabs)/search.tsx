import { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Platform,
} from 'react-native';
import { Search, Clock, X, BookOpen, ChevronRight, TrendingUp } from 'lucide-react-native';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { COPY } from '@/constants/i18n';
import { usePreferences } from '@/store/preferences';

const RECENT_SEARCHES = {
  en: ['fee challan submission', 'GPA calculation', 'course registration dates', 'TA application'],
  ur: ['فیس challan جمع کرانا', 'GPA calculation', 'کورس registration dates', 'TA application'],
};

const TRENDING = [
  { label: { en: 'Fee submission deadline', ur: 'فیس جمع کرانے کی آخری تاریخ' }, category: { en: 'Financial Aid & Fees', ur: 'فیس اور مالی امداد' } },
  { label: { en: 'Internship guide 2025', ur: 'Internship guide 2025' }, category: { en: 'Career & Internships', ur: 'کیریئر اور انٹرن شپس' } },
  { label: { en: 'Attendance policy', ur: 'حاضری پالیسی' }, category: { en: 'Policies & Rules', ur: 'پالیسیاں اور اصول' } },
  { label: { en: 'CGPA requirements for honours', ur: 'Honours کے لیے CGPA requirements' }, category: { en: 'Academic Life', ur: 'تعلیمی زندگی' } },
  { label: { en: 'Scholarship application', ur: 'Scholarship application' }, category: { en: 'Financial Aid & Fees', ur: 'فیس اور مالی امداد' } },
];

const ALL_ARTICLES = [
  { title: { en: 'How to Calculate Your CGPA at FAST-NUCES', ur: 'FAST-NUCES میں CGPA کیسے calculate کریں' }, category: { en: 'Academic Life', ur: 'تعلیمی زندگی' }, date: { en: '2 days ago', ur: '2 دن پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Course Registration Process - Complete Guide', ur: 'Course registration process - مکمل گائیڈ' }, category: { en: 'Campus & Admin', ur: 'کیمپس اور ایڈمن' }, date: { en: '4 days ago', ur: '4 دن پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Getting a TA Position: What You Need to Know', ur: 'TA position لینے کے لیے کیا جاننا ضروری ہے' }, category: { en: 'Academic Life', ur: 'تعلیمی زندگی' }, date: { en: '1 week ago', ur: '1 ہفتہ پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Fee Challan Submission - Step by Step', ur: 'Fee challan submission - مرحلہ وار' }, category: { en: 'Financial Aid & Fees', ur: 'فیس اور مالی امداد' }, date: { en: '1 week ago', ur: '1 ہفتہ پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Writing a CV as a First-Year Student', ur: 'First-year student کے طور پر CV لکھنا' }, category: { en: 'Career & Internships', ur: 'کیریئر اور انٹرن شپس' }, date: { en: '2 weeks ago', ur: '2 ہفتے پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Scholarships Available to Students', ur: 'طلبہ کے لیے دستیاب scholarships' }, category: { en: 'Financial Aid & Fees', ur: 'فیس اور مالی امداد' }, date: { en: '2 weeks ago', ur: '2 ہفتے پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Attendance Policy - What You Need to Know', ur: 'Attendance policy - ضروری باتیں' }, category: { en: 'Policies & Rules', ur: 'پالیسیاں اور اصول' }, date: { en: '3 weeks ago', ur: '3 ہفتے پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'How to Find Internships in Pakistan', ur: 'پاکستان میں internships کیسے تلاش کریں' }, category: { en: 'Career & Internships', ur: 'کیریئر اور انٹرن شپس' }, date: { en: '3 weeks ago', ur: '3 ہفتے پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Counselling Services Available to Students', ur: 'طلبہ کے لیے counselling services' }, category: { en: 'Mental Health & Wellbeing', ur: 'ذہنی صحت' }, date: { en: '1 month ago', ur: '1 ماہ پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Hostel Allocation Process', ur: 'Hostel allocation process' }, category: { en: 'Hostel & Accommodation', ur: 'ہاسٹل اور رہائش' }, date: { en: '1 month ago', ur: '1 ماہ پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'LinkedIn Profile Checklist for Students', ur: 'طلبہ کے لیے LinkedIn profile checklist' }, category: { en: 'Career & Internships', ur: 'کیریئر اور انٹرن شپس' }, date: { en: '1 month ago', ur: '1 ماہ پہلے' }, university: 'FAST-NUCES' },
  { title: { en: 'Understanding Academic Integrity Rules', ur: 'Academic integrity rules سمجھیں' }, category: { en: 'Policies & Rules', ur: 'پالیسیاں اور اصول' }, date: { en: '1 month ago', ur: '1 ماہ پہلے' }, university: 'FAST-NUCES' },
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const { colors, language } = usePreferences();
  const [recentSearches, setRecentSearches] = useState(RECENT_SEARCHES[language]);
  const [isFocused, setIsFocused] = useState(false);
  const copy = COPY[language].search;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);

  useEffect(() => {
    setRecentSearches(RECENT_SEARCHES[language]);
  }, [language]);

  const results = query.length > 1
    ? ALL_ARTICLES.filter(a =>
        a.title[language].toLowerCase().includes(query.toLowerCase()) ||
        a.category[language].toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const removeRecent = (item: string) => {
    setRecentSearches(prev => prev.filter(s => s !== item));
  };

  const selectSuggestion = (text: string) => {
    setQuery(text);
    if (!recentSearches.includes(text)) {
      setRecentSearches(prev => [text, ...prev].slice(0, 5));
    }
  };

  const clearQuery = () => {
    setQuery('');
  };

  const showEmpty = query.length === 0;
  const showNoResults = query.length > 1 && results.length === 0;

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.screenTitle}>{copy.title}</Text>
        <View style={styles.inputWrapper}>
          <Search size={16} color={colors.textMuted} strokeWidth={2} />
          <TextInput
            style={styles.input}
            placeholder={copy.placeholder}
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoCorrect={false}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={clearQuery} activeOpacity={0.7}>
              <X size={16} color={colors.textMuted} strokeWidth={2} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {showEmpty && (
          <>
            {recentSearches.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>{copy.recent}</Text>
                <View style={styles.listCard}>
                  {recentSearches.map((item, idx) => (
                    <View
                      key={item}
                      style={[styles.listRow, idx === recentSearches.length - 1 && styles.listRowLast]}
                    >
                      <TouchableOpacity
                        style={styles.listRowContent}
                        onPress={() => selectSuggestion(item)}
                        activeOpacity={0.7}
                      >
                        <Clock size={14} color={colors.textMuted} strokeWidth={1.8} />
                        <Text style={styles.listRowText}>{item}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => removeRecent(item)} activeOpacity={0.7}>
                        <X size={14} color={colors.textMuted} strokeWidth={2} />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.section}>
              <View style={styles.sectionHeaderRow}>
                <TrendingUp size={14} color={colors.textSecondary} strokeWidth={2} />
                <Text style={styles.sectionLabel}>{copy.trending}</Text>
              </View>
              <View style={styles.listCard}>
                {TRENDING.map((item, idx) => (
                  <TouchableOpacity
                    key={item.label.en}
                    style={[styles.listRow, idx === TRENDING.length - 1 && styles.listRowLast]}
                    onPress={() => selectSuggestion(item.label[language])}
                    activeOpacity={0.7}
                  >
                    <View style={styles.listRowContent}>
                      <Text style={styles.trendingNumber}>{idx + 1}</Text>
                      <View style={styles.trendingInfo}>
                        <Text style={styles.listRowText}>{item.label[language]}</Text>
                        <Text style={styles.trendingCategory}>{item.category[language]}</Text>
                      </View>
                    </View>
                    <ChevronRight size={14} color={colors.textMuted} strokeWidth={2} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </>
        )}

        {!showEmpty && !showNoResults && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>{results.length} {results.length === 1 ? copy.result : copy.results}</Text>
            <View style={styles.listCard}>
              {results.map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[styles.articleRow, idx === results.length - 1 && styles.listRowLast]}
                  activeOpacity={0.7}
                >
                  <View style={styles.articleIconWrap}>
                    <BookOpen size={15} color={colors.textMuted} strokeWidth={1.8} />
                  </View>
                  <View style={styles.articleInfo}>
                    <View style={styles.categoryTag}>
                      <Text style={styles.categoryTagText}>{item.category[language]}</Text>
                    </View>
                    <Text style={styles.articleTitle}>{item.title[language]}</Text>
                    <Text style={styles.articleMeta}>{item.university} · {item.date[language]}</Text>
                  </View>
                  <ChevronRight size={14} color={colors.textMuted} strokeWidth={2} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {showNoResults && (
          <View style={styles.emptyState}>
            <Search size={32} color={colors.border} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>{copy.noResults}</Text>
            <Text style={styles.emptyBody}>
              {copy.noResultsBody}
            </Text>
          </View>
        )}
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
    paddingBottom: Spacing.base,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: Spacing.md,
  },
  screenTitle: {
    fontSize: 22,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    height: 44,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: Spacing.base,
    paddingBottom: 24,
    gap: Spacing.xl,
  },
  section: {
    gap: Spacing.sm,
  },
  sectionHeaderRow: {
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
  listCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadow.card,
  },
  listRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  listRowLast: {
    borderBottomWidth: 0,
  },
  listRowContent: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  listRowText: {
    ...Typography.body,
    color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  trendingNumber: {
    ...Typography.captionMedium,
    color: colors.textMuted,
    width: 18,
  },
  trendingInfo: {
    flex: 1,
  },
  trendingCategory: {
    ...Typography.label,
    color: colors.textMuted,
    marginTop: 2,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  articleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: Spacing.sm,
  },
  articleIconWrap: {
    paddingTop: 2,
  },
  articleInfo: {
    flex: 1,
    gap: 4,
  },
  categoryTag: {
    alignSelf: isUrdu ? 'flex-end' : 'flex-start',
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  categoryTagText: {
    ...Typography.label,
    color: colors.primary,
  },
  articleTitle: {
    ...Typography.bodyMedium,
    color: colors.text,
    lineHeight: 20,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  articleMeta: {
    ...Typography.label,
    color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: Spacing.md,
  },
  emptyTitle: {
    ...Typography.subheading,
    color: colors.textSecondary,
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  emptyBody: {
    ...Typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
    lineHeight: 22,
    paddingHorizontal: Spacing.xl,
  },
});
