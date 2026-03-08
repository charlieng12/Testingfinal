import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { Text } from '../common';
import { colors } from '../../theme';
import { getHitRateColor } from '../../utils/hitRateUtils';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const HitRateCircle = ({
  percentage = 0,
  label,
  size = 'medium',
  strokeWidth,
  showGlow = false,
  showLabel = true,
  animated = true,
  style,
  ...props
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { size: 48, stroke: 4, fontSize: 14, labelSize: 8 };
      case 'large':
        return { size: 80, stroke: 6, fontSize: 22, labelSize: 11 };
      case 'xlarge':
        return { size: 100, stroke: 8, fontSize: 28, labelSize: 12 };
      case 'medium':
      default:
        return { size: 64, stroke: 5, fontSize: 18, labelSize: 10 };
    }
  };

  const sizeConfig = getSizeConfig();
  const actualStroke = strokeWidth || sizeConfig.stroke;
  const radius = (sizeConfig.size - actualStroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const hitRateColor = getHitRateColor(percentage);

  useEffect(() => {
    if (animated) {
      animatedValue.setValue(0);
      Animated.timing(animatedValue, {
        toValue: percentage,
        duration: 900,
        useNativeDriver: false,
      }).start();
    } else {
      animatedValue.setValue(percentage);
    }
  }, [percentage, animated, animatedValue]);

  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  const shouldGlow = showGlow && percentage >= 80;

  return (
    <View
      style={[
        styles.container,
        {
          width: sizeConfig.size,
          height: sizeConfig.size,
        },
        shouldGlow && {
          shadowColor: hitRateColor,
          shadowOpacity: 0.6,
          shadowRadius: 14,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
      {...props}
    >
      <Svg
        width={sizeConfig.size}
        height={sizeConfig.size}
        viewBox={`0 0 ${sizeConfig.size} ${sizeConfig.size}`}
      >
        <G
          rotation="-90"
          origin={`${sizeConfig.size / 2}, ${sizeConfig.size / 2}`}
        >
          <Circle
            cx={sizeConfig.size / 2}
            cy={sizeConfig.size / 2}
            r={radius}
            stroke={colors.backgroundElevated}
            strokeWidth={actualStroke}
            fill="transparent"
          />
          <AnimatedCircle
            cx={sizeConfig.size / 2}
            cy={sizeConfig.size / 2}
            r={radius}
            stroke={hitRateColor}
            strokeWidth={actualStroke}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </G>
      </Svg>

      <View style={styles.centerContent}>
        <Text
          style={[
            styles.percentage,
            { fontSize: sizeConfig.fontSize, color: hitRateColor },
          ]}
        >
          {Math.round(percentage)}%
        </Text>
        {showLabel && label && (
          <Text
            style={[
              styles.label,
              { fontSize: sizeConfig.labelSize },
            ]}
          >
            {label}
          </Text>
        )}
      </View>
    </View>
  );
};

export const HitRateSemiCircle = ({
  percentage = 0,
  label,
  width = 120,
  height = 70,
  style,
}) => {
  const hitRateColor = getHitRateColor(percentage);
  const strokeWidth = 8;
  const radius = width / 2 - strokeWidth;
  const circumference = Math.PI * radius;
  const progress = (percentage / 100) * circumference;

  return (
    <View style={[{ width, height }, style]}>
      <Svg width={width} height={height}>
        <G rotation="180" origin={`${width / 2}, ${height}`}>
          <Circle
            cx={width / 2}
            cy={height}
            r={radius}
            stroke={colors.backgroundElevated}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={`${circumference} ${circumference}`}
          />
          <Circle
            cx={width / 2}
            cy={height}
            r={radius}
            stroke={hitRateColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={`${progress} ${circumference}`}
          />
        </G>
      </Svg>

      <View style={[styles.semiCenter, { top: height - 30 }]}>
        <Text
          style={[
            styles.percentage,
            { color: hitRateColor, fontSize: 20 },
          ]}
        >
          {Math.round(percentage)}%
        </Text>
        {label && <Text style={styles.label}>{label}</Text>}
      </View>
    </View>
  );
};

export const HitRateCircleGroup = ({ l5, l10, l25, size = 'small', style }) => (
  <View style={[styles.groupContainer, style]}>
    <View style={styles.groupItem}>
      <HitRateCircle percentage={l5} size={size} label="L5" />
    </View>
    <View style={styles.groupItem}>
      <HitRateCircle percentage={l10} size={size} label="L10" showGlow />
    </View>
    <View style={styles.groupItem}>
      <HitRateCircle percentage={l25} size={size} label="L25" />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentage: {
    fontWeight: '700',
  },
  label: {
    color: colors.textMuted,
    fontWeight: '500',
    marginTop: 2,
  },
  semiCenter: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  groupContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  groupItem: {
    alignItems: 'center',
  },
});

export default HitRateCircle; 