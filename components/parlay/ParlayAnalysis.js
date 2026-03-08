import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, GlassCard, Divider } from '../common';
import { colors, spacing } from '../../theme';
import { getHitRateColor } from '../../utils/hitRateUtils';

const getCorrelationLabel = (value = 'low') => {
  const v = String(value).toLowerCase();
  if (v === 'high') return { label: 'High', color: colors.error };
  if (v === 'medium') return { label: 'Medium', color: colors.warning };
  return { label: 'Low', color: colors.success };
};

const ParlayAnalysis = ({
  picks = [],
  combinedHitRate = 0,
  correlation = 'low',
  confidence = 0,
  style,
  ...props
}) => {
  const hitRateColor = getHitRateColor(combinedHitRate);
  const corr = getCorrelationLabel(correlation);

  if (picks.length < 2) return null;

  return (
    <GlassCard style={[styles.container, style]} {...props}>
      <View style={styles.header}>
        <Ionicons name="analytics" size={20} color={colors.secondary} />
        <Text variant="h3" style={styles.headerTitle}>
          Analysis
        </Text>
      </View>

      <Divider spacing={spacing.sm} />

      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <View style={[styles.hitRateCircle, { borderColor: hitRateColor }]}>
            <Text style={[styles.hitRateValue, { color: hitRateColor }]}>
              {combinedHitRate}%
            </Text>
          </View>
          <Text variant="caption" color="muted" style={styles.statLabel}>
            Combined Rate
          </Text>
        </View>

        <View style={styles.statItem}>
          <Text style={[styles.textValue, { color: corr.color }]}>
            {corr.label}
          </Text>
          <Text variant="caption" color="muted" style={styles.statLabel}>
            Correlation
          </Text>
        </View>

        <View style={styles.statItem}>
          <Text
            style={[
              styles.textValue,
              { color: colors.primary },
            ]}
          >
            {confidence}/5
          </Text>
          <Text variant="caption" color="muted" style={styles.statLabel}>
            Confidence
          </Text>
        </View>
      </View>
    </GlassCard>
  );
};

export default ParlayAnalysis;

const styles = StyleSheet.create({
  container: { padding: spacing.md, marginBottom: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { marginLeft: spacing.sm },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
  },
  statItem: { alignItems: 'center' },
  statLabel: { marginTop: spacing.xs, textAlign: 'center' },
  hitRateCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    backgroundColor: colors.backgroundElevated,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hitRateValue: { fontSize: 18, fontWeight: '700' },
  textValue: { fontSize: 20, fontWeight: '700' },
}); 