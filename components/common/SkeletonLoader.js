import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, sizes } from '../../theme';

const SkeletonLoader = ({
  width = '100%',
  height = 20,
  variant = 'box',
  size,
  borderRadius: customBorderRadius,
  style,
  shimmer = true,
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (shimmer) {
      const animation = Animated.loop(
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        })
      );
      animation.start();
      return () => animation.stop();
    }
  }, [shimmer, animatedValue]);

  const getDimensions = () => {
    switch (variant) {
      case 'circle':
        const circleSize = size || sizes.avatarMedium;
        return {
          width: circleSize,
          height: circleSize,
          borderRadius: circleSize / 2,
        };
      case 'text':
        return {
          width,
          height: height || 14,
          borderRadius: borderRadius.xs,
        };
      case 'box':
      default:
        return {
          width,
          height,
          borderRadius: customBorderRadius || borderRadius.sm,
        };
    }
  };

  const dimensions = getDimensions();

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <View
      style={[
        styles.skeleton,
        {
          width: dimensions.width,
          height: dimensions.height,
          borderRadius: dimensions.borderRadius,
        },
        style,
      ]}
    >
      {shimmer && (
        <Animated.View
          style={[
            styles.shimmer,
            {
              transform: [{ translateX }],
            },
          ]}
        >
          <LinearGradient
            colors={['transparent', colors.skeletonHighlight, 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      )}
    </View>
  );
};

SkeletonLoader.Card = ({ style }) => (
  <View style={[styles.card, style]}>
    <View style={styles.cardHeader}>
      <SkeletonLoader variant="circle" size={48} />
      <View style={styles.cardHeaderText}>
        <SkeletonLoader width="60%" height={16} style={styles.mb8} />
        <SkeletonLoader width="40%" height={12} />
      </View>
    </View>
    <SkeletonLoader width="100%" height={100} style={styles.mt12} />
    <View style={styles.cardFooter}>
      <SkeletonLoader width="30%" height={14} />
      <SkeletonLoader width="20%" height={14} />
    </View>
  </View>
);

SkeletonLoader.ListItem = ({ style }) => (
  <View style={[styles.listItem, style]}>
    <SkeletonLoader variant="circle" size={40} />
    <View style={styles.listItemText}>
      <SkeletonLoader width="70%" height={14} style={styles.mb6} />
      <SkeletonLoader width="50%" height={12} />
    </View>
    <SkeletonLoader width={60} height={24} />
  </View>
);

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.skeleton,
    overflow: 'hidden',
  },
  shimmer: {
    width: '100%',
    height: '100%',
  },
  card: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardHeaderText: {
    flex: 1,
    marginLeft: spacing.ms,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.ms,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.ms,
    paddingHorizontal: spacing.md,
  },
  listItemText: {
    flex: 1,
    marginLeft: spacing.ms,
  },
  mb6: { marginBottom: 6 },
  mb8: { marginBottom: 8 },
  mt12: { marginTop: 12 },
});

export default SkeletonLoader;  