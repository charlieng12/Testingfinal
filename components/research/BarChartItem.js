import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const BarChartItem = ({
  value = 0,
  maxValue = 100,
  line = 0,
  index = 0,
  size = 'medium', 
  animated = true,
  showValue = false,
  showLabel = false,
  label,
  onPress,
  style,
  ...props
}) => {
  // Animation
  const heightAnim = useRef(new Animated.Value(0)).current;

  // Determine if hit or miss
  const isHit = value > line;
  const barColor = isHit ? colors.chartHit : colors.chartMiss;

  // Calculate height percentage
  const heightPercentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

  // Size configurations
  const getSizeConfig = () => {
    switch (size) {
      case 'tiny':
        return { width: 4, gap: 1, fontSize: 6, borderRadius: 1 };
      case 'small':
        return { width: 8, gap: 2, fontSize: 8, borderRadius: 2 };
      case 'large':
        return { width: 20, gap: 6, fontSize: 11, borderRadius: 4 };
      case 'medium':
      default:
        return { width: 14, gap: 4, fontSize: 9, borderRadius: 3 };
    }
  };

  const sizeConfig = getSizeConfig();

  // Animate on mount
  useEffect(() => {
    if (animated) {
      Animated.timing(heightAnim, {
        toValue: heightPercentage,
        duration: 500,
        delay: index * 50, // Stagger animation
        useNativeDriver: false,
      }).start();
    } else {
      heightAnim.setValue(heightPercentage);
    }
  }, [heightPercentage, animated, index]);

  // Interpolate height
  const animatedHeight = heightAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(value, index)}
      style={[
        styles.container,
        { width: sizeConfig.width, marginHorizontal: sizeConfig.gap / 2 },
        style,
      ]}
      {...props}
    >
      {/* Value label (optional) */}
      {showValue && (
        <Text style={[styles.valueLabel, { fontSize: sizeConfig.fontSize }]}>
          {value}
        </Text>
      )}

      {/* Bar */}
      <View style={styles.barContainer}>
        <Animated.View
          style={[
            styles.bar,
            {
              height: animatedHeight,
              backgroundColor: barColor,
              borderTopLeftRadius: sizeConfig.borderRadius,
              borderTopRightRadius: sizeConfig.borderRadius,
            },
          ]}
        />
      </View>

      {/* Label (optional) */}
      {showLabel && label && (
        <Text style={[styles.label, { fontSize: sizeConfig.fontSize }]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};

// Horizontal bar variant
export const HorizontalBarItem = ({
  value = 0,
  maxValue = 100,
  line = 0,
  label,
  showValue = true,
  style,
}) => {
  const isHit = value > line;
  const barColor = isHit ? colors.chartHit : colors.chartMiss;
  const widthPercentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

  return (
    <View style={[styles.horizontalContainer, style]}>
      {label && <Text style={styles.horizontalLabel}>{label}</Text>}
      <View style={styles.horizontalBarContainer}>
        <View
          style={[
            styles.horizontalBar,
            {
              width: `${widthPercentage}%`,
              backgroundColor: barColor,
            },
          ]}
        />
        {/* Line indicator */}
        <View
          style={[
            styles.horizontalLine,
            { left: `${maxValue > 0 ? (line / maxValue) * 100 : 0}%` },
          ]}
        />
      </View>
      {showValue && (
        <Text style={[styles.horizontalValue, { color: barColor }]}>
          {value}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: '100%',
  },
  valueLabel: {
    color: colors.textMuted,
    fontWeight: '500',
    marginBottom: 2,
  },
  barContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
  },
  label: {
    color: colors.textMuted,
    marginTop: 2,
  },

  // Horizontal
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  horizontalLabel: {
    width: 40,
    fontSize: 12,
    color: colors.textMuted,
  },
  horizontalBarContainer: {
    flex: 1,
    height: 12,
    backgroundColor: colors.backgroundElevated,
    borderRadius: borderRadius.xs,
    position: 'relative',
    overflow: 'hidden',
  },
  horizontalBar: {
    height: '100%',
    borderRadius: borderRadius.xs,
  },
  horizontalLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: colors.chartLine,
  },
  horizontalValue: {
    width: 35,
    textAlign: 'right',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
});

export default BarChartItem; 