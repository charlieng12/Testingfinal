import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const AddPropButton = ({
  onPress,
  title = 'Add Prop',
  subtitle,
  disabled = false,
  inParlay = false,
  style,
}) => {
  const isDisabled = disabled || inParlay;

  const iconName = inParlay
    ? 'checkmark-circle'
    : isDisabled
    ? 'ban-outline'
    : 'add-circle-outline';

  const iconColor = inParlay
    ? colors.success
    : isDisabled
    ? colors.textMuted
    : colors.primary;

  const titleColor = inParlay ? colors.success : colors.primary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      style={[
        styles.container,
        isDisabled && !inParlay && styles.disabled,
        style,
      ]}
    >
      <View style={styles.content}>
        <Ionicons
          name={iconName}
          size={24}
          color={iconColor}
        />
        <View style={styles.textBlock}>
          <Text
            style={[
              styles.textTitle,
              { color: titleColor },
              isDisabled && !inParlay && styles.disabledText,
            ]}
          >
            {inParlay ? 'Added to Slip' : title}
          </Text>
          {subtitle && (
            <Text variant="caption" color="muted">
              {subtitle}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AddPropButton;

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: colors.backgroundSecondary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  textBlock: {
    marginLeft: spacing.sm,
  },
  textTitle: {
    fontWeight: '600',
  },
  disabled: {
    borderColor: colors.border,
    opacity: 0.6,
  },
  disabledText: {
    color: colors.textMuted,
  },
}); 