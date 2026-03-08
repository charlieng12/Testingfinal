import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../../theme';

const Card = ({
  children,
  onPress,
  variant = 'default', 
  style,
  ...props
}) => {
  const baseStyle = [styles.card];

  switch (variant) {
    case 'flat':
      baseStyle.push(styles.flat);
      break;
    case 'outlined':
      baseStyle.push(styles.outlined);
      break;
    default:
      baseStyle.push(styles.default);
  }

  const content = (
    <View style={[...baseStyle, style]} {...props}>
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  default: {
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.softCard,
  },
  flat: {
    backgroundColor: colors.backgroundSecondary,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
});

export default Card; 