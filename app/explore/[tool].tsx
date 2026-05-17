import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { Colors, Typography, Spacing, Radius } from '@/constants/theme';
import { getToolById } from '@/constants/tools';

// Import all tool screens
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
  const toolId = Array.isArray(tool) ? tool[0] : tool;
  const Screen = toolId ? TOOL_SCREENS[toolId] : null;

  if (!Screen) {
    const meta = toolId ? getToolById(toolId) : null;
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
            <ArrowLeft size={20} color={Colors.text} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Tool not found</Text>
        </View>
        <View style={styles.errorBody}>
          <Text style={styles.errorText}>
            The tool "{toolId}" doesn't exist yet.
          </Text>
          <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7} style={styles.errorBtn}>
            <Text style={styles.errorBtnText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return <Screen />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: Spacing.base,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: Colors.text,
  },
  errorBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xl,
    padding: Spacing.xl,
  },
  errorText: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  errorBtn: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.primaryMuted,
    borderRadius: Radius.md,
  },
  errorBtnText: {
    ...Typography.captionMedium,
    color: Colors.primary,
  },
});