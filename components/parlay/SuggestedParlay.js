import React from 'react';
import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Avatar } from '../common';
import { colors, spacing, borderRadius } from '../../theme';
import { getHitRateColor } from '../../utils/hitRateUtils';

const PLACEHOLDER_IMAGE = require('../../../assets/images/placeholder-player.png');

const SuggestedParlay = ({
  picks = [],
  combinedHitRate,
  category,
  onUse,
  style,
  ...props
}) => {
  const hitRateColor = getHitRateColor(combinedHitRate);
  const legCount = picks.length || 0;

  return (
    <View style={[styles.wrapper, style]} {...props}>
      <LinearGradient
        colors={colors.gradients.parlay}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.headerRow}>
          <View>
            <Text variant="caption" color="muted">
              Suggested Parlay
            </Text>
            <Text variant="h3">
              {legCount}-Leg Slip
            </Text>
          </View>

          <View
            style={[
              styles.hitRateBadge,
              { borderColor: hitRateColor },
            ]}
          >
            <Text
              style={[
                styles.hitRateValue,
                { color: hitRateColor },
              ]}
            >
              {combinedHitRate}%
            </Text>
            <Text variant="caption" color="muted">
              Combined
            </Text>
          </View>
        </View>

        <View style={styles.previewRow}>
          {picks.slice(0, 3).map((pick, index) => (
            <View key={pick.id || index} style={styles.previewItem}>
              <Avatar
                source={
                  pick.player?.image
                    ? { uri: pick.player.image }
                    : PLACEHOLDER_IMAGE
                }
                name={pick.player?.name}
                size="small"
              />
              <Text
                variant="caption"
                numberOfLines={1}
                style={styles.previewName}
              >
                {pick.player?.name}
              </Text>
              <Text variant="micro" color="muted" numberOfLines={1}>
                {pick.prop?.type}
              </Text>
            </View>
          ))}
        </View>

        {category && (
          <View style={styles.categoryRow}>
            <Text variant="caption" color="muted">
              Category
            </Text>
            <Text variant="bodyMedium" style={styles.categoryText}>
              {category}
            </Text>
          </View>
        )}

        <TouchableOpacity
          onPress={onUse}
          activeOpacity={0.9}
          style={styles.useButton}
        >
          <Text style={styles.useButtonText}>Use This Parlay</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

export default SuggestedParlay;

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  hitRateBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    backgroundColor: 'rgba(15,23,42,0.65)',
    alignItems: 'center',
    minWidth: 70,
  },
  hitRateValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  previewRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  previewItem: {
    marginRight: spacing.md,
    alignItems: 'center',
    width: 70,
  },
  previewName: {
    marginTop: spacing.xs,
    marginBottom: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  categoryText: {
    fontWeight: '600',
  },
  useButton: {
    marginTop: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(15,23,42,0.9)',
    alignItems: 'center',
  },
  useButtonText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
}); 