export const COLORS = {
  // ─── Brand ───────────────────────────────────────────────
  primary: '#6C63FF',
  primaryLight: '#A29BFE',
  primaryDark: '#4834D4',

  secondary: '#FF6584',
  accent: '#43B89C',

  // ─── Neutrals ─────────────────────────────────────────────
  white: '#FFFFFF',
  black: '#0D0D0D',

  gray100: '#F8F8FF',
  gray200: '#EDEDFF',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',

  // ─── Semantic ─────────────────────────────────────────────
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // ─── Background ───────────────────────────────────────────
  background: '#F5F4FF',
  surface: '#FFFFFF',
  surfaceDark: '#F0EEFF',

  // ─── Border ───────────────────────────────────────────────
  border: '#E5E3FF',
  borderFocused: '#6C63FF',
} as const;

export const FONTS = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 36,
} as const;
