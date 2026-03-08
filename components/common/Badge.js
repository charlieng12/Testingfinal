import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Text from './Text';
import { colors, spacing, borderRadius } from '../../theme';

const Badge = ({
  label,
  variant = 'default',
  size = 'medium',
  icon,
  count,
  dot = false,
  color,
  textColor,
  style,
  ...props
}) => {
  const getVariantColors = () => {
    switch (variant) {
      case 'success':
        return {
          background: colors.successBg,
          text: colors.success,
          border: colors.success,
        };
      case 'warning':
        return {
          background: colors.warningBg,
          text: colors.warning,
          border: colors.warning,
        };
      case 'error':
        return {
          background: colors.errorBg,
          text: colors.error,
          border: colors.error,
        };
      case 'info':
        return {
          background: 'rgba(129, 140, 248, 0.16)',
          text: '#818CF8',
          border: '#818CF8',
        };
      case 'primary':
        return {
          background: colors.primary + '22',
          text: colors.primary,
          border: colors.primary,
        };
      case 'secondary':
        return {
          background: colors.secondary + '22',
          text: colors.secondary,
          border: colors.secondary,
        };
      case 'default':
      default:
        return {
          background: colors.backgroundElevated,
          text: colors.textSecondary,
          border: colors.border,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingHorizontal: spacing.xs,
          paddingVertical: 2,
          fontSize: 10,
          iconSize: 10,
        };
      case 'large':
        return {
          paddingHorizontal: spacing.ms,
          paddingVertical: spacing.xs,
          fontSize: 14,
          iconSize: 16,
        };
      case 'medium':
      default:
        return {
          paddingHorizontal: spacing.sm,
          paddingVertical: spacing.xs,
          fontSize: 12,
          iconSize: 12,
        };
    }
  };

  const variantColors = getVariantColors();
  const sizeStyles = getSizeStyles();

  if (dot) {
    return (
      <View
        style={[
          styles.dot,
          {
            backgroundColor: color || variantColors.text,
          },
          style,
        ]}
        {...props}
      />
    );
  }

  if (typeof count === 'number') {
    const displayCount = count > 99 ? '99+' : count.toString();
    return (
      <View
        style={[
          styles.countBadge,
          {
            backgroundColor: color || colors.error,
            minWidth: count > 9 ? 24 : 18,
          },
          style,
        ]}
        {...props}
      >
        <Text
          style={[
            styles.countText,
            { color: textColor || colors.white },
          ]}
        >
          {displayCount}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: color || variantColors.background,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          paddingVertical: sizeStyles.paddingVertical,
        },
        style,
      ]}
      {...props}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={sizeStyles.iconSize}
          color={textColor || variantColors.text}
          style={styles.icon}
        />
      )}
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: textColor || variantColors.text,
              fontSize: sizeStyles.fontSize,
            },
          ]}
        >
          {label}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '600',
  },
  icon: {
    marginRight: spacing.xxs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  countBadge: {
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
  },
});

export default Badge; 