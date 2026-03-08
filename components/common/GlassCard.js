import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, spacing, shadows } from '../../theme';

const GlassCard = ({
  children,
  onPress,
  padding = spacing.md,
  gradient = colors.gradients.card,
  style,
  ...props
}) => {
  const content = (
    <View style={[styles.wrapper, style]} {...props}>
      <BlurView intensity={24} tint="dark" style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFill, { opacity: 0.95 }]}
      />
      <View style={[styles.inner, { padding }]}>{children}</View>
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
  wrapper: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.glass.border,
    overflow: 'hidden',
    backgroundColor: colors.glass.background,
    ...shadows.card,
  },
  inner: {
    position: 'relative',
  },
});

export default GlassCard; 