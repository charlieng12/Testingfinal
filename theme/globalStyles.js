import { StyleSheet, Platform, StatusBar } from 'react-native';
import colors from './colors';
import { spacing, layout, borderRadius, sizes } from './spacing';
import typography from './typography';
import shadows from './shadows';

const globalStyles = StyleSheet.create({
  // Screens
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeScreen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  screenContent: {
    flex: 1,
    paddingHorizontal: layout.screenPaddingHorizontal,
  },

  // Base card
  card: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: layout.cardPadding,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.softCard,
  },

  glassCard: {
    backgroundColor: colors.glass.background,
    borderRadius: borderRadius.lg,
    padding: layout.cardPadding,
    borderWidth: 1,
    borderColor: colors.glass.border,
    overflow: 'hidden',
  },

  // Layout helpers
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatar: {
    width: sizes.avatarMedium,
    height: sizes.avatarMedium,
    borderRadius: sizes.avatarMedium / 2,
    backgroundColor: colors.backgroundElevated,
  },
});

export default globalStyles; 