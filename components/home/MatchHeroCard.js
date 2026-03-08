import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../common';
import { colors, spacing, borderRadius } from '../../theme';

const MatchHeroCard = ({
  dateLabel = 'Wednesday, 29 May',
  homeTeam = 'INTER MIAMI',
  awayTeam = 'CALIFORNIA',
  homeSideLabel = 'At Home',
  awaySideLabel = 'Away',
  homeScore = 2,
  awayScore = 4,
  statusLabel = 'LIVE',
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.datePill}>
        <Text variant="caption" color="textInverse">
          {dateLabel}
        </Text>
      </View>

      <View style={styles.inner}>
        <View style={styles.teamColumn}>
          <Text variant="bodyMedium" align="center">
            {homeTeam}
          </Text>
          <Text variant="caption" color="muted" align="center">
            {homeSideLabel}
          </Text>
        </View>

        <View style={styles.scoreBox}>
          <Text variant="h2" align="center">
            {homeScore} : {awayScore}
          </Text>
        </View>

        <View style={styles.teamColumn}>
          <Text variant="bodyMedium" align="center">
            {awayTeam}
          </Text>
          <Text variant="caption" color="muted" align="center">
            {awaySideLabel}
          </Text>
        </View>
      </View>

      <View style={styles.footerRow}>
        <View style={styles.livePill}>
          <Text variant="caption" color="textInverse">
            {statusLabel}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default MatchHeroCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  datePill: {
    alignSelf: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginBottom: spacing.sm,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamColumn: {
    flex: 1,
  },
  scoreBox: {
    flex: 1,
    alignItems: 'center',
  },
  footerRow: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  livePill: {
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
});  