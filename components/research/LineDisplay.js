import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const LineDisplay = ({
  propType,
  line,
  overUnder = 'over',
  onOverUnderChange,
  adjustable = false,
  onLineChange,
  increment = 0.5,
  style,
  ...props
}) => {
  const handleToggle = (value) => {
    if (onOverUnderChange) onOverUnderChange(value);
  };

  const isOver = overUnder?.toLowerCase() === 'over';

  return (
    <View style={[styles.container, style]} {...props}>
      <Text variant="label" color="muted" style={styles.propTypeLabel}>
        {propType}
      </Text>

      <View style={styles.content}>
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            onPress={() => handleToggle('over')}
            style={[
              styles.toggleButton,
              styles.toggleLeft,
              isOver && styles.toggleActiveOver,
            ]}
            activeOpacity={0.8}
          >
            <Ionicons
              name="arrow-up"
              size={16}
              color={isOver ? colors.textInverse : colors.textMuted}
            />
            <Text
              style={[
                styles.toggleText,
                isOver && styles.toggleTextActive,
              ]}
            >
              OVER
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleToggle('under')}
            style={[
              styles.toggleButton,
              styles.toggleRight,
              !isOver && styles.toggleActiveUnder,
            ]}
            activeOpacity={0.8}
          >
            <Ionicons
              name="arrow-down"
              size={16}
              color={!isOver ? colors.textInverse : colors.textMuted}
            />
            <Text
              style={[
                styles.toggleText,
                !isOver && styles.toggleTextActive,
              ]}
            >
              UNDER
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.lineContainer}>
          <View style={styles.lineValueContainer}>
            <Text style={styles.lineValue}>{line}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default LineDisplay;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  propTypeLabel: {
    textAlign: 'center',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    fontWeight: '700',
    letterSpacing: 1,
  },
  content: {
    alignItems: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundElevated,
    borderRadius: borderRadius.full,
    padding: 4, // Slightly increased padding
    marginBottom: spacing.md,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: borderRadius.full,
  },
  toggleLeft: {
    marginRight: 2,
  },
  toggleRight: {
    marginLeft: 2,
  },
  toggleActiveOver: {
    backgroundColor: colors.primary, // Neon Green
  },
  toggleActiveUnder: {
    backgroundColor: colors.backgroundTertiary, // Dark Grey
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textMuted,
    marginLeft: spacing.xs,
  },
  toggleTextActive: {
    color: colors.black, // Dark text on bright button
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80, // Ensure height for large text
  },
  lineValueContainer: {
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lineValue: {
    fontSize: 56, // Slightly larger
    lineHeight: 64, // ✅ Fixes the cut-off issue
    fontWeight: '900',
    color: colors.primary, // Neon Green
    textAlign: 'center',
    textAlignVertical: 'center', // Helps on Android
    includeFontPadding: false, // Helps remove extra padding on Android
  },
}); 