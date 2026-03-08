import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  InteractionManager,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { ScreenWrapper, Text, SearchBar, EmptyState, Avatar } from '../../components/common';
import gradingService from '../../services/gradingService';
import { DETAIL_SCREENS } from '../../constants';
import { colors, spacing } from '../../theme';
import { useParlay } from '../../hooks';

const SPORTS = ['NBA', 'NFL', 'MLB', 'NHL'];
const PAGE_SIZE = 20;

const CheatSheetScreen = () => {
  const navigation = useNavigation();
  const [selectedSport, setSelectedSport] = useState('NBA');
  const [viewType, setViewType] = useState('Hit Rates');
  const [loading, setLoading] = useState(true);
  
  const [allProps, setAllProps] = useState([]);
  const [visibleProps, setVisibleProps] = useState([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const { addPick, maxPicks, isInParlay, totalPicks } = useParlay();

  const parsePropDescription = (desc = '') => {
    if (!desc) return { stat: 'Prop', side: '', line: '' };
    const lower = desc.toLowerCase();
    const isUnder = lower.includes(' under ');
    const side = isUnder ? 'Under' : 'Over';
    const tokens = desc.split(' ');
    const last = tokens[tokens.length - 1];
    let line = '';
    if (!Number.isNaN(parseFloat(last))) line = parseFloat(last);
    let stat = desc;
    const idx = lower.indexOf(side.toLowerCase());
    if (idx !== -1) stat = desc.slice(0, idx).trim();
    return { stat, side, line };
  };

  const fetchLeaderboard = useCallback(async () => {
    setLoading(true);
    InteractionManager.runAfterInteractions(async () => {
      try {
        const res = await gradingService.getL25Leaderboard({
          sport: selectedSport.toLowerCase(),
          limit: 50
        });
        const list = Array.isArray(res?.data) ? res.data : [];
        setAllProps(list);
        setVisibleProps(list.slice(0, PAGE_SIZE));
        setPage(1);
      } catch (error) {
        setAllProps([]);
        setVisibleProps([]);
      } finally {
        setLoading(false);
      }
    });
  }, [selectedSport]);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  const loadMore = () => {
    if (loadingMore || visibleProps.length >= allProps.length) return;
    setLoadingMore(true);
    setTimeout(() => {
      const nextPage = page + 1;
      const nextBatch = allProps.slice(0, nextPage * PAGE_SIZE);
      setVisibleProps(nextBatch);
      setPage(nextPage);
      setLoadingMore(false);
    }, 50);
  };

  const getCleanPlayerId = (item) => {
    let id = item.playerID || item.id;
    if (id && id.includes('-')) {
      const match = id.match(/([A-Z]+_[A-Z]+_\d+_[A-Z]+)/);
      if (match) id = match[0];
    }
    return id;
  };

  const handleRowPress = (item) => {
    requestAnimationFrame(() => {
      const { stat, side, line } = parsePropDescription(item.propDescription || '');
      navigation.navigate(DETAIL_SCREENS.PLAYER_DETAIL, {
        player: {
          id: getCleanPlayerId(item),
          name: item.playerName,
          team: item.team || '',
          sport: selectedSport.toLowerCase(),
        },
        selectedProp: {
          type: stat,
          overUnder: side,
          line: item.details?.line ?? line,
        },
      });
    });
  };

  const getPickId = (item) => item.id || getCleanPlayerId(item);

  const handleAddToParlay = useCallback(
    (item) => {
      const { stat, side, line } = parsePropDescription(item.propDescription || '');
      const pickId = getPickId(item);

      if (isInParlay(pickId)) {
        Alert.alert('Already in Slip', 'This prop is already in your parlay.');
        return;
      }

      if (totalPicks >= maxPicks) {
        Alert.alert('Parlay Full', `Maximum ${maxPicks} picks allowed.`);
        return;
      }

      const player = {
        id: getCleanPlayerId(item),
        name: item.playerName,
        team: item.team || '',
        image: null,
        sport: selectedSport.toLowerCase(),
      };

      const prop = {
        type: stat,
        overUnder: side,
        line: item.details?.line ?? line,
        odds: item.bestOdds,
      };

      const hitRate = item.stats?.l25 ?? item.stats?.l10 ?? item.hitRateImplied ?? 0;

      const pick = {
        id: pickId,
        player,
        prop,
        hitRate,
        stats: { l10: { percentage: item.stats?.l10 ?? 0 } },
        game: { opponent: item.opponent || '' },
      };

      addPick(pick);
    },
    [addPick, isInParlay, maxPicks, selectedSport, totalPicks]
  );

  const renderRow = ({ item, index }) => {
    const { stat, side, line } = parsePropDescription(item.propDescription || '');
    const displayHit =
      viewType === 'Hit Rates'
        ? item.stats?.l25 !== undefined
          ? `${item.stats.l25}%`
          : '--'
        : item.hitRateImplied !== undefined
        ? `${item.hitRateImplied}%`
        : '--';

    const pickId = getPickId(item);
    const inParlay = isInParlay(pickId);

    return (
      <TouchableOpacity
        style={styles.row}
        activeOpacity={0.8}
        onPress={() => handleRowPress(item)}
      >
        <Text style={styles.rankText}>{index + 1}</Text>
        <View style={styles.nameCol}>
          <Avatar
            source={item.playerImage ? { uri: item.playerImage } : null}
            name={item.playerName}
            size="small"
          />
          <View style={styles.nameInner}>
            <Text style={styles.playerName} numberOfLines={1}>
              {item.playerName}
            </Text>
            {/* 🔥 FIX: Allow text to wrap, removed numberOfLines constraint */}
            <Text variant="micro" color="muted" style={{ flexWrap: 'wrap' }}>
              {stat} {side} {line}
            </Text>
          </View>
        </View>
        <View style={styles.hitCol}>
          <Text style={styles.hitRatePct}>{displayHit}</Text>
        </View>
        <View style={styles.oddsCol}>
          <View style={styles.oddsBadge}>
            <Text style={styles.oddsText}>{item.bestOdds || '--'}</Text>
          </View>
        </View>
        <View style={styles.gradeCol}>
          <Text
            style={[
              styles.gradeText,
              item.grade?.startsWith('A')
                ? { color: colors.success }
                : { color: '#E5E7EB' },
            ]}
          >
            {item.grade || '--'}
          </Text>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation?.();
              handleAddToParlay(item);
            }}
            style={styles.addIconButton}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Ionicons
              name={inParlay ? 'checkmark-circle' : 'add-circle-outline'}
              size={18}
              color={inParlay ? colors.success : colors.primary}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    );
  };

  return (
    <ScreenWrapper safe scroll={false}>
      <View style={styles.container}>
        <Text variant="h1">Leaderboard</Text>
        <SearchBar
          placeholder="Search players..."
          style={{
            marginVertical: 15,
            backgroundColor: colors.backgroundSecondary,
            borderRadius: 12,
          }}
          inputStyle={{ color: '#FFF' }}
          placeholderTextColor={colors.textMuted}
        />
        <View style={styles.pillsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsContent}
          >
            {SPORTS.map((s) => (
              <TouchableOpacity
                key={s}
                style={[styles.pill, selectedSport === s && styles.pillActive]}
                onPress={() => setSelectedSport(s)}
              >
                <Text
                  style={[
                    styles.pillText,
                    selectedSport === s && styles.pillTextActive,
                  ]}
                >
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View style={styles.viewTypeSwitcher}>
          <TouchableOpacity
            style={[styles.viewBtn, viewType === 'Hit Rates' && styles.viewBtnActive]}
            onPress={() => setViewType('Hit Rates')}
          >
            <Text style={[styles.viewBtnText, viewType === 'Hit Rates' && styles.viewBtnTextActive]}>
              Hit Rates
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.viewBtn, viewType === 'Averages' && styles.viewBtnActive]}
            onPress={() => setViewType('Averages')}
          >
            <Text style={[styles.viewBtnText, viewType === 'Averages' && styles.viewBtnTextActive]}>
              Implied
            </Text>
          </TouchableOpacity>
        </View>
        
        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
        ) : allProps.length === 0 ? (
          <EmptyState variant="noData" title="No Props" />
        ) : (
          <FlatList
            data={visibleProps}
            renderItem={renderRow}
            keyExtractor={(item, idx) => item.id ? `${item.id}_${idx}` : idx.toString()}
            ListHeaderComponent={() => (
              <View style={styles.tableHeader}>
                <Text style={[styles.colHeader, { width: 30 }]}>#</Text>
                <Text style={[styles.colHeader, { flex: 2 }]}>Player</Text>
                <Text style={[styles.colHeader, { flex: 1, textAlign: 'center' }]}>
                  {viewType === 'Hit Rates' ? 'L25%' : 'Implied'}
                </Text>
                <Text style={[styles.colHeader, { flex: 1, textAlign: 'center' }]}>Odds</Text>
                <Text style={[styles.colHeader, { flex: 0.8, textAlign: 'right' }]}>Grade</Text>
              </View>
            )}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={5}
            removeClippedSubviews
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.md, paddingTop: 10 },
  pillsContainer: { marginBottom: 10 },
  pillsContent: { paddingRight: 16, paddingBottom: 10 },
  pill: {
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: colors.backgroundTertiary,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  pillText: { color: '#94A3B8', fontSize: 12, fontWeight: '700' },
  pillTextActive: { color: '#FFF' },
  viewTypeSwitcher: {
    flexDirection: 'row',
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 4,
    marginBottom: 10,
  },
  viewBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
  viewBtnActive: { backgroundColor: '#1E293B' },
  viewBtnText: { color: '#64748B', fontSize: 12, fontWeight: '700' },
  viewBtnTextActive: { color: '#FFF' },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  colHeader: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#0F172A',
  },
  rankText: { width: 30, color: '#64748B', fontSize: 12 },
  nameCol: { flex: 2, flexDirection: 'row', alignItems: 'center' },
  nameInner: { flex: 1, marginLeft: spacing.sm },
  playerName: { color: '#FFF', fontSize: 13, fontWeight: '700' },
  hitCol: { flex: 1, alignItems: 'center' },
  hitRatePct: { color: '#22C55E', fontSize: 14, fontWeight: '800' },
  oddsCol: { flex: 1, alignItems: 'center' },
  oddsBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: '#1E293B',
  },
  oddsText: { color: '#FFF', fontSize: 11, fontWeight: '800' },
  gradeCol: { flex: 0.8, alignItems: 'flex-end', justifyContent: 'center' },
  gradeText: { fontWeight: '900', fontSize: 14, color: '#E5E7EB', marginBottom: 4 },
  addIconButton: { padding: 2 },
});

export default CheatSheetScreen; 