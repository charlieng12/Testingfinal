import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';
import {
  getHitRateColor,
  getHitRateBgColor,
  getHitRateLabel, 
} from '../../utils/hitRateUtils';

const HitRateDisplay = ({
  percentage = 0,
  hits,
  total,
  label,
  trend,
  variant = 'default', 
  size = 'medium',
  showTrend = false,
  showLabel = true,
  style,
  ...props
}) => {
  const hitRateColor = getHitRateColor(percentage);
  const hitRateBgColor = getHitRateBgColor(percentage);
  const qualityLabel = getHitRateLabel(percentage); 

  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend) {
      case 'up':
        return { name: 'trending-up', color: colors.success };
      case 'down':
        return { name: 'trending-down', color: colors.error };
      default:
        return { name: 'remove', color: colors.textMuted };
    }
  };

  const trendIcon = getTrendIcon();

  if (variant === 'badge') {
    return (
      <View
        style={[
          styles.badge,
          { backgroundColor: hitRateBgColor },
          style,
        ]}
        {...props}
      >
        <Text style={[styles.badgeText, { color: hitRateColor }]}>
          {percentage}%
        </Text>
      </View>
    );
  }

  if (variant === 'compact') {
    return (
      <View style={[styles.compactContainer, style]} {...props}>
        <Text style={[styles.compactPercentage, { color: hitRateColor }]}>
          {percentage}%
        </Text>
        {showLabel && label && (
          <Text style={styles.compactLabel}>{label}</Text>
        )}
      </View>
    );
  }

  if (variant === 'detailed') {
    return (
      <View
        style={[
          styles.detailedContainer,
          { backgroundColor: hitRateBgColor },
          style,
        ]}
        {...props}
      >
        <View style={styles.detailedHeader}>
          {label && (
            <Text variant="label" style={styles.detailedLabel}>
              {label}
            </Text>
          )}
          <Text style={[styles.qualityLabel, { color: hitRateColor }]}>
            {qualityLabel ? qualityLabel.toUpperCase() : ''}
          </Text>
        </View>

        <Text style={[styles.detailedPercentage, { color: hitRateColor }]}>
          {percentage}%
        </Text>

        {hits !== undefined && total !== undefined && (
          <Text style={styles.detailedHits}>
            {hits}/{total} games hit
          </Text>
        )}

        {showTrend && trendIcon && (
          <View style={styles.trendContainer}>
            <Ionicons
              name={trendIcon.name}
              size={14}
              color={trendIcon.color}
            />
            <Text
              style={[
                styles.trendText,
                { color: trendIcon.color },
              ]}
            >
              {trend === 'up'
                ? 'Trending up'
                : trend === 'down'
                ? 'Trending down'
                : 'Stable'}
            </Text>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]} {...props}>
      <View
        style={[
          styles.percentageContainer,
          { borderColor: hitRateColor },
        ]}
      >
        <Text style={[styles.percentage, { color: hitRateColor }]}>
          {percentage}%
        </Text>
      </View>

      <View style={styles.infoContainer}>
        {showLabel && label && (
          <Text variant="caption" color="muted">
            {label}
          </Text>
        )}
        {hits !== undefined && total !== undefined && (
          <Text variant="bodyMedium">
            {hits}/{total}
          </Text>
        )}
      </View>

      {showTrend && trendIcon && (
        <Ionicons
          name={trendIcon.name}
          size={18}
          color={trendIcon.color}
          style={styles.trendIcon}
        />
      )}
    </View>
  );
};

export default HitRateDisplay;

export const HitRateComparison = ({ l5, l10, l25, style }) => (
  <View style={[styles.comparisonContainer, style]}>
    <HitRateDisplay
      percentage={l5?.percentage || 0}
      hits={l5?.hits}
      total={l5?.total || 5}
      label="L5"
      variant="detailed"
      style={styles.comparisonItem}
    />
    <HitRateDisplay
      percentage={l10?.percentage || 0}
      hits={l10?.hits}
      total={l10?.total || 10}
      label="L10"
      variant="detailed"
      style={styles.comparisonItem}
    />
    <HitRateDisplay
      percentage={l25?.percentage || 0}
      hits={l25?.hits}
      total={l25?.total || 25}
      label="L25"
      variant="detailed"
      style={styles.comparisonItem}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  percentageContainer: {
    borderWidth: 2,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  percentage: {
    fontSize: 16,
    fontWeight: '700',
  },
  infoContainer: {
    marginLeft: spacing.sm,
  },
  trendIcon: {
    marginLeft: spacing.sm,
  },

  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '700',
  },

  compactContainer: {
    alignItems: 'center',
  },
  compactPercentage: {
    fontSize: 20,
    fontWeight: '700',
  },
  compactLabel: {
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '500',
    marginTop: 2,
  },

  detailedContainer: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  detailedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  detailedLabel: {
    marginRight: spacing.sm,
  },
  qualityLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  detailedPercentage: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: spacing.xxs,
  },
  detailedHits: {
    fontSize: 12,
    color: colors.textMuted,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '500',
    marginLeft: spacing.xxs,
  },

  comparisonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  comparisonItem: {
    flex: 1,
    marginHorizontal: spacing.xxs,
  },
}); 