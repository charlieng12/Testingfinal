import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Divider } from '../common';
import StatRow from './StatRow';
import { colors, spacing, borderRadius } from '../../theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const AdvancedStats = ({
  stats = {},
  line = 0,
  propType = 'Prop',
  expandable = true,
  initialExpanded = true,
  style,
  ...props
}) => {
  const [expanded, setExpanded] = useState(initialExpanded);

  const {
    average = 0,
    median = 0,
    differential,
    stdDev = 0,
    min = 0,
    max = 0,
    l5Avg,
    l10Avg,
    l25Avg,
    overCount,
    underCount,
    totalGames,
  } = stats || {};

  const diff =
    typeof differential === 'number' ? differential : average - line;

  const handleToggle = () => {
    if (!expandable) return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((prev) => !prev);
  };

  return (
    <GlassCard style={[styles.container, style]} {...props}>
      <TouchableOpacity
        activeOpacity={expandable ? 0.7 : 1}
        onPress={handleToggle}
        style={styles.header}
      >
        <View style={styles.headerLeft}>
          <Ionicons name="stats-chart" size={20} color={colors.primary} />
          <Text variant="h3" style={styles.headerTitle}>
            Advanced Stats
          </Text>
        </View>

        {expandable && (
          <Ionicons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={colors.textMuted}
          />
        )}
      </TouchableOpacity>

      {!expanded && (
        <Text variant="caption" color="muted">
          Tap to view detailed breakdown.
        </Text>
      )}

      {expanded && (
        <>
          <Divider spacing={spacing.sm} />

          <View style={styles.section}>
            <StatRow
              label="Average"
              subLabel={`All games • ${propType}`}
              value={average ? average.toFixed(1) : '--'}
              delta={diff}
              icon="trending-up"
              highlight
            />

            <StatRow
              label="Median"
              value={median ? median.toFixed(1) : '--'}
              icon="remove-outline"
              compact
            />

            <StatRow
              label="Standard Deviation"
              subLabel="Volatility of performance"
              value={stdDev ? stdDev.toFixed(1) : '--'}
              icon="pulse-outline"
              compact
            />
          </View>

          <View style={styles.section}>
            <Text variant="label" color="muted" style={styles.sectionLabel}>
              Distribution vs Line ({line})
            </Text>
            <StatRow
              label="Games Over Line"
              value={
                typeof overCount === 'number' && typeof totalGames === 'number'
                  ? `${overCount}/${totalGames}`
                  : '--'
              }
              icon="arrow-up-circle-outline"
              iconColor={colors.success}
              compact
            />
            <StatRow
              label="Games Under Line"
              value={
                typeof underCount === 'number' && typeof totalGames === 'number'
                  ? `${underCount}/${totalGames}`
                  : '--'
              }
              icon="arrow-down-circle-outline"
              iconColor={colors.error}
              compact
            />
            <StatRow
              label="Best Game"
              subLabel="Max recorded"
              value={max ? max.toFixed(1) : '--'}
              icon="trophy-outline"
              compact
            />
            <StatRow
              label="Worst Game"
              subLabel="Min recorded"
              value={min ? min.toFixed(1) : '--'}
              icon="skull-outline"
              compact
            />
          </View>

          {(l5Avg || l10Avg || l25Avg) && (
            <View style={styles.section}>
              <Text variant="label" color="muted" style={styles.sectionLabel}>
                Rolling Averages
              </Text>
              {l5Avg !== undefined && (
                <StatRow
                  label="Last 5"
                  value={l5Avg.toFixed(1)}
                  delta={l5Avg - line}
                  icon="time-outline"
                  compact
                />
              )}
              {l10Avg !== undefined && (
                <StatRow
                  label="Last 10"
                  value={l10Avg.toFixed(1)}
                  delta={l10Avg - line}
                  icon="time-outline"
                  compact
                />
              )}
              {l25Avg !== undefined && (
                <StatRow
                  label="Last 25"
                  value={l25Avg.toFixed(1)}
                  delta={l25Avg - line}
                  icon="time-outline"
                  compact
                />
              )}
            </View>
          )}
        </>
      )}
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    marginLeft: spacing.sm,
  },
  section: {
    marginTop: spacing.sm,
  },
  sectionLabel: {
    marginBottom: spacing.xs,
  },
});

export default AdvancedStats; 