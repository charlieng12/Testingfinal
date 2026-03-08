export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  ms: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 56,
};

export const layout = {
  screenPaddingHorizontal: spacing.md,
  screenPaddingVertical: spacing.lg,
  cardPadding: spacing.md,
  cardGap: spacing.md,
  sectionGap: spacing.lg,
  buttonPaddingVertical: spacing.ms,
  buttonPaddingHorizontal: spacing.xl,
  tabBarHeight: 64,
};

export const borderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  full: 999,
};

export const sizes = {
  avatarSmall: 32,
  avatarMedium: 48,
  avatarLarge: 64,

  iconSmall: 16,
  iconMedium: 20,
  iconLarge: 28,

  buttonHeight: 52,
  buttonHeightSmall: 40,
  buttonHeightLarge: 60,

  inputHeight: 52,

  hitRateCircleSmall: 48,
  hitRateCircleMedium: 64,
  hitRateCircleLarge: 80,
};

// Touch hit areas for accessibility
export const hitArea = {
  small: { top: 8, bottom: 8, left: 8, right: 8 },
  medium: { top: 12, bottom: 12, left: 12, right: 12 },
  large: { top: 16, bottom: 16, left: 16, right: 16 },
};

export default { spacing, layout, borderRadius, sizes, hitArea }; 