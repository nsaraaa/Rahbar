import { Redirect, Tabs } from 'expo-router';
import { House, Compass, Search, SquarePlus as PlusSquare, User } from 'lucide-react-native';
import { AppColors, Typography } from '@/constants/theme';
import { StyleSheet } from 'react-native';
import { useOnboardingData } from '@/store/onboarding';
import { usePreferences } from '@/store/preferences';
import { COPY } from '@/constants/i18n';

export default function TabLayout() {
  const { data, ready } = useOnboardingData();
  const { colors, language } = usePreferences();
  const copy = COPY[language].tabs;
  const styles = createStyles(colors);

  if (!ready) {
    return null;
  }

  if (!data.completed || !data.hasSeenSplash) {
    return <Redirect href="/onboarding/splash" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: copy.home,
          tabBarIcon: ({ color, size }) => <House size={size - 2} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: copy.explore,
          tabBarIcon: ({ color, size }) => <Compass size={size - 2} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: copy.search,
          tabBarIcon: ({ color, size }) => <Search size={size - 2} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="contribute"
        options={{
          title: copy.contribute,
          tabBarIcon: ({ color, size }) => <PlusSquare size={size - 2} color={color} strokeWidth={2} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: copy.profile,
          tabBarIcon: ({ color, size }) => <User size={size - 2} color={color} strokeWidth={2} />,
        }}
      />
    </Tabs>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
  },
  tabItem: {
    gap: 2,
  },
});
