import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { ArrowLeft, Calendar, MapPin, Info, Clock } from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

type Exam = {
  course: string;
  code: string;
  date: string;
  day: string;
  time: string;
  room: string;
  daysAway: number;
};

const EXAMS: Exam[] = [
  { course: 'Discrete Mathematics', code: 'MT-201', date: 'May 22', day: 'Thursday', time: '9:00 AM', room: 'Hall A, Seat 34', daysAway: 5 },
  { course: 'OOP', code: 'CS-202', date: 'May 25', day: 'Sunday', time: '11:00 AM', room: 'Hall B, Seat 17', daysAway: 8 },
  { course: 'Data Structures', code: 'CS-211', date: 'May 27', day: 'Tuesday', time: '2:00 PM', room: 'Hall A, Seat 34', daysAway: 10 },
  { course: 'Linear Algebra', code: 'MT-102', date: 'May 29', day: 'Thursday', time: '9:00 AM', room: 'Hall C, Seat 08', daysAway: 12 },
  { course: 'Computer Networks', code: 'CS-331', date: 'June 2', day: 'Monday', time: '2:00 PM', room: 'Hall B, Seat 17', daysAway: 16 },
  { course: 'Database Systems', code: 'CS-310', date: 'June 5', day: 'Thursday', time: '11:00 AM', room: 'Hall A, Seat 34', daysAway: 19 },
];

const RULES = [
  'Arrive at least 15 minutes before start time. Latecomers may not be admitted after 30 minutes.',
  'Bring your student ID card and your admit card — both are required for entry.',
  'Only transparent pencil cases are allowed. No bags, phones, or smart devices in the hall.',
  'Extra answer sheets are provided on request — do not start writing on them until instructed.',
  'Any attempt to communicate with another student during the exam is considered unfair means.',
];

function urgencyColor(daysAway: number) {
  if (daysAway <= 5) return Colors.error;
  if (daysAway <= 10) return Colors.warning;
  return Colors.accent;
}

function urgencyTint(daysAway: number) {
  if (daysAway <= 5) return '#FEE2E2';
  if (daysAway <= 10) return Colors.warningLight;
  return '#E6F4EF';
}

export default function ExamScheduleScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Exam Schedule</Text>
          <Text style={styles.headerSub}>Final exams · Semester 6</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Exam cards */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Your Exams</Text>
          {EXAMS.map((exam, idx) => (
            <ExamCard key={exam.code} exam={exam} />
          ))}
        </View>

        {/* Exam day rules */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Exam Day Rules</Text>
          <View style={styles.card}>
            {RULES.map((rule, idx) => (
              <View
                key={idx}
                style={[styles.ruleRow, idx === RULES.length - 1 && styles.rowLast]}
              >
                <View style={styles.ruleDot} />
                <Text style={styles.ruleText}>{rule}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Info note */}
        <View style={styles.infoRow}>
          <Info size={13} color={Colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.infoText}>
            Seat numbers and hall assignments are subject to change up to 24 hours before the exam. Always recheck the notice board or portal on exam day.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function ExamCard({ exam }: { exam: Exam }) {
  const color = urgencyColor(exam.daysAway);
  const tint = urgencyTint(exam.daysAway);
  const isUrgent = exam.daysAway <= 5;

  return (
    <View style={[styles.examCard, isUrgent && styles.examCardUrgent]}>
      <View style={[styles.examDateBadge, { backgroundColor: tint }]}>
        <Text style={[styles.examDateText, { color }]}>{exam.date}</Text>
        <Text style={[styles.examDayText, { color }]}>{exam.day}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.examTitleRow}>
          <Text style={styles.examCourse} numberOfLines={1}>{exam.course}</Text>
          <View style={[styles.examCodeTag, { backgroundColor: Colors.primaryMuted }]}>
            <Text style={[styles.examCodeText, { color: Colors.primary }]}>{exam.code}</Text>
          </View>
        </View>
        <View style={styles.examMeta}>
          <Clock size={12} color={Colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.examMetaText}>{exam.time}</Text>
        </View>
        <View style={styles.examMeta}>
          <MapPin size={12} color={Colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.examMetaText}>{exam.room}</Text>
        </View>
      </View>
      <View style={[styles.countdown, { backgroundColor: tint }]}>
        <Text style={[styles.countdownNum, { color }]}>{exam.daysAway}</Text>
        <Text style={[styles.countdownLabel, { color }]}>days</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.base,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter-SemiBold', color: Colors.text },
  headerSub: { ...Typography.label, color: Colors.textMuted, marginTop: 2 },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, paddingBottom: Spacing.xxl, gap: Spacing.xl },
  section: { gap: Spacing.sm },
  sectionLabel: { ...Typography.subheading, color: Colors.text },
  card: {
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.card,
  },

  // Exam card
  examCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.borderLight,
    padding: Spacing.base, ...Shadow.card,
  },
  examCardUrgent: { borderColor: '#FCA5A5' },
  examDateBadge: {
    width: 52, paddingVertical: 8, borderRadius: Radius.md,
    alignItems: 'center',
  },
  examDateText: { fontSize: 15, fontFamily: 'Inter-Bold', lineHeight: 20 },
  examDayText: { fontSize: 10, fontFamily: 'Inter-Regular', lineHeight: 14 },
  examTitleRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    marginBottom: 6, flexWrap: 'wrap',
  },
  examCourse: { ...Typography.bodyMedium, color: Colors.text, flex: 1 },
  examCodeTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  examCodeText: { ...Typography.label },
  examMeta: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 4 },
  examMetaText: { ...Typography.caption, color: Colors.textMuted },
  countdown: {
    minWidth: 40, paddingVertical: 8, borderRadius: Radius.md, alignItems: 'center',
  },
  countdownNum: { fontSize: 20, fontFamily: 'Inter-Bold', lineHeight: 24 },
  countdownLabel: { fontSize: 10, fontFamily: 'Inter-Regular', lineHeight: 14 },

  // Rules
  ruleRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: 13,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  ruleDot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: Colors.primary, marginTop: 6,
  },
  ruleText: { ...Typography.caption, color: Colors.textSecondary, flex: 1, lineHeight: 19 },

  // Info
  infoRow: {
    flexDirection: 'row', gap: Spacing.sm, padding: Spacing.base,
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.borderLight, alignItems: 'flex-start',
  },
  infoText: { ...Typography.caption, color: Colors.textMuted, flex: 1, lineHeight: 19 },
});