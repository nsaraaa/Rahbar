import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { ArrowLeft, MapPin, Info, Clock } from 'lucide-react-native';
import { router } from 'expo-router';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

type Exam = {
  course: string; courseUr: string;
  code: string;
  date: string; dateUr: string;
  day: string; dayUr: string;
  time: string;
  room: string; roomUr: string;
  daysAway: number;
};

const EXAMS: Exam[] = [
  { course: 'Discrete Mathematics', courseUr: 'ڈسکریٹ میتھمیٹکس', code: 'MT-201', date: 'May 22', dateUr: 'مئی ۲۲', day: 'Thursday', dayUr: 'جمعرات', time: '9:00 AM', room: 'Hall A, Seat 34', roomUr: 'ہال A، نشست ۳۴', daysAway: 5 },
  { course: 'OOP', courseUr: 'آبجیکٹ اورینٹڈ پروگرامنگ', code: 'CS-202', date: 'May 25', dateUr: 'مئی ۲۵', day: 'Sunday', dayUr: 'اتوار', time: '11:00 AM', room: 'Hall B, Seat 17', roomUr: 'ہال B، نشست ۱۷', daysAway: 8 },
  { course: 'Data Structures', courseUr: 'ڈیٹا سٹرکچرز', code: 'CS-211', date: 'May 27', dateUr: 'مئی ۲۷', day: 'Tuesday', dayUr: 'منگل', time: '2:00 PM', room: 'Hall A, Seat 34', roomUr: 'ہال A، نشست ۳۴', daysAway: 10 },
  { course: 'Linear Algebra', courseUr: 'لکیری الجبرا', code: 'MT-102', date: 'May 29', dateUr: 'مئی ۲۹', day: 'Thursday', dayUr: 'جمعرات', time: '9:00 AM', room: 'Hall C, Seat 08', roomUr: 'ہال C، نشست ۸', daysAway: 12 },
  { course: 'Computer Networks', courseUr: 'کمپیوٹر نیٹ ورکس', code: 'CS-331', date: 'June 2', dateUr: 'جون ۲', day: 'Monday', dayUr: 'پیر', time: '2:00 PM', room: 'Hall B, Seat 17', roomUr: 'ہال B، نشست ۱۷', daysAway: 16 },
  { course: 'Database Systems', courseUr: 'ڈیٹابیس سسٹمز', code: 'CS-310', date: 'June 5', dateUr: 'جون ۵', day: 'Thursday', dayUr: 'جمعرات', time: '11:00 AM', room: 'Hall A, Seat 34', roomUr: 'ہال A، نشست ۳۴', daysAway: 19 },
];

const RULES_EN = [
  'Arrive at least 15 minutes before start time. Latecomers may not be admitted after 30 minutes.',
  'Bring your student ID card and your admit card — both are required for entry.',
  'Only transparent pencil cases are allowed. No bags, phones, or smart devices in the hall.',
  'Extra answer sheets are provided on request — do not start writing on them until instructed.',
  'Any attempt to communicate with another student during the exam is considered unfair means.',
];

const RULES_UR = [
  'شروع وقت سے کم از کم ۱۵ منٹ پہلے پہنچیں۔ ۳۰ منٹ کے بعد آنے والوں کو داخل نہیں کیا جائے گا۔',
  'طالب علم کارڈ اور داخلہ کارڈ ساتھ لائیں — دونوں داخلے کے لیے ضروری ہیں۔',
  'صرف شفاف پنسل کیس کی اجازت ہے۔ ہال میں بیگ، فون یا اسمارٹ ڈیوائس ممنوع ہے۔',
  'اضافی جوابی کاپیاں درخواست پر ملتی ہیں — ہدایت ملنے سے پہلے لکھنا شروع نہ کریں۔',
  'امتحان کے دوران کسی بھی طالب علم سے بات چیت کی کوشش ناجائز ذرائع شمار ہوگی۔',
];

function urgencyColor(daysAway: number, colors: AppColors) {
  if (daysAway <= 5) return colors.error;
  if (daysAway <= 10) return colors.warning;
  return colors.accent;
}

function urgencyTint(daysAway: number, colors: AppColors) {
  if (daysAway <= 5) return colors.errorLight;
  if (daysAway <= 10) return colors.warningLight;
  return colors.accentLight;
}

export default function ExamScheduleScreen() {
  const { colors, language } = usePreferences();
  const isUrdu = language === 'ur';
  const copy = COPY[language].exploreTools.examSchedule;
  const styles = createStyles(colors, isUrdu);
  const rules = isUrdu ? RULES_UR : RULES_EN;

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
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.yourExams}</Text>
          {EXAMS.map((exam) => {
            const color = urgencyColor(exam.daysAway, colors);
            const tint = urgencyTint(exam.daysAway, colors);
            return (
              <View key={exam.code}
                style={[styles.examCard, exam.daysAway <= 5 && { borderColor: colors.error + '55' }]}>
                <View style={[styles.examDateBadge, { backgroundColor: tint }]}>
                  <Text style={[styles.examDateText, { color }]}>
                    {isUrdu ? exam.dateUr : exam.date}
                  </Text>
                  <Text style={[styles.examDayText, { color }]}>
                    {isUrdu ? exam.dayUr : exam.day}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.examTitleRow}>
                    <Text style={styles.examCourse} numberOfLines={1}>
                      {isUrdu ? exam.courseUr : exam.course}
                    </Text>
                    <View style={[styles.examCodeTag, { backgroundColor: colors.primaryMuted }]}>
                      <Text style={[styles.examCodeText, { color: colors.primary }]}>{exam.code}</Text>
                    </View>
                  </View>
                  <View style={styles.examMeta}>
                    <Clock size={12} color={colors.textMuted} strokeWidth={1.8} />
                    <Text style={styles.examMetaText}>{exam.time}</Text>
                  </View>
                  <View style={styles.examMeta}>
                    <MapPin size={12} color={colors.textMuted} strokeWidth={1.8} />
                    <Text style={styles.examMetaText}>{isUrdu ? exam.roomUr : exam.room}</Text>
                  </View>
                </View>
                <View style={[styles.countdown, { backgroundColor: tint }]}>
                  <Text style={[styles.countdownNum, { color }]}>{exam.daysAway}</Text>
                  <Text style={[styles.countdownLabel, { color }]}>{copy.days}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.rules}</Text>
          <View style={styles.card}>
            {rules.map((rule, idx) => (
              <View key={idx}
                style={[styles.ruleRow, idx === rules.length - 1 && styles.rowLast]}>
                <View style={styles.ruleDot} />
                <Text style={styles.ruleText}>{rule}</Text>
              </View>
            ))}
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
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, paddingBottom: Spacing.xxl, gap: Spacing.xl },
  section: { gap: Spacing.sm },
  sectionLabel: {
    ...Typography.subheading, color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  card: {
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden', ...Shadow.card,
  },
  examCard: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.md,
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.borderLight,
    padding: Spacing.base, ...Shadow.card,
  },
  examDateBadge: {
    width: 58, paddingVertical: 8, borderRadius: Radius.md, alignItems: 'center',
    // Fixed width prevents Urdu text from being clipped
    minWidth: 58,
  },
  examDateText: { fontSize: 14, fontFamily: 'Inter-Bold', lineHeight: 20, textAlign: 'center' },
  examDayText: { fontSize: 10, fontFamily: 'Inter-Regular', lineHeight: 14, textAlign: 'center' },
  examTitleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm,
    marginBottom: 6, flexWrap: 'wrap',
  },
  examCourse: {
    ...Typography.bodyMedium, color: colors.text, flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
  },
  examCodeTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  examCodeText: { ...Typography.label },
  examMeta: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: 5, marginBottom: 4,
  },
  examMetaText: {
    ...Typography.caption, color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
  },
  countdown: {
    minWidth: 44, paddingVertical: 8, borderRadius: Radius.md, alignItems: 'center',
  },
  countdownNum: { fontSize: 20, fontFamily: 'Inter-Bold', lineHeight: 24, textAlign: 'center' },
  countdownLabel: { fontSize: 10, fontFamily: 'Inter-Regular', lineHeight: 14, textAlign: 'center' },
  ruleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: 13,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  ruleDot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: colors.primary, marginTop: 6,
    // In RTL the dot is still a visual marker so keep consistent
  },
  ruleText: {
    ...Typography.caption, color: colors.textSecondary, flex: 1, lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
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