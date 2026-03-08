import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenWrapper, Text, Button, Card } from '../../components/common';
import {
  ParlayHeader,
  ParlayList,
  ParlayAnalysis,
  EmptyParlay,
  ConfidenceMeter,
  CorrelationBadge,
} from '../../components/parlay';
import { useParlay } from '../../hooks';
import { parlayService } from '../../services';
import { colors, spacing, borderRadius } from '../../theme';
import { estimateCorrelation, calculateRiskScore } from '../../utils/parlayUtils';
import { DETAIL_SCREENS } from '../../constants';

const ParlayBuilderScreen = () => {
  const navigation = useNavigation();
  const { picks, removePick, clearParlay, combinedHitRate, maxPicks } = useParlay();

  const [optimizing, setOptimizing] = useState(false);
  const [selectedSport] = useState('nba');
  const [parlayGrade, setParlayGrade] = useState(null);

  const isEmpty = picks.length === 0;
  const hasMinimumPicks = picks.length >= 2;

  const correlation = useMemo(() => estimateCorrelation(picks), [picks]);
  const riskScore = useMemo(() => calculateRiskScore(picks), [picks]);

  const handleItemPress = useCallback((item) => {
    navigation.navigate(DETAIL_SCREENS.PLAYER_DETAIL, {
      player: item.player,
      selectedProp: item.prop,
    });
  }, [navigation]);

  const handleOptimize = async () => {
    if (!hasMinimumPicks) {
      Alert.alert('Not Enough Picks', 'Add at least 2 picks to grade your parlay.');
      return;
    }

    try {
      setOptimizing(true);
      const selections = picks.map((pick) => ({
        playerID: pick.player?.id || pick.playerId || pick.id,
        statID: pick.prop?.statID || pick.prop?.id || pick.prop?.type || 'points',
        line: pick.prop?.line,
        side: pick.prop?.overUnder || pick.prop?.side || 'over',
      }));

      const result = await parlayService.gradeParlay({
        sport: selectedSport,
        selections,
      });

      if (result?.parlay) {
        setParlayGrade(result.parlay);
        Alert.alert(
          'Parlay Analysis',
          `True Win%: ${result.parlay.combinedProbability}\nFair Odds: ${result.parlay.fairOddsAmerican}`,
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert('Analysis Failed', 'Unable to grade parlay. Try again.');
      }
    } catch (error) {
      console.error('[Parlay] Optimization error:', error);
      Alert.alert('Optimization Failed', error.message || 'Unable to optimize parlay.');
    } finally {
      setOptimizing(false);
    }
  };

  const handleRemove = useCallback((item) => {
    if (!item?.id && !item?.playerId) return;
    removePick(item.id || item.playerId);
  }, [removePick]);

  const calculatePayout = () => {
    if (!picks.length) return null;
    return parlayService.calculateParlayOdds(
      picks.map((p) => ({ odds: p.prop?.odds || '-110' })),
      10
    );
  };

  const payoutData = calculatePayout();
  const backendCombined = parlayGrade?.combinedProbability
    ? parseFloat(parlayGrade.combinedProbability)
    : null;

  return (
    <ScreenWrapper
      safe
      scroll
      backgroundColor={colors.background}
      contentContainerStyle={styles.content}
    >
      <Text variant="h1" style={styles.title}>
        Bet Slip
      </Text>

      <Card style={styles.slipCard}>
        <ParlayHeader
          pickCount={picks.length}
          maxPicks={maxPicks}
          onClearAll={clearParlay}
          showActions
        />

        {isEmpty ? (
          <EmptyParlay
            title="No Picks Yet"
            message="Add player props from Home, DFS, or Cheat Sheet to start building your slip."
            showTips
            style={styles.empty}
          />
        ) : (
          <>
            <ParlayList
              picks={picks}
              onRemove={handleRemove}
              onItemPress={handleItemPress} 
              showHeader={false}
            />

            <View style={styles.summaryRow}>
              <View style={styles.summaryCol}>
                <Text variant="caption" color="muted">
                  Combined Hit Rate
                </Text>
                <Text variant="bodyMedium">
                  {backendCombined ?? combinedHitRate ?? 0}%
                </Text>
              </View>

              {payoutData && (
                <View style={styles.summaryCol}>
                  <Text variant="caption" color="muted">
                    Payout (10$)
                  </Text>
                  <Text variant="bodyMedium" style={{ color: colors.success }}>
                    ${payoutData.payout}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.metaRow}>
              <View style={styles.metaCol}>
                <Text variant="caption" color="muted">
                  Correlation
                </Text>
                <CorrelationBadge correlation={correlation} showLabel />
              </View>
              <View style={styles.metaCol}>
                <Text variant="caption" color="muted">
                  Risk
                </Text>
                <ConfidenceMeter
                  value={riskScore}
                  max={5}
                  variant="bar"
                  showLabel
                  size="small"
                />
              </View>
            </View>

            {hasMinimumPicks && (
              <>
                <ParlayAnalysis
                  picks={picks}
                  combinedHitRate={backendCombined ?? combinedHitRate}
                  correlation={correlation}
                  confidence={Math.min(5, picks.length + 2)}
                  style={{ marginTop: spacing.md }}
                />

                {parlayGrade && (
                  <Text
                    variant="caption"
                    color="muted"
                    style={styles.parlayLabel}
                  >
                    Fair odds: {parlayGrade.fairOddsAmerican} (
                    {parlayGrade.combinedProbability} win%)
                  </Text>
                )}

                <Button
                  title="Grade Parlay"
                  onPress={handleOptimize}
                  loading={optimizing}
                  disabled={optimizing}
                  icon="sparkles"
                  variant="primary"
                  style={styles.gradeButton}
                />
              </>
            )}
          </>
        )}
      </Card>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxxl * 2,
  },
  title: { marginBottom: spacing.md },
  slipCard: { borderRadius: borderRadius.lg },
  empty: { paddingTop: spacing.md },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  summaryCol: { flex: 1 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  metaCol: { flex: 1, marginRight: spacing.sm },
  parlayLabel: { textAlign: 'center', marginTop: spacing.sm },
  gradeButton: { marginTop: spacing.md },
});

export default ParlayBuilderScreen; 