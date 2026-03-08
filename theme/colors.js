const colors = {
  // Backgrounds
  background: '#020617',              // main app bg (very dark navy)
  backgroundSecondary: '#020814',     // cards background
  backgroundElevated: '#03091C',      // elevated surfaces
  backgroundTertiary: '#071021',      // panels / inner blocks

  // Primary / Accent (blue + gold)
  primary: '#2563EB',                 // blue accent
  primaryDark: '#1D4ED8',
  primaryLight: '#60A5FA',

  secondary: '#FACC15',               // gold accent
  secondaryDark: '#D97706',
  secondaryLight: '#FDE68A',

  blue: '#2563EB',
  purple: '#6366F1',

  // Status
  success: '#22C55E',
  warning: '#FACC15',
  error: '#EF4444',

  successBg: 'rgba(34,197,94,0.16)',
  warningBg: 'rgba(250,204,21,0.16)',
  errorBg: 'rgba(239,68,68,0.16)',

  // Text
  textPrimary: '#F9FAFB',
  textSecondary: '#E5E7EB',
  textMuted: '#9CA3AF',
  textDisabled: '#6B7280',
  textInverse: '#020617',

  // Borders
  border: '#111827',
  borderLight: '#1F2937',

  // Hit Rate Colors
  hitRateExcellent: '#22C55E',
  hitRateExcellentBg: 'rgba(34,197,94,0.16)',
  hitRateGood: '#FACC15',
  hitRateGoodBg: 'rgba(250,204,21,0.16)',
  hitRateAverage: '#FB923C',
  hitRateAverageBg: 'rgba(251,146,60,0.16)',
  hitRatePoor: '#EF4444',
  hitRatePoorBg: 'rgba(239,68,68,0.16)',

  // Charts
  chartHit: '#22C55E',
  chartMiss: '#EF4444',
  chartLine: '#60A5FA',
  chartBackground: '#020617',
  chartGrid: 'rgba(148, 163, 184, 0.2)',

  // Sports
  sports: {
    nba: '#2563EB',
    nfl: '#22C55E',
    mlb: '#EF4444',
    nhl: '#A855F7',
  },

  // Glass
  glass: {
    background: 'rgba(15, 23, 42, 0.88)',
    border: 'rgba(148, 163, 184, 0.28)',
    highlight: 'rgba(255, 255, 255, 0.06)',
    shadow: 'rgba(0, 0, 0, 0.7)',
  },

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.55)',

  skeleton: '#111827',
  skeletonHighlight: '#1F2937',

  gradients: {
    // Strong Purple/Black Gradient for Onboarding & App
    appBackground: ['#020617', '#02091F', '#000000'],
    onboardingOverlay: ['transparent', 'rgba(2,6,23,0.1)', '#020617', '#020617'],
    primary: ['#4C1D95', '#2563EB'], // Purple to Blue button
    card: ['#09051A', '#020617'],
    bottomBar: ['rgba(3,7,18,0.98)', 'rgba(2,6,23,0.98)'],
    parlay: ['#1D4ED8', '#4F46E5'],
  },
};

export default colors;