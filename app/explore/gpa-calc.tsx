import { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Platform, Alert,
} from 'react-native';
import { ArrowLeft, Plus, Trash2, Info } from 'lucide-react-native';
import { router } from 'expo-router';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'F' | 'W';

const GRADE_POINTS: Record<Grade, number> = {
  A: 4.0, 'A-': 3.7,
  'B+': 3.3, B: 3.0, 'B-': 2.7,
  'C+': 2.3, C: 2.0, 'C-': 1.7,
  'D+': 1.3, D: 1.0, F: 0.0, W: -1,
};
const GRADE_OPTIONS: Grade[] = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F', 'W'];

const GRADE_COLOR: Record<string, string> = {
  A: '#1A7F5A', 'A-': '#1A7F5A',
  'B+': '#1A3F6F', B: '#1A3F6F', 'B-': '#1A3F6F',
  'C+': '#B45309', C: '#B45309', 'C-': '#B45309',
  'D+': '#B91C1C', D: '#B91C1C', F: '#B91C1C', W: '#8A9BB0',
};

type Course = { id: string; name: string; credits: string; grade: Grade };

let _id = 1;
function newId() { return String(_id++); }

const DEFAULT_COURSES: Course[] = [
  { id: newId(), name: 'Data Structures', credits: '3', grade: 'B+' },
  { id: newId(), name: 'Discrete Math', credits: '3', grade: 'A-' },
  { id: newId(), name: 'OOP', credits: '3', grade: 'A' },
];

function calcSemesterGPA(courses: Course[]): { gpa: number; totalCredits: number } | null {
  const valid = courses.filter(c => GRADE_POINTS[c.grade] >= 0 && !isNaN(parseFloat(c.credits)) && parseFloat(c.credits) > 0);
  if (!valid.length) return null;
  const totalCredits = valid.reduce((s, c) => s + parseFloat(c.credits), 0);
  const totalPoints = valid.reduce((s, c) => s + GRADE_POINTS[c.grade] * parseFloat(c.credits), 0);
  return { gpa: totalPoints / totalCredits, totalCredits };
}

export default function GPACalcScreen() {
  const { colors, language } = usePreferences();
  const isUrdu = language === 'ur';
  const copy = COPY[language].exploreTools.gpaCalc;
  const styles = createStyles(colors, isUrdu);

  const [courses, setCourses] = useState<Course[]>(DEFAULT_COURSES);
  const [prevCGPA, setPrevCGPA] = useState('');
  const [prevCredits, setPrevCredits] = useState('');
  const [gradePickerFor, setGradePickerFor] = useState<string | null>(null);

  const addCourse = useCallback(() => {
    setCourses(prev => [...prev, { id: newId(), name: '', credits: '3', grade: 'B' }]);
  }, []);

  const removeCourse = useCallback((id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  }, []);

  const updateField = useCallback((id: string, field: keyof Course, value: string) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  }, []);

  const setGrade = useCallback((id: string, grade: Grade) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, grade } : c));
    setGradePickerFor(null);
  }, []);

  const resetAll = useCallback(() => {
    Alert.alert(copy.resetTitle, copy.resetMessage, [
      { text: copy.resetCancel, style: 'cancel' },
      {
        text: copy.resetConfirm, style: 'destructive',
        onPress: () => {
          setCourses([{ id: newId(), name: '', credits: '3', grade: 'B' }]);
          setPrevCGPA(''); setPrevCredits('');
        },
      },
    ]);
  }, [copy]);

  const semResult = calcSemesterGPA(courses);
  const semGPA = semResult?.gpa ?? null;
  const semCredits = semResult?.totalCredits ?? 0;

  let cumulativeGPA: number | null = null;
  const prevGPANum = parseFloat(prevCGPA);
  const prevCredNum = parseFloat(prevCredits);
  if (semGPA !== null && !isNaN(prevGPANum) && prevGPANum >= 0 && !isNaN(prevCredNum) && prevCredNum > 0) {
    cumulativeGPA = (prevGPANum * prevCredNum + semGPA * semCredits) / (prevCredNum + semCredits);
  }

  function gpaLabel(gpa: number) {
    if (gpa >= 3.7) return { text: copy.deansList, color: colors.success };
    if (gpa >= 3.0) return { text: copy.goodStanding, color: colors.accent };
    if (gpa >= 2.0) return { text: copy.satisfactory, color: colors.warning };
    return { text: copy.atRisk, color: colors.error };
  }

  const label = semGPA !== null ? gpaLabel(semGPA) : null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>{copy.title}</Text>
          <Text style={styles.headerSub}>{copy.subtitle}</Text>
        </View>
        <TouchableOpacity onPress={resetAll} activeOpacity={0.7}>
          <Text style={styles.resetBtn}>{copy.reset}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

        {/* Result panel */}
        <View style={styles.resultPanel}>
          <View style={styles.resultCol}>
            <Text style={styles.resultCaption}>{copy.semGPA}</Text>
            <Text style={[styles.resultGPA, !semGPA && styles.resultGPAEmpty]}>
              {semGPA !== null ? semGPA.toFixed(2) : '—'}
            </Text>
            {semCredits > 0 && <Text style={styles.resultCredits}>{semCredits} cr</Text>}
          </View>
          <View style={styles.resultDivider} />
          <View style={styles.resultCol}>
            <Text style={styles.resultCaption}>{copy.cumGPA}</Text>
            <Text style={[styles.resultGPA, !cumulativeGPA && styles.resultGPAEmpty]}>
              {cumulativeGPA !== null ? cumulativeGPA.toFixed(2) : '—'}
            </Text>
            {!cumulativeGPA && <Text style={styles.resultCredits}>{copy.enterPrev}</Text>}
          </View>
          {label && (
            <View style={[styles.resultBadge, { backgroundColor: label.color + '18' }]}>
              <Text style={[styles.resultBadgeText, { color: label.color }]}>{label.text}</Text>
            </View>
          )}
        </View>

        {/* Course rows */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.thisSemester}</Text>
          <View style={styles.card}>
            <View style={styles.colHeaders}>
              <Text style={[styles.colHeader, { flex: 1 }]}>{copy.courseName}</Text>
              <Text style={[styles.colHeader, styles.colCr]}>{copy.credits}</Text>
              <Text style={[styles.colHeader, styles.colGrade]}>{copy.grade}</Text>
              <View style={styles.colDel} />
            </View>
            {courses.map((course, idx) => (
              <View key={course.id}>
                <View style={[styles.courseRow, idx === courses.length - 1 && !gradePickerFor && styles.courseRowLast]}>
                  <TextInput
                    style={[styles.courseInput, { flex: 1, textAlign: isUrdu ? 'right' : 'left' }]}
                    value={course.name}
                    onChangeText={v => updateField(course.id, 'name', v)}
                    placeholder={copy.courseName}
                    placeholderTextColor={colors.textMuted}
                    returnKeyType="done"
                  />
                  <TextInput
                    style={[styles.courseInput, styles.creditsInput]}
                    value={course.credits}
                    onChangeText={v => updateField(course.id, 'credits', v)}
                    placeholder="3"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="decimal-pad"
                    returnKeyType="done"
                    maxLength={3}
                  />
                  <TouchableOpacity
                    style={[styles.gradeBtn, { borderColor: (GRADE_COLOR[course.grade] ?? colors.textMuted) + '55' }]}
                    onPress={() => setGradePickerFor(p => p === course.id ? null : course.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.gradeBtnText, { color: GRADE_COLOR[course.grade] ?? colors.textMuted }]}>
                      {course.grade}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => removeCourse(course.id)} activeOpacity={0.7} style={styles.deleteBtn}>
                    <Trash2 size={15} color={colors.textMuted} strokeWidth={1.8} />
                  </TouchableOpacity>
                </View>
                {gradePickerFor === course.id && (
                  <View style={styles.gradePicker}>
                    {GRADE_OPTIONS.map(g => (
                      <TouchableOpacity
                        key={g}
                        style={[styles.gradeOption, course.grade === g && styles.gradeOptionSelected]}
                        onPress={() => setGrade(course.id, g)}
                        activeOpacity={0.7}
                      >
                        <Text style={[styles.gradeOptionGrade, { color: GRADE_COLOR[g] }]}>{g}</Text>
                        <Text style={styles.gradeOptionPts}>
                          {GRADE_POINTS[g] < 0 ? copy.excluded : `${GRADE_POINTS[g].toFixed(1)}`}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={addCourse} activeOpacity={0.7}>
            <Plus size={16} color={colors.accent} strokeWidth={2.2} />
            <Text style={styles.addBtnText}>{copy.addCourse}</Text>
          </TouchableOpacity>
        </View>

        {/* Previous CGPA */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionLabel}>{copy.prevCGPA}</Text>
            <Text style={styles.optionalTag}>{copy.optional}</Text>
          </View>
          <Text style={styles.sectionHint}>{copy.prevHint}</Text>
          <View style={styles.card}>
            <View style={styles.prevRow}>
              <View style={styles.prevField}>
                <Text style={styles.prevFieldLabel}>{copy.cgpaLabel}</Text>
                <TextInput
                  style={[styles.prevInput, { textAlign: isUrdu ? 'right' : 'left' }]}
                  value={prevCGPA} onChangeText={setPrevCGPA}
                  placeholder={copy.cgpaPlaceholder} placeholderTextColor={colors.textMuted}
                  keyboardType="decimal-pad" returnKeyType="done"
                />
              </View>
              <View style={styles.prevDivider} />
              <View style={styles.prevField}>
                <Text style={styles.prevFieldLabel}>{copy.creditsLabel}</Text>
                <TextInput
                  style={[styles.prevInput, { textAlign: isUrdu ? 'right' : 'left' }]}
                  value={prevCredits} onChangeText={setPrevCredits}
                  placeholder={copy.creditsPlaceholder} placeholderTextColor={colors.textMuted}
                  keyboardType="decimal-pad" returnKeyType="done"
                />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Info size={13} color={colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.infoText}>{copy.infoNote}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.base,
    backgroundColor: colors.surface,
    borderBottomWidth: 1, borderBottomColor: colors.border,
    gap: Spacing.md,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.background,
  },
  headerText: { flex: 1 },
  headerTitle: {
    fontSize: 18, fontFamily: 'Inter-SemiBold', color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
  },
  headerSub: {
    ...Typography.label, color: colors.textMuted, marginTop: 2,
    textAlign: isUrdu ? 'right' : 'left',
  },
  resetBtn: { ...Typography.captionMedium, color: colors.error },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, paddingBottom: Spacing.xxl, gap: Spacing.xl },
  resultPanel: {
    backgroundColor: colors.primary,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
    flexWrap: 'wrap',
    ...Shadow.card,
  },
  resultCol: { flex: 1, alignItems: 'center', minWidth: 100 },
  resultCaption: {
    fontSize: 11, fontFamily: 'Inter-Medium',
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 0.3, marginBottom: 4, textTransform: 'uppercase',
    textAlign: 'center',
  },
  resultGPA: { fontSize: 42, fontFamily: 'Inter-Bold', color: '#FFFFFF', lineHeight: 50 },
  resultGPAEmpty: { color: 'rgba(255,255,255,0.35)' },
  resultCredits: { fontSize: 11, fontFamily: 'Inter-Regular', color: 'rgba(255,255,255,0.55)', marginTop: 2, textAlign: 'center' },
  resultDivider: { width: 1, height: 56, backgroundColor: 'rgba(255,255,255,0.15)' },
  resultBadge: { width: '100%', paddingVertical: Spacing.sm, borderRadius: Radius.md, alignItems: 'center', marginTop: Spacing.xs },
  resultBadgeText: { ...Typography.captionMedium, textAlign: 'center' },
  section: { gap: Spacing.sm },
  sectionHeaderRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm,
  },
  sectionLabel: {
    ...Typography.subheading, color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  optionalTag: {
    ...Typography.label, color: colors.textMuted,
    backgroundColor: colors.borderLight,
    paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm,
  },
  sectionHint: {
    ...Typography.caption, color: colors.textMuted, lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  card: {
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden', ...Shadow.card,
  },
  colHeaders: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
    backgroundColor: colors.background, gap: Spacing.sm,
  },
  colHeader: { ...Typography.label, color: colors.textMuted },
  colCr: { width: 44, textAlign: 'center' },
  colGrade: { width: 60, textAlign: 'center' },
  colDel: { width: 28 },
  courseRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
    gap: Spacing.sm,
  },
  courseRowLast: { borderBottomWidth: 0 },
  courseInput: { ...Typography.body, color: colors.text, paddingVertical: 4 },
  creditsInput: {
    width: 44, textAlign: 'center',
    backgroundColor: colors.background, borderRadius: Radius.sm, paddingHorizontal: 4,
  },
  gradeBtn: {
    width: 60, paddingVertical: 6, borderRadius: Radius.sm,
    borderWidth: 1.5, alignItems: 'center', justifyContent: 'center',
  },
  gradeBtnText: { fontSize: 14, fontFamily: 'Inter-SemiBold' },
  deleteBtn: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  gradePicker: {
    flexDirection: 'row', flexWrap: 'wrap',
    padding: Spacing.sm, gap: Spacing.sm,
    backgroundColor: colors.background,
    borderTopWidth: 1, borderTopColor: colors.borderLight,
  },
  gradeOption: {
    width: 64, paddingVertical: 6, paddingHorizontal: 4,
    borderRadius: Radius.md, alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.borderLight,
  },
  gradeOptionSelected: { backgroundColor: colors.primaryMuted, borderColor: colors.primary },
  gradeOptionGrade: { fontSize: 14, fontFamily: 'Inter-SemiBold', lineHeight: 20 },
  gradeOptionPts: { ...Typography.label, color: colors.textMuted, marginTop: 1 },
  addBtn: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', justifyContent: 'center',
    gap: Spacing.sm, paddingVertical: Spacing.md,
    borderRadius: Radius.lg, borderWidth: 1.5,
    borderColor: colors.accent, borderStyle: 'dashed',
  },
  addBtnText: { ...Typography.captionMedium, color: colors.accent },
  prevRow: { flexDirection: isUrdu ? 'row-reverse' : 'row', alignItems: 'center' },
  prevField: { flex: 1, padding: Spacing.base, gap: 6 },
  prevFieldLabel: {
    ...Typography.label, color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
  },
  prevInput: {
    ...Typography.subheading, color: colors.text, paddingVertical: 4,
  },
  prevDivider: { width: 1, height: 48, backgroundColor: colors.borderLight },
  infoRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    gap: Spacing.sm, padding: Spacing.base,
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.borderLight, alignItems: 'flex-start',
  },
  infoText: {
    ...Typography.caption, color: colors.textMuted, flex: 1, lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
});