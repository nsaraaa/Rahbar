import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from 'react-native';
import { ArrowLeft, Calendar, Users, ChevronRight, Star } from 'lucide-react-native';
import { router } from 'expo-router';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

const SOCIETIES = [
  { name: 'Developer Student Club', nameUr: 'ڈویلپر اسٹوڈنٹ کلب', tag: 'Tech', tagUr: 'ٹیک', tagColor: '#1A3F6F', tagTint: '#E8EFF7', darkTagTint: '#18324F', memberCount: '120+', description: 'Hackathons, workshops, and coding competitions for CS and SE students.', descriptionUr: 'CS اور SE طلبہ کے لیے ہیکاتھون، ورک شاپس اور کوڈنگ مقابلے۔' },
  { name: 'Debating Society', nameUr: 'مباحثہ سوسائٹی', tag: 'Speaking', tagUr: 'تقریر', tagColor: '#1A7F5A', tagTint: '#E6F4EF', darkTagTint: '#143C31', memberCount: '60+', description: 'Parliamentary debate, public speaking coaching, and national competitions.', descriptionUr: 'پارلیمانی مناظرہ، تقریر کوچنگ، اور قومی مقابلے۔' },
  { name: 'Music Society', nameUr: 'موسیقی سوسائٹی', tag: 'Arts', tagUr: 'فنون', tagColor: '#B45309', tagTint: '#FEF3C7', darkTagTint: '#3B2A13', memberCount: '45+', description: 'Jam sessions, open mics, and the annual showcase — all genres welcome.', descriptionUr: 'جام سیشن، اوپن مائیک اور سالانہ شوکیس — ہر صنف کا خیرمقدم۔' },
  { name: 'ACM Student Chapter', nameUr: 'ACM اسٹوڈنٹ چیپٹر', tag: 'Tech', tagUr: 'ٹیک', tagColor: '#1A3F6F', tagTint: '#E8EFF7', darkTagTint: '#18324F', memberCount: '80+', description: 'Algorithm contests, research talks, and a direct path to ACM-ICPC.', descriptionUr: 'الگورتھم مقابلے، تحقیقی بات چیت، اور ACM-ICPC کا راستہ۔' },
  { name: 'Sports Society', nameUr: 'اسپورٹس سوسائٹی', tag: 'Sports', tagUr: 'کھیل', tagColor: '#0D2B4E', tagTint: '#E8EFF7', darkTagTint: '#18324F', memberCount: '200+', description: 'Football, cricket, badminton, and inter-departmental tournaments.', descriptionUr: 'فٹبال، کرکٹ، بیڈمنٹن، اور بین المحکمہ ٹورنامنٹ۔' },
];

const EVENTS = [
  { title: 'DSC Hack Night', titleUr: 'DSC ہیک نائٹ', society: 'Developer Student Club', societyUr: 'ڈویلپر اسٹوڈنٹ کلب', date: 'May 22', dateUr: 'مئی ۲۲', time: '5:00 PM', location: 'Lab 4', locationUr: 'لیب ۴', tag: 'Tech', tagUr: 'ٹیک', tagColor: '#1A3F6F', tagTint: '#E8EFF7', darkTagTint: '#18324F' },
  { title: 'Debating Open House', titleUr: 'مباحثہ اوپن ہاؤس', society: 'Debating Society', societyUr: 'مباحثہ سوسائٹی', date: 'May 26', dateUr: 'مئی ۲۶', time: '3:00 PM', location: 'Auditorium', locationUr: 'آڈیٹوریم', tag: 'Speaking', tagUr: 'تقریر', tagColor: '#1A7F5A', tagTint: '#E6F4EF', darkTagTint: '#143C31' },
  { title: 'Music Jam Session', titleUr: 'موسیقی جام سیشن', society: 'Music Society', societyUr: 'موسیقی سوسائٹی', date: 'June 1', dateUr: 'جون ۱', time: '6:00 PM', location: 'Cafe courtyard', locationUr: 'کیفے صحن', tag: 'Arts', tagUr: 'فنون', tagColor: '#B45309', tagTint: '#FEF3C7', darkTagTint: '#3B2A13' },
];

export default function SocietiesScreen() {
  const { colors, language } = usePreferences();
  const isUrdu = language === 'ur';
  const copy = COPY[language].exploreTools.societies;
  const isDark = colors.background === '#08111C';
  const styles = createStyles(colors, isUrdu);

  const TABS = [copy.eventsTab, copy.societiesTab];
  const [activeTab, setActiveTab] = useState(TABS[0]);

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

      <View style={styles.tabs}>
        {TABS.map(tab => (
          <TouchableOpacity key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)} activeOpacity={0.7}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {activeTab === TABS[0] ? (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>{copy.thisMonth}</Text>
              {EVENTS.map((event, idx) => {
                const tint = isDark ? event.darkTagTint : event.tagTint;
                return (
                  <TouchableOpacity key={idx} style={styles.eventCard} activeOpacity={0.7}>
                    <View style={[styles.eventDateBadge, { backgroundColor: tint }]}>
                      <Text style={[styles.eventDateText, { color: event.tagColor }]}>
                        {isUrdu ? event.dateUr : event.date}
                      </Text>
                    </View>
                    <View style={{ flex: 1, gap: 4 }}>
                      <View style={styles.eventTitleRow}>
                        <Text style={styles.eventTitle}>{isUrdu ? event.titleUr : event.title}</Text>
                        <View style={[styles.eventTag, { backgroundColor: tint }]}>
                          <Text style={[styles.eventTagText, { color: event.tagColor }]}>
                            {isUrdu ? event.tagUr : event.tag}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.eventSociety}>{isUrdu ? event.societyUr : event.society}</Text>
                      <View style={styles.eventMeta}>
                        <Calendar size={11} color={colors.textMuted} strokeWidth={1.8} />
                        <Text style={styles.eventMetaText}>
                          {event.time} · {isUrdu ? event.locationUr : event.location}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.howToJoin}>
              <Star size={14} color={colors.accent} strokeWidth={2} />
              <View style={{ flex: 1 }}>
                <Text style={styles.howToTitle}>{copy.howToTitle}</Text>
                <Text style={styles.howToDetail}>{copy.howToDetail}</Text>
              </View>
            </View>
          </>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>{SOCIETIES.length} {copy.societiesTab}</Text>
            <View style={styles.card}>
              {SOCIETIES.map((soc, idx) => {
                const tint = isDark ? soc.darkTagTint : soc.tagTint;
                return (
                  <TouchableOpacity key={soc.name} activeOpacity={0.7}
                    style={[styles.socRow, idx === SOCIETIES.length - 1 && styles.rowLast]}>
                    <View style={{ flex: 1, gap: 6 }}>
                      <View style={styles.socTitleRow}>
                        <Text style={styles.socName}>{isUrdu ? soc.nameUr : soc.name}</Text>
                        <View style={[styles.socTag, { backgroundColor: tint }]}>
                          <Text style={[styles.socTagText, { color: soc.tagColor }]}>
                            {isUrdu ? soc.tagUr : soc.tag}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.socDescription}>
                        {isUrdu ? soc.descriptionUr : soc.description}
                      </Text>
                      <View style={styles.socMemberRow}>
                        <Users size={11} color={colors.textMuted} strokeWidth={1.8} />
                        <Text style={styles.socMemberText}>{soc.memberCount} {copy.members}</Text>
                      </View>
                    </View>
                    <ChevronRight size={14} color={colors.textMuted} strokeWidth={2} />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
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
  tabs: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1, borderBottomColor: colors.border,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1, paddingVertical: 8, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
  },
  tabActive: { backgroundColor: colors.primaryMuted },
  tabText: { ...Typography.captionMedium, color: colors.textMuted },
  tabTextActive: { color: colors.primary },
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
  eventCard: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'flex-start', gap: Spacing.md,
    backgroundColor: colors.surface, borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.borderLight,
    padding: Spacing.base, ...Shadow.card,
  },
  eventDateBadge: {
    paddingHorizontal: 10, paddingVertical: 8, borderRadius: Radius.md,
    alignItems: 'center', minWidth: 52,
  },
  eventDateText: { fontSize: 14, fontFamily: 'Inter-Bold', lineHeight: 18, textAlign: 'center' },
  eventTitleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap',
  },
  eventTitle: {
    ...Typography.bodyMedium, color: colors.text, flex: 1,
    textAlign: isUrdu ? 'right' : 'left',
  },
  eventTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  eventTagText: { ...Typography.label },
  eventSociety: {
    ...Typography.caption, color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
  },
  eventMeta: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: 5,
  },
  eventMetaText: {
    ...Typography.caption, color: colors.textMuted,
    textAlign: isUrdu ? 'right' : 'left',
  },
  socRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  rowLast: { borderBottomWidth: 0 },
  socTitleRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap',
  },
  socName: {
    ...Typography.bodyMedium, color: colors.text,
    textAlign: isUrdu ? 'right' : 'left',
  },
  socTag: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radius.sm },
  socTagText: { ...Typography.label },
  socDescription: {
    ...Typography.caption, color: colors.textMuted, lineHeight: 18,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  socMemberRow: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    alignItems: 'center', gap: 4,
  },
  socMemberText: { ...Typography.label, color: colors.textMuted },
  howToJoin: {
    flexDirection: isUrdu ? 'row-reverse' : 'row',
    gap: Spacing.md, padding: Spacing.base,
    backgroundColor: colors.accentLight,
    borderRadius: Radius.lg,
    borderWidth: 1, borderColor: colors.accent + '40',
    alignItems: 'flex-start',
  },
  howToTitle: {
    ...Typography.captionMedium, color: colors.accent, marginBottom: 5,
    textAlign: isUrdu ? 'right' : 'left',
  },
  howToDetail: {
    ...Typography.caption, color: colors.textSecondary, lineHeight: 19,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
});