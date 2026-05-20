import { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions,
  NativeScrollEvent, NativeSyntheticEvent,
} from 'react-native';
import { router } from 'expo-router';
import { Bell, ChevronRight, Search, Users } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { type AppColors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { setOnboardingData } from '@/store/onboarding';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PANELS = [
  {
    Icon: Search,
  },
  {
    Icon: Bell,
  },
  {
    Icon: Users,
  },
];

export default function WalkthroughScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const { colors, language, theme } = usePreferences();
  const copy = COPY[language].onboarding;
  const isUrdu = language === 'ur';
  const styles = createStyles(colors, isUrdu);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveIndex(idx);
  };

  const handleGetStarted = () => {
    setOnboardingData({ completed: true });
    router.replace('/(tabs)');
  };

  const isLast = activeIndex === PANELS.length - 1;

  const goNext = () => {
    if (isLast) {
      handleGetStarted();
    } else {
      scrollRef.current?.scrollTo({ x: (activeIndex + 1) * SCREEN_WIDTH, animated: true });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.step}>{copy.step.replace('{current}', '4').replace('{total}', '4')}</Text>
        <View style={styles.headerProgress}>
          <View style={[styles.headerProgressFill, { width: `${((activeIndex + 1) / PANELS.length) * 100}%` }]} />
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={styles.slider}
      >
        {PANELS.map((panel, idx) => (
          <View key={idx} style={[styles.panel, { width: SCREEN_WIDTH }]}>
            <LinearGradient
              colors={theme === 'dark'
                ? [colors.surface, idx === 1 ? colors.accentLight : colors.primaryMuted]
                : [idx === 1 ? '#E6F4EF' : '#E8EFF7', colors.surface]}
              style={styles.visual}
            >
              <View style={styles.visualAccent} />
              <View style={styles.iconWrap}>
                <panel.Icon size={34} color={colors.accent} strokeWidth={1.6} />
              </View>
              <View style={styles.previewStack}>
                <View style={[styles.previewLine, styles.previewLineWide]} />
                <View style={styles.previewLine} />
                <View style={[styles.previewLine, styles.previewLineShort]} />
              </View>
            </LinearGradient>
            <View style={styles.copy}>
              <Text style={styles.eyebrow}>{copy.walkthroughPanels[idx].eyebrow}</Text>
              <Text style={styles.panelTitle}>{copy.walkthroughPanels[idx].title}</Text>
              <Text style={styles.panelBody}>{copy.walkthroughPanels[idx].body}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {PANELS.map((_, idx) => (
            <View
              key={idx}
              style={[styles.dot, idx === activeIndex && styles.dotActive]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.continueBtn}
          onPress={goNext}
          activeOpacity={0.85}
        >
          <Text style={styles.continueBtnText}>
            {isLast ? copy.getStarted : copy.next}
          </Text>
          <ChevronRight size={18} color={colors.textInverse} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors, isUrdu: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: Spacing.base,
    paddingTop: 64,
    paddingBottom: Spacing.base,
    gap: Spacing.md,
  },
  step: {
    ...Typography.label,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  headerProgress: {
    height: 5,
    borderRadius: Radius.pill,
    backgroundColor: colors.borderLight,
    overflow: 'hidden',
  },
  headerProgressFill: {
    height: '100%',
    borderRadius: Radius.pill,
    backgroundColor: colors.primary,
  },
  slider: {
    flex: 1,
  },
  panel: {
    paddingHorizontal: Spacing.base,
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingBottom: 52,
  },
  visual: {
    height: 220,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    overflow: 'hidden',
    ...Shadow.card,
  },
  visualAccent: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(26,127,90,0.13)',
    top: -28,
    right: -18,
  },
  iconWrap: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...Shadow.card,
  },
  previewStack: {
    position: 'absolute',
    bottom: 24,
    left: 30,
    right: 30,
    gap: Spacing.sm,
  },
  previewLine: {
    height: 8,
    width: '72%',
    alignSelf: 'flex-end',
    borderRadius: Radius.pill,
    backgroundColor: colors.border,
  },
  previewLineWide: {
    width: '92%',
  },
  previewLineShort: {
    width: '48%',
  },
  copy: {
    alignItems: isUrdu ? 'flex-end' : 'flex-start',
  },
  eyebrow: {
    ...Typography.captionMedium,
    color: colors.accent,
    marginBottom: Spacing.sm,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  panelTitle: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    lineHeight: 38,
    marginBottom: Spacing.base,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  panelBody: {
    ...Typography.body,
    color: colors.textSecondary,
    lineHeight: 26,
    textAlign: isUrdu ? 'right' : 'left',
    writingDirection: isUrdu ? 'rtl' : 'ltr',
  },
  footer: {
    paddingHorizontal: Spacing.base,
    paddingBottom: 40,
    paddingTop: Spacing.base,
    gap: Spacing.lg,
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 20,
    backgroundColor: colors.primary,
  },
  continueBtn: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: Radius.md,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  continueBtnText: {
    ...Typography.subheading,
    color: colors.textInverse,
  },
});
