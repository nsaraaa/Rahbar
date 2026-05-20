import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Platform,
} from 'react-native';
import { ArrowLeft, Search, Clock, Users, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

type TA = {
  name: string; nameUr: string;
  course: string; courseUr: string;
  courseCode: string;
  days: string; daysUr: string;
  hours: string;
  location: string; locationUr: string;
  email: string;
};

const TAS: TA[] = [
  { name: 'Hira Baig', nameUr: 'حرا بیگ', course: 'Data Structures', courseUr: 'ڈیٹا سٹرکچرز', courseCode: 'CS-211', days: 'Mon, Wed', daysUr: 'پیر، بدھ', hours: '11 AM – 1 PM', location: 'Lab Corridor, Room L3', locationUr: 'لیب کوریڈور، کمرہ L3', email: 'hira.ta@nu.edu.pk' },
  { name: 'Usman Raza', nameUr: 'عثمان رضا', course: 'Discrete Mathematics', courseUr: 'ڈسکریٹ میتھمیٹکس', courseCode: 'MT-201', days: 'Tue, Thu', daysUr: 'منگل، جمعرات', hours: '2 PM – 4 PM', location: 'Math Block, Room 204', locationUr: 'ریاضی بلاک، کمرہ ۲۰۴', email: 'usman.ta@nu.edu.pk' },
  { name: 'Zara Siddiqui', nameUr: 'زارا صدیقی', course: 'OOP', courseUr: 'آبجیکٹ اورینٹڈ پروگرامنگ', courseCode: 'CS-202', days: 'Mon, Fri', daysUr: 'پیر، جمعہ', hours: '9 AM – 11 AM', location: 'Lab Corridor, Room L1', locationUr: 'لیب کوریڈور، کمرہ L1', email: 'zara.ta@nu.edu.pk' },
  { name: 'Bilal Ahmed', nameUr: 'بلال احمد', course: 'Database Systems', courseUr: 'ڈیٹابیس سسٹمز', courseCode: 'CS-310', days: 'Wed', daysUr: 'بدھ', hours: '3 PM – 5 PM', location: 'CS Office Annex', locationUr: 'CS آفس اینکس', email: 'bilal.ta@nu.edu.pk' },
  { name: 'Fatima Noor', nameUr: 'فاطمہ نور', course: 'Computer Networks', courseUr: 'کمپیوٹر نیٹ ورکس', courseCode: 'CS-331', days: 'Tue', daysUr: 'منگل', hours: '10 AM – 12 PM', location: 'Lab Corridor, Room L5', locationUr: 'لیب کوریڈور، کمرہ L5', email: 'fatima.ta@nu.edu.pk' },
  { name: 'Hamza Sheikh', nameUr: 'حمزہ شیخ', course: 'Linear Algebra', courseUr: 'لکیری الجبرا', courseCode: 'MT-102', days: 'Thu, Fri', daysUr: 'جمعرات، جمعہ', hours: '1 PM – 3 PM', location: 'Math Block, Room 101', locationUr: 'ریاضی بلاک، کمرہ ۱۰۱', email: 'hamza.ta@nu.edu.pk' },
];

const AVATAR_COLORS = ['#1A3F6F', '#1A7F5A', '#B45309', '#0D2B4E'];

function initials(name: string) {
  return name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);
}

export default function TADirectoryScreen() {
  const { colors, language } = usePreferences();
  const isUrdu = language === 'ur';
  const copy = COPY[language].exploreTools.taDirectory;
  const styles = createStyles(colors, isUrdu);
  const [query, setQuery] = useState('');

  const filtered = query.length > 1
    ? TAS.filter(ta =>
        ta.name.toLowerCase().includes(query.toLowerCase()) ||
        ta.nameUr.includes(query) ||
        ta.course.toLowerCase().includes(query.toLowerCase()) ||
        ta.courseCode.toLowerCase().includes(query.toLowerCase())
      )
    : TAS;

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

      <View style={styles.searchBar}>
        <Search size={15} color={colors.textMuted} strokeWidth={2} />
        <TextInput
          style={styles.searchInput}
          placeholder={copy.searchPlaceholder}
          placeholderTextColor={colors.textMuted}
          value={query} onChangeText={setQuery}
          autoCorrect={false} returnKeyType="search"
          textAlign={isUrdu ? 'right' : 'left'}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} activeOpacity={0.7}>
            <X size={14} color={colors.textMuted} strokeWidth={2} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Users size={32} color={colors.border} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>{copy.noTAs}</Text>
            <Text style={styles.emptyBody}>{copy.noTAsBody}</Text>
          </View>
        ) : (
          <View style={styles.card}>
            {filtered.map((ta, idx) => (
              <TACard key={ta.email} ta={ta} isLast={idx === filtered.length - 1}
                colorIdx={idx % AVATAR_COLORS.length} colors={colors} isUrdu={isUrdu} />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function TACard({ ta, isLast, colorIdx, colors, isUrdu }: {
  ta: TA; isLast: boolean; colorIdx: number; colors: AppColors; isUrdu: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const styles = createStyles(colors, isUrdu);

  return (
    <TouchableOpacity activeOpacity={0.75} onPress={() => setExpanded(p => !p)}
      style={[styles.taRow, isLast && styles.rowLast]}>
      <View style={[styles.avatar, { backgroundColor: AVATAR_COLORS[colorIdx] }]}>
        <Text style={styles.avatarText}>{initials(ta.name)}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.taTitleRow}>
          <Text style={styles.taName}>{isUrdu ? ta.nameUr : ta.name}</Text>
          <View style={styles.courseTag}>
            <Text style={styles.courseTagText}>{ta.courseCode}</Text>
          </View>
        </View>
        <Text style={styles.taCourse}>{isUrdu ? ta.courseUr : ta.course}</Text>
        {expanded && (
          <View style={styles.taDetails}>
            <View style={styles.taDetailRow}>
              <Clock size={12} color={colors.textMuted} strokeWidth={1.8} />
              <Text style={styles.taDetailText}>
                {isUrdu ? ta.daysUr : ta.days} · {ta.hours}
              </Text>
            </View>
            <View style={styles.taDetailRow}>
              <Users size={12} color={colors.textMuted} strokeWidth={1.8} />
              <Text style={styles.taDetailText}>{isUrdu ? ta.locationUr : ta.location}</Text>
            </View>
            <Text style={[styles.taDetailText, { color: colors.accent, marginTop: 4 }]}>
              {ta.email}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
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
  searchBar: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm,
    marginHorizontal: Spacing.base, marginVertical: Spacing.md,
    paddingHorizontal: Spacing.md, height: 42,
    backgroundColor: colors.surface,
    borderRadius: Radius.md, borderWidth: 1.5, borderColor: colors.border,
  },
  searchInput: { flex: 1, ...Typography.body, color: colors.text },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.base, paddingBottom: Spacing.xxl },
  card: {
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.border, overflow: 'hidden', ...Shadow.card,
  },
  taRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center', marginTop: 2,
  },
  avatarText: { fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' },
  taTitleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm, marginBottom: 3,
  },
  taName: {
    ...Typography.bodyMedium, color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
  },
  taCourse: {
    ...Typography.caption, color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
  },
  courseTag: {
    paddingHorizontal: 7, paddingVertical: 2,
    backgroundColor: colors.primaryMuted, borderRadius: Radius.sm,
  },
  courseTagText: { ...Typography.label, color: colors.primary },
  taDetails: { marginTop: Spacing.sm, gap: 5 },
  taDetailRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: 6,
  },
  taDetailText: {
    ...Typography.caption, color: colors.textSecondary,
    textAlign: isUrdu ? 'right' : 'left',
  },
  empty: { alignItems: 'center', paddingTop: 60, gap: Spacing.md },
  emptyTitle: {
    ...Typography.subheading, color: colors.textSecondary, textAlign: 'center',
  },
  emptyBody: {
    ...Typography.body, color: colors.textMuted, textAlign: 'center',
  },
});