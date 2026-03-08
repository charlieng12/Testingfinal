import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const CorrelationBadge = ({
  correlation = 'unknown', 
  size = 'medium',
  showLabel = true,
  showIcon = true,
  onPress,
  style,
  ...props
}) => {
  const getConfig = () => {
    switch (correlation.toLowerCase()) {
      case 'low':
        return {
          label: 'Low',
          color: colors.success,
          bgColor: colors.successBg,
          icon: 'checkmark-circle',
        };
      case 'medium':
        return {
          label: 'Medium',
          color: colors.warning,
          bgColor: colors.warningBg,
          icon: 'alert-circle',
        };
      case 'high':
        return {
          label: 'High',
          color: colors.error,
          bgColor: colors.errorBg,
          icon: 'warning',
        };
      default:
        return {
          label: 'Unknown',
          color: colors.textMuted,
          bgColor: colors.backgroundElevated,
          icon: 'help-circle',
        };
    }
  };

  const config = getConfig();

  const sizeConfig =
    size === 'small'
      ? { iconSize: 14, fontSize: 10, padding: spacing.xs }
      : size === 'large'
      ? { iconSize: 22, fontSize: 14, padding: spacing.ms }
      : { iconSize: 18, fontSize: 12, padding: spacing.sm };

  const content = (
    <View
      style={[
        styles.container,
        {
          backgroundColor: config.bgColor,
          paddingHorizontal: sizeConfig.padding,
          paddingVertical: sizeConfig.padding / 2,
        },
        style,
      ]}
      {...props}
    >
      {showIcon && (
        <Ionicons
          name={config.icon}
          size={sizeConfig.iconSize}
          color={config.color}
          style={showLabel && styles.icon}
        />
      )}
      {showLabel && (
        <Text
          style={[
            styles.label,
            {
              color: config.color,
              fontSize: sizeConfig.fontSize,
            },
          ]}
        >
          {config.label}
        </Text>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

export default CorrelationBadge;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.full,
  },
  icon: {
    marginRight: spacing.xs,
  },
  label: {
    fontWeight: '600',
  },
}); 