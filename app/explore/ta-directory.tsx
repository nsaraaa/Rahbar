import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Platform,
} from 'react-native';
import { ArrowLeft, Search, Clock, Users, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

type TA = {
  name: string;
  course: string;
  courseCode: string;
  days: string;
  hours: string;
  location: string;
  email: string;
};

const TAS: TA[] = [
  { name: 'Hira Baig', course: 'Data Structures', courseCode: 'CS-211', days: 'Mon, Wed', hours: '11 AM – 1 PM', location: 'Lab Corridor, Room L3', email: 'hira.ta@nu.edu.pk' },
  { name: 'Usman Raza', course: 'Discrete Mathematics', courseCode: 'MT-201', days: 'Tue, Thu', hours: '2 PM – 4 PM', location: 'Math Block, Room 204', email: 'usman.ta@nu.edu.pk' },
  { name: 'Zara Siddiqui', course: 'OOP', courseCode: 'CS-202', days: 'Mon, Fri', hours: '9 AM – 11 AM', location: 'Lab Corridor, Room L1', email: 'zara.ta@nu.edu.pk' },
  { name: 'Bilal Ahmed', course: 'Database Systems', courseCode: 'CS-310', days: 'Wed', hours: '3 PM – 5 PM', location: 'CS Office Annex', email: 'bilal.ta@nu.edu.pk' },
  { name: 'Fatima Noor', course: 'Computer Networks', courseCode: 'CS-331', days: 'Tue', hours: '10 AM – 12 PM', location: 'Lab Corridor, Room L5', email: 'fatima.ta@nu.edu.pk' },
  { name: 'Hamza Sheikh', course: 'Linear Algebra', courseCode: 'MT-102', days: 'Thu, Fri', hours: '1 PM – 3 PM', location: 'Math Block, Room 101', email: 'hamza.ta@nu.edu.pk' },
];

function initials(name: string) {
  return name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);
}

const AVATAR_COLORS = ['#1A3F6F', '#1A7F5A', '#B45309', '#0D2B4E'];

export default function TADirectoryScreen() {
  const [query, setQuery] = useState('');

  const filtered = query.length > 1
    ? TAS.filter(ta =>
        ta.name.toLowerCase().includes(query.toLowerCase()) ||
        ta.course.toLowerCase().includes(query.toLowerCase()) ||
        ta.courseCode.toLowerCase().includes(query.toLowerCase())
      )
    : TAS;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>TA Directory</Text>
          <Text style={styles.headerSub}>Office hours & course support</Text>
        </View>
      </View>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Search size={15} color={Colors.textMuted} strokeWidth={2} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or course..."
          placeholderTextColor={Colors.textMuted}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} activeOpacity={0.7}>
            <X size={14} color={Colors.textMuted} strokeWidth={2} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Users size={32} color={Colors.border} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>No TAs found</Text>
            <Text style={styles.emptyBody}>Try a different name or course.</Text>
          </View>
        ) : (
          <View style={styles.card}>
            {filtered.map((ta, idx) => (
              <TACard
                key={ta.email}
                ta={ta}
                isLast={idx === filtered.length - 1}
                colorIdx={idx % AVATAR_COLORS.length}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function TACard({ ta, isLast, colorIdx }: { ta: TA; isLast: boolean; colorIdx: number }) {
  const [expanded, setExpanded] = useState(false);
  const avatarColor = AVATAR_COLORS[colorIdx];

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={() => setExpanded(p => !p)}
      style={[styles.taRow, isLast && styles.rowLast]}
    >
      <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
        <Text style={styles.avatarText}>{initials(ta.name)}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.taTitleRow}>
          <Text style={styles.taName}>{ta.name}</Text>
          <View style={styles.courseTag}>
            <Text style={styles.courseTagText}>{ta.courseCode}</Text>
          </View>
        </View>
        <Text style={styles.taCourse}>{ta.course}</Text>

        {expanded && (
          <View style={styles.taDetails}>
            <View style={styles.taDetailRow}>
              <Clock size={12} color={Colors.textMuted} strokeWidth={1.8} />
              <Text style={styles.taDetailText}>{ta.days} · {ta.hours}</Text>
            </View>
            <View style={styles.taDetailRow}>
              <Users size={12} color={Colors.textMuted} strokeWidth={1.8} />
              <Text style={styles.taDetailText}>{ta.location}</Text>
            </View>
            <Text style={[styles.taDetailText, { color: Colors.accent, marginTop: 4 }]}>
              {ta.email}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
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
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    marginHorizontal: Spacing.base, marginVertical: Spacing.md,
    paddingHorizontal: Spacing.md, height: 42,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md, borderWidth: 1.5, borderColor: Colors.border,
  },
  searchInput: {
    flex: 1, ...Typography.body, color: Colors.text,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.base, paddingBottom: Spacing.xxl },
  card: {
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.card,
  },
  taRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
    marginTop: 2,
  },
  avatarText: { fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#FFFFFF' },
  taTitleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: 3 },
  taName: { ...Typography.bodyMedium, color: Colors.text },
  taCourse: { ...Typography.caption, color: Colors.textMuted },
  courseTag: {
    paddingHorizontal: 7, paddingVertical: 2,
    backgroundColor: Colors.primaryMuted, borderRadius: Radius.sm,
  },
  courseTagText: { ...Typography.label, color: Colors.primary },
  taDetails: { marginTop: Spacing.sm, gap: 5 },
  taDetailRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  taDetailText: { ...Typography.caption, color: Colors.textSecondary },
  empty: {
    alignItems: 'center', paddingTop: 60, gap: Spacing.md,
  },
  emptyTitle: { ...Typography.subheading, color: Colors.textSecondary },
  emptyBody: { ...Typography.body, color: Colors.textMuted },
});