import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Text, GlassCard } from '../common';
import BarChartItem from './BarChartItem';
import { colors, spacing, borderRadius } from '../../theme';
import { calculateHitRate } from '../../utils/hitRateUtils';

const BarChartSection = ({
  games = [],
  line = 0,
  showTabs = true,
  showLegend = true, // reserved
  showStats = true,
  initialRange = 'l10',
  height = 150,
  onBarPress, // NEW: callback
  style,
  ...props
}) => {
  const [selectedRange, setSelectedRange] = useState(initialRange);

  const getRangeGames = () => {
    switch (selectedRange) {
      case 'l5':
        return games.slice(0, 5);
      case 'l25':
        return games.slice(0, 25);
      case 'l10':
      default:
        return games.slice(0, 10);
    }
  };

  const rangeGames = getRangeGames();
  const stats = calculateHitRate(rangeGames, line);
  const ranges = [
    { id: 'l5', label: 'L5' },
    { id: 'l10', label: 'L10' },
    { id: 'l25', label: 'L25' },
  ];
  const maxValue = Math.max(...rangeGames, line, 1) * 1.1;

  return (
    <GlassCard style={[styles.container, style]} {...props}>
      <View style={styles.header}>
        <Text variant="h3">Performance</Text>
        <Text variant="caption" color="muted">
          vs Line {line}
        </Text>
      </View>

      <View style={[styles.chartContainer, { height }]}>
        <View style={styles.yAxis}>
          <Text style={styles.yAxisLabel}>{Math.ceil(maxValue)}</Text>
          <Text style={[styles.yAxisLabel, styles.yAxisLine]}>{line}</Text>
          <Text style={styles.yAxisLabel}>0</Text>
        </View>

        <View style={styles.barsContainer}>
          <View
            style={[
              styles.lineIndicator,
              { bottom: `${(line / maxValue) * 100}%` },
            ]}
          >
            <View style={styles.dashedLine} />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.barsScrollContent}
          >
            {rangeGames.map((value, index) => (
              <BarChartItem
                key={index}
                value={value}
                maxValue={maxValue}
                line={line}
                index={index}
                onPress={onBarPress} // pass it down
                animated
              />
            ))}
          </ScrollView>
        </View>
      </View>

      {showTabs && (
        <View style={styles.tabsContainer}>
          {ranges.map((range) => {
            const isActive = selectedRange === range.id;
            return (
              <TouchableOpacity
                key={range.id}
                onPress={() => setSelectedRange(range.id)}
                activeOpacity={0.8}
                style={[styles.tab, isActive && styles.tabActive]}
              >
                <Text
                  style={[
                    styles.tabText,
                    isActive && styles.tabTextActive,
                  ]}
                >
                  {range.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {showStats && (
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {stats.hits}/{stats.total}
            </Text>
            <Text style={styles.statLabel}>Hits</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {stats.percentage}%
            </Text>
            <Text style={styles.statLabel}>Hit Rate</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {rangeGames.length
                ? (
                    rangeGames.reduce((a, b) => a + b, 0) /
                    rangeGames.length
                  ).toFixed(1)
                : '--'}
            </Text>
            <Text style={styles.statLabel}>Average</Text>
          </View>
        </View>
      )}
    </GlassCard>
  );
};

export default BarChartSection;

const styles = StyleSheet.create({
  container: { marginBottom: spacing.md },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  chartContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  yAxis: {
    width: 32,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: spacing.xs,
  },
  yAxisLabel: {
    fontSize: 10,
    color: colors.textMuted,
  },
  yAxisLine: {
    color: colors.chartLine,
    fontWeight: '600',
  },
  barsContainer: {
    flex: 1,
    position: 'relative',
  },
  barsScrollContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: '100%',
    paddingHorizontal: spacing.xs,
  },
  lineIndicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 1,
  },
  dashedLine: {
    height: 2,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: colors.chartLine,
  },
  tabsContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: colors.backgroundElevated,
    borderRadius: borderRadius.full,
    padding: 2,
    marginBottom: spacing.sm,
  },
  tab: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  tabTextActive: {
    color: colors.textInverse,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.backgroundElevated,
    borderRadius: borderRadius.sm,
    padding: spacing.sm,
    marginTop: spacing.xs,
  },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
}); 