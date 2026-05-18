export const LightColors = {
  primary: '#0D2B4E',       // Deep navy
  primaryLight: '#1A3F6F',  // Lighter navy
  primaryMuted: '#E8EFF7',  // Navy tint background
  accent: '#1A7F5A',        // Deep teal/green CTA
  accentLight: '#E6F4EF',   // Accent tint
  background: '#F8F9FA',    // Off-white
  surface: '#FFFFFF',       // Card/surface white
  border: '#E2E8F0',        // Subtle border
  borderLight: '#F1F5F9',   // Very light border

  text: '#0D1B2A',          // Near black
  textSecondary: '#4A5568',  // Medium gray
  textMuted: '#8A9BB0',      // Muted gray
  textInverse: '#FFFFFF',

  success: '#1A7F5A',
  warning: '#B45309',
  warningLight: '#FEF3C7',
  error: '#B91C1C',
  errorLight: '#FEE2E2',

  alert: '#D97706',
  alertLight: '#FFFBEB',

  separator: '#E2E8F0',
  overlay: 'rgba(13, 43, 78, 0.5)',
};

export const DarkColors = {
  primary: '#9CC7F1',
  primaryLight: '#6BA7E8',
  primaryMuted: '#18324F',
  accent: '#69D2A5',
  accentLight: '#143C31',
  background: '#08111C',
  surface: '#111C2B',
  border: '#26364A',
  borderLight: '#1A2838',

  text: '#F5F7FA',
  textSecondary: '#C2CEDC',
  textMuted: '#8798AD',
  textInverse: '#07111F',

  success: '#69D2A5',
  warning: '#F4B45F',
  warningLight: '#3B2A13',
  error: '#FCA5A5',
  errorLight: '#3D171B',

  alert: '#F4B45F',
  alertLight: '#2D220F',

  separator: '#26364A',
  overlay: 'rgba(0, 0, 0, 0.55)',
};

export type AppColors = typeof LightColors;

export const Colors = LightColors;

export const Typography = {
  title: { fontSize: 24, fontFamily: 'Inter-Bold', lineHeight: 29 },
  heading: { fontSize: 18, fontFamily: 'Inter-SemiBold', lineHeight: 22 },
  subheading: { fontSize: 16, fontFamily: 'Inter-SemiBold', lineHeight: 19 },
  body: { fontSize: 15, fontFamily: 'Inter-Regular', lineHeight: 22 },
  bodyMedium: { fontSize: 15, fontFamily: 'Inter-Medium', lineHeight: 22 },
  caption: { fontSize: 13, fontFamily: 'Inter-Regular', lineHeight: 18 },
  captionMedium: { fontSize: 13, fontFamily: 'Inter-Medium', lineHeight: 18 },
  label: { fontSize: 12, fontFamily: 'Inter-Medium', lineHeight: 16 },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const Radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 50,
};

export const Shadow = {
  card: {
    shadowColor: '#0D2B4E',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
};
