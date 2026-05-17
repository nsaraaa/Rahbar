import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { ArrowLeft, Calendar, Users, ChevronRight, Star } from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';

type Society = {
  name: string;
  tag: string;
  tagColor: string;
  tagTint: string;
  memberCount: string;
  description: string;
};

type SocietyEvent = {
  title: string;
  society: string;
  date: string;
  time: string;
  location: string;
  tag: string;
  tagColor: string;
  tagTint: string;
};

const SOCIETIES: Society[] = [
  { name: 'Developer Student Club', tag: 'Tech', tagColor: '#1A3F6F', tagTint: '#E8EFF7', memberCount: '120+', description: 'Hackathons, workshops, and coding competitions for CS and SE students.' },
  { name: 'Debating Society', tag: 'Speaking', tagColor: '#1A7F5A', tagTint: '#E6F4EF', memberCount: '60+', description: 'Parliamentary debate, public speaking coaching, and national competitions.' },
  { name: 'Music Society', tag: 'Arts', tagColor: '#B45309', tagTint: '#FEF3C7', memberCount: '45+', description: 'Jam sessions, open mics, and the annual showcase — all genres welcome.' },
  { name: 'ACM Student Chapter', tag: 'Tech', tagColor: '#1A3F6F', tagTint: '#E8EFF7', memberCount: '80+', description: 'Algorithm contests, research talks, and a direct path to ACM-ICPC.' },
  { name: 'Sports Society', tag: 'Sports', tagColor: '#0D2B4E', tagTint: '#E8EFF7', memberCount: '200+', description: 'Football, cricket, badminton, and inter-departmental tournaments.' },
];

const EVENTS: SocietyEvent[] = [
  { title: 'DSC Hack Night', society: 'Developer Student Club', date: 'May 22', time: '5:00 PM', location: 'Lab 4', tag: 'Tech', tagColor: '#1A3F6F', tagTint: '#E8EFF7' },
  { title: 'Debating Open House', society: 'Debating Society', date: 'May 26', time: '3:00 PM', location: 'Auditorium', tag: 'Speaking', tagColor: '#1A7F5A', tagTint: '#E6F4EF' },
  { title: 'Music Jam Session', society: 'Music Society', date: 'June 1', time: '6:00 PM', location: 'Cafe courtyard', tag: 'Arts', tagColor: '#B45309', tagTint: '#FEF3C7' },
];

const TABS = ['Upcoming Events', 'All Societies'] as const;
type Tab = typeof TABS[number];

export default function SocietiesScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('Upcoming Events');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Societies & Clubs</Text>
          <Text style={styles.headerSub}>Get involved in campus life</Text>
        </View>
      </View>

      {/* Tab bar */}
      <View style={styles.tabs}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'Upcoming Events' ? (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>This month</Text>
              {EVENTS.map((event, idx) => (
                <EventCard key={idx} event={event} />
              ))}
            </View>
            <View style={styles.howToJoin}>
              <Star size={14} color={Colors.accent} strokeWidth={2} />
              <View style={{ flex: 1 }}>
                <Text style={styles.howToTitle}>Interested in joining a society?</Text>
                <Text style={styles.howToDetail}>
                  Most societies recruit at the start of each semester. Attend an open event first — it's the easiest way in without committing straight away.
                </Text>
              </View>
            </View>
          </>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>{SOCIETIES.length} active societies</Text>
            <View style={styles.card}>
              {SOCIETIES.map((soc, idx) => (
                <TouchableOpacity
                  key={soc.name}
                  style={[styles.socRow, idx === SOCIETIES.length - 1 && styles.rowLast]}
                  activeOpacity={0.7}
                >
                  <View style={{ flex: 1, gap: 6 }}>
                    <View style={styles.socTitleRow}>
                      <Text style={styles.socName}>{soc.name}</Text>
                      <View style={[styles.socTag, { backgroundColor: soc.tagTint }]}>
                        <Text style={[styles.socTagText, { color: soc.tagColor }]}>{soc.tag}</Text>
                      </View>
                    </View>
                    <Text style={styles.socDescription}>{soc.description}</Text>
                    <View style={styles.socMemberRow}>
                      <Users size={11} color={Colors.textMuted} strokeWidth={1.8} />
                      <Text style={styles.socMemberText}>{soc.memberCount} members</Text>
                    </View>
                  </View>
                  <ChevronRight size={14} color={Colors.textMuted} strokeWidth={2} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function EventCard({ event }: { event: SocietyEvent }) {
  return (
    <TouchableOpacity style={styles.eventCard} activeOpacity={0.7}>
      <View style={[styles.eventDateBadge, { backgroundColor: event.tagTint }]}>
        <Text style={[styles.eventDateText, { color: event.tagColor }]}>{event.date}</Text>
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <View style={styles.eventTitleRow}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <View style={[styles.eventTag, { backgroundColor: event.tagTint }]}>
            <Text style={[styles.eventTagText, { color: event.tagColor }]}>{event.tag}</Text>
          </View>
        </View>
        <Text style={styles.eventSociety}>{event.society}</Text>
        <View style={styles.eventMeta}>
          <Calendar size={11} color={Colors.textMuted} strokeWidth={1.8} />
          <Text style={styles.eventMetaText}>{event.time} · {event.location}</Text>
        </View>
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

  tabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1, paddingVertical: 8, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
  },
  tabActive: { backgroundColor: Colors.primaryMuted },
  tabText: { ...Typography.captionMedium, color: Colors.textMuted },
  tabTextActive: { color: Colors.primary },

  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.base, paddingBottom: Spacing.xxl, gap: Spacing.xl },
  section: { gap: Spacing.sm },
  sectionLabel: { ...Typography.subheading, color: Colors.text },

  card: {
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.border, overflow: 'hidden', ...Shadow.card,
  },

  // Events
  eventCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    backgroundColor: Colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: Colors.borderLight,
    padding: Spacing.base, ...Shadow.card,
  },
  eventDateBadge: {
    paddingHorizontal: 10, paddingVertical: 8, borderRadius: Radius.md, alignItems: 'center',
    minWidth: 48,
  },
  eventDateText: { fontSize: 14, fontFamily: 'Inter-Bold', lineHeight: 18 },
  eventTitleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
  eventTitle: { ...Typography.bodyMedium, color: Colors.text, flex: 1 },
  eventTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  eventTagText: { ...Typography.label },
  eventSociety: { ...Typography.caption, color: Colors.textMuted },
  eventMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  eventMetaText: { ...Typography.caption, color: Colors.textMuted },

  // Societies list
  socRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  socTitleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
  socName: { ...Typography.bodyMedium, color: Colors.text },
  socTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  socTagText: { ...Typography.label },
  socDescription: { ...Typography.caption, color: Colors.textMuted, lineHeight: 18 },
  socMemberRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  socMemberText: { ...Typography.label, color: Colors.textMuted },

  // How to join
  howToJoin: {
    flexDirection: 'row', gap: Spacing.md, padding: Spacing.base,
    backgroundColor: '#E6F4EF', borderRadius: Radius.lg,
    borderWidth: 1, borderColor: '#B2DFCF', alignItems: 'flex-start',
  },
  howToTitle: { ...Typography.captionMedium, color: Colors.accent, marginBottom: 5 },
  howToDetail: { ...Typography.caption, color: Colors.textSecondary, lineHeight: 19 },
});