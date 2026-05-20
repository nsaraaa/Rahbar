import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { ArrowLeft, AlertTriangle, ChevronRight, DollarSign, HelpCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

const FEE_BREAKDOWN = [
  { labelKey: 'Tuition (15 cr hrs)', amount: 'PKR 72,500' },
  { labelKey: 'Lab fee', amount: 'PKR 3,000' },
  { labelKey: 'Library & IT', amount: 'PKR 1,500' },
  { labelKey: 'Student activity fund', amount: 'PKR 500' },
  { labelKey: 'Late payment surcharge', amount: 'PKR 0', note: true },
];

const FEE_BREAKDOWN_UR = [
  { labelKey: 'ٹیوشن (۱۵ کریڈٹ)', amount: 'PKR 72,500' },
  { labelKey: 'لیب فیس', amount: 'PKR 3,000' },
  { labelKey: 'لائبریری اور IT', amount: 'PKR 1,500' },
  { labelKey: 'طالب علم سرگرمی فنڈ', amount: 'PKR 500' },
  { labelKey: 'دیر سے ادائیگی کا جرمانہ', amount: 'PKR 0', note: true },
];

const FEE_ACTIONS = [
  { titleKey: 'Submit challan', titleUrKey: 'چالان جمع کروائیں', detailKey: 'Upload your bank payment proof to the student portal', detailUrKey: 'بینک ادائیگی کا ثبوت طالب علم پورٹل پر اپ لوڈ کریں', tag: 'Due May 19', tagUr: 'مئی ۱۹', urgent: true },
  { titleKey: 'Apply for need-based aid', titleUrKey: 'ضرورت پر مبنی امداد کے لیے درخواست', detailKey: 'Income documents, CNIC copies, and academic record required', detailUrKey: 'آمدنی کی دستاویزات، شناختی کارڈ کی کاپیاں اور تعلیمی ریکارڈ درکار ہے', tag: 'Due May 31', tagUr: 'مئی ۳۱', urgent: false },
  { titleKey: 'Check merit scholarship eligibility', titleUrKey: 'میرٹ اسکالرشپ کی اہلیت چیک کریں', detailKey: 'Review CGPA threshold for June cycle scholarships', detailUrKey: 'جون سائیکل کے لیے CGPA کی شرط چیک کریں', tag: 'June cycle', tagUr: 'جون سائیکل', urgent: false },
  { titleKey: 'Request fee installment plan', titleUrKey: 'فیس قسط پلان کی درخواست', detailKey: 'Visit the Accounts Office with a written application', detailUrKey: 'تحریری درخواست کے ساتھ اکاؤنٹس آفس جائیں', tag: null, tagUr: null, urgent: false },
];

const CONTACTS_EN = [
  { title: 'Accounts Office', location: 'Admin Block, Room 102', detail: 'Challans, ledger corrections, installment approvals' },
  { title: 'Financial Aid Office', location: 'Student Affairs Wing', detail: 'Aid forms, scholarship status, and appeals' },
];
const CONTACTS_UR = [
  { title: 'اکاؤنٹس آفس', location: 'ایڈمن بلاک، کمرہ ۱۰۲', detail: 'چالان، لیجر تصحیح، قسط منظوری' },
  { title: 'مالی امداد آفس', location: 'طالب علم امور ونگ', detail: 'امدادی فارم، اسکالرشپ کا حال، اور اپیلیں' },
];

export default function FeePortalScreen() {
  const { colors, language } = usePreferences();
  const isUrdu = language === 'ur';
  const copy = COPY[language].exploreTools.feePortal;
  const styles = createStyles(colors, isUrdu);

  const feeRows = isUrdu ? FEE_BREAKDOWN_UR : FEE_BREAKDOWN;
  const contacts = isUrdu ? CONTACTS_UR : CONTACTS_EN;
  const noteText = isUrdu ? 'آخری تاریخ کے بعد شامل ہوگا' : 'Added after due date';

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

        {/* Urgent banner */}
        <View style={styles.urgentBanner}>
          <AlertTriangle size={16} color={colors.warning} strokeWidth={2} />
          <Text style={styles.urgentText}>{copy.urgentBanner}</Text>
        </View>

        {/* Fee breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.feeBreakdown}</Text>
          <View style={styles.card}>
            {feeRows.map((item, idx) => (
              <View key={idx}
                style={[styles.feeRow, idx === feeRows.length - 1 && styles.feeRowLast]}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.feeLabel}>{item.labelKey}</Text>
                  {item.note && <Text style={styles.feeNote}>{noteText}</Text>}
                </View>
                <Text style={styles.feeAmount}>{item.amount}</Text>
              </View>
            ))}
            <View style={styles.feeTotalRow}>
              <Text style={styles.feeTotalLabel}>{copy.semesterTotal}</Text>
              <Text style={styles.feeTotalAmount}>PKR 77,500</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.actionsTitle}</Text>
          <View style={styles.card}>
            {FEE_ACTIONS.map((action, idx) => (
              <TouchableOpacity key={idx} activeOpacity={0.7}
                style={[styles.actionRow, idx === FEE_ACTIONS.length - 1 && styles.rowLast]}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.actionTitleRow}>
                    <Text style={styles.actionTitle}>
                      {isUrdu ? action.titleUrKey : action.titleKey}
                    </Text>
                    {(isUrdu ? action.tagUr : action.tag) && (
                      <View style={[styles.actionTag,
                        action.urgent
                          ? { backgroundColor: colors.warningLight }
                          : { backgroundColor: colors.primaryMuted }]}>
                        <Text style={[styles.actionTagText,
                          { color: action.urgent ? colors.warning : colors.primary }]}>
                          {isUrdu ? action.tagUr : action.tag}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.actionDetail}>
                    {isUrdu ? action.detailUrKey : action.detailKey}
                  </Text>
                </View>
                <ChevronRight size={14} color={colors.textMuted} strokeWidth={2} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{copy.whereToGo}</Text>
          <View style={styles.card}>
            {contacts.map((c, idx) => (
              <View key={idx}
                style={[styles.contactRow, idx === contacts.length - 1 && styles.rowLast]}>
                <View style={styles.contactIcon}>
                  <DollarSign size={14} color={colors.accent} strokeWidth={2} />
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

        <View style={styles.helpRow}>
          <HelpCircle size={13} color={colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.helpText}>{copy.helpTip}</Text>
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
  urgentBanner: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm,
    padding: Spacing.md, borderRadius: Radius.md,
    backgroundColor: colors.warningLight,
    borderLeftWidth: isUrdu ? 0 : 3,
    borderRightWidth: isUrdu ? 3 : 0,
    borderLeftColor: colors.warning,
    borderRightColor: colors.warning,
  },
  urgentText: {
    ...Typography.caption, color: colors.warning, flex: 1, lineHeight: 18,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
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
  feeRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.base, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  feeRowLast: { borderBottomWidth: 0 },
  feeLabel: {
    ...Typography.body, color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
  },
  feeNote: {
    ...Typography.label, color: colors.textMuted, marginTop: 2,
    textAlign: isUrdu ? 'right' : 'left',
  },
  feeAmount: { ...Typography.bodyMedium, color: colors.textSecondary },
  feeTotalRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    backgroundColor: colors.primaryMuted,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  feeTotalLabel: { ...Typography.subheading, color: colors.primary },
  feeTotalAmount: { fontSize: 17, fontFamily: 'Inter-Bold', color: colors.primary },
  actionRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm,
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  actionTitleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap',
  },
  actionTitle: {
    ...Typography.bodyMedium, color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
  },
  actionTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  actionTagText: { ...Typography.label },
  actionDetail: {
    ...Typography.caption, color: colors.textMuted, lineHeight: 18,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  contactRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  contactIcon: {
    width: 30, height: 30, borderRadius: Radius.sm,
    backgroundColor: colors.accentLight,
    alignItems: 'center', justifyContent: 'center', marginTop: 2,
  },
  contactTitle: {
    ...Typography.bodyMedium, color: colors.text, marginBottom: 2,
    textAlign: isUrdu ? 'right' : 'left',
  },
  contactLocation: {
    ...Typography.label, color: colors.primary, marginBottom: 3,
    textAlign: isUrdu ? 'right' : 'left',
  },
  contactDetail: {
    ...Typography.caption, color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  helpRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    gap: Spacing.sm, padding: Spacing.base,
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.borderLight, alignItems: 'flex-start',
  },
  helpText: {
    ...Typography.caption, color: colors.textMuted, flex: 1, lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
});