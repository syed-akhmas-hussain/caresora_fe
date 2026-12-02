export const Colors = {
  primary: '#0D9488',
  primaryDark: '#0F766E',
  primaryLight: '#CCFBF1',
  primaryMuted: '#F0FDFA',
  secondary: '#0F172A',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  card: '#FFFFFF',

  text: {
    primary: '#0F172A',
    secondary: '#475569',
    tertiary: '#94A3B8',
    disabled: '#CBD5E1',
    inverse: '#FFFFFF',
  },

  border: {
    light: '#F1F5F9',
    default: '#E2E8F0',
    strong: '#CBD5E1',
    focus: '#0D9488',
    error: '#E11D48',
  },

  status: {
    success: '#22C55E',
    warning: '#FFFBEB',
    error: '#EF4444',
    info: '#3B82F6',
    neutral: '#64748B',
  },

  toastTint: {
    success: '#22C55E1A',
    warning: '#F59E0B1A',
    error: '#EF44441A',
    info: '#3B82F61A',
    neutral: '#64748B1A',
  },

  badge: {
    primary: {
      background: '#CCFBF1',
      text: '#0F766E',
      border: '#99F6E4',
    },
    success: {
      background: '#ECFDF5',
      text: '#047857',
      border: '#A7F3D0',
    },
    warning: {
      background: '#FFFBEB',
      text: '#B45309',
      border: '#FCD34D',
    },
    error: {
      background: '#FFF1F2',
      text: '#BE123C',
      border: '#FECDD3',
    },
    info: {
      background: '#EFF6FF',
      text: '#1D4ED8',
      border: '#BFDBFE',
    },
    neutral: {
      background: '#F1F5F9',
      text: '#334155',
      border: '#E2E8F0',
    },
  },

  chip: {
    active: {
      background: '#0D9488',
      text: '#FFFFFF',
      border: 'transparent',
    },
    inactive: {
      background: '#CCFBF1',
      text: '#0F766E',
      border: 'transparent',
    },
    outline: {
      background: '#FFFFFF',
      text: '#0F766E',
      border: '#99F6E4',
    },
    disabled: {
      background: '#F1F5F9',
      text: '#94A3B8',
      border: '#E2E8F0',
    },
  },

  chart: ['#0D9488', '#3B82F6', '#F59E0B', '#E11D48', '#64748B'],

  divider: '#E2E8F0',
  disabled: '#F1F5F9',
  placeholder: '#94A3B8',
  icon: '#0F172A',
  iconSecondary: '#64748B',
  link: '#0D9488',
  overlay: '#0F172A80',
  inputBackground: '#F1F5F9',
  skeleton: '#E2E8F0',
  inverseBackground: '#0F172A',
  gray: '#94A3B8',
  splashGradient: ['#0D9488', '#0F766E'],
  transparent: 'transparent',
} as const;

export type AppColors = typeof Colors;
