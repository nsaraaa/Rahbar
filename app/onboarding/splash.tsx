import { useEffect, useRef } from 'react';
import { Animated, Easing, View, Text, StyleSheet, Platform } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { type AppColors, Spacing, Radius } from '@/constants/theme';
import { markSplashSeen, useOnboardingData } from '@/store/onboarding';
import { usePreferences } from '@/store/preferences';

export default function SplashScreen() {
  const { data, ready } = useOnboardingData();
  const { colors, theme } = usePreferences();
  const styles = createStyles(colors);
  const bloom = useRef(new Animated.Value(0)).current;
  const mark = useRef(new Animated.Value(0)).current;
  const content = useRef(new Animated.Value(0)).current;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!ready) return undefined;

    Animated.sequence([
      Animated.parallel([
        Animated.timing(bloom, {
          toValue: 1,
          duration: 720,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(mark, {
          toValue: 1,
          duration: 820,
          easing: Easing.out(Easing.back(1.15)),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(content, {
          toValue: 1,
          duration: 560,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 1,
          duration: 980,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: false,
        }),
      ]),
    ]).start();

    const timer = setTimeout(() => {
      markSplashSeen();
      router.replace(data.completed ? '/(tabs)' : '/onboarding/university');
    }, 2300);
    return () => clearTimeout(timer);
  }, [bloom, content, data.completed, mark, progress, ready]);

  const bloomScale = bloom.interpolate({
    inputRange: [0, 1],
    outputRange: [0.65, 1],
  });
  const bloomOpacity = bloom.interpolate({
    inputRange: [0, 0.65, 1],
    outputRange: [0, 0.34, 0.18],
  });
  const markScale = mark.interpolate({
    inputRange: [0, 1],
    outputRange: [0.72, 1],
  });
  const markTranslate = mark.interpolate({
    inputRange: [0, 1],
    outputRange: [18, 0],
  });
  const contentTranslate = content.interpolate({
    inputRange: [0, 1],
    outputRange: [14, 0],
  });
  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['10%', '100%'],
  });

  return (
    <LinearGradient
      colors={theme === 'dark' ? ['#07111F', '#0D2238', '#10382F'] : ['#0B2847', '#0D2B4E', '#135247']}
      start={{ x: 0.15, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.glow,
          { opacity: bloomOpacity, transform: [{ scale: bloomScale }] },
        ]}
      />
      <Animated.View
        style={[
          styles.glowSmall,
          { opacity: bloomOpacity, transform: [{ scale: bloomScale }] },
        ]}
      />

      <View style={styles.centerpiece}>
        <Animated.View
          style={[
            styles.markWrap,
            {
              opacity: mark,
              transform: [{ translateY: markTranslate }, { scale: markScale }],
            },
          ]}
        >
          <View style={styles.mark}>
            <View style={styles.logoSpine} />
            <View style={styles.logoLeafLeft} />
            <View style={styles.logoLeafRight} />
            <View style={styles.logoDot} />
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.wordmark,
            { opacity: content, transform: [{ translateY: contentTranslate }] },
          ]}
        >
          <Text style={styles.urduName}>رہبر</Text>
        </Animated.View>
      </View>

      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
      </View>
    </LinearGradient>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    paddingHorizontal: Spacing.xl,
  },
  glow: {
    position: 'absolute',
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colors.accent,
    top: -70,
    right: -110,
  },
  glowSmall: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#FFFFFF',
    bottom: -74,
    left: -92,
  },
  centerpiece: {
    alignItems: 'center',
    gap: Spacing.xl,
  },
  markWrap: {
    width: 118,
    height: 118,
    borderRadius: 34,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  mark: {
    width: 88,
    height: 88,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.18,
    shadowRadius: 22,
    elevation: 8,
  },
  logoSpine: {
    position: 'absolute',
    width: 4,
    height: 44,
    borderRadius: 2,
    backgroundColor: colors.accent,
    bottom: 21,
  },
  logoLeafLeft: {
    position: 'absolute',
    width: 30,
    height: 48,
    borderRadius: 18,
    borderTopRightRadius: 6,
    backgroundColor: colors.primary,
    left: 20,
    top: 21,
    transform: [{ rotate: '-18deg' }],
  },
  logoLeafRight: {
    position: 'absolute',
    width: 30,
    height: 48,
    borderRadius: 18,
    borderTopLeftRadius: 6,
    backgroundColor: colors.accent,
    right: 20,
    top: 21,
    transform: [{ rotate: '18deg' }],
  },
  logoDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    top: 16,
    backgroundColor: colors.warning,
  },
  wordmark: {
    alignItems: 'center',
  },
  urduName: {
    fontSize: 64,
    color: '#FFFFFF',
    lineHeight: 86,
    fontFamily: Platform.select({
      ios: 'Geeza Pro',
      android: 'sans-serif',
      web: 'Noto Nastaliq Urdu, Noto Naskh Arabic, serif',
      default: undefined,
    }),
    fontWeight: '700',
    writingDirection: 'rtl',
    textAlign: 'center',
  },
  progressTrack: {
    position: 'absolute',
    bottom: 58,
    width: 132,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.18)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: colors.accent,
  },
});
