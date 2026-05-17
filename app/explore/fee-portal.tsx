import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { ArrowLeft, AlertTriangle, ChevronRight, DollarSign, HelpCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

type FeeItem = {
  label: string;
  amount: string;
  note?: string;
  urgent?: boolean;
};

const FEE_BREAKDOWN: FeeItem[] = [
  { label: 'Tuition (15 cr hrs)', amount: 'PKR 72,500' },
  { label: 'Lab fee', amount: 'PKR 3,000' },
  { label: 'Library & IT', amount: 'PKR 1,500' },
  { label: 'Student activity fund', amount: 'PKR 500' },
  { label: 'Late payment surcharge', amount: 'PKR 0', note: 'Added after due date' },
];

const ACTIONS = [
  {
    title: 'Submit challan',
    detail: 'Upload your bank payment proof to the student portal',
    tag: 'Due May 19',
    urgent: true,
  },
  {
    title: 'Apply for need-based aid',
    detail: 'Income documents, CNIC copies, and academic record required',
    tag: 'Due May 31',
    urgent: false,
  },
  {
    title: 'Check merit scholarship eligibility',
    detail: 'Review CGPA threshold for June cycle scholarships',
    tag: 'June cycle',
    urgent: false,
  },
  {
    title: 'Request fee installment plan',
    detail: 'Visit the Accounts Office with a written application',
    tag: null,
    urgent: false,
  },
];

const CONTACTS = [
  { title: 'Accounts Office', location: 'Admin Block, Room 102', detail: 'Challans, ledger corrections, installment approvals' },
  { title: 'Financial Aid Office', location: 'Student Affairs Wing', detail: 'Aid forms, scholarship status, and appeals' },
];

export default function FeePortalScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Fee Portal</Text>
          <Text style={styles.headerSub}>Challans, dues, aid & payments</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Urgent banner */}
        <View style={styles.urgentBanner}>
          <AlertTriangle size={16} color={Colors.warning} strokeWidth={2} />
          <Text style={styles.urgentText}>
            Semester fee challan due <Text style={{ fontFamily: 'Inter-SemiBold' }}>May 19</Text>. Late payments incur a daily surcharge.
          </Text>
        </View>

        {/* Fee breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Fee Breakdown (Semester 6)</Text>
          <View style={styles.card}>
            {FEE_BREAKDOWN.map((item, idx) => (
              <View
                key={idx}
                style={[
                  styles.feeRow,
                  idx === FEE_BREAKDOWN.length - 1 && styles.feeRowTotal,
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.feeLabel}>{item.label}</Text>
                  {item.note && <Text style={styles.feeNote}>{item.note}</Text>}
                </View>
                <Text style={styles.feeAmount}>{item.amount}</Text>
              </View>
            ))}
            <View style={styles.feeTotalRow}>
              <Text style={styles.feeTotalLabel}>Semester total</Text>
              <Text style={styles.feeTotalAmount}>PKR 77,500</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Actions & Deadlines</Text>
          <View style={styles.card}>
            {ACTIONS.map((action, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.actionRow, idx === ACTIONS.length - 1 && styles.rowLast]}
                activeOpacity={0.7}
              >
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.actionTitleRow}>
                    <Text style={styles.actionTitle}>{action.title}</Text>
                    {action.tag && (
                      <View style={[
                        styles.actionTag,
                        action.urgent
                          ? { backgroundColor: Colors.warningLight }
                          : { backgroundColor: Colors.primaryMuted },
                      ]}>
                        <Text style={[
                          styles.actionTagText,
                          { color: action.urgent ? Colors.warning : Colors.primary },
                        ]}>
                          {action.tag}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.actionDetail}>{action.detail}</Text>
                </View>
                <ChevronRight size={14} color={Colors.textMuted} strokeWidth={2} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Where to Go</Text>
          <View style={styles.card}>
            {CONTACTS.map((c, idx) => (
              <View
                key={idx}
                style={[styles.contactRow, idx === CONTACTS.length - 1 && styles.rowLast]}
              >
                <View style={styles.contactIcon}>
                  <DollarSign size={14} color={Colors.accent} strokeWidth={2} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.contactTitle}>{c.title}</Text>
                  <Text style={styles.contactLocation}>{c.location}</Text>
                  <Text style={styles.contactDetail}>{c.detail}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Help tip */}
        <View style={styles.helpRow}>
          <HelpCircle size={13} color={Colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.helpText}>
            If your challan isn't reflecting on the portal 48 hours after bank payment, carry the original deposit slip to the Accounts Office directly.
          </Text>
        </View>
      </ScrollView>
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

  urgentBanner: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    padding: Spacing.md, borderRadius: Radius.md,
    backgroundColor: Colors.warningLight,
    borderLeftWidth: 3, borderLeftColor: Colors.warning,
  },
  urgentText: { ...Typography.caption, color: Colors.warning, flex: 1, lineHeight: 18 },

  section: { gap: Spacing.sm },
  sectionLabel: { ...Typography.subheading, color: Colors.text },
  card: {
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.border,
    overflow: 'hidden', ...Shadow.card,
  },
  feeRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.base, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  feeRowTotal: { borderBottomWidth: 0 },
  feeLabel: { ...Typography.body, color: Colors.text },
  feeNote: { ...Typography.label, color: Colors.textMuted, marginTop: 2 },
  feeAmount: { ...Typography.bodyMedium, color: Colors.textSecondary },
  feeTotalRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    backgroundColor: Colors.primaryMuted,
    borderTopWidth: 1, borderTopColor: Colors.border,
  },
  feeTotalLabel: { ...Typography.subheading, color: Colors.primary },
  feeTotalAmount: { fontSize: 17, fontFamily: 'Inter-Bold', color: Colors.primary },

  actionRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  actionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
  actionTitle: { ...Typography.bodyMedium, color: Colors.text },
  actionTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  actionTagText: { ...Typography.label },
  actionDetail: { ...Typography.caption, color: Colors.textMuted, lineHeight: 18 },

  contactRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  contactIcon: {
    width: 30, height: 30, borderRadius: Radius.sm,
    backgroundColor: '#E6F4EF', alignItems: 'center', justifyContent: 'center',
    marginTop: 2,
  },
  contactTitle: { ...Typography.bodyMedium, color: Colors.text, marginBottom: 2 },
  contactLocation: { ...Typography.label, color: Colors.primary, marginBottom: 3 },
  contactDetail: { ...Typography.caption, color: Colors.textMuted },

  helpRow: {
    flexDirection: 'row', gap: Spacing.sm,
    padding: Spacing.base, backgroundColor: Colors.surface,
    borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.borderLight,
    alignItems: 'flex-start',
  },
  helpText: { ...Typography.caption, color: Colors.textMuted, flex: 1, lineHeight: 19 },
});