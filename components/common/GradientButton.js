import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Text from './Text';
import { colors, spacing, borderRadius, sizes, shadows } from '../../theme';

const GradientButton = ({
  title,
  onPress,
  gradient = colors.gradients.primary,
  size = 'medium',
  disabled = false,
  loading = false,
  icon = 'arrow-forward',
  fullWidth = true,
  style,
  textStyle,
  ...props
}) => {
  const isDisabled = disabled || loading;

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { height: sizes.buttonHeightSmall, fontSize: 14, iconSize: 18 };
      case 'large':
        return { height: sizes.buttonHeightLarge, fontSize: 18, iconSize: 24 };
      case 'medium':
      default:
        return { height: sizes.buttonHeight, fontSize: 16, iconSize: 20 };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.9}
      style={[
        fullWidth && { width: '100%' },
        isDisabled && { opacity: 0.6 },
        style,
      ]}
      {...props}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.gradient,
          {
            height: sizeStyles.height,
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={colors.textInverse} />
        ) : (
          <View style={styles.content}>
            <Text
              variant="button"
              style={[
                styles.text,
                { fontSize: sizeStyles.fontSize },
                textStyle,
              ]}
            >
              {title}
            </Text>
            {icon && (
              <Ionicons
                name={icon}
                size={sizeStyles.iconSize}
                color={colors.textInverse}
                style={{ marginLeft: spacing.sm }}
              />
            )}
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gradient: {
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.button,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  text: {
    color: colors.textInverse,
  },
});

export default GradientButton; 