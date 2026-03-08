import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const ConfidenceMeter = ({
  value = 0,
  max = 5,
  variant = 'stars', 
  size = 'medium',
  showLabel = false,
  animated = true,
  style,
  ...props
}) => {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.timing(animValue, {
        toValue: value,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      animValue.setValue(value);
    }
  }, [value, animated, animValue]);

  const percentage = (value / max) * 100;
  const level =
    percentage >= 80
      ? { label: 'High', color: colors.success }
      : percentage >= 60
      ? { label: 'Good', color: colors.hitRateGood }
      : percentage >= 40
      ? { label: 'Medium', color: colors.warning }
      : { label: 'Low', color: colors.error };

  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { starSize: 14, barHeight: 4, circleSize: 40 };
      case 'large':
        return { starSize: 24, barHeight: 8, circleSize: 64 };
      default:
        return { starSize: 18, barHeight: 6, circleSize: 52 };
    }
  };

  const sizeConfig = getSizeConfig();

  const renderStars = () => (
    <View style={styles.starsContainer}>
      {[...Array(max)].map((_, index) => {
        const isFilled = index < value;
        const isHalf = index === Math.floor(value) && value % 1 !== 0;

        return (
          <Ionicons
            key={index}
            name={isFilled ? 'star' : isHalf ? 'star-half' : 'star-outline'}
            size={sizeConfig.starSize}
            color={isFilled || isHalf ? colors.secondary : colors.textMuted}
            style={styles.star}
          />
        );
      })}
    </View>
  );

  const barWidth = animValue.interpolate({
    inputRange: [0, max],
    outputRange: ['0%', '100%'],
  });

  const renderBar = () => (
    <View style={styles.barContainer}>
      <View style={[styles.barTrack, { height: sizeConfig.barHeight }]}>
        <Animated.View style={[styles.barFill, { width: barWidth }]}>
          <LinearGradient
            colors={[level.color, level.color]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      </View>
      {showLabel && (
        <Text variant="caption" style={[styles.barLabel, { color: level.color }]}>
          {level.label}
        </Text>
      )}
    </View>
  );

  const renderCircle = () => (
    <View
      style={[
        styles.circleContainer,
        { width: sizeConfig.circleSize, height: sizeConfig.circleSize },
      ]}
    >
      <View
        style={[
          styles.circleTrack,
          { borderColor: colors.border },
        ]}
      >
        <View
          style={[
            styles.circleFill,
            { backgroundColor: level.color, opacity: 0.2 },
          ]}
        />
        <Text
          style={[
            styles.circleValue,
            { color: level.color },
          ]}
        >
          {value}/{max}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, style]} {...props}>
      {variant === 'stars' && renderStars()}
      {variant === 'bar' && renderBar()}
      {variant === 'circle' && renderCircle()}
      {showLabel && variant === 'stars' && (
        <Text variant="caption" style={[styles.label, { color: level.color }]}>
          {level.label}
        </Text>
      )}
    </View>
  );
};

export const RiskMeter = ({
  value = 0,
  max = 5,
  size = 'medium',
  style,
}) => {
  const percentage = (value / max) * 100;
  const level =
    percentage >= 80
      ? { label: 'High Risk', color: colors.error }
      : percentage >= 60
      ? { label: 'Medium-High', color: colors.warning }
      : percentage >= 40
      ? { label: 'Medium', color: colors.hitRateGood }
      : { label: 'Low Risk', color: colors.success };

  const height =
    size === 'small' ? 4 : size === 'large' ? 8 : 6;

  return (
    <View style={[styles.riskContainer, style]}>
      <View style={styles.riskHeader}>
        <Text variant="caption" color="muted">
          Risk Level
        </Text>
        <Text
          style={[
            styles.riskLabel,
            { color: level.color },
          ]}
        >
          {level.label}
        </Text>
      </View>
      <View style={[styles.barTrack, { height }]}>
        <View
          style={[
            styles.riskFill,
            {
              width: `${percentage}%`,
              backgroundColor: level.color,
            },
          ]}
        />
      </View>
    </View>
  );
};

export default ConfidenceMeter;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginHorizontal: 1,
  },
  barContainer: {
    width: '100%',
  },
  barTrack: {
    width: '100%',
    backgroundColor: colors.backgroundElevated,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  barLabel: {
    marginTop: spacing.xs,
    textAlign: 'right',
    fontWeight: '600',
  },
  circleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleTrack: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  circleFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 100,
  },
  circleValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  label: {
    marginTop: spacing.xs,
    fontWeight: '600',
  },
  riskContainer: {
    width: '100%',
  },
  riskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  riskLabel: {
    fontWeight: '600',
  },
  riskFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
}); 