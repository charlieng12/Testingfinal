import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, Badge } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const SectionHeader = ({
  title,
  subtitle,
  icon,
  iconColor = colors.primary,
  count,
  collapsible = false,
  collapsed = false,
  onToggle,
  onInfoPress,
  rightComponent,
  style,
  ...props
}) => {
  const [rotateAnim] = useState(new Animated.Value(collapsed ? 0 : 1));

  useEffect(() => {
    Animated.timing(rotateAnim, {
      toValue: collapsed ? 0 : 1,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [collapsed, rotateAnim]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <TouchableOpacity
      activeOpacity={collapsible ? 0.75 : 1}
      onPress={collapsible ? onToggle : undefined}
      style={[styles.container, style]}
      {...props}
    >
      <View style={styles.leftContent}>
        {icon && (
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${iconColor}22` },
            ]}
          >
            <Ionicons name={icon} size={18} color={iconColor} />
          </View>
        )}
        <View style={styles.titleContainer}>
          <View style={styles.titleRow}>
            <Text variant="h3" style={styles.title}>
              {title}
            </Text>
            {count !== undefined && (
              <Badge
                label={count.toString()}
                variant="primary"
                size="small"
                style={styles.countBadge}
              />
            )}
          </View>
          {subtitle && (
            <Text variant="caption" color="muted">
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.rightContent}>
        {rightComponent}

        {onInfoPress && (
          <TouchableOpacity
            onPress={onInfoPress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.infoButton}
          >
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        )}

        {collapsible && (
          <Animated.View
            style={[
              styles.collapseArrow,
              { transform: [{ rotate: rotateInterpolate }] },
            ]}
          >
            <Ionicons
              name="chevron-up"
              size={20}
              color={colors.textMuted}
            />
          </Animated.View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default SectionHeader;

export const SectionHeaderCompact = ({
  title,
  icon,
  iconColor = colors.primary,
  style,
}) => (
  <View style={[styles.compactContainer, style]}>
    {icon && (
      <Ionicons name={icon} size={16} color={iconColor} style={styles.compactIcon} />
    )}
    <Text variant="label" color={iconColor}>
      {title}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.ms,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  leftContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.ms,
  },
  titleContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {},
  countBadge: {
    marginLeft: spacing.sm,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoButton: {
    padding: spacing.xs,
    marginRight: spacing.xs,
  },
  collapseArrow: {
    padding: spacing.xs,
  },
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  compactIcon: {
    marginRight: spacing.xs,
  },
}); 