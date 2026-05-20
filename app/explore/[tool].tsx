import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { Typography, Spacing, Radius } from '@/constants/theme';
import { usePreferences } from '@/store/preferences';

import GPACalcScreen from '@/app/explore/gpa-calc';
import RegistrationScreen from '@/app/explore/registration';
import FeePortalScreen from '@/app/explore/fee-portal';
import TADirectoryScreen from '@/app/explore/ta-directory';
import ExamScheduleScreen from '@/app/explore/exam-schedule';
import SocietiesScreen from '@/app/explore/societies';

const TOOL_SCREENS: Record<string, React.ComponentType> = {
  'gpa-calc': GPACalcScreen,
  'registration': RegistrationScreen,
  'fee-portal': FeePortalScreen,
  'ta-directory': TADirectoryScreen,
  'exam-schedule': ExamScheduleScreen,
  'societies': SocietiesScreen,
};

export default function ToolScreen() {
  const { tool } = useLocalSearchParams<{ tool: string }>();
  const { colors } = usePreferences();
  const toolId = Array.isArray(tool) ? tool[0] : tool;
  const Screen = toolId ? TOOL_SCREENS[toolId] : null;

  if (!Screen) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <TouchableOpacity
            style={[styles.backBtn, { backgroundColor: colors.background }]}
            onPress={() => router.back()} activeOpacity={0.7}>
            <ArrowLeft size={20} color={colors.text} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Tool not found</Text>
        </View>
        <View style={styles.errorBody}>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>
            The tool "{toolId}" doesn't exist yet.
          </Text>
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}
            style={[styles.errorBtn, { backgroundColor: colors.primaryMuted }]}>
            <Text style={[styles.errorBtnText, { color: colors.primary }]}>Go back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return <Screen />;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.base,
    borderBottomWidth: 1,
    gap: Spacing.md,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontFamily: 'Inter-SemiBold' },
  errorBody: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    gap: Spacing.xl, padding: Spacing.xl,
  },
  errorText: { ...Typography.body, textAlign: 'center' },
  errorBtn: {
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderRadius: Radius.md,
  },
  errorBtnText: { ...Typography.captionMedium },
});