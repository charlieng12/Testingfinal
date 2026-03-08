import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Text from './Text';
import { colors, spacing } from '../../theme';

const Divider = ({
  vertical = false,
  label,
  color = colors.border,
  thickness = 1,
  spacing: customSpacing = spacing.md,
  height,
  width,
  gradient = false,
  gradientColors = [colors.transparent, colors.border, colors.transparent],
  labelStyle,
  style,
  ...props
}) => {
  if (vertical) {
    return (
      <View
        style={[
          styles.vertical,
          {
            width: thickness,
            height: height || '100%',
            backgroundColor: gradient ? 'transparent' : color,
            marginHorizontal: customSpacing,
          },
          style,
        ]}
        {...props}
      >
        {gradient && (
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        )}
      </View>
    );
  }

  if (label) {
    return (
      <View
        style={[
          styles.labelContainer,
          { marginVertical: customSpacing },
          style,
        ]}
        {...props}
      >
        <View
          style={[
            styles.labelLine,
            { backgroundColor: color, height: thickness },
          ]}
        />
        <Text
          variant="caption"
          color="muted"
          style={[styles.label, labelStyle]}
        >
          {label}
        </Text>
        <View
          style={[
            styles.labelLine,
            { backgroundColor: color, height: thickness },
          ]}
        />
      </View>
    );
  }

  if (gradient) {
    return (
      <View
        style={[
          styles.gradientContainer,
          { marginVertical: customSpacing, height: thickness },
          style,
        ]}
        {...props}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.gradient, { height: thickness }]}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.horizontal,
        {
          height: thickness,
          backgroundColor: color,
          marginVertical: customSpacing,
          width: width || '100%',
        },
        style,
      ]}
      {...props}
    />
  );
};

// Presets
export const DividerWithLabel = ({ label, ...props }) => (
  <Divider label={label} {...props} />
);

export const VerticalDivider = (props) => <Divider vertical {...props} />;

export const GradientDivider = (props) => <Divider gradient {...props} />;

const styles = StyleSheet.create({
  horizontal: {
    alignSelf: 'stretch',
  },
  vertical: {
    alignSelf: 'stretch',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelLine: {
    flex: 1,
  },
  label: {
    marginHorizontal: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  gradientContainer: {
    width: '100%',
    overflow: 'hidden',
  },
  gradient: {
    width: '100%',
  },
});

export default Divider; 