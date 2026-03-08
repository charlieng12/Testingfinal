import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, GlassCard } from '../common';
import { colors, spacing, borderRadius } from '../../theme';
import {
  getHitRateColor,
  getHitRateBgColor,
} from '../../utils/hitRateUtils';

const HomeAwayStats = ({
  homeStats = {},
  awayStats = {},
  line,
  propType = 'Prop',
  style,
  ...props
}) => {
  const {
    games: homeGames = 0,
    average: homeAvg = 0,
    hitRate: homeHitRate = 0,
  } = homeStats;

  const {
    games: awayGames = 0,
    average: awayAvg = 0,
    hitRate: awayHitRate = 0,
  } = awayStats;

  const homeColor = getHitRateColor(homeHitRate);
  const awayColor = getHitRateColor(awayHitRate);

  const homeBg = getHitRateBgColor(homeHitRate);
  const awayBg = getHitRateBgColor(awayHitRate);

  return (
    <GlassCard style={[styles.container, style]} {...props}>
      <Text variant="h3" style={styles.title}>
        Home vs Away
      </Text>
      {line !== undefined && (
        <Text variant="caption" color="muted" style={styles.subTitle}>
          {propType} • Line {line}
        </Text>
      )}

      <View style={styles.cardsRow}>
        <View style={styles.sideCard}>
          <Text variant="label" style={styles.sideLabel}>
            HOME
          </Text>

          <View style={styles.avgRow}>
            <Text variant="body" color="muted">
              Average
            </Text>
            <Text variant="bodyMedium" style={{ color: homeColor }}>
              {homeAvg ? homeAvg.toFixed(1) : '--'}
            </Text>
          </View>

          <View style={[styles.hitBadge, { backgroundColor: homeBg }]}>
            <Text style={[styles.hitValue, { color: homeColor }]}>
              {homeHitRate ? `${homeHitRate}%` : '--'}
            </Text>
            <Text style={styles.hitLabel}>Hit Rate</Text>
          </View>

          <View style={styles.footerRow}>
            <Text variant="caption" color="muted">
              {homeGames} games
            </Text>
          </View>
        </View>

        <View style={styles.sideCard}>
          <Text variant="label" style={styles.sideLabel}>
            AWAY
          </Text>

          <View style={styles.avgRow}>
            <Text variant="body" color="muted">
              Average
            </Text>
            <Text variant="bodyMedium" style={{ color: awayColor }}>
              {awayAvg ? awayAvg.toFixed(1) : '--'}
            </Text>
          </View>

          <View style={[styles.hitBadge, { backgroundColor: awayBg }]}>
            <Text style={[styles.hitValue, { color: awayColor }]}>
              {awayHitRate ? `${awayHitRate}%` : '--'}
            </Text>
            <Text style={styles.hitLabel}>Hit Rate</Text>
          </View>

          <View style={styles.footerRow}>
            <Text variant="caption" color="muted">
              {awayGames} games
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.summaryRow}>
        <Text variant="caption" color="muted">
          Better at
        </Text>
        <Text variant="bodyMedium" style={styles.summaryValue}>
          {homeAvg > awayAvg ? 'Home' : awayAvg > homeAvg ? 'Away' : 'Equal'}
        </Text>
      </View>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.xs,
  },
  subTitle: {
    marginBottom: spacing.sm,
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  sideCard: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sideLabel: {
    marginBottom: spacing.xs,
  },
  avgRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  hitBadge: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  hitValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  hitLabel: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  footerRow: {
    alignItems: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  summaryValue: {
    fontWeight: '600',
  },
});

export default HomeAwayStats; 