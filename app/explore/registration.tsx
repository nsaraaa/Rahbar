import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import {
  ArrowLeft, CheckCircle2, Circle, ChevronRight, AlertTriangle, Clock,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

type Step = {
  id: string;
  title: string;
  detail: string;
  tag?: string;
  tagColor?: string;
  tagTint?: string;
};

const STEPS: Step[] = [
  {
    id: '1',
    title: 'Check your advising hold',
    detail: 'Log into the student portal. If a hold is active, visit your academic advisor before anything else — you won\'t be able to register until it\'s lifted.',
    tag: 'First',
    tagColor: Colors.primary,
    tagTint: Colors.primaryMuted,
  },
  {
    id: '2',
    title: 'Plan your courses with your degree checklist',
    detail: 'Cross-reference your program\'s degree checklist with courses already completed. Note pre-requisite requirements — you won\'t be allowed to enroll without them.',
  },
  {
    id: '3',
    title: 'Check for time clashes',
    detail: 'Build a draft schedule and verify that no two courses overlap in time slots. Remember: labs and tutorials count as separate sessions.',
  },
  {
    id: '4',
    title: 'Verify credit hour limits',
    detail: 'Standard semester load is 15–18 credit hours. Exceeding this requires a written approval from your department. Going below 12 may affect your scholarship or hostel status.',
  },
  {
    id: '5',
    title: 'Submit registration during your slot',
    detail: 'Registration windows are assigned by semester standing (senior students go first). Miss your slot and you may be left with limited section choices.',
    tag: 'Time-sensitive',
    tagColor: Colors.warning,
    tagTint: Colors.warningLight,
  },
  {
    id: '6',
    title: 'Add/drop window — use it',
    detail: 'After the initial registration, a 1–2 week add/drop window opens. This is your last chance to swap sections or drop a course without a W appearing on your transcript.',
    tag: 'Important',
    tagColor: Colors.accent,
    tagTint: '#E6F4EF',
  },
];

const REMINDERS = [
  { text: 'Course registration opens tomorrow', urgent: true },
  { text: 'Add/drop window closes May 26', urgent: false },
];

const CONTACTS = [
  { title: 'Program Office', location: 'Block A, Room 106', detail: 'Section changes and enrollment issues' },
  { title: 'Dept. Coordinator', location: 'CS Office, 1st Floor', detail: 'Pre-req waivers and advisor appointments' },
];

export default function RegistrationScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Course Registration</Text>
          <Text style={styles.headerSub}>Step-by-step guide</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Active reminders */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Active Deadlines</Text>
          <View style={styles.card}>
            {REMINDERS.map((r, idx) => (
              <View
                key={idx}
                style={[styles.reminderRow, idx === REMINDERS.length - 1 && styles.rowLast]}
              >
                {r.urgent
                  ? <AlertTriangle size={14} color={Colors.warning} strokeWidth={2} />
                  : <Clock size={14} color={Colors.textMuted} strokeWidth={1.8} />}
                <Text style={[styles.reminderText, r.urgent && { color: Colors.warning }]}>
                  {r.text}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Steps */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Registration Checklist</Text>
          {STEPS.map((step, idx) => (
            <StepCard key={step.id} step={step} number={idx + 1} />
          ))}
        </View>

        {/* Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Who to Contact</Text>
          <View style={styles.card}>
            {CONTACTS.map((c, idx) => (
              <View
                key={idx}
                style={[styles.contactRow, idx === CONTACTS.length - 1 && styles.rowLast]}
              >
                <View style={styles.contactDot} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.contactTitle}>{c.title}</Text>
                  <Text style={styles.contactLocation}>{c.location}</Text>
                  <Text style={styles.contactDetail}>{c.detail}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function StepCard({ step, number }: { step: Step; number: number }) {
  return (
    <View style={styles.stepCard}>
      <View style={styles.stepLeft}>
        <View style={styles.stepNum}>
          <Text style={styles.stepNumText}>{number}</Text>
        </View>
        {number < 6 && <View style={styles.stepLine} />}
      </View>
      <View style={styles.stepBody}>
        <View style={styles.stepTitleRow}>
          <Text style={styles.stepTitle}>{step.title}</Text>
          {step.tag && (
            <View style={[styles.stepTag, { backgroundColor: step.tagTint }]}>
              <Text style={[styles.stepTagText, { color: step.tagColor }]}>{step.tag}</Text>
            </View>
          )}
        </View>
        <Text style={styles.stepDetail}>{step.detail}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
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
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadow.card,
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  reminderText: { ...Typography.captionMedium, color: Colors.textSecondary, flex: 1 },
  rowLast: { borderBottomWidth: 0 },

  // Step cards
  stepCard: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingBottom: Spacing.md,
  },
  stepLeft: {
    alignItems: 'center',
    width: 28,
  },
  stepNum: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  stepNumText: { fontSize: 13, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' },
  stepLine: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.borderLight,
    marginTop: 4,
    marginBottom: -4,
  },
  stepBody: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: Spacing.base,
    gap: Spacing.sm,
    ...Shadow.card,
  },
  stepTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  stepTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    flex: 1,
  },
  stepTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.sm,
  },
  stepTagText: { ...Typography.label },
  stepDetail: { ...Typography.caption, color: Colors.textSecondary, lineHeight: 19 },

  // Contacts
  contactRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  contactDot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: Colors.accent,
    marginTop: 6,
  },
  contactTitle: { ...Typography.bodyMedium, color: Colors.text, marginBottom: 2 },
  contactLocation: { ...Typography.label, color: Colors.primary, marginBottom: 3 },
  contactDetail: { ...Typography.caption, color: Colors.textMuted },
});