import { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Platform, Alert,
} from 'react-native';
import { ArrowLeft, Plus, Trash2, Info } from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

// ─── Types & constants ────────────────────────────────────────────────────────

type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'F' | 'W';

const GRADE_POINTS: Record<Grade, number> = {
  A: 4.0, 'A-': 3.7,
  'B+': 3.3, B: 3.0, 'B-': 2.7,
  'C+': 2.3, C: 2.0, 'C-': 1.7,
  'D+': 1.3, D: 1.0,
  F: 0.0, W: -1, // W = withdrawn, excluded from calc
};

const GRADE_OPTIONS: Grade[] = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F', 'W'];

const GRADE_COLOR: Record<string, string> = {
  A: '#1A7F5A', 'A-': '#1A7F5A',
  'B+': '#1A3F6F', B: '#1A3F6F', 'B-': '#1A3F6F',
  'C+': '#B45309', C: '#B45309', 'C-': '#B45309',
  'D+': '#B91C1C', D: '#B91C1C',
  F: '#B91C1C', W: '#8A9BB0',
};

type Course = {
  id: string;
  name: string;
  credits: string;
  grade: Grade;
};

let _id = 1;
function newId() { return String(_id++); }

const DEFAULT_COURSES: Course[] = [
  { id: newId(), name: 'Data Structures', credits: '3', grade: 'B+' },
  { id: newId(), name: 'Discrete Math', credits: '3', grade: 'A-' },
  { id: newId(), name: 'OOP', credits: '3', grade: 'A' },
];

// ─── Calculation helpers ──────────────────────────────────────────────────────

function calcSemesterGPA(courses: Course[]): { gpa: number; totalCredits: number } | null {
  const valid = courses.filter(c => {
    const pts = GRADE_POINTS[c.grade];
    const cr = parseFloat(c.credits);
    return pts >= 0 && !isNaN(cr) && cr > 0;
  });
  if (valid.length === 0) return null;

  const totalCredits = valid.reduce((sum, c) => sum + parseFloat(c.credits), 0);
  const totalPoints = valid.reduce((sum, c) => sum + GRADE_POINTS[c.grade] * parseFloat(c.credits), 0);
  return { gpa: totalPoints / totalCredits, totalCredits };
}

function gpaLabel(gpa: number): { text: string; color: string } {
  if (gpa >= 3.7) return { text: 'Dean\'s List territory', color: Colors.success };
  if (gpa >= 3.0) return { text: 'Good standing', color: Colors.accent };
  if (gpa >= 2.0) return { text: 'Satisfactory', color: Colors.warning };
  return { text: 'At risk — talk to your advisor', color: Colors.error };
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function GPACalcScreen() {
  const [courses, setCourses] = useState<Course[]>(DEFAULT_COURSES);
  const [prevCGPA, setPrevCGPA] = useState('');
  const [prevCredits, setPrevCredits] = useState('');
  const [gradePickerFor, setGradePickerFor] = useState<string | null>(null);

  // ── Mutations ────────────────────────────────────────────────────────────────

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
    Alert.alert('Reset', 'Clear all courses and start over?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset', style: 'destructive',
        onPress: () => {
          setCourses([{ id: newId(), name: '', credits: '3', grade: 'B' }]);
          setPrevCGPA('');
          setPrevCredits('');
        },
      },
    ]);
  }, []);

  // ── Calculations ─────────────────────────────────────────────────────────────

  const semResult = calcSemesterGPA(courses);
  const semGPA = semResult?.gpa ?? null;
  const semCredits = semResult?.totalCredits ?? 0;

  let cumulativeGPA: number | null = null;
  const prevGPANum = parseFloat(prevCGPA);
  const prevCredNum = parseFloat(prevCredits);
  if (semGPA !== null && !isNaN(prevGPANum) && prevGPANum >= 0 && !isNaN(prevCredNum) && prevCredNum > 0) {
    const totalPoints = prevGPANum * prevCredNum + (semResult!.gpa * semCredits);
    const totalCr = prevCredNum + semCredits;
    cumulativeGPA = totalPoints / totalCr;
  }

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>GPA Calculator</Text>
          <Text style={styles.headerSub}>Semester & cumulative estimate</Text>
        </View>
        <TouchableOpacity onPress={resetAll} activeOpacity={0.7}>
          <Text style={styles.resetBtn}>Reset</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Result panel */}
        <ResultPanel semGPA={semGPA} cumulativeGPA={cumulativeGPA} semCredits={semCredits} />

        {/* Course rows */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>This Semester</Text>
          <View style={styles.card}>
            {/* Column headers */}
            <View style={styles.colHeaders}>
              <Text style={[styles.colHeader, { flex: 1 }]}>Course</Text>
              <Text style={[styles.colHeader, styles.colCr]}>Cr.</Text>
              <Text style={[styles.colHeader, styles.colGrade]}>Grade</Text>
              <View style={styles.colDel} />
            </View>

            {courses.map((course, idx) => (
              <CourseRow
                key={course.id}
                course={course}
                isLast={idx === courses.length - 1}
                pickerOpen={gradePickerFor === course.id}
                onOpenPicker={() => setGradePickerFor(prev => prev === course.id ? null : course.id)}
                onNameChange={v => updateField(course.id, 'name', v)}
                onCreditsChange={v => updateField(course.id, 'credits', v)}
                onGradeChange={g => setGrade(course.id, g)}
                onRemove={() => removeCourse(course.id)}
              />
            ))}
          </View>

          <TouchableOpacity style={styles.addBtn} onPress={addCourse} activeOpacity={0.7}>
            <Plus size={16} color={Colors.accent} strokeWidth={2.2} />
            <Text style={styles.addBtnText}>Add course</Text>
          </TouchableOpacity>
        </View>

        {/* Previous CGPA (optional) */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionLabel}>Previous CGPA</Text>
            <Text style={styles.optionalTag}>optional</Text>
          </View>
          <Text style={styles.sectionHint}>
            Fill this in to see your updated cumulative GPA after this semester.
          </Text>
          <View style={styles.card}>
            <View style={styles.prevRow}>
              <View style={styles.prevField}>
                <Text style={styles.prevFieldLabel}>CGPA so far</Text>
                <TextInput
                  style={styles.prevInput}
                  value={prevCGPA}
                  onChangeText={setPrevCGPA}
                  placeholder="e.g. 3.25"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="decimal-pad"
                  returnKeyType="done"
                />
              </View>
              <View style={styles.prevDivider} />
              <View style={styles.prevField}>
                <Text style={styles.prevFieldLabel}>Credit hours earned</Text>
                <TextInput
                  style={styles.prevInput}
                  value={prevCredits}
                  onChangeText={setPrevCredits}
                  placeholder="e.g. 72"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="decimal-pad"
                  returnKeyType="done"
                />
              </View>
            </View>
          </View>
        </View>

        {/* Info note */}
        <View style={styles.infoRow}>
          <Info size={13} color={Colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.infoText}>
            This is an estimate. Your official GPA is calculated by the registrar and may differ based on repeat courses, withdrawals, or university-specific rules.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Result panel ─────────────────────────────────────────────────────────────

function ResultPanel({
  semGPA,
  cumulativeGPA,
  semCredits,
}: {
  semGPA: number | null;
  cumulativeGPA: number | null;
  semCredits: number;
}) {
  const label = semGPA !== null ? gpaLabel(semGPA) : null;

  return (
    <View style={styles.resultPanel}>
      <View style={styles.resultCol}>
        <Text style={styles.resultCaption}>Semester GPA</Text>
        <Text style={[styles.resultGPA, !semGPA && styles.resultGPAEmpty]}>
          {semGPA !== null ? semGPA.toFixed(2) : '—'}
        </Text>
        {semCredits > 0 && (
          <Text style={styles.resultCredits}>{semCredits} credit hrs</Text>
        )}
      </View>

      <View style={styles.resultDivider} />

      <View style={styles.resultCol}>
        <Text style={styles.resultCaption}>Cumulative GPA</Text>
        <Text style={[styles.resultGPA, !cumulativeGPA && styles.resultGPAEmpty]}>
          {cumulativeGPA !== null ? cumulativeGPA.toFixed(2) : '—'}
        </Text>
        {!cumulativeGPA && (
          <Text style={styles.resultCredits}>enter prev. CGPA</Text>
        )}
      </View>

      {label && (
        <View style={[styles.resultBadge, { backgroundColor: label.color + '18' }]}>
          <Text style={[styles.resultBadgeText, { color: label.color }]}>{label.text}</Text>
        </View>
      )}
    </View>
  );
}

// ─── Course row ───────────────────────────────────────────────────────────────

type CourseRowProps = {
  course: Course;
  isLast: boolean;
  pickerOpen: boolean;
  onOpenPicker: () => void;
  onNameChange: (v: string) => void;
  onCreditsChange: (v: string) => void;
  onGradeChange: (g: Grade) => void;
  onRemove: () => void;
};

function CourseRow({
  course, isLast, pickerOpen,
  onOpenPicker, onNameChange, onCreditsChange, onGradeChange, onRemove,
}: CourseRowProps) {
  const gradeColor = GRADE_COLOR[course.grade] ?? Colors.textMuted;

  return (
    <View>
      <View style={[styles.courseRow, isLast && styles.courseRowLast]}>
        {/* Course name */}
        <TextInput
          style={[styles.courseInput, { flex: 1 }]}
          value={course.name}
          onChangeText={onNameChange}
          placeholder="Course name"
          placeholderTextColor={Colors.textMuted}
          returnKeyType="done"
        />

        {/* Credits */}
        <TextInput
          style={[styles.courseInput, styles.creditsInput]}
          value={course.credits}
          onChangeText={onCreditsChange}
          placeholder="3"
          placeholderTextColor={Colors.textMuted}
          keyboardType="decimal-pad"
          returnKeyType="done"
          maxLength={3}
        />

        {/* Grade picker trigger */}
        <TouchableOpacity
          style={[styles.gradeBtn, { borderColor: gradeColor + '55' }]}
          onPress={onOpenPicker}
          activeOpacity={0.7}
        >
          <Text style={[styles.gradeBtnText, { color: gradeColor }]}>{course.grade}</Text>
        </TouchableOpacity>

        {/* Delete */}
        <TouchableOpacity onPress={onRemove} activeOpacity={0.7} style={styles.deleteBtn}>
          <Trash2 size={15} color={Colors.textMuted} strokeWidth={1.8} />
        </TouchableOpacity>
      </View>

      {/* Grade picker dropdown */}
      {pickerOpen && (
        <View style={styles.gradePicker}>
          {GRADE_OPTIONS.map(g => {
            const pts = GRADE_POINTS[g];
            const isSelected = g === course.grade;
            return (
              <TouchableOpacity
                key={g}
                style={[styles.gradeOption, isSelected && styles.gradeOptionSelected]}
                onPress={() => onGradeChange(g)}
                activeOpacity={0.7}
              >
                <Text style={[styles.gradeOptionGrade, { color: GRADE_COLOR[g] }]}>{g}</Text>
                <Text style={styles.gradeOptionPts}>
                  {pts < 0 ? 'Excluded' : `${pts.toFixed(1)} pts`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.base,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: Colors.text,
  },
  headerSub: {
    ...Typography.label,
    color: Colors.textMuted,
    marginTop: 2,
  },
  resetBtn: {
    ...Typography.captionMedium,
    color: Colors.error,
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: Spacing.base,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },

  // Result panel
  resultPanel: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
    flexWrap: 'wrap',
    ...Shadow.card,
  },
  resultCol: {
    flex: 1,
    alignItems: 'center',
    minWidth: 100,
  },
  resultCaption: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 0.3,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  resultGPA: {
    fontSize: 42,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    lineHeight: 50,
  },
  resultGPAEmpty: {
    color: 'rgba(255,255,255,0.35)',
  },
  resultCredits: {
    fontSize: 11,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.55)',
    marginTop: 2,
  },
  resultDivider: {
    width: 1,
    height: 56,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  resultBadge: {
    width: '100%',
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  resultBadgeText: {
    ...Typography.captionMedium,
  },

  // Sections
  section: {
    gap: Spacing.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sectionLabel: {
    ...Typography.subheading,
    color: Colors.text,
  },
  optionalTag: {
    ...Typography.label,
    color: Colors.textMuted,
    backgroundColor: Colors.borderLight,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  sectionHint: {
    ...Typography.caption,
    color: Colors.textMuted,
    lineHeight: 19,
  },

  // Card
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadow.card,
  },

  // Column headers
  colHeaders: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    backgroundColor: Colors.background,
    gap: Spacing.sm,
  },
  colHeader: {
    ...Typography.label,
    color: Colors.textMuted,
  },
  colCr: {
    width: 44,
    textAlign: 'center',
  },
  colGrade: {
    width: 60,
    textAlign: 'center',
  },
  colDel: {
    width: 28,
  },

  // Course row
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: Spacing.sm,
  },
  courseRowLast: {
    borderBottomWidth: 0,
  },
  courseInput: {
    ...Typography.body,
    color: Colors.text,
    paddingVertical: 4,
  },
  creditsInput: {
    width: 44,
    textAlign: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.sm,
    paddingHorizontal: 4,
  },
  gradeBtn: {
    width: 60,
    paddingVertical: 6,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradeBtnText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  deleteBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Grade picker
  gradePicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: Spacing.sm,
    gap: Spacing.sm,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  gradeOption: {
    width: 64,
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: Radius.md,
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  gradeOptionSelected: {
    backgroundColor: Colors.primaryMuted,
    borderColor: Colors.primary,
  },
  gradeOptionGrade: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    lineHeight: 20,
  },
  gradeOptionPts: {
    ...Typography.label,
    color: Colors.textMuted,
    marginTop: 1,
  },

  // Add course button
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.accent,
    borderStyle: 'dashed',
  },
  addBtnText: {
    ...Typography.captionMedium,
    color: Colors.accent,
  },

  // Previous CGPA
  prevRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prevField: {
    flex: 1,
    padding: Spacing.base,
    gap: 6,
  },
  prevFieldLabel: {
    ...Typography.label,
    color: Colors.textMuted,
  },
  prevInput: {
    ...Typography.subheading,
    color: Colors.text,
    paddingVertical: 4,
  },
  prevDivider: {
    width: 1,
    height: 48,
    backgroundColor: Colors.borderLight,
  },

  // Info note
  infoRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: Spacing.base,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'flex-start',
  },
  infoText: {
    ...Typography.caption,
    color: Colors.textMuted,
    flex: 1,
    lineHeight: 19,
  },
});