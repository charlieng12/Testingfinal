import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  InteractionManager,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

import { ScreenWrapper, Text } from '../../components/common';
import {
  PlayerHeader,
  PropSelector,
  PerformanceChart,
  LineDisplay,
  HitRateCircle,
  HitRateDisplay,
  AdvancedStats,
} from '../../components/research';
import { AddPropButton } from '../../components/parlay';
import { playerService } from '../../services';
import { colors, spacing } from '../../theme';
import { calculateAllHitRates } from '../../utils/hitRateUtils';
import { useParlay } from '../../hooks';
import { MAIN_SCREENS } from '../../constants';

// EXPANDED STATS LIST (Client Requested)
const NBA_PROPS = [
  // Core Stats
  { id: 'points', label: 'Points', shortLabel: 'PTS' },
  { id: 'rebounds', label: 'Rebounds', shortLabel: 'REB' },
  { id: 'assists', label: 'Assists', shortLabel: 'AST' },
  { id: 'threePointersMade', label: '3-Pointers', shortLabel: '3PM' },
  
  // Combo Stats
  { id: 'points+rebounds+assists', label: 'Pts+Reb+Ast', shortLabel: 'PRA' },
  { id: 'points+rebounds', label: 'Pts+Reb', shortLabel: 'P+R' },
  { id: 'points+assists', label: 'Pts+Ast', shortLabel: 'P+A' },
  { id: 'rebounds+assists', label: 'Reb+Ast', shortLabel: 'R+A' },
  { id: 'steals+blocks', label: 'Stl+Blk', shortLabel: 'S+B' },

  // Defensive / Other
  { id: 'steals', label: 'Steals', shortLabel: 'STL' },
  { id: 'blocks', label: 'Blocks', shortLabel: 'BLK' },
  { id: 'turnovers', label: 'Turnovers', shortLabel: 'TO' },
  
  // Advanced / Shooting
  { id: 'fieldGoalsMade', label: 'FG Made', shortLabel: 'FGM' },
  { id: 'fieldGoalsAttempted', label: 'FG Att', shortLabel: 'FGA' },
  { id: 'freeThrowsMade', label: 'FT Made', shortLabel: 'FTM' },
  { id: 'fantasyPoints', label: 'Fantasy Pts', shortLabel: 'FAN' },
  { id: 'minutes', label: 'Minutes', shortLabel: 'MIN' },

  // Special
  { id: 'doubleDouble', label: 'Double Double', shortLabel: 'DD' },
  { id: 'tripleDouble', label: 'Triple Double', shortLabel: 'TD' },
];

const PlayerDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { player, event, selectedProp: initialProp } = route.params || {};

  const { addPick, maxPicks, isInParlay, totalPicks } = useParlay();

  const activePlayer = useMemo(() => {
    if (player && player.id) return player;
    if (event && event.players) {
      const ids = Object.keys(event.players);
      if (ids.length > 0) {
        const firstId = ids[0];
        const pData = event.players[firstId];
        return {
          id: firstId,
          name: pData.playerName || 'Unknown',
          team: event.teams?.home || '',
          sport: 'nba',
        };
      }
    }
    return null;
  }, [player, event]);

  const [selectedStatId, setSelectedStatId] = useState('points');
  const [selectedLine, setSelectedLine] = useState(20.5);
  const [overUnder, setOverUnder] = useState('over');
  
  // Combine history/meta state to reduce re-renders
  const [dataState, setDataState] = useState({
    historyValues: [],
    fullHistory: [],
    backendMeta: null,
    loading: true,
  });

  // Init params
  useEffect(() => {
    if (initialProp) {
      const rawType = initialProp.type || 'points';
      const mappedType =
        rawType.toLowerCase().includes('3') || rawType.toLowerCase().includes('three')
          ? 'threePointersMade'
          : rawType.toLowerCase();

      setSelectedStatId(mappedType);

      const lineNum = Number(initialProp.line);
      setSelectedLine(Number.isNaN(lineNum) ? 20.5 : lineNum);

      if (initialProp.overUnder) {
        setOverUnder(initialProp.overUnder.toLowerCase());
      }
    }
  }, [initialProp]);

  const fetchHistory = useCallback(async (statId, currentLine) => {
    if (!activePlayer?.id) {
      setDataState(prev => ({ ...prev, loading: false }));
      return;
    }

    setDataState(prev => ({ ...prev, loading: true }));

    // Defer API call until navigation transition finishes
    InteractionManager.runAfterInteractions(async () => {
      try {
        const res = await playerService.getPlayerHistory({
          sport: activePlayer.sport || 'nba',
          playerId: activePlayer.id,
          statId: statId,
          line: currentLine,
          games: 25,
          forceRefresh: true,
        });

        const data = res?.data ?? res;
        const historyArray = Array.isArray(data?.history) ? data.history : [];

        const values = historyArray
          .map((g) => Number(g.value ?? g.stat ?? g.points ?? 0))
          .filter((v) => !Number.isNaN(v))
          .reverse();

        let l5 = data?.l5;
        let l10 = data?.l10;
        let l25 = data?.l25;
        let hitRate = data?.hitRate;

        if (!l5?.rate && !l10?.rate && (hitRate === undefined || hitRate === 0)) {
          const all = calculateAllHitRates(values, currentLine);
          l5 = l5 || all.l5;
          l10 = l10 || all.l10;
          l25 = l25 || all.l25;
          hitRate = all.l10.percentage;
        }

        // Batch update state
        setDataState({
          historyValues: values,
          fullHistory: historyArray,
          backendMeta: {
            hitRate,
            l5,
            l10,
            l25,
            splits: data?.splits,
            line: data?.line ?? currentLine,
          },
          loading: false,
        });

      } catch (e) {
        console.error('[PlayerDetail] History error:', e);
        setDataState({
          historyValues: [],
          fullHistory: [],
          backendMeta: null,
          loading: false,
        });
      }
    });
  }, [activePlayer]);

  useEffect(() => {
    if (activePlayer) {
      fetchHistory(selectedStatId, selectedLine);
    }
  }, [fetchHistory, selectedStatId, selectedLine]);

  // Memoize Stats Calculation
  const stats = useMemo(() => {
    const values = dataState.historyValues;
    if (!values.length) {
      return { average: 0, totalGames: 0, overCount: 0, underCount: 0, max: 0, min: 0 };
    }
    const totalGames = values.length;
    const sum = values.reduce((a, b) => a + b, 0);
    const average = sum / totalGames;
    const overCount = values.filter((v) => v > selectedLine).length;
    const underCount = values.filter((v) => v < selectedLine).length;
    const max = Math.max(...values);
    const min = Math.min(...values);

    return { average, totalGames, overCount, underCount, max, min };
  }, [dataState.historyValues, selectedLine]);

  const mainHitRate = dataState.backendMeta?.l10?.rate ?? dataState.backendMeta?.hitRate ?? 0;
  const mainHitsLabel = dataState.backendMeta?.l10?.label ?? dataState.backendMeta?.hitLabel ?? '--/--';

  const currentPickId = useMemo(() => {
    if (!activePlayer?.id) return null;
    return `${activePlayer.id}_${selectedStatId}_${selectedLine}_${overUnder}`;
  }, [activePlayer, selectedStatId, selectedLine, overUnder]);

  const inParlay = currentPickId ? isInParlay(currentPickId) : false;

  const handleAddToParlay = () => {
    if (!activePlayer?.id) return;
    if (inParlay) {
      Alert.alert('Already in Slip', 'This prop is already in your parlay.');
      return;
    }
    if (totalPicks >= maxPicks) {
      Alert.alert('Parlay Full', `Maximum ${maxPicks} picks allowed.`);
      return;
    }

    addPick({
      id: currentPickId,
      player: {
        id: activePlayer.id,
        name: activePlayer.name || 'Unknown',
        team: activePlayer.team || '',
        image: activePlayer.image || null,
      },
      prop: {
        type: selectedStatId,
        overUnder: overUnder === 'under' ? 'Under' : 'Over',
        line: selectedLine,
      },
      hitRate: Math.round(mainHitRate) || 0,
      stats: { l10: { percentage: Math.round(mainHitRate) || 0 } },
      game: event ? { opponent: event.opponent || '' } : undefined,
    });

    Alert.alert('Added to Slip', 'This prop has been added to your parlay slip.');
  };

  const handleChartPress = useCallback((value, index) => {
    // Optional logic for chart tap
  }, []);

  // --- Render Helpers ---
  const renderGameLog = () => (
    <View style={styles.logContainer}>
      <Text variant="h3" style={{ marginBottom: 10 }}>Game Log</Text>
      <View style={styles.logHeader}>
        <Text style={[styles.logText, { flex: 1 }]}>Date</Text>
        <Text style={[styles.logText, { flex: 2 }]}>Opponent</Text>
        <Text style={[styles.logText, { flex: 1, textAlign: 'center' }]}>Result</Text>
        <Text style={[styles.logText, { flex: 1, textAlign: 'right' }]}>{selectedStatId.toUpperCase()}</Text>
      </View>
      {dataState.fullHistory.map((game, idx) => {
        const val = Number(game.value ?? game.stat ?? 0);
        const isHit = overUnder === 'over' ? val > selectedLine : val < selectedLine;
        const color = isHit ? colors.success : colors.error;
        
        return (
          <View key={idx} style={styles.logRow}>
            <Text style={[styles.logText, { flex: 1, color: colors.textMuted }]}>
              {game.date ? new Date(game.date).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }) : '--'}
            </Text>
            <Text style={[styles.logText, { flex: 2 }]} numberOfLines={1}>{game.opponent || 'vs --'}</Text>
            <Text style={[styles.logText, { flex: 1, textAlign: 'center', color }]}>{isHit ? 'W' : 'L'}</Text>
            <Text style={[styles.logText, { flex: 1, textAlign: 'right', fontWeight: 'bold' }]}>{val}</Text>
          </View>
        );
      })}
    </View>
  );

  if (!activePlayer) {
    return (
      <ScreenWrapper safe>
        <Text style={{ padding: 20 }}>Player Data Error: Missing ID</Text>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper safe scroll={false} backgroundColor={colors.transparent}>
      <ScrollView contentContainerStyle={{ padding: 15, paddingBottom: 100 }}>
        <PlayerHeader
          player={activePlayer}
          variant="hero"
          showBack
          onBackPress={() => navigation.goBack()}
        />

        {dataState.loading ? (
          <ActivityIndicator style={{ marginTop: 50 }} color={colors.primary} />
        ) : (
          <View style={{ marginTop: 20 }}>
            <PropSelector
              propTypes={NBA_PROPS}
              selectedProp={selectedStatId}
              onSelectProp={setSelectedStatId}
              variant="chips"
            />

            {dataState.historyValues.length > 0 ? (
              <PerformanceChart
                games={dataState.historyValues}
                line={selectedLine}
                showStats
                onChartPress={handleChartPress}
                style={{ marginVertical: 20 }}
              />
            ) : (
              <View style={styles.noDataContainer}>
                <Text variant="caption" color="muted">No historical data available.</Text>
              </View>
            )}

            <LineDisplay
              propType={selectedStatId}
              line={selectedLine}
              overUnder={overUnder}
              onOverUnderChange={setOverUnder}
            />

            <View style={styles.statsRow}>
              <HitRateCircle
                percentage={Math.round(mainHitRate) || 0}
                label="L10"
                size="medium"
              />
              <HitRateDisplay
                percentage={Math.round(mainHitRate) || 0}
                hits={mainHitsLabel}
                total={dataState.backendMeta?.l10?.total || 10}
                label="Last Games"
                variant="detailed"
              />
            </View>

            <AdvancedStats
              stats={{
                average: stats.average,
                min: stats.min,
                max: stats.max,
                overCount: stats.overCount,
                underCount: stats.underCount,
                totalGames: stats.totalGames,
              }}
              line={selectedLine}
              propType={selectedStatId}
            />

            {dataState.fullHistory.length > 0 && renderGameLog()}

            <AddPropButton
              title="Add to Parlay"
              subtitle="Use this prop in your parlay builder"
              onPress={handleAddToParlay}
              inParlay={inParlay}
              style={{ marginTop: 20 }}
            />
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  noDataContainer: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 12,
    marginVertical: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  logContainer: {
    marginTop: 20,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 12,
    padding: 15,
  },
  logHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 10,
    marginBottom: 10,
  },
  logRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  logText: {
    fontSize: 12,
    color: '#FFF',
  },
});

export default PlayerDetailScreen; 